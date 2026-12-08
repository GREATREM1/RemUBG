import json
import random

OPPONENTS = {
    "Goblin": {"health": 55, "attack": 9},
    "Knight": {"health": 75, "attack": 12},
    "Dragon": {"health": 100, "attack": 16},
}

def start_battle_json(opponent_name):
    opponent = OPPONENTS[opponent_name]
    battle = {
        "opponent": opponent_name,
        "player_health": 100,
        "opponent_health": opponent["health"],
    }
    return json.dumps(battle)

def take_turn_json(battle_json, action):
    battle = json.loads(battle_json)
    opponent_name = battle["opponent"]
    opponent = OPPONENTS[opponent_name]

    if battle["player_health"] <= 0 or battle["opponent_health"] <= 0:
        return json.dumps({
            "battle": battle,
            "message": "The battle is already over."
        })

    if action == "Attack":
        damage = random.randint(10, 18)
        battle["opponent_health"] = max(0, battle["opponent_health"] - damage)
        message = f"You attack for {damage} damage."

    elif action == "Defend":
        damage = random.randint(opponent["attack"] - 3, opponent["attack"] + 3)
        damage = max(0, damage // 2)
        battle["player_health"] = max(0, battle["player_health"] - damage)
        message = f"You defend. The {opponent_name} hits you for {damage} damage."

    elif action == "Heal":
        healing = random.randint(8, 16)
        battle["player_health"] = min(100, battle["player_health"] + healing)
        message = f"You heal for {healing} health."
        damage = random.randint(opponent["attack"] - 3, opponent["attack"] + 3)
        battle["player_health"] = max(0, battle["player_health"] - damage)
        message += f" The {opponent_name} attacks for {damage} damage."

    else:
        message = "Choose Attack, Defend, or Heal."

    if battle["opponent_health"] <= 0:
        message += f" You defeated the {opponent_name}!"
    elif battle["player_health"] <= 0:
        message += " You were defeated."

    return json.dumps({"battle": battle, "message": message})
