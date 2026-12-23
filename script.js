// overflow warning
// const warningBanner = document.querySelector(".overflow-warning")

// function checkHorizontalOverflow() {
//     const horizontalOverflew = document.documentElement.scrollWidth > document.documentElement.clientWidth;
//     if (horizontalOverflew) {
//         console.log("horizontal overflow detected");
//         warningBanner.style.display = 'flex';
//     } else {
//         warningBanner.style.display = 'none';
//     }
// }

// const resizeObserver = new ResizeObserver(() => {
//     checkHorizontalOverflow();
// });

// resizeObserver.observe(document.body);
// window.addEventListener('resize', checkHorizontalOverflow);


// watch for mobile users
mobileWarning = document.querySelector('.mobile-warning');

function checkMobile() {
    const isMobile = window.matchMedia("(any-pointer: coarse) and (any-hover: none)").matches;
    if (isMobile) {
        console.log("touchscreen detected")
        mobileWarning.style.display = 'flex';
    } else {
        console.log("touchscreen not detected")
    }
}
checkMobile();

// watch for portrait mode
warningBanner = document.querySelector(".overflow-warning");
const isPortrait = window.innerHeight > window.outerHeight;

function checkOrientation() {
    const isPortrait = window.innerHeight > window.innerWidth;
    if (isPortrait && !isMobile) {
        warningBanner.style.display = 'flex';
        console.log("user is in portrait mode!");
    } else {
        warningBanner.style.display = 'none';
        console.log("user is in landscape mode.")
    }
}
checkOrientation();
window.addEventListener("resize", checkOrientation)

// typewriter effect
document.querySelectorAll('.typewriter').forEach(el => {
    el.style.setProperty('--chars', el.textContent.trim().length);
});
