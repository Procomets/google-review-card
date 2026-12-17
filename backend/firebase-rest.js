import { importPKCS8, SignJWT, createRemoteJWKSet, jwtVerify } from 'jose';

// Firebase Auth - Verify Client ID Token
export async function verifyIdToken(token, projectId) {
  try {
    const JWKS = createRemoteJWKSet(
      new URL('https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com')
    );
    
    const { payload } = await jwtVerify(token, JWKS, {
      issuer: `https://securetoken.google.com/${projectId}`,
      audience: projectId,
    });
    
    return payload; // The decoded token containing user info (uid, etc.)
  } catch (error) {
    console.error('Error verifying Firebase ID token:', error);
    throw new Error('Unauthorized');
  }
}

// Generate an OAuth 2.0 Access Token using a Service Account
let cachedAccessToken = null;
let cachedTokenExpiry = 0;

export async function getAccessToken(clientEmail, privateKey) {
  if (cachedAccessToken && Date.now() < cachedTokenExpiry) {
    return cachedAccessToken;
  }

  try {
    // Format the private key
    const formattedKey = privateKey.replace(/\\n/g, '\n');
    const privateKeyObj = await importPKCS8(formattedKey, 'RS256');

    const iat = Math.floor(Date.now() / 1000);
    const exp = iat + 3600; // 1 hour

    const jwt = await new SignJWT({
      iss: clientEmail,
      scope: 'https://www.googleapis.com/auth/datastore',
      aud: 'https://oauth2.googleapis.com/token',
      exp,
      iat,
    })
      .setProtectedHeader({ alg: 'RS256', typ: 'JWT' })
      .sign(privateKeyObj);

    const response = await fetch('https://oauth2.googleapis.com/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
        assertion: jwt,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Failed to fetch access token: ${errorText}`);
    }

    const data = await response.json();
    cachedAccessToken = data.access_token;
    cachedTokenExpiry = Date.now() + (data.expires_in - 300) * 1000; // buffer of 5 mins

    return cachedAccessToken;
  } catch (error) {
    console.error('Error generating access token:', error);
    throw error;
  }
}

// Firestore REST Client
export class Firestore {
  constructor(projectId, clientEmail, privateKey) {
    this.projectId = projectId;
    this.clientEmail = clientEmail;
    this.privateKey = privateKey;
    this.baseUrl = `https://firestore.googleapis.com/v1/projects/${projectId}/databases/(default)/documents`;
  }

  async getHeaders() {
    let headers = { 'Content-Type': 'application/json' };
    if (this.clientEmail && this.privateKey) {
      const token = await getAccessToken(this.clientEmail, this.privateKey);
      headers['Authorization'] = `Bearer ${token}`;
    }
    return headers;
  }

  // Convert simple JS object to Firestore document format
  _toFirestoreDoc(obj) {
    const fields = {};
    for (const [key, value] of Object.entries(obj)) {
      if (typeof value === 'string') fields[key] = { stringValue: value };
      else if (typeof value === 'number') {
        if (Number.isInteger(value)) fields[key] = { integerValue: value.toString() };
        else fields[key] = { doubleValue: value };
      }
      else if (typeof value === 'boolean') fields[key] = { booleanValue: value };
      else if (value === null) fields[key] = { nullValue: null };
      else if (Array.isArray(value)) {
        // Basic array support (strings/numbers/booleans)
        fields[key] = { arrayValue: { values: value.map(v => this._toFirestoreDoc({v}).fields.v) } };
      }
    }
    return { fields };
  }

  // Convert Firestore document format back to simple JS object
  _fromFirestoreDoc(doc) {
    if (!doc || !doc.fields) return {};
    const obj = {};
    for (const [key, value] of Object.entries(doc.fields)) {
      if ('stringValue' in value) obj[key] = value.stringValue;
      else if ('integerValue' in value) obj[key] = parseInt(value.integerValue, 10);
      else if ('doubleValue' in value) obj[key] = parseFloat(value.doubleValue);
      else if ('booleanValue' in value) obj[key] = value.booleanValue;
      else if ('nullValue' in value) obj[key] = null;
    }
    return obj;
  }

  async getDocument(collection, id) {
    const url = `${this.baseUrl}/${collection}/${id}`;
    const response = await fetch(url, {
      method: 'GET',
      headers: await this.getHeaders(),
    });
    
    if (response.status === 404) return null;
    if (!response.ok) throw new Error(`Firestore GET failed: ${await response.text()}`);
    
    const data = await response.json();
    return this._fromFirestoreDoc(data);
  }

  async setDocument(collection, id, data) {
    // Uses PATCH with no updateMask to act as a Set (overwrite/create)
    const url = `${this.baseUrl}/${collection}/${id}`;
    const payload = this._toFirestoreDoc(data);
    
    const response = await fetch(url, {
      method: 'PATCH',
      headers: await this.getHeaders(),
      body: JSON.stringify(payload),
    });

    if (!response.ok) throw new Error(`Firestore SET failed: ${await response.text()}`);
    return data;
  }

  async updateDocument(collection, id, data) {
    // For update, we append ?updateMask.fieldPaths=... for each field
    const payload = this._toFirestoreDoc(data);
    const updateMasks = Object.keys(payload.fields).map(f => `updateMask.fieldPaths=${encodeURIComponent(f)}`).join('&');
    const url = `${this.baseUrl}/${collection}/${id}?${updateMasks}`;
    
    const response = await fetch(url, {
      method: 'PATCH',
      headers: await this.getHeaders(),
      body: JSON.stringify(payload),
    });

    if (!response.ok) throw new Error(`Firestore UPDATE failed: ${await response.text()}`);
    return data;
  }

  async listDocuments(collection) {
    const url = `${this.baseUrl}/${collection}`;
    const response = await fetch(url, {
      method: 'GET',
      headers: await this.getHeaders(),
    });

    if (!response.ok) throw new Error(`Firestore LIST failed: ${await response.text()}`);
    const data = await response.json();
    
    if (!data.documents) return [];
    
    return data.documents.map(doc => {
      const id = doc.name.split('/').pop();
      return { id, ...this._fromFirestoreDoc(doc) };
    }).sort((a, b) => {
      // Basic sorting descending by createdAt if it exists
      if (a.createdAt && b.createdAt) return new Date(b.createdAt) - new Date(a.createdAt);
      return 0;
    });
  }
}
