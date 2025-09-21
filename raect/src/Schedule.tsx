import { useNavigate } from 'react-router-dom';
import "./index.css";

const scheduleItems = [
  {
    title: 'Wake up Buddy',
    time: '7:00 AM',
    active: true,
    navigateTo: '/wake-up', 
  },
  {
    title: 'Morning Yoga',
    time: '8:00 AM',
  },
  {
    title: 'Daily workout',
    time: '9:00 AM',
    details: ['Squat 10x3', 'Push up 10x3', 'Push up 10x3'],
  },
  {
    title: 'Shift project kick off pt.1',
    time: '10:00 AM - 11:30 AM',
    details: [
      'Zoom call, kick off with Elena and Jordan from Shift.',
      '+3 attendees ',
    ],
  },
  {
    title: 'Skype Sushi',
    time: '12:30 AM',
    details: ['Lunch with Ally, fight this quarantine with humor!'],
  },
];

const Schedule = () => {
  const navigate = useNavigate(); 

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4 py-8">
      <div className="bg-white max-w-sm w-full rounded-3xl shadow-xl px-6 py-6 relative overflow-hidden">

        <div>
          <h2 className="text-xl font-bold text-black">Today’s schedule</h2>
          <p className="text-yellow-500 font-semibold text-md mt-1">Monday 12</p>
        </div>
        <div className="mt-6 space-y-4">
          {scheduleItems.map((item, index) => (
            <div
              key={index}
              onClick={() => item.navigateTo && navigate(item.navigateTo)} 
              className={`flex items-start justify-between p-4 rounded-xl cursor-pointer transition ${
                item.active ? 'bg-yellow-100' : 'bg-gray-100'
              } hover:bg-yellow-200`}
            >
              
              <div className="flex items-start space-x-3">
                <div className="flex flex-col">
                  <h3 className="font-semibold text-sm text-black">
                    {item.title}
                  </h3>

                  {item.details && (
                    <ul className="text-xs text-gray-500 mt-1 space-y-1">
                      {item.details.map((d, i) => (
                        <li key={i}>• {d}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>

              <div className="text-sm font-semibold text-gray-500 whitespace-nowrap">
                {item.time}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Schedule;


