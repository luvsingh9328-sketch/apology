// =====================================================
// SORRY WEBSITE — CLEAN SCRIPT
// =====================================================

// =====================================================
// ENTER BUTTON — DISAPPEAR → ROSES → NEXT PAGE 🌹
// =====================================================

const enterBtn = document.getElementById("enterBtn");

if (enterBtn) {

    enterBtn.addEventListener("click", async () => {

        // ============================================
        // MAKE ENTER DISAPPEAR FIRST
        // ============================================

        enterBtn.style.transition =
            "opacity 0.6s ease, transform 0.6s ease";

        enterBtn.style.opacity = "0";
        enterBtn.style.transform = "scale(0.7)";
        enterBtn.style.pointerEvents = "none";


        // ============================================
        // START MUSIC
        // ============================================

        const music =
            document.getElementById("backgroundMusic");

        if (music) {

            music.volume = 0.5;

            try {

                await music.play();

                sessionStorage.setItem(
                    "musicStarted",
                    "true"
                );

                sessionStorage.setItem(
                    "musicTime",
                    music.currentTime
                );

            } catch (error) {

                console.log(
                    "Music could not start:",
                    error
                );

            }

        }


        // ============================================
        // WAIT A LITTLE AFTER ENTER DISAPPEARS
        // ============================================

        setTimeout(() => {

            let rosesCreated = 0;

            // ========================================
            // SLOWLY CREATE ROSES 🌹
            // ========================================

            const roseInterval = setInterval(() => {

                createFallingRose();

                rosesCreated++;

                if (rosesCreated >= 45) {

                    clearInterval(roseInterval);

                }

            }, 180);


            // ========================================
            // AFTER ROSE SCENE → NEXT PAGE
            // ========================================

            setTimeout(() => {

                document.body.style.transition =
                    "opacity 0.5s ease";

                document.body.style.opacity = "0";


                setTimeout(() => {

                    window.location.href =
                        "sorry.html";

                }, 500);

            }, 6500);


        }, 700);

    });

}


// =====================================================
// FALLING ROSE FUNCTION
// =====================================================

function createFallingRose() {

    const rose =
        document.createElement("div");

    rose.className =
        "falling-rose";

    rose.textContent = "🌹";


    // Random horizontal position
    rose.style.left =
        Math.random() * 100 + "vw";


    // Random size
    const size =
        20 + Math.random() * 25;

    rose.style.fontSize =
        size + "px";


    // Random animation duration
    const duration =
        6 + Math.random() * 4;

    rose.style.animationDuration =
        duration + "s";


    // Random delay
    rose.style.animationDelay =
        Math.random() * 0.8 + "s";


    document.body.appendChild(rose);


    // Remove after animation
    setTimeout(() => {

        rose.remove();

    }, (duration + 3) * 1000);

}

// =====================================================
// NAME REVEAL
// =====================================================

const typingName = document.getElementById("typingName");

if (typingName) {

    const name = "MADAM JII.....😭😭";

    let i = 0;

    function typeName() {

        if (i < name.length) {

            typingName.textContent += name.charAt(i);

            i++;

            setTimeout(typeName, 150);

        }

    }

    setTimeout(typeName, 1800);
}

// =====================================================
// THERE'S MORE BUTTON
// =====================================================

const continueBtn =
    document.getElementById("continueBtn");

if (continueBtn) {

    continueBtn.addEventListener("click", () => {

        goToPage("apology.html");

    });

}


// =====================================================
// NEXT APOLOGY BUTTON
// =====================================================

const nextApologyBtn =
    document.getElementById("nextApologyBtn");

if (nextApologyBtn) {

    nextApologyBtn.addEventListener("click", () => {

        goToPage("cat2.html");

    });

}
// =====================================================
// PAGE TRANSITIONS
// =====================================================

function goToPage(page) {
    document.body.style.transition = "opacity 0.6s ease";
    document.body.style.opacity = "0";

    setTimeout(() => {
        window.location.href = page;
    }, 600);
}


/// =====================================================
// CAT 2 — EXCUSES
// =====================================================

const excuseButtons =
    document.querySelectorAll(".excuseBtn");

const excuseMessage =
    document.getElementById("excuseMessage");

const secretBtn =
    document.getElementById("secretBtn");

const secretSurprise =
    document.getElementById("secretSurprise");

let excusesCompleted = 0;


