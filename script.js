/* =====================================================
   EXACTLY 5 PAGES
===================================================== */

const pages = [
    document.getElementById("page1"),
    document.getElementById("page2"),
    document.getElementById("page3"),
    document.getElementById("page4"),
    document.getElementById("page5")
];


let currentPage = 0;


/* =====================================================
   PAGE SWITCH
===================================================== */

function showPage(number) {

    pages.forEach((page, index) => {

        if (!page) return;

        page.classList.toggle(
            "active",
            index === number
        );

    });


    currentPage = number;

}


/* =====================================================
   WAIT
===================================================== */

function wait(ms) {

    return new Promise(
        resolve => setTimeout(
            resolve,
            ms
        )
    );

}


/* =====================================================
   INTRO CARD DELAY
===================================================== */

const introCard =
    document.querySelector(
        ".intro-card"
    );


if (introCard) {

    setTimeout(() => {

        introCard.classList.add(
            "show"
        );

    }, 1800);

}


/* =====================================================
   FALLING DECORATIONS
===================================================== */

const decorationTypes = [

    "✦",
    "✧",
    "◇",
    "♡",
    "💫",
    "🎉",
    "🎊",
    "✨",
    "🎈",
    "💖"

];


const fallingContainer =
    document.getElementById(
        "fallingDecorations"
    );


function createFallingDecoration() {

    if (!fallingContainer) {
        return;
    }


    const item =
        document.createElement(
            "span"
        );


    item.className =
        "falling";


    item.textContent =
        decorationTypes[
            Math.floor(
                Math.random() *
                decorationTypes.length
            )
        ];


    item.style.left =
        Math.random() * 100 + "%";


    item.style.fontSize =
        (
            12 +
            Math.random() * 16
        ) + "px";


    item.style.animationDuration =
        (
            4 +
            Math.random() * 4
        ) + "s";


    item.style.animationDelay =
        (
            Math.random() * .4
        ) + "s";


    fallingContainer.appendChild(
        item
    );


    setTimeout(() => {

        item.remove();

    }, 9000);

}


/* Start a few immediately */

for (
    let i = 0;
    i < 5;
    i++
) {

    setTimeout(
        createFallingDecoration,
        i * 220
    );

}


/* Keep falling */

setInterval(
    createFallingDecoration,
    500
);


/* =====================================================
   READY BUTTON
===================================================== */

const readyButton =
    document.getElementById(
        "readyButton"
    );


if (readyButton) {

    setTimeout(() => {

        readyButton.classList.add(
            "show"
        );

    }, 3200);


    readyButton.addEventListener(
        "click",
        async () => {

            if (
                readyButton.disabled
            ) {
                return;
            }


            readyButton.disabled = true;


            await startCountdown();

        }
    );

}


/* =====================================================
   COUNTDOWN
===================================================== */

const countdownNumber =
    document.getElementById(
        "countdownNumber"
    );


async function startCountdown() {

    showPage(1);


    const numbers = [
        "3",
        "2",
        "1"
    ];


    for (
        const number of numbers
    ) {

        if (!countdownNumber) {
            break;
        }


        countdownNumber.textContent =
            number;


        countdownNumber.classList.remove(
            "count-pop"
        );


        void countdownNumber.offsetWidth;


        countdownNumber.classList.add(
            "count-pop"
        );


        await wait(1000);

    }


    await birthdayReveal();

}


/* =====================================================
   TYPEWRITER
===================================================== */

function typeText(
    element,
    text,
    speed
) {

    return new Promise(
        resolve => {

            if (!element) {

                resolve();

                return;

            }


            let index = 0;


            element.textContent =
                "";


            element.classList.add(
                "typing"
            );


            const interval =
                setInterval(() => {


                    element.textContent +=
                        text[index];


                    index++;


                    if (
                        index >=
                        text.length
                    ) {

                        clearInterval(
                            interval
                        );


                        element.classList.remove(
                            "typing"
                        );


                        resolve();

                    }

                }, speed);

        }
    );

}


/* =====================================================
   BIRTHDAY REVEAL
===================================================== */

async function birthdayReveal() {

    showPage(2);


    const card =
        document.getElementById(
            "birthdayCard"
        );


    const happy =
        document.getElementById(
            "happyText"
        );


    const birthday =
        document.getElementById(
            "birthdayText"
        );


    const name =
        document.getElementById(
            "nameText"
        );


    const nextButton =
        document.getElementById(
            "birthdayNext"
        );


    /* Card */

    await wait(450);


    card.classList.add(
        "visible"
    );


    await wait(500);


    /* Happy */

    await typeText(
        happy,
        "Happy",
        115
    );


    await wait(180);


    /* Birthday */

    await typeText(
        birthday,
        "Birthday",
        100
    );


    await wait(180);


    /* Vaibhavi */

    await typeText(
        name,
        "Vaibhavi",
        105
    );


    /* Suspense */

    await wait(600);


    /* Huge pop */

    createCelebration();


    card.classList.remove(
        "celebrate"
    );


    void card.offsetWidth;


    card.classList.add(
        "celebrate"
    );


    await wait(850);


    /* Photos */

    const photo1 =
        document.querySelector(
            ".photo1"
        );


    const photo2 =
        document.querySelector(
            ".photo2"
        );


    const photo3 =
        document.querySelector(
            ".photo3"
        );


    const photo4 =
        document.querySelector(
            ".photo4"
        );


    if (photo1) {

        photo1.classList.add(
            "show"
        );

    }


    await wait(250);


    if (photo2) {

        photo2.classList.add(
            "show"
        );

    }


    await wait(250);


    if (photo3) {

        photo3.classList.add(
            "show"
        );

    }


    await wait(250);


    if (photo4) {

        photo4.classList.add(
            "show"
        );

    }


    /* Continue button */

    await wait(900);


    if (nextButton) {

        nextButton.classList.add(
            "show"
        );

    }

}


