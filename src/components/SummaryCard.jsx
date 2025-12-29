import React from 'react';
import { Wallet, TrendingDown, TrendingUp } from 'lucide-react';

const SummaryCard = ({ salary, totalExpenses }) => {
  const balance = salary - totalExpenses;
  const isPositive = balance >= 0;

  return (
    <div className="card animate-fade-in">
      <h2 className="label" style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>สรุปภาพรวม (Summary)</h2>
      
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-2">
          <div style={{ padding: '8px', background: 'hsl(var(--primary)/0.1)', borderRadius: '50%', color: 'hsl(var(--primary))' }}>
            <Wallet size={24} />
          </div>
          <div>
            <div className="label" style={{ marginBottom: 0, fontSize: '0.9rem', color: 'hsl(var(--text-muted))' }}>รายรับรวม (Income)</div>
            <div className="font-bold text-primary" style={{ fontSize: '1.25rem' }}>
              {salary.toLocaleString()} THB
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-2">
           <div style={{ padding: '8px', background: 'hsl(var(--accent)/0.1)', borderRadius: '50%', color: 'hsl(var(--accent))' }}>
            <TrendingDown size={24} />
          </div>
          <div>
            <div className="label" style={{ marginBottom: 0, fontSize: '0.9rem', color: 'hsl(var(--text-muted))' }}>รายจ่ายรวม (Expense)</div>
            <div className="font-bold text-danger" style={{ fontSize: '1.25rem' }}>
              {totalExpenses.toLocaleString()} THB
            </div>
          </div>
        </div>
      </div>
      
      <hr style={{ border: 'none', borderTop: '1px solid hsl(var(--border))', margin: '1rem 0' }} />

      <div className="flex justify-between items-center">
        <div className="flex items-center gap-2">
           <div style={{ padding: '8px', background: isPositive ? 'hsl(var(--secondary)/0.1)' : 'hsl(var(--accent)/0.1)', borderRadius: '50%', color: isPositive ? 'hsl(var(--secondary))' : 'hsl(var(--accent))' }}>
            <TrendingUp size={24} />
          </div>
          <div>
            <div className="label" style={{ marginBottom: 0, fontSize: '0.9rem', color: 'hsl(var(--text-muted))' }}>คงเหลือ (Balance)</div>
            <div className={`font-bold ${isPositive ? 'text-success' : 'text-danger'}`} style={{ fontSize: '1.5rem' }}>
              {balance.toLocaleString()} THB
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SummaryCard;
