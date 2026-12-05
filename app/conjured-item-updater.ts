import type { Item } from './gilded-rose';
import { BaseItemUpdater } from './base-item-updater';

/**
 * Conjured items degrade twice as fast as normal items.
 */
export class ConjuredItemUpdater extends BaseItemUpdater {
  protected updateQualityForTheDay(item: Item): void {
    ConjuredItemUpdater.decreaseQuality(item);
    ConjuredItemUpdater.decreaseQuality(item);
  }

  protected updateQualityOnceExpired(item: Item): void {
    ConjuredItemUpdater.decreaseQuality(item);
    ConjuredItemUpdater.decreaseQuality(item);
  }
}
