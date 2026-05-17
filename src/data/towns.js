const BASE_PRICES = {
  wood: 2,
  ore: 4,
  grain: 1,
  flour: 6,
  ignots: 12,
  planks: 5,
  flax: 3,
  stone: 2,
  bricks: 8,
  linen: 10,
  hardwood: 6,
  tools: 25,
  fruit: 2,
  clothing: 35,
}

export const TOWNS = {
  oakhaven: {
    name: 'Oakhaven',
    unlockCost: 0,
    maxStorage: 100,
    slots: {
      forest: { output: 'wood', skill: 'woodcutting' },
      gristmill: { input: 'grain', output: 'flour', skill: 'milling' },
    },
  },
  riverend: {
    name: 'Riverend',
    unlockCost: 1500,
    maxStorage: 150,
    slots: {
      farm: { output: 'grain', skill: 'farming' },
      bloomery: { input: 'ore', output: 'ignots', skill: 'smelting' },
    },
  },
  stonehelm: {
    name: 'Stonehelm',
    unlockCost: 2500,
    maxStorage: 200,
    slots: {
      mine: { output: 'ore', skill: 'mining' },
      sawmill: { input: 'wood', output: 'planks', skill: 'carpentry' },
    },
  },
  amberfall: {
    name: 'Amberfall',
    unlockCost: 5000,
    maxStorage: 300,
    slots: {
      flaxfield: { output: 'flax', skill: 'farming' },
      masonry: { input: 'stone', output: 'bricks', skill: 'masonry' },
    },
  },
  ironhold: {
    name: 'Ironhold',
    unlockCost: 10000,
    maxStorage: 250,
    slots: {
      quarry: { output: 'stone', skill: 'mining' },
      loom: { input: 'flax', output: 'linen', skill: 'weaving' },
    },
  },
  flexreach: {
    name: 'Flexreach',
    unlockCost: 20000,
    maxStorage: 400,
    slots: {
      hardwood: { output: 'hardwood', skill: 'woodcutting' },
      smithy: { input: ['ignots', 'planks'], output: 'tools', skill: 'smelting' },
    },
  },
  greygully: {
    name: 'Greygully',
    unlockCost: 40000,
    maxStorage: 500,
    slots: {
      orchard: { output: 'fruit', skill: 'farming' },
      tailer: { input: 'linen', output: 'clothing', skill: 'weaving' },
    },
  },
}

// Helper to get prices effortlessly inside the hydrator
export function getPrice(resource) {
  return BASE_PRICES[resource] || 1
}
