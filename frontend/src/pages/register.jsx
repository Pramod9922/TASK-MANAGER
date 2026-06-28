import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async () => {
    try {
      await axios.post(
        "http://localhost:5000/api/auth/register",

        {
          name,
          email,
          password,
        },
      );

      alert("Register Successful");
      navigate("/Login");
    } catch (error) {
      alert(error.response.data.message);
    }
  };

  return (
     
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "100vh",
        border: "10px solid #090df2",
        padding: "20px",
        margin: "20px",
        backgroundColor: "#b16fc9",
        width: "600px",
      }}>
      <h1
      style={{color:"#000100",fontSize:"80px"}}>Register</h1>
<br />
      <br />
      <br />
      <input style={{ marginBottom: "10px", height: "30px", width: "400px" ,borderRadius:"5px",border:"3px solid black",padding:"5px"}}
        type="text"
        placeholder="Name"
        onChange={(e) => setName(e.target.value)}
      />
<br />
   

      <input style={{ marginBottom: "10px", height: "30px", width: "400px" ,borderRadius:"5px",border:"3px solid black",padding:"5px"}}
        type="email"
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
      />

     
      
      <br />

      <input style={{ marginBottom: "10px", height: "30px", width: "400px" ,borderRadius:"5px",border:"3px solid black",padding:"5px"}}
        type="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <br />
      <br />

      <button onClick={handleRegister} style={{ height: "40px", width: "150px", borderRadius: "5px", border: "3px solid black", padding: "10px",backgroundColor:"#7fe281",fontSize:"20px",cursor:"pointer"}}>  
        Register
      </button>
<br />
      <br />
      <p style={{ color: "black",fontSize:"20px" }}>
  Already have an account?    
  <button onClick={() => navigate("/login")} style={{ height: "40px", width: "150px", borderRadius: "5px", border: "3px solid black", padding: "10px",backgroundColor:"#d23131",fontSize:"20px",cursor:"pointer"}}  >
    Login
  </button>
</p>

    </div>
   
  );
}

export default Register;
