import { useState } from 'react';
import { Search, Globe, TrendingUp, Sparkles, Star, Quote, ArrowRight, ChevronDown, ChevronUp } from 'lucide-react';
import SearchBar from '../components/SearchBar';
import CountryCard from '../components/CountryCard';
import { searchCountries, getAllCountries } from '../utils/api';
import { useNavigate } from 'react-router-dom';

export default function DiscoverPage() {
  const [countries, setCountries] = useState(() => getAllCountries().slice(0, 8));
  const [searched, setSearched] = useState(false);
  const [activeFaq, setActiveFaq] = useState(null);
  const navigate = useNavigate();

  const showFeatured = () => {
    setCountries(getAllCountries().slice(0, 8));
    setSearched(false);
  };

  const handleSearch = (query) => {
    if (!query) { showFeatured(); return; }
    setCountries(searchCountries(query));
    setSearched(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0f172a] text-slate-100 overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative pt-20 pb-24 px-6 md:px-12 max-w-7xl mx-auto w-full text-center flex flex-col items-center justify-center overflow-hidden">
        {/* Glow Effects */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-indigo-500/10 rounded-full blur-3xl pointer-events-none -z-10" />
        <div className="absolute top-20 left-1/3 w-[300px] h-[300px] bg-cyan-500/5 rounded-full blur-3xl pointer-events-none -z-10" />

        {/* Hero Badge */}
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 text-xs font-semibold mb-6 animate-fade-in">
          <Sparkles size={14} className="text-indigo-400" />
          Plan your dream adventure
        </div>

        {/* Hero Title */}
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-none mb-6 animate-slide-up max-w-4xl">
          Discover the <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">World</span> with Ease
        </h1>

        {/* Hero Subtitle */}
        <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
          Search global destinations, view real-time weather forecasts, explore historical landmarks, and manage your travel itinerary and expenses in one single-page hub.
        </p>

        {/* Search Bar container */}
        <div className="w-full flex justify-center mb-6 z-10">
          <SearchBar onSearch={handleSearch} placeholder="Search country, region, capital..." />
        </div>
      </section>

      {/* Popular Countries Grid */}
      <section className="px-6 md:px-12 max-w-7xl mx-auto w-full pb-20">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-xl md:text-2xl font-bold flex items-center gap-2">
            {searched ? (
              <>
                <Search size={22} className="text-indigo-400" />
                Search Results ({countries.length})
              </>
            ) : (
              <>
                <TrendingUp size={22} className="text-indigo-400" />
                Popular Destinations
              </>
            )}
          </h2>
          {searched && (
            <button
              onClick={showFeatured}
              className="inline-flex items-center gap-1.5 bg-white/5 border border-white/10 hover:bg-white/10 rounded-xl px-4 py-2 text-sm font-medium text-slate-300 transition-all cursor-pointer"
            >
              <Globe size={14} /> Show Popular
            </button>
          )}
        </div>

        {countries.length === 0 ? (
          <div className="glass p-12 text-center border border-red-500/10 rounded-2xl">
            <p className="text-red-400 font-medium text-lg">No destinations match your search query.</p>
            <p className="text-slate-500 text-sm mt-1">Try looking up common terms like "Japan", "Europe", or capital cities.</p>
            <button
              onClick={showFeatured}
              className="mt-5 inline-flex items-center gap-1.5 bg-indigo-500/20 hover:bg-indigo-500/30 border border-indigo-500/30 rounded-xl px-4 py-2 text-sm font-medium text-indigo-300 transition-all cursor-pointer"
            >
              Show Popular
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {countries.map(c => (
              <CountryCard key={c.cca3} country={c} />
            ))}
          </div>
        )}
      </section>

      {/* Testimonial Section */}
      <section className="bg-slate-900/40 border-y border-white/[0.04] py-20 px-6 md:px-12">
        <div className="max-w-7xl mx-auto w-full">
          <div className="text-center mb-16">
            <span className="text-xs font-semibold uppercase tracking-wider text-indigo-400">Testimonials</span>
            <h2 className="text-3xl md:text-4xl font-bold mt-2 text-slate-100">Trusted by Globetrotters</h2>
            <p className="text-slate-400 text-sm md:text-base mt-3 max-w-md mx-auto">
              Read how fellow adventurers organized their travels with Smart Tourism.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Testimonial 1 */}
            <div className="glass p-8 rounded-2xl border border-white/10 flex flex-col justify-between bg-white/[0.02]">
              <div>
                <div className="flex gap-1 mb-4 text-amber-400">
                  <Star size={16} fill="currentColor" />
                  <Star size={16} fill="currentColor" />
                  <Star size={16} fill="currentColor" />
                  <Star size={16} fill="currentColor" />
                  <Star size={16} fill="currentColor" />
                </div>
                <p className="text-slate-300 text-[0.9375rem] leading-relaxed italic mb-6">
                  "Having country info, coordinate attractions, and weather reports side-by-side saved me hours of switching browser tabs. The budget tracker is a life saver."
                </p>
              </div>
              <div className="flex items-center gap-3 border-t border-white/5 pt-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center font-bold text-sm text-white">
                  SK
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-slate-200">Sarah Jenkins</h4>
                  <p className="text-xs text-slate-500">Backpacker & Solo Traveler</p>
                </div>
              </div>
            </div>

            {/* Testimonial 2 */}
            <div className="glass p-8 rounded-2xl border border-white/10 flex flex-col justify-between bg-white/[0.02]">
              <div>
                <div className="flex gap-1 mb-4 text-amber-400">
                  <Star size={16} fill="currentColor" />
                  <Star size={16} fill="currentColor" />
                  <Star size={16} fill="currentColor" />
                  <Star size={16} fill="currentColor" />
                  <Star size={16} fill="currentColor" />
                </div>
                <p className="text-slate-300 text-[0.9375rem] leading-relaxed italic mb-6">
                  "I absolute love the offline persistence. I customized my 7-day Japan itinerary on my flight, and when I arrived, everything was right there in my local browser."
                </p>
              </div>
              <div className="flex items-center gap-3 border-t border-white/5 pt-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-500 to-indigo-600 flex items-center justify-center font-bold text-sm text-white">
                  MR
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-slate-200">Marcus Reed</h4>
                  <p className="text-xs text-slate-500">Digital Nomad</p>
                </div>
              </div>
            </div>

            {/* Testimonial 3 */}
            <div className="glass p-8 rounded-2xl border border-white/10 flex flex-col justify-between bg-white/[0.02]">
              <div>
                <div className="flex gap-1 mb-4 text-amber-400">
                  <Star size={16} fill="currentColor" />
                  <Star size={16} fill="currentColor" />
                  <Star size={16} fill="currentColor" />
                  <Star size={16} fill="currentColor" />
                  <Star size={16} fill="currentColor" />
                </div>
                <p className="text-slate-300 text-[0.9375rem] leading-relaxed italic mb-6">
                  "The UI design feels incredibly premium. It's fluid, gorgeous, and the budgeting progress bar gives me absolute peace of mind regarding trip finances."
                </p>
              </div>
              <div className="flex items-center gap-3 border-t border-white/5 pt-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center font-bold text-sm text-white">
                  EL
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-slate-200">Elena Rostova</h4>
                  <p className="text-xs text-slate-500">Family Trip Coordinator</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-6 md:px-12 max-w-4xl mx-auto w-full">
        <div className="text-center mb-12">
          <span className="text-xs font-semibold uppercase tracking-wider text-indigo-400">FAQ</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-2 text-slate-100">Frequently Asked Questions</h2>
          <p className="text-slate-400 text-sm md:text-base mt-3">
            Find answers to common questions about using the Smart Tourism dashboard.
          </p>
        </div>

        <div className="flex flex-col gap-4">
          {faqs.map((faq, index) => {
            const isOpen = activeFaq === index;
            return (
              <div key={index} className="glass rounded-2xl border border-white/10 overflow-hidden bg-white/[0.02] transition-all duration-300">
                <button
                  onClick={() => setActiveFaq(isOpen ? null : index)}
                  className="w-full flex justify-between items-center p-6 text-left font-semibold text-slate-200 hover:text-slate-100 hover:bg-white/[0.02] transition-colors border-none bg-transparent cursor-pointer"
                >
                  <span>{faq.question}</span>
                  {isOpen ? <ChevronUp size={18} className="text-indigo-400 shrink-0 ml-4" /> : <ChevronDown size={18} className="text-slate-400 shrink-0 ml-4" />}
                </button>
                <div className={`transition-all duration-500 ease-in-out overflow-hidden ${isOpen ? 'max-h-[200px] border-t border-white/5' : 'max-h-0'}`}>
                  <p className="p-6 text-slate-400 text-[0.9rem] leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto w-full">
        <div className="relative overflow-hidden p-8 md:p-16 rounded-3xl bg-gradient-to-r from-indigo-900/40 via-indigo-950/40 to-slate-900 border border-indigo-500/20 flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Subtle light leak inside CTA */}
          <div className="absolute right-0 top-0 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none -z-10" />

          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-3 text-slate-100">
              Ready to map out your next adventure?
            </h2>
            <p className="text-slate-400 md:text-lg">
              Set your target budget limit, add destinations to your wishlist, and start scheduling activities day by day.
            </p>
          </div>
          <button
            onClick={() => navigate('/trip')}
            className="shrink-0 inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 border-none rounded-xl px-6 py-3.5 text-sm font-semibold text-white transition-all hover:scale-105 cursor-pointer shadow-lg shadow-indigo-600/20"
          >
            Create My Itinerary
            <ArrowRight size={16} />
          </button>
        </div>
      </section>

      {/* Footer Section */}
      <footer className="mt-auto border-t border-white/[0.06] bg-slate-950/60 pt-16 pb-8 px-6 md:px-12">
        <div className="max-w-7xl mx-auto w-full flex flex-col gap-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2">
                <span className="text-2xl">✈</span>
                <span className="bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent text-lg font-bold">WanderSync</span>
              </div>
              <p className="text-slate-500 text-xs leading-relaxed max-w-xs">
                Your integrated travel dashboard. Find popular hotspots, packing weather predictions, coordinates explorer, and real-time expense calculations.
              </p>
            </div>
            
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-4">Explore</h4>
              <ul className="flex flex-col gap-2.5 text-xs text-slate-500 list-none p-0 m-0">
                <li><button onClick={() => navigate('/')} className="hover:text-slate-200 transition-colors bg-transparent border-none p-0 cursor-pointer">Find Destinations</button></li>
                <li><button onClick={() => navigate('/trip')} className="hover:text-slate-200 transition-colors bg-transparent border-none p-0 cursor-pointer">Wishlists</button></li>
                <li><button onClick={() => navigate('/trip')} className="hover:text-slate-200 transition-colors bg-transparent border-none p-0 cursor-pointer">Trip Planners</button></li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-4">Planning tools</h4>
              <ul className="flex flex-col gap-2.5 text-xs text-slate-500 list-none p-0 m-0">
                <li><button onClick={() => navigate('/budget')} className="hover:text-slate-200 transition-colors bg-transparent border-none p-0 cursor-pointer">Budget Logger</button></li>
                <li><button onClick={() => navigate('/profile')} className="hover:text-slate-200 transition-colors bg-transparent border-none p-0 cursor-pointer">Traveler Stats</button></li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-4">Supported APIs</h4>
              <ul className="flex flex-col gap-2.5 text-xs text-slate-500 list-none p-0 m-0">
                <li><a href="https://restcountries.com/" target="_blank" rel="noopener noreferrer" className="no-underline hover:text-slate-200 transition-colors">REST Countries API</a></li>
                <li><a href="https://openweathermap.org/api" target="_blank" rel="noopener noreferrer" className="no-underline hover:text-slate-200 transition-colors">OpenWeatherMap API</a></li>
                <li><a href="https://opentripmap.io/product" target="_blank" rel="noopener noreferrer" className="no-underline hover:text-slate-200 transition-colors">OpenTripMap API</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/[0.04] pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
            <p>© {new Date().getFullYear()} WanderSync. Built for seamless travel planning.</p>
            <p>Data stored locally in the browser.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

const faqs = [
  {
    question: "How does WanderSync store my travel plans and budget details?",
    answer: "All of your travel details, favorites, budget limits, and day-by-day itineraries are securely stored locally inside your browser's local storage. No data is sent to external servers, ensuring complete privacy."
  },
  {
    question: "Do I need to create an account to use the application?",
    answer: "No registration or signup is required. You can start searching destinations, organizing budgets, and building itineraries immediately upon opening the app."
  },
  {
    question: "Can I use this application offline?",
    answer: "Yes! Once loaded, your wishlist, schedules, and calculations are kept fully preserved inside browser storage, meaning you can check them on planes or locations with no cell coverage."
  },
  {
    question: "How do I connect live APIs for real-time weather and tourist attractions?",
    answer: "Developers can connect live integrations by setting up API credentials in a .env configuration file in the project folder, pointing to OpenWeatherMap and OpenTripMap."
  },
  {
    question: "How can I clear all my saved data and start fresh?",
    answer: "Simply visit your Profile Page and click on the 'Clear All Data' action button in the Danger Zone to clear your browser local storage cache."
  }
];
