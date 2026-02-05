const screens = document.querySelectorAll('.screen');
let current = 0;

function startExperience() {
  const video = document.getElementById("bgVideo");
  video.muted = false;
  video.play();

  nextScreen();
}

function nextScreen() {
  screens[current].classList.remove('active');
  current++;
  screens[current].classList.add('active');
}

function moveNo() {
  const noBtn = document.getElementById('noBtn');
  noBtn.style.left = Math.random() * 80 + "%";
  noBtn.style.top = Math.random() * 80 + "%";
}

function celebrate() {
  document.body.innerHTML = `
    <div style="margin-top:35vh; animation: fadeIn 2s;">
      <h1>I Love You Forever ❤️💍</h1>
      <p>You are my today and all my tomorrows.</p>
    </div>
  `;
}
