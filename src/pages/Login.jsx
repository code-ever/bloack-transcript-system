import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Input from "../components/Input";
import Button from "../components/Button";
import { useAuth } from "../context/AuthContext";

const Login = () => {

    const navigate = useNavigate();

    const { login } = useAuth();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [loading, setLoading] = useState(false);

    const handleLogin = async (e) => {

        e.preventDefault();

        setLoading(true);

        try {

            await login(email, password);

            alert("Login Successful");

            navigate("/dashboard");

        } catch (error) {

            alert(
                error.response?.data?.message || "Login Failed"
            );

        } finally {

            setLoading(false);

        }

    };

    return (
        <>
            <Navbar />

            <div className="flex justify-center items-center py-20 bg-gray-100">

                <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-md">

                    <h2 className="text-3xl font-bold text-center mb-6">
                        Login
                    </h2>

                    <form onSubmit={handleLogin}>

                        <Input
                            label="Email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Enter Email"
                        />

                        <Input
                            label="Password"
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Enter Password"
                        />

                        <Button
                            text={loading ? "Logging in..." : "Login"}
                            type="submit"
                            className="w-full mt-3"
                            disabled={loading}
                        />

                    </form>

                </div>

            </div>

            <Footer />
        </>
    );
};

export default Login;