<p align="center">
  <picture>
    <source media="(max-width: 720px)" srcset="assets/readme/hero-narrow.png">
    <img src="assets/readme/hero.png" alt="Covex. If the site is down, the coin is still yours." width="1050">
  </picture>
</p>

<p align="center">If the site is down, the coin is still yours.</p>

<p align="center">Save this file before you need it.</p>

This is the off-site copy of Covex cold recovery. The same file is on covex.studio. A recovery tool that exists only on the site it is meant to outlive is useless, so this is the other copy.

<p align="center">
  <picture>
    <source media="(max-width: 720px)" srcset="assets/readme/recovery-paths-narrow.png">
    <img src="assets/readme/recovery-paths.png" alt="Two ways to sign, not two steps. When the site is up, the wallet or this file can sign. When the site is down, the saved HTML signs in the page. The wasm is already inside the file. Export the signed transaction to send it from a Kaspa node you choose, or press Broadcast to use public nodes. The coin never moved to Covex." width="1050">
  </picture>
</p>

These are two ways to sign, not two steps. The file uses the key you type, or the preimage you paste. It does not fetch a compiler, a wasm file, or a signature. The signed transaction leaves the page in one of two ways. **Export signed-tx JSON** gives it to you to submit from any Kaspa node you choose. **Broadcast over wRPC** sends it to `wss://api.kaspa.org/borsh`, then `wss://kas.fyi/borsh`, then a node the Kaspa resolver finds. Neither path goes to Covex.

## Save it

Download both of these and keep them in the same folder:

- [covex-cold-recovery.html](covex-cold-recovery.html)
- [family-project.js](family-project.js)

The HTML loads `family-project.js` from beside itself. One file without the other is an incomplete copy. GitHub Pages serves them together at https://covexstudio.github.io/covex-recovery/ . That is a second place to fetch them if covex.studio is down. A copy already on your disk is the one that works with no GitHub either.

## Check the file

```bash
sha256sum covex-cold-recovery.html family-project.js
```

Expected:

```
d95fbbfcf47ab0973dc6dfffbf48d690bd6c14cac286e93ec051223092bf6ceb  covex-cold-recovery.html
65ea14755860889854575736ca450458a9af39879c970f32bc99baaa94f00e40  family-project.js
```

`SHA256SUMS` in this repository is the same digest. If the HTML does not match, do not type a key into it.

Built 14 December 2026 from the Covex studio tree. Size 16,069,624 bytes. The signing library and the wasm are inlined. Rebuild from [Covex](https://github.com/CovexStudio/Covex) with `npm run build` inside `frontend/`. The builder is `frontend/tools/cold-recovery/`. This repository holds the built file so you do not have to compile it during an outage.

A rebuild from Covex main gives the same bytes and the same sha256. That was checked on 15 December 2026 with `npm ci` and `npm run build`. The same tree checks the built file with `npm run check:cold-tool` (20 kinds), `npm run check:cold-tool-satisfier` (23 kind and branch vectors, byte for byte) and `npm run check:cold-tool-wasm-glue` (9 browser signing rules).

## What it does

```mermaid
flowchart TB
  K["Recovery kit you saved<br/>when the covenant was created"] --> O["Open covex-cold-recovery.html<br/>family-project.js beside it"]
  O --> L{"Online?"}
  L -->|"yes, if you press Look up"| U["Coin read from api.kaspa.org"]
  L -->|"no"| M["Type the transaction id, output index<br/>and amount from any explorer"]
  U --> B["Build and sign, in the page<br/>version 0, empty payload"]
  M --> B
  Y["Your 64 hex key<br/>or the preimage you paste"] --> B
  B --> C["Key cleared from the form"]
  C --> X["Export or copy the signed transaction JSON<br/>submit it from any node you choose"]
  C --> W["Broadcast over wRPC<br/>wss://api.kaspa.org/borsh, then wss://kas.fyi/borsh,<br/>then a node the Kaspa resolver finds"]
```

Open the HTML in a current browser. Paste the recovery kit you saved when the covenant was created. The page can ask the public Kaspa API at `api.kaspa.org` for the coin, when you are online and you ask it to look the coin up. That request does not go to Covex, and it does not include your key.

Signing happens in the page. The key is cleared after you sign. The file does not mention covex.studio. Broadcasting the finished transaction is a separate step you take, to a Kaspa node you choose.

The landing page on the site, and the copy here, describe the spends in sentences. A singlesig, timelock, relative timelock, hashlock, or deadman branch you hold the key for. A revealed-secret branch, once you have the preimage. A refund branch after the lock in the script has passed. An oracle win still needs that outcome key's signature. This file will not invent one.

<p align="center">
  <picture>
    <source media="(max-width: 720px)" srcset="assets/readme/spends-narrow.png">
    <img src="assets/readme/spends.png" alt="Alternatives, not steps. Singlesig is 20, pubkey, ac. Timelock is lock, b0. Relative timelock is sequence, b1. Hashlock is aa, 20, hash, 88. Deadman is 63, owner, ac, 67, lock, b0, heir, ac, 68. 51 selects the owner. 00 selects the heir. A revealed secret is the preimage, then aa. A refund is the lock, then the key. ac on an outcome key is not invented." width="1050">
  </picture>
</p>

The same sentences, as the bytes the node runs. `b0` and `b1` pop the lock they check. There is no drop opcode after them.

| Spend | Bytes | What has to be true |
|---|---|---|
| Singlesig | `20 <pubkey> ac` | The key you hold. |
| Timelock | `<lock> b0`, then `ac` | The absolute lock has passed. `b0` pops it. |
| Relative timelock | `<sequence> b1`, then `ac` | The relative lock has passed. `b1` pops it. |
| Hashlock | `aa 20 <hash> 88`, then `ac` | The preimage hashes to the value in the script. |
| Deadman | `63`, owner, `ac`, `67`, lock, `b0`, heir, `ac`, `68` | `51` selects the owner. `00` selects the heir. |
| Revealed secret | preimage, then `aa` | You already have the preimage. |
| Refund | the lock, then the key | The lock in the script has passed. |
| Oracle | `ac` on the outcome key | That signature is required. This file will not invent it. |

## When the site is down

The script is on the coin. A Kaspa node runs it and does not ask Covex. You need the script, the key or the preimage the script demands, and a node to hand the signed transaction to. This file is that path.

An outage of covex.studio is an outage of a website. Kaspa has produced blocks at ten per second since May 2025, and covenant script has been valid since Toccata in June 2026.

## What is inside the file

One HTML file. The signing library and the wasm are inlined, which is why the file is 16,069,624 bytes. It does not fetch a wasm from the network, and it does not fetch one from beside itself. Chrome will not build a `WebAssembly.Instance` synchronously for a module this large, so the file instantiates the module asynchronously from the bytes already in the page. The builder that does this is `frontend/tools/cold-recovery/build-cold-tool.mjs` in [Covex](https://github.com/CovexStudio/Covex). It aborts if the vendored glue is not the shape it knows how to patch. A silent build of a file that cannot start is worse than a failed build.

`family-project.js` is the other file in the download. It lists titles from a covenant-family JSON. The signature is computed in the HTML. Keep both files in the same folder, because the page loads the list from beside itself.

You type 64 hex characters. The page builds the key from those characters and clears it after the signature. It will not supply a key you did not type, or a preimage you did not paste. The bytes for each spend are the table above.

The finished transaction is yours to send. Export it to choose the node yourself, or press Broadcast over wRPC to use the public nodes named above.

## License

[MIT](LICENSE). Same as [Covex](https://github.com/CovexStudio/Covex).
