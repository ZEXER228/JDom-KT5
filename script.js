const bankInput = document.getElementById("bank");
const systemInput = document.getElementById("system");
const numberInput = document.getElementById("number");
const holderInput = document.getElementById("holder");
const monthInput = document.getElementById("month");
const yearInput = document.getElementById("year");

const bankLogo = document.getElementById("bankLogo");
const systemLogo = document.getElementById("systemLogo");
const cardNumberPreview = document.getElementById("cardNumberPreview");
const holderPreview = document.getElementById("holderPreview");
const datePreview = document.getElementById("datePreview");

const cardPreview = document.querySelector(".card-preview");

const form = document.getElementById("cardForm");
const tableBody = document.getElementById("tableBody");

bankInput.addEventListener("change", () => {

    bankLogo.textContent = bankInput.value || "BANK";

    cardPreview.classList.remove("green", "blue", "black");

    if (bankInput.value === "Сбер") {
        cardPreview.classList.add("green");
    }

    else if (bankInput.value === "ВТБ") {
        cardPreview.classList.add("blue");
    }

    else if (bankInput.value === "ТБанк") {
        cardPreview.classList.add("black");
    }

});

systemInput.addEventListener("change", () => {

    if (systemInput.value === "visa") {
        systemLogo.textContent = "VISA";
    }
    else if (systemInput.value === "mastercard") {
        systemLogo.textContent = "MasterCard";
    }
    else if (systemInput.value === "mir") {
        systemLogo.textContent = "МИР";
    }
    else {
        systemLogo.textContent = "";
    }

});

numberInput.addEventListener("input", () => {

    numberInput.value = numberInput.value.replace(/\D/g, "");

    let value = numberInput.value;

    let formatted = value.match(/.{1,4}/g);

    cardNumberPreview.textContent = formatted
        ? formatted.join(" ")
        : "0000 0000 0000 0000";

});

holderInput.addEventListener("input", () => {

    holderPreview.textContent =
        holderInput.value.toUpperCase() || "YOUR NAME";

});

function updateDate() {

    let month = monthInput.value;
    let year = yearInput.value;

    datePreview.textContent =
        `${month || "00"}/${year || "00"}`;
}

monthInput.addEventListener("input", updateDate);
yearInput.addEventListener("input", updateDate);

form.addEventListener("submit", (event) => {

    event.preventDefault();

    const row = document.createElement("tr");

    row.innerHTML = `
        <td>${bankInput.value}</td>
        <td>${systemLogo.textContent}</td>
        <td>${cardNumberPreview.textContent}</td>
        <td>${holderInput.value}</td>
        <td>${monthInput.value}/${yearInput.value}</td>
    `;

    tableBody.appendChild(row);

    form.reset();

    cardPreview.classList.remove("green", "blue", "black");

    bankLogo.textContent = "BANK";
    systemLogo.textContent = "VISA";
    cardNumberPreview.textContent = "0000 0000 0000 0000";
    holderPreview.textContent = "YOUR NAME";
    datePreview.textContent = "00/00";

});