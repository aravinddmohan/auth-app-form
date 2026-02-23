const Form = require("../models/Form");
/*SUBMIT FORM (user)*/
exports.submitForm = async (req,res)=>{
  try{
    const userId = req.user.id; // JWT middleware

    const { fullName, email, phone, place, country, profession, company, message } = req.body;

    const form = await Form.create({
      userId,
      fullName,
      email,
      phone,
      place,
      country,
      profession,
      company,
      message
    });

    res.json({msg:"Form submitted", form});
  }catch(err){
    res.status(500).json({error:err.message});
  }
};


/*user dashboard*/
exports.getMyForms = async (req,res)=>{
  try{
    const userId = req.user.id;

    const forms = await Form.find({userId}).sort({createdAt:-1});

    res.json(forms);
  }catch(err){
    res.status(500).json({error:err.message});
  }
};


/*ADMIN: GET ALL FORMS*/
exports.getAllForms = async (req,res)=>{
  try{
    const forms = await Form.find()
      .populate("userId","name email") 
      .sort({createdAt:-1});

    res.json(forms);
  }catch(err){
    res.status(500).json({error:err.message});
  }
};