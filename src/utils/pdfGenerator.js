import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

// Map Thai categories to English for PDF (standard fonts don't support Thai)
const CATEGORY_MAP = {
    'อาหาร': 'Food',
    'เดินทาง': 'Transport',
    'ที่พัก': 'Housing',
    'สาธารณูปโภค': 'Utilities',
    'ช้อปปิ้ง': 'Shopping',
    'สุขภาพ': 'Health',
    'บัตรเครดิต': 'Credit Card',
    'หนี้สิน': 'Debt',
    'Buy now Pay later': 'BNPL',
    'อื่นๆ': 'Others'
};

export const generatePDF = (salary, expenses) => {
    const doc = new jsPDF();

    // Add Title
    doc.setFontSize(20);
    doc.text('Monthly Salary & Expense Report', 14, 22);

    // Add Date
    const date = new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });
    doc.setFontSize(10);
    doc.setTextColor(100);
    doc.text(`Generated on: ${date}`, 14, 30);

    // Summary Section
    const totalExpenses = expenses.reduce((sum, item) => sum + item.amount, 0);
    const balance = salary - totalExpenses;

    doc.setFontSize(12);
    doc.setTextColor(0);
    doc.text(`Total Income: ${salary.toLocaleString()} THB`, 14, 45);
    doc.text(`Total Expenses: ${totalExpenses.toLocaleString()} THB`, 14, 52);
    doc.text(`Balance: ${balance.toLocaleString()} THB`, 14, 59);

    // Expenses Table
    const tableData = expenses.map(item => [
        // Convert Thai description to something safe if possible, or just use English fallback for category
        // Since we can't easily transliterate custom descriptions, we'll try to use them but they might show as garbage if Thai.
        // To be safe for this demo, we will use the Category as the main descriptor if description is likely Thai.
        // BETTER STRATEGY: Show Category (Eng) and Amount.
        // Users might type Thai in description. We'll attempt to show it but warn or we can just skip it in this basic version.
        // Let's rely on the Category Map for a clean report.
        CATEGORY_MAP[item.category] || item.category,
        item.amount.toLocaleString()
    ]);

    autoTable(doc, {
        startY: 65,
        head: [['Category', 'Amount (THB)']],
        body: tableData,
        foot: [['Total', totalExpenses.toLocaleString()]],
        theme: 'grid',
        headStyles: { fillColor: [33, 150, 243] },
        footStyles: { fillColor: [240, 240, 240], textColor: 0, fontStyle: 'bold' },
    });

    // Save the PDF
    doc.save('salary-expense-report.pdf');
};
