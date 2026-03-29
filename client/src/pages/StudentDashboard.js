/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect, useState } from "react";
import axios from "axios";

export default function StudentDashboard() {
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user"))
  );
  const [events, setEvents] = useState([]);
  const [leaderboard, setLeaderboard] = useState([]);

  useEffect(() => {
    if (user) {
      fetchAll();
    }
  },[]);

  const fetchAll = async () => {
    try {
      const userRes = await axios.get(
        `http://localhost:5000/api/users/${user._id}`
      );
      setUser(userRes.data);
      localStorage.setItem("user", JSON.stringify(userRes.data));

      const eventRes = await axios.get("http://localhost:5000/api/events");
      setEvents(eventRes.data);

      const leaderRes = await axios.get(
        "http://localhost:5000/api/users/leaderboard/all"
      );
      setLeaderboard(leaderRes.data);

    } catch (err) {
      console.log(err);
    }
  };

  const register = async (id) => {
    await axios.post(
      `http://localhost:5000/api/events/register/${id}`,
      { userId: user._id }
    );
    fetchAll();
  };

  if (!user) return <h2>Login First</h2>;

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>🎮 Student Arena</h1>

      {/* PROFILE */}
      <div style={styles.profile}>
        <h2>{user.name}</h2>
        <p style={styles.points}>⭐ {user.points} Points</p>

        <div style={styles.badges}>
          <span>🔥 Active</span>
          <span>🏅 Achiever</span>
          <span>🚀 Performer</span>
        </div>
      </div>

      {/* EVENTS */}
      <div style={styles.card}>
        <h3>📅 Events</h3>
        {events.map((e)=>(
          <div key={e._id} style={styles.row}>
            <span>{e.name}</span>
            <button style={styles.btn} onClick={()=>register(e._id)}>
              Join
            </button>
          </div>
        ))}
      </div>

      {/* LEADERBOARD */}
      <div style={styles.card}>
        <h3>🏆 Leaderboard</h3>
        {leaderboard.map((u,i)=>(
          <p key={i}>#{i+1} {u.name} - {u.points}</p>
        ))}
      </div>
    </div>
  );
}

/* 🎨 STYLES */
const styles = {
  container:{
    padding:"30px",
    minHeight:"100vh",
    background:"linear-gradient(135deg,#667eea,#764ba2)",
    fontFamily:"Segoe UI",
    color:"white"
  },
  title:{textAlign:"center"},
  profile:{
    background:"rgba(255,255,255,0.2)",
    padding:"20px",
    borderRadius:"15px",
    textAlign:"center",
    marginBottom:"20px"
  },
  points:{fontSize:"20px",fontWeight:"bold"},
  badges:{
    display:"flex",
    justifyContent:"center",
    gap:"10px"
  },
  card:{
    background:"white",
    color:"black",
    padding:"20px",
    borderRadius:"12px",
    margin:"20px auto",
    maxWidth:"500px"
  },
  row:{
    display:"flex",
    justifyContent:"space-between",
    margin:"10px 0"
  },
  btn:{
    background:"#667eea",
    color:"white",
    border:"none",
    padding:"6px 12px",
    borderRadius:"6px"
  }
};