import { ItemUpdaterFactory } from './item-updater-factory';

export class Item {
  name: string;
  sellIn: number;
  quality: number;

  constructor(name, sellIn, quality) {
    this.name = name;
    this.sellIn = sellIn;
    this.quality = quality;
  }
}

export class GildedRose {
  private readonly updaterFactory: ItemUpdaterFactory = new ItemUpdaterFactory();

  items: Array<Item>;

  constructor(items: Array<Item> | null = []) {
    if (items === null) {
      throw new Error('items must not be null');
    }

    this.items = items;
  }

  updateQuality(): Array<Item> {
    for (const item of this.items) {
      this.updaterFactory.updaterFor(item).update(item);
    }

    return this.items;
  }
}
