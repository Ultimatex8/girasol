function updateClock() {
    const now = new Date();
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    const date = now.toLocaleDateString('es-ES', options);
    const time = now.toLocaleTimeString('es-ES');
    const clockElement = document.getElementById('clock');
    if (clockElement) {
        clockElement.innerHTML = `${date}<br>${time}`;
    }
}

setInterval(updateClock, 1000);
updateClock();
