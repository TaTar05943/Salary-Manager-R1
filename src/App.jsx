import React, { useState } from 'react';
import { Download, RefreshCw, Calculator } from 'lucide-react';
import SummaryCard from './components/SummaryCard';
import ExpenseForm from './components/ExpenseForm';
import ExpenseList from './components/ExpenseList';
import { generatePDF } from './utils/pdfGenerator';
import './index.css'; // Ensure global styles are applied if not already

function App() {
  const [salary, setSalary] = useState(0);
  const [expenses, setExpenses] = useState([]);

  const handleSalaryChange = (e) => {
    const value = parseFloat(e.target.value);
    setSalary(isNaN(value) ? 0 : value);
  };

  const addExpense = (newExpense) => {
    setExpenses([...expenses, newExpense]);
  };

  const deleteExpense = (id) => {
    setExpenses(expenses.filter(exp => exp.id !== id));
  };

  const clearAll = () => {
    if (window.confirm('คุณต้องการล้างข้อมูลทั้งหมดใช่หรือไม่? (Are you sure you want to clear all data?)')) {
      setSalary(0);
      setExpenses([]);
    }
  };

  const handleExport = () => {
    generatePDF(salary, expenses);
  };

  const totalExpenses = expenses.reduce((acc, curr) => acc + curr.amount, 0);
  const hasData = salary > 0 || expenses.length > 0;

  return (
    <div className="container animate-fade-in">
      {/* Header */}
      <header className="mb-4 text-center">
        <div className="flex items-center justify-center gap-2 mb-2">
          <div style={{ background: 'hsl(var(--primary))', padding: '10px', borderRadius: '12px', color: 'white' }}>
            <Calculator size={32} />
          </div>
        </div>
        <h1 style={{ fontSize: '1.75rem', marginBottom: '0.5rem' }}>Salary & Expense Manager</h1>
        <p>วางแผนการเงินของคุณอย่างง่ายดาย (Plan your monthly budget)</p>
      </header>

      {/* Main Content */}
      <div className="flex gap-4" style={{ flexDirection: 'column' }}>

        {/* Salary Input Section */}
        <section className="card">
          <div className="form-group mb-0">
            <label className="label" style={{ fontSize: '1.1rem' }}>รายรับต่อเดือน (Monthly Salary)</label>
            <div className="flex gap-2">
              <input
                type="number"
                className="input"
                style={{ fontSize: '1.25rem', fontWeight: 'bold' }}
                placeholder="ระบุเงินเดือนของคุณ (Enter Salary)"
                value={salary || ''}
                onChange={handleSalaryChange}
                min="0"
              />
            </div>
          </div>
        </section>

        {/* Summary Dashboard */}
        <SummaryCard salary={salary} totalExpenses={totalExpenses} />

        {/* Action Buttons */}
        <div className="flex justify-between gap-4">
          <button
            onClick={clearAll}
            className="btn btn-secondary"
            disabled={!hasData}
            style={{ flex: 1 }}
          >
            <RefreshCw size={18} />
            ล้างข้อมูล (Clear)
          </button>

          <button
            onClick={handleExport}
            className="btn btn-primary"
            disabled={!hasData} // Requirement: Cannot export if no data
            style={{ flex: 1 }}
          >
            <Download size={18} />
            Export PDF
          </button>
        </div>

        {/* Forms and List */}
        <ExpenseForm onAddExpense={addExpense} />

        <ExpenseList expenses={expenses} onDeleteExpense={deleteExpense} />

      </div>

      <footer className="text-center mt-4" style={{ fontSize: '0.8rem', color: 'hsl(var(--text-muted))' }}>
        &copy; {new Date().getFullYear()} ExpenseManager. All rights reserved.
      </footer>
    </div>
  );
}

export default App;
