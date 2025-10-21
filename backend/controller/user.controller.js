const userModel = require("../model/user.model");
const zod = require("zod");
const bcrypt = require("bcrypt");

const generateToken = require("../jwt/token");
const userSchema = zod.object({
  email: zod.string().email({ message: "Invalid email address" }),
  username: zod
    .string()
    .min(3, { message: "username atleast 3 characters long" }),
  password: zod
    .string()
    .min(6, { message: "password atleast 6 characters long" }),
});
const register = async (req, res) => {
  try {
    const { username, email, password } = req.body;
    if (!email || !username || !password) {
      return res.status(400).json({
        message: "fill all fields other wise you cant register",
      });
    }
    const validation = userSchema.safeParse({ username, email, password });
    if (!validation.success) {
      return res.status(400).json({
        message: "not vaid username, email or password",
      });
    }
    const user = await userModel.findOne({ email });
    if (user) {
      return res.status(400).json({
        message: "Already exists user..",
      });
    }
    const hashPassword = await bcrypt.hash(password, 10);

    const newUser = new userModel({ username, email, password: hashPassword });
    await newUser.save();
    if (newUser) {
      const tok = await generateToken(newUser._id, res);
      res.status(200).json({
        message: "successfully created user",
        user: newUser._id,
        tok,
      });
    }
  } catch (error) {
    res.status(500).json({
      message: "Problems are there to register",
      error,
    });
  }
};

const login = async (req, res) => {
  const { email, password } = req.body;

  try {
    if (!email || !password) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    const user = await userModel.findOne({ email }).select("+password");

    if (!user) {
      return res.status(400).json({
        message: "User not found",
      });
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const tok = await generateToken(user._id, res);

    return res.status(200).json({
      message: "Login successful",
      user: user._id,
      tok,
    });
  } catch (error) {
    console.error("Error during login:", error);
    return res.status(500).json({
      message: "Error while logging in",
      error: error.message,
    });
  }
};

const logout = (req, res) => {
  // console.log("logout function called");

  try {
    res.clearCookie("jwt", {
      path: "/",
    });

    res.status(201).json({
      message: "user Logout successfully",
    });
  } catch (error) {
    res.status(400).json({
      message: "error happening to logout",
    });
  }
};

const me = async (req, res) => {
  try {
    const user = await userModel.findById(req.user._id).select("-password");
    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    res.status(200).json({
      message: "user Fetched successfully",
      user,
    });
  } catch (error) {
    res.status(401).json({
      message: "something error",
      error,
    });
  }
};

module.exports = { register, login, logout, me };
