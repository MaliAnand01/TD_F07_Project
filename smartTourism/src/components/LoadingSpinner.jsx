import { Loader } from 'lucide-react';

export default function LoadingSpinner({ text = 'Loading...' }) {
  return (
    <div className="flex flex-col items-center p-10 gap-2">
      <Loader size={24} className="text-indigo-400 animate-spin" />
      <p className="text-[0.82rem] text-slate-400">{text}</p>
    </div>
  );
}
