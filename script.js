
const envelope = document.getElementById("envelope");
const openBtn = document.getElementById("openBtn");
const message = document.getElementById("message");

let opened = false;

openBtn.addEventListener("click", () => {
    if (opened) return;

    opened = true;

    envelope.classList.add("open");
    openBtn.textContent = "مفاجأة ليك يا حمودي ❤️";

    setTimeout(() => {
        message.classList.add("show");
        openBtn.style.display = "none";
        createHearts(35);
    }, 1100);
});

function createHearts(number) {
    const container = document.getElementById("hearts");

    for (let i = 0; i < number; i++) {
        const heart = document.createElement("div");

        heart.className = "floating-heart";
        heart.textContent = ["❤️", "💕", "💗", "💖", "♡"][
            Math.floor(Math.random() * 5)
        ];

        heart.style.left = Math.random() * 100 + "vw";
        heart.style.fontSize = (15 + Math.random() * 25) + "px";
        heart.style.animationDuration = (3 + Math.random() * 4) + "s";

        container.appendChild(heart);

        setTimeout(() => heart.remove(), 7000);
    }
}
