// === State ===
let bankNumbers = [];

let oddNumbers = [];

let evenNumbers = [];

// State function to add input numbers to bankNumbers array.
function addBankNumbers(n) {
  bankNumbers.push(n);
}

// State function to remove numbers from bankNumbers array.
function remBankNumbers(n) {
  const index = bankNumbers.indexOf(n);
  if (index !== -1) {
    bankNumbers.splice(index, 1);
  }
}

// === Components ===
// Creates the form element with the buttons for input and sorting and their corresponding event listeners.
function NumberForm() {
  const numForm = document.createElement("form");
  numForm.innerHTML = `
    <label>
    Add a number to the bank:
    <input name = "inputNumber" type="text"/>
    </label>
    <button type = "submit" id = "inputNum">Add Number</button>
    <button type = "button" id = "sortOne">Sort 1</button>
    <button type = "button" id = "sortAll">Sort All</button> `;

  numForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const data = new FormData(numForm);
    const input = data.get("inputNumber");
    if (!isNaN(input) && input.trim() !== "") {
      addBankNumbers(Number(input));
      render();
    } else {
      console.log("Invalid input");
    }
  });

  numForm.querySelector("#sortOne").addEventListener("click", sortOne);
  numForm.querySelector("#sortAll").addEventListener("click", sortAll);

  return numForm;
}

// Sort one function that sorts one number at a time out of the
// bankNumbers array into the corresponding even or odd arrays.
function sortOne() {
  if (bankNumbers.length === 0) return;

  const n = bankNumbers.shift();
  if (n % 2 === 0) {
    evenNumbers.push(n);
  } else {
    oddNumbers.push(n);
  }
  render();
}

// Sort all function sorts all numbers in the bankNumbers
// array into the corresponding even or odd arrays.
function sortAll() {
  bankNumbers.forEach((n) => {
    if (n % 2 === 0) {
      evenNumbers.push(n);
    } else {
      oddNumbers.push(n);
    }
  });
  bankNumbers = [];
  render();
}

// Display function used by all number arrays and their corresponding display containers.
function createDisplay(numbers) {
  const container = document.createElement("div");
  container.className = "display";

  numbers.forEach((n) => {
    const span = document.createElement("span");
    span.textContent = n;
    container.appendChild(span);
  });
  return container;
}

// === Render ===

// Renders the main content and displays the arrays in their corresponding display containers.
function render() {
  const $app = document.querySelector("#app");
  $app.innerHTML = `
    <h1>Odds and Events</h1>
    <div id = "formContainer"></div>
    <main>
        <h2>Bank</h2>
        <div id = "bankContainer"></div>
        <h2>Odds</h2>
        <div id = "oddsContainer"></div>
        <h2>Evens</h2>
        <div id = "evensContainer"></div>
    </main>
    `;
  $app.querySelector("#formContainer").appendChild(NumberForm());
  $app.querySelector("#bankContainer").appendChild(createDisplay(bankNumbers));
  $app.querySelector("#oddsContainer").appendChild(createDisplay(oddNumbers));
  $app.querySelector("#evensContainer").appendChild(createDisplay(evenNumbers));
}
render();
