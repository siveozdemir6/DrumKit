// Harf -> ses dosyası eşleştirmesi
const soundMap = {
  A: "clap.wav",
  S: "hihat.wav",
  D: "kick.wav",
  F: "openhat.wav",
  G: "boom.wav",
  H: "ride.wav",
  J: "snare.wav",
  K: "tom.wav",
  L: "tink.wav",
};

// Tüm butonları seç
const keys = document.querySelectorAll(".key");

// Bir tuşa basıldığında sesi çalan fonksiyon
function playSound(keyLetter) {
  const upper = keyLetter.toUpperCase();
  const soundFile = soundMap[upper];
  if (!soundFile) return; // eşleşme yoksa çık

  // Ses çal
  const audio = new Audio(soundFile);
  audio.currentTime = 0;
  audio.play();

  // Butona animasyon ekle
  const btn = document.querySelector(`.key[data-key="${upper}"]`);
  if (!btn) return;

  btn.classList.add("active");
  setTimeout(() => btn.classList.remove("active"), 100);
}

// Mouse ile tıklama
keys.forEach((key) => {
  key.addEventListener("click", () => {
    const letter = key.getAttribute("data-key");
    playSound(letter);
  });
});

// Klavye tuş dinleme
window.addEventListener("keydown", (event) => {
  playSound(event.key);
});
