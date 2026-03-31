import { useEffect, useState } from "react";
import socket from "../services/socket";
import MessageItem from "./MessageItem";

export default function Chat() {
  const [msg, setMsg] = useState("");
  const [messages, setMessages] = useState([]);
  const [toUserId, setToUserId] = useState("");

  const userId = localStorage.getItem("userId");

  // 🔹 Listen messages
  useEffect(() => {
    socket.on("receiveMessage", (data) => {
      setMessages((prev) => [...prev, data]);
    });

    return () => socket.off("receiveMessage");
  }, []);

  // 🔹 Send message
  const send = () => {
    if (!msg || !toUserId) return;

    const payload = {
      message: msg,
      from: userId,
      to: toUserId,
    };

    socket.emit("sendMessage", payload);
    setMessages((prev) => [...prev, payload]);
    setMsg("");
  };

  return (
    <div className="max-w-2xl mx-auto bg-white shadow-lg rounded-2xl flex flex-col h-[500px]">

      {/* Header */}
      <div className="bg-blue-500 text-white p-4 rounded-t-2xl">
        <h2 className="font-semibold text-lg">💬 Chat</h2>
      </div>

      {/* Receiver Input */}
      <div className="p-3 border-b">
        <input
          value={toUserId}
          onChange={(e) => setToUserId(e.target.value)}
          placeholder="Enter Receiver User ID"
          className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-2 bg-gray-100">
        {messages.length === 0 ? (
          <p className="text-center text-gray-400">
            No messages yet
          </p>
        ) : (
          messages.map((m, i) => (
            <MessageItem
              key={i}
              message={m}
              self={m.from === userId}
            />
          ))
        )}
      </div>

      {/* Input Box */}
      <div className="p-3 border-t flex gap-2">
        <input
          value={msg}
          onChange={(e) => setMsg(e.target.value)}
          placeholder="Type message..."
          className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        <button
          onClick={send}
          className="bg-blue-500 hover:bg-blue-600 text-white px-5 py-2 rounded-lg"
        >
          Send
        </button>
      </div>

    </div>
  );
}