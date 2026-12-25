
const envelope = document.getElementById("envelope");
const letter = document.getElementById("letter");
const instruction = document.getElementById("instruction");
const closeButton = document.getElementById("closeLetter");

let isOpen = false;


envelope.addEventListener("click", () => {

    if (isOpen) return;

    isOpen = true;

    envelope.classList.add("open");

    instruction.style.display = "none";

    // Mostrar la carta después de la animación
    setTimeout(() => {
        letter.classList.add("show");
    }, 900);

});


closeButton.addEventListener("click", () => {

    letter.classList.remove("show");

    envelope.classList.remove("open");

    instruction.style.display = "block";

    isOpen = false;

});


const snowContainer = document.getElementById("snow");

for (let i = 0; i < 30; i++) {

    const snowflake = document.createElement("span");

    snowflake.classList.add("snowflake");

    snowflake.textContent = "❄";

    snowflake.style.left = Math.random() * 100 + "%";

    snowflake.style.fontSize =
        (8 + Math.random() * 12) + "px";

    snowflake.style.animationDuration =
        (5 + Math.random() * 8) + "s";

    snowflake.style.animationDelay =
        (Math.random() * 8) + "s";

    snowContainer.appendChild(snowflake);

}
