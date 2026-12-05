import { describe, it, expect } from 'vitest';
import { mkdirSync, readFileSync, writeFileSync } from 'fs';
import { dirname, resolve } from 'path';
import { Item, GildedRose } from '@/gilded-rose';

/**
 * Golden master: compares the evolution of a very large number of items over several days
 * with a reference output generated from the original code.
 *
 * To regenerate the reference (only when a behavior change is intended):
 *   bash:       GOLDEN_UPDATE=1 npx vitest run golden-master
 *   PowerShell: $env:GOLDEN_UPDATE="1"; npx vitest run golden-master; Remove-Item Env:GOLDEN_UPDATE
 */
const NAMES = [
  '+5 Dexterity Vest',
  'Aged Brie',
  'Sulfuras, Hand of Ragnaros',
  'Backstage passes to a TAFKAL80ETC concert',
];
const DAYS = 3;
const REFERENCE = resolve(process.cwd(), 'test/vitest/resources/golden-master.txt');

function simulateOne(name: string, sellIn: number, quality: number): string {
  const item = new Item(name, sellIn, quality);
  const app = new GildedRose([item]);

  let line = `${item.name}, ${item.sellIn}, ${item.quality}`;
  for (let day = 1; day <= DAYS; day++) {
    app.updateQuality();
    line += ` -> ${item.sellIn},${item.quality}`;
  }

  return line + '\n';
}

function simulate(): string {
  let out = '';
  for (const name of NAMES) {
    for (let sellIn = -2; sellIn <= 15; sellIn++) {
      for (let quality = 0; quality <= 50; quality++) {
        out += simulateOne(name, sellIn, quality);
      }
    }
  }

  // Sulfuras is legendary: its quality is 80.
  for (let sellIn = -2; sellIn <= 15; sellIn++) {
    out += simulateOne('Sulfuras, Hand of Ragnaros', sellIn, 80);
  }

  return out;
}

describe('Golden master', () => {
  it('matches the reference generated from the original implementation', () => {
    const actual = simulate();

    if (process.env.GOLDEN_UPDATE === '1') {
      mkdirSync(dirname(REFERENCE), { recursive: true });
      writeFileSync(REFERENCE, actual, 'utf8');
    }

    const expected = readFileSync(REFERENCE, 'utf8').replace(/\r\n/g, '\n');
    expect(actual).toBe(expected);
  });
});
