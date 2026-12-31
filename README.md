# Finland in Data

[Explore the dashboard](https://harisfateh.github.io/FinlandInData/) · [National series](data.js) · [Regional snapshot](regions.js)

![Finland dashboard showing port traffic and regional population](preview.jpg)
Explore shipping, logistics, transport, trade, population, defence expenditure, technology, agriculture, the economy and energy. Search by indicator name or World Bank code. Each chart links to its source and exports its full series to CSV. Share an indicator using the URL after selection.

## Run locally

Run `python -m http.server 8000` and visit http://localhost:8000/. The dashboard runs entirely in the browser with no API keys or build step. GitHub Pages serves the root of the publishing branch.

## Data

Run `python refresh.py` with Python 3.10+ and network access to rebuild the national snapshot. Inspect the diff before committing. Observations are reported years only. Some indicators end earlier than others. Lines join available points and changes are absolute differences. US dollar values use current prices.

- National statistics from [World Bank World Development Indicators](https://databank.worldbank.org/source/world-development-indicators), including SIPRI military expenditure. [Data terms](https://www.worldbank.org/en/about/legal/terms-of-use-for-datasets) apply, including provider-specific exceptions to CC BY 4.0. Follow each chart's link for original providers and metadata.
- Regional population figures transcribed from the [Regions of Finland table](https://en.wikipedia.org/wiki/Regions_of_Finland) labelled 2021, attributed there to Statistics Finland. This adapted table is [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). It is a separate historical snapshot and should not be used to reconcile national totals.
- Simplified [Natural Earth 1:10m Admin 1](https://www.naturalearthdata.com/) public domain geography with Åland grouped, projected for display. Boundaries are approximate.
- MIT covers the software. Data retains its own terms.
