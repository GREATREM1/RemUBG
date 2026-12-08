async function startGame() {
  const startButton = document.getElementById("start");
  const opponentSelect = document.getElementById("opponent");
  const battleSection = document.getElementById("battle");
  const health = document.getElementById("health");
  const result = document.getElementById("result");
  const actionButtons = document.querySelectorAll(".action");

  try {
    const pyodide = await loadPyodide();
    const response = await fetch("game.py");

    if (!response.ok) {
      throw new Error("Could not load game.py");
    }

    await pyodide.runPythonAsync(await response.text());

    let battle = null;

    startButton.textContent = "Start Battle";
    startButton.disabled = false;

    function updateHealth() {
      health.textContent =
        `Player: ${battle.player_health} HP | ` +
        `${battle.opponent}: ${battle.opponent_health} HP`;
    }

    startButton.addEventListener("click", () => {
      const opponent = opponentSelect.value;
      battle = pyodide.toJs(
        pyodide.runPython(`start_battle(${JSON.stringify(opponent)})`)
      );

      battleSection.hidden = false;
      result.textContent = `A ${opponent} approaches!`;
      updateHealth();
    });

    actionButtons.forEach((button) => {
      button.addEventListener("click", () => {
        if (!battle) return;

        pyodide.globals.set("battleData", battle);
        pyodide.globals.set("actionName", button.textContent);

        pyodide.runPython(`
from js import battleData, actionName
battleData = battleData.to_py()

battleData, turn_message = take_turn(
    battleData,
    str(actionName)
)
        `);

        battle = pyodide.toJs(
          pyodide.globals.get("battleData")
        );
        result.textContent = pyodide.globals
          .get("turn_message")
          .toString();

        updateHealth();

        if (battle.player_health <= 0 || battle.opponent_health <= 0) {
          actionButtons.forEach((action) => {
            action.disabled = true;
          });
        }
      });
    });
  } catch (error) {
    result.textContent =
      "The game couldn't load. Check that game.py is committed.";
    console.error(error);
  }
}

startGame();
