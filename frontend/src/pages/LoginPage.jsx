import { useState, useContext } from "react";

import {
    useNavigate,
    Link
} from "react-router-dom";

import PublicNavbar from "../components/PublicNavbar";
import api from "../services/api";

import { AuthContext }
    from "../context/AuthContext";

function LoginPage() {

    const { login } =
        useContext(AuthContext);

    const navigate =
        useNavigate();

    const [formData, setFormData] =
        useState({

            email: "",

            password: ""
        });

    const handleChange = (e) => {

        setFormData({

            ...formData,

            [e.target.name]:
            e.target.value
        });
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            const res =
                await api.post(
                    "/auth/login",
                    formData
                );

            console.log(res.data);

            localStorage.setItem(
                "token",
                res.data.token
            );

            localStorage.setItem(
                "email",
                formData.email
            );

            login(res.data);

            navigate("/dashboard");

        } catch (err) {

            console.error(err);

            alert("Invalid Credentials");
        }
    };

    return (

        <div className="min-h-screen bg-gray-100">

            <PublicNavbar />

            <div className="flex items-center justify-center mt-20">

                <form
                    onSubmit={handleSubmit}
                    className="
                    bg-white
                    p-10
                    rounded-2xl
                    shadow-xl
                    w-96
                    "
                >

                    <h1 className="text-4xl font-bold mb-8 text-center">

                        Login

                    </h1>

                    <input
                        type="email"
                        name="email"
                        placeholder="Email"
                        onChange={handleChange}
                        className="
                        w-full
                        border
                        p-4
                        rounded-xl
                        mb-4
                        focus:outline-none
                        focus:ring-2
                        focus:ring-black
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
                        border
                        p-4
                        rounded-xl
                        mb-6
                        focus:outline-none
                        focus:ring-2
                        focus:ring-black
                        "
                        required
                    />

                    <button
                        type="submit"
                        className="
                        w-full
                        bg-black
                        text-white
                        p-4
                        rounded-xl
                        hover:bg-gray-800
                        transition
                        "
                    >

                        Login

                    </button>

                    <p className="mt-6 text-center">

                        No account?

                        <Link
                            to="/register"
                            className="
                            text-blue-600
                            ml-2
                            hover:underline
                            "
                        >

                            Register

                        </Link>

                    </p>

                </form>

            </div>

        </div>
    );
}

export default LoginPage;