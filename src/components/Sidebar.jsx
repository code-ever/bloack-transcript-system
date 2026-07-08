import { NavLink } from "react-router-dom";
import {
  FaHome,
  FaUpload,
  FaFileAlt,
  FaCheckCircle,
  FaUser,
} from "react-icons/fa";

const Sidebar = () => {
  return (
    <aside className="bg-gray-900 text-white w-64 min-h-screen p-5">

      <h2 className="text-2xl font-bold mb-8">
        Dashboard
      </h2>

      <nav className="space-y-3">

        <NavLink
          to="/dashboard"
          className="flex items-center gap-3 hover:bg-gray-700 p-3 rounded"
        >
          <FaHome />
          Dashboard
        </NavLink>

        <NavLink
          to="/upload"
          className="flex items-center gap-3 hover:bg-gray-700 p-3 rounded"
        >
          <FaUpload />
          Upload Transcript
        </NavLink>

        <NavLink
          to="/transcripts"
          className="flex items-center gap-3 hover:bg-gray-700 p-3 rounded"
        >
          <FaFileAlt />
          My Transcript
        </NavLink>

        <NavLink
          to="/verify"
          className="flex items-center gap-3 hover:bg-gray-700 p-3 rounded"
        >
          <FaCheckCircle />
          Verify
        </NavLink>

        <NavLink
          to="/profile"
          className="flex items-center gap-3 hover:bg-gray-700 p-3 rounded"
        >
          <FaUser />
          Profile
        </NavLink>

      </nav>

    </aside>
  );
};

export default Sidebar;