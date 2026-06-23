document.addEventListener('DOMContentLoaded', () => {
    const cursor = document.createElement('img');
    cursor.id = 'custom-cursor';
    cursor.style.position = 'fixed';
    cursor.style.width = '48px';        // чуть увеличил
    cursor.style.height = '48px';
    cursor.style.pointerEvents = 'none';
    cursor.style.zIndex = '10000';
    cursor.style.transform = 'translate(-50%, -50%) rotate(0deg)';
    cursor.style.transition = 'transform 0.12s ease';
    cursor.src = 'img/lapka.svg';
    document.body.appendChild(cursor);

    document.documentElement.style.cursor = 'none';

    let isClicked = false;
    let prevX = 0;

    document.addEventListener('mousemove', (e) => {
        const dx = e.clientX - prevX;
        const rotation = Math.min(Math.max(dx * 1.6, -22), 22);

        cursor.style.left = `${e.clientX}px`;
        cursor.style.top = `${e.clientY}px`;
        cursor.style.transform = `translate(-50%, -50%) rotate(${rotation}deg)`;

        prevX = e.clientX;
    });

    document.addEventListener('mouseover', (e) => {
        if (e.target.closest('a, button, .clickable, input, textarea, [role="button"], .cases-slider')) {
            cursor.src = 'img/lapka2.svg';
        }
    });

    document.addEventListener('mouseout', () => {
        cursor.src = isClicked ? 'img/lapka3.svg' : 'img/lapka.svg';
    });

    document.addEventListener('mousedown', () => {
        isClicked = true;
        cursor.src = 'img/lapka3.svg';
        cursor.style.transform += ' scale(0.92)';   
    });

    document.addEventListener('mouseup', () => {
        isClicked = false;
        cursor.src = 'img/lapka.svg';
        cursor.style.transform = cursor.style.transform.replace(' scale(0.92)', '');
    });
});