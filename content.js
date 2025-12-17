// Function to add or remove the stylesheet
function updateTheme(enabled) {
    const existingLink = document.getElementById('dat-dark-theme-style');

    if (enabled) {
        if (!existingLink) {
            const link = document.createElement('link');
            link.id = 'dat-dark-theme-style';
            link.rel = 'stylesheet';
            link.type = 'text/css';
            link.href = chrome.runtime.getURL('styles.css');
            (document.head || document.documentElement).appendChild(link);
        }
    } else {
        if (existingLink) {
            existingLink.remove();
        }
    }
}

// 1. Check storage on load
chrome.storage.local.get(['datThemeEnabled'], function(result) {
    // Default to true
    const isEnabled = result.datThemeEnabled !== false;
    updateTheme(isEnabled);
});

// 2. Listen for messages from popup
chrome.runtime.onMessage.addListener(function(request, sender, sendResponse) {
    if (request.action === "toggleTheme") {
        updateTheme(request.enabled);
    }
});
