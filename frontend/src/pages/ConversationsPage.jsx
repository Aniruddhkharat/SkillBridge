import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import api from "../services/api";

function ConversationsPage() {

    const [conversations, setConversations] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        fetchConversations();
    }, []);

    const fetchConversations = async () => {

        try {

            const res = await api.get("/chat/conversations");

            const currentEmail =
                localStorage.getItem("email");

            const merged = {};

            res.data.forEach((conv) => {

                const otherUser =
                    conv.user1 === currentEmail
                        ? conv.user2
                        : conv.user1;

                if (!merged[otherUser]) {
                    merged[otherUser] = conv;
                }
            });

            setConversations(
                Object.values(merged)
            );

        } catch (err) {
            console.error(err);
        }
    };

    return (

        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50">

            <Navbar />

            <div className="max-w-5xl mx-auto px-6 py-14">

                <h1 className="text-5xl font-black text-blue-950 mb-10">
                    Chats
                </h1>

                {conversations.length === 0 ? (

                    <div className="bg-white p-14 rounded-3xl shadow-xl text-center">
                        <h2 className="text-3xl font-bold text-gray-500">
                            No Conversations Yet
                        </h2>
                    </div>

                ) : (

                    <div className="space-y-5">

                        {conversations.map((conv) => {

                            const currentEmail =
                                localStorage.getItem("email");

                            const otherUser =
                                conv.user1 === currentEmail
                                    ? conv.user2
                                    : conv.user1;

                            return (

                                <div
                                    key={conv.id}
                                    onClick={() =>
                                        navigate(`/chat/${conv.id}`)
                                    }
                                    className="
                                        cursor-pointer
                                        bg-white
                                        rounded-3xl
                                        shadow-lg
                                        p-5
                                        hover:shadow-xl
                                        transition
                                    "
                                >

                                    <div className="flex items-center justify-between">

                                        <div className="flex items-center gap-4">

                                            <img
                                                src={
                                                    conv.otherUserPhoto
                                                        ? conv.otherUserPhoto
                                                        : "https://cdn-icons-png.flaticon.com/512/149/149071.png"
                                                }
                                                alt=""
                                                className="
                                                    h-16
                                                    w-16
                                                    rounded-full
                                                    object-cover
                                                "
                                            />

                                            <div>

                                                <h2 className="
    text-2xl
    font-black
    text-blue-950
">
                                                    {conv.otherUserName || otherUser}
                                                </h2>

                                                <p className="text-gray-500">
                                                    {conv.lastMessage || "Open conversation"}
                                                </p>

                                            </div>

                                        </div>

                                        {conv.unreadCount > 0 && (

                                            <div
                                                className="
                                                    bg-red-500
                                                    text-white
                                                    min-w-[28px]
                                                    h-7
                                                    rounded-full
                                                    flex
                                                    items-center
                                                    justify-center
                                                    font-bold
                                                "
                                            >
                                                {conv.unreadCount}
                                            </div>

                                        )}

                                    </div>

                                </div>
                            );
                        })}

                    </div>

                )}

            </div>

            <Footer />

        </div>
    );
}

export default ConversationsPage;