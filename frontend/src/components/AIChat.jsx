import { useState } from "react";

export default function AIChat() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");

  const askAI = async () => {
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

    setAnswer(data.answer);
  };

  return (
    <div className="card">
      <h2>🤖 AI Assistant</h2>

      <input
        placeholder="Ask about floods, weather, evacuation..."
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
        style={{
          width: "100%",
          padding: "12px",
          borderRadius: "10px",
          border: "none",
          marginBottom: "10px",
        }}
      />

      <button
        onClick={askAI}
        style={{
          width: "100%",
          padding: "12px",
          borderRadius: "10px",
        }}
      >
        Ask AI
      </button>

      {answer && (
        <div
          style={{
            marginTop: "15px",
            background: "#071a33",
            padding: "12px",
            borderRadius: "10px",
          }}
        >
          {answer}
        </div>
      )}
    </div>
  );
}
