```
Kategori: Köpmotorer
Tagline: Buys what Q-day can't break.
Plattform: Raydium LaunchLab (egen platform config)
CA: 3SugKNsTPvCaac5FBWUEQzrQ1MhdSjBEKPDec6HXD8cK   Domän: havenbuys.fun (förslag, inte köpt)   X: @QHavenFund
```

# HAVEN ($HAVEN)

Handelsavgifterna köper de kvantsäkra coins som går att handla på Solana (idag ZEC och QTC via Jupiter) och lägger dem i en öppen treasury. 70 % går till korgen, 30 % köper tillbaka $HAVEN. Korgen viktas efter likviditet på Solana, max 60 % per coin.

Krok: 2 dec 2026 uppmanade NSA alla att byta till kvantsäker kryptering, åtta stora techbolag skrev under, BTC hade sin värsta dag på två år och "quantum-resistant"-coins gick åt andra hållet. Alla "since 2 Dec"-siffror räknas från det datumet.

Stil: sjökort (ljust papper, marinblått bläck, magenta accent). Typsnitt Archivo + Newsreader italic + Martian Mono. Logga: H med gallerrutor som tvärslå. Pfp: keramiskt marinblått H med lysande magenta ruta på papperston (grafik/pfp.jpg).

## Vad som är riktigt / larp

| Del | Status |
|---|---|
| Hero-kartan (ZEC/QTC innanför vågbrytaren, BTC/ETH/SOL ute i "The Q-Day Swell") | riktig data, live |
| Sektortavla: CoinGeckos kategori "quantum-resistant" mot BTC sedan 2 dec / 24h / 7d | riktig, live |
| Motortavla: 5 kontroller per coin via Jupiter → would buy / watch / skip med skäl | riktig, live |
| Check-ruta: klistra in CA eller ticker → betyg A–F + delningskort 1200×630 (ladda ner / posta på X) | riktig, live |
| Treasury: innehav + transaktioner via publik Solana RPC | riktig när `treasuryWallet` är ifyllt, annars tom |
| Pappers-korg och dagslogg | riktiga priser, simulerat innehav (märkt "paper") |
| Själva köpen | **larp**: körs för hand från den publika plånboken i början (märkt "preview") |
| Q-score per coin | **larp**: vår egen grova uppskattning (märkt "est.") |

Om nätverket inte svarar visar sajten en snapshot från 4 dec 07:12 UTC och lampan säger "snapshot".

## Fyll i vid launch (CONFIG överst i scriptet i `index.html`)

- `ca` – mint-adressen. Tom = "posted here and on X at launch". Slutar den på `pump` går köpknapparna till pump.fun, annars Raydium.
- `x` – länken till X-kontot.
- `site` – domänen när den är köpt (används i delningskortet och X-länken). Tom = adressen sajten körs på.
- `treasuryWallet` – den publika plånboken som köper korgen. Då visas innehav och transaktioner live.
- `buybackUsd`, `rounds` – uppdateras för hand efter varje runda.
- Regeln: `minLiq` 250 000, `minVol` 1 000 000, `capPerCoin` 60.
- Nya coins: lägg till i `CANDIDATES` (CoinGecko-id + Solana-mint).

## Filer

- `index.html` – hela sajten i en fil
- `api/sector.js` – CoinGecko-kategorin + BTC/ETH/SOL, cachad 2 min (så alla besökare inte slår i CoinGeckos gratisgräns)
- `api/jup.js` – Jupiter-sökning som reserv om webbläsaren inte når Jupiter
- `og.png`, `fav.png` – länkförhandsvisning och favicon
- `grafik/` – pfp (keramiskt marinblått H på papperston, magenta ruta), banner (hörnet nere till vänster tomt), launch, og, fav, profile.png (X-profil-preview), `x-kit.md` och `varianter/` (alternativ B och C)

## Deploy

GitHub → Vercel, Framework **Other**, ingen build. `api/` blir funktioner automatiskt.

- Live: https://haven-self-kappa.vercel.app (Vercel-projekt `haven`)
- När domänen är kopplad: byt `og:image` och `twitter:image` i `index.html` till `https://<domän>/og.png`.

## Kolla efter deploy

- Typsnitten (Archivo, Newsreader, Martian Mono) laddar.
- og-bilden syns när länken klistras in i ett X-utkast.
- Lampan uppe till höger säger "live · CoinGecko + Jupiter".
- `/api/sector` och `/api/jup?q=ZEC` svarar med JSON.
- "Since 2 Dec" räknas från CoinGeckos 7-dagarskurva. Efter 9 dec byter etiketten själv till "over 7d".
