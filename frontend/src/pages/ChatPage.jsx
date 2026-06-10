import { useEffect, useState, useRef } from "react";
import { useParams } from "react-router-dom";

import api from "../services/api";
import Navbar from "../components/Navbar";

function ChatPage() {

    const { id } = useParams();

    const [messages, setMessages] = useState([]);
    const [text, setText] = useState("");

    const messagesEndRef = useRef(null);

    useEffect(() => {

        fetchMessages();

        const interval = setInterval(() => {

            fetchMessages();

        }, 2000);

        return () => clearInterval(interval);

    }, [id]);

    useEffect(() => {

        messagesEndRef.current?.scrollIntoView({
            behavior: "smooth"
        });

    }, [messages]);

    const fetchMessages = async () => {

        try {

            const res = await api.get(`/chat/${id}`);

            setMessages(res.data);

        } catch (err) {

            console.error(err);
        }
    };

    const sendMessage = async () => {

        if (!text.trim()) return;

        try {

            await api.post(`/chat/${id}`, {
                text
            });

            setText("");

            fetchMessages();

        } catch (err) {

            console.error(err);
        }
    };

    const handleKeyPress = (e) => {

        if (e.key === "Enter") {

            sendMessage();
        }
    };

    return (

        <div className="
            min-h-screen
            bg-gradient-to-br
            from-blue-50
            via-white
            to-cyan-50
        ">

            <Navbar />

            <div className="
                max-w-5xl
                mx-auto
                px-6
                py-10
            ">

                <div className="
                    bg-white
                    rounded-3xl
                    shadow-2xl
                    overflow-hidden
                    h-[80vh]
                    flex
                    flex-col
                ">

                    {/* CHAT HEADER */}

                    <div className="
                        p-5
                        border-b
                        flex
                        items-center
                        gap-4
                        bg-white
                    ">

                        <img
                            src="https://cdn-icons-png.flaticon.com/512/149/149071.png"
                            alt="user"
                            className="
                                h-14
                                w-14
                                rounded-full
                                border-2
                                border-blue-200
                            "
                        />

                        <div>

                            <h2 className="
                                text-2xl
                                font-black
                                text-blue-950
                            ">
                                Conversation
                            </h2>

                            <p className="
                                text-green-600
                                font-medium
                            ">
                                Online
                            </p>

                        </div>

                    </div>

                    {/* MESSAGES */}

                    <div className="
                        flex-1
                        overflow-y-auto
                        p-6
                        space-y-4
                        bg-blue-50
                    ">

                        {messages.length === 0 && (

                            <div className="
                                text-center
                                text-gray-500
                                mt-10
                            ">
                                No messages yet.
                            </div>

                        )}

                        {messages.map((msg) => {

                            const myEmail =
                                localStorage.getItem("email");

                            const isMine =
                                msg.senderEmail === myEmail;

                            return (

                                <div
                                    key={msg.id}
                                    className={`
                                        flex
                                        ${isMine
                                        ? "justify-end"
                                        : "justify-start"}
                                    `}
                                >

                                    <div
                                        className={`
                                            max-w-[70%]
                                            px-5
                                            py-3
                                            rounded-3xl
                                            shadow-md
                                            ${
                                            isMine
                                                ? "bg-blue-600 text-white"
                                                : "bg-white text-gray-800"
                                        }
                                        `}
                                    >

                                        {!isMine && (

                                            <p className="
                                                text-xs
                                                font-bold
                                                text-blue-700
                                                mb-1
                                            ">
                                                {msg.senderName ||
                                                    msg.senderEmail}
                                            </p>

                                        )}

                                        <p className="break-words">
                                            {msg.text}
                                        </p>

                                        <p
                                            className={`
                                                text-xs
                                                mt-2
                                                text-right
                                                ${
                                                isMine
                                                    ? "text-blue-100"
                                                    : "text-gray-400"
                                            }
                                            `}
                                        >
                                            {msg.createdAt || ""}
                                        </p>

                                    </div>

                                </div>
                            );
                        })}

                        <div ref={messagesEndRef} />

                    </div>

                    {/* INPUT */}

                    <div className="
                        border-t
                        bg-white
                        p-5
                        flex
                        gap-4
                    ">

                        <input
                            type="text"
                            value={text}
                            onChange={(e) =>
                                setText(e.target.value)
                            }
                            onKeyDown={handleKeyPress}
                            placeholder="Type your message..."
                            className="
                                flex-1
                                border
                                border-blue-200
                                rounded-2xl
                                px-5
                                py-4
                                focus:outline-none
                                focus:ring-2
                                focus:ring-blue-400
                            "
                        />

                        <button
                            onClick={sendMessage}
                            className="
                                bg-blue-600
                                hover:bg-blue-700
                                text-white
                                px-8
                                rounded-2xl
                                font-semibold
                                shadow-lg
                                transition
                            "
                        >
                            Send
                        </button>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default ChatPage;