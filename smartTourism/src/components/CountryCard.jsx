import { useNavigate } from 'react-router-dom';
import { Heart, MapPin, Globe, Users } from 'lucide-react';
import { useTrip } from '../context/TripContext';

export default function CountryCard({ country }) {
  const navigate = useNavigate();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useTrip();

  const name = country.name?.common || 'Unknown';
  const capital = country.capital?.[0] || '—';
  const region = country.region || '—';
  const population = country.population?.toLocaleString() || '—';
  const flag = country.flags?.svg || country.flags?.png || '';
  const cca3 = country.cca3;
  const liked = isInWishlist(cca3);

  return (
    <div className="glass fade-in cursor-pointer overflow-hidden flex flex-col transition-all"
      onClick={() => navigate(`/destination/${cca3}`, { state: { country } })}>

      <div className="relative h-[150px] overflow-hidden rounded-t-2xl">
        {flag && <img src={flag} alt={name} className="w-full h-full object-cover" />}
        <button
          onClick={(e) => { e.stopPropagation(); liked ? removeFromWishlist(cca3) : addToWishlist(country); }}
          className={`absolute top-2.5 right-2.5 bg-black/40 border-none rounded-full w-8 h-8 flex items-center justify-center cursor-pointer ${liked ? 'text-red-400' : 'text-white/60'}`}>
          <Heart size={16} fill={liked ? '#f87171' : 'none'} />
        </button>
      </div>

      <div className="p-[0.9rem] flex flex-col gap-[0.35rem]">
        <h3 className="text-base font-semibold">{name}</h3>
        <div className="flex gap-3 text-[0.78rem] text-slate-400">
          <span className="flex items-center gap-1"><MapPin size={12} />{capital}</span>
          <span className="flex items-center gap-1"><Globe size={12} />{region}</span>
        </div>
        <span className="flex items-center gap-1 text-[0.75rem] text-slate-500">
          <Users size={12} />{population}
        </span>
      </div>
    </div>
  );
}
