document.querySelectorAll(".drum").forEach((button) => {
  button.addEventListener("click", () => {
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
document.addEventListener("keydown", (event) => {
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
