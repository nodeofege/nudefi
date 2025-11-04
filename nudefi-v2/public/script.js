let xp = localStorage.getItem('xp') ? parseInt(localStorage.getItem('xp')) : 0;
const uploadBtn = document.getElementById('uploadBtn');
const photoInput = document.getElementById('photoInput');
const xpDisplay = document.getElementById('xpDisplay');
const gallery = document.getElementById('gallery');

xpDisplay.textContent = `XP: ${xp}`;

uploadBtn.addEventListener('click', () => {
  const file = photoInput.files[0];
  if (!file) return alert('Lütfen bir fotoğraf seçin!');

  const reader = new FileReader();
  reader.onload = (e) => {
    const img = document.createElement('img');
    img.src = e.target.result;
    gallery.appendChild(img);
    xp += 10;
    localStorage.setItem('xp', xp);
    xpDisplay.textContent = `XP: ${xp}`;
  };
  reader.readAsDataURL(file);
});

// Tabs
const tabs = document.querySelectorAll('.tab-btn');
const contents = document.querySelectorAll('.tab-content');
tabs.forEach(btn => {
  btn.addEventListener('click', () => {
    tabs.forEach(b => b.classList.remove('active'));
    contents.forEach(c => c.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById(btn.dataset.tab).classList.add('active');
  });
});

// Dummy data for feed
const dummyUsers = [
  { username: "@cryptoqueen", img: "https://placekitten.com/200/200" },
  { username: "@defibro", img: "https://placebear.com/200/200" },
  { username: "@chainangel", img: "https://placebeard.it/200x200" },
  { username: "@zkmaxi", img: "https://picsum.photos/200" }
];

const feed = document.getElementById('feed');
dummyUsers.forEach(user => {
  const post = document.createElement('div');
  post.className = 'post';
  post.innerHTML = `
    <img src="${user.img}" alt="photo" />
    <div class="username">${user.username}</div>
    <button class="like-btn">♡</button>
  `;
  const likeBtn = post.querySelector('.like-btn');
  const liked = localStorage.getItem(user.username) === 'true';
  if (liked) likeBtn.classList.add('liked');

  likeBtn.addEventListener('click', () => {
    likeBtn.classList.toggle('liked');
    localStorage.setItem(user.username, likeBtn.classList.contains('liked'));
  });

  feed.appendChild(post);
});