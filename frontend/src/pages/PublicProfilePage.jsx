import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import api from "../services/api";

function PublicProfilePage() {

    const { email } = useParams();

    const [user, setUser] = useState(null);

    const [loading, setLoading] = useState(true);

    useEffect(() => {

        fetchUser();

    }, []);

    const fetchUser = async () => {

        try {

            const res = await api.get(
                `/user/profile/${email}`
            );

            setUser(res.data);

        } catch (err) {

            console.error(err);

        } finally {

            setLoading(false);
        }
    };

    const sendRequest = async () => {

        try {

            await api.post("/requests", {

                receiverEmail: user.email,

                skillTitle: "Skill Exchange Request"
            });

            alert("Request Sent");

        } catch (err) {

            console.error(err);

            alert("Failed to send request");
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

    if (!user) {

        return (

            <div className="
                min-h-screen
                flex
                items-center
                justify-center
                text-4xl
                font-bold
                text-red-500
            ">

                User Not Found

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
                max-w-5xl
                mx-auto
                px-6
                py-16
            ">

                <div className="
                    backdrop-blur-xl
                    bg-white/70
                    border
                    border-white/40
                    shadow-2xl
                    rounded-3xl
                    p-10
                ">

                    <div className="
                        flex
                        flex-col
                        md:flex-row
                        gap-10
                        items-center
                    ">

                        <img
                            src={
                                user.profilePhoto
                                    ? user.profilePhoto
                                    : "https://cdn-icons-png.flaticon.com/512/149/149071.png"
                            }
                            alt="profile"
                            className="
                                h-48
                                w-48
                                rounded-full
                                object-cover
                                border-8
                                border-blue-200
                                shadow-xl
                            "
                        />

                        <div className="flex-1">

                            <h1 className="
                                text-5xl
                                font-black
                                text-blue-950
                            ">

                                {user.name}

                            </h1>

                            <p className="
                                text-gray-500
                                text-lg
                                mt-3
                            ">

                                {user.email}

                            </p>

                            <div className="
                                flex
                                flex-wrap
                                gap-4
                                mt-6
                            ">

                                <div className="
                                    bg-blue-100
                                    text-blue-700
                                    px-5
                                    py-3
                                    rounded-2xl
                                    font-semibold
                                ">

                                    📍 {user.location || "No Location"}

                                </div>

                                <div className="
                                    bg-yellow-100
                                    text-yellow-700
                                    px-5
                                    py-3
                                    rounded-2xl
                                    font-semibold
                                ">

                                    ⭐ {user.rating || 4.5}

                                </div>

                                <div className="
                                    bg-cyan-100
                                    text-cyan-700
                                    px-5
                                    py-3
                                    rounded-2xl
                                    font-semibold
                                ">

                                    🎯 {user.skill || "No Skill Added"}

                                </div>

                            </div>

                            {user.email !== localStorage.getItem("email") && (

                                <button
                                    onClick={sendRequest}
                                    className="
                                        mt-8
                                        bg-gradient-to-r
                                        from-blue-600
                                        to-cyan-500
                                        hover:from-blue-700
                                        hover:to-cyan-600
                                        text-white
                                        px-8
                                        py-4
                                        rounded-2xl
                                        shadow-xl
                                        transition
                                    "
                                >

                                    Request Skill Exchange

                                </button>

                            )}

                        </div>

                    </div>

                    <div className="mt-14">

                        <h2 className="
                            text-3xl
                            font-black
                            text-blue-950
                            mb-5
                        ">

                            Bio

                        </h2>

                        <p className="
                            text-gray-700
                            leading-8
                            text-lg
                        ">

                            {user.bio || "No bio added yet."}

                        </p>

                    </div>

                    <div className="mt-14">

                        <h2 className="
                            text-3xl
                            font-black
                            text-blue-950
                            mb-5
                        ">

                            About

                        </h2>

                        <p className="
                            text-gray-700
                            leading-8
                            text-lg
                        ">

                            {user.about || "No about section added yet."}

                        </p>

                    </div>

                </div>

            </div>

            <Footer />

        </div>
    );
}

export default PublicProfilePage;