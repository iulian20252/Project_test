const form = document.querySelector("form");
const inputs = document.querySelectorAll("input");
const content = document.querySelector(".content");

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const nume = inputs[0].value;
    const email = inputs[1].value;
    const phone = inputs[2].value;
    const date = inputs[3].value;

    const rezultat = document.createElement("div");

    rezultat.innerHTML = `
        <p>Name: ${nume};</p>
        <p>Email: ${email};</p>
        <p>Phone: ${phone};</p>
        <p>Date: ${date}.</p>
    `;

    content.appendChild(rezultat).setAttribute("class", "childe");
    form.reset();
})