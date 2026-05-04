export const TOWNS = {
  oakhaven: {
    name: 'Oakhaven',
    unlockCost: 0,
    // We define the logic here once
    slots: {
      forest: { output: 'wood', skill: 'woodcutting' },
      gristmill: { input: 'grain', skill: 'milling' },
      // mine: { output: 'ore', skill: 'mining' },
      // farm: { output: 'grain', skill: 'farming' },
    },
  },
  riverend: {
    name: 'Riverend',
    unlockCost: 1500,
    slots: {
      farm: { input: 'grain', output: 'flour', skill: 'farming' },
      bloomery: { input: 'ore', output: 'metal', skill: 'smelting' },
    },
  },
  Stonehelm: {
    name: 'Stonehelm',
    unlockCost: 1500,
    slots: {
      mine: { input: 'grain', output: 'ore', skill: 'milling' },
      sawmill: { input: 'ore', output: 'metal', skill: 'smelting' },
    },
  },
  Amberfall: {
    name: 'Amberfall',
    unlockCost: 1500,
    slots: {
      flaxfield: { input: 'grain', output: 'flour', skill: 'milling' },
      masonry: { input: 'ore', output: 'metal', skill: 'smelting' },
    },
  },
  Ironhold: {
    name: 'Ironhold',
    unlockCost: 1500,
    slots: {
      stone_quarry: { input: 'grain', output: 'flour', skill: 'milling' },
      loom: { input: 'ore', output: 'metal', skill: 'smelting' },
    },
  },
  Flexreach: {
    name: 'Flexreach',
    unlockCost: 1500,
    slots: {
      marsh: { input: 'grain', output: 'flour', skill: 'milling' },
      smithy: { input: 'ore', output: 'metal', skill: 'smelting' },
    },
  },
  Greygully: {
    name: 'Greygully',
    unlockCost: 1500,
    slots: {
      orchard: { input: 'grain', output: 'flour', skill: 'milling' },
      tailer: { input: 'ore', output: 'metal', skill: 'smelting' },
    },
  },
}
