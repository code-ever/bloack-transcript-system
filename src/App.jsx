import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import UploadTranscript from "./pages/UploadTranscript";
import MyTranscript from "./pages/MyTranscript";
import VerifyTranscript from "./pages/VerifyTranscript";
import Profile from "./pages/Profile";

import ProtectedRoute from "./components/ProtectedRoute";

function App() {

    return (

        <Routes>

            <Route path="/" element={<Home />} />

            <Route path="/login" element={<Login />} />

            <Route
                path="/dashboard"
                element={
                    <ProtectedRoute>
                        <Dashboard />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/upload"
                element={
                    <ProtectedRoute>
                        <UploadTranscript />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/transcripts"
                element={
                    <ProtectedRoute>
                        <MyTranscript />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/verify"
                element={
                    <ProtectedRoute>
                        <VerifyTranscript />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/profile"
                element={
                    <ProtectedRoute>
                        <Profile />
                    </ProtectedRoute>
                }
            />

        </Routes>

    );
}

export default App;