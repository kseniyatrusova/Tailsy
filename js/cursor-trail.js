document.addEventListener('DOMContentLoaded', () => {
    const trailContainer = document.createElement('div');
    trailContainer.style.position = 'fixed';
    trailContainer.style.top = '0';
    trailContainer.style.left = '0';
    trailContainer.style.width = '100%';
    trailContainer.style.height = '100%';
    trailContainer.style.pointerEvents = 'none';
    trailContainer.style.zIndex = '9999';
    document.body.appendChild(trailContainer);

    let lastX = 0;
    let lastY = 0;

    document.addEventListener('mousemove', (e) => {
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance > 8) {
            const line = document.createElement('div');
            line.style.position = 'absolute';
            line.style.left = `${lastX}px`;
            line.style.top = `${lastY}px`;
            line.style.width = `${distance}px`;
            line.style.height = '8px';
            line.style.background = 'transparent';
            line.style.borderTop = '8px dashed #FA9E9E';
            line.style.transformOrigin = 'left center';
            line.style.transform = `rotate(${Math.atan2(dy, dx) * 180 / Math.PI}deg)`;
            line.style.opacity = '0.8';
            trailContainer.appendChild(line);

            setTimeout(() => {
                line.style.transition = 'all 0.6s ease-out';
                line.style.opacity = '0';
                line.style.transform += ' scale(0.3)';
            }, 20);

            setTimeout(() => line.remove(), 700);
        }

        lastX = e.clientX;
        lastY = e.clientY;
    });
});

const modal = document.createElement('div');
modal.className = 'card-modal';
modal.innerHTML = `
    <div class="modal-content">
        <span class="close-modal">×</span>
        <img id="modal-image" src="" alt="Card">
    </div>
`;
document.body.appendChild(modal);

const modalImage = document.getElementById('modal-image');
const closeModal = modal.querySelector('.close-modal');

document.querySelectorAll('.plate').forEach(plate => {
    plate.addEventListener('click', () => {
        const num = plate.classList[1].replace('plate-', '');
        modalImage.src = `img/card_${num}.png`;
        modal.style.display = 'flex';
    });
});

closeModal.addEventListener('click', () => modal.style.display = 'none');
modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.style.display = 'none';
});

