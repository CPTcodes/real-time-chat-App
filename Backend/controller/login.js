import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import dotenv from 'dotenv'

import User from "../models/userModel.js";

dotenv.config();   

const loginController = async (req, res) => {
  const { username, password } = req.body;
  const secretKey = process.env.MY_SECRET_KEY;

  try {
    const user = await User.findOne({ username });

    const checkPass = await bcrypt.compare(password, user.hashedPassword);

    if (!checkPass) {
      return res.status(400).json({
        message: "incorrect password, try again",
      });
    }

    const payload = {
      username: user.username,
      userId: user._id,
    };

    let token = jwt.sign(payload, secretKey, {
      expiresIn: "4h",
    });

    console.log("Successfully loggedin");

    res.status(200).json({
      id: user._id,
      token: token,
      message: "Successfully Logged in",
    });
  } catch (error) {
    console.log("error logging in ", error);
  }
};

export default loginController;
