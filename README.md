# Moons of Athas

A calendar tool for the Dark Sun setting's Merchant's Calendar: pick a King's Age, year, month
(or festival week), day, and time, and see where Ral and Guthay sit in the sky and what phase
each is in.

The calendar structure and moon orbital mechanics (Ral: 33 days, Guthay: 125 days, meeting in
full conjunction once every 11-year Endlean Cycle) are reconstructed from the readme of the
freeware Merchant's Calendar 1.0 by Dave Ries-Clark ("Angantyr"), cross-checked against period
Dark Sun calendar references. See [NOTICE](NOTICE) for attribution and third-party asset details,
and [LICENSE](LICENSE) for the terms this code is shared under.

Deep-link any date as `/:kingsAge/:year/:month/:day/:time`, e.g. `/190/26/dominary/1/10-30`.

## Development

```bash
npm install
npm start
```

Serves at `http://localhost:4200/`, reloading on source changes.

## Testing

```bash
npm test
```

## Building

```bash
npm run build
```

Production output goes to `dist/dark-sun-moons/browser/`, ready to deploy behind any static file
server (an `.htaccess` for Apache's `mod_rewrite` is included, since this is a client-routed SPA).
