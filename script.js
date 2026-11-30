const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");

const message = document.getElementById("message");
const note = document.getElementById("note");

let attempts = 0;

const replies = [
    "Sure ka? Saglit lang naman tayo. 🥺",
    "Hala, ayaw talaga? One hour lang! 😂",
    "Libre ko na motivation, tara na!",
    "Wala nang takas... charot! 😆"
];

// Kapag pinindot ang TAMAD AKO
noBtn.addEventListener("click", function() {

    attempts++;

    if (attempts < 5) {

        message.textContent = replies[attempts - 1];

        noBtn.style.position = "fixed";

        let maxX = window.innerWidth - noBtn.offsetWidth;
        let maxY = window.innerHeight - noBtn.offsetHeight;

        let randomX = Math.random() * maxX;
        let randomY = Math.random() * maxY;

        noBtn.style.left = randomX + "px";
        noBtn.style.top = randomY + "px";

        note.textContent = "Huy, nahuli kita! Try mo ulit. 😜";
 } else {

        message.textContent =
            "Oo na yan boi";

        noBtn.textContent = "wala kana choice";

        noBtn.style.display = "none";

        note.textContent = "Wag na tayo magpapalate😝";

    }

});


// Kapag pinindot ang TARA
yesBtn.addEventListener("click", function() {
    const celebration = document.getElementById("celebration");

    celebration.style.display = "flex";

    message.textContent =
        "YAAAN! Gym date it is! See you! 🏋️‍♀️✨";

    note.textContent =
        "Screenshot mo 'to para may resibo ako. 😂";

    yesBtn.textContent = "Arat naaaa";

    noBtn.style.display = "none";

    const emojis = ["❤️", "🎊", "🤗", "🫶"];

    for (let i = 0; i < 40; i++) {
        const confetti = document.createElement("span");

        confetti.classList.add("confetti");
        confetti.textContent = emojis[
            Math.floor(Math.random() * emojis.length)
        ];

        confetti.style.left = Math.random() * 100 + "vw";
        confetti.style.animationDelay = Math.random() * 2 + "s";

        document.body.appendChild(confetti);

        setTimeout(() => {
            confetti.remove();
        }, 5000);
    }
});

77



