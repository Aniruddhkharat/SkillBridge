import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

import PublicNavbar from "../components/PublicNavbar";
import api from "../services/api";

function HomePage() {

    const images = [

        "https://images.unsplash.com/photo-1522202176988-66273c2fd55f",

        "https://images.unsplash.com/photo-1516321318423-f06f85e504b3",

        "https://images.unsplash.com/photo-1521737604893-d14cc237f11d",

        "https://images.unsplash.com/photo-1513258496099-48168024aec0"
    ];

    const [currentImage, setCurrentImage] = useState(0);

    const [stats, setStats] = useState({

        users: 0,

        skills: 0,

        requests: 0,

        rating: 4.9
    });

    useEffect(() => {

        const interval = setInterval(() => {

            setCurrentImage((prev) =>

                prev === images.length - 1
                    ? 0
                    : prev + 1
            );

        }, 3000);

        api.get("/stats")

            .then((res) => {

                setStats(res.data);
            })

            .catch((err) => {

                console.log(err);
            });

        return () => clearInterval(interval);

    }, []);

    return (

        <div className="
            min-h-screen
            bg-gradient-to-br
            from-blue-50
            via-white
            to-cyan-50
            overflow-hidden
        ">

            <PublicNavbar />

            {/* HERO SECTION */}

            <section className="
                max-w-7xl
                mx-auto
                px-8
                py-24
                grid
                md:grid-cols-2
                gap-16
                items-center
            ">

                <div>

                    <div className="
                        inline-block
                        bg-blue-100
                        text-blue-700
                        px-5
                        py-2
                        rounded-full
                        font-semibold
                        mb-6
                    ">

                         The Future of Skill Exchange

                    </div>

                    <h1 className="
                        text-6xl
                        font-black
                        text-blue-950
                        leading-tight
                    ">

                        Learn Skills

                        <span className="
                            block
                            bg-gradient-to-r
                            from-blue-600
                            to-cyan-500
                            bg-clip-text
                            text-transparent
                        ">

                            From Real People

                        </span>

                    </h1>

                    <p className="
                        text-xl
                        text-gray-600
                        mt-8
                        leading-9
                    ">

                        SkillBridge helps students, developers,
                        designers, creators, and professionals
                        exchange real-world skills through
                        collaboration and mentorship.

                    </p>

                    <div className="
                        flex
                        gap-5
                        mt-10
                        flex-wrap
                    ">

                        <Link
                            to="/register"
                            className="
                                px-8
                                py-4
                                rounded-2xl
                                bg-gradient-to-r
                                from-blue-600
                                to-cyan-500
                                text-white
                                text-lg
                                font-semibold
                                shadow-xl
                                hover:scale-105
                                transition
                            "
                        >

                            Start Learning

                        </Link>

                        <Link
                            to="/login"
                            className="
                                px-8
                                py-4
                                rounded-2xl
                                border
                                border-blue-200
                                bg-white/70
                                backdrop-blur-xl
                                text-blue-950
                                text-lg
                                font-semibold
                                hover:bg-blue-50
                                transition
                            "
                        >

                            Login

                        </Link>

                    </div>

                </div>

                {/* HERO IMAGE */}

                <div className="relative">

                    <div
                        className="
                            absolute
                            inset-0
                            bg-blue-400
                            blur-3xl
                            opacity-20
                            rounded-full
                        "
                    />

                    <img
                        src={images[currentImage]}
                        alt="students"
                        className="
                            rounded-3xl
                            shadow-2xl
                            relative
                            z-10
                            h-[500px]
                            w-full
                            object-cover
                            transition-all
                            duration-700
                        "
                    />

                </div>

            </section>

            {/* FEATURES */}

            <section className="
                max-w-7xl
                mx-auto
                px-8
                py-24
            ">

                <div className="
                    text-center
                    mb-20
                ">

                    <h2 className="
                        text-5xl
                        font-black
                        text-blue-950
                    ">

                        Why SkillBridge?

                    </h2>

                    <p className="
                        text-xl
                        text-gray-600
                        mt-5
                    ">

                        More than a learning platform

                    </p>

                </div>

                <div className="
                    grid
                    md:grid-cols-3
                    gap-10
                ">

                    {[
                        {
                            title: "Skill Exchange",
                            desc: "Teach what you know and learn what you don't."
                        },
                        {
                            title: "Real Community",
                            desc: "Connect with real learners and mentors."
                        },
                        {
                            title: "Career Growth",
                            desc: "Build portfolio-ready practical skills."
                        }
                    ].map((item, index) => (

                        <div
                            key={index}
                            className="
                                backdrop-blur-xl
                                bg-white/70
                                border
                                border-white/40
                                rounded-3xl
                                p-10
                                shadow-xl
                                hover:scale-105
                                transition
                            "
                        >

                            <div className="
                                w-16
                                h-16
                                rounded-2xl
                                bg-gradient-to-r
                                from-blue-600
                                to-cyan-500
                                mb-6
                            " />

                            <h3 className="
                                text-3xl
                                font-black
                                text-blue-950
                                mb-5
                            ">

                                {item.title}

                            </h3>

                            <p className="
                                text-gray-600
                                leading-8
                            ">

                                {item.desc}

                            </p>

                        </div>
                    ))}

                </div>

            </section>

            {/* STATS */}

            <section className="
                py-24
                bg-gradient-to-r
                from-blue-700
                to-cyan-500
                text-white
            ">

                <div className="
                    max-w-6xl
                    mx-auto
                    grid
                    md:grid-cols-4
                    gap-10
                    text-center
                ">

                    <div>

                        <h2 className="
                            text-6xl
                            font-black
                        ">
                            {stats.users}+
                        </h2>

                        <p className="mt-3 text-xl">
                            Users
                        </p>

                    </div>

                    <div>

                        <h2 className="
                            text-6xl
                            font-black
                        ">
                            {stats.skills}+
                        </h2>

                        <p className="mt-3 text-xl">
                            Skills
                        </p>

                    </div>

                    <div>

                        <h2 className="
                            text-6xl
                            font-black
                        ">
                            {stats.requests}+
                        </h2>

                        <p className="mt-3 text-xl">
                            Exchanges
                        </p>

                    </div>

                    <div>

                        <h2 className="
                            text-6xl
                            font-black
                        ">
                            {stats.rating}★
                        </h2>

                        <p className="mt-3 text-xl">
                            Ratings
                        </p>

                    </div>

                </div>

            </section>

            {/* FOOTER */}

            <footer className="
                bg-blue-950
                text-white
                py-16
                mt-20
            ">

                <div className="
                    max-w-7xl
                    mx-auto
                    px-8
                    grid
                    md:grid-cols-4
                    gap-10
                ">

                    <div>

                        <h2 className="
                            text-3xl
                            font-black
                            mb-5
                        ">

                            SkillBridge

                        </h2>

                        <p className="
                            text-blue-100
                            leading-8
                        ">

                            Learn faster through
                            collaboration and
                            community learning.

                        </p>

                    </div>

                    <div>

                        <h3 className="
                            text-xl
                            font-bold
                            mb-5
                        ">

                            Platform

                        </h3>

                        <ul className="space-y-3 text-blue-100">

                            <li>Dashboard</li>
                            <li>Skills</li>
                            <li>Requests</li>
                            <li>Profile</li>

                        </ul>

                    </div>

                    <div>

                        <h3 className="
                            text-xl
                            font-bold
                            mb-5
                        ">

                            Categories

                        </h3>

                        <ul className="space-y-3 text-blue-100">

                            <li>Programming</li>
                            <li>Design</li>
                            <li>AI/ML</li>
                            <li>Marketing</li>

                        </ul>

                    </div>

                    <div>

                        <h3 className="
                            text-xl
                            font-bold
                            mb-5
                        ">

                            Contact

                        </h3>

                        <ul className="space-y-3 text-blue-100">

                            <li>support@skillbridge.com</li>
                            <li>Pune, India</li>
                            <li>+91 9876543210</li>

                        </ul>

                    </div>

                </div>

            </footer>

        </div>
    );
}

export default HomePage;