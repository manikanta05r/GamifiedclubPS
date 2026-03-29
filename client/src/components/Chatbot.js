import React, { useState } from "react";

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { text: "Hi 👋 I'm your assistant! Ask me anything.", sender: "bot" }
  ]);
  const [input, setInput] = useState("");

  // 🔥 SIMPLE AI LOGIC
  const getBotReply = (msg) => {
    msg = msg.toLowerCase();

    if (msg.includes("login")) return "Click Login in the navbar to access your account.";
    if (msg.includes("signup")) return "Go to Signup page to create a new account.";
    if (msg.includes("events")) return "Visit the Events section to join available events.";
    if (msg.includes("points")) return "You earn points when admin approves your participation.";
    if (msg.includes("dashboard")) return "After login, you will be redirected to your dashboard.";
    if (msg.includes("contact")) return "Use Contact page to reach admins.";
    
    return "I'm still learning 🤖. Try asking about login, events, points!";
  };

  const sendMessage = () => {
    if (!input) return;

    const newMessages = [
      ...messages,
      { text: input, sender: "user" },
      { text: getBotReply(input), sender: "bot" }
    ];

    setMessages(newMessages);
    setInput("");
  };

  return (
    <>
      {/* 💬 CHAT BUTTON */}
      <div style={styles.chatBtn} onClick={() => setOpen(!open)}>
        💬
      </div>

      {/* CHAT WINDOW */}
      {open && (
        <div style={styles.chatBox}>
          <h3>AI Assistant 🤖</h3>

          <div style={styles.messages}>
            {messages.map((m, i) => (
              <div
                key={i}
                style={m.sender === "user" ? styles.userMsg : styles.botMsg}
              >
                {m.text}
              </div>
            ))}
          </div>

          <div style={styles.inputArea}>
            <input
              style={styles.input}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask something..."
            />
            <button style={styles.sendBtn} onClick={sendMessage}>
              Send
            </button>
          </div>
        </div>
      )}
    </>
  );
}

/* 🎨 STYLES */
const styles = {
  chatBtn: {
    position: "fixed",
    bottom: "20px",
    right: "20px",
    background: "#007bff",
    color: "white",
    padding: "15px",
    borderRadius: "50%",
    cursor: "pointer",
    fontSize: "20px",
  },
  chatBox: {
    position: "fixed",
    bottom: "80px",
    right: "20px",
    width: "300px",
    background: "white",
    borderRadius: "10px",
    padding: "10px",
    boxShadow: "0 5px 20px rgba(0,0,0,0.3)",
  },
  messages: {
    height: "200px",
    overflowY: "auto",
    marginBottom: "10px",
  },
  userMsg: {
    background: "#007bff",
    color: "white",
    padding: "8px",
    borderRadius: "8px",
    margin: "5px",
    textAlign: "right",
  },
  botMsg: {
    background: "#eee",
    padding: "8px",
    borderRadius: "8px",
    margin: "5px",
    textAlign: "left",
  },
  inputArea: {
    display: "flex",
  },
  input: {
    flex: 1,
    padding: "5px",
  },
  sendBtn: {
    background: "#28a745",
    color: "white",
    border: "none",
    padding: "5px 10px",
  },
};