excuseButtons.forEach((button) => {

    button.addEventListener("click", () => {

        // Don't count the same excuse twice
        if (button.dataset.clicked === "true") {
            return;
        }

        button.dataset.clicked = "true";

        excusesCompleted++;

        // Get the message stored on this button
        const message =
            button.dataset.message;

        // Show the message
        if (excuseMessage) {

            excuseMessage.textContent =
                message;

            excuseMessage.style.display =
                "block";

        }

        // Change button appearance/text
        button.classList.add("clicked");

        button.textContent = "✓ Got it";


        // Unlock secret button after all 3
        if (
            excusesCompleted ===
            excuseButtons.length
        ) {

            if (secretBtn) {

                secretBtn.style.display =
                    "inline-block";

                secretBtn.classList.add(
                    "secretReady"
                );

            }

        }

    });

});

// Secret button
if (secretBtn) {

    secretBtn.addEventListener("click", () => {

        secretBtn.classList.add("secretShake");

        setTimeout(() => {

            secretBtn.style.display = "none";

            if (secretSurprise) {
                secretSurprise.style.display = "block";

                secretSurprise.scrollIntoView({
                    behavior: "smooth",
                    block: "center"
                });
            }

        }, 600);

    });

}


// =====================================================
// SECRET HEART HUNT
// =====================================================

const hiddenHearts =
    document.querySelectorAll(".hiddenHeart");

const heartCounter =
    document.getElementById("heartCounter");

const secretUnlocked =
    document.getElementById("secretUnlocked");

const openSecretBtn =
    document.getElementById("openSecretBtn");

let heartsFound = 0;


hiddenHearts.forEach((heart) => {

    heart.addEventListener("click", () => {

        if (heart.dataset.found === "true") {
            return;
        }

        heart.dataset.found = "true";

        heartsFound++;

        heart.style.display = "none";


        if (heartCounter) {

            heartCounter.textContent =
                "Hearts found: " +
                heartsFound +
                " / 3";

        }


        // All hearts found
        if (heartsFound >= 3) {

            setTimeout(() => {

                if (heartCounter) {
                    heartCounter.style.display = "none";
                }


                const lockEmoji =
                    document.querySelector(".lockEmoji");

                if (lockEmoji) {
                    lockEmoji.textContent = "🔓";
                }


                const secretTitle =
                    document.querySelector(
                        "#secretSurprise > h2"
                    );

                if (secretTitle) {
                    secretTitle.textContent =
                        "SECRET UNLOCKED!";
                }


                const secretText =
                    document.querySelector(
                        "#secretSurprise > p"
                    );

                if (secretText) {
                    secretText.style.display = "none";
                }


                if (secretUnlocked) {
                    secretUnlocked.style.display = "block";

                    secretUnlocked.scrollIntoView({
                        behavior: "smooth",
                        block: "center"
                    });
                }

            }, 500);

        }

    });

});


// Open secret → Memory Box
if (openSecretBtn) {

    openSecretBtn.addEventListener("click", () => {

        goToPage("memory.html");

    });

}


// =====================================================
// MEMORY BOX
// =====================================================

const openBoxBtn =
    document.getElementById("openBoxBtn");

const memoryCards =
    document.getElementById("memoryCards");

const finalMemory =
    document.getElementById("finalMemory");

const memoryNextBtn =
    document.getElementById("memoryNextBtn");

const apologyReveal =
    document.getElementById("apologyReveal");


if (openBoxBtn && memoryCards) {

    openBoxBtn.addEventListener("click", () => {

        openBoxBtn.style.display = "none";

        memoryCards.style.display = "block";


        const firstCard =
            document.getElementById("card1");

        if (firstCard) {

            firstCard.style.display = "block";
            firstCard.classList.add("active-card");

        }

    });

}


// =====================================================
// MEMORY CARD → SHOW PHOTO
// =====================================================

const cardNextButtons =
    document.querySelectorAll(".cardNextBtn");


cardNextButtons.forEach((button) => {

    button.addEventListener("click", () => {

        const card =
            button.closest(".memory-card");

        if (!card) return;


        const photo =
            card.querySelector(".memory-photo");


        // If this card has a photo,
        // reveal it first.
        if (photo) {

            photo.style.display = "block";

            button.style.display = "none";

            memoryEmojiBurst(card);

            return;

        }


        // Otherwise go directly
        // to the next card.
        moveToNextMemory(button);

    });

});


// =====================================================
// PHOTO NEXT BUTTON
// =====================================================

const photoNextButtons =
    document.querySelectorAll(".photoNextBtn");


photoNextButtons.forEach((button) => {

    button.addEventListener("click", () => {

        moveToNextMemory(button);

    });

});


// =====================================================
// MOVE TO NEXT MEMORY
// ==/===================================================

