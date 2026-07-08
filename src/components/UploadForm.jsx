import { useState } from "react";
import Input from "./Input";
import Button from "./Button";
import API from "../services/api";

const UploadForm = () => {

    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({
        student_name: "",
        matric_number: "",
        department: "",
        level: "",
        cgpa: "",
        transcript: null,
    });

    const handleChange = (e) => {

        const { name, value, files } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: files ? files[0] : value,
        }));
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        const data = new FormData();

        data.append("student_name", formData.student_name);
        data.append("matric_number", formData.matric_number);
        data.append("department", formData.department);
        data.append("level", formData.level);
        data.append("cgpa", formData.cgpa);
        data.append("transcript", formData.transcript);

        try {

            setLoading(true);

            const res = await API.post(
                "/transcripts/upload",
                data,
                {
                    headers: {
                        "Content-Type": "multipart/form-data",
                    },
                }
            );

            alert(res.data.message);

            console.log(res.data);

            setFormData({
                student_name: "",
                matric_number: "",
                department: "",
                level: "",
                cgpa: "",
                transcript: null,
            });

        } catch (error) {

            alert(
                error.response?.data?.message || "Upload Failed"
            );

        } finally {

            setLoading(false);

        }
    };

    return (
        <div className="bg-white shadow-lg rounded-xl p-6 max-w-3xl mx-auto">

            <h2 className="text-2xl font-bold text-blue-700 mb-6">
                Upload Academic Transcript
            </h2>

            <form onSubmit={handleSubmit}>

                <Input
                    label="Student Name"
                    name="student_name"
                    value={formData.student_name}
                    onChange={handleChange}
                    placeholder="Enter student name"
                />

                <Input
                    label="Matric Number"
                    name="matric_number"
                    value={formData.matric_number}
                    onChange={handleChange}
                    placeholder="Enter matric number"
                />

                <Input
                    label="Department"
                    name="department"
                    value={formData.department}
                    onChange={handleChange}
                    placeholder="Computer Engineering"
                />

                <Input
                    label="Level"
                    name="level"
                    value={formData.level}
                    onChange={handleChange}
                    placeholder="500 Level"
                />

                <Input
                    label="CGPA"
                    name="cgpa"
                    value={formData.cgpa}
                    onChange={handleChange}
                    placeholder="4.50"
                />

                <div className="mb-5">

                    <label className="block mb-2 font-medium text-gray-700">
                        Upload Transcript (PDF)
                    </label>

                    <input
                        type="file"
                        name="transcript"
                        accept=".pdf"
                        onChange={handleChange}
                        className="w-full border rounded-lg p-3"
                    />

                </div>

                <Button
                    type="submit"
                    text={loading ? "Uploading..." : "Upload Transcript"}
                    className="w-full"
                    disabled={loading}
                />

            </form>

        </div>
    );
};

export default UploadForm;