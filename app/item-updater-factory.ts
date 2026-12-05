import type { Item } from './gilded-rose';
import type { ItemUpdater } from './item-updater';
import { AgedBrieUpdater } from './aged-brie-updater';
import { BackstagePassUpdater } from './backstage-pass-updater';
import { DegradingItemUpdater } from './degrading-item-updater';
import { SulfurasUpdater } from './sulfuras-updater';

/**
 * Chooses the ItemUpdater matching an item.
 */
export class ItemUpdaterFactory {
  private static readonly AGED_BRIE = 'Aged Brie';
  private static readonly SULFURAS = 'Sulfuras, Hand of Ragnaros';
  private static readonly BACKSTAGE_PASSES = 'Backstage passes to a TAFKAL80ETC concert';
  private static readonly CONJURED_PREFIX = 'Conjured';

  private readonly defaultUpdater: ItemUpdater;
  private readonly conjuredUpdater: ItemUpdater;
  private readonly updatersByName: Map<string, ItemUpdater>;

  constructor() {
    this.defaultUpdater = new DegradingItemUpdater(1);
    this.conjuredUpdater = new DegradingItemUpdater(2);
    this.updatersByName = new Map<string, ItemUpdater>([
      [ItemUpdaterFactory.AGED_BRIE, new AgedBrieUpdater()],
      [ItemUpdaterFactory.SULFURAS, new SulfurasUpdater()],
      [ItemUpdaterFactory.BACKSTAGE_PASSES, new BackstagePassUpdater()],
    ]);
  }

  updaterFor(item: Item | null | undefined): ItemUpdater {
    if (item === null || item === undefined) {
      throw new Error('item must not be null');
    }

    if (typeof item.name !== 'string') {
      throw new Error('item name must not be null');
    }

    const updater = this.updatersByName.get(item.name);
    if (updater !== undefined) {
      return updater;
    }

    return item.name.startsWith(ItemUpdaterFactory.CONJURED_PREFIX)
      ? this.conjuredUpdater
      : this.defaultUpdater;
  }
}
