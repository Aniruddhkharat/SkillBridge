import { useState } from "react";

import { Link, useNavigate } from "react-router-dom";

import PublicNavbar from "../components/PublicNavbar";

import api from "../services/api";

function RegisterPage() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({

        name: "",

        email: "",

        password: "",

        skill: ""

    });

    const handleChange = (e) => {

        setFormData({

            ...formData,

            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            await api.post(
                "/auth/register",
                formData
            );

            alert("Registration Successful");

            navigate("/login");

        } catch (err) {

            console.error(err);

            alert("Registration Failed");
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

            <PublicNavbar />

            <div className="
                flex
                items-center
                justify-center
                py-20
                px-5
            ">

                <form
                    onSubmit={handleSubmit}
                    className="
                        backdrop-blur-xl
                        bg-white/70
                        border
                        border-white/40
                        shadow-2xl
                        rounded-3xl
                        p-10
                        w-full
                        max-w-lg
                    "
                >

                    <h1 className="
                        text-5xl
                        font-black
                        text-center
                        text-blue-950
                        mb-10
                    ">

                        Register

                    </h1>

                    <input
                        type="text"
                        name="name"
                        placeholder="Full Name"
                        onChange={handleChange}
                        className="
                            w-full
                            p-4
                            rounded-2xl
                            border
                            border-blue-100
                            mb-5
                            bg-white/70
                        "
                        required
                    />

                    <input
                        type="email"
                        name="email"
                        placeholder="Email"
                        onChange={handleChange}
                        className="
                            w-full
                            p-4
                            rounded-2xl
                            border
                            border-blue-100
                            mb-5
                            bg-white/70
                        "
                        required
                    />

                    <input
                        type="password"
                        name="password"
                        placeholder="Password"
                        onChange={handleChange}
                        className="
                            w-full
                            p-4
                            rounded-2xl
                            border
                            border-blue-100
                            mb-5
                            bg-white/70
                        "
                        required
                    />

                    <input
                        type="text"
                        name="skill"
                        placeholder="Your Main Skill"
                        onChange={handleChange}
                        className="
                            w-full
                            p-4
                            rounded-2xl
                            border
                            border-blue-100
                            mb-7
                            bg-white/70
                        "
                        required
                    />

                    <button
                        type="submit"
                        className="
                            w-full
                            bg-gradient-to-r
                            from-blue-600
                            to-cyan-500
                            hover:from-blue-700
                            hover:to-cyan-600
                            text-white
                            py-4
                            rounded-2xl
                            shadow-xl
                            transition
                            text-lg
                            font-semibold
                        "
                    >

                        Create Account

                    </button>

                    <p className="
                        mt-6
                        text-center
                        text-gray-600
                    ">

                        Already have an account?

                        <Link
                            to="/login"
                            className="
                                text-blue-600
                                ml-2
                                font-semibold
                            "
                        >

                            Login

                        </Link>

                    </p>

                </form>

            </div>

        </div>
    );
}

export default RegisterPage;