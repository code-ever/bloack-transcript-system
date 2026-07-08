import { FaArrowUp } from "react-icons/fa";

const StatCard = ({ title, value, icon }) => {
  return (
    <div className="bg-white shadow-lg rounded-xl p-5 flex justify-between items-center">

      <div>

        <p className="text-gray-500">
          {title}
        </p>

        <h2 className="text-3xl font-bold mt-2">
          {value}
        </h2>

      </div>

      <div className="bg-blue-100 text-blue-700 p-4 rounded-full">
        {icon}
      </div>

    </div>
  );
};

export default StatCard;