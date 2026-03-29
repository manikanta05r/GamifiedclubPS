import React, { useEffect, useState } from "react";
import axios from "axios";

export default function AdminDashboard() {
  const [events, setEvents] = useState([]);
  const [event, setEvent] = useState({ name: "", club: "", date: "" });
  const [analysis, setAnalysis] = useState([]);

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    const res = await axios.get("http://localhost:5000/api/events");
    setEvents(res.data);
  };

  const createEvent = async () => {
    await axios.post("http://localhost:5000/api/events/create", event);
    fetchEvents();
  };

  const approve = async (eventId, userId) => {
    await axios.post(
      `http://localhost:5000/api/events/approve/${eventId}/${userId}`,
      { points: 50 }
    );
    fetchEvents();
  };

  // 🔥 ANALYSIS (TOP ACTIVE USERS)
  const handleAnalysis = async () => {
    const res = await axios.get(
      "http://localhost:5000/api/users/leaderboard/all"
    );
    setAnalysis(res.data.slice(0, 5));
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>⚙️ Admin Control Center</h1>

      {/* CREATE EVENT */}
      <div style={styles.card}>
        <h3>Create Event</h3>
        <input style={styles.input} placeholder="Name"
          onChange={e=>setEvent({...event,name:e.target.value})}/>
        <input style={styles.input} placeholder="Club"
          onChange={e=>setEvent({...event,club:e.target.value})}/>
        <input style={styles.input} placeholder="Date"
          onChange={e=>setEvent({...event,date:e.target.value})}/>
        <button style={styles.btn} onClick={createEvent}>Create</button>
      </div>

      {/* EVENTS */}
      <div style={styles.card}>
        <h3>Event Management</h3>
        {events.map((e)=>(
          <div key={e._id} style={styles.eventBox}>
            <h4>{e.name}</h4>

            {e.participants.map((p,i)=>(
              <div key={i} style={styles.row}>
                <span>{p.name} ({p.status})</span>

                {p.status==="pending" && (
                  <button style={styles.approveBtn}
                    onClick={()=>approve(e._id,p.userId)}>
                    Approve
                  </button>
                )}
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* 🔥 ANALYSIS */}
      <div style={styles.card}>
        <h3>📊 Performance Analysis</h3>
        <button style={styles.analysisBtn} onClick={handleAnalysis}>
          Show Top Active Students
        </button>

        {analysis.map((u,i)=>(
          <p key={i}>🏅 {u.name} - {u.points} pts</p>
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
    background:"linear-gradient(135deg,#1d2671,#c33764)",
    fontFamily:"Segoe UI",
    color:"white"
  },
  title:{textAlign:"center",marginBottom:"20px"},
  card:{
    background:"rgba(255,255,255,0.1)",
    backdropFilter:"blur(10px)",
    padding:"20px",
    margin:"20px auto",
    maxWidth:"600px",
    borderRadius:"15px"
  },
  input:{
    display:"block",
    width:"100%",
    margin:"10px 0",
    padding:"10px",
    borderRadius:"8px",
    border:"none"
  },
  btn:{
    background:"#00c6ff",
    color:"white",
    padding:"10px",
    border:"none",
    borderRadius:"8px",
    cursor:"pointer"
  },
  approveBtn:{
    background:"#00ff99",
    border:"none",
    padding:"6px 10px",
    borderRadius:"6px"
  },
  analysisBtn:{
    background:"#ff9800",
    padding:"10px",
    border:"none",
    borderRadius:"8px",
    marginBottom:"10px"
  },
  eventBox:{marginBottom:"15px"},
  row:{display:"flex",justifyContent:"space-between"}
};