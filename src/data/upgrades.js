export const GAME_CONFIG = {
  CATEGORIES: { TOOLS: 'tools', TOWN: 'town', MYSTIC: 'mystic' },
  RARITIES: { COMMON: 'COMMON', UNCOMMON: 'UNCOMMON', RARE: 'RARE', LEGENDARY: 'LEGENDARY' },
  MAX_LEVELS: { MAX_1: 1, MAX_3: 3, MAX_5: 5 },

  // Centralized effect types
  EFFECTS: {
    GATHERING_ADDITIVE: 'gatheringAdditive',
    INPUT_REDUCTION: 'inputReduction',
    CRAFTING_MULTIPLIER: 'craftingMultiplier',
    GATHERING_MULTIPLIER: 'gatheringMultiplier',
    TRADE_CAPACITY: 'tradeCapacity',
    MARKET_PRICE_MULTIPLIER: 'marketPriceMultiplier',
    STORAGE_ADDITIVE: 'storageAdditive',
    TRADE_SPEED: 'tradeSpeed',
    MARKET_SELL_CAPACITY: 'marketSellCapacity',
    TOWN_COST_DISCOUNT: 'townCostDiscount',
    WORKER_ADDITIVE: 'workerAdditive',
    XP_MULTIPLIER: 'xpMultiplier',
    DOUBLE_GATHER_CHANCE: 'doubleGatherChance',
    COMMERCE_SPEED: 'commerceSpeed',
    XP_REQ_REDUCTION: 'xpReqReduction',
    BONUS_TICK_CHANCE: 'bonusTickChance',
    GLOBAL_MULTIPLIER: 'globalMultiplier',
  },

  // Centralized resource IDs to prevent typos across your entire game
  RESOURCES: {
    GOLD: 'gold',
    WOOD: 'wood',
    ORE: 'ore',
    GRAIN: 'grain',
    FLOUR: 'flour',
  },
}

const {
  CATEGORIES: CAT,
  RARITIES: RARITY,
  MAX_LEVELS: MAX,
  EFFECTS: FX,
  RESOURCES: RES,
} = GAME_CONFIG

