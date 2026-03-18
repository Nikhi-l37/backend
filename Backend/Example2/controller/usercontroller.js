const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../model/User");



exports.createUser = async (req, res) => {
   try {
      const user = new User(req.body);
      await user.save();

      res.status(201).json({
         success: true,
         data: user
      });

   } catch (error) {
      res.status(400).json({
         success: false,
         message: error.message
      });
   }
};



exports.loginUser = async (req, res) => {

   try {

      const { email, password } = req.body;

      // Check if email exists
      const user = await User.findOne({ email });

      if (!user) {
         return res.status(401).json({
            success: false,
            message: "Invalid credentials"
         });
      }

      // Compare password
      const isMatch = await bcrypt.compare(password, user.password);

      if (!isMatch) {
         return res.status(401).json({
            success: false,
            message: "Invalid credentials"
         });
      }

      // Generate JWT token
      const token = jwt.sign(
         { id: user._id },
         process.env.JWT_SECRET,
         { expiresIn: "1d" }
      );

      res.status(200).json({
         success: true,
         token
      });

   } catch (error) {

      res.status(500).json({
         success: false,
         message: error.message
      });

   }
};


// GET ALL USERS
exports.getUsers = async (req, res) => {
   try {
      const users = await User.find();

      res.status(200).json({
         success: true,
         data: users
      });

   } catch (error) {
      res.status(500).json({
         success: false,
         message: error.message
      });
   }
};


// UPDATE USER
exports.updateUser = async (req, res) => {
   try {

      const user = await User.findByIdAndUpdate(
         req.params.id,
         req.body,
         { new: true, runValidators: true }
      );

      if (!user) {
         return res.status(404).json({
            success: false,
            message: "User not found"
         });
      }

      res.status(200).json({
         success: true,
         data: user
      });

   } catch (error) {
      res.status(400).json({
         success: false,
         message: error.message
      });
   }
};



// DELETE USER
exports.deleteUser = async (req, res) => {
   try {

      const user = await User.findByIdAndDelete(req.params.id);

      if (!user) {
         return res.status(404).json({
            success: false,
            message: "User not found"
         });
      }

      res.status(200).json({
         success: true,
         message: "User deleted successfully"
      });

   } catch (error) {
      res.status(500).json({
         success: false,
         message: error.message
      });
   }
};