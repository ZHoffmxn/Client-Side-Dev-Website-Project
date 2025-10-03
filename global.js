// Cookie Consent System
function initCookieConsent() {
    const banner = document.getElementById('cookie-banner');
    const acceptBtn = document.getElementById('accept-cookies');
    const rejectBtn = document.getElementById('reject-cookies');

    if (!banner || !acceptBtn || !rejectBtn) return;

    const consentData = getCookieConsent();
    const now = new Date().getTime();

    if (!consentData || consentData.expiry < now) {
        banner.classList.remove('hidden');
    }

    acceptBtn.addEventListener('click', function () {
        setCookieConsent('accepted');
        banner.classList.add('hidden');
    });

    rejectBtn.addEventListener('click', function () {
        setCookieConsent('rejected');
        banner.classList.add('hidden');
    });
}

function setCookieConsent(value) {
    const now = new Date();
    const expiry = now.getTime() + (7 * 24 * 60 * 60 * 1000); // 7 days

    const consentData = {
        value: value,
        expiry: expiry
    };

    localStorage.setItem('cookieConsent', JSON.stringify(consentData));
}

function getCookieConsent() {
    const stored = localStorage.getItem('cookieConsent');
    if (!stored) return null;

    try {
        return JSON.parse(stored);
    } catch (e) {
        return null;
    }
}

//Toast notification system
function showToast(message, type = 'info') {
    const toastContainer = document.getElementById('toast-container');
    if (!toastContainer) return;

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;

    const iconMap = {
        info: 'fa-info-circle',
        success: 'fa-check-circle',
        warning: 'fa-exclamation-triangle',
        error: 'fa-times-circle'
    };

    const iconClass = iconMap[type] || iconMap.info;

    toast.innerHTML = `
        <div class="toast-icon">
            <i class="fas ${iconClass}"></i>
        </div>
        <div class="toast-message">${message}</div>
        <button class="toast-close">&times;</button>
    `;

    toastContainer.appendChild(toast);

    setTimeout(() => {
        toast.classList.add('show');
    }, 10);

    const closeButton = toast.querySelector('.toast-close');
    closeButton.addEventListener('click', () => {
        closeToast(toast);
    });

    setTimeout(() => {
        closeToast(toast);
    }, 5000);
}

function closeToast(toast) {
    toast.classList.remove('show');
    setTimeout(() => {
        if (toast.parentNode) {
            toast.parentNode.removeChild(toast);
        }
    }, 300);
}