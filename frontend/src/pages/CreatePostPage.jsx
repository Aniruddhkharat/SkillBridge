import { useState } from "react";

import { useNavigate } from "react-router-dom";

import Navbar from "../components/Navbar";

import api from "../services/api";

function CreatePostPage() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({

        title: "",

        description: "",

        category: ""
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
                "/posts",
                formData
            );

            navigate("/dashboard");

        } catch (err) {

            console.error(err);

            alert("Failed to create post");
        }
    };

    return (

        <div className="min-h-screen bg-gray-100">

            <Navbar />

            <div className="max-w-2xl mx-auto mt-10 bg-white p-10 rounded-2xl shadow">

                <h1 className="text-4xl font-bold mb-8">

                    Create Skill Post

                </h1>

                <form
                    onSubmit={handleSubmit}
                    className="space-y-6"
                >

                    <input
                        type="text"
                        name="title"
                        placeholder="Title"
                        value={formData.title}
                        onChange={handleChange}
                        className="w-full border p-4 rounded-xl"
                        required
                    />

                    <textarea
                        name="description"
                        placeholder="Description"
                        value={formData.description}
                        onChange={handleChange}
                        className="w-full border p-4 rounded-xl h-40"
                        required
                    />

                    <select
                        name="category"
                        value={formData.category}
                        onChange={handleChange}
                        className="w-full border p-4 rounded-xl"
                        required
                    >

                        <option value="">
                            Select Category
                        </option>

                        <option value="Programming">
                            Programming
                        </option>

                        <option value="Web Development">
                            Web Development
                        </option>

                        <option value="Mobile Development">
                            Mobile Development
                        </option>

                        <option value="AI/ML">
                            AI / Machine Learning
                        </option>

                        <option value="Cybersecurity">
                            Cybersecurity
                        </option>

                        <option value="Cloud Computing">
                            Cloud Computing
                        </option>

                        <option value="UI/UX Design">
                            UI / UX Design
                        </option>

                        <option value="Graphic Design">
                            Graphic Design
                        </option>

                        <option value="Marketing">
                            Marketing
                        </option>

                        <option value="Business">
                            Business
                        </option>

                        <option value="Finance">
                            Finance
                        </option>

                        <option value="Video Editing">
                            Video Editing
                        </option>

                        <option value="Content Writing">
                            Content Writing
                        </option>

                        <option value="Photography">
                            Photography
                        </option>

                        <option value="Music">
                            Music
                        </option>

                        <option value="Language Learning">
                            Language Learning
                        </option>

                        <option value="Fitness">
                            Fitness
                        </option>

                    </select>

                    <button
                        type="submit"
                        className="bg-black text-white px-6 py-3 rounded-xl"
                    >

                        Create Post

                    </button>

                    <button
                        onClick={() => sendRequest(post)}
                        className="mt-4 bg-black text-white px-4 py-2 rounded-xl"
                    >

                        Request Exchange

                    </button>

                </form>

            </div>

        </div>
    );
}

export default CreatePostPage;