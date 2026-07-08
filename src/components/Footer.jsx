const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white text-center py-5 mt-10">

      © {new Date().getFullYear()} TranscriptChain

      <p className="text-sm mt-2">
        Blockchain-Based Academic Transcript Verification System
      </p>

    </footer>
  );
};

export default Footer;