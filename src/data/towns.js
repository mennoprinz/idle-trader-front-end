export const TOWNS = {
  oakhaven: {
    name: 'Oakhaven',
    unlockCost: 0,
    slots: {
      forest: { output: 'wood', skill: 'woodcutting' },
      gristmill: { input: 'grain', skill: 'milling' },
    },
  },
  riverend: {
    name: 'Riverend',
    unlockCost: 1500,
    slots: {
      farm: { output: 'grain', skill: 'farming' },
      bloomery: { input: 'ore', output: 'ignots', skill: 'smelting' },
    },
  },
  stonehelm: {
    name: 'Stonehelm',
    unlockCost: 2500,
    slots: {
      mine: { output: 'ore', skill: 'mining' },
      sawmill: { input: 'wood', output: 'planks', skill: 'carpentry' },
    },
  },
  amberfall: {
    name: 'Amberfall',
    unlockCost: 5000,
    slots: {
      flaxfield: { output: 'flax', skill: 'farming' },
      masonry: { input: 'stone', output: 'bricks', skill: 'masonry' },
    },
  },
  ironhold: {
    name: 'Ironhold',
    unlockCost: 1000,
    slots: {
      quarry: { output: 'stone', skill: 'mining' },
      loom: { input: 'flax', output: 'linen', skill: 'weaving' },
    },
  },
  flexreach: {
    name: 'Flexreach',
    unlockCost: 20000,
    slots: {
      hardwood: { output: 'hardwood', skill: 'woodcutting' },
      smithy: { input: ['ignots', 'planks'], output: 'tools', skill: 'smelting' },
    },
  },
  greygully: {
    name: 'Greygully',
    unlockCost: 40000,
    slots: {
      orchard: { output: 'fruit', skill: 'farming' },
      tailer: { input: 'linen', output: 'clothing', skill: 'weaving' },
    },
  },
}
