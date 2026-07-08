import { useState } from "react";
import API from "../services/api";
import Button from "../components/Button";
import {
  UploadCloud,
  FileText,
  ShieldCheck,
  ShieldX,
  Loader2
} from "lucide-react";
import Sidebar from "../components/Sidebar";

const VerifyForm = () => {

  const [file, setFile] = useState( null );
  const [loading, setLoading] = useState( false );
  const [result, setResult] = useState( null );
  const [dragging, setDragging] = useState( false );

  const handleDrop = ( e ) => {
    e.preventDefault();
    setDragging( false );

    const droppedFile = e.dataTransfer.files[0];

    if ( droppedFile && droppedFile.type === "application/pdf" ) {
      setFile( droppedFile );
    } else {
      alert( "Only PDF files are allowed." );
    }
  };

  const handleSubmit = async ( e ) => {
    e.preventDefault();

    if ( !file ) {
      return alert( "Please select a transcript PDF." );
    }

    try {

      setLoading( true );

      const formData = new FormData();
      formData.append( "transcript", file );

      const res = await API.post(
        "/transcripts/verify",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      setResult( res.data );

    } catch ( error ) {

      alert(
        error.response?.data?.message ||
        "Verification failed."
      );

    } finally {

      setLoading( false );

    }
  };

  return (

    <div className="flex">

      <Sidebar />
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl p-8">

        <h2 className="text-3xl font-bold text-center text-blue-700 mb-2">
          Blockchain Transcript Verification
        </h2>

        <p className="text-center text-gray-500 mb-8">
          Upload an academic transcript to verify its authenticity
          against the Ethereum Blockchain.
        </p>

        <form onSubmit={handleSubmit}>

          <div
            onDragOver={( e ) => {
              e.preventDefault();
              setDragging( true );
            }}
            onDragLeave={() => setDragging( false )}
            onDrop={handleDrop}
            className={`border-2 border-dashed rounded-2xl p-10 text-center transition-all duration-300 ${dragging
                ? "border-blue-600 bg-blue-50"
                : "border-gray-300 bg-gray-50"
              }`}
          >

            <UploadCloud
              size={60}
              className="mx-auto text-blue-600 mb-4"
            />

            <h3 className="text-xl font-semibold">
              Drag & Drop Transcript Here
            </h3>

            <p className="text-gray-500 mt-2">
              PDF files only
            </p>

            <input
              id="pdf"
              type="file"
              accept=".pdf"
              hidden
              onChange={( e ) => setFile( e.target.files[0] )}
            />

            <label
              htmlFor="pdf"
              className="inline-block mt-5 px-6 py-3 bg-blue-600 text-white rounded-lg cursor-pointer hover:bg-blue-700"
            >
              Browse Files
            </label>

          </div>

          {file && (

            <div className="mt-6 bg-blue-50 border rounded-xl p-4 flex items-center gap-4">

              <FileText
                size={45}
                className="text-red-500"
              />

              <div>

                <h3 className="font-semibold">
                  {file.name}
                </h3>

                <p className="text-gray-500 text-sm">
                  {( file.size / 1024 / 1024 ).toFixed( 2 )} MB
                </p>

              </div>

            </div>

          )}

          <Button
            type="submit"
            className="w-full mt-8"
            text={
              loading
                ? (
                  <span className="flex justify-center items-center gap-2">
                    <Loader2
                      className="animate-spin"
                      size={18}
                    />
                    Verifying on Blockchain...
                  </span>
                )
                : "Verify Transcript"
            }
          />

        </form>

        {result && (

          <div className="mt-10 border rounded-2xl overflow-hidden shadow">

            <div
              className={`p-6 text-white ${result.verified
                  ? "bg-green-600"
                  : "bg-red-600"
                }`}
            >

              <div className="flex items-center gap-4">

                {result.verified ? (
                  <ShieldCheck size={50} />
                ) : (
                  <ShieldX size={50} />
                )}

                <div>

                  <h2 className="text-2xl font-bold">

                    {result.verified
                      ? "Transcript Verified"
                      : "Transcript Invalid"}

                  </h2>

                  <p>

                    {result.verified
                      ? "This transcript matches the blockchain record."
                      : "No matching blockchain record was found."}

                  </p>

                </div>

              </div>

            </div>

            <div className="p-6 space-y-6">

              <div>

                <h4 className="font-semibold text-gray-700">
                  SHA-256 Hash
                </h4>

                <p className="break-all text-sm text-gray-600">
                  {result.hash}
                </p>

              </div>

              <div>

                <h4 className="font-semibold text-gray-700">
                  Blockchain Network
                </h4>

                <p>Ethereum Sepolia</p>

              </div>

              {result.transactionHash && (

                <div>

                  <h4 className="font-semibold text-gray-700">
                    Transaction Hash
                  </h4>

                  <p className="break-all text-sm text-gray-600">
                    {result.transactionHash}
                  </p>

                </div>

              )}

              <div>

                <h4 className="font-semibold text-gray-700">
                  Verification Time
                </h4>

                <p>{new Date().toLocaleString()}</p>

              </div>

            </div>

          </div>

        )}

      </div>
    </div>
  );
};

export default VerifyForm;