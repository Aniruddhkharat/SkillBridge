import { useEffect, useState } from "react";

import { useNavigate } from "react-router-dom";

import Navbar from "../components/Navbar";

import Footer from "../components/Footer";

import api from "../services/api";

function RequestPage() {

    const [requests, setRequests] = useState([]);

    const [loading, setLoading] = useState(true);

    const navigate = useNavigate();

    useEffect(() => {

        fetchRequests();

    }, []);

    const fetchRequests = async () => {

        try {

            const res = await api.get("/requests");

            setRequests(res.data);

        } catch (err) {

            console.error(err);

        } finally {

            setLoading(false);
        }
    };

    const acceptRequest = async (id) => {

        try {

            await api.put(`/requests/${id}/accept`);

            fetchRequests();

        } catch (err) {

            console.error(err);

            alert("Failed to accept request");
        }
    };

    const rejectRequest = async (id) => {

        try {

            await api.put(`/requests/${id}/reject`);

            fetchRequests();

        } catch (err) {

            console.error(err);

            alert("Failed to reject request");
        }
    };

    if (loading) {

        return (

            <div className="
                min-h-screen
                flex
                items-center
                justify-center
                text-4xl
                font-bold
            ">

                Loading...

            </div>
        );
    }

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
                max-w-6xl
                mx-auto
                px-6
                py-14
            ">

                <h1 className="
                    text-5xl
                    font-black
                    text-blue-950
                    mb-12
                ">

                    Skill Exchange Requests

                </h1>

                {requests.length === 0 ? (

                    <div className="
                        bg-white
                        rounded-3xl
                        shadow-xl
                        p-16
                        text-center
                    ">

                        <h2 className="
                            text-3xl
                            font-bold
                            text-gray-500
                        ">

                            No Requests Yet

                        </h2>

                    </div>

                ) : (

                    <div className="
                        grid
                        md:grid-cols-2
                        gap-8
                    ">

                        {requests.map((req) => (

                            <div
                                key={req.id}
                                className="
        bg-white
        rounded-3xl
        shadow-xl
        p-8
        hover:shadow-2xl
        transition
    "
                            >

                                <div className="flex items-center gap-4 mb-6">

                                    <img
                                        src={
                                            req.senderPhoto
                                                ? req.senderPhoto
                                                : "https://cdn-icons-png.flaticon.com/512/149/149071.png"
                                        }
                                        alt=""
                                        className="
                w-16
                h-16
                rounded-full
                object-cover
                border-4
                border-blue-100
            "
                                    />

                                    <div className="flex-1">

                                        <h2 className="
                text-xl
                font-black
                text-blue-950
            ">
                                            {req.senderName}
                                        </h2>

                                        <p className="text-gray-500">
                                            wants to exchange
                                        </p>

                                    </div>

                                    <div
                                        className={`
                px-4
                py-2
                rounded-full
                text-sm
                font-bold
                ${
                                            req.status === "PENDING"
                                                ? "bg-yellow-100 text-yellow-700"
                                                : req.status === "ACCEPTED"
                                                    ? "bg-green-100 text-green-700"
                                                    : "bg-red-100 text-red-700"
                                        }
            `}
                                    >
                                        {req.status}
                                    </div>

                                </div>

                                <div className="
        bg-blue-50
        rounded-2xl
        p-5
        mb-5
    ">

                                    <p className="
            text-blue-950
            font-bold
            text-lg
        ">
                                        {req.skillTitle}
                                    </p>

                                </div>

                                <div className="
        flex
        gap-3
        flex-wrap
    ">

                                    <button
                                        onClick={() =>
                                            navigate(`/user/${req.senderEmail}`)
                                        }
                                        className="
                px-5
                py-3
                rounded-2xl
                border
                border-blue-200
                bg-white
            "
                                    >
                                        View Profile
                                    </button>

                                    {req.status === "PENDING" && (

                                        <>
                                            <button
                                                onClick={() =>
                                                    acceptRequest(req.id)
                                                }
                                                className="
                        bg-green-500
                        hover:bg-green-600
                        text-white
                        px-5
                        py-3
                        rounded-2xl
                    "
                                            >
                                                Accept
                                            </button>

                                            <button
                                                onClick={() =>
                                                    rejectRequest(req.id)
                                                }
                                                className="
                        bg-red-500
                        hover:bg-red-600
                        text-white
                        px-5
                        py-3
                        rounded-2xl
                    "
                                            >
                                                Reject
                                            </button>
                                        </>
                                    )}

                                    {req.status === "ACCEPTED" && (

                                        <button
                                            onClick={() =>
                                                navigate("/conversations")
                                            }
                                            className="
                    bg-blue-600
                    hover:bg-blue-700
                    text-white
                    px-5
                    py-3
                    rounded-2xl
                "
                                        >
                                            Open Chat
                                        </button>

                                    )}

                                </div>

                            </div>
                        ))}

                    </div>

                )}

            </div>

            <Footer />

        </div>
    );
}

export default RequestPage;