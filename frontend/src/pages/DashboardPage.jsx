import { useEffect, useState, useRef } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import api from "../services/api";
import { useNavigate, Link } from "react-router-dom";

function DashboardPage() {

    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);

    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("ALL");

    const navigate = useNavigate();

    const skillsRef = useRef(null);

    useEffect(() => {

        fetchPosts();

    }, []);

    const fetchPosts = async () => {

        try {

            const res = await api.get("/posts");

            setPosts(res.data);

        } catch (err) {

            console.error(err);

        } finally {

            setLoading(false);
        }
    };

    const sendRequest = async (post) => {

        try {

            await api.post("/requests", {
                receiverEmail: post.userEmail,
                skillTitle: post.title
            });

            alert("Request Sent");

            setPosts((prev) =>
                prev.filter((p) => p.id !== post.id)
            );

        } catch (err) {

            console.error(err);

            alert("Failed to send request");
        }
    };

    const filteredPosts = posts.filter((post) => {

        const currentUserEmail =
            localStorage.getItem("email");

        if (post.userEmail === currentUserEmail) {
            return false;
        }

        const searchText = search.toLowerCase();

        const matchesSearch =

            post.title?.toLowerCase().includes(searchText) ||

            post.description?.toLowerCase().includes(searchText) ||

            post.category?.toLowerCase().includes(searchText) ||

            post.userEmail?.toLowerCase().includes(searchText) ||

            post.userName?.toLowerCase().includes(searchText);

        const matchesCategory =

            category === "ALL" ||
            post.category === category;

        return matchesSearch && matchesCategory;
    });

    if (loading) {

        return (

            <div className="min-h-screen flex items-center justify-center text-4xl font-bold bg-gradient-to-r from-blue-100 to-cyan-100">

                Loading...

            </div>
        );
    }

    return (

        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50">

            <Navbar />

            {/* HERO */}

            <section className="max-w-7xl mx-auto px-8 py-16">

                <div className="grid lg:grid-cols-2 gap-12 items-center">

                    <div>

                        <h1 className="text-6xl font-black leading-tight text-blue-950">

                            Learn Skills.
                            <br />
                            Share Knowledge.
                            <br />
                            Grow Together.

                        </h1>

                        <p className="mt-8 text-xl text-gray-600 leading-9">

                            SkillBridge connects learners and mentors
                            through collaborative skill exchange.

                        </p>

                        <div className="flex gap-5 mt-10">

                            <button
                                onClick={() =>
                                    skillsRef.current?.scrollIntoView({
                                        behavior: "smooth"
                                    })
                                }
                                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-2xl shadow-xl transition"
                            >

                                Explore Skills

                            </button>

                            <button
                                onClick={() =>
                                    navigate("/create-post")
                                }
                                className="bg-white border border-blue-200 hover:border-blue-400 px-8 py-4 rounded-2xl shadow-lg transition"
                            >

                                Create Post

                            </button>

                        </div>

                    </div>

                    <div>

                        <img
                            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
                            alt="students"
                            className="rounded-3xl shadow-2xl"
                        />

                    </div>

                </div>

            </section>

            {/* SKILLS SECTION */}

            <section
                ref={skillsRef}
                className="max-w-7xl mx-auto px-8 pb-20"
            >

                <div className="backdrop-blur-xl bg-white/60 border border-white/40 shadow-xl rounded-3xl p-8">

                    {/* SEARCH + FILTER */}

                    <div className="flex flex-col md:flex-row gap-4 mb-10">

                        <input
                            type="text"
                            placeholder="Search skills..."
                            value={search}
                            onChange={(e) =>
                                setSearch(e.target.value)
                            }
                            className="flex-1 p-4 rounded-2xl border border-blue-100 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                        />

                        <select
                            value={category}
                            onChange={(e) =>
                                setCategory(e.target.value)
                            }
                            className="p-4 rounded-2xl border border-blue-100 shadow-sm"
                        >

                            <option value="ALL">All Categories</option>
                            <option value="Programming">Programming</option>
                            <option value="Web Development">Web Development</option>
                            <option value="Mobile Development">Mobile Development</option>
                            <option value="AI/ML">AI / Machine Learning</option>
                            <option value="Cybersecurity">Cybersecurity</option>
                            <option value="Cloud Computing">Cloud Computing</option>
                            <option value="UI/UX Design">UI / UX Design</option>
                            <option value="Graphic Design">Graphic Design</option>
                            <option value="Marketing">Marketing</option>
                            <option value="Business">Business</option>
                            <option value="Finance">Finance</option>

                        </select>

                    </div>

                    {/* POSTS */}

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

                        {filteredPosts.length === 0 ? (

                            <div className="text-3xl font-bold text-gray-500">

                                No skill posts found

                            </div>

                        ) : (

                            filteredPosts.map((post) => (

                                <div
                                    key={post.id}
                                    className="backdrop-blur-xl bg-white/70 border border-white/50 rounded-3xl p-7 shadow-xl hover:scale-105 hover:shadow-2xl transition duration-300"
                                >

                                    {/* PROFILE */}

                                    <Link to={`/user/${post.userEmail}`}>

                                        <div className="flex flex-col items-center">

                                            <img
                                                src={
                                                    post.profilePhoto
                                                        ? post.profilePhoto
                                                        : "https://cdn-icons-png.flaticon.com/512/149/149071.png"
                                                }
                                                alt="profile"
                                                className="h-24 w-24 rounded-full object-cover border-4 border-blue-200 mb-4"
                                            />

                                            <h3 className="text-xl font-bold text-blue-950">

                                                {post.userName || "SkillBridge User"}

                                            </h3>

                                            <p className="text-gray-500 text-sm mb-4">

                                                {post.userEmail}

                                            </p>

                                        </div>

                                    </Link>

                                    {/* POST */}

                                    <h2 className="text-2xl font-black text-blue-950 mb-3">

                                        {post.title}

                                    </h2>

                                    <p className="text-gray-600 leading-7 mb-5">

                                        {post.description}

                                    </p>

                                    <div className="flex justify-between items-center mb-5">

                                        <span className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold">

                                            {post.category}

                                        </span>

                                        <span className="text-yellow-500 font-bold">

                                            ⭐ {post.rating || 0}

                                        </span>

                                    </div>

                                    {post.userEmail !== localStorage.getItem("email") && (

                                        <button
                                            onClick={() =>
                                                sendRequest(post)
                                            }
                                            className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white py-4 rounded-2xl shadow-lg transition"
                                        >

                                            Request Exchange

                                        </button>
                                    )}

                                </div>
                            ))
                        )}

                    </div>

                </div>

            </section>

            <Footer />

        </div>
    );
}

export default DashboardPage;