import Sidebar from "../components/Sidebar";
import UploadForm from "../components/UploadForm";

const UploadTranscript = () => {
  return (
    <div className="flex">
      <Sidebar />

      <div className="flex-1 bg-gray-100 min-h-screen p-8">
        <h1 className="text-3xl font-bold mb-6">
          Upload Transcript
        </h1>

        <UploadForm />
      </div>
    </div>
  );
};

export default UploadTranscript;