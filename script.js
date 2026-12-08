const opponents = {
  Goblin: { health: 55, attack: 9 },
  Knight: { health: 75, attack: 12 },
  Dragon: { health: 100, attack: 16 }
};

const startButton = document.getElementById("start");
const opponentSelect = document.getElementById("opponent");
const battleSection = document.getElementById("battle");
const healthDisplay = document.getElementById("health");
const resultDisplay = document.getElementById("result");
const actionButtons = document.querySelectorAll(".action");

let battle = null;

function randomNumber(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function updateHealth() {
  healthDisplay.textContent =
    `You: ${battle.playerHealth} HP | ` +
    `${battle.opponentName}: ${battle.opponentHealth} HP`;
}

function finishBattle(message) {
  resultDisplay.textContent = message;
  actionButtons.forEach((button) => {
    button.disabled = true;
  });
}

startButton.addEventListener("click", () => {
  const opponentName = opponentSelect.value;
  const opponent = opponents[opponentName];

  battle = {
    opponentName,
    opponentAttack: opponent.attack,
    playerHealth: 100,
    opponentHealth: opponent.health
  };

  battleSection.hidden = false;
  actionButtons.forEach((button) => {
    button.disabled = false;
  });

  resultDisplay.textContent = `A ${opponentName} approaches! Choose your move.`;
  updateHealth();
});

actionButtons.forEach((button) => {
  button.addEventListener("click", () => {
    if (!battle || battle.playerHealth <= 0 || battle.opponentHealth <= 0) {
      return;
    }

    const action = button.dataset.action;
    let message = "";

    if (action === "attack") {
      const damage = randomNumber(10, 18);
      battle.opponentHealth = Math.max(0, battle.opponentHealth - damage);
      message = `You attack for ${damage} damage.`;
    } else if (action === "heal") {
      const healing = randomNumber(8, 16);
      const oldHealth = battle.playerHealth;
      battle.playerHealth = Math.min(100, battle.playerHealth + healing);
      message = `You recover ${battle.playerHealth - oldHealth} HP.`;
    } else if (action !== "defend") {
      return;
    }

    if (battle.opponentHealth <= 0) {
      updateHealth();
      finishBattle(`${message} You defeated the ${battle.opponentName}!`);
      return;
    }

    let incomingDamage = randomNumber(
      Math.max(1, battle.opponentAttack - 3),
      battle.opponentAttack + 3
    );

    if (action === "defend") {
      incomingDamage = Math.floor(incomingDamage / 2);
      message = "You defend. ";
    }

    battle.playerHealth = Math.max(0, battle.playerHealth - incomingDamage);
    message += `The ${battle.opponentName} hits you for ${incomingDamage} damage.`;

    updateHealth();

    if (battle.playerHealth <= 0) {
      finishBattle(`${message} You were defeated!`);
    } else {
      resultDisplay.textContent = message;
    }
  });
});
