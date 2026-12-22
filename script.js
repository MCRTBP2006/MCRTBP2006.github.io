// overflow warning
const warningBanner = document.querySelector(".overflow-warning")

function checkHorizontalOverflow() {
    const horizontalOverflew = document.documentElement.scrollWidth > document.documentElement.clientWidth;
    if (horizontalOverflew) {
        console.log("horizontal overflow detected");
        warningBanner.style.display = 'flex';
    } else {
        warningBanner.style.display = 'none';
    }
}

const resizeObserver = new ResizeObserver(() => {
    checkHorizontalOverflow();
});

resizeObserver.observe(document.body);
window.addEventListener('resize', checkHorizontalOverflow);

// typewriter effect
document.querySelectorAll('.typewriter').forEach(el => {
    el.style.setProperty('--chars', el.textContent.trim().length);
});
