import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const Home = () => {
  return (
    <>
      <Navbar />

      <section className="bg-blue-700 text-white py-20">
        <div className="max-w-6xl mx-auto px-6 text-center">

          <h1 className="text-5xl font-bold mb-6">
            Blockchain-Based Academic Transcript Management System
          </h1>

          <p className="text-lg mb-8">
            A secure platform for uploading, sharing and verifying
            academic transcripts using Blockchain Technology.
          </p>

          <Link
            to="/login"
            className="bg-white text-blue-700 px-8 py-3 rounded-lg font-semibold hover:bg-gray-200"
          >
            Get Started
          </Link>

        </div>
      </section>

      {/* Features */}

      <section className="py-16 bg-gray-100">
        <div className="max-w-6xl mx-auto px-6">

          <h2 className="text-3xl font-bold text-center mb-10">
            System Features
          </h2>

          <div className="grid md:grid-cols-3 gap-8">

            <div className="bg-white shadow rounded-lg p-6">
              <h3 className="text-xl font-bold mb-3">
                Secure Upload
              </h3>

              <p>
                Universities upload academic transcripts securely.
              </p>
            </div>

            <div className="bg-white shadow rounded-lg p-6">
              <h3 className="text-xl font-bold mb-3">
                Blockchain Security
              </h3>

              <p>
                Transcript hashes are securely stored on the blockchain.
              </p>
            </div>

            <div className="bg-white shadow rounded-lg p-6">
              <h3 className="text-xl font-bold mb-3">
                Instant Verification
              </h3>

              <p>
                Employers can instantly verify transcript authenticity.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* About */}

      <section className="py-16">
        <div className="max-w-6xl mx-auto px-6">

          <h2 className="text-3xl font-bold mb-6">
            About the Project
          </h2>

          <p className="text-gray-700 leading-8">
            This project demonstrates how blockchain technology can
            improve the security, transparency and verification of
            academic transcripts. The platform allows universities to
            upload transcript records while employers verify their
            authenticity without relying on manual processes.
          </p>

        </div>
      </section>

      <Footer />
    </>
  );
};

export default Home;