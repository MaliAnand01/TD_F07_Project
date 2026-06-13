import { User, Heart, Calendar, DollarSign, Trash2 } from 'lucide-react';
import { useTrip } from '../context/TripContext';

const stats_config = [
  { icon: Heart, label: 'Saved Countries', color: 'text-red-400', key: 'wishlist' },
  { icon: Calendar, label: 'Planned Activities', color: 'text-indigo-400', key: 'itinerary' },
  { icon: DollarSign, label: 'Total Spent', color: 'text-emerald-400', key: 'spent' },
  { icon: DollarSign, label: 'Budget Limit', color: 'text-amber-400', key: 'limit' },
];

export default function ProfilePage() {
  const { wishlist, itinerary, budget, budgetTotal } = useTrip();

  const statValues = {
    wishlist: wishlist.length,
    itinerary: itinerary.length,
    spent: `$${budgetTotal.toLocaleString()}`,
    limit: budget.limit > 0 ? `$${budget.limit.toLocaleString()}` : 'Not set',
  };

  const handleClearAll = () => {
    if (window.confirm('This will clear all your saved data (wishlist, itinerary, budget). Are you sure?')) {
      localStorage.removeItem('st_wishlist');
      localStorage.removeItem('st_itinerary');
      localStorage.removeItem('st_budget');
      window.location.reload();
    }
  };

  return (
    <div className="page-container">
      <div className="animate-slide-up flex items-center gap-5 mb-8">
        <div className="w-[72px] h-[72px] rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white shrink-0">
          <User size={36} />
        </div>
        <div>
          <h1 className="text-[1.75rem] font-bold">Traveler</h1>
          <p className="text-[0.9375rem] text-slate-400">Your trip stats at a glance.</p>
        </div>
      </div>

      <div className="animate-fade-in grid grid-cols-[repeat(auto-fit,minmax(180px,1fr))] gap-4 mb-8">
        {stats_config.map((s, i) => (
          <div key={i} className="glass glass-hover p-6 flex flex-col items-center gap-2 text-center">
            <s.icon size={24} className={s.color} />
            <p className="text-2xl font-bold text-slate-100">{statValues[s.key]}</p>
            <p className="text-[0.8125rem] text-slate-500">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="glass animate-fade-in p-6 border-red-400/20">
        <h2 className="text-[1.1rem] font-semibold mb-3 text-red-400">Danger Zone</h2>
        <p className="text-sm text-slate-400 leading-relaxed mb-3">
          Clear all your saved data including wishlist, itinerary, and budget.
        </p>
        <button
          onClick={handleClearAll}
          className="inline-flex items-center gap-2 bg-red-400/15 text-red-400 border border-red-400/30 rounded-xl px-5 py-[0.625rem] text-sm font-medium cursor-pointer transition-all hover:bg-red-400/25">
          <Trash2 size={16} /> Clear All Data
        </button>
      </div>
    </div>
  );
}
