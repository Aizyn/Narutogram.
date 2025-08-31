// ===== GLOBAL =====
const commentsData = {}; // store comments per post

// ===== LIKE BUTTONS =====
document.querySelectorAll('.post').forEach(post => {
  const likeBtn = post.querySelector('.like-btn');
  const likeCountSpan = post.querySelector('.like-count');
  let likes = 0;

  likeBtn?.addEventListener('click', () => {
    if (likeBtn.classList.contains('liked')) {
      likeBtn.classList.remove('liked', 'fas');
      likeBtn.classList.add('far');
      likeBtn.style.color = '';
      likes = Math.max(0, likes - 1);
    } else {
      likeBtn.classList.add('liked', 'fas');
      likeBtn.classList.remove('far');
      likeBtn.style.color = 'red';
      likes += 1;
    }

    if (likeCountSpan) {
      likeCountSpan.innerText = likes ? `${likes} like${likes !== 1 ? 's' : ''}` : '';
      likeCountSpan.classList.toggle('empty', likes === 0);
    }
  });
});

// ===== COMMENTS PER POST =====
document.querySelectorAll('.comment-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const post = btn.closest('.post');
    const postId = post.dataset.postId;
    const commentCountSpan = post.querySelector('.comment-count');

    let modal = document.getElementById('commentModal');
    if (!modal) {
      // Create modal if missing
      modal = document.createElement('div');
      modal.id = 'commentModal';
      modal.className = 'modal';
      modal.innerHTML = `
        <div class="modal-content">
          <span class="close-btn">&times;</span>
          <h3>Comments</h3>
          <div class="comments-list"></div>
          <input type="text" id="commentInput" placeholder="Add a comment..." />
          <button id="postComment">Post</button>
        </div>
      `;
      document.body.appendChild(modal);
    }

    const closeBtn = modal.querySelector('.close-btn');
    const commentInput = modal.querySelector('#commentInput');
    const postBtn = modal.querySelector('#postComment');
    const commentsList = modal.querySelector('.comments-list');

    commentsList.innerHTML = '';
    if (!commentsData[postId]) commentsData[postId] = [];
    commentsData[postId].forEach(c => {
      const p = document.createElement('p');
      p.textContent = c;
      commentsList.appendChild(p);
    });

    modal.style.display = 'block';

    closeBtn.onclick = () => modal.style.display = 'none';
    window.onclick = e => { if (e.target === modal) modal.style.display = 'none'; };

    postBtn.onclick = () => {
      const text = commentInput.value.trim();
      if (!text) return;
      commentsData[postId].push(text);

      const p = document.createElement('p');
      p.textContent = text;
      commentsList.appendChild(p);
      commentInput.value = '';

      if (commentCountSpan) {
        const count = commentsData[postId].length;
        commentCountSpan.innerText = count ? `${count} comment${count !== 1 ? 's' : ''}` : '';
        commentCountSpan.classList.toggle('empty', count === 0);
      }
    };
  });
});

// ===== FOLLOW BUTTON =====
const followBtn = document.getElementById('follow-btn');
const followers = document.getElementById('followers');

if (followBtn && followers) {
  let count = parseInt(followers.innerText) || 0;

  followBtn.addEventListener('click', () => {
    if (followBtn.innerText === 'Follow') {
      followBtn.innerText = 'Following';
      followBtn.style.backgroundColor = '#00acee';
      count++;
    } else {
      followBtn.innerText = 'Follow';
      followBtn.style.backgroundColor = '#1da1f2';
      count--;
    }
    followers.innerText = count + ' followers';
  });
}

// ===== DARK MODE TOGGLE =====
const toggleBtn = document.getElementById("dark-toggle");

// Apply saved theme on load
if (toggleBtn) {
  if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-mode");
    toggleBtn.innerHTML = "☀️"; // sun icon
  } else {
    toggleBtn.innerHTML = "🌙"; // moon icon
  }

  // Toggle on click
  toggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
      localStorage.setItem("theme", "dark");
      toggleBtn.innerHTML = "☀️";
    } else {
      localStorage.setItem("theme", "light");
      toggleBtn.innerHTML = "🌙";
    }
  });
}
