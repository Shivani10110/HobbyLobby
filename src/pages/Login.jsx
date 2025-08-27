import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { Button, TextField, Paper, Typography } from "@mui/material";

export default function Login() {
  const [emailOrPhone, setEmailOrPhone] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await axios.post("http://localhost:8080/api/auth/login", {
        emailOrPhone,
        password,
      });
      localStorage.setItem("token", res.data.token);
      navigate("/explore");
    } catch (err) {
      alert("Invalid credentials!");
    }
  };

  return (
    <div style={{
      height: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: "#1a001f"
    }}>
      <Paper elevation={10} style={{ padding: 30, width: 400, backgroundColor: "#2a0033", color: "#fff" }}>
        <Typography variant="h5" gutterBottom align="center">Login</Typography>
        <TextField
          fullWidth
          margin="normal"
          label="Email or Phone"
          value={emailOrPhone}
          onChange={(e) => setEmailOrPhone(e.target.value)}
          InputLabelProps={{ style: { color: "#bbb" } }}
          sx={{ input: { color: "#fff" } }}
        />
        <TextField
          fullWidth
          margin="normal"
          type="password"
          label="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          InputLabelProps={{ style: { color: "#bbb" } }}
          sx={{ input: { color: "#fff" } }}
        />
        <Button
          variant="contained"
          fullWidth
          style={{ marginTop: 20, backgroundColor: "#800080" }}
          onClick={handleLogin}
        >
          Login
        </Button>
        <Typography style={{ marginTop: 15, textAlign: "center" }}>
          Don’t have an account? <span style={{ color: "violet", cursor: "pointer" }} onClick={() => navigate("/register")}>Register</span>
        </Typography>
      </Paper>
    </div>
  );
}
