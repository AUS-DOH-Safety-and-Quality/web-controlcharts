# web-controlcharts
Web application to create SPC and funnel plots in the browser

**https://aus-doh-safety-and-quality.github.io/web-controlcharts/**

Type into cells, paste from Excel, or drop a CSV to load data — a sample dataset is included. Pick a
category and numerator column and the chart draws itself, updating live as you edit. Download it as
SVG or PNG. Everything runs in the browser — no data leaves your machine, and your workbook is saved
locally between visits.

The page also works offline: save `index.html` and open it directly, no server needed.

Looking for the Excel add-in? See [ExcelControlCharts](https://github.com/AUS-DOH-Safety-and-Quality/ExcelControlCharts).

## Initialising the Development Environment

The repo uses submodules to include the [`PowerBI-SPC`](https://github.com/AUS-DOH-Safety-and-Quality/PowerBI-SPC) and [`PowerBI-Funnels`](https://github.com/AUS-DOH-Safety-and-Quality/PowerBI-Funnels) sources, so be sure to clone those when setting a local copy of the repo:

```bash
git clone --recursive https://github.com/AUS-DOH-Safety-and-Quality/web-controlcharts
```

The dependencies for the submodules are also included in the main `package.json` file, so you can install them all at once:

```bash
cd web-controlcharts
bun install
```

## Developing Locally

```bash
bun run start
```

This builds the app and serves it at `http://localhost:3100/`, rebuilding as you edit.

To produce a production build in `dist`, use `bun run build`.

## Relationship to the Excel add-in

The taskpane UI in `src/taskpane` and `src/utilities` is shared with the
[ExcelControlCharts](https://github.com/AUS-DOH-Safety-and-Quality/ExcelControlCharts) add-in, but each repository holds its own copy.
`src/web/office-shim.ts` stands in for Office.js so the taskpane runs unchanged in the browser. Changes to the shared UI need to be applied to both repos.
