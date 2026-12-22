const sounds = {
  1: { file: "sounds/green.mp3", button: "#green" },
  2: { file: "sounds/red.mp3", button: "#red" },
  3: { file: "sounds/yellow.mp3", button: "#yellow" },
  4: { file: "sounds/blue.mp3", button: "#blue" },
  wrong: { file: "sounds/wrong.mp3" },
};

let gamePattern = [];
let userPattern = [];
let level = 0;
let started = false;
let gameOver = false;
let acceptingInput = false;

function playSound(number) {
  const sound = sounds[number];
  if (!sound) return;

  new Audio(sound.file).play();

  if (sound.button) {
    const $button = $(sound.button);
    $button.addClass("pressed");
    setTimeout(() => $button.removeClass("pressed"), 150);
  }
}

function nextSequence() {
  userPattern = [];
  level += 1;
  $("#level-title").text(`Level ${level}`);

  const nextNumber = String(Math.floor(Math.random() * 4) + 1);
  gamePattern.push(nextNumber);
  playSound(nextNumber);
  acceptingInput = true;
}

function startGame() {
  gamePattern = [];
  userPattern = [];
  level = 0;
  started = true;
  gameOver = false;
  $("body").removeClass("game-over");
  nextSequence();
}

function endGame() {
  started = false;
  gameOver = true;
  acceptingInput = false;
  playSound("wrong");
  $("body").addClass("game-over");
  $("#level-title").text("Game over. Press R to restart.");
  setTimeout(() => $("body").removeClass("game-over"), 200);
}

function handleUserInput(number) {
  if (!started || !acceptingInput) return;

  playSound(number);
  userPattern.push(number);

  const currentIndex = userPattern.length - 1;
  if (userPattern[currentIndex] !== gamePattern[currentIndex]) {
    endGame();
    return;
  }

  if (userPattern.length === gamePattern.length) {
    acceptingInput = false;
    setTimeout(nextSequence, 1000);
  }
}

$(".btn").click((event) => {
  const number = $(event.currentTarget).text().trim();
  handleUserInput(number);
});

$(document).keydown((event) => {
  const key = event.key.toLowerCase();

  if (!started) {
    if (!gameOver && key === "s") startGame();
    if (gameOver && key === "r") startGame();
    return;
  }

  if (/^[1-4]$/.test(key)) handleUserInput(key);
});
