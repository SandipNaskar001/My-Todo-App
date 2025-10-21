const jwt = require("jsonwebtoken");

const generateToken = (userId, res) => {
  const jwtToken = jwt.sign({ userId }, process.env.JWT_SECRET_KEY, {
    expiresIn: "10d",
  });

  res.cookie("jwt", jwtToken, {
    httpOnly: true,
    secure: false, 
    sameSite: "lax",
    path: "/", 
    maxAge: 10 * 24 * 60 * 60 * 1000, 
  });

  return jwtToken;
};

module.exports = generateToken;
