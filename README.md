<picture>
  <source media="(max-width: 720px)" srcset="assets/guide/hero-mobile.svg">
  <img src="assets/guide/hero.svg" alt="Covex cold recovery. Check the files. Keep your kit." width="1200">
</picture>

**[Logic and Co-sign ZIP](releases/20261219-r2/covex-recovery-20261219-r2.zip?raw=true)** · [Verify revision 2](docs/offline-kit.md) · **[Original signer](covex-cold-recovery.html?raw=true)** · [Companion](family-project.js?raw=true) · [Recovery guide](docs/index.md)

# Covex Recovery

Prepare a spend for a supported Kaspa covenant without opening Studio. Choose the tool that matches your saved file. The original signer and the dated ZIP have separate checksums and signing procedures.

**This tool cannot recover a lost wallet, replace a missing signature or override a lock.** Check your kit's claimability and save any required evidence before you need it.

## Which file do you have?

| What you saved | Your next step |
| --- | --- |
| A covenant recovery kit | [Verify the two files](#save-and-verify) and open the HTML offline. Check which spending path the kit supports. |
| A public Logic Studio v1 project | [Verify the offline ZIP](docs/offline-kit.md) and open `project-recovery.html`. [Earlier single-file release](docs/project-recovery.md) |
| A Co-sign v1 transaction | [Save the offline ZIP](releases/20261219-r2/covex-recovery-20261219-r2.zip?raw=true) and [verify it](docs/offline-kit.md). Open `partial-recovery.html` with independent input records. |
| A published application ZIP | [Inspect the archive](https://github.com/CovexStudio/Covex/blob/main/docs/event-inspection.md#check-an-application-archive). Its `project.json` describes a publication. Keep the recovery kit separately. |
| A `covex.spend.v1` public record | [Check its fields and lock](https://github.com/CovexStudio/Covex/blob/main/docs/external-projects.md) or inspect it in [Build → Spend](https://covex.studio/build?mode=spend). The ZIP tools still need their original Logic or Co-sign input. |
| Only the event link | Save the rules, redeem script and outpoint while they are available. Confirm what signatures and other evidence the spend requires. |

The two offline ZIP tools accept public data and external signatures. They cannot discover coins, sign with a private key or submit a transaction. The original signer below has a separate verification process.

A public record can preserve a redeem script, output reference and public state. Verify the current coin independently. Keep any [wallet approvals](https://github.com/CovexStudio/Covex-Wallet#before-you-approve), preimages and private recovery material separate. An old kit containing a secret must stay offline. A successful import cannot establish that a spending path remains available.

### When to save your records

**Build → Compile → Test → Fund → Studio → Design → Publish**

In [Build](https://covex.studio/build), save the source, constructor values, compiled script and eligible spending paths before funding. Keep the network, transaction ID, output index and exact amount once available. A node can accept the funding transaction while confirmation is pending. Recheck the live output, its binding and any required maturity before attempting a spend. Track each successor output separately.

Publishing an event makes its interface public. Keep your recovery records private. A custom script needs a compatible transaction builder and an exact witness. An unsupported script can require another tool even when it compiled and funded successfully.

## Save and verify

This section covers the original two-file signer. For the dated ZIP, follow [revision 2 verification](docs/offline-kit.md#verify-before-opening). Keep each release in a separate directory. Three different downloads use the name `SHA256SUMS`.

Get the two files below from a trusted revision of this repository, or use the [download page](https://covexstudio.github.io/covex-recovery/). Compare [SHA256SUMS](SHA256SUMS) with a copy you already trust or one verified through an independent channel. Files and a checksum obtained together can be altered together.

Keep these three files in one clean directory. Confirm that your browser preserved the exact names.

| File | Purpose |
| --- | --- |
| [covex-cold-recovery.html](covex-cold-recovery.html) | The local tool and embedded signing library |
| [family-project.js](family-project.js) | The adjacent script for reading a family project |
| [SHA256SUMS](SHA256SUMS) | The expected SHA-256 values for both files |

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

<p align="center">
  <a href="assets/guide/files.jpg"><img src="assets/guide/files.jpg" width="31%" alt="Recovery download page with the revision 2 ZIP and original signer"></a>
  <a href="assets/guide/kit.jpg"><img src="assets/guide/kit.jpg" width="31%" alt="Empty local recovery tool showing the kit import and claimability panels"></a>
  <a href="assets/guide/export.jpg"><img src="assets/guide/export.jpg" width="31%" alt="Inactive build, broadcast and export controls before any kit is supplied"></a>
</p>

*The download page and the empty tool rendered locally with network access blocked. No recovery kit, keys or signed transaction were used.*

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

For revision 2, follow the [ZIP build instructions](docs/offline-kit.md#reproduce-the-archive). For the original signer, the [builder](https://github.com/CovexStudio/Covex/tree/main/frontend/tools/cold-recovery) lives in Covex. With sibling checkouts of both projects and Node.js 22, run the following from the directory containing them.

```sh
cd Covex/frontend
npm ci
npm run build:cold-tool
npm run check:cold-tool
npm run check:cold-tool-satisfier
npm run check:cold-tool-wasm-glue
cd public/tools/cold-recovery
sha256sum --check ../../../../../covex-recovery/SHA256SUMS
```

Use a matching Covex source revision. If the build differs, review the source and artifact history before using it. See [recovery requirements and troubleshooting](docs/index.md).

[Covex](https://github.com/CovexStudio/Covex) · [Covex Wallet](https://github.com/CovexStudio/Covex-Wallet) · [Contributing](CONTRIBUTING.md) · [MIT license](LICENSE)
