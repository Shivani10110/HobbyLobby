import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { Button, TextField, Paper, Typography } from "@mui/material";

export default function Register() {
  const [emailOrPhone, setEmailOrPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const navigate = useNavigate();

  const handleRegister = async () => {
    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    try {
      await axios.post("http://localhost:8080/api/auth/register", {
        emailOrPhone,
        password,
      });
      alert("Account created successfully! Please login.");
      navigate("/");
    } catch (err) {
      alert("Registration failed!");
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
        <Typography variant="h5" gutterBottom align="center">Register</Typography>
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
        <TextField
          fullWidth
          margin="normal"
          type="password"
          label="Confirm Password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          InputLabelProps={{ style: { color: "#bbb" } }}
          sx={{ input: { color: "#fff" } }}
        />
        <Button
          variant="contained"
          fullWidth
          style={{ marginTop: 20, backgroundColor: "#800080" }}
          onClick={handleRegister}
        >
          Register
        </Button>
        <Typography style={{ marginTop: 15, textAlign: "center" }}>
          Already have an account?{" "}
          <span style={{ color: "violet", cursor: "pointer" }} onClick={() => navigate("/")}>
            Login
          </span>
        </Typography>
      </Paper>
    </div>
  );
}
