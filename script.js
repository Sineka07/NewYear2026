function celebrate() {
    const msg = document.getElementById("celebrateMsg");

    msg.innerHTML = `
        <h2>🎉 Cheers! 🎉</h2>
        <p>Happy New Year 2026 🥳</p>
        <p>Let’s celebrate with joy and positivity ✨</p>
    `;

    const area = document.getElementById("cheerArea");
    area.innerHTML = "";

    const emojis = ["🎉", "😘", "💛", "🥳", "✨", "🎊", "💖", "🎉", "🥳", "✨", "🎊", "💖", "💕", "💝", "💖", "💗", "💓", "💕", "❤️‍🔥", "❤️", "🩷", "🧡", "💙", "🤍"];

    for (let i = 0; i < 60; i++) {
        const confetti = document.createElement("span");
        confetti.classList.add("confetti");
        confetti.innerText = emojis[Math.floor(Math.random() * emojis.length)];

        confetti.style.left = Math.random() * 100 + "vw";
        confetti.style.animationDelay = Math.random() * 0.5 + "s";

        area.appendChild(confetti);
    }

    // remove after animation
    setTimeout(() => {
        area.innerHTML = "";
    }, 3000);
}

