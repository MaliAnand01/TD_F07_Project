import { useParams, useLocation, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { ArrowLeft, Heart, Globe, MapPin, Users, Languages, Banknote, CloudSun } from 'lucide-react';
import WeatherCard from '../components/WeatherCard';
import AttractionsTable from '../components/AttractionsTable';
import { useTrip } from '../context/TripContext';
import { getCountryByCode, getWeatherForCode, getAttractionsForCode } from '../utils/api';

export default function DestinationPage() {
  const { code } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useTrip();

  const [country, setCountry] = useState(location.state?.country || null);
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [attractions, setAttractions] = useState([]);

  useEffect(() => {
    const resolved = country || getCountryByCode(code);
    if (!resolved) return;
    if (!country) setCountry(resolved);

    const wd = getWeatherForCode(resolved.cca3);
    setWeather(wd.current);
    setForecast(wd.forecast);
    setAttractions(getAttractionsForCode(resolved.cca3));
  }, [code, country]);

  if (!country) {
    return (
      <div className="page-container text-center py-16">
        <p className="text-slate-400">Country not found.</p>
        <button className="btn mt-4" onClick={() => navigate('/')}>Go Back</button>
      </div>
    );
  }

  const name = country.name?.common || 'Unknown';
  const official = country.name?.official || name;
  const capital = country.capital?.[0] || '—';
  const region = country.region || '—';
  const subregion = country.subregion || '';
  const population = country.population?.toLocaleString() || '—';
  const flag = country.flags?.svg || country.flags?.png || '';
  const cca3 = country.cca3;
  const liked = isInWishlist(cca3);
  const langs = country.languages ? Object.values(country.languages).join(', ') : '—';
  const currencies = country.currencies
    ? Object.values(country.currencies).map(c => `${c.name} (${c.symbol || ''})`).join(', ')
    : '—';

  return (
    <div className="page-container">
      <button className="btn-ghost mb-6" onClick={() => navigate(-1)}>
        <ArrowLeft size={18} /> Back
      </button>

      <div className="glass p-6 mb-8">
        <div className="flex items-start gap-6 flex-wrap">
          {flag && <img src={flag} alt={name} className="w-[120px] h-[80px] rounded-lg object-cover border border-white/[0.08]" />}
          <div className="flex-1 min-w-[200px]">
            <h1 className="text-[1.75rem] font-bold mb-1">{name}</h1>
            <p className="text-sm text-slate-400 mb-2">{official}</p>
            <div className="flex gap-2 flex-wrap">
              <span className="badge"><Globe size={12} /> {region}</span>
              {subregion && <span className="badge">{subregion}</span>}
            </div>
          </div>
          <button
            onClick={() => liked ? removeFromWishlist(cca3) : addToWishlist(country)}
            className={liked ? 'btn self-start' : 'btn-ghost self-start'}
          >
            <Heart size={18} fill={liked ? 'white' : 'none'} />
            {liked ? 'Saved' : 'Save'}
          </button>
        </div>

        <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-4 mt-6 pt-5 border-t border-white/[0.06]">
          <div className="flex items-center gap-3">
            <MapPin size={16} className="text-indigo-400" />
            <div>
              <p className="text-xs text-slate-500 font-medium">Capital</p>
              <p className="text-sm text-slate-100 font-medium">{capital}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Users size={16} className="text-cyan-400" />
            <div>
              <p className="text-xs text-slate-500 font-medium">Population</p>
              <p className="text-sm text-slate-100 font-medium">{population}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Languages size={16} className="text-emerald-400" />
            <div>
              <p className="text-xs text-slate-500 font-medium">Languages</p>
              <p className="text-sm text-slate-100 font-medium">{langs}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Banknote size={16} className="text-amber-400" />
            <div>
              <p className="text-xs text-slate-500 font-medium">Currency</p>
              <p className="text-sm text-slate-100 font-medium">{currencies}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6 max-md:grid-cols-1">
        <div>
          <h2 className="text-base font-semibold text-slate-100 flex items-center gap-2 mb-4">
            <CloudSun size={18} /> Weather
          </h2>
          {weather ? (
            <WeatherCard weather={weather} forecast={forecast} />
          ) : (
            <div className="glass p-8 text-center text-slate-500">
              <p>Weather not available.</p>
            </div>
          )}
        </div>

        <div>
          <h2 className="text-base font-semibold text-slate-100 flex items-center gap-2 mb-4">
            <MapPin size={18} /> Attractions
          </h2>
          <AttractionsTable attractions={attractions} />
        </div>
      </div>
    </div>
  );
}