function moveToNextMemory(button) {

    const currentCard =
        button.closest(".memory-card");

    if (!currentCard) return;


    const nextCardId =
        button.dataset.next;


    currentCard.style.display = "none";

    currentCard.classList.remove("active-card");


    // Final memory
    if (nextCardId === "final") {

        if (finalMemory) {

            finalMemory.style.display = "block";

            finalMemory.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });

        }

        return;

    }


    // Next card
    const nextCard =
        document.getElementById(nextCardId);


    if (nextCard) {

        nextCard.style.display = "block";

        nextCard.classList.add("active-card");

        nextCard.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    }

}


// =====================================================
// SHOW ME → APOLOGY
// =====================================================

if (memoryNextBtn) {

    memoryNextBtn.addEventListener("click", () => {

        memoryNextBtn.style.display = "none";

        if (apologyReveal) {

            apologyReveal.style.display = "block";

            // FORCE the forgive button to appear
            const forgiveButton =
                document.getElementById("forgiveBtn");

            if (forgiveButton) {

                forgiveButton.style.display = "inline-block";
                forgiveButton.style.visibility = "visible";
                forgiveButton.style.opacity = "1";
                forgiveButton.style.position = "relative";
                forgiveButton.style.zIndex = "20";

            }

            setTimeout(() => {

                apologyReveal.scrollIntoView({
                    behavior: "smooth",
                    block: "center"
                });

            }, 150);

        }

    });

}


// =====================================================
// 🥺 CAN WE BE OKAY BUTTON
// =====================================================

const forgiveBtn =
    document.getElementById("forgiveBtn");

const finalSurprise =
    document.getElementById("finalSurprise");

if (forgiveBtn) {

    // Make sure the button is visible
    forgiveBtn.style.display = "inline-block";
    forgiveBtn.style.visibility = "visible";
    forgiveBtn.style.opacity = "1";

    forgiveBtn.addEventListener("click", () => {

        forgiveBtn.style.display = "none";

        if (finalSurprise) {

            finalSurprise.style.display = "block";

            finalSurprise.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });

        }

        createFinalHearts();

    });

}


// =====================================================
// FINAL SURPRISE → FINAL PAGE
// =====================================================

const openFinalBtn =
    document.getElementById("openFinalBtn");


if (openFinalBtn) {

    openFinalBtn.addEventListener("click", () => {

        goToPage("final.html");

    });

}


// =====================================================
// MUSIC SYSTEM
// =====================================================

const pageMusic =
    document.getElementById("backgroundMusic");

const musicToggle =
    document.getElementById("musicToggle");

const musicStatus =
    document.getElementById("musicStatus");


const MUSIC_STARTED_KEY =
    "musicStarted";

const MUSIC_TIME_KEY =
    "musicTime";


// =====================================================
// RESTORE MUSIC BETWEEN PAGES
// =====================================================

if (pageMusic) {

    pageMusic.volume = 0.5;

    const musicStarted =
        sessionStorage.getItem(MUSIC_STARTED_KEY);

    const savedTime =
        parseFloat(
            sessionStorage.getItem(MUSIC_TIME_KEY)
        );

    if (musicStarted === "true") {

        if (!isNaN(savedTime)) {
            pageMusic.currentTime = savedTime;
        }

        // Try immediately
        pageMusic.play().catch(() => {

            // If browser blocks autoplay,
            // start after the first user interaction
            const startMusic = () => {

                pageMusic.play()
                    .then(() => {
                        sessionStorage.setItem(
                            MUSIC_STARTED_KEY,
                            "true"
                        );
                    })
                    .catch(() => {});

                document.removeEventListener(
                    "click",
                    startMusic
                );

            };

            document.addEventListener(
                "click",
                startMusic,
                { once: true }
            );

        });

    }

}


// Save music position
if (pageMusic) {

    pageMusic.addEventListener(
        "timeupdate",
        () => {

            sessionStorage.setItem(
                MUSIC_TIME_KEY,
                pageMusic.currentTime
            );

        }
    );

}


// Save before leaving
function saveMusicPosition() {

    if (!pageMusic) return;

    sessionStorage.setItem(
        MUSIC_TIME_KEY,
        pageMusic.currentTime
    );

}


// Music button
if (musicToggle && pageMusic) {

    musicToggle.addEventListener(
        "click",
        async () => {

            if (pageMusic.paused) {

                try {

                    await pageMusic.play();

                    sessionStorage.setItem(
                        MUSIC_STARTED_KEY,
                        "true"
                    );

                    saveMusicPosition();

                } catch (error) {

                    console.log(
                        "Music could not play:",
                        error
                    );

                }

            } else {

                saveMusicPosition();

                pageMusic.pause();

                sessionStorage.setItem(
                    MUSIC_STARTED_KEY,
                    "false"
                );

            }

            updateMusicButton();

        }
    );

}


