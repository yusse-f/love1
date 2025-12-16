document.addEventListener('DOMContentLoaded', () => {
    const noBtn = document.getElementById("noBtn");
    const yesBtn = document.getElementById("yesBtn");
    const question = document.getElementById("question");

    let noCount = 0;
    const phrases = [
        "No",
        "Are you sure?",
        "Really sure?",
        "Think again!",
        "Last chance!",
        "Surely not?",
        "You might regret this!",
        "Give it another thought!",
        "Are you absolutely certain?",
        "This could be a mistake!",
        "Have a heart!",
        "Don't be so cold!",
        "Change of heart?",
        "Wouldn't you reconsider?",
        "Is that your final answer?",
        "You're breaking my heart ;(",
    ];

    // Yes button click
    yesBtn.addEventListener("click", () => {
        question.innerText = "WOOOOOO!!! I love you pookie!! ;))";

        // Swap the main image — save your new image as `love2.png` in the project folder
        const gifEl = document.querySelector('.valentine-gif');
        if (gifEl) {
            gifEl.src = 'a18844d63bf6334873b627ffb68ad2d3.jpg';
            gifEl.alt = 'I love you!';
            gifEl.classList.add('celebrate');
            setTimeout(() => gifEl.classList.remove('celebrate'), 1400);
        }

        document.querySelector(".buttons").style.display = "none";
    });

    // GIF is static — no movement or follow behavior is needed anymore.
    // The layout is handled via CSS; no JS is required to move the image.

    // Update No button text and make Yes button bigger on click (unchanged behavior)
    noBtn.addEventListener("click", () => {
        if (noCount < phrases.length) {
            // show current phrase in the question
            question.innerText = phrases[noCount];

            // set the No button label to the *next* phrase when available (so it advances)
            if (noCount + 1 < phrases.length) {
                noBtn.innerText = phrases[noCount + 1];
            } else {
                // last phrase — keep it as the current phrase
                noBtn.innerText = phrases[noCount];
            }

            noCount++;

            // Grow Yes button: increase font, width and height up to caps, and add a 'grown' style
            const computedFont = window.getComputedStyle(yesBtn).fontSize;
            const currentFont = parseFloat(computedFont) || 16;
            const newFont = Math.min(96, currentFont + 6);
            yesBtn.style.fontSize = newFont + "px";

            const currentW = yesBtn.offsetWidth;
            const currentH = yesBtn.offsetHeight;
            const newW = Math.min(200, currentW + 12);
            const newH = Math.min(200, currentH + 12);
            yesBtn.style.width = newW + "px";
            yesBtn.style.height = newH + "px";

            // add grown visual state
            yesBtn.classList.add('grown');

            // change label when it becomes large enough
            if (newFont >= 72) {
                yesBtn.innerHTML = 'Yes 💖';
            } else {
                yesBtn.innerHTML = 'Yes';
            }
        } else {
            question.innerText = "Alright... You got me. 💔";
            // keep button label as last phrase and disable it
            noBtn.disabled = true;
            noBtn.style.opacity = "0.6";
        }
    });

});
