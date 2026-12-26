const ageDigits = [...document.querySelectorAll(".age-digit")];
const ageConfirmation = document.querySelector("#ageConfirmation");
const confirmAgeButton = document.querySelector("#confirmAge");
const retryAgeButton = document.querySelector("#retryAge");
const ageAudio = new Audio("../audio/tuoi-web.mp3");
const expectedAge = "1999";

ageAudio.preload = "auto";

ageDigits.forEach((input, index) => {
  input.addEventListener("input", () => {
    if (!input.value) return;

    input.value = expectedAge[index];
    if (index < ageDigits.length - 1) {
      ageDigits[index + 1].focus();
      return;
    }

    ageConfirmation.classList.remove("hidden");
    ageAudio.pause();
    ageAudio.currentTime = 0;
    ageAudio.play().catch((error) => {
      console.error("Không thể phát âm thanh tuổi:", error);
    });
    confirmAgeButton.focus();
  });
});

confirmAgeButton.addEventListener("click", () => {
  window.location.href = "age-complete.html";
});

retryAgeButton.addEventListener("click", () => {
  ageConfirmation.classList.add("hidden");
  ageDigits.forEach((input) => {
    input.value = "";
  });
  ageDigits[0].focus();
});
