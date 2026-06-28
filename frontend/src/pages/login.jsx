import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      console.log({email, password});
      const res = await axios.post("http://localhost:5000/api/auth/login",
         {email,password,});
         console.log(res.data);
                  console.log(res.data.token);


      localStorage.setItem("token", res.data.token);

      alert("Login Successful");

      navigate("/dashboard");
    } catch (error) {
      alert(error.response?.data?.message || "Login Failed");
    }
  };

  return (
    <div style={{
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
      <h1 style={{color:"#010601",fontSize:"80px"}}>Login</h1>

      <input style={{ marginBottom: "10px", height: "30px", width: "400px" ,borderRadius:"5px",border:"3px solid black",padding:"5px"}}
        type="email"
        placeholder="Enter Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <br />
      <br />

      <input style={{ marginBottom: "10px", height: "30px", width: "400px" ,borderRadius:"5px",border:"3px solid black",padding:"5px"}}
        type="password"
        placeholder="Enter Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <br />
      <br />

      <button onClick={handleLogin} style={{ height: "40px", width: "150px", borderRadius: "5px", border: "3px solid black", padding: "10px",backgroundColor:"#7fe281",fontSize:"20px",cursor:"pointer"}}>Login</button>

<br />
<br />
<br />

<p style={{ color: "black",fontSize:"20px" }}>
  Don't have an account?
  <button onClick={() => navigate("/")} style={{ height: "40px", width: "150px", borderRadius: "5px", border: "3px solid black", padding: "10px",backgroundColor:"#d23131",fontSize:"20px",cursor:"pointer"}}>
    Register
  </button>
</p>

    </div>
  );
}

export default Login;
