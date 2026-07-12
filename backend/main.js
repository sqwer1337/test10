const video = document.getElementById("video");
const progress = document.querySelector(".time-line-progress");
const iconStop = document.querySelector(".icon-stop");

// Клик по видео
video.addEventListener("click", () => {
    if (video.paused) {
        video.play();
    } else {
        video.pause();
    }
});

// Когда видео остановилось
video.addEventListener("pause", () => {
    iconStop.classList.add("show");
});

// Когда видео продолжило играть
video.addEventListener("play", () => {
    iconStop.classList.remove("show");
});

// Обновление прогресса
video.addEventListener("timeupdate", () => {
    const percent = (video.currentTime / video.duration) * 100;
    progress.style.width = percent + "%";
});