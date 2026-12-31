# <img src="lukuluoto.svg" width="42" alt=""> Lukuluoto · Finland in Data

[Explore the dashboard](https://harisfateh.github.io/FinlandInData/) · [National series](data.js) · [Regional snapshot](regions.js)

![Finland terrain atlas and national indicators](preview.jpg)
Explore shipping, logistics, transport, trade, population, defence expenditure, technology, agriculture, the economy and energy. Search by indicator name or World Bank code. Each chart links to its source and exports its full series to CSV. Share an indicator using the URL after selection.

## Run locally

Run `python -m http.server 8000` and visit http://localhost:8000/. The dashboard runs entirely in the browser with no API keys or build step. GitHub Pages serves the root of the publishing branch.

## Data

Run `python refresh.py` with Python 3.10+ and network access to rebuild the national snapshot. Inspect the diff before committing. Observations are reported years only. Some indicators end earlier than others. Lines join available points and changes are absolute differences. US dollar values use current prices.

- National statistics from [World Bank World Development Indicators](https://databank.worldbank.org/source/world-development-indicators), including SIPRI military expenditure. [Data terms](https://www.worldbank.org/en/about/legal/terms-of-use-for-datasets) apply, including provider-specific exceptions to CC BY 4.0. Follow each chart's link for original providers and metadata.
- Regional population figures transcribed from the [Regions of Finland table](https://en.wikipedia.org/wiki/Regions_of_Finland) labelled 2021, attributed there to Statistics Finland. This adapted table is [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). It is a separate historical snapshot and should not be used to reconcile national totals.
- Simplified [Natural Earth 1:10m Admin 1](https://www.naturalearthdata.com/) public domain geography with Åland grouped, projected for display. Boundaries are approximate.
- MIT covers the software. Data retains its own terms.

## 3D atlas

[English](https://harisfateh.github.io/FinlandInData/?lang=en) · [Suomi](https://harisfateh.github.io/FinlandInData/?lang=fi) · [Svenska](https://harisfateh.github.io/FinlandInData/?lang=sv)

Drag or use arrow keys to rotate and tilt. Select a municipality or harbour to centre the view. Choose the reset control to return to the national view. The language and theme preferences are local to the browser. Serve through HTTP so the browser can read the terrain rasters.

- The terrain renderer projects a height field onto an orthographic view with exaggerated vertical relief. Each pixel represents approximately 1.1 km. The visible base thickness is a design feature. This map is for exploration and unsuitable for navigation.
- Colour texture derived from [NASA Earth Observatory Blue Marble Next Generation](https://earthobservatory.nasa.gov/features/BlueMarble), MODIS, August 2004. Imagery supplied by NASA Global Imagery Browse Services (GIBS), ESDIS. Reprojected, colour adjusted, shaded and clipped using Natural Earth. Imagery and population dates differ.
- [Mapzen elevation tiles](https://github.com/tilezen/joerd/blob/master/docs/attribution.md), Terrarium zoom 6. Europe terrain data produced using Copernicus data and information funded by the European Union – EU-DEM layers. ArcticDEM models created from DigitalGlobe imagery funded by NSF awards 1043681, 1559691 and 1542736. NOAA ETOPO1 and USGS GMTED2010 and SRTM. The red channel of height.png stores metres divided by five. Green identifies the regional mask. Data is sampled at 100 pixels per degree of latitude from 70.4° N, with longitude relative to 26° E scaled by cosine of latitude.
- [Municipal population table](https://en.wikipedia.org/wiki/List_of_municipalities_of_Finland), 31 December 2025, Wikipedia contributors, adapted under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). The 308 records sum to the table's national figure of 5,652,881. National WDI series use separate estimates and reference dates.
- [GeoNames FI and AX](https://download.geonames.org/export/dump/), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Administrative points matched by name including three bilingual aliases. The 96 PRT and HBR records represent a selection of named ports and harbours, including small harbours. Coordinates are indicative. The layer does not track ship movements.