/* =====================================================
   CELEBRATION BURST
===================================================== */

function createCelebration() {

    const oldBurst =
        document.getElementById(
            "celebrationBurst"
        );


    if (oldBurst) {

        oldBurst.remove();

    }


    const burst =
        document.createElement(
            "div"
        );


    burst.id =
        "celebrationBurst";


    const pieces = [

        "🎉",
        "🎊",
        "✨",
        "🎆",
        "💫",
        "🎉",
        "✨",
        "🎊",
        "🎆",
        "💖",
        "✦",
        "💫",
        "🎉",
        "🎊",
        "✨",
        "🎆",
        "💫",
        "✦",
        "🎉",
        "🎊"

    ];


    pieces.forEach(
        (piece, index) => {

            const particle =
                document.createElement(
                    "span"
                );


            particle.className =
                "burst";


            particle.textContent =
                piece;


            const angle =
                (
                    index /
                    pieces.length
                ) *
                Math.PI *
                2
                +
                Math.random() * .45;


            const distance =
                260 +
                Math.random() * 240;


            const x =
                Math.cos(angle) *
                distance;


            const y =
                Math.sin(angle) *
                distance;


            particle.style.setProperty(
                "--x",
                x + "px"
            );


            particle.style.setProperty(
                "--y",
                y + "px"
            );


            burst.appendChild(
                particle
            );

        }
    );


    const page3 =
        document.getElementById(
            "page3"
        );


    if (page3) {

        page3.appendChild(
            burst
        );

    }


    setTimeout(() => {

        burst.remove();

    }, 1900);

}


/* =====================================================
   PAGE 3 → PAGE 4
===================================================== */

const birthdayNext =
    document.getElementById(
        "birthdayNext"
    );


if (birthdayNext) {

    birthdayNext.addEventListener(
        "click",
        () => {

            showPage(3);


            /*
               Reset gaming photo
            */

            const gamePhoto =
                document.querySelector(
                    ".game-photo"
                );


            if (gamePhoto) {

                gamePhoto.classList.remove(
                    "photo-show"
                );

            }


            /*
               Photo appears after 1.8 sec
            */

            setTimeout(() => {

                if (
                    currentPage !== 3
                ) {
                    return;
                }


                if (gamePhoto) {

                    gamePhoto.classList.add(
                        "photo-show"
                    );

                }

            }, 1800);


            /*
               Hide Last thing button
               initially
            */

            const messageNext =
                document.getElementById(
                    "messageNext"
                );


            if (messageNext) {

                messageNext.classList.remove(
                    "show"
                );

            }


            /*
               Let her read everything
               for 10 seconds
            */

            setTimeout(() => {

                if (
                    currentPage !== 3
                ) {
                    return;
                }


                if (messageNext) {

                    messageNext.classList.add(
                        "show"
                    );

                }

            }, 5000);

        }
    );

}


/* =====================================================
   POSITIVE MESSAGE ROTATION
===================================================== */

const messages =
    document.querySelectorAll(
        ".message"
    );


const messageDots =
    document.querySelectorAll(
        ".message-dot"
    );


let messageIndex = 0;


function nextMessage() {

    if (!messages.length) {
        return;
    }


    messages[
        messageIndex
    ].classList.remove(
        "active"
    );


    if (
        messageDots[messageIndex]
    ) {

        messageDots[
            messageIndex
        ].classList.remove(
            "active"
        );

    }


    messageIndex++;


    if (
        messageIndex >=
        messages.length
    ) {

        messageIndex = 0;

    }


    messages[
        messageIndex
    ].classList.add(
        "active"
    );


    if (
        messageDots[messageIndex]
    ) {

        messageDots[
            messageIndex
        ].classList.add(
            "active"
        );

    }

}


setInterval(
    nextMessage,
    3500
);


/* =====================================================
   PAGE 4 → PAGE 5
===================================================== */

const messageNext =
    document.getElementById(
        "messageNext"
    );


if (messageNext) {

    messageNext.addEventListener(
        "click",
        () => {

            showPage(4);

        }
    );

}


/* =====================================================
   START
===================================================== */

showPage(0);