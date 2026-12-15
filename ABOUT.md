# About Covex recovery

Covex recovery is one HTML file, plus the small script that sits beside it. It exists so a person who locked KAS in a Covex covenant can still build the spend if covex.studio and wallet.covex.studio are both unreachable.

Covex does not custody the coin. The backend is written to refuse to start if it is given a signing key. Nobody at Covex can move the funds, co-sign them, or freeze them. The chain can. This file is how you talk to the chain without the website.

Keep the file, and `family-project.js`, before you need them. Check the SHA-256 in [README.md](README.md). Type a key only into a file whose digest matches.

The rest of the product is [Covex](https://github.com/CovexStudio/Covex) and [Covex Wallet](https://github.com/CovexStudio/Covex-Wallet). Kaspa is the reason a file like this can be honest: proof of work, blocks in parallel, and the script inside the coin.
