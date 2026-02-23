import { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { logout } from "../features/auth/authSlice";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

const UserDashboard = () => {

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleLogout = ()=>{
    dispatch(logout());
    navigate("/");
    };

  const [form,setForm] = useState({
    fullName:"",
    email:"",
    phone:"",
    place:"",
    country:"",
    profession:"",
    company:"",
    message:""
  });

  const [myForms,setMyForms] = useState([]);

  const handleChange = (e)=>{
    setForm({...form,[e.target.name]:e.target.value});
  };

  const handleSubmit = async (e)=>{
    e.preventDefault();

    try{
      await API.post("/forms/submit", form);
      alert("Form submitted");

      fetchMyForms(); // refresh list
    }catch(err){
      console.log(err);
      alert("Error submitting form");
    }
  };

  const fetchMyForms = async ()=>{
    try{
      const res = await API.get("/forms/my");
      setMyForms(res.data);
    }catch(err){
      console.log(err);
    }
  };

  useEffect(()=>{
    fetchMyForms();
  },[]);

  return (
    <div style={{padding:"40px"}}>
      <h2>User Dashboard</h2>

      <form onSubmit={handleSubmit}>
        <input name="fullName" placeholder="Full Name" onChange={handleChange}/><br/><br/>
        <input name="email" placeholder="Email" onChange={handleChange}/><br/><br/>
        <input name="phone" placeholder="Phone" onChange={handleChange}/><br/><br/>
        <input name="place" placeholder="Place" onChange={handleChange}/><br/><br/>
        <input name="country" placeholder="Country" onChange={handleChange}/><br/><br/>
        <input name="profession" placeholder="Profession" onChange={handleChange}/><br/><br/>
        <input name="company" placeholder="Company" onChange={handleChange}/><br/><br/>
        <textarea name="message" placeholder="Message" onChange={handleChange}/><br/><br/>

        <button type="submit">Submit Form</button>
      </form>

      <hr/>
      <h3>My Submissions</h3>

      {myForms.map((f)=>(
        <div key={f._id} style={{border:"1px solid gray",margin:"10px",padding:"10px"}}>
          <p><b>{f.fullName}</b></p>
          <p>{f.place}, {f.country}</p>
          <p>{f.profession}</p>
        </div>
      ))}
    <button onClick={handleLogout} style={{float:"right"}}>
        Logout
    </button>
    </div>
  );
};

export default UserDashboard;