# Check your offline recovery tools

**Already have a ZIP from Covex Studio?** Match the filename to the release before you extract anything. If you have `covex-recovery-20261221.zip`, use the [December 21 checksums](../releases/20261221/SHA256SUMS) and run this command from a trusted checkout. Replace the path with the location of your download.

```sh
node scripts/verify-kit.mjs --release 20261221 /path/to/covex-recovery-20261221.zip
```

The December 21 readers do not check how recently the output was observed. Confirm independently that each output is still unspent. For any other filename, use its [matching release](#previous-releases). The instructions below cover December 30 revision 3.

**[Download the December 30 revision 3 ZIP](../releases/20261230-r3/covex-recovery-20261230-r3.zip?raw=true)**&emsp;[Reference checksums](../releases/20261230-r3/SHA256SUMS)&emsp;[Verification script](../scripts/verify-kit.mjs)

This kit is for people with a Logic Studio project or a Co-sign request. If you have a covenant recovery kit instead, keep the [standalone signer and Project reader](../README.md#verify-the-december-20-signer) together. The files are different.

| What you saved | Open locally | What you still need |
| --- | --- | --- |
| Public Logic Studio v1 project | `project-recovery.html` | A fresh record for every input, the original branch, required signers and any required witness |
| [Saved Logic recovery bundle](project-bundles.md) | `project-recovery.html` | Original project, accepted transaction and matching current output. Check a linked transfer against the receiving project separately. |
| Mainnet Co-sign v1 request | `partial-recovery.html` | Independent records for every input and all required external approvals |
| Application or source archive | Neither | A compatible spend project or recovery kit plus the original coin and branch information |

Neither HTML file asks for a private key or broadcasts. Keep any preimage private until you intend to reveal it. A signed transaction can give someone else everything they need to submit that spend.

### Which revision do I need?

| Input | December 30 revision 3 | December 19 revision 2 |
| --- | --- | --- |
| Current observations for every input | Required for both readers | No freshness check |
| Supported Logic branch with a SHA-256 condition | Supported | Supported |
| Ordinary fee inputs interleaved with script-hash inputs | Supported | Use December 30 revision 3 |
| Non-empty public transaction payload | Requires independent `payloadHex` | Use December 30 revision 3 |

Keep the original Logic project and compare its rebuilt lock with your independently recorded output. For Co-sign, supply the original input order, a separate coin record for every input and the complete request with supported Schnorr signature slots. Only unbound ordinary fee coins with a single required signature are supported.

For a non-empty payload, obtain the bytes from the agreed project records, independently of the request. Include their exact lowercase hexadecimal encoding as `payloadHex` in the same record as `network`, `spendId`, `observation` and `coins`. A missing value represents an empty payload. The Co-sign reader rejects a mismatch or a payload above 8,192 bytes. Stop if you cannot explain the bytes. A public payload must contain no secrets.

## Verify before opening

Obtain the checksum from a trusted copy of this repository, ideally a revision you saved independently. A matching hash proves that two copies are identical. A file and checksum supplied together by an untrusted source cannot establish authorship.

The expected ZIP SHA-256 for this release is

```text
be4d395343da55529452c31a5adc1184a03f57222e18ebf7dc1e69a6707488e6
```

Save the ZIP and [SHA256SUMS](../releases/20261230-r3/SHA256SUMS) in one directory. Verify the archive **before** extracting it. Use a new folder for the extracted files.

### Linux

```sh
head -n 1 SHA256SUMS | sha256sum -c - &&
  unzip covex-recovery-20261230-r3.zip -d offline &&
  (cd offline && tail -n +2 ../SHA256SUMS | sha256sum -c -)
```

### macOS

```sh
head -n 1 SHA256SUMS | shasum -a 256 -c - &&
  unzip covex-recovery-20261230-r3.zip -d offline &&
  (cd offline && tail -n +2 ../SHA256SUMS | shasum -a 256 -c -)
```

### Windows PowerShell

```powershell
$ErrorActionPreference = 'Stop'
$files = 'covex-recovery-20261230-r3.zip','README.txt','project-recovery.html','partial-recovery.html'
$lines = Get-Content -LiteralPath .\SHA256SUMS
if ($lines.Count -ne 4) { throw 'Unexpected checksum list' }
for ($i = 0; $i -lt $files.Count; $i++) {
    $file = $files[$i]
    $path = if ($i -eq 0) { $file } else { Join-Path offline $file }
    $hash = (Get-FileHash -LiteralPath $path -Algorithm SHA256).Hash.ToLowerInvariant()
    if ($lines[$i] -cne "$hash  $file") { throw "Stop. Checksum mismatch for $file" }
    if ($i -eq 0) { Expand-Archive -LiteralPath $path -DestinationPath offline }
    Write-Output "$file OK"
}
```

### Node.js 22

From the repository root, `node scripts/verify-kit.mjs` checks the included ZIP. To verify the extracted files too, pass both paths.

```sh
node scripts/verify-kit.mjs /path/to/covex-recovery-20261230-r3.zip /path/to/offline
```

If any check fails, leave the kit closed. Keep your original copies and recheck the release and the download. Never send anyone your project, signatures, key material or preimages for troubleshooting.

Revision 2 checks every supplied representation of the covenant binding and authorizing input. If records disagree, keep the originals and read the output again from an independent node.

Revision 3 checks the acceptance and availability reported for the original transaction and each output. A displaced parent or an uncertain transaction cannot establish a spendable successor. Read the original transaction and outputs again before acting.

## Obtain a coin record

Use a separate device with a trusted, synchronized Kaspa mainnet node and a client that exposes covenant bindings. Keep the offline device disconnected. Confirm both clocks before starting. The readers can compare records and enforce the time limit. They cannot authenticate a node response or detect a later spend.

1. Rebuild the project address and compare it with your original funding records. For Co-sign, independently confirm each contract and fee outpoint with the participants. An outpoint consists of a transaction ID and an output index.
2. Check `getServerInfo` for mainnet, `isSynced: true` and `hasUtxoIndex: true`. Record the UTC time in milliseconds as `observedAtMs` when you start the lookup.
3. Read `getBlockDagInfo`, request `getUtxosByAddresses` for every expected address, then read `getBlockDagInfo` again. If the sink or virtual DAA score changed, repeat the lookup. Record the common sink hash as `tipHash` and the virtual DAA score as `tipDaaScore`.
4. Find each expected transaction ID and index in the returned unspent outputs. Copy the exact whole sompi amount and block DAA score as decimal strings. Use the script version and lowercase script bytes separately. Check the coinbase flag and covenant binding. Never infer that a coin is unbound from a client that omits this information.
5. If any outpoint is missing or spent, stop. Check for an independently verifiable successor and start a new review for the current output. Never change the timestamp on an old record or assume that a payment to the same address is a successor.

Save a UTF-8 JSON file with one observation for the entire lookup. The **Logic** reader accepts unbound, non-coinbase version 0 P2SH inputs only. For a single input, the following shows the required structure. Replace every placeholder, including the zero time and example index. Mark an input unspent only after confirming the exact entry.

```json
{
  "network": "mainnet",
  "observation": {
    "schema": "covex.unspent.v1",
    "synced": true,
    "observedAtMs": 0,
    "tipHash": "<64 lowercase hex characters>",
    "tipDaaScore": "<decimal score>"
  },
  "coins": [{
    "txid": "<64 lowercase hex characters>",
    "index": 0,
    "amountSompi": "<whole sompi>",
    "unspent": true,
    "blockDaaScore": "<decimal score>",
    "version": 0,
    "scriptHex": "<lowercase script bytes without version>",
    "isCoinbase": false,
    "covenantId": null
  }]
}
```

For **Co-sign**, follow the record format shown in `partial-recovery.html`. Use the original spend ID, every required binding and the independently verified payload when present.

Both readers require a new observation after **15 minutes**. A future timestamp or a clock that moves backwards during review also blocks export. On expiry the Logic reader closes the review and clears the selected coin file. Keep the original request, project and approvals separately. After expiry, collect a fresh record and check the entire payment again. Confirm the inputs with your node before signing or submitting.

## Prepare a transaction

1. Open the appropriate file from the extracted directory in a top-level browser tab on a trusted offline device. Check that the address starts with `file:`.
2. Compare the output, network, amount, lock and branch with records obtained independently. A previous output can have been spent since you saved it.
3. Review each recipient, fee, signature and condition. Use an external signer with explicit transaction review where required. For Co-sign, the supported slots use Schnorr and SIGHASH_ALL. See [the file exchange guide](https://github.com/CovexStudio/Covex/blob/fbfc07f69189a9ce8cfddf40807499d5153f6b88/docs/partial-recovery.md).
4. Export the transaction or validation request. The Co-sign export has check-only mode enabled. Use a compatible node to check current inputs and applicable rules. Submission requires a separate deliberate action and network access. Follow up independently for confirmation.

```mermaid
sequenceDiagram
    participant N as Trusted node
    participant T as Offline tool
    participant S as External signer
    N-->>T: Transfer verified public input records
    T->>S: Present the transaction for review
    S-->>T: Return approved signatures
    T->>T: Verify and assemble
    T-->>N: Transfer export for a separate check
    Note over N,T: Submission requires a separate decision
```

Arrows represent manual file transfers between devices. The offline tool has no node connection. The [Logic project guide](project-recovery.md) explains the single-input limits. A lost signature, missing preimage or unsatisfied time constraint cannot be replaced by a recovery file.

## Reproduce the archive

The website, source repository and offline downloads can update separately. If your checkout lacks the matching release reference, verify the downloaded ZIP against its independently trusted dated manifest. Wait for the matching source before attempting to reproduce that release.

Use a trusted [Covex checkout](https://github.com/CovexStudio/Covex) containing `frontend/tools/checksums/20261230-r3.sha256`. Compare that file with the [dated manifest](../releases/20261230-r3/SHA256SUMS) before building. In `frontend/`, run

```sh
npm ci
node tools/package-recovery.mjs dist/tools
```

The build pins the HTML and ZIP digests. It stops on drift. The cold signer, Project reader and historical project checksum remain separate.

<span id="previous-release"></span>

## Previous releases

The [December 30 revision 2 archive](../releases/20261230-r2/covex-recovery-20261230-r2.zip?raw=true) has SHA-256 `810448100e8bf04245171f7f9bdbaf21e4d3db0cdb4790c20c5a942e75285c16`. Use its [matching manifest](../releases/20261230-r2/SHA256SUMS) and `node scripts/verify-kit.mjs --release 20261230-r2`. Retain the original files. Use revision 2 to inspect records with more than one binding field.

The [December 30 archive](../releases/20261230/covex-recovery-20261230.zip?raw=true) has SHA-256 `b52a94ba1395e0d53cba97e0e8f77c35eff6aafa4e24a9e8e85743bba0d60731`. Use its [matching manifest](../releases/20261230/SHA256SUMS) and `node scripts/verify-kit.mjs --release 20261230`. Retain the original files. Use revision 2 to inspect records with more than one binding field.

The [December 27 revision 2 archive](../releases/20261227-r2/covex-recovery-20261227-r2.zip?raw=true) has SHA-256 `225284a86463518b6549e1418f79d1dff936cd64d15376572b6de3c679d717c9`. Use the [matching manifest](../releases/20261227-r2/SHA256SUMS) and `node scripts/verify-kit.mjs --release 20261227-r2`. It accepts original public Logic projects and Co-sign v1 requests. Use the December 30 archive to check a saved project recovery bundle or a supported transfer to a second project.

**Check the archive name and digest.** Both the December 21 and December 26 ZIPs contain an older `README.txt` label that says `Release 2026-12-20`. Its date cannot identify the readers. Compare the ZIP and every extracted file with the manifest under the matching dated path. Keep historical files unchanged.

The [original December 27 ZIP](../releases/20261227/covex-recovery-20261227.zip?raw=true) has SHA-256 `e9ea703f6126a8b0517f1670dc643685511dcd2fca2515b74e6136ddb081b8c8`. Compare [its manifest](../releases/20261227/SHA256SUMS) with a trusted copy. Both readers require current observations. The Logic reader can leave old controls visible after an export is refused if the clock changes or a browser timer runs late. Revision 2 clears those controls immediately. The Co-sign reader is identical.

To check a saved copy of the original December 27 kit with the verifier in this checkout, supply both paths. For another historical release, replace the release ID and both paths together. Use a separate extraction folder for each version.

```sh
node scripts/verify-kit.mjs --release 20261227 /path/to/covex-recovery-20261227.zip /path/to/offline-20261227
```

The [December 26 ZIP](../releases/20261226/covex-recovery-20261226.zip?raw=true) has SHA-256 `c85085098fb7ddcb8d52dbf9b2ffc1b25e6e507b94f1e5cc959108326060bcc5`. Check [its manifest](../releases/20261226/SHA256SUMS) with `node scripts/verify-kit.mjs --release 20261226`. It includes the same Co-sign reader as December 27 revision 2. Its Logic reader checks project consistency and relies on a manual check for unspent inputs.

The [December 21 ZIP](../releases/20261221/covex-recovery-20261221.zip?raw=true) and [checksums](../releases/20261221/SHA256SUMS) remain available. Its ZIP SHA-256 is `e1a7a67d03ca54e45b79d2b7425d9c330eaded915975461541e2d1b50c5e6a64`. Use `node scripts/verify-kit.mjs --release 20261221` to check a saved copy. Neither reader in that ZIP enforces observation freshness. A matching historical record can describe an output that has already been spent.

The [December 20 ZIP](../releases/20261220/covex-recovery-20261220.zip?raw=true) and [checksums](../releases/20261220/SHA256SUMS) remain available. Its ZIP SHA-256 is `b2399ebd1cde6c4be7180ebdb5ef379a804236e69792d6a131bc5777d9e8c6b3`. Verify with `node scripts/verify-kit.mjs --release 20261220`. To reproduce it, use the [December 20 source](https://github.com/CovexStudio/Covex/tree/c676ab7e0d113f8928129afec003d9f79cc17ff6/frontend). The December 21 kit updates the shared Raw script parser in the Logic tool. Both editions use identical Co-sign HTML. A data push alone cannot identify a spending path.

The [December 19 revision 2 ZIP](../releases/20261219-r2/covex-recovery-20261219-r2.zip?raw=true) added SHA-256 paths in the Logic tool. Its ZIP SHA-256 is `59c2313be1b624b26a74af43afbcf2c8b6d3b36ef746a9a932adeffb9167082e`. Check the [revision 2 manifest](../releases/20261219-r2/SHA256SUMS) with `node scripts/verify-kit.mjs --release 20261219-r2`. To reproduce that archive, run the build commands above from [a matching checkout](https://github.com/CovexStudio/Covex/tree/ec9634358f58f45311bb0ac049cc212319485be7/frontend).

If you saved [the original ZIP](../releases/20261219/covex-recovery-20261219.zip?raw=true), use its [original manifest](../releases/20261219/SHA256SUMS). Its SHA-256 is `846fe851b23e99f03f461638fe52b6b0b442cfd7291295e1eac01bbd765aff24`. Run `node scripts/verify-kit.mjs --release 20261219` to check the archived file. For your own files, append the ZIP path and extraction directory. To reproduce it, use [the original Covex source](https://github.com/CovexStudio/Covex/tree/ce836b54b9b92f479ad0f1aca0bde13837da3c94/frontend) with the build commands above. Keep the releases in separate directories.
