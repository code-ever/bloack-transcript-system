import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-blue-700 text-white px-8 py-4 flex justify-between items-center shadow">

      <h1 className="text-xl font-bold">
        TranscriptChain
      </h1>

      <div className="space-x-6">

        <Link to="/">Home</Link>

        {/* <Link to="/dashboard">Dashboard</Link> */}

        <Link to="/login">Login</Link>

      </div>

    </nav>
  );
};

export default Navbar;