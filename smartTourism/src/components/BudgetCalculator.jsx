import { useState } from 'react';
import { DollarSign, Plus, Trash2, AlertTriangle } from 'lucide-react';
import { useTrip } from '../context/TripContext';

const CATEGORIES = ['Flights', 'Hotel', 'Food', 'Transport', 'Activities', 'Other'];

export default function BudgetCalculator() {
  const { budget, budgetTotal, setBudgetLimit, addBudgetItem, removeBudgetItem } = useTrip();
  const [form, setForm] = useState({ category: 'Flights', label: '', amount: '' });

  const handleAdd = (e) => {
    e.preventDefault();
    if (!form.label.trim() || !form.amount) return;
    addBudgetItem({ category: form.category, label: form.label.trim(), amount: Number(form.amount) });
    setForm(f => ({ ...f, label: '', amount: '' }));
  };

  return (
    <div className="glass fade-in p-5">
      <h3 className="text-base font-semibold flex items-center gap-1.5 mb-4">
        <DollarSign size={18} /> Travel Budget
      </h3>

      <div className="flex items-center gap-3 mb-4">
        <span className="text-[0.8rem] text-slate-400 whitespace-nowrap">Budget Limit ($)</span>
        <input
          type="number"
          className="input max-w-[160px]"
          value={budget.limit || ''}
          onChange={e => setBudgetLimit(e.target.value)}
          placeholder="Limit"
        />
      </div>

      {budget.limit > 0 && (
        <div className="mb-4">
          <div className="w-full h-[7px] rounded bg-white/[0.06] overflow-hidden">
            <div
              className="h-full rounded transition-all duration-[400ms]"
              style={{
                width: `${Math.min((budgetTotal / budget.limit) * 100, 100)}%`,
                background: budgetTotal > budget.limit ? '#f87171' : 'linear-gradient(90deg, #6366f1, #818cf8)',
              }}
            />
          </div>
          <div className="flex gap-1.5 mt-[0.4rem] text-[0.82rem] font-semibold">
            <span className={budgetTotal > budget.limit ? 'text-red-400' : 'text-slate-100'}>
              ${budgetTotal.toLocaleString()}
            </span>
            <span className="text-slate-500">/ ${budget.limit.toLocaleString()}</span>
          </div>
          {budgetTotal > budget.limit && (
            <p className="flex items-center gap-1 mt-[0.3rem] text-amber-400 text-[0.78rem]">
              <AlertTriangle size={14} /> Over budget!
            </p>
          )}
        </div>
      )}

      <form onSubmit={handleAdd} className="flex gap-1.5 flex-wrap mb-3">
        <select value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))} className="input w-[120px]">
          {CATEGORIES.map(c => <option key={c} value={c} style={{ background: '#1a1a3e' }}>{c}</option>)}
        </select>
        <input type="text" className="input flex-1" placeholder="What for?" value={form.label} onChange={e => setForm(f => ({ ...f, label: e.target.value }))} />
        <input type="number" className="input w-[90px]" placeholder="$" value={form.amount} onChange={e => setForm(f => ({ ...f, amount: e.target.value }))} />
        <button type="submit" className="btn p-2"><Plus size={16} /></button>
      </form>

      {budget.items.length > 0 && (
        <div className="flex flex-col gap-[0.35rem] max-h-[280px] overflow-y-auto">
          {budget.items.map(item => (
            <div key={item.id} className="flex justify-between items-center px-3 py-[0.6rem] bg-white/[0.03] rounded-[0.6rem]">
              <div className="flex items-center gap-2.5">
                <span className="badge">{item.category}</span>
                <span className="text-[0.82rem] text-slate-300">{item.label}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="text-[0.82rem] font-semibold">${Number(item.amount).toLocaleString()}</span>
                <button onClick={() => removeBudgetItem(item.id)} className="bg-transparent border-none text-slate-500 cursor-pointer flex">
                  <Trash2 size={13} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
