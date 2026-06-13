import { CloudSun, Droplets, Wind, Thermometer } from 'lucide-react';

export default function WeatherCard({ weather, forecast }) {
  return (
    <div className="glass fade-in p-5">
      <div className="flex justify-between items-center flex-wrap gap-4">
        <div className="flex items-center gap-3">
          <CloudSun size={40} className="text-amber-400" />
          <div>
            <p className="text-[1.75rem] font-bold leading-none">{weather?.temp ?? '--'}°C</p>
            <p className="text-[0.8rem] text-slate-400 capitalize">{weather?.condition || 'No data'}</p>
          </div>
        </div>
        <div className="flex flex-col gap-[0.35rem] text-[0.78rem] text-slate-300">
          <span className="flex items-center gap-1"><Droplets size={14} className="text-cyan-400" />{weather?.humidity ?? '--'}%</span>
          <span className="flex items-center gap-1"><Wind size={14} className="text-slate-400" />{weather?.wind ?? '--'} m/s</span>
          <span className="flex items-center gap-1"><Thermometer size={14} className="text-red-400" />Feels {weather?.feelsLike ?? '--'}°</span>
        </div>
      </div>

      {forecast?.length > 0 && (
        <>
          <div className="h-px bg-white/[0.06] my-4" />
          <p className="text-[0.7rem] font-semibold text-slate-500 uppercase tracking-[0.04em] mb-2.5">5-Day Forecast</p>
          <div className="flex gap-2 overflow-x-auto">
            {forecast.slice(0, 5).map((day, i) => (
              <div key={i} className="flex-[1_0_64px] min-w-[64px] flex flex-col items-center gap-1 px-[0.4rem] py-[0.6rem] bg-white/[0.03] rounded-[0.6rem]">
                <p className="text-[0.7rem] text-slate-400">{day.date}</p>
                <CloudSun size={18} className="text-indigo-400" />
                <p className="text-[0.8rem] font-semibold">{day.temp}°</p>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
