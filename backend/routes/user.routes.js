const express = require("express");
const router = express.Router();
const { register, login, logout,me } = require("../controller/user.controller");
const authenticate = require("../middleware/authorized");


router.post("/signup",register);
router.post("/login", login);
router.get("/logout", logout);
router.get("/me", authenticate, me); 
module.exports = router;
