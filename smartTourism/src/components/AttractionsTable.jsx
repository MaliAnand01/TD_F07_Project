import { MapPin } from 'lucide-react';

export default function AttractionsTable({ attractions }) {
  if (!attractions?.length) {
    return (
      <div className="glass fade-in p-10 text-center">
        <MapPin size={28} className="text-slate-500 mx-auto" />
        <p className="text-slate-400 mt-2">No attractions to show.</p>
      </div>
    );
  }

  return (
    <div className="glass fade-in p-5 overflow-hidden">
      <h3 className="text-[0.95rem] font-semibold mb-3">Nearby Attractions</h3>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr>
              {['Name', 'Category', 'Coordinates'].map(h => (
                <th key={h} className="text-left text-[0.7rem] font-semibold text-slate-500 uppercase px-3 py-2.5 border-b border-white/[0.06]">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {attractions.map((p, i) => (
              <tr key={i} className={i % 2 ? 'bg-white/[0.02]' : ''}>
                <td className="px-3 py-2.5 text-[0.82rem] font-medium">{p.name || 'Unnamed'}</td>
                <td className="px-3 py-2.5"><span className="badge">{p.kinds?.split(',')[0] || 'Place'}</span></td>
                <td className="px-3 py-2.5 text-[0.78rem] text-slate-500 font-mono">{p.lat?.toFixed(4)}, {p.lon?.toFixed(4)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
