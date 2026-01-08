document.addEventListener('DOMContentLoaded', () => {
    // Clock
    function updateClock() {
        const now = new Date();
        const days = ['일', '월', '화', '수', '목', '금', '토'];
        const day = days[now.getDay()];
        
        const year = now.getFullYear();
        const month = String(now.getMonth() + 1).padStart(2, '0');
        const date = String(now.getDate()).padStart(2, '0');
        const hours = String(now.getHours()).padStart(2, '0');
        const minutes = String(now.getMinutes()).padStart(2, '0');
        const seconds = String(now.getSeconds()).padStart(2, '0');

        const timeString = `${year}.${month}.${date} (${day}) ${hours}:${minutes}:${seconds}`;
        
        const clockElement = document.getElementById('clock');
        if (clockElement) {
            clockElement.textContent = timeString;
        }
    }

    setInterval(updateClock, 1000);
    updateClock();

    // Sticky Navbar
    const headerContainer = document.querySelector('.header-container');
    // Use the navigation bar's own height as the trigger point for consistency.
    const navHeight = headerContainer.offsetHeight;

    window.addEventListener('scroll', () => {
        // Make it sticky once we scroll past its initial position.
        // This works consistently across the main page and sub-pages.
        if (window.scrollY > navHeight) {
            headerContainer.classList.add('sticky');
        } else {
            headerContainer.classList.remove('sticky');
        }
    });
});