const BASE_URL = "https://open.er-api.com/v6/latest";

let selects = document.querySelectorAll(".selects");
let fromSelect = document.querySelector("#from-select");
let toSelect = document.querySelector("#to-select");
let amountBox = document.querySelector(".amount");
let msgBox = document.querySelector(".msg");
let btn = document.querySelector(".result-btn");



for (let select of selects) {
    for (let currCode in countryList) {
        let newOption = document.createElement("option");
        newOption.innerText = currCode;
        newOption.value = currCode;
        select.append(newOption);

        // select initial option
        if (select.name === "from" && newOption.innerText === "USD") {
            newOption.selected = true;
        } else if (select.name === "to" && newOption.innerText === "BDT") {
            newOption.selected = true;
        }
    }

    // change flag
    select.addEventListener("change", (evt) => {
        changeFlag(evt.target);
    });
}

const changeFlag = (element) => {
    let currCode = element.value;
    let countryCode = countryList[currCode];
    let img = element.parentElement.querySelector("img");
    let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
    img.src = newSrc;
}

btn.addEventListener("click", async () => {
    let amount = amountBox.value;
    if (amount === "" || amount < 1) {
        amount = 1;
        amountBox.value = 1;
    }

    let fromCurr = fromSelect.value;
    let toCurr = toSelect.value;
    const URL = `${BASE_URL}/${fromCurr}`;

    let response = await fetch(URL);
    let data = await response.json();
    let rate = data.rates[toCurr];

    let totalAmt = amount * rate;
    msgBox.innerText = `${amount} ${fromCurr} = ${totalAmt} ${toCurr}`;
});

window.addEventListener("load", () => {
    btn.click();
});