export const UPGRADES_DB = {
  // ── Production Upgrades (tools) ──
  sharpAxes: {
    category: CAT.TOOLS,
    rarity: RARITY.COMMON,
    maxLevel: MAX.MAX_5,
    display: {
      name: 'Sharp Axes',
      icon: '🪓',
      description: 'Well-maintained axes yield more wood per worker swing.',
      actionText: 'Sharpen', // Cleaner than 'buttonText'
    },
    cost: {
      base: 150,
      resource: RES.GOLD, // Ready for multi-currency
      multiplier: 1.15, // Costs +15% more per level
    },
    effect: { type: FX.GATHERING_ADDITIVE, valuePerLevel: 1, target: RES.WOOD },
    req: { townUnlocked: 'oakhaven' }, // Won't show up until Oakhaven is found
  },

  waterWheel: {
    category: CAT.TOOLS,
    rarity: RARITY.COMMON,
    maxLevel: MAX.MAX_3,
    display: {
      name: 'Water Wheel',
      icon: '💧',
      description: 'Flowing water powers the mill more efficiently.',
      actionText: 'Install',
    },
    cost: { base: 300, resource: RES.GOLD, multiplier: 1.25 },
    effect: { type: FX.INPUT_REDUCTION, valuePerLevel: 1, target: 'gristmill' },
    req: { upgradeId: 'sharpAxes', level: 2 }, // Gated behind another upgrade!
  },

  ironPickaxes: {
    category: CAT.TOOLS,
    rarity: RARITY.COMMON,
    maxLevel: MAX.MAX_5,
    display: {
      name: 'Iron Pickaxes',
      icon: '⛏️',
      description: 'Stronger picks unearth more ore with each swing.',
      actionText: 'Forge',
    },
    cost: { base: 400, resource: RES.GOLD, multiplier: 1.15 },
    effect: { type: FX.GATHERING_ADDITIVE, valuePerLevel: 1, target: RES.ORE },
    req: { townUnlocked: 'oakhaven' },
  },

  hydraulicPress: {
    category: CAT.TOOLS,
    rarity: RARITY.UNCOMMON,
    maxLevel: MAX.MAX_5,
    display: {
      name: 'Hydraulic Press',
      icon: '💨',
      description: 'Pressurized machinery boosts all crafting output.',
      actionText: 'Install',
    },
    cost: { base: 1500, resource: RES.GOLD, multiplier: 1.35 },
    effect: { type: FX.CRAFTING_MULTIPLIER, valuePerLevel: 0.1 },
  },

  assemblyLine: {
    category: CAT.TOOLS,
    rarity: RARITY.UNCOMMON,
    maxLevel: MAX.MAX_5,
    display: {
      name: 'Assembly Line',
      icon: '⚙️',
      description: 'Streamlined workflows increase all gathering output.',
      actionText: 'Build',
    },
    cost: { base: 2500, resource: RES.GOLD, multiplier: 1.35 },
    effect: { type: FX.GATHERING_MULTIPLIER, valuePerLevel: 0.1 },
  },

  blastFurnace: {
    category: CAT.TOOLS,
    rarity: RARITY.RARE,
    maxLevel: MAX.MAX_3,
    display: {
      name: 'Blast Furnace',
      icon: '🔥',
      description: 'Extreme heat makes smelting more efficient.',
      actionText: 'Upgrade',
    },
    cost: { base: 5000, resource: RES.ORE, multiplier: 1.5 }, // Costs ORE instead of gold!
    effect: { type: FX.INPUT_REDUCTION, valuePerLevel: 1, target: 'bloomery' },
  },

  precisionTools: {
    category: CAT.TOOLS,
    rarity: RARITY.RARE,
    maxLevel: MAX.MAX_3,
    display: {
      name: 'Precision Tools',
      icon: '🔧',
      description: 'Fine-crafted tools reduce waste in advanced crafting.',
      actionText: 'Equip',
    },
    cost: { base: 15000, resource: RES.GOLD, multiplier: 1.5 },
    effect: { type: FX.INPUT_REDUCTION, valuePerLevel: 1, target: 'smithy' },
  },

  // ── Town & Infrastructure (town) ──
  reinforcedCart: {
    category: CAT.TOWN,
    rarity: RARITY.COMMON,
    maxLevel: MAX.MAX_5,
    display: {
      name: 'Reinforced Cart',
      icon: '🛒',
      description: 'Sturdier carts carry more goods between towns.',
      actionText: 'Build',
    },
    cost: { base: 200, resource: RES.WOOD, multiplier: 1.2 }, // Costs WOOD!
    effect: { type: FX.TRADE_CAPACITY, valuePerLevel: 3 },
  },

  merchantScales: {
    category: CAT.TOWN,
    rarity: RARITY.UNCOMMON,
    maxLevel: MAX.MAX_5,
    display: {
      name: 'Merchant Scales',
      icon: '⚖️',
      description: 'Fairer scales fetch better prices at market.',
      actionText: 'Barter',
    },
    cost: { base: 800, resource: RES.GOLD, multiplier: 1.3 },
    effect: { type: FX.MARKET_PRICE_MULTIPLIER, valuePerLevel: 0.1 },
  },

  expandedWarehouse: {
    category: CAT.TOWN,
    rarity: RARITY.COMMON,
    maxLevel: MAX.MAX_5,
    display: {
      name: 'Expanded Warehouse',
      icon: '🏗️',
      description: 'More space means less waste from overflowing storage.',
      actionText: 'Expand',
    },
    cost: { base: 500, resource: RES.WOOD, multiplier: 1.25 },
    effect: { type: FX.STORAGE_ADDITIVE, valuePerLevel: 50 },
  },

  cobblestoneRoads: {
    category: CAT.TOWN,
    rarity: RARITY.COMMON,
    maxLevel: MAX.MAX_5,
    display: {
      name: 'Cobblestone Roads',
      icon: '🛤️',
      description: 'Paved roads speed up trade between settlements.',
      actionText: 'Pave',
    },
    cost: { base: 600, resource: RES.GOLD, multiplier: 1.2 },
    effect: { type: FX.TRADE_SPEED, valuePerLevel: 2 },
  },

  marketSquare: {
    category: CAT.TOWN,
    rarity: RARITY.UNCOMMON,
    maxLevel: MAX.MAX_5,
    display: {
      name: 'Market Square',
      icon: '🏪',
      description: 'A bustling market square moves more goods per cycle.',
      actionText: 'Build',
    },
    cost: { base: 2000, resource: RES.GOLD, multiplier: 1.35 },
    effect: { type: FX.MARKET_SELL_CAPACITY, valuePerLevel: 3 },
  },

  townCharter: {
    category: CAT.TOWN,
    rarity: RARITY.RARE,
    maxLevel: MAX.MAX_3,
    display: {
      name: 'Town Charter',
      icon: '📜',
      description: 'Official charters reduce the cost of expansion.',
      actionText: 'Sign',
    },
    cost: { base: 6000, resource: RES.GOLD, multiplier: 1.6 },
    effect: { type: FX.TOWN_COST_DISCOUNT, valuePerLevel: 0.12 },
  },

  guildHall: {
    category: CAT.TOWN,
    rarity: RARITY.RARE,
    maxLevel: MAX.MAX_5,
    display: {
      name: 'Guild Hall',
      icon: '🏛️',
      description: 'A guild hall attracts skilled workers to your cause.',
      actionText: 'Found',
    },
    cost: { base: 12000, resource: RES.GOLD, multiplier: 1.5 },
    effect: { type: FX.WORKER_ADDITIVE, valuePerLevel: 2 },
  },

  // ── Mystic & Exploration (mystic) ──
  ancientScrolls: {
    category: CAT.MYSTIC,
    rarity: RARITY.COMMON,
    maxLevel: MAX.MAX_5,
    display: {
      name: 'Ancient Scrolls',
      icon: '📖',
      description: 'Forgotten knowledge speeds up all learning.',
      actionText: 'Study',
    },
    cost: { base: 400, resource: RES.GOLD, multiplier: 1.2 },
    effect: { type: FX.XP_MULTIPLIER, valuePerLevel: 0.1 },
  },

  luckyCharm: {
    category: CAT.MYSTIC,
    rarity: RARITY.UNCOMMON,
    maxLevel: MAX.MAX_5,
    display: {
      name: 'Lucky Charm',
      icon: '🍀',
      description: 'A charm that sometimes doubles gathered resources.',
      actionText: 'Enchant',
    },
    cost: { base: 1500, resource: RES.GOLD, multiplier: 1.3 },
    effect: { type: FX.DOUBLE_GATHER_CHANCE, valuePerLevel: 0.04 },
  },

  observantEye: {
    category: CAT.MYSTIC,
    rarity: RARITY.UNCOMMON,
    maxLevel: MAX.MAX_5,
    display: {
      name: 'Observant Eye',
      icon: '👁️',
      description: 'Keen observation improves market timing.',
      actionText: 'Focus',
    },
    cost: { base: 3000, resource: RES.GOLD, multiplier: 1.3 },
    effect: { type: FX.COMMERCE_SPEED, valuePerLevel: 0.1 },
  },

  apprenticeContract: {
    category: CAT.MYSTIC,
    rarity: RARITY.RARE,
    maxLevel: MAX.MAX_3,
    display: {
      name: 'Apprentice Contract',
      icon: '📝',
      description: 'Apprentices lighten the XP load for veterans.',
      actionText: 'Train',
    },
    cost: { base: 8000, resource: RES.GOLD, multiplier: 1.5 },
    effect: { type: FX.XP_REQ_REDUCTION, valuePerLevel: 0.08 },
  },

  timeCrystal: {
    category: CAT.MYSTIC,
    rarity: RARITY.RARE,
    maxLevel: MAX.MAX_3,
    display: {
      name: 'Time Crystal',
      icon: '⏳',
      description: 'Crystallized time yields bonus production cycles.',
      actionText: 'Activate',
    },
    cost: { base: 20000, resource: RES.GOLD, multiplier: 1.6 },
    effect: { type: FX.BONUS_TICK_CHANCE, valuePerLevel: 0.05 },
  },

  singularity: {
    category: CAT.MYSTIC,
    rarity: RARITY.LEGENDARY,
    maxLevel: MAX.MAX_1,
    display: {
      name: 'The Singularity',
      icon: '🌌',
      description: 'The final upgrade. Reality begins to collapse.',
      actionText: 'Transcend',
    },
    cost: { base: 1000000, resource: RES.GOLD, multiplier: 9.9 },
    effect: { type: FX.GLOBAL_MULTIPLIER, valuePerLevel: 3 },
  },
}
