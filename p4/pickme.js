const red = document.getElementById('red');
const yellow = document.getElementById('yellow');
const green = document.getElementById('green');
const btn = document.getElementById('next-light-btn');

const states = ['red', 'yellow', 'green'];
let currentStateIndex = -1;

btn.addEventListener('click', function() {
    red.style.backgroundColor = '#444';
    yellow.style.backgroundColor = '#444';
    green.style.backgroundColor = '#444';

    currentStateIndex = (currentStateIndex + 1) % states.length;

    if (states[currentStateIndex] === 'red') red.style.backgroundColor = 'red';
    if (states[currentStateIndex] === 'yellow') yellow.style.backgroundColor = 'yellow';
    if (states[currentStateIndex] === 'green') green.style.backgroundColor = 'green';
});