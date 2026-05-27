const topBtn = document.getElementById('scroll-to-top-btn');

window.addEventListener('scroll', function() {
    if (window.scrollY > 100) {
        topBtn.style.display = 'block';
    } else {
        topBtn.style.display = 'none';
    }
});

topBtn.addEventListener('click', function() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});