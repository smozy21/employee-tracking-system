/*
 * Firebase Cloud Messaging configuration.
 *
 * This module initializes the Firebase Admin SDK using service
 * account credentials. To enable push notifications, supply your
 * service account JSON as an environment variable or mount a file
 * path. See the Firebase Admin SDK documentation for details.
 */

const admin = require('firebase-admin');

// Attempt to load service account credentials from environment
// variable. If not present, initialization will be skipped. In
// production you should ensure that the service account JSON is
// properly secured and not committed to version control.
const serviceAccount = process.env.FIREBASE_SERVICE_ACCOUNT
  ? JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT)
  : null;

if (serviceAccount) {
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
  });
}

module.exports = admin;