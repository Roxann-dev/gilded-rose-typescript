import { describe, it, expect } from 'vitest';
import { Item, GildedRose } from '@/gilded-rose';

const AGED_BRIE = 'Aged Brie';
const SULFURAS = 'Sulfuras, Hand of Ragnaros';
const BACKSTAGE = 'Backstage passes to a TAFKAL80ETC concert';
const CONJURED = 'Conjured Mana Cake';
const NORMAL = '+5 Dexterity Vest';

function updateOnce(name: string, sellIn: number, quality: number): Item {
  const item = new Item(name, sellIn, quality);
  new GildedRose([item]).updateQuality();
  return item;
}

function expectState(item: Item, expectedSellIn: number, expectedQuality: number): void {
  expect(item.sellIn).toBe(expectedSellIn);
  expect(item.quality).toBe(expectedQuality);
}

describe('Gilded Rose', () => {
  describe('normal item', () => {
    it('loses one quality and one sellIn per day', () => {
      expectState(updateOnce(NORMAL, 10, 20), 9, 19);
    });

    it('loses two quality once past sell-by date', () => {
      expectState(updateOnce(NORMAL, 0, 20), -1, 18);
    });

    it('keeps degrading twice as fast when already expired', () => {
      expectState(updateOnce(NORMAL, -5, 20), -6, 18);
    });

    it('quality is never negative', () => {
      expectState(updateOnce(NORMAL, 5, 0), 4, 0);
    });

    it('expired quality is never negative', () => {
      expectState(updateOnce(NORMAL, 0, 1), -1, 0);
      expectState(updateOnce(NORMAL, -1, 0), -2, 0);
    });

    it('leaves a negative quality unchanged', () => {
      expectState(updateOnce(NORMAL, 5, -1), 4, -1);
      expectState(updateOnce(NORMAL, 0, -1), -1, -1);
    });
  });

  describe('Aged Brie', () => {
    it('gains one quality per day', () => {
      expectState(updateOnce(AGED_BRIE, 5, 10), 4, 11);
    });

    it('gains two quality once past sell-by date', () => {
      expectState(updateOnce(AGED_BRIE, 0, 10), -1, 12);
    });

    it('quality never exceeds fifty', () => {
      expectState(updateOnce(AGED_BRIE, 5, 50), 4, 50);
    });

    it('expired quality never exceeds fifty', () => {
      expectState(updateOnce(AGED_BRIE, 0, 49), -1, 50);
      expectState(updateOnce(AGED_BRIE, -1, 50), -2, 50);
    });

    it('leaves a quality above fifty unchanged', () => {
      expectState(updateOnce(AGED_BRIE, 5, 51), 4, 51);
    });
  });

  describe('Sulfuras', () => {
    it('never changes', () => {
      expectState(updateOnce(SULFURAS, 0, 80), 0, 80);
    });

    it('never changes even with a negative sellIn', () => {
      expectState(updateOnce(SULFURAS, -1, 80), -1, 80);
    });
  });

  describe('Backstage passes', () => {
    it('gains one quality when more than ten days left', () => {
      expectState(updateOnce(BACKSTAGE, 15, 20), 14, 21);
      expectState(updateOnce(BACKSTAGE, 11, 20), 10, 21);
    });

    it('gains two quality when ten days or less', () => {
      expectState(updateOnce(BACKSTAGE, 10, 20), 9, 22);
      expectState(updateOnce(BACKSTAGE, 6, 20), 5, 22);
    });

    it('gains three quality when five days or less', () => {
      expectState(updateOnce(BACKSTAGE, 5, 20), 4, 23);
      expectState(updateOnce(BACKSTAGE, 1, 20), 0, 23);
    });

    it('drops to zero after the concert', () => {
      expectState(updateOnce(BACKSTAGE, 0, 20), -1, 0);
      expectState(updateOnce(BACKSTAGE, -1, 20), -2, 0);
    });

    it('quality never exceeds fifty', () => {
      expectState(updateOnce(BACKSTAGE, 15, 50), 14, 50);
      expectState(updateOnce(BACKSTAGE, 10, 49), 9, 50);
      expectState(updateOnce(BACKSTAGE, 5, 48), 4, 50);
    });

    it('leaves a quality above fifty unchanged while not expired', () => {
      expectState(updateOnce(BACKSTAGE, 5, 51), 4, 51);
    });

    it('drops an expired quality above fifty to zero', () => {
      expectState(updateOnce(BACKSTAGE, 0, 51), -1, 0);
    });
  });

  describe('Conjured items', () => {
    it('loses two quality per day', () => {
      expectState(updateOnce(CONJURED, 10, 20), 9, 18);
    });

    it('loses four quality once past sell-by date', () => {
      expectState(updateOnce(CONJURED, 0, 20), -1, 16);
      expectState(updateOnce(CONJURED, -3, 20), -4, 16);
    });

    it('quality is never negative', () => {
      expectState(updateOnce(CONJURED, 5, 1), 4, 0);
      expectState(updateOnce(CONJURED, 5, 0), 4, 0);
      expectState(updateOnce(CONJURED, 0, 3), -1, 0);
    });

    it('treats any item whose name starts with Conjured as conjured', () => {
      expectState(updateOnce('Conjured Elixir of the Mongoose', 5, 10), 4, 8);
    });
  });

  describe('several items and several days', () => {
    it('updates each item of the inventory independently', () => {
      const items = [
        new Item(NORMAL, 10, 20),
        new Item(AGED_BRIE, 2, 0),
        new Item(SULFURAS, 0, 80),
      ];
      new GildedRose(items).updateQuality();

      expectState(items[0], 9, 19);
      expectState(items[1], 1, 1);
      expectState(items[2], 0, 80);
    });

    it('degrades a normal item over several days across the sell-by date', () => {
      const item = new Item(NORMAL, 2, 10);
      const app = new GildedRose([item]);

      app.updateQuality(); // 1, 9
      app.updateQuality(); // 0, 8
      expectState(item, 0, 8);

      app.updateQuality(); // -1, 6
      expectState(item, -1, 6);
    });

    it('supports an empty inventory', () => {
      expect(() => new GildedRose([]).updateQuality()).not.toThrow();
    });
  });

  describe('invalid input', () => {
    it('rejects a null inventory at construction', () => {
      expect(() => new GildedRose(null)).toThrow(Error);
    });

    it('rejects a null item', () => {
      const app = new GildedRose([null as unknown as Item]);
      expect(() => app.updateQuality()).toThrow(Error);
    });

    it('rejects an item without a name', () => {
      const app = new GildedRose([new Item(null, 5, 10)]);
      expect(() => app.updateQuality()).toThrow(Error);
    });
  });
});
