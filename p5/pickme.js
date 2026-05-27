const triggers = document.querySelectorAll('.trigger');

triggers.forEach(trigger => {
    trigger.addEventListener('click', function(event) {
        const submenu = this.nextElementSibling;

        document.querySelectorAll('.submenu').forEach(sub => {
            if (sub !== submenu) {
                sub.style.display = 'none';
            }
        });

        if (submenu && submenu.classList.contains('submenu')) {
            const isVisible = submenu.style.display === 'block';
            submenu.style.display = isVisible ? 'none' : 'block';
        }
    });
});

document.addEventListener('click', function(event) {
    if (!event.target.classList.contains('trigger')) {
        document.querySelectorAll('.submenu').forEach(sub => {
            sub.style.display = 'none';
        });
    }
});