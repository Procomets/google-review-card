import { verifyIdToken, Firestore } from './firebase-rest.js';

// ─────────────────────────────────────────────────────────────────────────────
//  Helpers
// ─────────────────────────────────────────────────────────────────────────────

function normalizeInputUrl(rawUrl) {
  let urlStr = (rawUrl || '').trim();
  if (!urlStr) return '';
  const secondHttp = urlStr.indexOf('http', 4);
  if (secondHttp !== -1) {
    urlStr = urlStr.substring(0, secondHttp).trim();
  }
  if (!/^https?:\/\//i.test(urlStr)) {
    urlStr = 'https://' + urlStr;
  }
  return urlStr;
}

function isAllowedGoogleUrl(rawUrl) {
  try {
    const url = new URL(normalizeInputUrl(rawUrl));
    const host = url.hostname.toLowerCase();
    return (
      host === 'goo.gl' ||
      host.endsWith('.goo.gl') ||
      host.endsWith('google.com') ||
      host.includes('google.') ||
      host === 'g.co' ||
      host.endsWith('.g.co')
    );
  } catch {
    return false;
  }
}

async function resolveUrl(inputUrl) {
  const targetUrl = normalizeInputUrl(inputUrl);
  try {
    const response = await fetch(targetUrl, {
      method: 'GET',
      headers: {
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
        Accept: 'text/html,application/xhtml+xml,*/*',
      },
      redirect: 'follow', // Fetch API follows redirects natively up to a limit
    });
    if (targetUrl.includes('goo.gl') && response.url === targetUrl) {
      throw new Error('Shortlink did not redirect');
    }
    return response.url;
  } catch (err) {
    if (targetUrl.includes('goo.gl')) {
      try {
        const fallback = await fetch('https://unshorten.me/json/' + encodeURIComponent(targetUrl));
        const data = await fallback.json();
        if (data && data.success && data.resolved_url) {
          return data.resolved_url;
        }
      } catch (fallbackErr) {}
    }
    throw err;
  }
}

function extractBusinessName(resolvedUrl) {
  try {
    let match = resolvedUrl.match(/\/maps\/place\/([^/@?&]+)/);
    if (match) return decodeURIComponent(match[1]).replace(/\+/g, ' ').trim();

    match = resolvedUrl.match(/\/maps\/search\/([^/@?&]+)/);
    if (match) return decodeURIComponent(match[1]).replace(/\+/g, ' ').trim();

    const urlObj = new URL(resolvedUrl);
    const q = urlObj.searchParams.get('q');
    if (q) return decodeURIComponent(q).replace(/\+/g, ' ').trim();
  } catch {}
  return null;
}

function extractCoordinates(resolvedUrl) {
  try {
    const match = resolvedUrl.match(/@(-?\d+\.?\d*),(-?\d+\.?\d*),\d+\.?\d*z/);
    if (match) {
      return {
        latitude: parseFloat(match[1]),
        longitude: parseFloat(match[2]),
      };
    }
  } catch {}
  return null;
}

