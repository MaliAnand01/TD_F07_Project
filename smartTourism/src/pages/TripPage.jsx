import ItineraryPlanner from '../components/ItineraryPlanner';
import WishlistPanel from '../components/WishlistPanel';
import { Map } from 'lucide-react';

export default function TripPage() {
  return (
    <div className="page-container">
      <div className="animate-slide-up mb-8">
        <h1 className="text-[1.75rem] font-bold flex items-center gap-3 mb-2">
          <Map size={28} className="text-indigo-400" /> My Trip
        </h1>
        <p className="text-[0.9375rem] text-slate-400 max-w-[500px]">
          Plan your days, save your favorite destinations, and keep everything organized.
        </p>
      </div>

      <div className="grid grid-cols-[1.2fr_0.8fr] gap-6 max-md:grid-cols-1">
        <div><ItineraryPlanner /></div>
        <div><WishlistPanel /></div>
      </div>
    </div>
  );
}
