import BudgetCalculator from '../components/BudgetCalculator';
import { Briefcase } from 'lucide-react';

export default function BudgetPage() {
  return (
    <div className="page-container">
      <div className="animate-slide-up mb-8">
        <h1 className="text-[1.75rem] font-bold flex items-center gap-3 mb-2">
          <Briefcase size={28} className="text-indigo-400" /> Budget Planner
        </h1>
        <p className="text-[0.9375rem] text-slate-400 max-w-[500px]">
          Track your travel expenses. Set a limit, add your costs, and stay on top of your spending.
        </p>
      </div>
      <div className="max-w-[720px]">
        <BudgetCalculator />
      </div>
    </div>
  );
}
