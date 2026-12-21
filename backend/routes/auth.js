const express = require('express');
const router = express.Router();
const User = require('../models/User');
const { body, validationResult } = require("express-validator");
const bcrypt = require("bcryptjs");
var jwt = require('jsonwebtoken');
const fetchuser = require('../middleware/fetchuser');

const JWT_SECRET = process.env.JWT_SECRET;

if (!JWT_SECRET) {
    throw new Error("JWT_SECRET is missing");
}
//ROUTE 1: create  a user using: POST "/api/auth/createuser".No login required
router.post('/createuser',
   //validation rules
   [
    body("name").notEmpty().withMessage("Name is required"),
    body("email").isEmail().withMessage("Enter valid email"),
    body("password").isLength({ min: 8 }).withMessage("Password minimum 8 characters")
  ],
   async (req,res)=>{
      //validation result
    const result = validationResult(req);
    //check error:
    if (!result.isEmpty()) {
      return res.status(400).json({
        errors: result.array(),
      });

  }
  try {
      const { name, email, password } = req.body;
      // 🆕 ADDED: duplicate user check
      let userExist = await User.findOne({ email });

      if (userExist) {
        return res.status(400).json({
          success: false,
          error: "User already exists",
        });
      }
      // password hash
      const salt = await bcrypt.genSalt(10);
      const secPass = await bcrypt.hash(password, salt);

      //const user = new User(req.body);
      const user = new User({
        name,
        email,
        password: secPass,
      });
      // save user
      await user.save();   // 🔥 MongoDB save

      // for jwt
      const data = {
        user: {
          id: user.id,
        },
      };

      const authToken = jwt.sign(data,JWT_SECRET);
  res.json({
        success: true,
        authToken
  });
}
  catch (error) {
      res.status(500).json({
        success: false,
        error: error.message,
      });
    }
  }
);

//ROUTE 2: Authenticate a user using: POST "/api/auth/createuser".No login required
router.post('/login',
   // 🆕 ADDED: new endpoint
  [
    body("email").isEmail().withMessage("Enter valid email"),
    body("password").exists().withMessage("Password is required"),
  ],

  async (req, res) => {

    const result = validationResult(req);

    if (!result.isEmpty()) {
      return res.status(400).json({
        errors: result.array(),
      });
    }
    try {

      const { email, password } = req.body;

      // 🆕 ADDED: find user
      const user = await User.findOne({ email });

      // user not found
      if (!user) {
        return res.status(400).json({
          success: false,
          error: "Invalid credentials",
        });
      }

            // compare password
      const passwordCompare = await bcrypt.compare(
        password,
        user.password
      );

      if (!passwordCompare) {
        return res.status(400).json({
          success: false,
          error: "Invalid credentials",
        });
      }
       // 🆕 ADDED: JWT create(payload fuction)
      const data = {
        user: {
          id: user.id,
        },
      };

      const authToken = jwt.sign(data, JWT_SECRET);

      res.json({
        success: true,
        authToken
      });

    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message,
      });
    }
  }
);

//ROUTE 3: get loggedin user details using: post "/api/auth/getuser". login required
router.post('/getuser',fetchuser, async (req, res) => {

  try {

    // ✅ FIXED:
    // get user id from token middleware

    const userId = req.user.id;

    // get user except password
    const user = await User.findById(userId)
      .select("-password");

    // send user
    res.send(user);

  } catch (error) {
    console.error(error.message);

    res.status(500).send("Internal Server Error");

  }
});
  
module.exports =router;