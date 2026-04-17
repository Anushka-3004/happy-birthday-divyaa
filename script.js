// Typing Effect
let text = "Happy Birthday Divya ❤️";
let i = 0;

function typeEffect() {
  if (i < text.length) {
    document.getElementById("typing").innerHTML += text.charAt(i);
    i++;
    setTimeout(typeEffect, 100);
  }
}

// Password Check
function checkPass() {
  let p = document.getElementById("pass").value;

  if (p === "divyabhartisingh") {
    document.getElementById("passwordScreen").style.display = "none";
    document.getElementById("main").style.display = "block";

    typeEffect();
    startSlideshow();
  } else {
    alert("Wrong Password 😒");
  }
}

// Music
function playMusic() {
  document.getElementById("music").play();
}

// Slideshow
let images = [
  "c:\Users\win 10\Downloads\assets\images\img1.jpg",
  "c:\Users\win 10\Downloads\assets\images\img2.jpg",
  "c:\Users\win 10\Downloads\assets\images\img3.jpg",
  "c:\Users\win 10\Downloads\assets\images\img4.jpg",
  "c:\Users\win 10\Downloads\assets\images\img5.jpg"
];

let index = 0;

function startSlideshow() {
  document.getElementById("slide").src = images[0];

  setInterval(() => {
    index = (index + 1) % images.length;
    document.getElementById("slide").src = images[index];
  }, 2000);
}

// Letter pages
let pages = [
  "You are the most special person in my life 💖",
  "Every moment with you feels like magic ✨",
  "I promise I will always be there for you 🤍",
  "Happy Birthday once again 🎂"
];

let pIndex = 0;

function startLetter() {
  document.getElementById("letter").style.display = "block";
  document.getElementById("letterText").innerHTML = pages[pIndex];
}

function nextPage() {
  pIndex++;

  if (pIndex < pages.length) {
    document.getElementById("letterText").innerHTML = pages[pIndex];
  } else {
    document.getElementById("blast").style.display = "block";
  }
}