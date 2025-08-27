import { useState, useEffect } from "react";
import { TextField, Button, Paper, Typography } from "@mui/material";
import io from "socket.io-client";

const socket = io("http://localhost:8080");

export default function Chat() {
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);

  useEffect(() => {
    socket.on("receive_message", (data) => {
      setChat((prev) => [...prev, data]);
    });
    return () => socket.off("receive_message");
  }, []);

  const sendMessage = () => {
    if (message.trim() === "") return;
    const newMessage = { text: message, sender: "You" };
    socket.emit("send_message", newMessage);
    setChat((prev) => [...prev, newMessage]);
    setMessage("");
  };

  return (
    <div style={{ backgroundColor: "#1a001f", minHeight: "100vh", padding: "20px" }}>
      <Typography variant="h4" style={{ color: "violet", marginBottom: "20px" }}>Chat</Typography>
      <Paper style={{ padding: "20px", backgroundColor: "#2a0033", color: "#fff", height: "70vh", overflowY: "auto" }}>
        {chat.map((msg, idx) => (
          <Typography key={idx} style={{ margin: "5px 0" }}>
            <strong>{msg.sender}: </strong> {msg.text}
          </Typography>
        ))}
      </Paper>
      <div style={{ display: "flex", marginTop: "20px" }}>
        <TextField
          fullWidth
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type a message..."
          InputLabelProps={{ style: { color: "#bbb" } }}
          sx={{ input: { color: "#fff" } }}
        />
        <Button variant="contained" style={{ marginLeft: 10, backgroundColor: "#800080" }} onClick={sendMessage}>
          Send
        </Button>
      </div>
    </div>
  );
}
