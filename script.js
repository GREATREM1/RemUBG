async function startGame() {
  const startButton = document.getElementById("start");
  const opponentSelect = document.getElementById("opponent");
  const battleSection = document.getElementById("battle");
  const healthDisplay = document.getElementById("health");
  const resultDisplay = document.getElementById("result");
  const actionButtons = document.querySelectorAll(".action");

  try {
    const pyodide = await loadPyodide();

    const response = await fetch("game.py");
    if (!response.ok) {
      throw new Error(`Could not load game.py (${response.status})`);
    }

    await pyodide.runPythonAsync(await response.text());

    let battle = null;

    function updateHealth() {
      healthDisplay.textContent =
        `Player: ${battle.player_health} HP | ` +
        `${battle.opponent}: ${battle.opponent_health} HP`;
    }

    startButton.textContent = "Start Battle";
    startButton.disabled = false;

    startButton.addEventListener("click", () => {
      pyodide.globals.set("opponent_name", opponentSelect.value);
      const battleJson = pyodide.runPython("start_battle_json(opponent_name)");
      battle = JSON.parse(battleJson);

      battleSection.hidden = false;
      actionButtons.forEach((button) => {
        button.disabled = false;
      });

      resultDisplay.textContent = `A ${battle.opponent} approaches!`;
      updateHealth();
    });

    actionButtons.forEach((button) => {
      button.addEventListener("click", () => {
        if (!battle) return;

        pyodide.globals.set("battle_json", JSON.stringify(battle));
        pyodide.globals.set("action_name", button.dataset.action);

        const turnJson = pyodide.runPython(
          "take_turn_json(battle_json, action_name)"
        );
        const turn = JSON.parse(turnJson);

        battle = turn.battle;
        resultDisplay.textContent = turn.message;
        updateHealth();

        if (battle.player_health <= 0 || battle.opponent_health <= 0) {
          actionButtons.forEach((actionButton) => {
            actionButton.disabled = true;
          });
        }
      });
    });
  } catch (error) {
    startButton.textContent = "Start Battle";
    resultDisplay.textContent =
      "The game couldn't load. Check that game.py is committed and try again.";
    console.error(error);
  }
}

startGame();
