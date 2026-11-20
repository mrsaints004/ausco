import sharp from "sharp";
import fs from "node:fs/promises";
const files = JSON.parse(await fs.readFile("design/image-index.json", "utf8"));
const names = [
  "socket-set-in-box",
  "combination-pliers-set",
  "mechanics-hand-tool-kit",
  "hand-scrubbing-brushes",
  "star-handle-screwdrivers",
  "coloured-handle-screwdrivers",
  "heavy-duty-screwdriver-set",
  "yellow-grip-screwdrivers",
  "green-mechanics-tool-case",
  "black-yellow-screwdriver-set",
  "precision-tool-packs",
  "voltage-tester-screwdrivers",
  "blue-handle-screwdrivers",
  "socket-and-ratchet-case",
  "locking-pliers-packs",
  "deep-impact-sockets",
  "long-shaft-screwdrivers",
  "socket-wrench-collection",
  "chrome-socket-set",
  "diagonal-cutting-pliers",
  "tubular-box-spanners",
  "black-handle-screwdrivers",
  "orange-black-screwdrivers",
  "yellow-handle-driver-set",
  "blue-handle-driver-display",
  "mixed-handle-screwdrivers",
  "red-grip-tool-assortment",
  "hand-riveters",
  "yellow-handle-diagonal-cutters",
  "three-colour-screwdrivers",
  "socket-extension-bars",
  "combination-spanner-roll",
  "wooden-wire-brushes",
  "yellow-grip-screwdriver-selection",
  "hacksaw-blade-packs",
  "red-handle-hacksaw-frame",
  "red-handle-pliers",
  "socket-drive-handles",
  "paint-brushes",
  "mechanics-socket-kit",
  "l-shape-box-wrenches",
  "offset-ring-spanner-set",
];
await fs.mkdir("public/images/products", { recursive: true });
await Promise.all(
  files.map((f, i) =>
    sharp("attachments/" + f)
      .webp({ quality: 88 })
      .toFile("public/images/products/" + names[i] + ".webp"),
  ),
);
await sharp("logo.png")
  .resize(180)
  .webp({ quality: 95 })
  .toFile("public/images/ausco-mark.webp");
await sharp("logotext.png")
  .resize(750)
  .webp({ quality: 92 })
  .toFile("public/images/ausco-wordmark.webp");
const manifest = files.map((f, i) => ({
  original: "attachments/" + f,
  optimized: "public/images/products/" + names[i] + ".webp",
}));
await fs.writeFile(
  "design/asset-manifest.json",
  JSON.stringify(manifest, null, 2),
);
