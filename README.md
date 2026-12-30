<picture>
  <source media="(max-width: 720px)" srcset="assets/guide/hero-mobile.svg">
  <img src="assets/guide/hero.svg" alt="Covex cold recovery. Check the files. Keep your kit." width="1200">
</picture>

# Covex Recovery

Prepare a covenant spend from the files you saved, even when Covex Studio is unavailable. Match your file to a reader, verify the download and check the current output against an independent Kaspa node.

**[Build reader](build/v1/covex-build-recovery-v1.zip?raw=true)**&emsp;**[Logic and Co-sign](releases/20261230-r3/covex-recovery-20261230-r3.zip?raw=true)**&emsp;**[Standalone signer](#verify-the-december-20-signer)**&emsp;[Earlier files](#save-and-verify)&emsp;[Recovery guide](docs/index.md)

These tools cannot recover a lost wallet, replace missing evidence or override a spending condition. Keep secret material offline. Check what each exit requires before you fund a covenant.

<p align="center">
  <a href="assets/guide/kit.jpg"><img src="assets/guide/kit.jpg" width="39%" alt="Local signer showing the kit import and claimability panels"></a>
  <a href="assets/guide/export.jpg"><img src="assets/guide/export.jpg" width="56%" alt="Inactive build, broadcast and export controls before any kit is supplied"></a>
</p>

*Two views of the standalone signer, opened offline without a kit or private keys. Select either image to enlarge it.*

## Which file do you have?

A Studio design export restores the editable page. Keep the funded script, output reference and required evidence in a separate recovery file.

The [December 30 revision 3 ZIP](docs/offline-kit.md) requires a [fresh coin record](docs/offline-kit.md#obtain-a-coin-record) for both Logic and Co-sign. Include every input, even the coins used to pay fees. The record expires 15 minutes after the lookup begins. Co-sign preserves fee inputs between covenant inputs. If the transaction has a public payload, keep an independent copy of its exact bytes. See [earlier versions](docs/offline-kit.md#previous-releases) for their checksums and limitations.

| What you saved | Your next step |
| --- | --- |
| A Build recovery plan and separate checksum | [Verify the Build reader](#verify-the-build-reader) and open `build-recovery.html` offline. |
| A covenant recovery kit | [Verify the two files](#verify-the-december-20-signer) and open the HTML offline. Check which spending path the kit supports. |
| A public Logic Studio v1 project | [Verify the offline ZIP](docs/offline-kit.md) and open `project-recovery.html`. [Earlier single-file release](docs/project-recovery.md) |
| A Co-sign v1 transaction | [Save the offline ZIP](releases/20261230-r3/covex-recovery-20261230-r3.zip?raw=true) and [verify it](docs/offline-kit.md). Open `partial-recovery.html` with independent input records. |
| A published application ZIP | [Inspect the archive](https://github.com/CovexStudio/Covex/blob/main/docs/event-inspection.md#check-an-application-archive). Its `project.json` describes a publication. Keep the recovery kit separately. |
| A `covex.spend.v1` public record | [Check its fields and lock](https://github.com/CovexStudio/Covex/blob/main/docs/external-projects.md) or inspect it in [Build → Spend](https://covex.studio/build?mode=spend). The ZIP tools still need their original Logic or Co-sign input. |
| Only the event link | Save the rules, redeem script and outpoint while they are available. Confirm what signatures and other evidence the spend requires. |

The Logic and Co-sign readers check public data and external signatures. They cannot discover coins, sign with a private key or submit a transaction. The standalone signer below has a separate verification process.

A public record can preserve a redeem script, output reference and public state. Verify the current coin independently. Match its transaction ID, output index, amount, network and locking script before preparing a spend. If any field differs, stop and locate the current output before signing. Keep any [wallet approvals](https://github.com/CovexStudio/Covex-Wallet#before-you-approve), preimages and private recovery material separate. An old kit containing a secret must stay offline. A successful import cannot establish that a spending path remains available.

### Check the current output

```mermaid
flowchart TD
    A["Saved script and outpoint"] --> C{"Matches a current unspent output?"}
    B["Independent chain record"] --> C
    C -->|No or unknown| D["Stop and check the transaction history"]
    C -->|Yes| E{"Have all required evidence?"}
    E -->|No| F["Check another branch or its deadline"]
    E -->|Yes| G["Review recipients, fees and conditions offline"]
    G --> H["Verify the assembled spend before submission"]
```

A matching output can still be locked. Verify its exact amount, covenant binding and maturity. If the output has already been spent, check whether the transaction created a successor before preparing another spend.

### When to save your records

**Before funding**, you can design and export a page locally without connecting a wallet. Keep that editable copy separate from the recovery records for the funded output.

In [Build](https://covex.studio/build), save the source, constructor values, compiled script and eligible spending paths before funding. Keep the network, transaction ID, output index and exact amount once available. A node can accept the funding transaction while confirmation is pending. Recheck the live output, its binding and any required maturity before attempting a spend. Track each successor output separately.

Publishing an event makes its interface public. Keep your recovery records private. A custom script needs a compatible transaction builder and an exact witness. An unsupported script can require another tool even when it compiled and funded successfully.

## Verify the Build reader

Use a trusted copy of this repository and Node.js 22. Check the [archive checksum](build/v1/SHA256SUMS) against an independently retained reference. The following commands verify the ZIP before extraction and each file after extraction on Linux. Start in the repository root with a new destination directory.

```sh
node scripts/verify-build-reader.mjs build/v1/covex-build-recovery-v1.zip &&
unzip build/v1/covex-build-recovery-v1.zip -d build-verified &&
(cd build-verified && sha256sum --check build-recovery.sha256)
```

If any check fails, stop. Keep the original ZIP and compare the filename and checksums with the release you intended to use. Never edit a checksum to resolve a mismatch.

Disconnect the computer and open `build-verified/build-recovery.html`. Use the original plan, the separate digest saved at funding review, and fresh public records for the exact transaction and unspent output. The reader can reconstruct supported unsigned withdrawals. It cannot authenticate your node, sign or submit a transaction. See the [Build file guide](build/v1/README.txt) for required fields and supported exits.

## Verify the December 20 signer

The local signer stops after a single submission attempt. If the reply is missing or the ID differs, check the transaction ID and original outpoint on the selected network before doing anything else. Reloading clears the local guard. Keep the signed file private and never resubmit to test whether a transaction arrived.

Use revision 2 for a supported covenant kit. The heading reads **Cold recovery**. Verify the files by digest even if the heading looks right. The [Logic and Co-sign ZIP](docs/offline-kit.md#verify-before-opening) uses a separate manifest. Keep each release in a clean directory.

[Download the signer ZIP](https://covex.studio/tools/cold-recovery/20261220-r2/covex-signer-20261220-r2.zip)&emsp;[Archive checksum](releases/cold-20261220-r2/covex-signer-20261220-r2.zip.sha256)&emsp;[File checksums](releases/cold-20261220-r2/SHA256SUMS)

Save the ZIP, the archive checksum and the separate `SHA256SUMS` file in the same directory. Get both checksum files from a revision you already trust. From that directory on Linux, verify the ZIP before extracting it and check the contents against the separate manifest.

```sh
sha256sum -c covex-signer-20261220-r2.zip.sha256 &&
unzip covex-signer-20261220-r2.zip -d signer &&
(cd signer && sha256sum -c ../SHA256SUMS)
```

Stop if any check fails. Extract into a new directory each time.

Alternatively, choose **Save the file** and **Project reader** on the [cold recovery page](https://covex.studio/tools/cold-recovery/). Keep `covex-cold-recovery.html` and `family-project.js` together. For either download, compare both files with the independently trusted file checksums. A manifest inside a ZIP cannot establish its origin.

After both files pass, disconnect from the network and open the HTML directly in a new tab. Check that the address starts with `file:` and the page shows **Local signer ready**.

**Open the tool** on the website allows public inspection. Use the verified local copy for private data. **In-app recovery** opens the connected website. The dated signer displays imported labels as text and requires a fresh parse after a kit changes. Recheck all inputs after replacing a kit.

## Save and verify

The same commands apply to all three standalone releases. Match the directory to its own manifest. Keep the original copies for historical verification and use December 20 revision 2 for new imports.

| Release | HTML and adjacent script | Expected hashes |
| --- | --- | --- |
| December 20, first edition | [Previous ZIP](https://covex.studio/tools/cold-recovery/20261220/covex-signer-20261220.zip) | [Previous manifest](releases/cold-20261220/SHA256SUMS) |
| December 20, revision 2 | [Save both files](https://covex.studio/tools/cold-recovery/) or [build locally](#reproduce-the-files) | [Signer checksums](releases/cold-20261220-r2/SHA256SUMS) |
| Historical | [Original signer](covex-cold-recovery.html?raw=true) and [Project reader](family-project.js?raw=true) | [Original checksums](SHA256SUMS) |

Run **one** verification command from that directory. Both files must pass. If either is missing or differs, stop before opening the tool. Obtain a matching pair from a known revision.

### Linux

```sh
sha256sum --check SHA256SUMS
```

### macOS

```sh
shasum -a 256 -c SHA256SUMS
```

### Windows PowerShell

```powershell
$manifest = Get-Content -LiteralPath .\SHA256SUMS -ErrorAction Stop
foreach ($file in 'covex-cold-recovery.html', 'family-project.js') {
    $expected = @($manifest | Where-Object {
        $_ -match ('^[a-fA-F0-9]{64}  ' + [regex]::Escape($file) + '$')
    })
    if ($expected.Count -ne 1) { throw "Missing or duplicate entry for $file" }
    $actual = Get-FileHash -LiteralPath $file -Algorithm SHA256 -ErrorAction Stop
    if ($actual.Hash -ne $expected[0].Substring(0, 64)) { throw "Mismatch for $file" }
    Write-Output "Verified $file"
}
```

## When the site is down

<picture>
  <source media="(max-width: 720px)" srcset="assets/guide/flow-mobile.svg">
  <img src="assets/guide/flow.svg" alt="Verify both files, load the saved kit, review the unspent output and chosen branch, then export a supported signed transaction." width="1200">
</picture>

1. On a trusted offline device, open the verified local HTML. Use **Load from file** or **Parse kit**. Review **Claimability for this kit**. Stop if your branch is unsupported or requires evidence you lack.
2. Confirm the current unspent transaction ID, output index and amount in sompi against a trusted chain view. Enter them manually for offline work. A previous state of a continuing covenant may already be spent.
3. Check the destination, fee, required signatures, branch and any time or sequence conditions. Use only a verified local copy for private inputs. Never provide a wallet phrase to a website, support request or issue.
4. **Build and sign (local)** prepares a transaction on the device. **Export signed-tx JSON** lets you transfer it for separate submission. Keep it private. Anyone holding a complete signed transaction can submit it, and its witness may reveal a preimage.
5. Check the transaction ID and the resulting output on Kaspa. If submission status is unclear, look it up before trying again.

## What requires a network

| Operation | Connection |
| --- | --- |
| Verify files, parse a saved kit and inspect a branch | Local |
| Build and sign a supported spend with all required inputs | Local |
| **Look up the coin on Kaspa** | Requests public chain data from an external API |
| Export the transaction | Local |
| **Broadcast over wRPC** | Sends the transaction to a Kaspa node. This can move real funds. |

For an offline workflow, keep the signing device disconnected and use a separate trusted device for chain data and submission. A matching checksum establishes file integrity against the chosen manifest. It cannot establish that the selected output is unspent, the destination is correct or the script accepts the witness.

## Reproduce the files

With Node.js 22, run `node --test scripts/verify-downloads.test.mjs` from this repository to compare the download page, this guide and the default ZIP verifier. This offline check does not open either recovery tool.

**Offline option with no package installation.** Keep trusted checkouts of Covex and this repository side by side. From their parent directory with Node.js 22, rebuild the dated pair from the historical files. The [converter](https://github.com/CovexStudio/Covex/blob/main/frontend/tools/cold-recovery/from-archive.mjs) checks both versions against pinned hashes. Use a new directory.

```sh
node Covex/frontend/tools/cold-recovery/from-archive.mjs covex-recovery cold-verified
(cd cold-verified && sha256sum --check ../covex-recovery/releases/cold-20261220-r2/SHA256SUMS)
```

For the Logic and Co-sign tools, follow the [ZIP build instructions](docs/offline-kit.md#reproduce-the-archive). For all three standalone signers, the [builder](https://github.com/CovexStudio/Covex/tree/main/frontend/tools/cold-recovery) lives in Covex. With sibling checkouts of both projects and Node.js 22, run the following from the directory containing them.

```sh
cd Covex/frontend
npm ci
npm run build:cold-tool
node tools/cold-recovery/build-cold-tool.mjs --check
npm run check:cold-tool
npm run check:cold-tool-satisfier
npm run check:cold-tool-wasm-glue
cd public/tools/cold-recovery
sha256sum --check ../../../../../covex-recovery/SHA256SUMS
(cd 20261220 && sha256sum --check ../../../../../../covex-recovery/releases/cold-20261220/SHA256SUMS)
cd 20261220-r2
sha256sum --check ../../../../../../covex-recovery/releases/cold-20261220-r2/SHA256SUMS
```

Use a matching Covex source revision. If the build differs, review the source and artifact history before using it. See [recovery requirements and troubleshooting](docs/index.md).

[Covex](https://github.com/CovexStudio/Covex)&emsp;[Covex Wallet](https://github.com/CovexStudio/Covex-Wallet)&emsp;[Contributing](CONTRIBUTING.md)&emsp;[MIT license](LICENSE)
