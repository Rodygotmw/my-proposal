
/* =================================
   1. GENERATE BACKGROUND STARS
================================= */

const stars = document.getElementById("stars");

for (let i = 0; i < 90; i++) {
    const star = document.createElement("span");

    star.className = "star";
    star.textContent = "✦";

    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";
    star.style.fontSize = (Math.random() * 9 + 4) + "px";
    star.style.animationDelay = Math.random() * 4 + "s";

    stars.appendChild(star);
}


/* =================================
   2. SCREEN NAVIGATION
================================= */

function showScreen(screenId) {

    const screens = document.querySelectorAll(".screen");

    screens.forEach(screen => {
        screen.classList.remove("active");
    });

    const target = document.getElementById(screenId);

    if (target) {
        target.classList.add("active");
    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


/* =================================
   3. OPEN THE ENVELOPE
================================= */

let envelopeOpened = false;

function openEnvelope() {

    showScreen("envelope-screen");

    if (envelopeOpened) return;

    const envelope = document.getElementById("envelope");
    const instruction = document.getElementById("envelopeInstruction");
    const continueButton = document.getElementById("envelopeContinue");

    envelope.onclick = function () {

        if (envelopeOpened) return;

        envelopeOpened = true;

        envelope.classList.add("open");

        instruction.textContent =
            "A little message, made especially for you. ♡";

        setTimeout(() => {
            continueButton.classList.remove("hidden");
        }, 1000);
    };
}


/* =================================
   4. BACKGROUND MUSIC
================================= */

const music = document.getElementById("backgroundMusic");
const musicButton = document.getElementById("musicButton");

let musicPlaying = false;

async function toggleMusic() {

    if (!musicPlaying) {

        try {
            await music.play();

            musicPlaying = true;
            musicButton.textContent = "♫";

        } catch (error) {

            musicButton.textContent = "×";
            console.log("Music could not be played:", error);

        }

    } else {

        music.pause();

        musicPlaying = false;
        musicButton.textContent = "♪";

    }
}


/* =================================
   5. QUIZ QUESTIONS
================================= */

const quizQuestions = [

    {
        question: "Who is more likely to send random messages?",
        answers: [
            "Ellie 😂",
            "Me 😂",
            "Both of us!"
        ],
        feedback: "Our random conversations are part of the fun. ♡"
    },

    {
        question: "What makes our conversations special?",
        answers: [
            "The jokes",
            "The random topics",
            "Simply talking to each other"
        ],
        feedback: "Sometimes the simplest conversations are the best."
    },

    {
        question: "Who is more dramatic?",
        answers: [
            "Ellie 😂",
            "Me 😂",
            "A very close competition"
        ],
        feedback: "I think we need an official investigation. 😂"
    },

    {
        question: "If we had a free day together, what sounds best?",
        answers: [
            "A little adventure",
            "Food and endless conversations",
            "Just enjoying the moment"
        ],
        feedback: "The best part would be sharing the experience."
    },

    {
        question: "What should our next chapter contain?",
        answers: [
            "More laughter",
            "More beautiful memories",
            "A little bit of everything"
        ],
        feedback: "Here's to whatever good things the future holds. ♡"
    }

];

let questionIndex = 0;
let answerSelected = false;


/* =================================
   6. LOAD A QUIZ QUESTION
================================= */

function loadQuestion() {

    const question = quizQuestions[questionIndex];

    const questionElement =
        document.getElementById("gameQuestion");

    const optionsElement =
        document.getElementById("gameOptions");

    const feedbackElement =
        document.getElementById("gameFeedback");

    const nextButton =
        document.getElementById("nextGame");

    questionElement.textContent = question.question;

    document.getElementById("questionNumber").textContent =
        `QUESTION ${questionIndex + 1} OF ${quizQuestions.length}`;

    document.getElementById("progressBar").style.width =
        ((questionIndex + 1) / quizQuestions.length * 100) + "%";

    optionsElement.innerHTML = "";
    feedbackElement.textContent = "";

    answerSelected = false;

    nextButton.disabled = true;

    nextButton.textContent =
        questionIndex === quizQuestions.length - 1
            ? "Finish our little game →"
            : "Next question →";

    question.answers.forEach(answer => {

        const button = document.createElement("button");

        button.textContent = answer;

        button.addEventListener("click", function () {

            if (answerSelected) return;

            answerSelected = true;

            optionsElement.querySelectorAll("button")
                .forEach(option => {
                    option.classList.remove("selected");
                    option.disabled = true;
                });

            button.classList.add("selected");

            feedbackElement.textContent = question.feedback;

            nextButton.disabled = false;

        });

        optionsElement.appendChild(button);

    });

}


/* =================================
   7. NEXT QUIZ QUESTION
================================= */

function nextQuestion() {

    if (!answerSelected) return;

    questionIndex++;

    if (questionIndex < quizQuestions.length) {

        loadQuestion();

    } else {

        showScreen("letter");

    }

}


/* =================================
   8. FINAL RESPONSE
================================= */

function respond(choice) {

    const response =
        document.getElementById("responseArea");

    const messages = {

        yes: `
            <div>
                <h3>Here's to a new chapter. ❤️</h3>
                <p>
                    I'm glad you're open to exploring this, Ellie.
                    Let's take our time, communicate and discover
                    what this connection can become.
                </p>
            </div>
        `,

        maybe: `
            <div>
                <h3>Take your time, Ellie. 🌷</h3>
                <p>
                    There's no deadline and no pressure.
                    Thank you for being honest with me.
                    Your comfort matters.
                </p>
            </div>
        `,

        no: `
            <div>
                <h3>Thank you for your honesty. 🦋</h3>
                <p>
                    I respect your feelings and appreciate
                    the connection we've shared.
                    I wish you happiness, whatever comes next.
                </p>
            </div>
        `

    };

    response.innerHTML = messages[choice];

    // Bring the response into view.
    response.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

}


/* =================================
   9. INITIALISE THE WEBSITE
================================= */

loadQuestion();

console.log("A Little Story About Us is ready. ♡");
