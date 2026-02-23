import { useState } from "react";
import API from "../api/axios";
import { useNavigate } from "react-router-dom";

const Register = () => {

  const [formData,setFormData] = useState({
    name:"",
    email:"",
    password:""
  });

  const navigate = useNavigate();

  const handleChange = (e)=>{
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e)=>{
    e.preventDefault();

    try{
      await API.post("/auth/signup", formData);
      alert("Registered successfully!");
      navigate("/");
    }catch(err){
      alert("Registration failed");
      console.log(err);
    }
  };

  return (
    <div style={{padding:"40px"}}>
      <h2>Register</h2>

      <form onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="Name"
          value={formData.name}
          onChange={handleChange}
        /><br/><br/>

        <input
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
        /><br/><br/>

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
        /><br/><br/>

        <button type="submit">Register</button>
      </form>
    </div>
  );
};

export default Register;