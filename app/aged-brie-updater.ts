import type { Item } from './gilded-rose';
import { BaseItemUpdater } from './base-item-updater';

export class AgedBrieUpdater extends BaseItemUpdater {
  protected updateQualityForTheDay(item: Item): void {
    AgedBrieUpdater.increaseQuality(item);
  }

  protected updateQualityOnceExpired(item: Item): void {
    AgedBrieUpdater.increaseQuality(item);
  }
}
