import { useEffect, useState, useRef } from "react";
import { useParams } from "react-router-dom";
import api from "../api/axios";

function Chat() {

  const { bookingId } = useParams();

  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");

  const socket = useRef(null);

  useEffect(() => {

    loadMessages();

    const token = localStorage.getItem("access");

    socket.current = new WebSocket(
      `ws://127.0.0.1:8000/ws/chat/${bookingId}/?token=${token}`
    );

    socket.current.onopen = () => {
      console.log("✅ WebSocket Connected");
    };

    socket.current.onmessage = (event) => {

      const data = JSON.parse(event.data);

      setMessages((prev) => [
        ...prev,
        data,
      ]);

    };

    socket.current.onclose = () => {
      console.log("❌ WebSocket Closed");
    };

    return () => {

      if (socket.current) {
        socket.current.close();
      }

    };

  }, [bookingId]);

  const loadMessages = async () => {

    try {

      const res = await api.get(`chat/${bookingId}/`);

      setMessages(res.data);

    } catch (err) {

      console.log(err);

    }

  };

  const sendMessage = () => {

    if (!text.trim()) return;

    socket.current.send(
      JSON.stringify({
        message: text,
      })
    );

    setText("");

  };

  return (

    <div className="max-w-3xl mx-auto mt-10">

      <h1 className="text-3xl font-bold mb-6">
        Chat
      </h1>

      <div className="bg-gray-100 rounded-lg p-5 h-[500px] overflow-y-auto">

        {messages.map((msg, index) => (

          <div
            key={msg.id || index}
            className="bg-white shadow rounded-lg p-3 mb-3"
          >

            <h3 className="font-bold">
              {msg.sender_name || "User"}
            </h3>

            <p>{msg.message}</p>

            {msg.created_at && (

              <small className="text-gray-500">

                {new Date(msg.created_at).toLocaleString()}

              </small>

            )}

          </div>

        ))}

      </div>

      <div className="flex gap-3 mt-5">

        <input
          type="text"
          className="border rounded-lg p-3 flex-1"
          placeholder="Type your message..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <button
          onClick={sendMessage}
          className="bg-blue-600 text-white px-6 rounded-lg"
        >
          Send
        </button>

      </div>

    </div>

  );

}

export default Chat;