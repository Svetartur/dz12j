const likeBtn = document.getElementById('like-btn');
const likeCount = document.getElementById('like-count');

likeBtn.addEventListener('click', function() {
    let currentLikes = parseInt(likeCount.textContent);
    likeCount.textContent = currentLikes + 1;
});