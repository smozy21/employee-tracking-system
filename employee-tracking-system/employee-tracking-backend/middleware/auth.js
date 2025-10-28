/*
 * Authentication middleware.
 *
 * This middleware checks for a JSON Web Token (JWT) in the
 * Authorization header of incoming requests. If the token is
 * valid it attaches the decoded user data to the request object
 * and calls `next()`. Otherwise it returns a 401 Unauthorized
 * response.
 */

const jwt = require('jsonwebtoken');

module.exports = function authMiddleware(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  if (!token) {
    return res.status(401).json({ message: 'Authentication token missing' });
  }
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ message: 'Invalid or expired token' });
  }
};