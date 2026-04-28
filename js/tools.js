document.addEventListener('DOMContentLoaded', () => {
    
    // Password Strength Analyzer
    const pwdInput = document.getElementById('passwordInput');
    const pwdLabel = document.getElementById('pass-strength-label');
    const pwdBar = document.getElementById('pass-strength-bar');
    const pwdSuggestions = document.getElementById('pass-suggestions');

    pwdInput.addEventListener('input', (e) => {
        const val = e.target.value;
        if (!val) {
            pwdLabel.textContent = "Unknown";
            pwdBar.style.width = "0%";
            pwdSuggestions.innerHTML = "";
            return;
        }

        let strength = 0;
        const suggestions = [];

        if (val.length >= 8) strength += 25;
        else suggestions.push("Make it at least 8 characters long.");

        if (val.match(/[A-Z]/)) strength += 25;
        else suggestions.push("Add an uppercase letter.");

        if (val.match(/[0-9]/)) strength += 25;
        else suggestions.push("Add a number.");

        if (val.match(/[^A-Za-z0-9]/)) strength += 25;
        else suggestions.push("Add a special character (e.g. !@#$%).");

        pwdBar.style.width = `${strength}%`;
        
        if (strength <= 25) {
            pwdLabel.textContent = "Weak";
            pwdLabel.className = "text-danger";
            pwdBar.style.backgroundColor = "var(--risk-high)";
        } else if (strength <= 75) {
            pwdLabel.textContent = "Medium";
            pwdLabel.className = "risk-medium";
            pwdBar.style.backgroundColor = "var(--risk-medium)";
        } else {
            pwdLabel.textContent = "Strong";
            pwdLabel.className = "risk-low";
            pwdBar.style.backgroundColor = "var(--risk-low)";
            suggestions.push("Excellent password!");
        }

        pwdSuggestions.innerHTML = "";
        suggestions.forEach(s => {
            const li = document.createElement('li');
            li.innerHTML = `<span>🔹</span> ${s}`;
            pwdSuggestions.appendChild(li);
        });
    });

    // Phishing URL Detector
    const urlInput = document.getElementById('urlInput');
    const urlCheckBtn = document.getElementById('urlCheckBtn');
    const urlResult = document.getElementById('urlResult');
    const urlAlert = document.getElementById('urlAlert');
    const urlReasons = document.getElementById('urlReasons');

    urlCheckBtn.addEventListener('click', () => {
        const url = urlInput.value.trim().toLowerCase();
        if (!url) return;

        urlResult.classList.remove('hidden');
        urlReasons.innerHTML = '';
        
        let isSuspicious = false;
        const reasons = [];

        if (!url.startsWith('https://')) {
            isSuspicious = true;
            reasons.push("URL does not use secure HTTPS protocol.");
        }

        const suspiciousKeywords = ['login', 'verify', 'update', 'secure', 'account', 'free'];
        suspiciousKeywords.forEach(kw => {
            if (url.includes(`-${kw}`) || url.includes(`${kw}-`)) {
                isSuspicious = true;
                reasons.push(`Contains suspicious keyword pattern: '${kw}'`);
            }
        });

        // Basic IP check
        if (url.match(/\b\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}\b/)) {
            isSuspicious = true;
            reasons.push("URL uses an IP address instead of a domain name.");
        }

        if (isSuspicious) {
            urlAlert.textContent = "⚠️ Suspicious URL Detected";
            urlAlert.className = "alert alert-danger";
        } else {
            urlAlert.textContent = "✅ URL Appears Safe";
            urlAlert.className = "alert alert-safe";
            reasons.push("Uses HTTPS and no obvious phishing patterns detected.");
        }

        reasons.forEach(r => {
            const li = document.createElement('li');
            li.innerHTML = `<span>${isSuspicious ? '❌' : '✔️'}</span> ${r}`;
            urlReasons.appendChild(li);
        });
    });

});
