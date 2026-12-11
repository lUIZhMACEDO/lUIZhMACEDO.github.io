# luizhmacedo.github.io

My portfolio site, live at [luizhmacedo.github.io](https://luizhmacedo.github.io). It's plain HTML,
CSS and JavaScript with no framework or build step, hosted on GitHub Pages.

## What's on it

- **Quant Research System**: a Python ETL pipeline that loads daily prices and FRED macro data into
  SQLite, with tests and CI. Code is in [quant-research-system](https://github.com/lUIZhMACEDO/quant-research-system).
- **ROSSA LLM Pipeline**: my senior design work at UConn Health. Code is in
  [rossa-llm-pipeline](https://github.com/lUIZhMACEDO/rossa-llm-pipeline).
- **ML Trading Bot**: a walk-forward model ensemble and backtester on Alpaca paper trading. Code is in
  [trading-bot-ml](https://github.com/lUIZhMACEDO/trading-bot-ml).
- **Soccer foul-won model**: a calibrated XGBoost model on StatsBomb data (code is private).
- **Premier League injury dashboard**: a Tableau dashboard on injuries by position, age and height.
- **Premier League database**: a SQL Server database of match results since 1992.
- **World Cup 2022 article**: an opinion piece I wrote.

## Layout

```
index.html              home page
projects.html           all projects
about.html              education, experience and skills
contact.html            email, LinkedIn and GitHub
stock-analyst.html      Quant Research System write-up
soccerproject.html      soccer foul-won model write-up
injury-analytics.html   injury dashboard write-up (charts in "EPL Project Pictures/")
DBproject.html          SQL database write-up (screenshots in DBproject/)
soccer-article.html     the article, PDF in assets/docs/
styles.css, script.js   shared styles and page behavior
```

## Run it locally

```bash
git clone https://github.com/lUIZhMACEDO/lUIZhMACEDO.github.io.git
cd lUIZhMACEDO.github.io
python -m http.server 8000
```

Then go to http://localhost:8000.

## Deploying

GitHub Pages serves the `main` branch, so pushing to `main` updates the live site within a minute
or two.
