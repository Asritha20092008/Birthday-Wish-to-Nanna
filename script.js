
// SELECT ELEMENTS

const envelope = document.getElementById("envelope");

const openBtn = document.getElementById("openBtn");

const confettiBtn = document.getElementById("confettiBtn");

const message = document.getElementById("message");

const particleContainer = document.getElementById("particles");


// PERSONAL MESSAGE FROM DAUGHTER

const birthdayMessage = `Words will never be enough to express how much you mean to me.

You are not just my father; you are my first hero, my biggest strength, my greatest inspiration and my forever support system.

As your daughter, I feel incredibly blessed to have you in my life. Every sacrifice you have made, every lesson you have taught me and every time you stood beside me has shaped the person I am today.

I may not express it every day, and sometimes I may not say thank you enough, but please know that behind every dream I chase is the strength and encouragement you have given me.

No matter how old I grow or how far life takes me, I will always be your little girl. I hope one day I can make you as proud of me as I am proud to call you my father.

My biggest wish is to see you healthy, happy and smiling always. You deserve all the beautiful things life has to offer.

Happy Birthday, Dad! You will always be my first love, my forever hero and my safest place. ❤️`;


// TYPING ANIMATION

function typeMessage() {

    let index = 0;

    message.textContent = "";

    const typing = setInterval(() => {

        if (index < birthdayMessage.length) {

            message.textContent += birthdayMessage.charAt(index);

            index++;

        } else {

            clearInterval(typing);

        }

    }, 35);

}


// OPEN BIRTHDAY CARD

let opened = false;

function openCard() {

    if (opened) return;

    opened = true;

    envelope.classList.add("open");

    openBtn.textContent = "Your Surprise Is Opened ❤️";

    typeMessage();

    celebrate();

}

openBtn.addEventListener("click", openCard);

envelope.addEventListener("click", openCard);


// FLOATING GOLDEN PARTICLES

for (let i = 0; i < 50; i++) {

    const particle = document.createElement("div");

    particle.className = "particle";

    particle.style.left = Math.random() * 100 + "%";

    particle.style.top = Math.random() * 100 + "%";

    particle.style.animationDelay =
        Math.random() * 7 + "s";

    particleContainer.appendChild(particle);

}


// CONFETTI CELEBRATION

function celebrate() {

    const colors = [
        "#f4d58c",
        "#e8b65b",
        "#ffffff",
        "#7cc9bd",
        "#d98aa8"
    ];

    for (let i = 0; i < 120; i++) {

        const piece = document.createElement("div");

        piece.className = "confetti";

        piece.style.left = Math.random() * 100 + "vw";

        piece.style.backgroundColor =
            colors[Math.floor(Math.random() * colors.length)];

        piece.style.animationDelay =
            Math.random() * 2 + "s";

        document.body.appendChild(piece);

        setTimeout(() => {

            piece.remove();

        }, 5000);

    }

}


// CELEBRATE BUTTON

confettiBtn.addEventListener("click", celebrate);