// Update music button
function updateMusicButton() {

    if (!musicToggle || !pageMusic) {
        return;
    }


    if (pageMusic.paused) {

        musicToggle.textContent = "▶️";


        if (musicStatus) {
            musicStatus.textContent = "Music";
        }

    } else {

        musicToggle.textContent = "⏸️";


        if (musicStatus) {
            musicStatus.textContent = "Playing";
        }

    }

}


if (pageMusic) {

    pageMusic.addEventListener(
        "play",
        updateMusicButton
    );

    pageMusic.addEventListener(
        "pause",
        updateMusicButton
    );

}


// =====================================================
// MEMORY EMOJI BURST
// =====================================================

function memoryEmojiBurst(card) {

    const emojis = [
        "💗",
        "💕",
        "✨",
        "🌸",
        "🌷",
        "🥺",
        "💫",
        "🎀",
        "💌"
    ];


    for (let i = 0; i < 14; i++) {

        const emoji =
            document.createElement("div");


        emoji.className =
            "memory-burst-item";


        emoji.textContent =
            emojis[
                Math.floor(
                    Math.random() *
                    emojis.length
                )
            ];


        const rect =
            card.getBoundingClientRect();


        emoji.style.left =
            rect.left +
            rect.width / 2 +
            "px";


        emoji.style.top =
            rect.top +
            rect.height / 2 +
            "px";


        const angle =
            Math.random() *
            Math.PI *
            2;


        const distance =
            80 +
            Math.random() *
            140;


        emoji.style.setProperty(
            "--x",
            Math.cos(angle) *
            distance +
            "px"
        );


        emoji.style.setProperty(
            "--y",
            Math.sin(angle) *
            distance +
            "px"
        );


        document.body.appendChild(
            emoji
        );


        setTimeout(() => {

            emoji.remove();

        }, 1200);

    }

}


// =====================================================
// FINAL FLOATING HEARTS
// =====================================================

function createFinalHearts() {

    for (let i = 0; i < 15; i++) {

        const heart =
            document.createElement("div");


        heart.textContent =
            Math.random() > 0.5
                ? "💗"
                : "✨";


        heart.style.position =
            "fixed";


        heart.style.left =
            Math.random() * 100 +
            "vw";


        heart.style.bottom =
            "-30px";


        heart.style.fontSize =
            15 +
            Math.random() * 20 +
            "px";


        heart.style.pointerEvents =
            "none";


        heart.style.zIndex =
            "9999";


        document.body.appendChild(
            heart
        );


        const duration =
            2500 +
            Math.random() * 2500;


        heart.animate(

            [
                {
                    transform:
                        "translateY(0) rotate(0deg)",
                    opacity: 1
                },

                {
                    transform:
                        `translateY(-${window.innerHeight + 100}px)
                         rotate(${Math.random() * 360}deg)`,
                    opacity: 0
                }
            ],

            {
                duration: duration,
                easing: "ease-out"
            }

        );


        setTimeout(() => {

            heart.remove();

        }, duration);

    }

}


// =====================================================
// MEMORY FLOATING EMOJIS
// =====================================================

const floatingItems = [
    "💗",
    "💕",
    "💖",
    "🌸",
    "🌷",
    "✨",
    "💫",
    "🥺",
    "😿",
    "🐱",
    "🧸",
    "🎀",
    "💌",
    "⭐",
    "🌼"
];


function createMemoryFloat() {

    const container =
        document.querySelector(
            ".memory-floats"
        );


    if (!container) return;


    const item =
        document.createElement("div");


    item.className =
        "memory-floating-item";


    item.textContent =
        floatingItems[
            Math.floor(
                Math.random() *
                floatingItems.length
            )
        ];


    item.style.left =
        Math.random() * 100 +
        "vw";


    item.style.bottom =
        "-50px";


    item.style.fontSize =
        18 +
        Math.random() * 25 +
        "px";


    const duration =
        5000 +
        Math.random() * 6000;


    item.style.animationDuration =
        duration + "ms";


    container.appendChild(item);


    setTimeout(() => {

        item.remove();

    }, duration);

}


if (
    document.querySelector(
        ".memory-page"
    )
) {

    setInterval(
        createMemoryFloat,
        700
    );

}


// =====================================================
// REPLAY WEBSITE
// =====================================================

const replayBtn =
    document.getElementById("replayBtn");


if (replayBtn) {

    replayBtn.addEventListener(
        "click",
        () => {

            sessionStorage.removeItem(
                MUSIC_STARTED_KEY
            );

            sessionStorage.removeItem(
                MUSIC_TIME_KEY
            );

            goToPage(
                "index.html"
            );

        }
    );

}


// =====================================================
// END
// =====================================================