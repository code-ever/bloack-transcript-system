import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import TranscriptCard from "../components/TranscriptCard";
import API from "../services/api";

const MyTranscript = () => {

    const [transcripts, setTranscripts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        fetchTranscripts();

    }, []);

    const fetchTranscripts = async () => {

        try {

            const res = await API.get("/transcripts");

            setTranscripts(res.data.transcripts);

        } catch (err) {

            console.log(err);

        } finally {

            setLoading(false);

        }

    };

    if (loading) return <div>Loading...</div>;

    return (

        <div className="flex">

            <Sidebar />

            <div className="flex-1 bg-gray-100 min-h-screen p-8">

                <h1 className="text-3xl font-bold mb-8">
                    My Transcripts
                </h1>

                <div className="grid md:grid-cols-2 gap-6">

                    {
                        transcripts.map((item) => (

                            <TranscriptCard
                                key={item.id}
                                transcript={item}
                            />

                        ))
                    }

                </div>

            </div>

        </div>

    );

};

export default MyTranscript;