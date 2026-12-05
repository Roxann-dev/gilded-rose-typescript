# Gilded Rose

This is the Gilded Rose kata in TypeScript.

## Getting started

Install dependencies

```sh
npm install
```

## Run the unit tests from the Command-Line

There are two unit test frameworks to choose from, Jest and Mocha.

```sh
npm run test:jest
```

To run all tests in watch mode

```sh
npm run test:jest:watch
```

Mocha

```sh
npm run test:mocha
```


## Run the TextTest fixture from the Command-Line

_You may need to install `ts-node`_

```sh
npx ts-node test/golden-master-text-test.ts
```

Or with number of days as args:
```sh
npx ts-node test/golden-master-text-test.ts 10
```

You should make sure the command shown above works when you execute it in a terminal before trying to use TextTest (see below).


## Run the TextTest approval test that comes with this project

There are instructions in the [TextTest Readme](../texttests/README.md) for setting up TextTest. You will need to specify the Python executable and interpreter in [config.gr](../texttests/config.gr). Uncomment these lines:

    executable:${TEXTTEST_HOME}/python/texttest_fixture.py
    interpreter:python

## Refactoring notes

`GildedRose.updateQuality()` was refactored step by step, protected by characterization tests and a golden master
(`golden-master.spec.ts`), and the "Conjured" feature was added. `Item` is left untouched, as the kata requires.

- `GildedRose` only delegates: for each item, `ItemUpdaterFactory` picks an `ItemUpdater` and applies it.
- `BaseItemUpdater` holds the shared daily template (update quality, decrease `sellIn`, adjust once expired) and the
  quality bounds (0 to 50). Subclasses only define how quality evolves.
- One updater per behavior: `DegradingItemUpdater` (normal and conjured items, with a rate of 1 or 2),
  `AgedBrieUpdater`, `BackstagePassUpdater` and `SulfurasUpdater`.
- Items whose name starts with `Conjured` degrade twice as fast.
- A new item type is added by writing an updater and registering it in `ItemUpdaterFactory`.
- A `null` inventory, a `null` item or an item without a name is rejected with an explicit `Error`.

Run the tests with `npx vitest run`. To regenerate the golden master after an intended behavior change:
`GOLDEN_UPDATE=1 npx vitest run golden-master` (PowerShell:
`$env:GOLDEN_UPDATE="1"; npx vitest run golden-master; Remove-Item Env:GOLDEN_UPDATE`).


