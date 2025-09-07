import "./index.css";
import GoogleLogo from "./assets/google.png";
import AppleLogo from "./assets/apple.png";


function Card() {
  return (
    <div className="flex justify-center items-center min-h-screen bg-black">
      <div className="bg-gradient-to-b from-[#082711e4] via-[#062716] to-[#020f08] rounded-3xl p-8 w-[350px] text-white shadow-xl">
        
        <div className="flex justify-center mb-6">
          <img src="/npvnlogo.png" alt="NordVPN Logo" className="w-12 h-12" />

        </div>

        <p className="text-3xl font-semibold text-white/90 text-center">
          Hi There!
        </p>
        <small className="text-white/60 text-center block mt-2">
          Please enter required details.
        </small>

        <div className="flex justify-evenly mt-6">
          <button className="px-4 py-2 bg-white/20 text-white/90 flex items-center rounded-full hover:bg-white/30 transition">
            <img src={GoogleLogo} alt="Google logo" className="w-5 h-5" />
            <span className="ml-2">Google</span>
          </button>
          <button className="px-4 py-2 bg-white/20 text-white/90 flex items-center rounded-full hover:bg-white/30 transition">
            <img src={AppleLogo} alt="Apple logo" className="w-5 h-5" />
            <span className="ml-2">Apple</span>
          </button>
        </div>

        <p className="text-center text-white/60 mt-4">Or</p>

        <div className="flex flex-col mt-4 space-y-3">
          <input
            type="email"
            placeholder="Email address"
            className="px-4 py-2 bg-white/20 text-white/90 rounded-full focus:outline-none placeholder-white/60"
          />
          <input
            type="password"
            placeholder="Password"
            className="px-4 py-2 bg-white/20 text-white/90 rounded-full focus:outline-none placeholder-white/60"
          />
        </div>

        <div className="text-right text-sm text-white/90 mt-2">
          <a href="#" className="hover:underline">
            Forgot Password?
          </a>
        </div>

        <button className="w-full py-2 bg-[#39fcce] text-black font-semibold rounded-full mt-4 hover:bg-[#2bd6ae] transition">
          Log In
        </button>

        <div className="text-white/65 text-center mt-4">
          <small>
            Create an account?
            <span className="text-white/90 ml-1 cursor-pointer hover:underline">
              Sign Up
            </span>
          </small>
        </div>

        <div className="text-white/90 text-center text-xs mt-6 space-x-1">
          <a href="#" className="underline">
            Terms and Service
          </a>
          <span>|</span>
          <a href="#" className="underline">
            Privacy Policy
          </a>
        </div>
      </div>
    </div>
  );
}

export default Card;


