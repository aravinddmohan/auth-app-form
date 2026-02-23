import { useState } from "react";
import { useDispatch } from "react-redux";
import { setCredentials } from "../features/auth/authSlice";
import API from "../api/axios";
import { useNavigate } from "react-router-dom";

const Login = () => {

  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogin = async (e)=>{
    e.preventDefault();

    try{
      const res = await API.post("/auth/login",{email,password});

      // store in redux
      dispatch(setCredentials(res.data));

      // redirect based on role
      if(res.data.user.role === "admin"){
        navigate("/admin");
      }else{
        navigate("/dashboard");
      }

    }catch(err){
      alert("Login failed");
      console.log(err);
    }
  };

  return (
    <div style={{padding:"40px"}}>
      <h2>Login</h2>

      <form onSubmit={handleLogin}>
        <input
          placeholder="Email"
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
        /><br/><br/>

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e)=>setPassword(e.target.value)}
        /><br/><br/>

        <button type="submit">Login</button>
      </form>
      <p>Don't have an account? <a href="/register">Register</a></p>
    </div>
  );
};

export default Login;