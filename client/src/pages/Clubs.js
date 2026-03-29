export default function Clubs() {
  const clubs = [
    {
      name: "Coding Club",
      desc: "Enhance your programming and problem-solving skills.",
      color: "#00a8a8"
    },
    {
      name: "Robotics Club",
      desc: "Build robots and explore automation technologies.",
      color: "#ff6b6b"
    },
    {
      name: "Cultural Club",
      desc: "Showcase your talents in music, dance, and arts.",
      color: "#6c5ce7"
    },
    {
      name: "Sports Club",
      desc: "Participate in indoor and outdoor sports activities.",
      color: "#f39c12"
    }
  ];

  return (
    <div
      style={{
        padding: "40px",
        background: "linear-gradient(to right, #eef2f3, #dfe9f3)",
        minHeight: "90vh",
      }}
    >
      {/* Title */}
      <h1
        style={{
          textAlign: "center",
          color: "#0b3c5d",
          marginBottom: "30px",
        }}
      >
        Our Clubs
      </h1>

      {/* Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px,1fr))",
          gap: "25px",
        }}
      >
        {clubs.map((club, index) => (
          <div
            key={index}
            style={{
              background: "white",
              padding: "25px",
              borderRadius: "15px",
              boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
              textAlign: "center",
              transition: "0.3s",
              borderTop: `5px solid ${club.color}`,
            }}
          >
            <h2 style={{ color: club.color }}>{club.name}</h2>

            <p style={{ margin: "15px 0", color: "#555" }}>
              {club.desc}
            </p>

            <button
              style={{
                padding: "10px 20px",
                background: club.color,
                border: "none",
                color: "white",
                borderRadius: "20px",
                cursor: "pointer",
                transition: "0.3s",
              }}
            >
              Join
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}