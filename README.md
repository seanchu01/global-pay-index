# Global pay and local living cost index

**[Open the interactive page](https://seanchu01.github.io/global-pay-index/)** · [中文版 README](README.zh-TW.md)

For the same job and the same experience, which city lets you save? This project uses mostly official statistics to compare 17 jobs in 22 cities across 11 countries. It takes gross pay, subtracts tax, mandatory deductions and local living costs, and shows how many months of living costs a person could save in a year.

![Ranking view](docs/screenshot-en.png)

## How the score works

- **0**: income just covers a year of living costs in the city where you work. Below zero, it falls short.
- **5**: you save 12 months of local living costs a year. Income is about twice the cost of living.
- **±10**: the theoretical limits.

```
surplus m = 12 × (after-tax pay × 1,800 ÷ hours worked − living cost) ÷ living cost   (all per year)
score     = 10m ÷ (|m| + 12)
```

Living costs cover rent, food, transport, utilities, communications and out-of-pocket medical spending. The main score assumes a single person renting one room in a shared home, with rents mostly from reports published by private platforms. Three other versions assume a one-bedroom flat, use a household average, and count forced pension contributions as income.

## What the years mean

Most official pay data is not split by experience, so the years are mostly estimates. In the UK and the Netherlands, for example, “5 years” means median pay for the job, not people with exactly five years behind them. UK, Netherlands, US and Germany: 3, 5 and 10 years stand for the 25th, 50th and 75th percentiles of pay in the same job. Canada uses the median and the midpoints of the ranges around it, New Zealand uses pay ranges from a careers website (5 years is the midpoint of the common range), and Taiwan and Singapore use age groups. All of these are approximations. Australia’s medians cover all experience levels together, so all three levels are the same. Only Japan and South Korea group pay by years worked. Teachers, and nurses in some cities, use a pay scale where one is available. Medians for Japan are converted from means using a national ratio for each job. No official medians by job were found for South Korea and Taiwan, so most of their figures are means, which usually run higher.

Entry-level pay comes from a different kind of source in each country, so comparisons are rough, and all of it is still to be verified. Japan uses pay with no experience, and South Korea mean pay with less than a year of experience. Taiwan uses starting pay by field of study, scaled up by industry to include bonuses; its figures for 3 years and up are means, so the gap looks wider than elsewhere. The UK, US and Canada use the 10th percentile of pay for the job, and New Zealand the bottom of the range on a careers website. These two are approximations, not actual starting pay. Five UK figures fell below the legal minimum wage and use the minimum instead, and UK nurses use the first step of the pay scale. Australia, the Netherlands, Germany and Singapore have no suitable data, nor do a few jobs elsewhere. They are left blank, not scored as 0.

## How far to trust it

Each row is marked confirmed or to be verified. Confirmed means every figure behind the score was checked against the official source, except that room rents may come from a named platform’s published report. It describes the source, not accuracy. The versions use different rent sources, so each has its own status. The criteria, sources and checks are in the [verification log](docs/sources-and-verification.md), and known issues are in [flags.md](model/flags.md). Both are in Chinese.

Use the figures for comparison and discussion, not as tax, immigration or career advice.

## Use it

Open `web/index.html` in a browser. Nothing to install. Pay and rent that you type stay in your browser. The page opens in English, with a switch to Chinese in the top corner.

To change the data you need Python 3 and Node.js 20 or later:

```
npm install
npm run build    # rerun the model and update the page data
npm run check    # check that the model, tax rules and page agree
```

| Folder | Contents |
|---|---|
| `model/` | The model, `model.py`, and the CSV files it writes |
| `web/` | The page. `data.js` and `map.js` are generated, so do not edit them by hand |
| `tools/` | Scripts that build and check the page data. City coordinates and bias tags are in `places.json` |
| `docs/` | Sources and verification log |

## Add your country

You do not need to code. Open an issue, choose the form for a new city or a correction, and fill in the numbers with links to official sources. English is fine. To change the code, see the [contributing guide](CONTRIBUTING.md).

## Licence

Code is under the [MIT licence](LICENSE). The compiled data and documentation are under [CC BY 4.0](LICENSE-DATA): the CSV files and `flags.md` in `model/`, `web/data.js`, and `docs/`. When you use the data, credit "global-pay-index", link to this repository, and say whether you changed anything.

Map outlines come from [Natural Earth](https://www.naturalearthdata.com/), which is in the public domain. Rights to the original statistics belong to the agencies that publish them. This repository holds compiled figures, not the original files.
