import random

OPPONENTS = {
    "Goblin": {"health": 55, "attack": 9},
    "Knight": {"health": 75, "attack": 12},
    "Dragon": {"health": 100, "attack": 16},
}

def start_battle(opponent_name):
    opponent = OPPONENTS[opponent_name]

    battle = {
        "opponent": opponent_name,
        "player_health": 100,
        "opponent_health": opponent["health"],
    }

    return battle


def take_turn(battle, action):
    opponent_name = battle["opponent"]
    opponent = OPPONENTS[opponent_name]

    message = ""

    if battle["player_health"] <= 0 or battle["opponent_health"] <= 0:
        return battle, "The battle is already over."

    if action == "Attack":
        damage = random.randint(10, 18)
        battle["opponent_health"] -= damage
        message = f"You attack for {damage} damage."

    elif action == "Defend":
        battle["_defending"] = True
        message = "You brace for the opponent's attack."

    elif action == "Heal":
        healing = random.randint(8, 16)
        battle["player_health"] = min(100, battle["player_health"] + healing)
        message = f"You heal for {healing} health."

    if battle["opponent_health"] <= 0:
        battle["opponent_health"] = 0
        return battle, message + f" You defeated the {opponent_name}!"

    damage = random.randint(
        opponent["attack"] - 3,
        opponent["attack"] + 3,
    )

    if battle.get("_defending"):
        damage = max(0, damage // 2)
        battle["_defending"] = False
        message += f" You blocked part of the attack and take {damage} damage."
    else:
        message += f" The {opponent_name} attacks for {damage} damage."

    battle["player_health"] -= damage
    battle["player_health"] = max(0, battle["player_health"])

    if battle["player_health"] <= 0:
        message += " You were defeated."

    return battle, message
