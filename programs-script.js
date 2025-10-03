document.addEventListener('DOMContentLoaded', function() {
    initProgramTabs();
    initProgramDetails();
    initCookieConsent();
});

// Program Tabs Functionality
function initProgramTabs() {
    const programTabs = document.querySelectorAll('.program-tab');
    
    if (!programTabs.length) return;
    
    programTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            programTabs.forEach(t => t.classList.remove('active'));
            document.querySelectorAll('.program-content').forEach(c => c.classList.remove('active'));
            
            this.classList.add('active');
            const tabId = this.getAttribute('data-tab');
            document.getElementById(tabId)?.classList.add('active');
        });
    });
}

// Program Details Button Functionality
function initProgramDetails() {
    const detailButtons = document.querySelectorAll('.program-details-btn');
    
    if (!detailButtons.length) return;
    
    detailButtons.forEach(button => {
        button.addEventListener('click', function() {
            const programName = this.closest('.program-card').querySelector('h3').textContent;
            showToast(`You've selected the ${programName} program! We'll contact you with more details.`, 'success');
        });
    });
}