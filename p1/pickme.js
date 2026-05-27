const table = document.getElementById('info-table');

table.addEventListener('mouseover', function(event) {
    if (event.target.tagName === 'TD') {
        event.target.style.backgroundColor = 'yellow';
    }
});

table.addEventListener('mouseout', function(event) {
    if (event.target.tagName === 'TD') {
        event.target.style.backgroundColor = 'transparent';
    }
});