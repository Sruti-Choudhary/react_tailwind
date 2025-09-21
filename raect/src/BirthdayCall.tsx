import "./index.css"; 

const BirthdayCallForm = () => {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-4 py-8">
      <div className="bg-white w-full max-w-sm rounded-3xl shadow-xl p-6 relative">

       
        <div className="flex justify-center mt-6">
          <div className="text-4xl"></div>
        </div>

        <h2 className="text-center text-lg font-semibold text-black mt-2 mb-6">
          Birthday call with mom
        </h2>

        <div className="flex items-center justify-between bg-yellow-100 p-4 rounded-xl mb-4">
          <div className="flex items-center space-x-2">
            <span className="text-xl"></span>
            <span className="text-gray-800 font-medium">When it happen</span>
          </div>
          <div className="text-sm font-semibold">4:00 PM </div>
        </div>

      
        <div className="flex items-center justify-between bg-gray-100 p-4 rounded-xl mb-4">
          <div className="flex items-center space-x-2">
            <span className="text-lg"></span>
            <span className="text-gray-800">Add a note</span>
          </div>
          <div className="text-sm font-semibold text-yellow-400">Add </div>
        </div>

        <div className="flex items-center justify-between bg-gray-100 p-4 rounded-xl mb-6">
          <div className="flex items-center space-x-2">
            <span className="text-lg"></span>
            <span className="text-gray-800">Attendees</span>
          </div>
          <div className="text-sm font-semibold text-yellow-400">Add </div>
        </div>
        <button className="bg-yellow-400 text-white w-full py-3 rounded-xl font-semibold hover:bg-yellow-300 transition">
          Create event
        </button>
      </div>
    </div>
  );
};

export default BirthdayCallForm;