function haversineKm(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function nameSimilarity(a, b) {
  const tokenize = (s) =>
    new Set(
      s
        .toLowerCase()
        .replace(/[^a-z0-9\s]/g, ' ')
        .split(/\s+/)
        .filter(Boolean)
    );
  const setA = tokenize(a);
  const setB = tokenize(b);
  if (setA.size === 0 || setB.size === 0) return 0;
  const intersection = new Set([...setA].filter((x) => setB.has(x)));
  const union = new Set([...setA, ...setB]);
  return intersection.size / union.size;
}

async function searchPlaces(businessName, coords, apiKey) {
  const body = {
    textQuery: businessName,
    languageCode: 'en',
  };

  if (coords && coords.latitude && coords.longitude) {
    body.locationBias = {
      circle: {
        center: { latitude: coords.latitude, longitude: coords.longitude },
        radius: 5000.0,
      },
    };
  }

  let response = await fetch('https://places.googleapis.com/v1/places:searchText', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Goog-Api-Key': apiKey,
      'X-Goog-FieldMask': 'places.id,places.displayName,places.formattedAddress,places.location',
    },
    body: JSON.stringify(body)
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Google Places API Error: ${errorText} (Status: ${response.status})`);
  }

  let data = await response.json();
  let places = data.places || [];

  if (places.length === 0 && coords) {
    delete body.locationBias;
    response = await fetch('https://places.googleapis.com/v1/places:searchText', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Goog-Api-Key': apiKey,
        'X-Goog-FieldMask': 'places.id,places.displayName,places.formattedAddress,places.location',
      },
      body: JSON.stringify(body)
    });
    data = await response.json();
    places = data.places || [];
  }

  return places.slice(0, 5).map((p) => ({
    name: p.displayName?.text || 'Unknown',
    address: p.formattedAddress || '',
    placeId: p.id || '',
    location: p.location || null,
  }));
}

function scoreAndMatch(candidates, businessName, coords) {
  const scored = candidates.map((c) => {
    let score = 0;
    const sim = nameSimilarity(c.name, businessName);
    score += sim * 60;

    if (coords && c.location) {
      const distKm = haversineKm(
        coords.latitude,
        coords.longitude,
        c.location.latitude,
        c.location.longitude
      );
      score += 30 * Math.exp(-distKm / 5);
    }

    return { ...c, _score: score, _nameSim: sim };
  });

  scored.sort((a, b) => b._score - a._score);
  const best = scored[0];
  const second = scored[1];
  const highConfidence = best && best._score > 55 && (!second || best._score - second._score > 10);

  return {
    best,
    needsConfirmation: !highConfidence,
    candidates: scored.map(({ _score, _nameSim, ...rest }) => rest),
  };
}

function generateSlug() {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789';
  let slug = '';
  const bytes = new Uint8Array(8);
  crypto.getRandomValues(bytes);
  for (let i = 0; i < 8; i++) {
    slug += alphabet[bytes[i] % alphabet.length];
  }
  return slug;
}

// ─────────────────────────────────────────────────────────────────────────────
//  Worker Fetch Handler
// ─────────────────────────────────────────────────────────────────────────────

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const pathname = url.pathname;

    // Canonical 301 redirect: apex domain -> www.procomets.com
    if (url.hostname === 'procomets.com') {
      return Response.redirect(`https://www.procomets.com${url.pathname}${url.search}`, 301);
    }

    // ─────────────────────────────────────────────────────────────────────────────
    //  CORS Handling
    // ─────────────────────────────────────────────────────────────────────────────
    const corsHeaders = {
      'Access-Control-Allow-Origin': env.ALLOWED_ORIGIN || '*',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    };

    if (request.method === 'OPTIONS') {
      return new Response(null, { headers: corsHeaders, status: 204 });
    }

    // Helper for returning JSON responses
    const jsonResponse = (data, status = 200) => {
      return new Response(JSON.stringify(data), {
        status,
        headers: { 'Content-Type': 'application/json', ...corsHeaders },
      });
    };

    // Helper to get Firestore instance
    const getFirestore = () => {
      if (!env.FIREBASE_PROJECT_ID) throw new Error('Firebase env vars missing');
      return new Firestore(env.FIREBASE_PROJECT_ID, env.FIREBASE_CLIENT_EMAIL, env.FIREBASE_PRIVATE_KEY);
    };

    // Helper for Admin Auth
    const requireAdmin = async () => {
      const authHeader = request.headers.get('Authorization');
      if (!authHeader || !authHeader.startsWith('Bearer ')) {
        console.error('requireAdmin error: Missing or invalid Authorization header');
        throw new Error('Unauthorized');
      }
      const token = authHeader.split(' ')[1];
      if (!env.FIREBASE_PROJECT_ID) {
        console.error('requireAdmin error: env.FIREBASE_PROJECT_ID is undefined');
        throw new Error('Firebase missing project ID');
      }
      try {
        const payload = await verifyIdToken(token, env.FIREBASE_PROJECT_ID);
        return payload;
      } catch (err) {
        console.error('requireAdmin error: verifyIdToken failed:', err.message, err.stack);
        throw err;
      }
    };

    // ─────────────────────────────────────────────────────────────────────────────
    //  Routing
    // ─────────────────────────────────────────────────────────────────────────────
    try {
      // Health Check
      if (request.method === 'GET' && pathname === '/api/health') {
        return jsonResponse({ status: 'ok', timestamp: new Date().toISOString() });
      }

      // Review Link Generate
      if (request.method === 'POST' && pathname === '/api/review-link') {
        if (!env.GOOGLE_API_KEY) {
          console.warn('⚠️ WARNING: GOOGLE_API_KEY is not set.');
        }

        const body = await request.json().catch(() => ({}));
        const { mapsUrl } = body;

        if (!mapsUrl || typeof mapsUrl !== 'string') {
          return jsonResponse({ success: false, error: 'Please enter a valid Google Maps link.' }, 400);
        }

        const normalizedUrl = normalizeInputUrl(mapsUrl);
        if (normalizedUrl.length > 2048) {
          return jsonResponse({ success: false, error: 'URL is too long.' }, 400);
        }
        if (!isAllowedGoogleUrl(normalizedUrl)) {
          return jsonResponse({ success: false, error: 'Please enter a valid Google Maps link.' }, 400);
        }

        let resolvedUrl = normalizedUrl;
        try {
          resolvedUrl = await resolveUrl(normalizedUrl);
        } catch (err) {
          if (normalizedUrl.includes('goo.gl')) {
            return jsonResponse({ success: false, error: 'Could not resolve Google Maps short link.' }, 400);
          }
        }

        if (!isAllowedGoogleUrl(resolvedUrl)) {
          return jsonResponse({ success: false, error: 'Please enter a valid Google Maps link.' }, 400);
        }

        const businessName = extractBusinessName(resolvedUrl);
        const coords = extractCoordinates(resolvedUrl);

        if (!businessName) {
          return jsonResponse({ success: false, error: "We couldn't identify a business from this link." }, 422);
        }

        let candidates;
        try {
          candidates = await searchPlaces(businessName, coords, env.GOOGLE_API_KEY);
        } catch (err) {
          console.error('[Google Places Error]:', err.message);
          return jsonResponse({ success: false, error: 'Google Places API Error: ' + err.message }, 502);
        }

        if (!candidates || candidates.length === 0) {
          return jsonResponse({ success: false, error: "We couldn't identify this business." }, 404);
        }

        const { best, needsConfirmation, candidates: rankedCandidates } = scoreAndMatch(candidates, businessName, coords);
        
        const candidatesWithDistance = rankedCandidates.map((c) => {
          if (coords && c.location) {
            const distKm = haversineKm(coords.latitude, coords.longitude, c.location.latitude, c.location.longitude);
            return { ...c, distanceKm: Math.round(distKm * 10) / 10 };
          }
          return c;
        });

        const generateReviewUrl = (placeId) => 'https://search.google.com/local/writereview?placeid=' + placeId;

        let result;
        if (!needsConfirmation) {
          result = {
            needsConfirmation: false,
            business: { name: best.name, address: best.address, placeId: best.placeId, location: best.location },
            reviewUrl: generateReviewUrl(best.placeId),
            candidates: candidatesWithDistance,
          };
        } else {
          result = { needsConfirmation: true, candidates: candidatesWithDistance, extractedName: businessName };
        }

        return jsonResponse({ success: true, ...result });
      }

      // Confirm Business
      if (request.method === 'POST' && pathname === '/api/confirm-business') {
        const { placeId, name, address } = await request.json().catch(() => ({}));
        if (!placeId || typeof placeId !== 'string' || !placeId.match(/^[\w-]+$/)) {
          return jsonResponse({ success: false, error: 'Invalid Place ID.' }, 400);
        }
        return jsonResponse({
          success: true,
          business: { name, address, placeId },
          reviewUrl: 'https://search.google.com/local/writereview?placeid=' + placeId,
        });
      }

      // Admin Create Feedback
      if (request.method === 'POST' && pathname === '/api/admin/feedback') {
        try {
          await requireAdmin();
        } catch (e) {
          return jsonResponse({ success: false, error: 'Unauthorized' }, 401);
        }
        
        const { companyName, location, greeting, description, googleReviewLink, reviewCTAThreshold, isActive } = await request.json();
        if (!companyName || !googleReviewLink) {
          return jsonResponse({ success: false, error: 'Company Name and Google Review Link are required.' }, 400);
        }

        const slug = generateSlug();
        const db = getFirestore();
        await db.setDocument('feedbackPages', slug, {
          slug,
          companyName,
          location: location || '',
          greeting: greeting || "We'd love to hear from you!",
          description: description || "Please take a moment to share your experience with us.",
          googleReviewLink,
          reviewCTAThreshold: parseInt(reviewCTAThreshold) || 4,
          isActive: isActive !== false,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        });

        return jsonResponse({ success: true, slug });
      }

      // Admin List Feedback
      if (request.method === 'GET' && pathname === '/api/admin/feedback') {
        try {
          await requireAdmin();
        } catch (e) {
          return jsonResponse({ success: false, error: 'Unauthorized' }, 401);
        }

        const db = getFirestore();
        const pages = await db.listDocuments('feedbackPages');
        return jsonResponse({ success: true, pages });
      }

      // Admin Update Feedback
      if (request.method === 'PUT' && pathname.startsWith('/api/admin/feedback/')) {
        try {
          await requireAdmin();
        } catch (e) {
          return jsonResponse({ success: false, error: 'Unauthorized' }, 401);
        }

        const slug = pathname.split('/').pop();
        const { companyName, location, googleReviewLink, reviewCTAThreshold, greeting, description, isActive } = await request.json();
        if (!companyName || !googleReviewLink) {
          return jsonResponse({ success: false, error: 'Company Name and Google Review Link are required.' }, 400);
        }

        const db = getFirestore();
        const doc = await db.getDocument('feedbackPages', slug);
        if (!doc) {
          return jsonResponse({ success: false, error: 'Feedback page not found.' }, 404);
        }

        await db.updateDocument('feedbackPages', slug, {
          companyName,
          location: location || '',
          greeting: greeting || "We'd love to hear from you!",
          description: description || "Please take a moment to share your experience with us.",
          googleReviewLink,
          reviewCTAThreshold: parseInt(reviewCTAThreshold) || 4,
          isActive: isActive !== false,
          updatedAt: new Date().toISOString(),
        });

        return jsonResponse({ success: true, slug });
      }

      // Public Get Feedback
      if (request.method === 'GET' && pathname.startsWith('/api/feedback/') && !pathname.endsWith('/submit')) {
        const slug = pathname.split('/').pop();
        const db = getFirestore();
        let data = await db.getDocument('feedbackPages', slug);

        if (!data) {
          const allPages = await db.listDocuments('feedbackPages');
          const cleanSlug = slug.replace(/^-+/, '');
          data = allPages.find(p => p.id === slug || p.slug === slug || (p.slug && p.slug.replace(/^-+/, '') === cleanSlug));
        }

        if (!data) {
          return jsonResponse({ success: false, error: 'Feedback page not found.' }, 404);
        }
        if (!data.isActive) {
          return jsonResponse({ success: false, error: 'This feedback page is currently unavailable.' }, 403);
        }

        return jsonResponse({
          success: true,
          feedbackPage: {
            companyName: data.companyName,
            location: data.location,
            greeting: data.greeting,
            description: data.description,
            reviewCTAThreshold: data.reviewCTAThreshold,
            googleReviewLink: data.googleReviewLink,
          }
        });
      }

      // Public Submit Feedback
      if (request.method === 'POST' && pathname.startsWith('/api/feedback/') && pathname.endsWith('/submit')) {
        const slug = pathname.split('/')[3]; // /api/feedback/:slug/submit
        const { rating, message } = await request.json();
        const db = getFirestore();
        let data = await db.getDocument('feedbackPages', slug);

        if (!data) {
          const allPages = await db.listDocuments('feedbackPages');
          const cleanSlug = slug.replace(/^-+/, '');
          data = allPages.find(p => p.id === slug || p.slug === slug || (p.slug && p.slug.replace(/^-+/, '') === cleanSlug));
        }

        if (!data || !data.isActive) {
          return jsonResponse({ success: false, error: 'Feedback page not found or inactive.' }, 404);
        }

        // Save submission to Firestore
        const submissionId = `${slug}-${Date.now()}-${Math.random().toString(36).substring(2,6)}`;
        await db.setDocument('feedbackSubmissions', submissionId, {
          pageId: data.id || slug,
          slug: data.slug || slug,
          rating,
          message: message || '',
          createdAt: new Date().toISOString()
        });

        const showGoogleReviewCTA = rating >= data.reviewCTAThreshold;
        return jsonResponse({
          success: true,
          rating,
          showGoogleReviewCTA,
          googleReviewLink: showGoogleReviewCTA ? data.googleReviewLink : null
        });
      }

      // SPA Fallback for React Router
      return env.ASSETS.fetch(request);

    } catch (err) {
      console.error('[Unhandled Error]:', err.stack);
      return jsonResponse({ success: false, error: 'An unexpected error occurred. Please try again.' }, 500);
    }
  },
};
