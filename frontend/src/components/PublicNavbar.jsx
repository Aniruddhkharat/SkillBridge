import { Link } from "react-router-dom";

function PublicNavbar() {

    return (

        <nav className="
            sticky
            top-0
            z-50
            backdrop-blur-xl
            bg-white/70
            border-b
            border-blue-100
            shadow-sm
        ">

            <div className="
                max-w-7xl
                mx-auto
                px-8
                py-4
                flex
                justify-between
                items-center
            ">

                <div className="flex items-center gap-3">

                    <div className="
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
                    ">
                        S
                    </div>

                    <div>

                        <h1 className="
                            text-3xl
                            font-black
                            text-blue-950
                        ">
                            SkillBridge
                        </h1>

                        <p className="
                            text-sm
                            text-gray-500
                        ">
                            Learn • Share • Grow
                        </p>

                    </div>

                </div>

                <div className="
                    flex
                    items-center
                    gap-4
                ">

                    <Link
                        to="/login"
                        className="
                            px-6
                            py-3
                            rounded-2xl
                            border
                            border-blue-200
                            hover:bg-blue-50
                            transition
                            font-semibold
                            text-blue-900
                        "
                    >

                        Login

                    </Link>

                    <Link
                        to="/register"
                        className="
                            px-6
                            py-3
                            rounded-2xl
                            bg-gradient-to-r
                            from-blue-600
                            to-cyan-500
                            text-white
                            shadow-lg
                            hover:scale-105
                            transition
                            font-semibold
                        "
                    >

                        Register

                    </Link>

                </div>

            </div>

        </nav>
    );
}

export default PublicNavbar;