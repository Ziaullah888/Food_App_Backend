const jwt = require("jsonwebtoken");

module.exports = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization?.trim();
    console.log(authHeader)

    if (!authHeader) {
      return res.status(401).send({
        success: false,
        message: "Authorization token missing or invalid format",
      });
    }

    const token = authHeader.split(" ")[1];
    jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
      if (err) {
        return res.status(401).send({
          success: false,
          message: "Unauthorized Access",
        });
      }

      req.body.id = decoded.id;
      console.log("Decode: ", decoded.id)
      next();
    });
  } catch (error) {
    console.log("Auth Middleware Error:", error);
    res.status(401).send({
      success: false,
      message: "Provide valid token",
    });
  }
};
