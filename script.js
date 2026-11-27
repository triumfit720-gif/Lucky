const wheel = document.getElementById("wheel");
const result = document.getElementById("result");
const spinBtn = document.getElementById("spinBtn");

let currentRotation = 0;
let spinning = false;

// រង្វាន់ដែលអាចឈ្នះបាន
const winningPrizes = [

{ name: "SmartPhone ", angle:315}


];

function spinWheel() {

if (spinning) return;

spinning = true;
spinBtn.disabled = true;

result.innerText = "កំពុងបង្វិល...";

// ជ្រើសរើសរង្វាន់ចៃដន្យ
const index = Math.floor(
    Math.random() * winningPrizes.length
);

const winner = winningPrizes[index];

// បង្វិល 5 ជុំ និងឈប់តាមរង្វាន់
const extraRotation = 360 * 5;

currentRotation += extraRotation +
    (360 - (currentRotation % 360) +
    (360 - winner.angle)) % 360;

wheel.style.transform =
    `rotate(${currentRotation}deg)`;

setTimeout(() => {

    result.innerText =
        "🎉 អ្នកឈ្នះគឺ: " + winner.name;

    spinning = false;
    spinBtn.disabled = false;

}, 5100);
}