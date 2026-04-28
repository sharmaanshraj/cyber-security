document.addEventListener('DOMContentLoaded', () => {
    const exportBtn = document.getElementById('export-pdf-btn');
    
    if (exportBtn) {
        exportBtn.addEventListener('click', () => {
            if (typeof html2pdf === 'undefined') {
                alert("PDF Generation library not loaded.");
                return;
            }

            const element = document.getElementById('report-container');
            const email = document.getElementById('emailInput').value.trim();
            
            const opt = {
                margin:       1,
                filename:     `Security_Report_${email}.pdf`,
                image:        { type: 'jpeg', quality: 0.98 },
                html2canvas:  { scale: 2, useCORS: true },
                jsPDF:        { unit: 'in', format: 'letter', orientation: 'portrait' }
            };

            // Temporarily style for PDF if needed
            exportBtn.textContent = "Generating...";
            
            html2pdf().set(opt).from(element).save().then(() => {
                exportBtn.textContent = "📥 Download PDF Report";
            });
        });
    }
});
