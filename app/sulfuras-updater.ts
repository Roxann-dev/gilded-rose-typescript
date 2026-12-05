import type { Item } from './gilded-rose';
import type { ItemUpdater } from './item-updater';

/**
 * Sulfuras is legendary: it is never sold and never loses quality.
 */
export class SulfurasUpdater implements ItemUpdater {
  update(item: Item): void {
    // Nothing changes.
  }
}
