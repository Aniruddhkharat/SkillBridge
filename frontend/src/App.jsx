import {
    BrowserRouter,
    Routes,
    Route
} from "react-router-dom";

import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";

import DashboardPage from "./pages/DashboardPage";
import ProfilePage from "./pages/ProfilePage";
import PublicProfilePage from "./pages/PublicProfilePage";

import CreatePostPage from "./pages/CreatePostPage";

import RequestPage from "./pages/RequestPage";

import ConversationsPage from "./pages/ConversationsPage";
import ChatPage from "./pages/ChatPage";

function App() {

    return (

        <BrowserRouter>

            <Routes>

                <Route
                    path="/"
                    element={<HomePage />}
                />

                <Route
                    path="/login"
                    element={<LoginPage />}
                />

                <Route
                    path="/register"
                    element={<RegisterPage />}
                />

                <Route
                    path="/dashboard"
                    element={<DashboardPage />}
                />

                <Route
                    path="/profile"
                    element={<ProfilePage />}
                />

                <Route
                    path="/user/:email"
                    element={<PublicProfilePage />}
                />

                <Route
                    path="/create-post"
                    element={<CreatePostPage />}
                />

                <Route
                    path="/requests"
                    element={<RequestPage />}
                />

                <Route
                    path="/conversations"
                    element={<ConversationsPage />}
                />

                <Route
                    path="/chat/:id"
                    element={<ChatPage />}
                />

                <Route
                    path="*"
                    element={<HomePage />}
                />

            </Routes>

        </BrowserRouter>

    );
}

export default App;