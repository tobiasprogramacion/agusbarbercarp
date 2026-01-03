const slider = document.getElementById("slider");

let scrollAmount = 0;

setInterval(() => {
    slider.scrollTo({
        left: scrollAmount,
        behavior: "smooth"
    });

    scrollAmount += slider.clientWidth;

    if (scrollAmount >= slider.scrollWidth) {
        scrollAmount = 0;
    }
}, 3000);
