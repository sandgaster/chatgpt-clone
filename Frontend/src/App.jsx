
import React, { useState } from "react";

function App() {
    const [messages, setMessages] = useState([
        {
            role: "assistant",
            content: "Hello! How can I help you today?"
        }
    ]);

    const [input, setInput] = useState("");
    const [loading, setLoading] = useState(false);

    let userId = localStorage.getItem("chatUserId");

    if (!userId) {
        userId = crypto.randomUUID();
        localStorage.setItem("chatUserId", userId);
    }

    const sendMessage = async (e) => {
        e.preventDefault();

        if (!input.trim() || loading) return;

        const userMessage = input.trim();

        setMessages((prev) => [
            ...prev,
            { role: "user", content: userMessage }
        ]);

        setInput("");
        setLoading(true);

        try {
            const response = await fetch(
                "http://localhost:3000/api/chat",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        id: userId,
                        message: userMessage
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || "Request failed");
            }

            setMessages((prev) => [
                ...prev,
                {
                    role: "assistant",
                    content: data.reply
                }
            ]);

        } catch (error) {
            setMessages((prev) => [
                ...prev,
                {
                    role: "assistant",
                    content: "Error: " + error.message
                }
            ]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="app">
            <div className="chat-container">

                <header className="header">
                    <div>
                        <h2>Gemini AI</h2>
                        <p>Your personal AI assistant</p>
                    </div>

                    <span className="status">● Online</span>
                </header>

                <div className="chat-box">
                    {messages.map((msg, index) => (
                        <div
                            key={index}
                            className={`message ${msg.role}`}
                        >
                            <div className="message-content">
                                {msg.content}
                            </div>
                        </div>
                    ))}

                    {loading && (
                        <div className="message assistant">
                            <div className="message-content">
                                Thinking...
                            </div>
                        </div>
                    )}
                </div>

                <form
                    className="input-area"
                    onSubmit={sendMessage}
                >
                    <input
                        type="text"
                        placeholder="Ask anything..."
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        disabled={loading}
                    />

                    <button
                        type="submit"
                        disabled={loading || !input.trim()}
                    >
                        Send
                    </button>
                </form>

            </div>
        </div>
    );
}

export default App;
