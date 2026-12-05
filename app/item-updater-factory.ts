import type { Item } from './gilded-rose';
import type { ItemUpdater } from './item-updater';
import { AgedBrieUpdater } from './aged-brie-updater';
import { BackstagePassUpdater } from './backstage-pass-updater';
import { NormalItemUpdater } from './normal-item-updater';
import { SulfurasUpdater } from './sulfuras-updater';

/**
 * Chooses the ItemUpdater matching an item.
 */
export class ItemUpdaterFactory {
  private static readonly AGED_BRIE = 'Aged Brie';
  private static readonly SULFURAS = 'Sulfuras, Hand of Ragnaros';
  private static readonly BACKSTAGE_PASSES = 'Backstage passes to a TAFKAL80ETC concert';

  private readonly defaultUpdater: ItemUpdater;
  private readonly updatersByName: Map<string, ItemUpdater>;

  constructor() {
    this.defaultUpdater = new NormalItemUpdater();
    this.updatersByName = new Map<string, ItemUpdater>([
      [ItemUpdaterFactory.AGED_BRIE, new AgedBrieUpdater()],
      [ItemUpdaterFactory.SULFURAS, new SulfurasUpdater()],
      [ItemUpdaterFactory.BACKSTAGE_PASSES, new BackstagePassUpdater()],
    ]);
  }

  updaterFor(item: Item): ItemUpdater {
    return this.updatersByName.get(item.name) ?? this.defaultUpdater;
  }
}
