const mockDatabase = {
    'safe@example.com': [],
    'low@example.com': [
        { name: 'LinkedIn', date: 'May 2016', types: ['Emails', 'Passwords'] },
        { name: 'Canva', date: 'May 2019', types: ['Emails', 'Geographic locations', 'Names', 'Passwords'] }
    ],
    'high@example.com': [
        { name: 'Facebook', date: 'April 2021', types: ['Phone numbers', 'Names', 'Emails'] },
        { name: 'Adobe', date: 'October 2013', types: ['Emails', 'Password hints', 'Passwords', 'Usernames'] },
        { name: 'MySpace', date: 'June 2013', types: ['Emails', 'Passwords', 'Usernames'] },
        { name: 'Dubsmash', date: 'December 2018', types: ['Emails', 'Names', 'Passwords'] }
    ]
};

document.addEventListener('DOMContentLoaded', () => {
    const emailInput = document.getElementById('emailInput');
    const checkBtn = document.getElementById('checkBtn');
    
    checkBtn.addEventListener('click', () => {
        const email = emailInput.value.trim().toLowerCase();
        if (!email) {
            alert("Please enter a valid email address.");
            return;
        }

        // Reset UI
        document.getElementById('resultsArea').classList.remove('hidden');
        document.getElementById('loading').classList.remove('hidden');
        document.getElementById('dashboard').classList.add('hidden');
        document.getElementById('darkWebWarning').classList.add('hidden');
        document.getElementById('aiAdvisor').classList.add('hidden');
        document.getElementById('breachDetails').classList.add('hidden');
        document.getElementById('autoRecovery').classList.add('hidden');
        
        // Report preview update
        const previewBtn = document.getElementById('export-pdf-btn');
        if(previewBtn) {
            previewBtn.disabled = true;
            document.getElementById('reportPreviewEmail').textContent = `Analyzing ${email}...`;
        }

        setTimeout(() => {
            analyzeEmail(email);
        }, 1500);
    });

    emailInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') checkBtn.click();
    });
});

function analyzeEmail(email) {
    document.getElementById('loading').classList.add('hidden');
    
    let breaches = [];
    if (mockDatabase[email] !== undefined) {
        breaches = mockDatabase[email];
    } else {
        const count = email.length % 5;
        const allBreaches = [
            { name: 'LinkedIn', date: 'May 2016', types: ['Emails', 'Passwords'] },
            { name: 'Canva', date: 'May 2019', types: ['Emails', 'Names'] },
            { name: 'Facebook', date: 'April 2021', types: ['Phone numbers', 'Emails'] },
            { name: 'Adobe', date: 'October 2013', types: ['Emails', 'Passwords'] }
        ];
        breaches = allBreaches.slice(0, count);
    }

    const numBreaches = breaches.length;
    
    let riskLevel = 'Low';
    let riskClass = 'risk-low';
    let riskColor = 'var(--risk-low)';
    let score = 100;

    if (numBreaches === 0) {
        riskLevel = 'Low';
        riskClass = 'risk-low';
        riskColor = 'var(--risk-low)';
        score = 100;
    } else if (numBreaches <= 2) {
        riskLevel = 'Medium';
        riskClass = 'risk-medium';
        riskColor = 'var(--risk-medium)';
        score = 70 - (numBreaches * 10);
    } else {
        riskLevel = 'High';
        riskClass = 'risk-high';
        riskColor = 'var(--risk-high)';
        score = 40 - (numBreaches * 5);
        if (score < 0) score = 0;
    }

    // Save scan to history
    window.saveScanResult(email, score, riskClass);

    // Update Dashboard UI
    const securityScoreEl = document.getElementById('securityScore');
    const scoreCircle = document.getElementById('scoreCircle');
    const breachCountEl = document.getElementById('breachCount');
    const riskLevelEl = document.getElementById('riskLevel');

    securityScoreEl.textContent = `${score}%`;
    securityScoreEl.className = `progress-value ${riskClass}`;
    
    // Update circular progress gradient
    scoreCircle.style.background = `conic-gradient(${riskColor} ${score}%, rgba(255,255,255,0.05) ${score}%)`;
    
    breachCountEl.textContent = numBreaches;
    breachCountEl.className = `score-value ${riskClass}`;
    
    riskLevelEl.textContent = riskLevel;
    riskLevelEl.className = `score-value ${riskClass}`;

    document.getElementById('dashboard').classList.remove('hidden');

    // AI Advisor Text
    const aiText = document.getElementById('aiAdvisorText');
    if (score === 100) {
        aiText.textContent = "Great news! Your email hasn't been found in any known public breaches. Keep up the good security habits.";
    } else if (score >= 50) {
        aiText.innerHTML = `Your email was found in <strong>${numBreaches} breach(es)</strong>. Since some of these may contain passwords, we strongly advise updating your passwords on those platforms and enabling 2FA.`;
    } else {
        aiText.innerHTML = `<strong>CRITICAL WARNING:</strong> Your email appears in ${numBreaches} breaches. Your risk level is extremely high. You must immediately secure your primary email account, change reused passwords, and monitor your financial accounts.`;
    }
    document.getElementById('aiAdvisor').classList.remove('hidden');

    // Breach Details (Expandable Cards)
    const breachList = document.getElementById('breachList');
    breachList.innerHTML = '';
    if (numBreaches > 0) {
        breaches.forEach(breach => {
            const details = document.createElement('details');
            details.className = 'breach-card';
            details.innerHTML = `
                <summary>${breach.name}</summary>
                <div class="details-content">
                    <p class="text-secondary mb-1"><strong>Leak Date:</strong> ${breach.date}</p>
                    <p><strong>Compromised Data:</strong> ${breach.types.join(', ')}</p>
                </div>
            `;
            breachList.appendChild(details);
        });
        document.getElementById('breachDetails').classList.remove('hidden');
    }

    // Dark Web Warning
    if (riskLevel === 'High') {
        document.getElementById('darkWebWarning').classList.remove('hidden');
    }

    // Auto Recovery Plan (Checklist)
    const recoveryList = document.getElementById('recoveryList');
    recoveryList.innerHTML = '';
    
    const steps = [
        "Change the password for your primary email account.",
        "Enable Two-Factor Authentication (2FA) on critical accounts."
    ];
    if (numBreaches > 0) {
        steps.push(`Change passwords for the compromised services: ${breaches.map(b=>b.name).join(', ')}`);
        steps.push("Check 'Have I Been Pwned' for future alerts.");
    }
    if (riskLevel === 'High') {
        steps.push("Review recent transactions on your bank accounts.");
        steps.push("Consider using a Password Manager.");
    }

    steps.forEach((step) => {
        const li = document.createElement('li');
        li.innerHTML = `
            <div class="check-icon">✔</div> 
            <span>${step}</span>
        `;
        recoveryList.appendChild(li);
    });
    
    document.getElementById('autoRecovery').classList.remove('hidden');
    
    // Update Report section preview
    const previewBtn = document.getElementById('export-pdf-btn');
    if(previewBtn) {
        previewBtn.disabled = false;
        document.getElementById('reportPreviewEmail').innerHTML = `
            <strong>Email:</strong> ${email}<br/>
            <strong>Score:</strong> ${score}% (${riskLevel} Risk)<br/>
            <strong>Breaches:</strong> ${numBreaches}
        `;
    }
}
