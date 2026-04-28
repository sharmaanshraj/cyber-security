let activeAlertsCount = 0;

window.initApp = function() {
    loadDashboardStats();
    startRealtimeMonitoring();
};

document.addEventListener('DOMContentLoaded', () => {
    // Navigation routing
    const navBtns = document.querySelectorAll('.nav-btn[data-target]');
    const views = document.querySelectorAll('.content-view');

    navBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active classes
            navBtns.forEach(b => b.classList.remove('active'));
            views.forEach(v => v.classList.add('hidden'));
            
            // Add active class
            btn.classList.add('active');
            const targetId = btn.getAttribute('data-target');
            document.getElementById(targetId).classList.remove('hidden');
        });
    });

    // Language Toggle
    const langToggle = document.getElementById('lang-toggle');
    langToggle.addEventListener('click', () => {
        const newLang = window.currentLang === 'en' ? 'hi' : 'en';
        applyLanguage(newLang);
    });

    // Default language
    applyLanguage('en');
});

function loadDashboardStats() {
    const username = localStorage.getItem('cybersec_user');
    const scansStr = localStorage.getItem(`scans_${username}`);
    const scans = scansStr ? JSON.parse(scansStr) : [];
    
    document.getElementById('dash-scans').textContent = scans.length;
    
    const historyList = document.getElementById('scan-history-list');
    const mockGraph = document.getElementById('riskGraph');
    
    if (scans.length > 0) {
        historyList.innerHTML = '';
        mockGraph.innerHTML = ''; // clear graph
        
        let totalScore = 0;
        
        // Use all scans for graph (max 10)
        const graphScans = scans.slice(-10);
        graphScans.forEach((scan, index) => {
            // Build mock graph
            const barContainer = document.createElement('div');
            barContainer.className = 'graph-bar-container';
            
            const bar = document.createElement('div');
            bar.className = `graph-bar ${scan.riskClass === 'risk-high' ? 'high-risk' : ''}`;
            // Map score (0-100) to height (10%-100%)
            const height = Math.max(10, scan.score);
            bar.style.height = `${height}%`;
            
            const label = document.createElement('div');
            label.className = 'graph-label';
            label.textContent = `#${index + 1}`;
            
            barContainer.appendChild(bar);
            barContainer.appendChild(label);
            mockGraph.appendChild(barContainer);
        });
        
        // Show last 5 scans in history
        const recentScans = scans.slice(-5).reverse();
        recentScans.forEach(scan => {
            totalScore += scan.score;
            const li = document.createElement('li');
            li.innerHTML = `<span>${scan.email}</span> <span>Score: <strong class="${scan.riskClass}">${scan.score}%</strong></span>`;
            historyList.appendChild(li);
        });

        // Calculate average score
        const avgScore = Math.round(totalScore / recentScans.length);
        const scoreEl = document.getElementById('dash-score');
        scoreEl.textContent = `${avgScore}%`;
        
        scoreEl.className = 'score-value';
        if(avgScore > 70) scoreEl.classList.add('risk-low');
        else if(avgScore > 40) scoreEl.classList.add('risk-medium');
        else scoreEl.classList.add('risk-high');

    } else {
        document.getElementById('dash-score').textContent = '--%';
        historyList.innerHTML = `<li class="text-secondary">No recent scans.</li>`;
        mockGraph.innerHTML = `<p class="text-secondary" style="margin: auto;">No scan data to display</p>`;
    }
}

function startRealtimeMonitoring() {
    // Simulate periodic breach alerts
    setInterval(() => {
        if (Math.random() > 0.7) {
            showToast("⚠️ New minor vulnerability detected in widely used NPM package.", "danger");
            activeAlertsCount++;
            document.getElementById('dash-alerts').textContent = activeAlertsCount;
        }
    }, 45000); // Every 45s
}

window.showToast = function(message, type = "info") {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;
    container.appendChild(toast);
    
    setTimeout(() => {
        toast.style.opacity = '0';
        setTimeout(() => toast.remove(), 300);
    }, 4000);
};

window.saveScanResult = function(email, score, riskClass) {
    const username = localStorage.getItem('cybersec_user');
    if(!username) return;
    
    const scansStr = localStorage.getItem(`scans_${username}`);
    const scans = scansStr ? JSON.parse(scansStr) : [];
    
    scans.push({ email, score, riskClass, date: new Date().toISOString() });
    localStorage.setItem(`scans_${username}`, JSON.stringify(scans));
    
    loadDashboardStats();
};
