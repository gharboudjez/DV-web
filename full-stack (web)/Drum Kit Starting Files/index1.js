const sounds = {
  c: "sounds/crash.mp3",
  k: "sounds/kick-bass.mp3",
  s: "sounds/snare.mp3",
  1: "sounds/tom-1.mp3",
  2: "sounds/tom-2.mp3",
  3: "sounds/tom-3.mp3",
  4: "sounds/tom-4.mp3",
};

const buttonClassByKey = {
  c: "c",
  k: "k",
  s: "s",
  1: "t1",
  2: "t2",
  3: "t3",
  4: "t4",
};

const buttonKeyByClass = {
  c: "c",
  k: "k",
  s: "s",
  t1: "1",
  t2: "2",
  t3: "3",
  t4: "4",
};

function animateButton($button) {
  $button.addClass("pressed");
  setTimeout(() => $button.removeClass("pressed"), 100);
}

function animateKey(key) {
  const buttonClass = buttonClassByKey[key];
  if (buttonClass) {
    animateButton($(`.${buttonClass}`));
  }
}

function playSound(key) {
  const file = sounds[key];
  if (file) new Audio(file).play();
}

$(document).ready(function () {
  $(".drum").on("click", function () {
    const $button = $(this);
    const buttonClass = $button.text().trim();
    const key = buttonKeyByClass[buttonClass];

    animateButton($button);
    playSound(key);
  });

  $(document).on("keydown", function (event) {
    const key = event.key.toLowerCase();
    animateKey(key);
    playSound(key);
  });
});
