import { GAME_CONFIG } from '@/config/game'

export const UPGRADES_DB = {
  // ── Production Upgrades (tools) ──
  sharpAxes: {
    category: GAME_CONFIG.UPGRADES.CATEGORIES.TOOLS,
    rarity: GAME_CONFIG.UPGRADES.RARITIES.COMMON,
    maxLevel: GAME_CONFIG.UPGRADES.MAX_LEVELS.MAX_5,
    display: {
      name: 'Sharp Axes',
      icon: '🪓',
      description: 'Well-maintained axes yield more wood per worker swing.',
      actionText: 'Sharpen', // Cleaner than 'buttonText'
    },
    cost: {
      base: 150,
      resource: GAME_CONFIG.UPGRADES.RESOURCES.GOLD, // Ready for multi-currency
      multiplier: 1.15, // Costs +15% more per level
    },
    effect: {
      type: GAME_CONFIG.UPGRADES.EFFECTS.GATHERING_ADDITIVE,
      valuePerLevel: 1,
      target: GAME_CONFIG.UPGRADES.RESOURCES.WOOD,
    },
    req: { townUnlocked: 'oakhaven' }, // Won't show up until Oakhaven is found
  },

  waterWheel: {
    category: GAME_CONFIG.UPGRADES.CATEGORIES.TOOLS,
    rarity: GAME_CONFIG.UPGRADES.RARITIES.COMMON,
    maxLevel: GAME_CONFIG.UPGRADES.MAX_LEVELS.MAX_3,
    display: {
      name: 'Water Wheel',
      icon: '💧',
      description: 'Flowing water powers the mill more efficiently.',
      actionText: 'Install',
    },
    cost: { base: 300, resource: GAME_CONFIG.UPGRADES.RESOURCES.GOLD, multiplier: 1.25 },
    effect: {
      type: GAME_CONFIG.UPGRADES.EFFECTS.INPUT_REDUCTION,
      valuePerLevel: 1,
      target: 'gristmill',
    },
    req: { upgradeId: 'sharpAxes', level: 2 }, // Gated behind another upgrade!
  },

  ironPickaxes: {
    category: GAME_CONFIG.UPGRADES.CATEGORIES.TOOLS,
    rarity: GAME_CONFIG.UPGRADES.RARITIES.COMMON,
    maxLevel: GAME_CONFIG.UPGRADES.MAX_LEVELS.MAX_5,
    display: {
      name: 'Iron Pickaxes',
      icon: '⛏️',
      description: 'Stronger picks unearth more ore with each swing.',
      actionText: 'Forge',
    },
    cost: { base: 400, resource: GAME_CONFIG.UPGRADES.RESOURCES.GOLD, multiplier: 1.15 },
    effect: {
      type: GAME_CONFIG.UPGRADES.EFFECTS.GATHERING_ADDITIVE,
      valuePerLevel: 1,
      target: GAME_CONFIG.UPGRADES.RESOURCES.ORE,
    },
    req: { townUnlocked: 'oakhaven' },
  },

  hydraulicPress: {
    category: GAME_CONFIG.UPGRADES.CATEGORIES.TOOLS,
    rarity: GAME_CONFIG.UPGRADES.RARITIES.UNCOMMON,
    maxLevel: GAME_CONFIG.UPGRADES.MAX_LEVELS.MAX_5,
    display: {
      name: 'Hydraulic Press',
      icon: '💨',
      description: 'Pressurized machinery boosts all crafting output.',
      actionText: 'Install',
    },
    cost: { base: 1500, resource: GAME_CONFIG.UPGRADES.RESOURCES.GOLD, multiplier: 1.35 },
    effect: { type: GAME_CONFIG.UPGRADES.EFFECTS.CRAFTING_MULTIPLIER, valuePerLevel: 0.1 },
  },

  assemblyLine: {
    category: GAME_CONFIG.UPGRADES.CATEGORIES.TOOLS,
    rarity: GAME_CONFIG.UPGRADES.RARITIES.UNCOMMON,
    maxLevel: GAME_CONFIG.UPGRADES.MAX_LEVELS.MAX_5,
    display: {
      name: 'Assembly Line',
      icon: '⚙️',
      description: 'Streamlined workflows increase all gathering output.',
      actionText: 'Build',
    },
    cost: { base: 2500, resource: GAME_CONFIG.UPGRADES.RESOURCES.GOLD, multiplier: 1.35 },
    effect: { type: GAME_CONFIG.UPGRADES.EFFECTS.GATHERING_MULTIPLIER, valuePerLevel: 0.1 },
  },

  blastFurnace: {
    category: GAME_CONFIG.UPGRADES.CATEGORIES.TOOLS,
    rarity: GAME_CONFIG.UPGRADES.RARITIES.RARE,
    maxLevel: GAME_CONFIG.UPGRADES.MAX_LEVELS.MAX_3,
    display: {
      name: 'Blast Furnace',
      icon: '🔥',
      description: 'Extreme heat makes smelting more efficient.',
      actionText: 'Upgrade',
    },
    cost: { base: 5000, resource: GAME_CONFIG.UPGRADES.RESOURCES.ORE, multiplier: 1.5 }, // Costs ORE instead of gold!
    effect: {
      type: GAME_CONFIG.UPGRADES.EFFECTS.INPUT_REDUCTION,
      valuePerLevel: 1,
      target: 'bloomery',
    },
  },

  precisionTools: {
    category: GAME_CONFIG.UPGRADES.CATEGORIES.TOOLS,
    rarity: GAME_CONFIG.UPGRADES.RARITIES.RARE,
    maxLevel: GAME_CONFIG.UPGRADES.MAX_LEVELS.MAX_3,
    display: {
      name: 'Precision Tools',
      icon: '🔧',
      description: 'Fine-crafted tools reduce waste in advanced crafting.',
      actionText: 'Equip',
    },
    cost: { base: 15000, resource: GAME_CONFIG.UPGRADES.RESOURCES.GOLD, multiplier: 1.5 },
    effect: {
      type: GAME_CONFIG.UPGRADES.EFFECTS.INPUT_REDUCTION,
      valuePerLevel: 1,
      target: 'smithy',
    },
  },

  // ── Town & Infrastructure (town) ──
  reinforcedCart: {
    category: GAME_CONFIG.UPGRADES.CATEGORIES.TOWN,
    rarity: GAME_CONFIG.UPGRADES.RARITIES.COMMON,
    maxLevel: GAME_CONFIG.UPGRADES.MAX_LEVELS.MAX_5,
    display: {
      name: 'Reinforced Cart',
      icon: '🛒',
      description: 'Sturdier carts carry more goods between towns.',
      actionText: 'Build',
    },
    cost: { base: 200, resource: GAME_CONFIG.UPGRADES.RESOURCES.WOOD, multiplier: 1.2 }, // Costs WOOD!
    effect: { type: GAME_CONFIG.UPGRADES.EFFECTS.TRADE_CAPACITY, valuePerLevel: 3 },
  },

  merchantScales: {
    category: GAME_CONFIG.UPGRADES.CATEGORIES.TOWN,
    rarity: GAME_CONFIG.UPGRADES.RARITIES.UNCOMMON,
    maxLevel: GAME_CONFIG.UPGRADES.MAX_LEVELS.MAX_5,
    display: {
      name: 'Merchant Scales',
      icon: '⚖️',
      description: 'Fairer scales fetch better prices at market.',
      actionText: 'Barter',
    },
    cost: { base: 800, resource: GAME_CONFIG.UPGRADES.RESOURCES.GOLD, multiplier: 1.3 },
    effect: { type: GAME_CONFIG.UPGRADES.EFFECTS.MARKET_PRICE_MULTIPLIER, valuePerLevel: 0.1 },
  },

  expandedWarehouse: {
    category: GAME_CONFIG.UPGRADES.CATEGORIES.TOWN,
    rarity: GAME_CONFIG.UPGRADES.RARITIES.COMMON,
    maxLevel: GAME_CONFIG.UPGRADES.MAX_LEVELS.MAX_5,
    display: {
      name: 'Expanded Warehouse',
      icon: '🏗️',
      description: 'More space means less waste from overflowing storage.',
      actionText: 'Expand',
    },
    cost: { base: 500, resource: GAME_CONFIG.UPGRADES.RESOURCES.WOOD, multiplier: 1.25 },
    effect: { type: GAME_CONFIG.UPGRADES.EFFECTS.STORAGE_ADDITIVE, valuePerLevel: 50 },
  },

  cobblestoneRoads: {
    category: GAME_CONFIG.UPGRADES.CATEGORIES.TOWN,
    rarity: GAME_CONFIG.UPGRADES.RARITIES.COMMON,
    maxLevel: GAME_CONFIG.UPGRADES.MAX_LEVELS.MAX_5,
    display: {
      name: 'Cobblestone Roads',
      icon: '🛤️',
      description: 'Paved roads speed up trade between settlements.',
      actionText: 'Pave',
    },
    cost: { base: 600, resource: GAME_CONFIG.UPGRADES.RESOURCES.GOLD, multiplier: 1.2 },
    effect: { type: GAME_CONFIG.UPGRADES.EFFECTS.TRADE_SPEED, valuePerLevel: 2 },
  },

  marketSquare: {
    category: GAME_CONFIG.UPGRADES.CATEGORIES.TOWN,
    rarity: GAME_CONFIG.UPGRADES.RARITIES.UNCOMMON,
    maxLevel: GAME_CONFIG.UPGRADES.MAX_LEVELS.MAX_5,
    display: {
      name: 'Market Square',
      icon: '🏪',
      description: 'A bustling market square moves more goods per cycle.',
      actionText: 'Build',
    },
    cost: { base: 2000, resource: GAME_CONFIG.UPGRADES.RESOURCES.GOLD, multiplier: 1.35 },
    effect: { type: GAME_CONFIG.UPGRADES.EFFECTS.MARKET_SELL_CAPACITY, valuePerLevel: 3 },
  },

  townCharter: {
    category: GAME_CONFIG.UPGRADES.CATEGORIES.TOWN,
    rarity: GAME_CONFIG.UPGRADES.RARITIES.RARE,
    maxLevel: GAME_CONFIG.UPGRADES.MAX_LEVELS.MAX_3,
    display: {
      name: 'Town Charter',
      icon: '📜',
      description: 'Official charters reduce the cost of expansion.',
      actionText: 'Sign',
    },
    cost: { base: 6000, resource: GAME_CONFIG.UPGRADES.RESOURCES.GOLD, multiplier: 1.6 },
    effect: { type: GAME_CONFIG.UPGRADES.EFFECTS.TOWN_COST_DISCOUNT, valuePerLevel: 0.12 },
  },

  guildHall: {
    category: GAME_CONFIG.UPGRADES.CATEGORIES.TOWN,
    rarity: GAME_CONFIG.UPGRADES.RARITIES.RARE,
    maxLevel: GAME_CONFIG.UPGRADES.MAX_LEVELS.MAX_5,
    display: {
      name: 'Guild Hall',
      icon: '🏛️',
      description: 'A guild hall attracts skilled workers to your cause.',
      actionText: 'Found',
    },
    cost: { base: 12000, resource: GAME_CONFIG.UPGRADES.RESOURCES.GOLD, multiplier: 1.5 },
    effect: { type: GAME_CONFIG.UPGRADES.EFFECTS.WORKER_ADDITIVE, valuePerLevel: 2 },
  },

  // ── Mystic & Exploration (mystic) ──
  ancientScrolls: {
    category: GAME_CONFIG.UPGRADES.CATEGORIES.MYSTIC,
    rarity: GAME_CONFIG.UPGRADES.RARITIES.COMMON,
    maxLevel: GAME_CONFIG.UPGRADES.MAX_LEVELS.MAX_5,
    display: {
      name: 'Ancient Scrolls',
      icon: '📖',
      description: 'Forgotten knowledge speeds up all learning.',
      actionText: 'Study',
    },
    cost: { base: 400, resource: GAME_CONFIG.UPGRADES.RESOURCES.GOLD, multiplier: 1.2 },
    effect: { type: GAME_CONFIG.UPGRADES.EFFECTS.XP_MULTIPLIER, valuePerLevel: 0.1 },
  },

  luckyCharm: {
    category: GAME_CONFIG.UPGRADES.CATEGORIES.MYSTIC,
    rarity: GAME_CONFIG.UPGRADES.RARITIES.UNCOMMON,
    maxLevel: GAME_CONFIG.UPGRADES.MAX_LEVELS.MAX_5,
    display: {
      name: 'Lucky Charm',
      icon: '🍀',
      description: 'A charm that sometimes doubles gathered resources.',
      actionText: 'Enchant',
    },
    cost: { base: 1500, resource: GAME_CONFIG.UPGRADES.RESOURCES.GOLD, multiplier: 1.3 },
    effect: { type: GAME_CONFIG.UPGRADES.EFFECTS.DOUBLE_GATHER_CHANCE, valuePerLevel: 0.04 },
  },

  observantEye: {
    category: GAME_CONFIG.UPGRADES.CATEGORIES.MYSTIC,
    rarity: GAME_CONFIG.UPGRADES.RARITIES.UNCOMMON,
    maxLevel: GAME_CONFIG.UPGRADES.MAX_LEVELS.MAX_5,
    display: {
      name: 'Observant Eye',
      icon: '👁️',
      description: 'Keen observation improves market timing.',
      actionText: 'Focus',
    },
    cost: { base: 3000, resource: GAME_CONFIG.UPGRADES.RESOURCES.GOLD, multiplier: 1.3 },
    effect: { type: GAME_CONFIG.UPGRADES.EFFECTS.COMMERCE_SPEED, valuePerLevel: 0.1 },
  },

  apprenticeContract: {
    category: GAME_CONFIG.UPGRADES.CATEGORIES.MYSTIC,
    rarity: GAME_CONFIG.UPGRADES.RARITIES.RARE,
    maxLevel: GAME_CONFIG.UPGRADES.MAX_LEVELS.MAX_3,
    display: {
      name: 'Apprentice Contract',
      icon: '📝',
      description: 'Apprentices lighten the XP load for veterans.',
      actionText: 'Train',
    },
    cost: { base: 8000, resource: GAME_CONFIG.UPGRADES.RESOURCES.GOLD, multiplier: 1.5 },
    effect: { type: GAME_CONFIG.UPGRADES.EFFECTS.XP_REQ_REDUCTION, valuePerLevel: 0.08 },
  },

  timeCrystal: {
    category: GAME_CONFIG.UPGRADES.CATEGORIES.MYSTIC,
    rarity: GAME_CONFIG.UPGRADES.RARITIES.RARE,
    maxLevel: GAME_CONFIG.UPGRADES.MAX_LEVELS.MAX_3,
    display: {
      name: 'Time Crystal',
      icon: '⏳',
      description: 'Crystallized time yields bonus production cycles.',
      actionText: 'Activate',
    },
    cost: { base: 20000, resource: GAME_CONFIG.UPGRADES.RESOURCES.GOLD, multiplier: 1.6 },
    effect: { type: GAME_CONFIG.UPGRADES.EFFECTS.BONUS_TICK_CHANCE, valuePerLevel: 0.05 },
  },

  singularity: {
    category: GAME_CONFIG.UPGRADES.CATEGORIES.MYSTIC,
    rarity: GAME_CONFIG.UPGRADES.RARITIES.LEGENDARY,
    maxLevel: GAME_CONFIG.UPGRADES.MAX_LEVELS.MAX_1,
    display: {
      name: 'The Singularity',
      icon: '🌌',
      description: 'The final upgrade. Reality begins to collapse.',
      actionText: 'Transcend',
    },
    cost: { base: 1000000, resource: GAME_CONFIG.UPGRADES.RESOURCES.GOLD, multiplier: 9.9 },
    effect: { type: GAME_CONFIG.UPGRADES.EFFECTS.GLOBAL_MULTIPLIER, valuePerLevel: 3 },
  },
}
