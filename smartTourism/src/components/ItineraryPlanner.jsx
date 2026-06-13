import { Calendar, Plus, Trash2, X } from 'lucide-react';
import { useState } from 'react';
import { useTrip } from '../context/TripContext';

export default function ItineraryPlanner() {
  const { itinerary, addDay, removeDay, clearItinerary } = useTrip();
  const [activity, setActivity] = useState('');
  const [dayNum, setDayNum] = useState(1);

  const handleAdd = (e) => {
    e.preventDefault();
    if (!activity.trim()) return;
    addDay({ day: dayNum, activity: activity.trim() });
    setActivity('');
    setDayNum(prev => prev + 1);
  };

  const sortedItinerary = [...itinerary].sort((a, b) => (a.day || 1) - (b.day || 1));

  return (
    <div className="glass fade-in p-5">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-base font-semibold flex items-center gap-1.5">
          <Calendar size={18} /> Trip Itinerary
        </h3>
        {itinerary.length > 0 && (
          <button onClick={clearItinerary} className="btn-ghost !px-[0.6rem] !py-[0.3rem] text-[0.72rem]">
            <X size={12} /> Clear
          </button>
        )}
      </div>

      <form onSubmit={handleAdd} className="flex gap-1.5 flex-wrap mb-5 items-end">
        <div>
          <p className="text-[0.7rem] text-slate-500 mb-[0.2rem]">Day</p>
          <input type="number" min="1" className="input w-[60px] text-center" value={dayNum}
            onChange={(e) => setDayNum(Number(e.target.value))} />
        </div>
        <input type="text" className="input flex-1" placeholder="Visit Senso-ji Temple"
          value={activity} onChange={(e) => setActivity(e.target.value)} />
        <button type="submit" className="btn"><Plus size={16} /> Add</button>
      </form>

      {sortedItinerary.length > 0 ? (
        <div className="flex flex-col gap-2">
          {sortedItinerary.map(item => (
            <div key={item.id} className="flex justify-between items-center px-[0.6rem] py-2 bg-white/[0.03] rounded-lg">
              <div className="flex items-center gap-2.5">
                <span className="px-2 py-0.5 rounded text-[0.7rem] font-semibold bg-indigo-500/15 text-indigo-300">
                  Day {item.day}
                </span>
                <span className="text-[0.82rem] text-slate-300">{item.activity}</span>
              </div>
              <button onClick={() => removeDay(item.id)}
                className="bg-transparent border-none text-slate-500 hover:text-red-400 cursor-pointer flex transition-colors">
                <Trash2 size={13} />
              </button>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-[0.82rem] text-slate-500 text-center py-6">No plans yet.</p>
      )}
    </div>
  );
}
