import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import StatCard from "../components/StatCard";
import API from "../services/api";

import {
    FaFileAlt,
    FaUpload,
    FaCheckCircle,
} from "react-icons/fa";

const Dashboard = () => {

    const [stats, setStats] = useState( {
        totalTranscripts: 0,
        totalUploaded: 0,
        totalVerified: 0,
    } );

    const [loading, setLoading] = useState( true );

    const getDashboardStats = async () => {

        try {

            const response = await API.get( "/dashboard" );
            console.log( response.data );

            const dashboard = response.data.data || response.data;

            setStats( {
                totalTranscripts: dashboard.totalTranscripts || 0,
                totalUploaded: dashboard.totalTranscripts || 0,
                totalVerified: dashboard.totalVerified || 0,
            } );
            // setStats( {
            //     totalTranscripts: response.data.data.totalTranscripts,
            //     totalUploaded: response.data.data.totalTranscripts,
            //     totalVerified: response.data.data.totalVerified,
            // } );

        } catch ( error ) {

            console.log( error );

        } finally {

            setLoading( false );

        }

    };

    useEffect( () => {

        getDashboardStats();

    }, [] );

    if ( loading ) {
        return (
            <div className="flex justify-center items-center h-screen">
                Loading...
            </div>
        );
    }

    return (

        <div className="flex">

            <Sidebar />

            <div className="flex-1 p-8 bg-gray-100 min-h-screen">

                <h1 className="text-3xl font-bold mb-8">
                    Dashboard
                </h1>

                <div className="grid md:grid-cols-3 gap-6">

                    <StatCard
                        title="Total Transcripts"
                        value={stats.totalTranscripts}
                        icon={<FaFileAlt />}
                    />

                    <StatCard
                        title="Uploaded"
                        value={stats.totalUploaded}
                        icon={<FaUpload />}
                    />

                    <StatCard
                        title="Verified"
                        value={stats.totalVerified}
                        icon={<FaCheckCircle />}
                    />

                </div>
                <div className="mt-10">

                    {/* Welcome Banner */}
                    <div className="bg-gradient-to-r from-blue-700 via-indigo-700 to-purple-700 text-white rounded-2xl p-10 shadow-lg">

                        <h2 className="text-4xl font-bold mb-4">
                            Welcome to the Blockchain Transcript Management System
                        </h2>

                        <p className="text-lg text-blue-100 leading-8 max-w-4xl">
                            Securely upload, manage and verify academic transcripts using
                            blockchain technology. Every uploaded transcript is protected with
                            a SHA-256 cryptographic hash and permanently stored on the Ethereum
                            blockchain, ensuring authenticity, transparency and tamper-proof
                            verification.
                        </p>

                        <div className="mt-8 flex gap-4">

                            <button
                                className="bg-white text-blue-700 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
                            >
                                Upload Transcript
                            </button>

                            <button
                                className="border border-white px-6 py-3 rounded-lg hover:bg-white hover:text-blue-700 transition"
                            >
                                Verify Transcript
                            </button>

                        </div>

                    </div>

                    {/* Features */}
                    <div className="grid md:grid-cols-3 gap-6 mt-8">

                        <div className="bg-white rounded-xl shadow-md p-6">

                            <div className="text-5xl mb-4">🔒</div>

                            <h3 className="text-xl font-bold mb-2">
                                Secure Storage
                            </h3>

                            <p className="text-gray-600">
                                Every transcript is encrypted with SHA-256 hashing and stored
                                securely with blockchain verification.
                            </p>

                        </div>

                        <div className="bg-white rounded-xl shadow-md p-6">

                            <div className="text-5xl mb-4">⚡</div>

                            <h3 className="text-xl font-bold mb-2">
                                Fast Verification
                            </h3>

                            <p className="text-gray-600">
                                Verify transcript authenticity instantly by comparing document
                                hashes with blockchain records.
                            </p>

                        </div>

                        <div className="bg-white rounded-xl shadow-md p-6">

                            <div className="text-5xl mb-4">🌍</div>

                            <h3 className="text-xl font-bold mb-2">
                                Trusted Worldwide
                            </h3>

                            <p className="text-gray-600">
                                Universities, employers and institutions can verify transcripts
                                anywhere without contacting the issuing institution.
                            </p>

                        </div>

                    </div>

                    {/* Recent Activity */}
                    <div className="bg-white rounded-xl shadow-md mt-8 p-8">

                        <h2 className="text-2xl font-bold mb-6">
                            Recent Activity
                        </h2>

                        <div className="space-y-4">

                            <div className="flex justify-between border-b pb-3">

                                <span>
                                    📄 Transcript uploaded successfully
                                </span>

                                <span className="text-gray-500">
                                    Today
                                </span>

                            </div>

                            <div className="flex justify-between border-b pb-3">

                                <span>
                                    ✅ Transcript verified on Ethereum
                                </span>

                                <span className="text-gray-500">
                                    Yesterday
                                </span>

                            </div>

                            <div className="flex justify-between">

                                <span>
                                    🔐 Blockchain hash generated successfully
                                </span>

                                <span className="text-gray-500">
                                    2 days ago
                                </span>

                            </div>

                        </div>

                    </div>

                </div>

            </div>


        </div>

    );

};

export default Dashboard;