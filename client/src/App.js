import { BrowserRouter, Routes, Route } from "react-router-dom";

// 🔹 Common UI
import Navbar from "./components/Navbar";
import Header from "./components/Header";
import Chatbot from "./components/Chatbot";

// 🔹 Pages
import Home from "./pages/Home";
import About from "./pages/About";
import Clubs from "./pages/Clubs";
import Contact from "./pages/Contact";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import StudentDashboard from "./pages/StudentDashboard";
import AdminDashboard from "./pages/AdminDashboard";


function App() {
  return (
    <BrowserRouter>

      {/* 🔥 Show Navbar + Header on all pages */}
      <Header />
      <Navbar />
      <Chatbot />

      <Routes>
        {/* ✅ MAIN WEBSITE */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/clubs" element={<Clubs />} />
        <Route path="/contact" element={<Contact />} />

        {/* ✅ AUTH */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* ✅ DASHBOARDS */}
        <Route path="/student" element={<StudentDashboard />} />
        <Route path="/admin" element={<AdminDashboard />} />
      </Routes>

    </BrowserRouter>
  );
}

export default App;