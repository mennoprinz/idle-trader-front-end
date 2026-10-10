export const GAME_CONFIG = {
  XP: {
    BASE_AMOUNT: 100,
    CURVE_MULTIPLIER: 1.5,
  },
  COMMERCE: {
    BASE_AMOUNT: 10,
    LEVEL_PERCENTAGE_INCREASE: 0.1, // 10 percent
    SELL_CAPACITY: 5, // aka. how much each worker can sell
    XP_DIVISION: 10, // totalgoldearned devided by this number is the xp amount
  },
  LOGISTICS: {
    BASE_AMOUNT: 10,
    XP_DIVISION: 2, // capcitiy devided by this number is the xp amount
  },
  TOWNS: {
    INITIAL_INVENTORY_AMOUNT: 50, // initial inventory when starting a game
  },
  TRADE_ROUTES: {
    BASE_CAPACITY: 10,
    CAPACITY_MULTIPLIER: 2,
    BASE_SPEED: 1,
    SPEED_MULTIPLIER: 0,
  },
  UPGRADES: {
    CATEGORIES: {
      TOOLS: 'tools',
      TOWN: 'town',
      MYSTIC: 'mystic',
    },
    RARITIES: {
      COMMON: 'COMMON',
      UNCOMMON: 'UNCOMMON',
      RARE: 'RARE',
      LEGENDARY: 'LEGENDARY',
    },
    MAX_LEVELS: {
      MAX_1: 1,
      MAX_3: 3,
      MAX_5: 5,
    },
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
    RESOURCES: {
      GOLD: 'gold',
      WOOD: 'wood',
      ORE: 'ore',
      GRAIN: 'grain',
      FLOUR: 'flour',
    },
  },
}
