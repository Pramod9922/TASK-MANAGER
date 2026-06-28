const express = require("express");
const bcrypt = require("bcryptjs");
const User = require("../models/User");
const jwt = require("jsonwebtoken");


const router = express.Router();


router.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const userExists = await User.findOne({ email });

    if (userExists) {
      return res.status(400).json({
        message: "User already exists"
      });
    }
    const salt = await bcrypt.genSalt(10);

    const hashedPassword = await bcrypt.hash( password, salt );

    const user = await User.create({
      name,
      email,
      password: hashedPassword
    });

    res.status(201).json({
      message: "User Registered",
      user,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});


router.post("/login", async (req, res) => {
console.log("Login route hit");
  
    try {

       console.log("Request body:", req.body);

        const { email, password } = req.body;
        console.log("Email:", email, "Password:", password);

        // Check User Exists

        const existingUser = await User.findOne({ email });

        if (!existingUser) {

            return res.status(400).json({
                message: "User Not Found"
            });

        }

        // Check Password

        const isMatch = await bcrypt.compare(
            password,
            existingUser.password
        );

        if (!isMatch) {

            return res.status(400).json({
                message: "Invalid Password"
            });

        }

        // Generate JWT Token

        const token = jwt.sign(

            {
                id: existingUser._id
            },

            "mysecretkey",

            {
                expiresIn: "1d"
            }

        );

        res.status(200).json({

            message: "Login Successful",
            token

        });

    }

    catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

});

module.exports = router;