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
}
