import { useDispatch } from "react-redux";
import { logout } from "../features/auth/authSlice";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import API from "../api/axios";

const AdminDashboard = () => {

  const [allForms,setAllForms] = useState([]);

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleLogout = ()=>{
    dispatch(logout());8
    navigate("/");
    };

  const fetchAllForms = async ()=>{
    try{
      const res = await API.get("/forms/all");
      setAllForms(res.data);
    }catch(err){
      console.log(err);
      alert("Admin access only or error");
    }
  };

  useEffect(()=>{
    fetchAllForms();
  },[]);

  return (
    <div style={{padding:"40px"}}>
      <h2>Admin Dashboard</h2>
      <h4>All User Submissions</h4>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>User</th>
            <th>Email</th>
            <th>Place</th>
            <th>Country</th>
            <th>Profession</th>
            <th>Company</th>
          </tr>
        </thead>

        <tbody>
          {allForms.map((f)=>(
            <tr key={f._id}>
              <td>{f.userId?.name}</td>
              <td>{f.userId?.email}</td>
              <td>{f.place}</td>
              <td>{f.country}</td>
              <td>{f.profession}</td>
              <td>{f.company}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <button onClick={handleLogout} style={{float:"right"}}>
        Logout
      </button>

    </div>
  );
};

export default AdminDashboard;