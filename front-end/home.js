const container = document.querySelector(".main_top_items");
const btnLeft = document.querySelector("#button_left");
const btnRight = document.querySelector("#button_right");


const scrollAmount = 300;

let scrollInterval;

btnLeft.addEventListener("click", (e) => {
    e.stopPropagation();
    container.scrollLeft -= scrollAmount;
});

btnRight.addEventListener("click", (e) => {
    e.stopPropagation();
    container.scrollLeft += scrollAmount;
});


const scrollStep = 2;
let scrolling = false;
let direction = 0;

function smoothScroll() {
    if (scrolling) {
        container.scrollLeft += scrollStep * direction;
        requestAnimationFrame(smoothScroll);
    }
}


container.addEventListener("mousemove", (e) => {
    const rect = container.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;

    if (mouseX < rect.width / 2) {
        direction = -1;
    } else {
        direction = 1; 
    }

    if (!scrolling) {
        scrolling = true;
        requestAnimationFrame(smoothScroll);
    }
});


container.addEventListener("mouseleave", () => {
    scrolling = false;
});