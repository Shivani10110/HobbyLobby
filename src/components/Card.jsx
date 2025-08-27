import { useEffect, useState } from "react";
import axios from "axios";
import { Card, CardMedia, CardContent, Typography, Grid } from "@mui/material";

export default function Explore() {
  const [profiles, setProfiles] = useState([]);

  useEffect(() => {
    const fetchProfiles = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get("http://localhost:8080/api/explore", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setProfiles(res.data);
      } catch (err) {
        console.error("Error fetching profiles", err);
      }
    };
    fetchProfiles();
  }, []);

  return (
    <div style={{ backgroundColor: "#1a001f", minHeight: "100vh", padding: "20px" }}>
      <Typography variant="h4" style={{ color: "violet", marginBottom: "20px", textAlign: "center" }}>
        Explore New Hobbies & People
      </Typography>
      <Grid container spacing={3}>
        {profiles.map((profile, index) => (
          <Grid item xs={12} sm={6} md={4} lg={3} key={index}>
            <Card style={{ backgroundColor: "#2a0033", color: "#fff", cursor: "pointer" }}>
              <CardMedia
                component="img"
                height="200"
                image={profile.profilePic || "https://via.placeholder.com/200"}
                alt="profile pic"
              />
              <CardContent>
                <Typography variant="h6">{profile.name}</Typography>
                <Typography variant="body2" style={{ color: "#bbb" }}>
                  {profile.hobby || "No hobbies added"}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </div>
  );
}
