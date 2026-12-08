/* ==================================================
   G-GLOBAL SOLUTIONS
   JAVASCRIPT
================================================== */


/* ==================================================
   MOBILE MENU
================================================== */

const menuBtn = document.getElementById("menuBtn");

const nav = document.querySelector("nav");


menuBtn.addEventListener("click", () => {

    nav.classList.toggle("active");

});


/* Close menu when clicking a link */

document.querySelectorAll("nav a").forEach(link => {

    link.addEventListener("click", () => {

        nav.classList.remove("active");

    });

});


/* ==================================================
   CURRENT YEAR
================================================== */

document.getElementById("year").textContent =
    new Date().getFullYear();


/* ==================================================
   WORKFLOW ANIMATION
================================================== */

const workflowBtn =
    document.getElementById("workflowBtn");

const workflowConsole =
    document.getElementById("workflowConsole");

const consoleText =
    document.getElementById("consoleText");


const workflowMessages = [

    "Initializing G-Global Support System...",

    "Connecting to support environment...",

    "Analyzing customer request...",

    "Identifying possible technical issues...",

    "Running troubleshooting procedures...",

    "Testing connectivity and service status...",

    "Technical analysis completed.",

    "Support workflow completed successfully."

];


workflowBtn.addEventListener("click", async () => {

    workflowConsole.classList.add("active");

    workflowBtn.disabled = true;

    workflowBtn.innerHTML =
        '<i class="fa-solid fa-spinner fa-spin"></i> PROCESSING...';


    for (let i = 0; i < workflowMessages.length; i++) {

        consoleText.textContent =
            workflowMessages[i];

        await wait(900);

    }


    workflowBtn.disabled = false;

    workflowBtn.innerHTML =
        '<i class="fa-solid fa-rotate-right"></i> RUN AGAIN';

});


function wait(milliseconds) {

    return new Promise(resolve =>
        setTimeout(resolve, milliseconds)
    );

}


/* ==================================================
   SCROLL REVEAL
================================================== */

const revealElements =
    document.querySelectorAll(
        ".service-card, .workflow-step, .stat"
    );


const observer =
    new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.style.opacity = "1";

                    entry.target.style.transform =
                        "translateY(0)";

                }

            });

        },

        {
            threshold: 0.15
        }

    );


revealElements.forEach(element => {

    element.style.opacity = "0";

    element.style.transform =
        "translateY(30px)";

    element.style.transition =
        "all 0.7s ease";

    observer.observe(element);

});


/* ==================================================
   MOUSE EFFECT ON TECH CARD
================================================== */

const techCard =
    document.querySelector(".tech-card");


document.addEventListener("mousemove", event => {

    if (!techCard) return;

    const x =
        (window.innerWidth / 2 - event.clientX) / 80;

    const y =
        (window.innerHeight / 2 - event.clientY) / 80;


    techCard.style.transform =
        `rotateY(${x}deg) rotateX(${y}deg)`;

});


document.addEventListener("mouseleave", () => {

    techCard.style.transform =
        "rotateY(0deg) rotateX(0deg)";

});
