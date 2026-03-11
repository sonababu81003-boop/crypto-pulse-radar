export interface IStorage {
  // Empty as data is fetched live from Binance via ccxt
}

export class MemStorage implements IStorage {}

export const storage = new MemStorage();
