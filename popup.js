document.addEventListener('DOMContentLoaded', function() {
    const toggle = document.getElementById('themeToggle');
    const statusDiv = document.getElementById('status');

    // 1. Load saved state
    chrome.storage.local.get(['datThemeEnabled'], function(result) {
        // Default to true if not set
        const isEnabled = result.datThemeEnabled !== false;
        toggle.checked = isEnabled;
        updateStatus(isEnabled);
    });

    // 2. Listen for changes
    toggle.addEventListener('change', function() {
        const isEnabled = toggle.checked;
        
        // Save state
        chrome.storage.local.set({datThemeEnabled: isEnabled});
        updateStatus(isEnabled);

        // Send message to active tab to update immediately
        chrome.tabs.query({active: true, currentWindow: true}, function(tabs) {
            if (tabs[0]) {
                chrome.tabs.sendMessage(tabs[0].id, {
                    action: "toggleTheme",
                    enabled: isEnabled
                });
            }
        });
    });

    function updateStatus(enabled) {
        statusDiv.textContent = enabled ? "Enabled" : "Disabled";
        statusDiv.style.color = enabled ? "#82aaff" : "#6a708b";
    }
});
