if('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
        .then(reg =>{
            console.log('Service Worker registrado :D', reg);
            
        })
        .catch(err => console.log('Service Worker not registered', err));
    });
}