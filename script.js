const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const question = document.getElementById("question");

const messages = [
    "Are you sure?",
    "Really sure??",
    "Think again!",
    "Last chance!",
    "Surely not?",
    "You're breaking my heart ;(",
    "Don't do this!",
    "I'm gonna cry...",
    "You're misclicking, right?",
    "plssyy plss",
    "plss press yess"
];

let messageIndex = 0;

noBtn.addEventListener("mouseover", () => {
    // Change to fixed so it can move relative to the whole screen
    noBtn.style.position = "fixed";

    // Calculate new coordinates
    const x = Math.random() * (window.innerWidth - noBtn.offsetWidth);
    const y = Math.random() * (window.innerHeight - noBtn.offsetHeight);

    noBtn.style.left = `${x}px`;
    noBtn.style.top = `${y}px`;

    // Update text
    noBtn.innerText = messages[messageIndex];
    messageIndex = (messageIndex + 1) % messages.length;

    // Make Yes button grow
    const currentSize = parseFloat(window.getComputedStyle(yesBtn).fontSize);
    yesBtn.style.fontSize = (currentSize + 5) + "px";
    yesBtn.style.padding = (parseFloat(window.getComputedStyle(yesBtn).padding) + 2) + "px";
});

yesBtn.addEventListener("click", () => {
    question.innerHTML = "Told ya you're gonna say yes 🥰❤️";

    // Hide buttons
    noBtn.style.display = "none";
    yesBtn.style.display = "none";

    // Launch Confetti Loop
    const duration = 5 * 1000;
    const end = Date.now() + duration;

    (function frame() {
        confetti({
            particleCount: 3,
            angle: 60,
            spread: 55,
            origin: { x: 0 },
            colors: ['#ff4d4d', '#ffffff']
        });
        confetti({
            particleCount: 3,
            angle: 120,
            spread: 55,
            origin: { x: 1 },
            colors: ['#ff4d4d', '#ffffff']
        });

        if (Date.now() < end) {
            requestAnimationFrame(frame);
        }
    }());
});