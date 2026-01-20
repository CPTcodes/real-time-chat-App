import bcrypt from "bcrypt";
import User from "../models/userModel.js";

const SignUp = async (req, res) => {
  const { username, password } = req.body;
  const secretKey = process.env.MY_SECRET_KEY;
  try {
    if (!username || !password) {
      return res.status(404).json({
        message: "Please enter username n password",
      });
    }

    const checkUser = await User.findOne({ username });

    if (checkUser) {
      return res.status(409).json({
        message: "similar username found, try with another username",
      });
    }
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    const user = new User({
      username,
      hashedPassword,
    });
    await user.save();
     res.status(201).json({ message: "User created successfully" });
  } catch (error) {
    console.log("error", error);
    res.status(404).json({
      message: "Error in the username password signup",
    });
  }
};

export default SignUp;
