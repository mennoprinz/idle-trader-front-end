export function purchaseTown(townId) {
  const town = this.towns.find(t => t.id === townId);
  if (town && this.gold >= town.unlockCost) {
    this.gold -= town.unlockCost;
    town.owned = true;
  }
}
