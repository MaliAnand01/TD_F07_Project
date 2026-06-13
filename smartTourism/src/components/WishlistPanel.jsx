import { Heart, Trash2, MapPin } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useTrip } from '../context/TripContext';

export default function WishlistPanel() {
  const { wishlist, removeFromWishlist } = useTrip();
  const navigate = useNavigate();

  return (
    <div className="glass fade-in p-5">
      <h3 className="text-base font-semibold flex items-center gap-1.5 mb-3">
        <Heart size={18} className="text-red-400" /> Saved Wishlist
      </h3>

      {wishlist.length === 0 ? (
        <p className="text-[0.82rem] text-slate-500 text-center py-6">No saved destinations.</p>
      ) : (
        <div className="flex flex-col gap-[0.35rem] max-h-[380px] overflow-y-auto">
          {wishlist.map(c => (
            <div key={c.cca3}
              onClick={() => navigate(`/destination/${c.cca3}`, { state: { country: c } })}
              className="flex justify-between items-center px-3 py-[0.6rem] bg-white/[0.03] rounded-[0.6rem] cursor-pointer transition-all hover:bg-white/5">
              <div className="flex items-center gap-2.5">
                {c.flags?.svg && <img src={c.flags.svg} alt="" className="w-8 h-5 rounded-[3px] object-cover" />}
                <div>
                  <p className="text-[0.82rem] font-semibold">{c.name?.common}</p>
                  <p className="text-[0.7rem] text-slate-500 flex items-center gap-1">
                    <MapPin size={10} /> {c.capital?.[0] || '—'} · {c.region}
                  </p>
                </div>
              </div>
              <button onClick={(e) => { e.stopPropagation(); removeFromWishlist(c.cca3); }}
                className="bg-transparent border-none text-slate-500 cursor-pointer flex">
                <Trash2 size={13} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
