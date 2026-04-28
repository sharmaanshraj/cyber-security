const emailInput = document.getElementById('emailInput');
const checkBtn = document.getElementById('checkBtn');
const resultsArea = document.getElementById('resultsArea');
const loading = document.getElementById('loading');
const dashboard = document.getElementById('dashboard');
const securityScoreEl = document.getElementById('securityScore');
const breachCountEl = document.getElementById('breachCount');
const riskLevelEl = document.getElementById('riskLevel');
const darkWebWarning = document.getElementById('darkWebWarning');
const breachDetails = document.getElementById('breachDetails');
const breachList = document.getElementById('breachList');
const actionSteps = document.getElementById('actionSteps');

// Mock Data
const mockDatabase = {
    'safe@example.com': [],
    'low@example.com': [
        { name: 'LinkedIn', date: 'May 2016' },
        { name: 'Canva', date: 'May 2019' }
    ],
    'high@example.com': [
        { name: 'Facebook', date: 'April 2021' },
        { name: 'Adobe', date: 'October 2013' },
        { name: 'MySpace', date: 'June 2013' },
        { name: 'Dubsmash', date: 'December 2018' }
    ]
};

checkBtn.addEventListener('click', () => {
    const email = emailInput.value.trim().toLowerCase();
    if (!email) {
        alert("Please enter a valid email address.");
        return;
    }

    // Reset UI
    resultsArea.classList.remove('hidden');
    loading.classList.remove('hidden');
    dashboard.classList.add('hidden');
    darkWebWarning.classList.add('hidden');
    breachDetails.classList.add('hidden');
    actionSteps.classList.add('hidden');
    
    // Simulate network request
    setTimeout(() => {
        analyzeEmail(email);
    }, 1500);
});

// Also trigger on Enter key
emailInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        checkBtn.click();
    }
});

function analyzeEmail(email) {
    loading.classList.add('hidden');
    
    // Get mock data based on input or use random/default logic
    let breaches = [];
    if (mockDatabase[email] !== undefined) {
        breaches = mockDatabase[email];
    } else {
        // Pseudo-random generation for unknown emails to make demo interesting
        // We use the length of the email to deterministically pick a number of breaches for a given email
        const count = email.length % 5; // 0 to 4 breaches
        const allBreaches = [
            { name: 'LinkedIn', date: 'May 2016' },
            { name: 'Canva', date: 'May 2019' },
            { name: 'Facebook', date: 'April 2021' },
            { name: 'Adobe', date: 'October 2013' },
            { name: 'MyFitnessPal', date: 'Feb 2018' }
        ];
        breaches = allBreaches.slice(0, count);
    }

    const numBreaches = breaches.length;
    
    // Calculate Risk and Score
    let riskLevel = 'Low';
    let riskClass = 'risk-low';
    let score = 100;

    if (numBreaches === 0) {
        riskLevel = 'Low';
        riskClass = 'risk-low';
        score = 100;
    } else if (numBreaches <= 2) {
        riskLevel = 'Medium';
        riskClass = 'risk-medium';
        score = 70 - (numBreaches * 10);
    } else {
        riskLevel = 'High';
        riskClass = 'risk-high';
        score = 40 - (numBreaches * 5);
        if (score < 0) score = 0;
    }

    // Update Dashboard
    securityScoreEl.textContent = `${score}%`;
    securityScoreEl.className = `score-value ${riskClass}`;
    
    breachCountEl.textContent = numBreaches;
    breachCountEl.className = `score-value ${riskClass}`;
    
    riskLevelEl.textContent = riskLevel;
    riskLevelEl.className = `score-value ${riskClass}`;

    dashboard.classList.remove('hidden');

    // Update Breach Details
    breachList.innerHTML = '';
    if (numBreaches > 0) {
        breaches.forEach(breach => {
            const li = document.createElement('li');
            li.innerHTML = `<span class="breach-name">${breach.name}</span> <span class="breach-date">${breach.date}</span>`;
            breachList.appendChild(li);
        });
        breachDetails.classList.remove('hidden');
    }

    // Dark Web Warning
    if (riskLevel === 'High') {
        darkWebWarning.classList.remove('hidden');
    }

    // Action Steps
    actionSteps.classList.remove('hidden');
}
