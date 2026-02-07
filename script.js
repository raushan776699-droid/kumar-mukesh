
const sections = document.querySelectorAll(".section");
const buttons = document.querySelectorAll("nav button");
let current = 0, scrolling = false;

function go(index, btn) {
    if (index === current || scrolling) return;
    scrolling = true;

    sections[current].classList.remove("active");
    sections[current].style.top = index > current ? "-100%" : "100%";

    sections[index].style.top = "0";
    sections[index].classList.add("active");

    buttons[current].classList.remove("active");
    btn.classList.add("active");

    current = index;
    setTimeout(() => scrolling = false, 900);
}

window.addEventListener("wheel", e => {
    if (scrolling) return;
    if (e.deltaY > 0 && current < sections.length - 1) buttons[current + 1].click();
    else if (e.deltaY < 0 && current > 0) buttons[current - 1].click();
});

let startY = 0;
slider.addEventListener("touchstart", e => startY = e.touches[0].clientY);
slider.addEventListener("touchend", e => {
    let diff = startY - e.changedTouches[0].clientY;
    if (diff > 50 && current < sections.length - 1) buttons[current + 1].click();
    else if (diff < -50 && current > 0) buttons[current - 1].click();
});

function openImage() {
    document.getElementById("fullImage").style.display = "block";
    document.getElementById("overlay").style.display = "block";
}

function closeImage() {
    document.getElementById("fullImage").style.display = "none";
    document.getElementById("overlay").style.display = "none";
}

var typed = new Typed('#element', {
    strings: ['BCA Student.'],
    typeSpeed: 80,
    backSpeed: 50,
    backDelay: 1000,
    loop: true,
});