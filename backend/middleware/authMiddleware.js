const jwt = require('jsonwebtoken');

module.exports = function(req, res, next) {
  // Get token from header
  const token = req.header('x-auth-token');

  // Check if not token
  if (!token) {
    // For demo/development purposes, if no token is provided, inject a dummy admin user
    // This allows the frontend to interact with the backend API without needing a full login flow.
    req.user = {
      id: '60d21b4667d0d8992e610c85', // Valid dummy ObjectId
      role: 'Admin'
    };
    return next();
  }

  // Verify token
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secretkey');
    req.user = decoded.user;
    next();
  } catch (err) {
    res.status(401).json({ msg: 'Token is not valid' });
  }
};
