# Global pay and local living cost index

**[Open the interactive page](https://seanchu01.github.io/global-pay-index/)** · [中文版 README](README.zh-TW.md)

For the same job, which city lets you save? This project uses mostly official statistics to compare 17 jobs in 22 cities across 11 countries. It takes gross pay, subtracts tax, mandatory deductions and local living costs, and shows how many months of living costs a person could save in a year.

![Ranking view](docs/screenshot-en.png)

## How months and scores work

The page ranks cities by months: the surplus m below, which is how many extra months of local living costs a year of work saves. The score puts the same months on a scale from −10 to 10. It gives the same order, and appears only in the city details and in the model files.

- **0**: income just covers a year of living costs in the city where you work. Below zero, it falls short.
- **5**: you save 12 months of local living costs a year. Income is about twice the cost of living.
- **±10**: the theoretical limits.

```
surplus m = 12 × (after-tax pay × 1,800 ÷ hours worked − living cost) ÷ living cost   (all per year)
score     = 10m ÷ (|m| + 12)
```

Living costs cover rent, food, transport, utilities, communications and out-of-pocket medical spending. The main score assumes a single person renting one room in a shared home, with rents mostly from reports published by private platforms. The page has two other versions: renting a one-bedroom flat, and counting forced pension contributions as income.

## Where the pay figures come from

The default is median pay for everyone in the job: half earn more and half earn less. It is the closest thing to a common yardstick across countries, so the ranking is based on it.

Medians for Japan are converted from means using a national ratio for each job. Taiwan does not publish medians for these jobs, South Korea’s official medians only cover firms with 100 or more staff and are not used, and New Zealand only has pay ranges from a careers website, so Taipei, Seoul and Auckland are marked “Estimate”. Select one of them to see the likely range. The UK uses annual earnings of full-time staff. Low-paid jobs such as care workers and preschool teachers may come out too low, possibly because some full-timers work fewer hours than the average for the job, which is not confirmed.

Pay is brought to a similar date where possible. The surveys for Taiwan, the UK, Japan and the US are older, so official wage indices are used to project them to October 2026. Taiwan uses wage growth without bonuses. Pay scales, nurses in Taiwan and pay in New Zealand are not adjusted this way. Figures for other countries had already been brought forward, though not all to the same month. The multipliers are in section 14.29 of the verification log.

### By experience, as a rough guide

Countries work out experience in different ways, so the rankings are not directly comparable. Japan and South Korea group pay by actual years of experience. The US, UK, Germany, Canada and the Netherlands use pay levels instead: 3 years means lower-paid people in the job, 10 years higher-paid, and 5 years is the median, so it is almost the same as the median for all staff. In Australia most jobs have no split by experience, so every choice gives the same figure. Taiwan and Singapore use age groups, and New Zealand uses pay ranges from a careers website. Teachers, and nurses in some cities, use a pay scale where one is available. Most figures by experience for South Korea and Taiwan are means, which usually run higher than medians.

Entry-level pay comes from a different kind of source in each country, so comparisons are rough, and all of it is still to be verified. Japan uses pay with no experience, and South Korea mean pay with less than a year of experience. Taiwan uses starting pay by field of study, scaled up by industry to include bonuses; its figures for 3 years and up are means, so the gap looks wider than elsewhere. The UK, US and Canada use the 10th percentile of pay for the job, and New Zealand the bottom of the range on a careers website. These two are approximations, not actual starting pay. Five UK figures fell below the legal minimum wage and use the minimum instead, then are projected to October like other UK pay. UK nurses use the first step of the pay scale. Australia, the Netherlands, Germany and Singapore have no suitable data, nor do a few jobs elsewhere. They are left blank, not scored as 0.

## How far to trust it

Each row is marked confirmed or to be verified. Confirmed means every figure behind the score was checked against the official source, except that room rents may come from a named platform’s published report. It describes the source, not accuracy. The versions use different rent sources, so each has its own status. The criteria, sources and checks are in the [verification log](docs/sources-and-verification.md), and known issues are in [flags.md](model/flags.md). Both are in Chinese.

The model files also have household average columns (家庭平均), which the page does not use. They divide total household spending by the number of people and compare it with one person’s pay. They leave out dependants, childcare and joint tax filing, and cities are not worked out the same way, so please do not compare cities with them. The limits are in section 14.23 of the verification log.

Use the figures for comparison and discussion, not as tax, immigration or career advice.

## Use it

Open `web/index.html` in a browser. Nothing to install. Pay and rent that you type stay in your browser. The page opens in English, with a switch to Chinese in the top corner. **Copy link** shares the job, city and other settings on screen, but not the pay and rent you typed.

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
