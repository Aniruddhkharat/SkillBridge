import { Link } from "react-router-dom";

function Footer() {

    return (

        <footer className="bg-blue-950 text-white mt-20">

            <div className="
                max-w-7xl
                mx-auto
                px-8
                py-16
                grid
                md:grid-cols-4
                gap-10
            ">

                <div>

                    <h2 className="
                        text-3xl
                        font-black
                        mb-4
                    ">
                        SkillBridge
                    </h2>

                    <p className="
                        text-blue-100
                        leading-7
                    ">

                        A modern skill-sharing platform where
                        people teach, learn, collaborate,
                        and grow together.

                    </p>

                </div>

                <div>

                    <h3 className="
                        text-xl
                        font-bold
                        mb-4
                    ">
                        Platform
                    </h3>

                    <ul className="
                        space-y-3
                        text-blue-100
                    ">

                        <li>
                            <Link to="/dashboard">
                                Dashboard
                            </Link>
                        </li>

                        <li>
                            <Link to="/create-post">
                                Create Post
                            </Link>
                        </li>

                        <li>
                            <Link to="/requests">
                                Requests
                            </Link>
                        </li>

                        <li>
                            <Link to="/profile">
                                Profile
                            </Link>
                        </li>

                    </ul>

                </div>

                <div>

                    <h3 className="
                        text-xl
                        font-bold
                        mb-4
                    ">
                        Technologies
                    </h3>

                    <ul className="
                        space-y-3
                        text-blue-100
                    ">

                        <li>React</li>

                        <li>Spring Boot</li>

                        <li>MySQL</li>

                        <li>JWT Security</li>

                    </ul>

                </div>

                <div>

                    <h3 className="
                        text-xl
                        font-bold
                        mb-4
                    ">
                        Contact
                    </h3>

                    <ul className="
                        space-y-3
                        text-blue-100
                    ">

                        <li>
                            support@skillbridge.com
                        </li>

                        <li>
                            Pune, Maharashtra
                        </li>

                        <li>
                            +91 99999 99999
                        </li>

                    </ul>

                </div>

            </div>

            <div className="
                border-t
                border-blue-800
                text-center
                py-6
                text-blue-200
            ">

                © 2026 SkillBridge

            </div>

        </footer>
    );
}

export default Footer;