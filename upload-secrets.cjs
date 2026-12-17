const { execSync } = require('child_process');

const secrets = {
  GOOGLE_API_KEY: "AIzaSyA_Wvp1o0omWC0UkwUQpYfQnZ9KWh8X12k",
  FIREBASE_PROJECT_ID: "review-card-2d114",
  FIREBASE_CLIENT_EMAIL: "firebase-adminsdk-fbsvc@review-card-2d114.iam.gserviceaccount.com",
  FIREBASE_PRIVATE_KEY: "-----BEGIN PRIVATE KEY-----\nMIIEvgIBADANBgkqhkiG9w0BAQEFAASCBKgwggSkAgEAAoIBAQC3tu3KyZf9f7yO\nAqzMlzNPFRrIN2dTJUbgRk5iQ17l7WMwioiKr+7kTAdTVIgVTUeDYTAO0hMeEaRv\nsLM6zZKcMo7/piRohq+avi6sIuqoy+ZxYVZyvdc/C1c10a+Fqt0V9RghTTOJdG11\nxlrpR7iUEFUfkWNr3Oyj5kk+JzuDvQFdT7UqGzZG71ow5hpIed3Wci0Qhga7dKSt\nNaZV0NN+XF8n1z+zvVYYKYm0akzd7CuDp/Wb8jv/FYvL9ylXySYvDmws69l6781W\nFpu+JBtR6tKaGcuRnG0GVDQ+tDTavcW5b+cP0LMO4Dt74fh9Wi8Q67Ta/xqGTmZS\nCyONjxU1AgMBAAECggEAAWF9WjnCK/GuweAoxX/kburRG6H4+Oxt4t0nFSt9oNue\n1Cb9EufIHfdT/cRuommv3ipX7AtDAVtEwbcnCGEyVydfy5xHfUaijBaeWgUIKlJ1\nWLL7LUZv11A3QgG3C0Q8awAU2UPlMtpea+px//td79+gjX8bAMegEApOJiAG3T0G\nQm5EiMXoU4VKziidJfNQhcbdTr8Di5rd13aNXBA/wsjLUljM4gx3yZDLXCcPK2Pj\nItHfoBp6okjwvk+CbNGiEOG+98I3sXlctEiB9F2XZSVT7e0EamzXKWsosRyXSVRE\nEIRpdJTA9lodz7vBqoa0bM5VOEoRV3zMmhwudP+jMQKBgQDdfnPPKTHwgQ+5Meb1\nMz98JAk3Gxx6peCgpxmzTOI3UTlBSG+jAfKqjyf7ntKhe/omlLO9X37Su67PrLOR\nLHXuVzLEHsBTROdvvTeKnuXK/qX33VTIdAS/euvh++9VNG0R2p7nnzGqX5pEKGAk\nOcSyah9wZIVRp8xabI1cZLDm8QKBgQDUVcWGnaI8wjejA4r117SG+1ue+tUEz8Q0\nAyH5jsmKysDsVyJfDrlNO9+Yl7wkPcC4THQNoch6D1k1K6YhSdPn7iFJ/FEkO6JS\nx+zCR133l3OW06oc6hhCvVlzxXV0U/UdqEJaFufxoe+9SI7UrhrRULICORZSegtV\nRA+bq5y6hQKBgQC1WaLCnE0aSOGx1Szv2F0DbJHq/5SqywQHJaoCR1H0ztkdHYzi\nH2crxPiMqXZ154dibWBZDkZNjoPL3/BKTeflFJopP7BivUjtETTXl9A4C5WiQyL2\n2R9GFAPsTJWh4sHm22Q96vcEMzCg25oULwRgvEkvge4ydDv6UWTQoFTDUQKBgFxi\n8W3P+n4bNx/7c6Ph9c9hYIz8sGDGkaTb1BWEVhbIf0aV5wObIW8EZRY8twTBxa+q\nvDgOM29AbF0hH8iOGeBpERzi5t8v/0GrcU1axfzrbcSrVfH8vQ+U2W3w9VjnCtib\nlDskikjtX6VpA5RwKIT4amtjMV4zcejoky31bl0NAoGBALVYqeatZB96X8Pfg8Wp\ngYYxVANDSoCsakuB17oioj20/qf7ae2e0s3AtPotobN7MqHFMPXajLPmy90c9Xhn\nXZENXbUS4jzU8GUsbJBUf3HevLaAXHo1yb5fixaaylEHgflgHmrgG1amvBFjYuTq\npC6zOqQqxR6QBmdNAS4SYYJL\n-----END PRIVATE KEY-----\n"
};

for (const [key, value] of Object.entries(secrets)) {
  console.log(`Uploading ${key}...`);
  try {
    execSync(`npx wrangler secret put ${key}`, {
      input: value,
      stdio: ['pipe', 'pipe', 'pipe']
    });
    console.log(`Success: ${key}`);
  } catch (err) {
    console.error(`Failed to upload ${key}:`, err.message);
  }
}
