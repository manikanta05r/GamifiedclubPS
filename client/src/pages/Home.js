import bg from "../assets/Aliet.jpg";

export default function Home() {
  return (
    <div>

      {/* HERO SECTION */}
      <div
        style={{
          height: "90vh",
          backgroundImage: `url(${bg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          position: "relative",
        }}
      >
        {/* Overlay */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundColor: "rgba(0,0,0,0.5)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            color: "white",
            textAlign: "center",
          }}
        >
          <h1 style={{ fontSize: "50px" }}>Welcome to ALIET</h1>

          <p style={{ fontSize: "18px", maxWidth: "600px" }}>
            Explore clubs, participate in activities, and enhance your skills
            through our smart club management system.
          </p>
        </div>
      </div>

    </div>
  );
}