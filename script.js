const rollBtn = document.getElementById("rollBtn");
const numDiceInput = document.getElementById("numDice");
const diceContainer = document.getElementById("diceContainer");
const resultText = document.getElementById("resultText");

rollBtn.addEventListener("click", () => {
  const numDice = parseInt(numDiceInput.value);
  if (isNaN(numDice) || numDice < 1 || numDice > 12) {
    alert("⚠️ Please enter a number between 1 and 12.");
    return;
  }

  diceContainer.innerHTML = ""; // Clear previous dice
  let results = [];

  for (let i = 0; i < numDice; i++) {
    const randomNum = Math.floor(Math.random() * 6) + 1;
    results.push(randomNum);

    const diceImg = document.createElement("img");
    diceImg.src = `dice${randomNum}.png`; // Needs dice images
    diceImg.alt = `Dice ${randomNum}`;
    diceContainer.appendChild(diceImg);
  }

  resultText.textContent = "dice: " + results.join(", ");
});
