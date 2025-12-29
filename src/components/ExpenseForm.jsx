import React, { useState } from 'react';
import { PlusCircle } from 'lucide-react';

const CATEGORIES = [
    { value: 'อาหาร', label: 'อาหาร (Food)' },
    { value: 'เดินทาง', label: 'เดินทาง (Transport)' },
    { value: 'ที่พัก', label: 'ที่พัก (Housing)' },
    { value: 'สาธารณูปโภค', label: 'สาธารณูปโภค (Utilities)' },
    { value: 'ช้อปปิ้ง', label: 'ช้อปปิ้ง (Shopping)' },
    { value: 'สุขภาพ', label: 'สุขภาพ (Health)' },
    { value: 'บัตรเครดิต', label: 'บัตรเครดิต (Credit Card)' },
    { value: 'หนี้สิน', label: 'หนี้สิน (Debt)' },
    { value: 'Buy now Pay later', label: 'Buy now Pay later (BNPL)' },
    { value: 'อื่นๆ', label: 'อื่นๆ (Others)' }
];

const ExpenseForm = ({ onAddExpense }) => {
    const [name, setName] = useState('');
    const [amount, setAmount] = useState('');
    const [category, setCategory] = useState(CATEGORIES[0].value);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!name || !amount) return;

        onAddExpense({
            id: Date.now(),
            name,
            amount: parseFloat(amount),
            category
        });

        setName('');
        setAmount('');
        setCategory(CATEGORIES[0].value);
    };

    return (
        <form onSubmit={handleSubmit} className="card animate-fade-in" style={{ animationDelay: '0.1s' }}>
            <h3 className="label" style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>เพิ่มรายจ่าย (Add Expense)</h3>

            <div className="form-group">
                <label className="label">รายการ (Description)</label>
                <input
                    type="text"
                    className="input"
                    placeholder="เช่น ค่าอาหารกลางวัน"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />
            </div>

            <div className="flex gap-4">
                <div className="form-group" style={{ flex: 1 }}>
                    <label className="label">จำนวนเงิน (Amount)</label>
                    <input
                        type="number"
                        className="input"
                        placeholder="0.00"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        min="0"
                        step="0.01"
                        required
                    />
                </div>

                <div className="form-group" style={{ flex: 1 }}>
                    <label className="label">หมวดหมู่ (Category)</label>
                    <select
                        className="select"
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                    >
                        {CATEGORIES.map(cat => (
                            <option key={cat.value} value={cat.value}>{cat.label}</option>
                        ))}
                    </select>
                </div>
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                <PlusCircle size={20} />
                เพิ่มรายการ (Add)
            </button>
        </form>
    );
};

export default ExpenseForm;
