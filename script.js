const screens = document.querySelectorAll('.screen');
let current = 0;

// Start music + move to next screen
function startExperience() {
  const video = document.getElementById("bgVideo");
  video.muted = false;
  video.play();
  nextScreen();
}

// Screen navigation
function nextScreen() {
  screens[current].classList.remove('active');
  current++;
  screens[current].classList.add('active');
}

// NO button prank 😄
function moveNo() {
  const noBtn = document.getElementById('noBtn');
  noBtn.style.left = Math.random() * 80 + "%";
  noBtn.style.top = Math.random() * 80 + "%";
}

// Celebrate YES 💖
function celebrate() {
  document.body.innerHTML = `
    <div style="margin-top:35vh; animation: fadeIn 2s;">
      <h1>I Love You Forever ❤️💍</h1>
      <p>You are my today and all my tomorrows.</p>
    </div>
  `;
}

// PHOTO SLIDER (10 JPEG photos)
const photos = [
  "assets/photos/1.jpeg",
  "assets/photos/2.jpeg",
  "assets/photos/3.jpeg",
  "assets/photos/4.jpeg",
  "assets/photos/5.jpeg",
  "assets/photos/6.jpeg",
  "assets/photos/7.jpeg",
  "assets/photos/8.jpeg",
  "assets/photos/9.jpeg",
  "assets/photos/10.jpeg"
];

let photoIndex = 0;

setInterval(() => {
  const img = document.getElementById("sliderImage");
  if (img) {
    img.style.opacity = 0;
    setTimeout(() => {
      photoIndex = (photoIndex + 1) % photos.length;
      img.src = photos[photoIndex];
      img.style.opacity = 1;
    }, 400);
  }
}, 3000);
