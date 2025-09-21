
import { useNavigate } from 'react-router-dom';
import "./index.css";
import Illustration from './assets/laptop.jpg';

const Landingpage = () => {
  const navigate = useNavigate();

  const handleStart = () => {
    navigate("/schedule");
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-between px-6 pt-12 pb-8 bg-white max-w-sm mx-auto shadow-lg rounded-3xl">
      <div className="w-full text-center">
        <div className="flex items-center justify-center space-x-2 mb-6">
          <span className="font-semibold text-black text-lg">taskly</span>
        </div>

        <h1 className="text-3xl font-bold mb-2">Freelancer’s life is a mess</h1>
        <p className="text-gray-500 mb-10">
          Planning the daily work,<br /> it has never been so impacting
        </p>

        <button
          onClick={handleStart}
          className="w-full bg-yellow-400 hover:bg-yellow-300 text-black py-3 rounded-full font-semibold transition"
        >
          Start
        </button>

        <p className="mt-6 text-gray-600 text-sm">
          Do you have an account?{" "}
          <span className="text-yellow-400 font-semibold cursor-pointer">
            Login
          </span>
        </p>
      </div>

      <img
        src={Illustration}
        alt="Illustration"
        className="w-full max-w-xs mx-auto mt-8"
      />
    </div>
  );
};

export default Landingpage;



