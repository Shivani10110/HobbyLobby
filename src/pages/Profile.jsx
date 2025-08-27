import { useEffect, useState } from "react";
import axios from "axios";
import { Avatar, Typography, Grid, Card, CardMedia, CardContent } from "@mui/material";

export default function Profile() {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get("http://localhost:8080/api/profile/me", {
          headers: { Authorization: `Bearer ${token}` }
        });
        setProfile(res.data);
      } catch (err) {
        console.error("Error fetching profile", err);
      }
    };
    fetchProfile();
  }, []);

  if (!profile) return <Typography style={{ color: "#fff" }}>Loading...</Typography>;

  return (
    <div style={{ backgroundColor: "#1a001f", minHeight: "100vh", padding: "20px" }}>
      <div style={{ display: "flex", alignItems: "center", marginBottom: "20px" }}>
        <Avatar src={profile.profilePic || "https://via.placeholder.com/150"} sx={{ width: 80, height: 80 }} />
        <div style={{ marginLeft: "20px" }}>
          <Typography variant="h5" style={{ color: "violet" }}>{profile.name}</Typography>
          <Typography variant="body1" style={{ color: "#bbb" }}>{profile.bio || "No bio added"}</Typography>
        </div>
      </div>

      <Typography variant="h6" style={{ color: "#fff", marginBottom: "15px" }}>Hobbies</Typography>
      <Typography variant="body2" style={{ color: "violet", marginBottom: "30px" }}>
        {profile.hobbies?.join(", ") || "No hobbies added"}
      </Typography>

      <Typography variant="h6" style={{ color: "#fff", marginBottom: "15px" }}>Posts</Typography>
      <Grid container spacing={3}>
        {profile.posts?.map((post, idx) => (
          <Grid item xs={12} sm={6} md={4} key={idx}>
            <Card style={{ backgroundColor: "#2a0033", color: "#fff" }}>
              <CardMedia
                component={post.type === "video" ? "video" : "img"}
                controls={post.type === "video"}
                height="200"
                image={post.mediaUrl}
                alt="post"
              />
              <CardContent>
                <Typography variant="body2" style={{ color: "#fff" }}>{post.caption}</Typography>
                <Typography variant="caption" style={{ color: "#bbb" }}>
                  {new Date(post.createdAt).toLocaleDateString()}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </div>
  );
}
