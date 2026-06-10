import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import api from "../services/api";

function ProfilePage() {

    const [profile, setProfile] = useState(null);

    const [loading, setLoading] = useState(true);

    const [editing, setEditing] = useState(false);

    const [formData, setFormData] = useState({
        name: "",
        bio: "",
        location: "",
        about: "",
        photo: ""
    });

    useEffect(() => {
        fetchProfile();
    }, []);

    const fetchProfile = async () => {

        try {

            const res = await api.get("/user/me");

            setProfile(res.data);

            setFormData({
                name: res.data.name || "",
                bio: res.data.bio || "",
                location: res.data.location || "",
                about: res.data.about || "",
                photo: res.data.photo || ""
            });

        } catch (err) {

            console.error(err);

        } finally {

            setLoading(false);
        }
    };

    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handlePhotoUpload = (e) => {

        const file = e.target.files[0];

        if (!file) return;

        const reader = new FileReader();

        reader.onloadend = () => {

            setFormData({
                ...formData,
                photo: reader.result
            });
        };

        reader.readAsDataURL(file);
    };

    const handleUpdate = async () => {

        try {

            const res = await api.put(
                "/user/update",
                formData
            );

            setProfile(res.data);

            setEditing(false);

            alert("Profile Updated");

        } catch (err) {

            console.error(err);

            alert("Update Failed");
        }
    };

    if (loading) {
        return (
            <div className="text-center mt-40 text-3xl">
                Loading...
            </div>
        );
    }

    return (

        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50">

            <Navbar />

            <div className="max-w-6xl mx-auto px-6 py-12">

                {/* PROFILE CARD */}

                <div className="bg-white/70 backdrop-blur-xl rounded-3xl shadow-xl p-10 border border-white/50">

                    <div className="flex flex-col md:flex-row gap-10">

                        {/* LEFT */}

                        <div className="md:w-1/3 text-center">

                            <img
                                src={
                                    profile.photo ||
                                    "https://ui-avatars.com/api/?name=User"
                                }
                                alt="profile"
                                className="w-52 h-52 rounded-full mx-auto object-cover border-8 border-blue-100 shadow-lg"
                            />

                            <h1 className="text-4xl font-black text-blue-950 mt-6">
                                {profile.name}
                            </h1>

                            <p className="text-gray-500 mt-3 text-lg">
                                {profile.bio || "No bio added"}
                            </p>

                            <div className="mt-5 inline-block bg-blue-100 text-blue-700 px-5 py-2 rounded-full">
                                📍 {profile.location || "Unknown"}
                            </div>

                            <button
                                onClick={() => setEditing(true)}
                                className="mt-8 w-full bg-gradient-to-r from-blue-600 to-cyan-500 text-white py-4 rounded-2xl font-bold shadow-lg hover:scale-105 transition"
                            >
                                Edit Profile
                            </button>

                        </div>

                        {/* RIGHT */}

                        <div className="md:w-2/3">

                            <h2 className="text-4xl font-black text-blue-950 mb-6">
                                About Me
                            </h2>

                            <div className="bg-blue-50 rounded-3xl p-8 leading-9 text-gray-700 text-lg min-h-[220px]">

                                {profile.about || "No information added yet."}

                            </div>

                            {/* STATS */}

                            <div className="grid md:grid-cols-3 gap-6 mt-10">

                                <div className="bg-blue-100 rounded-3xl p-8 text-center">

                                    <h2 className="text-5xl font-black text-blue-700">
                                        {profile.skillsCount || 0}
                                    </h2>

                                    <p className="mt-3 text-gray-600">
                                        Skills Shared
                                    </p>

                                </div>

                                <div className="bg-cyan-100 rounded-3xl p-8 text-center">

                                    <h2 className="text-5xl font-black text-cyan-700">
                                        {profile.exchangeCount || 0}
                                    </h2>

                                    <p className="mt-3 text-gray-600">
                                        Exchanges
                                    </p>

                                </div>

                                <div className="bg-indigo-100 rounded-3xl p-8 text-center">

                                    <h2 className="text-5xl font-black text-indigo-700">
                                        {profile.rating || 0}
                                    </h2>

                                    <p className="mt-3 text-gray-600">
                                        Rating
                                    </p>

                                </div>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

            {/* EDIT MODAL */}

            {editing && (

                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">

                    <div className="bg-white rounded-3xl p-10 w-[700px] max-h-[90vh] overflow-y-auto">

                        <h2 className="text-4xl font-black text-blue-950 mb-8">
                            Edit Profile
                        </h2>

                        <div className="space-y-5">

                            <input
                                type="text"
                                name="name"
                                placeholder="Name"
                                value={formData.name}
                                onChange={handleChange}
                                className="w-full border p-4 rounded-2xl"
                            />

                            <input
                                type="text"
                                name="bio"
                                placeholder="Short Bio"
                                value={formData.bio}
                                onChange={handleChange}
                                className="w-full border p-4 rounded-2xl"
                            />

                            <input
                                type="text"
                                name="location"
                                placeholder="Location"
                                value={formData.location}
                                onChange={handleChange}
                                className="w-full border p-4 rounded-2xl"
                            />

                            <textarea
                                name="about"
                                placeholder="About Yourself"
                                rows="6"
                                value={formData.about}
                                onChange={handleChange}
                                className="w-full border p-4 rounded-2xl"
                            />

                            <input
                                type="file"
                                accept="image/*"
                                onChange={handlePhotoUpload}
                                className="w-full border p-4 rounded-2xl"
                            />

                            <div className="flex gap-4">

                                <button
                                    onClick={handleUpdate}
                                    className="flex-1 bg-gradient-to-r from-blue-600 to-cyan-500 text-white py-4 rounded-2xl font-bold"
                                >
                                    Save Changes
                                </button>

                                <button
                                    onClick={() => setEditing(false)}
                                    className="flex-1 bg-gray-200 py-4 rounded-2xl font-bold"
                                >
                                    Cancel
                                </button>

                            </div>

                        </div>

                    </div>

                </div>
            )}

        </div>
    );
}

export default ProfilePage;