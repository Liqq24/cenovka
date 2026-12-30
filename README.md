[README.md](https://github.com/user-attachments/files/37015544/README.md)
# Cenovka

Point your iPhone camera at a price and see it in your own currency.

Cenovka (Czech for "price tag") is a small web app for reading foreign menus and price tags. It runs in the browser, can be added to the Home Screen, and works offline after the first use. There is no account and nothing to install from the App Store.

## What it does

- **Scan prices:** put a price inside the frame and the converted amount appears over it and in large text below. It stays on the price as your hand moves.
- **Whole menu:** converts every price it finds on a still picture. Tap a number it missed to convert it, or tap a converted price to undo it.
- **Open a photo:** does the same with a picture you already have.
- **Any currency pair:** choose both currencies on the main page, or swap them with one tap.
- **Automatic rates:** updated when you are online. The last rates are kept for offline use.
- **Your own rates:** set a fixed rate for any pair. It is used until you remove it.
- **Card or exchange fee:** add a percentage on top of the rate.

It tries to ignore numbers that are not prices, such as weights, volumes, allergen codes, opening hours and phone numbers.

## Put it on your iPhone

1. Open the app's address in Safari: https://liqq24.github.io/cenovka/
2. Tap **Share → Add to Home Screen**.
3. Open it from the new icon while online and scan one price. This saves the text reader on the phone.
4. Check that **Settings → Offline use** says "Ready".

### If it keeps asking for the camera

iPhone forgets the camera permission of Home Screen web apps when they are closed. Setting **Settings → Apps → Safari → Camera** to **Allow** should stop the question. Note that this allows the camera for all websites.

## Files

| File | Purpose |
|---|---|
| `index.html` | The whole app: pages, styles and code |
| `sw.js` | Saves the app and the text reader for offline use |
| `manifest.webmanifest` | Name, colours and icon for the Home Screen |
| `icon.png` | App icon |

There is no build step and no server code. The version number is at the bottom of **Settings**.

## Privacy

Pictures are read on the phone and are not uploaded anywhere. Settings and your own rates are stored only in the browser on your device. The app goes online only to load itself, the text reader and the exchange rates.

## Limits

- Handwriting, decorative lettering and poor light can cause misreadings. Check the original price before you rely on the result.
- Prices with a currency sign or code are recognised best. For less common currencies, the app may only know the three-letter code.
- Automatic rates are reference rates. Your bank or exchange office will usually charge a little more.

## Built with

- [Tesseract.js](https://github.com/naptha/tesseract.js) for reading text
- [Frankfurter](https://frankfurter.dev) for exchange rates, with [currency-api](https://github.com/fawazahmed0/exchange-api) as a backup
- [jsDelivr](https://www.jsdelivr.com) for delivering the text reader

The code was written with the help of Claude.

## Use of the code

This is a personal project. You are welcome to use the app and read the code. If you want to copy the code, change it, or publish your own version, please ask first by [opening an issue](https://github.com/Liqq24/cenovka/issues).
