const express = require("express");
const router = express.Router();
const {verifyToken} = require("../middleware/authMiddleware");
const {isAdmin} = require("../middleware/adminMiddleware");

router.get("/user", verifyToken, (req,res)=>{
  res.json({msg:"Welcome user", user:req.user});
});

router.get("/admin", verifyToken, isAdmin, (req,res)=>{
  res.json({msg:"Welcome admin"});
});

module.exports = router;