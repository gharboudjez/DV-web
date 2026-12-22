const buttonClassByKey = {
  c: "c",
  k: "k",
  s: "s",
  1: "t1",
  2: "t2",
  3: "t3",
  4: "t4",
};

function animateButton(button) {
  button.classList.add("pressed");
  setTimeout(() => button.classList.remove("pressed"), 100);
}

function animateKey(key) {
  const buttonClass = buttonClassByKey[key];
  if (buttonClass) {
    const button = document.querySelector(`.${buttonClass}`);
    if (button) animateButton(button);
  }
}

document.querySelectorAll(".drum").forEach((button) => {
  button.addEventListener("click", () => {
    animateButton(button);
    const sound = new Audio();
    switch (button.innerHTML) {
      case "c":
        sound.src = "sounds/crash.mp3";
        break;
      case "k":
        sound.src = "sounds/kick-bass.mp3";
        break;
      case "s":
        sound.src = "sounds/snare.mp3";
        break;
      case "t1":
        sound.src = "sounds/tom-1.mp3";
        break;
      case "t2":
        sound.src = "sounds/tom-2.mp3";
        break;
      case "t3":
        sound.src = "sounds/tom-3.mp3";
        break;
      case "t4":
        sound.src = "sounds/tom-4.mp3";
        break;
      default:
        console.log("Unknown button: " + button.innerHTML);
    }
    sound.play();
  });
});
document.addEventListener("keypress", (event) => {
  animateKey(event.key.toLowerCase());
  const sound = new Audio();
  switch (event.key) {
    case "c":
      sound.src = "sounds/crash.mp3";
      break;
    case "k":
      sound.src = "sounds/kick-bass.mp3";
      break;
    case "s":
      sound.src = "sounds/snare.mp3";
      break;
    case "1":
      sound.src = "sounds/tom-1.mp3";
      break;
    case "2":
      sound.src = "sounds/tom-2.mp3";
      break;
    case "3":
      sound.src = "sounds/tom-3.mp3";
      break;
    case "4":
      sound.src = "sounds/tom-4.mp3";
      break;
    default:
      console.log("Unknown key: " + event.key);
  }
  sound.play();
});
