import { NavLink } from 'react-router-dom';
import { Compass, Map, Briefcase, User } from 'lucide-react';

const links = [
  { to: '/', label: 'Discover', icon: Compass },
  { to: '/trip', label: 'My Trip', icon: Map },
  { to: '/budget', label: 'Budget', icon: Briefcase },
  { to: '/profile', label: 'Profile', icon: User },
];

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 flex items-center justify-between px-8 py-3 bg-white/5 backdrop-blur-md border-b border-white/[0.08]">
      <NavLink to="/" className="no-underline flex items-center gap-2">
        <span className="text-2xl">✈</span>
        <span className="gradient-text text-[1.15rem] font-bold">WanderSync</span>
      </NavLink>

      <div className="flex gap-1">
        {links.map(({ to, label, icon: Icon }) => (
          <NavLink key={to} to={to}
            className={({ isActive }) =>
              `flex items-center gap-1.5 px-3.5 py-[0.45rem] rounded-xl no-underline text-[0.85rem] font-medium transition-all ${
                isActive ? 'text-slate-100 bg-indigo-500/15' : 'text-slate-400 hover:text-slate-100 hover:bg-white/5'
              }`
            }
          >
            <Icon size={16} />
            {label}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
