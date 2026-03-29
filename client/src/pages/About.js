export default function About() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #667eea, #764ba2)",
        paddingBottom: "40px",
        fontFamily: "Segoe UI, sans-serif",
      }}
    >
      {/* 🔥 HERO SECTION */}
      <div
        style={{
          height: "250px",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          color: "white",
          textAlign: "center",
        }}
      >
        <h1 style={{ fontSize: "40px", letterSpacing: "1px" }}>
          About ALIET
        </h1>
      </div>

      {/* 🔥 MAIN CARD */}
      <div
        style={{
          maxWidth: "900px",
          margin: "auto",
          background: "white",
          padding: "30px",
          borderRadius: "15px",
          boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
        }}
      >
        <p style={{ fontSize: "16px", lineHeight: "1.7", color: "#444" }}>
          Andhra Loyola Institute of Engineering & Technology (ALIET) is a premier
          institution committed to excellence in technical education, innovation,
          and research. Established with a vision to empower students with
          knowledge and skills, ALIET provides a dynamic learning environment.
        </p>

        {/* 🔥 MISSION + VISION CARDS */}
        <div
          style={{
            display: "flex",
            gap: "20px",
            marginTop: "25px",
            flexWrap: "wrap",
          }}
        >
          <div style={cardStyle("#00c6ff", "#0072ff")}>
            <h3>🎯 Mission</h3>
            <p>
              To nurture young minds into skilled professionals with strong
              ethical values and technical expertise.
            </p>
          </div>

          <div style={cardStyle("#f7971e", "#ffd200")}>
            <h3>🚀 Vision</h3>
            <p>
              To be a center of excellence in engineering education and research
              at a global level.
            </p>
          </div>
        </div>

        {/* 🔥 FACILITIES */}
        <h2
          style={{
            color: "#0b3c5d",
            marginTop: "30px",
            textAlign: "center",
          }}
        >
          Our Facilities
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px,1fr))",
            gap: "15px",
            marginTop: "20px",
          }}
        >
          {[
            "🏫 Modern Laboratories",
            "👨‍🏫 Experienced Faculty",
            "📚 Digital Library",
            "💼 Placements & Training",
          ].map((item, index) => (
            <div
              key={index}
              style={{
                background: "#f5f7fa",
                padding: "15px",
                borderRadius: "10px",
                textAlign: "center",
                boxShadow: "0 3px 10px rgba(0,0,0,0.1)",
              }}
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* 🔥 Reusable Gradient Card */
const cardStyle = (c1, c2) => ({
  flex: "1",
  minWidth: "250px",
  padding: "20px",
  borderRadius: "12px",
  color: "white",
  background: `linear-gradient(to right, ${c1}, ${c2})`,
  boxShadow: "0 5px 15px rgba(0,0,0,0.2)",
});