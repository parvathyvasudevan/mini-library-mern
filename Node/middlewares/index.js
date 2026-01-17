const jwt = require("jsonwebtoken");

const checkToken = (roles = []) => {
  return (req, res, next) => {
    try {
      const bearerToken = req.headers.authorization;
      if (!bearerToken) {
        return res.status(401).json({ message: "No token" });
      }

      const token = bearerToken.split(" ")[1];
      const decoded = jwt.verify(token, "wefefefegvefwerewrrr");

      req.user = {
        id: decoded.id,
        role: decoded.role
      };

      if (roles.length && !roles.includes(decoded.role)) {
        return res.status(403).json({ message: "Forbidden" });
      }

      next();
    } catch (e) {
      return res.status(401).json({ error: e.message });
    }
  };
};

module.exports = checkToken;
