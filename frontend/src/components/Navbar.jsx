import { useEffect, useState } from "react";

import {
    Link,
    useNavigate
} from "react-router-dom";

import api from "../services/api";

import {
    LayoutDashboard,
    PlusCircle,
    User,
    LogOut,
    Bell,
    ClipboardList,
    MessageCircle
} from "lucide-react";

function Navbar() {

    const navigate = useNavigate();

    const [unreadCount, setUnreadCount] = useState(0);

    const logout = () => {

        localStorage.removeItem("token");
        localStorage.removeItem("email");

        navigate("/");
    };

    const fetchUnreadNotifications = async () => {

        try {

            const res = await api.get(
                "/notifications/count"
            );

            setUnreadCount(res.data);

        } catch (err) {

            console.error(
                "Notification Count Error:",
                err
            );
        }
    };

    useEffect(() => {

        fetchUnreadNotifications();

        const interval = setInterval(() => {

            fetchUnreadNotifications();

        }, 10000);

        return () => clearInterval(interval);

    }, []);

    return (

        <nav
            className="
                sticky
                top-0
                z-50
                backdrop-blur-xl
                bg-white/70
                border-b
                border-blue-100
                shadow-sm
            "
        >

            <div
                className="
                    max-w-7xl
                    mx-auto
                    px-8
                    py-4
                    flex
                    justify-between
                    items-center
                "
            >

                <div className="flex items-center gap-3">

                    <div
                        className="
                            w-12
                            h-12
                            rounded-2xl
                            bg-gradient-to-r
                            from-blue-500
                            to-cyan-400
                            flex
                            items-center
                            justify-center
                            text-white
                            text-2xl
                            font-bold
                            shadow-lg
                        "
                    >
                        S
                    </div>

                    <div>

                        <h1
                            className="
                                text-3xl
                                font-black
                                text-blue-950
                            "
                        >
                            SkillBridge
                        </h1>

                        <p className="text-sm text-gray-500">
                            Learn • Share • Grow
                        </p>

                    </div>

                </div>

                <div
                    className="
                        flex
                        items-center
                        gap-6
                        text-blue-950
                        font-medium
                    "
                >

                    <Link
                        to="/dashboard"
                        className="
                            flex
                            items-center
                            gap-2
                            hover:text-blue-600
                            transition
                        "
                    >
                        <LayoutDashboard size={20} />
                        Dashboard
                    </Link>

                    <Link
                        to="/create-post"
                        className="
                            flex
                            items-center
                            gap-2
                            hover:text-blue-600
                            transition
                        "
                    >
                        <PlusCircle size={20} />
                        Create
                    </Link>

                    <Link
                        to="/requests"
                        className="
                            flex
                            items-center
                            gap-2
                            hover:text-blue-600
                            transition
                        "
                    >
                        <ClipboardList size={20} />
                        Requests
                    </Link>

                    <Link
                        to="/conversations"
                        className="
                            flex
                            items-center
                            gap-2
                            hover:text-blue-600
                            transition
                        "
                    >
                        <MessageCircle size={20} />
                        Chats
                    </Link>

                    <Link
                        to="/notifications"
                        className="
                            relative
                            flex
                            items-center
                            justify-center
                            hover:text-blue-600
                            transition
                        "
                    >

                        <Bell size={20} />

                        {unreadCount > 0 && (

                            <span
                                className="
                                    absolute
                                    -top-2
                                    -right-3
                                    bg-red-500
                                    text-white
                                    text-xs
                                    min-w-[20px]
                                    h-5
                                    flex
                                    items-center
                                    justify-center
                                    rounded-full
                                    font-bold
                                "
                            >
                                {unreadCount}
                            </span>

                        )}

                    </Link>

                    <Link
                        to="/profile"
                        className="
                            flex
                            items-center
                            gap-2
                            hover:text-blue-600
                            transition
                        "
                    >
                        <User size={20} />
                        Profile
                    </Link>

                    <button
                        onClick={logout}
                        className="
                            flex
                            items-center
                            gap-2
                            bg-red-500
                            hover:bg-red-600
                            text-white
                            px-5
                            py-2
                            rounded-2xl
                            shadow-lg
                            transition
                        "
                    >
                        <LogOut size={18} />
                        Logout
                    </button>

                </div>

            </div>

        </nav>
    );
}

export default Navbar;