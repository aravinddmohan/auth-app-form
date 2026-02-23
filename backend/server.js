const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

/* routes */
const authRoutes = require("./routes/authRoutes");
app.use("/api/auth", authRoutes);

const formRoutes = require("./routes/formRoutes");
app.use("/api/forms", formRoutes);

app.get("/", (req,res)=>{
  res.send("API running");
});

const PORT = process.env.PORT || 5000;

app.get("/check", (req,res)=>{
  res.send("working");
});

/* DB connect */
mongoose.connect(process.env.MONGO_URI)
.then(()=>{
  console.log("MongoDB connected");
  app.listen(PORT, ()=> console.log("Server running on", PORT));
})
.catch(err => console.log(err));