import { useState } from "react";
import Button from "./Button";

const VerifyForm = () => {
  const [verificationCode, setVerificationCode] = useState("");
  const [transcript, setTranscript] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log({
      verificationCode,
      transcript,
    });

    alert("Verification request submitted!");
  };

  return (
    <div className="bg-white shadow-lg rounded-xl p-6 max-w-3xl mx-auto">
      <h2 className="text-2xl font-bold text-blue-700 mb-6">
        Verify Academic Transcript
      </h2>

      <form onSubmit={handleSubmit}>

        <div className="mb-5">
          <label className="block mb-2 font-medium text-gray-700">
            Verification Code
          </label>

          <input
            type="text"
            placeholder="Enter Verification Code"
            value={verificationCode}
            onChange={(e) => setVerificationCode(e.target.value)}
            className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />
        </div>

        <div className="text-center my-4 text-gray-500 font-semibold">
          OR
        </div>

        <div className="mb-6">
          <label className="block mb-2 font-medium text-gray-700">
            Upload Transcript (PDF)
          </label>

          <input
            type="file"
            accept=".pdf"
            onChange={(e) => setTranscript(e.target.files[0])}
            className="w-full border rounded-lg p-3"
          />
        </div>

        <Button
          text="Verify Transcript"
          type="submit"
          className="w-full"
        />
      </form>
    </div>
  );
};

export default VerifyForm;