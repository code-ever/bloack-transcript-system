import { useState } from "react";
import {
    FaFilePdf,
    FaDownload,
    FaShareAlt,
    FaCheckCircle,
    FaUserGraduate,
    FaWhatsapp,
    FaFacebook,
    FaTwitter,
    FaEnvelope,
    FaLink,
    FaTelegram,
} from "react-icons/fa";

const TranscriptCard = ( { transcript } ) => {

    const [showShare, setShowShare] = useState( false );

    const fileUrl = `http://localhost:5000/uploads/${transcript.transcript_file}`;
    const downloadFile = async () => {

        try {

            const response = await fetch( fileUrl );

            if ( !response.ok ) {
                alert( "Transcript file not found." );
                return;
            }

            const blob = await response.blob();

            const url = window.URL.createObjectURL( blob );

            const link = document.createElement( "a" );

            link.href = url;
            link.download = `${transcript.student_name}_Transcript.pdf`;

            document.body.appendChild( link );

            link.click();

            document.body.removeChild( link );

            window.URL.revokeObjectURL( url );

        } catch ( error ) {

            console.error( error );

            alert( "Unable to download transcript." );

        }

    };

    const share = ( type ) => {

        switch ( type ) {

            case "whatsapp":
                window.open(
                    `https://wa.me/?text=${encodeURIComponent( fileUrl )}`,
                    "_blank"
                );
                break;

            case "telegram":
                window.open(
                    `https://t.me/share/url?url=${encodeURIComponent( fileUrl )}`,
                    "_blank"
                );
                break;

            case "twitter":
                window.open(
                    `https://twitter.com/intent/tweet?url=${encodeURIComponent( fileUrl )}`,
                    "_blank"
                );
                break;

            case "facebook":
                window.open(
                    `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent( fileUrl )}`,
                    "_blank"
                );
                break;

            case "email":
                window.location.href =
                    `mailto:?subject=Academic Transcript&body=${encodeURIComponent( fileUrl )}`;
                break;

            case "copy":
                navigator.clipboard.writeText( fileUrl );
                alert( "Link copied successfully." );
                break;

            default:
                break;
        }

        setShowShare( false );

    };

    return (

        <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition overflow-hidden">

            {/* Header */}

            <div className="bg-gradient-to-r from-red-600 to-red-700 text-white p-6">

                <div className="flex justify-between items-center">

                    <div className="flex items-center gap-4">

                        <FaFilePdf className="text-6xl" />

                        <div>

                            <h2 className="text-2xl font-bold">
                                Academic Transcript
                            </h2>

                            <p className="text-red-100">
                                Blockchain Verified Document
                            </p>

                        </div>

                    </div>

                    <span className="bg-green-500 px-3 py-1 rounded-full flex items-center gap-2">

                        <FaCheckCircle />

                        Verified

                    </span>

                </div>

            </div>

            {/* Body */}

            <div className="p-6">

                <div className="flex items-center gap-3 mb-5">

                    <FaUserGraduate className="text-blue-600 text-2xl" />

                    <h3 className="text-xl font-bold">

                        {transcript.student_name}

                    </h3>

                </div>

                <div className="space-y-3">

                    <div className="flex justify-between border-b pb-2">

                        <strong>Matric No.</strong>

                        <span>{transcript.matric_number}</span>

                    </div>

                    <div className="flex justify-between border-b pb-2">

                        <strong>Department</strong>

                        <span>{transcript.department}</span>

                    </div>

                    <div className="flex justify-between border-b pb-2">

                        <strong>Level</strong>

                        <span>{transcript.level}</span>

                    </div>

                    <div className="flex justify-between">

                        <strong>CGPA</strong>

                        <span className="font-bold text-green-700">

                            {transcript.cgpa}

                        </span>

                    </div>

                </div>

                {/* Buttons */}

                <div className="flex gap-3 mt-6">

                    <button
                        onClick={downloadFile}
                        className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg flex justify-center items-center gap-2"
                    >

                        <FaDownload />

                        Download

                    </button>

                    <div className="relative flex-1">

                        <button
                            onClick={() => setShowShare( !showShare )}
                            className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg flex justify-center items-center gap-2"
                        >

                            <FaShareAlt />

                            Share

                        </button>

                        {showShare && (
                            <>
                                {/* Backdrop */}
                                <div
                                    className="fixed inset-0 z-[9998]"
                                    onClick={() => setShowShare( false )}
                                />

                                {/* Share Menu */}
                                <div
                                    className="
                absolute
                bottom-full
                right-0
                mb-3
                w-60
                bg-white
                rounded-xl
                shadow-2xl
                border
                z-[9999]
                overflow-hidden
            "
                                >
                                    <button
                                        onClick={() => share( "whatsapp" )}
                                        className="w-full px-4 py-3 hover:bg-gray-100 flex items-center gap-3"
                                    >
                                        <FaWhatsapp className="text-green-600 text-lg" />
                                        WhatsApp
                                    </button>

                                    <button
                                        onClick={() => share( "telegram" )}
                                        className="w-full px-4 py-3 hover:bg-gray-100 flex items-center gap-3"
                                    >
                                        <FaTelegram className="text-blue-500 text-lg" />
                                        Telegram
                                    </button>

                                    <button
                                        onClick={() => share( "facebook" )}
                                        className="w-full px-4 py-3 hover:bg-gray-100 flex items-center gap-3"
                                    >
                                        <FaFacebook className="text-blue-700 text-lg" />
                                        Facebook
                                    </button>

                                    <button
                                        onClick={() => share( "twitter" )}
                                        className="w-full px-4 py-3 hover:bg-gray-100 flex items-center gap-3"
                                    >
                                        <FaTwitter className="text-lg" />
                                        X (Twitter)
                                    </button>

                                    <button
                                        onClick={() => share( "email" )}
                                        className="w-full px-4 py-3 hover:bg-gray-100 flex items-center gap-3"
                                    >
                                        <FaEnvelope className="text-lg" />
                                        Email
                                    </button>

                                    <button
                                        onClick={() => share( "copy" )}
                                        className="w-full px-4 py-3 hover:bg-gray-100 flex items-center gap-3"
                                    >
                                        <FaLink className="text-lg" />
                                        Copy Link
                                    </button>
                                </div>
                            </>
                        )}

                    </div>

                </div>

            </div>

        </div>

    );

};

export default TranscriptCard;