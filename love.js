const questionContainer = document.querySelector(".question-container");
const resultContainer = document.querySelector(".result-container");
const gifResult = document.querySelector(".gif-result");
const heartLoader = document.querySelector(".cssload-main");
const yesBtn = document.querySelector(".js-yes-btn");
const noBtn = document.querySelector(".js-no-btn");

// /change the postion of no button
noBtn.addEventListener("mouseover", () => {
  const newX = Math.floor(Math.random() * questionContainer.offsetWidth);
  const newY = Math.floor(Math.random() * questionContainer.offsetWidth);

  noBtn.style.left = `${newX}px`;
  noBtn.style.top = `${newY}px`;
});

// yes button functionality

yesBtn.addEventListener("click", () => {
  questionContainer.style.display = "none";
  heartLoader.style.display = "inherit";

  const timeoutId = setTimeout(() => {
    heartLoader.style.display = "none";
    resultContainer.style.display = "inherit";
    gifResult.play();
  }, 3000);
});


function hearts(e) {
  const emojis = ["💖","💕","💋","❤️","💗","muah","ich liebe dich","kiss"];
  const heart = document.createElement("span");

  heart.textContent = emojis[Math.floor(Math.random() * emojis.length)];
  heart.style.position = "fixed";
  heart.style.left = e.clientX + "px";
  heart.style.top = e.clientY + "px";
  heart.style.fontSize = "24px";
  heart.style.pointerEvents = "none";
  heart.style.transition = "transform 1.2s ease, opacity 1.2s";
  heart.style.opacity = "1";

  document.body.appendChild(heart);

  requestAnimationFrame(() => {
    heart.style.transform = "translateY(-80px) scale(1.5)";
    heart.style.opacity = "0";
  });

  setTimeout(() => heart.remove(), 1200);}


  function loveWave(e) {
  const wave = document.createElement("span");

  wave.style.position = "fixed";
  wave.style.left = e.clientX + "px";
  wave.style.top = e.clientY + "px";
  wave.style.width = "20px";
  wave.style.height = "20px";
  wave.style.borderRadius = "50%";
  wave.style.border = "2px solid pink";
  wave.style.pointerEvents = "none";
  wave.style.transform = "translate(-50%, -50%) scale(1)";
  wave.style.opacity = "0.8";
  wave.style.transition = "transform 0.8s ease, opacity 0.8s ease";

  document.body.appendChild(wave);

  requestAnimationFrame(() => {
    wave.style.transform = "translate(-50%, -50%) scale(8)";
    wave.style.opacity = "0";
  });

  setTimeout(() => wave.remove(), 800);
  if (!document.getElementById("loveInput")) {
    const input = document.createElement("input");
    input.id = "loveInput";
    input.placeholder = "Write something sweet… 💖";

    input.style.position = "fixed";
    input.style.bottom = "30px";
    input.style.left = "50%";
    input.style.transform = "translateX(-50%)";
    input.style.padding = "12px 18px";
    input.style.borderRadius = "20px";
    input.style.border = "2px solid pink";
    input.style.outline = "none";
    input.style.fontSize = "16px";
    input.style.opacity = "0";
    input.style.transition = "opacity 0.5s ease";

    document.body.appendChild(input);

    setTimeout(() => {
      input.style.opacity = "1";
      input.focus();
    }, 300);
  }
}

function magic() {
  const colors = ["#ff9ecf", "#ff6fa1", "#ffb6d9", "#ff80aa", "#ff4d85"];
  
  function createHeart() {
    const heart = document.createElement("span");
    heart.textContent = "💖";
    
    const size = Math.random() * 20 + 15; // 15px to 35px
    heart.style.position = "fixed";
    heart.style.left = Math.random() * window.innerWidth + "px";
    heart.style.top = Math.random() * window.innerHeight + "px";
    heart.style.fontSize = size + "px";
    heart.style.opacity = Math.random() * 0.5 + 0.5; // 0.5 to 1
    heart.style.pointerEvents = "none";
    heart.style.color = colors[Math.floor(Math.random() * colors.length)];
    heart.style.transition = "transform 5s linear, opacity 5s linear";

    document.body.appendChild(heart);

    // Floating animation
    requestAnimationFrame(() => {
      const xMove = (Math.random() - 0.5) * 200; // left/right drift
      const yMove = -window.innerHeight - size;   // float up
      heart.style.transform = `translate(${xMove}px, ${yMove}px)`;
      heart.style.opacity = "0";
    });

    setTimeout(() => heart.remove(), 5000);
  }

  // Create hearts every 300ms
  setInterval(createHeart, 300);
}

function music(){
  const audio = document.getElementById("aa"); // your <audio> element

audio.src = "rose.mp3";  // set the file
audio.loop = true;             // optional, repeat forever
audio.volume = 0.4;            // optional, soft volume

audio.play()                     // play returns a Promise
  .then(() => console.log("Music started 🎵"))
  .catch(err => console.log("Music blocked until user clicks"));

}