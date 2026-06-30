window.onload = function () {
  setTimeout(function () {
    document.getElementById("loader").style.display = "none";
  }, 3000);
};

function startJourney() {
  document.querySelector(".hero").style.display = "none";

  document.querySelector(".gallery").classList.remove("hidden");
  document.querySelector(".counter").classList.remove("hidden");
  document.querySelector(".letters").classList.remove("hidden");
  document.querySelector(".final").classList.remove("hidden");

  var music = document.getElementById("bgMusic");

  music.play().catch(() => {});
}

function showFinal() {
  document.getElementById("finalMessage").classList.remove("hidden");
}

function openLetter(el) {
  el.style.background = "#ff69b4";
}