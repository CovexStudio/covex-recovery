<div align="center">

```
#####   #######  #####   #####  #     # ####### #####   #     #
#    #  #       #       #     # #     # #       #    #   #   #
#####   #####   #       #     # #     # #####   #####     ###
#   #   #       #       #     #  #   #  #       #   #      #
#    #  #######  #####   #####    ###   ####### #    #     #

        if Covex is down, the coin is still yours
```

Save this file before you need it.

</div>

This repository is the off-site copy of Covex cold recovery. The tool is also published on covex.studio. A recovery tool that exists only on the site it is meant to outlive is not a recovery tool. This is the other copy.

```
  covex.studio up                         covex.studio down
  ------------------                      ---------------------
  use the site, or this file              open the file you saved
  the wallet can sign                     the file signs in the browser
                                          you broadcast to any Kaspa node

                    the coin never moved to Covex
                    Kaspa still has the script
```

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

## What it does

Open the HTML in a current browser. Paste the recovery kit you saved when the covenant was created. The page can ask the public Kaspa API at `api.kaspa.org` for the coin, when you are online and you ask it to look the coin up. That request does not go to Covex, and it does not include your key.

Signing happens in the page. The key is cleared after you sign. The file does not mention covex.studio. Broadcasting the finished transaction is a separate step you take, to a Kaspa node you choose.

The landing page on the site, and the copy here, describe the spends in sentences. A singlesig, timelock, relative timelock, hashlock, or deadman branch you hold the key for. A revealed-secret branch, once you have the preimage. A refund branch after the lock in the script has passed. An oracle win still needs that outcome key's signature. This file will not invent one.

## Why it is possible on Kaspa

The spend rule is in the coin, and the coin is on a proof-of-work network. Kaspa nodes do not ask Covex whether a transaction is allowed. They run the script. GHOSTDAG orders blocks. The network has produced blocks at ten per second since May 2025, and covenant script has been valid since Toccata in June 2026.

So an outage of covex.studio is an outage of a website. It is not an outage of the coin. You need the script, the key or the preimage the script demands, and a way to hand the signed transaction to some Kaspa node. This file is that path.

## License

[MIT](LICENSE). Same as [Covex](https://github.com/CovexStudio/Covex).
