const dictionary = {
    en: {
        authTitle: "CyberSec Portal",
        authSubtitle: "Login to access the advanced security dashboard.",
        loginTab: "Login",
        signupTab: "Sign Up",
        usernamePlaceholder: "Username",
        passwordPlaceholder: "Password",
        loginBtn: "Login",
        navDashboard: "📊 Dashboard",
        navLeakChecker: "📧 Leak Checker",
        navPasswordTool: "🔑 Password Analyzer",
        navUrlTool: "🔗 URL Detector",
        navSupport: "🎧 Support & Report",
        navLogout: "🚪 Logout",
        welcomeUser: "Welcome, ",
        dashboardTitle: "Security Dashboard",
        globalSecurityScore: "Global Security Score",
        badgeSecure: "🏆 Secure User",
        badgeRisk: "⚠️ High Risk User",
        totalScans: "Total Scans Performed",
        activeAlerts: "Active Alerts",
        scanHistory: "Recent Scan History",
        noHistory: "No recent scans.",
        leakCheckerTitle: "Personal Data Leak Checker",
        exportReport: "📥 Download PDF Report",
        emailPlaceholder: "Enter email address...",
        checkSecurityBtn: "Check Security",
        analyzing: "Analyzing databases...",
        securityScore: "Security Score",
        breachesFound: "Breaches Found",
        riskLevel: "Risk Level",
        warning: "WARNING:",
        darkWebText: "Your data may be exposed on the dark web.",
        aiAdvisorTitle: "🤖 AI Security Advisor",
        detailedBreachReport: "Detailed Breach Report",
        autoRecoveryPlan: "🛡️ Auto Recovery Plan",
        passwordAnalyzerTitle: "Password Strength Analyzer",
        passwordInputPlaceholder: "Type a password to analyze...",
        strengthLevelTitle: "Strength Level: ",
        urlDetectorTitle: "Phishing URL Detector",
        checkUrlBtn: "Analyze URL",
        supportTitle: "Complaint & Support",
        reportCybercrime: "Report Cybercrime",
        reportDesc: "Use the template below to file a formal complaint regarding data theft or online fraud.",
        submitReportBtn: "Submit Report"
    },
    hi: {
        authTitle: "साइबर सुरक्षा पोर्टल",
        authSubtitle: "उन्नत सुरक्षा डैशबोर्ड तक पहुंचने के लिए लॉगिन करें।",
        loginTab: "लॉगिन",
        signupTab: "साइन अप",
        usernamePlaceholder: "उपयोगकर्ता नाम",
        passwordPlaceholder: "पासवर्ड",
        loginBtn: "लॉगिन करें",
        navDashboard: "📊 डैशबोर्ड",
        navLeakChecker: "📧 लीक चेकर",
        navPasswordTool: "🔑 पासवर्ड विश्लेषक",
        navUrlTool: "🔗 URL डिटेक्टर",
        navSupport: "🎧 सहायता व रिपोर्ट",
        navLogout: "🚪 लॉगआउट",
        welcomeUser: "स्वागत है, ",
        dashboardTitle: "सुरक्षा डैशबोर्ड",
        globalSecurityScore: "वैश्विक सुरक्षा स्कोर",
        badgeSecure: "🏆 सुरक्षित उपयोगकर्ता",
        badgeRisk: "⚠️ उच्च जोखिम उपयोगकर्ता",
        totalScans: "कुल स्कैन किए गए",
        activeAlerts: "सक्रिय अलर्ट",
        scanHistory: "हाल का स्कैन इतिहास",
        noHistory: "कोई हालिया स्कैन नहीं।",
        leakCheckerTitle: "व्यक्तिगत डेटा लीक चेकर",
        exportReport: "📥 पीडीएफ रिपोर्ट डाउनलोड करें",
        emailPlaceholder: "ईमेल पता दर्ज करें...",
        checkSecurityBtn: "सुरक्षा जांचें",
        analyzing: "डेटाबेस का विश्लेषण हो रहा है...",
        securityScore: "सुरक्षा स्कोर",
        breachesFound: "लीक पाए गए",
        riskLevel: "जोखिम स्तर",
        warning: "चेतावनी:",
        darkWebText: "आपका डेटा डार्क वेब पर उजागर हो सकता है।",
        aiAdvisorTitle: "🤖 एआई सुरक्षा सलाहकार",
        detailedBreachReport: "विस्तृत ब्रीच रिपोर्ट",
        autoRecoveryPlan: "🛡️ ऑटो रिकवरी प्लान",
        passwordAnalyzerTitle: "पासवर्ड शक्ति विश्लेषक",
        passwordInputPlaceholder: "विश्लेषण के लिए पासवर्ड टाइप करें...",
        strengthLevelTitle: "शक्ति स्तर: ",
        urlDetectorTitle: "फ़िशिंग URL डिटेक्टर",
        checkUrlBtn: "URL का विश्लेषण करें",
        supportTitle: "शिकायत व सहायता",
        reportCybercrime: "साइबर अपराध की रिपोर्ट करें",
        reportDesc: "डेटा चोरी या ऑनलाइन धोखाधड़ी की शिकायत दर्ज करने के लिए नीचे दिए गए टेम्पलेट का उपयोग करें।",
        submitReportBtn: "रिपोर्ट जमा करें"
    }
};

window.currentLang = 'en';

function applyLanguage(lang) {
    window.currentLang = lang;
    const elements = document.querySelectorAll('[data-i18n]');
    elements.forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (dictionary[lang][key]) {
            el.innerHTML = dictionary[lang][key];
        }
    });

    const placeholders = document.querySelectorAll('[data-i18n-placeholder]');
    placeholders.forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (dictionary[lang][key]) {
            el.placeholder = dictionary[lang][key];
        }
    });
}
