
// Mengambil tombol dan elemen HTML
const yesButton = document.getElementById("yes");
const noButton = document.getElementById("no");
const result = document.getElementById("result");

// Fungsi tombol ENGGAK agar kabur
function moveButton() {
    const maxX = window.innerWidth - noButton.offsetWidth - 20;
    const maxY = window.innerHeight - noButton.offsetHeight - 20;

    const x = Math.max(10, Math.random() * maxX);
    const y = Math.max(10, Math.random() * maxY);

    noButton.style.position = "fixed";
    noButton.style.left = x + "px";
    noButton.style.top = y + "px";
}

// Ketika mouse mendekati tombol ENGGAK
noButton.addEventListener("mouseenter", moveButton);

// Ketika disentuh di HP
noButton.addEventListener("touchstart", function(event) {
    event.preventDefault();
    moveButton();
});

// Ketika tombol ENGGAK diklik
noButton.addEventListener("click", moveButton);

// Ketika tombol MAU diklik
yesButton.addEventListener("click", function() {

    document.querySelector(".buttons").style.display = "none";

    document.querySelector("h1").innerHTML = "KAMU MILIKKU! ❤️";

    document.querySelector(".container > p").style.display = "none";

    result.style.display = "block";

    // Animasi hati tambahan
    for (let i = 0; i < 30; i++) {
        createHeart();
    }

});

// Membuat animasi hati
function createHeart() {

    const heart = document.createElement("div");

    heart.className = "floating-heart";
    heart.innerHTML = "❤️";

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (15 + Math.random() * 25) + "px";
    heart.style.animationDuration = (3 + Math.random() * 4) + "s";

    document.body.appendChild(heart);

    setTimeout(function() {
        heart.remove();
    }, 7000);
}

// Hati muncul terus-menerus
setInterval(createHeart, 600);
yesButton.addEventListener("click", function () {
  const nomorWA = "6285814712056";
  const pesan = "aku mau jadi milikmu selamanya";
  const urlWA = `https://wa.me/${nomorWA}?text=${encodeURIComponent(pesan)}`;

  window.location.href = urlWA;
});


