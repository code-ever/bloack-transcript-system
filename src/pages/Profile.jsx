import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import API from "../services/api";
import {
    FaUserGraduate,
    FaEnvelope,
    FaUniversity,
    FaUserShield,
    FaCheckCircle,
    FaIdCard,
} from "react-icons/fa";

const Profile = () => {

    const [user, setUser] = useState(null);

    useEffect(() => {
        fetchProfile();
    }, []);

    const fetchProfile = async () => {

        try {

            const res = await API.get("/auth/profile");

            setUser(res.data.user);

        } catch (err) {

            console.log(err);

        }

    };

    return (

        <div className="flex bg-gray-100 min-h-screen">

            <Sidebar />

            <div className="flex-1 p-8">

                {/* Header */}

                <div className="bg-gradient-to-r from-blue-700 to-indigo-700 rounded-2xl shadow-xl p-8 text-white mb-8">

                    <div className="flex flex-col md:flex-row items-center gap-6">

                        <img
                            src={`https://ui-avatars.com/api/?name=${encodeURIComponent(user?.name || "Student")}&background=ffffff&color=1E40AF&size=256`}
                            alt="Profile"
                            className="w-32 h-32 rounded-full border-4 border-white shadow-lg"
                        />

                        <div>

                            <h1 className="text-4xl font-bold">

                                {user?.name || "Loading..."}

                            </h1>

                            <p className="text-blue-100 mt-2">

                                Blockchain Transcript Verification System

                            </p>

                            <div className="mt-4 inline-flex items-center gap-2 bg-green-500 px-4 py-2 rounded-full">

                                <FaCheckCircle />

                                Verified Account

                            </div>

                        </div>

                    </div>

                </div>

                {/* Summary Cards */}

                <div className="grid md:grid-cols-3 gap-6 mb-8">

                    <div className="bg-white rounded-xl shadow-md p-6">

                        <FaUserGraduate className="text-blue-600 text-4xl mb-3" />

                        <h3 className="font-semibold text-gray-600">

                            Role

                        </h3>

                        <p className="text-xl font-bold capitalize">

                            {user?.role || "Student"}

                        </p>

                    </div>

                    <div className="bg-white rounded-xl shadow-md p-6">

                        <FaEnvelope className="text-green-600 text-4xl mb-3" />

                        <h3 className="font-semibold text-gray-600">

                            Email

                        </h3>

                        <p className="font-medium break-all">

                            {user?.email || "student@gmail.com"}

                        </p>

                    </div>

                    <div className="bg-white rounded-xl shadow-md p-6">

                        <FaCheckCircle className="text-purple-600 text-4xl mb-3" />

                        <h3 className="font-semibold text-gray-600">

                            Status

                        </h3>

                        <p className="text-green-600 font-bold">

                            Active

                        </p>

                    </div>

                </div>

                {/* Personal Information */}

                <div className="bg-white rounded-2xl shadow-xl p-8">

                    <h2 className="text-2xl font-bold mb-8 border-b pb-4">

                        Personal Information

                    </h2>

                    <div className="grid md:grid-cols-2 gap-8">

                        <div className="flex items-center gap-4">

                            <FaUserGraduate className="text-3xl text-blue-600" />

                            <div>

                                <p className="text-gray-500">

                                    Full Name

                                </p>

                                <h3 className="font-semibold text-lg">

                                    {user?.name || "N/A"}

                                </h3>

                            </div>

                        </div>

                        <div className="flex items-center gap-4">

                            <FaEnvelope className="text-3xl text-green-600" />

                            <div>

                                <p className="text-gray-500">

                                    Email Address

                                </p>

                                <h3 className="font-semibold text-lg">

                                    {user?.email || "N/A"}

                                </h3>

                            </div>

                        </div>

                        <div className="flex items-center gap-4">

                            <FaUniversity className="text-3xl text-red-600" />

                            <div>

                                <p className="text-gray-500">

                                    Department

                                </p>

                                <h3 className="font-semibold text-lg">

                                    {user?.department || "Computer Engineering"}

                                </h3>

                            </div>

                        </div>

                        <div className="flex items-center gap-4">

                            <FaUserShield className="text-3xl text-purple-600" />

                            <div>

                                <p className="text-gray-500">

                                    User Role

                                </p>

                                <h3 className="font-semibold text-lg capitalize">

                                    {user?.role || "Student"}

                                </h3>

                            </div>

                        </div>

                        <div className="flex items-center gap-4">

                            <FaIdCard className="text-3xl text-orange-500" />

                            <div>

                                <p className="text-gray-500">

                                    Student ID

                                </p>

                                <h3 className="font-semibold text-lg">

                                    {user?.matric_number || "Not Available"}

                                </h3>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );

};

export default Profile;