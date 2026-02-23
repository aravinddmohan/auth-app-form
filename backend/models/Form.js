const mongoose = require("mongoose");

const formSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  fullName: String,
  email: String,
  phone: String,

  place: String,
  country: String,

  profession: String,
  company: String,

  message: String

},{ timestamps:true });

module.exports = mongoose.model("Form", formSchema);