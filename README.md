# web-controlcharts
Web application to create SPC and funnel plots in the browser

**https://aus-doh-safety-and-quality.github.io/web-controlcharts/**

Type into cells, paste from Excel, or drop a CSV or Excel (.xlsx) file to load data — a sample dataset is included. Pick a
category and numerator column and the chart draws itself, updating live as you edit. Download it as
SVG or PNG. Everything runs in the browser — no data leaves your machine, and your workbook is saved
locally between visits.

The page also works offline: save `index.html` and open it directly, no server needed.

## Initialising the Development Environment

The repo consumes [`PowerBI-SPC`](https://github.com/AUS-DOH-Safety-and-Quality/PowerBI-SPC) and [`PowerBI-Funnels`](https://github.com/AUS-DOH-Safety-and-Quality/PowerBI-Funnels) as GitHub dependencies pinned to commits in `package.json`, so a normal clone and install is all that is needed:

```bash
git clone https://github.com/AUS-DOH-Safety-and-Quality/web-controlcharts
cd web-controlcharts
bun install
```

## Developing Locally

```bash
bun run start
```

This builds the app and serves it at `http://localhost:3200/`, rebuilding as you edit.

To produce a production build in `dist`, use `bun run build`.
