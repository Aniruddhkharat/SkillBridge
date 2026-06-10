import Navbar from "../components/Navbar";

function Dashboard() {

    return (

        <div className="min-h-screen bg-gray-100">

            <Navbar />

            <div className="p-10">

                <h1 className="text-4xl font-bold mb-8">
                    Welcome to SkillBridge
                </h1>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                    <div className="bg-white p-6 rounded-2xl shadow">

                        <h2 className="text-2xl font-bold mb-4">
                            Profile
                        </h2>

                        <p>
                            Manage your profile and skills.
                        </p>

                    </div>

                    <div className="bg-white p-6 rounded-2xl shadow">

                        <h2 className="text-2xl font-bold mb-4">
                            Skill Requests
                        </h2>

                        <p>
                            View incoming and outgoing requests.
                        </p>

                    </div>

                    <div className="bg-white p-6 rounded-2xl shadow">

                        <h2 className="text-2xl font-bold mb-4">
                            Nearby Users
                        </h2>

                        <p>
                            Discover people around you.
                        </p>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default Dashboard;