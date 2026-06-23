const images = document.querySelectorAll('.case-image');
let current = 0;

function nextCase() {
    images[current].classList.remove('active');
    current = (current + 1) % images.length;
    images[current].classList.add('active');
}

document.querySelector('.cases-slider').addEventListener('click', nextCase);

