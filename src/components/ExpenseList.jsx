import React from 'react';
import { Trash2, AlertCircle } from 'lucide-react';

const ExpenseList = ({ expenses, onDeleteExpense }) => {
    if (expenses.length === 0) {
        return (
            <div className="card animate-fade-in text-center" style={{ animationDelay: '0.2s', padding: '3rem 1rem' }}>
                <div style={{ color: 'hsl(var(--text-muted))', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
                    <AlertCircle size={48} style={{ opacity: 0.5 }} />
                    <p>ยังไม่มีรายการรายจ่าย (No expenses recorded)</p>
                </div>
            </div>
        );
    }

    return (
        <div className="card animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <h3 className="label" style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>รายการรายจ่าย (Expense List)</h3>

            <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '500px' }}>
                    <thead>
                        <tr style={{ borderBottom: '2px solid hsl(var(--border))', textAlign: 'left' }}>
                            <th style={{ padding: '0.75rem', color: 'hsl(var(--text-muted))', fontSize: '0.9rem' }}>รายการ (Item)</th>
                            <th style={{ padding: '0.75rem', color: 'hsl(var(--text-muted))', fontSize: '0.9rem' }}>หมวดหมู่ (Category)</th>
                            <th style={{ padding: '0.75rem', color: 'hsl(var(--text-muted))', fontSize: '0.9rem', textAlign: 'right' }}>จำนวน (Amount)</th>
                            <th style={{ padding: '0.75rem', width: '50px' }}></th>
                        </tr>
                    </thead>
                    <tbody>
                        {expenses.map((expense) => (
                            <tr key={expense.id} style={{ borderBottom: '1px solid hsl(var(--border))' }}>
                                <td style={{ padding: '0.75rem', fontWeight: 500 }}>{expense.name}</td>
                                <td style={{ padding: '0.75rem' }}>
                                    <span style={{
                                        padding: '0.25rem 0.75rem',
                                        borderRadius: '20px',
                                        fontSize: '0.8rem',
                                        background: 'hsl(var(--background))',
                                        border: '1px solid hsl(var(--border))',
                                        color: 'hsl(var(--text-muted))'
                                    }}>
                                        {expense.category}
                                    </span>
                                </td>
                                <td style={{ padding: '0.75rem', textAlign: 'right', fontFamily: 'monospace', fontSize: '1rem' }}>
                                    {expense.amount.toLocaleString()}
                                </td>
                                <td style={{ padding: '0.75rem', textAlign: 'right' }}>
                                    <button
                                        onClick={() => onDeleteExpense(expense.id)}
                                        className="btn btn-ghost"
                                        style={{ padding: '0.5rem', color: 'hsl(var(--accent))' }}
                                        title="ลบรายการ"
                                    >
                                        <Trash2 size={18} />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ExpenseList;
