# RootStory

**Scan a pack of Ayurvedic herbs and see where they came from.**

[Live demo](https://rootstory-runtimeterrors.vercel.app)

Built for Smart India Hackathon 2025. It is a front-end prototype: the product journeys, lab results, recalls and hashes come from sample data, and there is no live blockchain or backend behind it.

![RootStory home page](docs/screenshots/rootstory.jpg)

## What you can do

- Scan a QR code with your camera
- Follow a product from farm to shelf on a timeline and a map
- Read its lab certificate
- Check whether a batch has been recalled

## Try these sample codes

| Code | Product | Status |
|---|---|---|
| `A123XY` | Ashwagandha | Certified |
| `B456YZ` | Turmeric | Certified |
| `C789AB` | Brahmi | Pending |
| `D999XX` | Ginseng | Recalled |

## Stack

React, Vite, Tailwind CSS, React Router, Leaflet, ZXing.

## Run it

```bash
git clone https://github.com/AryanJoshi00/SIH25-RootStory.git
cd SIH25-RootStory
npm install
npm run dev
```

## License

[MIT License](LICENSE).
