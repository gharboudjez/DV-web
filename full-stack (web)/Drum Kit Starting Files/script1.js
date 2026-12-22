const sounds = {
  c: "sounds/crash.mp3",
  k: "sounds/kick-bass.mp3",
  s: "sounds/snare.mp3",
  t1: "sounds/tom-1.mp3",
  t2: "sounds/tom-2.mp3",
  t3: "sounds/tom-3.mp3",
  t4: "sounds/tom-4.mp3",
};

function playDrum(key) {
  const buttonClass = /^[1-4]$/.test(key) ? `t${key}` : key;
  const sound = sounds[buttonClass];
  if (!sound) return;

  const $button = $(`.${buttonClass}`);
  $button.addClass("pressed");
  setTimeout(() => $button.removeClass("pressed"), 100);
  new Audio(sound).play();
}

$(".drum").click(function () {
  playDrum($(this).text().trim());
});

$(".drum").keydown(function (event) {
  playDrum(event.key.toLowerCase());
});
