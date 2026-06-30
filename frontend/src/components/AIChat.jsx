import { useState } from "react";

export default function AIChat() {
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);

  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Hello. I am the AI Disaster Assistant. Ask me about floods, weather, resources or emergency response.",
    },
  ]);

  const askAI = async () => {
    if (!question.trim()) return;

    const userMessage = {
      role: "user",
      text: question,
    };

    setMessages((prev) => [...prev, userMessage]);

    setLoading(true);

    try {
      const response = await fetch("http://127.0.0.1:8000/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: question,
        }),
      });

      const data = await response.json();

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: data.answer,
        },
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: "Unable to contact AI service.",
        },
      ]);
    }

    setLoading(false);
    setQuestion("");
  };

  return (
    <div className="card">
      <h2>🤖 AI Disaster Assistant</h2>

      <div
        style={{
          height: "320px",
          overflowY: "auto",
          background: "#071a33",
          padding: "15px",
          borderRadius: "12px",
          marginBottom: "15px",
        }}
      >
        {messages.map((msg, index) => (
          <div
            key={index}
            style={{
              textAlign: msg.role === "user" ? "right" : "left",

              marginBottom: "12px",
            }}
          >
            <div
              style={{
                display: "inline-block",
                padding: "10px 14px",
                borderRadius: "12px",

                background: msg.role === "user" ? "#2563eb" : "#0f294d",

                color: "white",

                maxWidth: "80%",
              }}
            >
              {msg.text}
            </div>
          </div>
        ))}

        {loading && <p>🤖 Thinking...</p>}
      </div>

      <input
        placeholder="Ask AI about floods, weather, evacuation..."
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") askAI();
        }}
      />

      <button
        style={{
          width: "100%",
          marginTop: "10px",
        }}
        onClick={askAI}
      >
        Ask AI
      </button>
    </div>
  );
}
