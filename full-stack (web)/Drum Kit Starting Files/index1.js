const sounds = {
  c: "sounds/crash.mp3",
  k: "sounds/kick-bass.mp3",
  s: "sounds/snare.mp3",
  t1: "sounds/tom-1.mp3",
  t2: "sounds/tom-2.mp3",
  t3: "sounds/tom-3.mp3",
  t4: "sounds/tom-4.mp3",
  1: "sounds/tom-1.mp3",
  2: "sounds/tom-2.mp3",
  3: "sounds/tom-3.mp3",
  4: "sounds/tom-4.mp3",
};

function playSound(key) {
  const file = sounds[key];
  if (file) new Audio(file).play();
}

document.querySelectorAll(".drum").forEach((button) => {
  button.addEventListener("click", () => playSound(button.textContent.trim()));
});

document.addEventListener("keydown", (event) => {
  if (!event.repeat) playSound(event.key.toLowerCase());
});
