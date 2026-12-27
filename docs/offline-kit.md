# Check your offline recovery tools

**[Download the December 26 ZIP](../releases/20261226/covex-recovery-20261226.zip?raw=true)**&emsp;[Reference checksums](../releases/20261226/SHA256SUMS)&emsp;[Verification script](../scripts/verify-kit.mjs)

This kit is for people with a Logic Studio project or a Co-sign request. If you have a covenant recovery kit instead, keep the [standalone signer and Project reader](../README.md#verify-the-december-20-signer) together. The files are different.

| What you saved | Open locally | What you still need |
| --- | --- | --- |
| Public Logic Studio v1 project | `project-recovery.html` | One supported output, original branch, required signers and any required witness |
| Mainnet Co-sign v1 request | `partial-recovery.html` | Independent records for every input and all required external approvals |
| Application or source archive | Neither | A compatible spend project or recovery kit plus the original coin and branch information |

Neither HTML file asks for a private key or broadcasts. Keep any preimage private until you intend to reveal it. A signed transaction can give someone else everything they need to submit that spend.

### Which revision do I need?

| Input | December 26 | December 19 revision 2 |
| --- | --- | --- |
| Supported Logic branch with a SHA-256 condition | Supported | Supported |
| Ordinary fee inputs interleaved with script-hash inputs | Supported | Use December 26 |
| Non-empty public transaction payload | Requires independent `payloadHex` | Use December 26 |

Keep the original Logic project and compare its rebuilt lock with your independently recorded output. For Co-sign, supply the original input order, a separate coin record for every input and the complete request with supported Schnorr signature slots. Only unbound ordinary fee coins with a single required signature are supported.

For a non-empty payload, obtain the bytes from the agreed project records, independently of the request. Include their exact lowercase hexadecimal encoding as `payloadHex` in the same record as `network`, `spendId` and `coins`. A missing value represents an empty payload. The [offline verifier](https://github.com/CovexStudio/Covex/blob/main/frontend/src/lib/partialRecovery.js) rejects a mismatch or a payload above 8,192 bytes. Stop if you cannot explain the bytes. A public payload must contain no secrets.

## Verify before opening

Obtain the checksum from a trusted copy of this repository, ideally a revision you saved independently. A matching hash proves that two copies are identical. A file and checksum supplied together by an untrusted source cannot establish authorship.

The expected ZIP SHA-256 for this release is

```text
c85085098fb7ddcb8d52dbf9b2ffc1b25e6e507b94f1e5cc959108326060bcc5
```

Save the ZIP and [SHA256SUMS](../releases/20261226/SHA256SUMS) in one directory. Verify the archive **before** extracting it. Use a new folder for the extracted files.

### Linux

```sh
head -n 1 SHA256SUMS | sha256sum -c - &&
  unzip covex-recovery-20261226.zip -d offline &&
  (cd offline && tail -n +2 ../SHA256SUMS | sha256sum -c -)
```

### macOS

```sh
head -n 1 SHA256SUMS | shasum -a 256 -c - &&
  unzip covex-recovery-20261226.zip -d offline &&
  (cd offline && tail -n +2 ../SHA256SUMS | shasum -a 256 -c -)
```

### Windows PowerShell

```powershell
$ErrorActionPreference = 'Stop'
$files = 'covex-recovery-20261226.zip','README.txt','project-recovery.html','partial-recovery.html'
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
node scripts/verify-kit.mjs /path/to/covex-recovery-20261226.zip /path/to/offline
```

If any check fails, leave the kit closed. Keep your original copies and recheck the release and the download. Never send anyone your project, signatures, key material or preimages for troubleshooting.

## Prepare a transaction

1. Open the appropriate file from the extracted directory in a top-level browser tab on a trusted offline device. Check that the address starts with `file:`.
2. Compare the output, network, amount, lock and branch with records obtained independently. A previous output can have been spent since you saved it.
3. Review each recipient, fee, signature and condition. Use an external signer with explicit transaction review where required. For Co-sign, the supported slots use Schnorr and SIGHASH_ALL. See [the file exchange guide](https://github.com/CovexStudio/Covex/blob/main/docs/partial-recovery.md).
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

Use a trusted [Covex checkout](https://github.com/CovexStudio/Covex) containing [the matching release references](https://github.com/CovexStudio/Covex/blob/main/frontend/tools/checksums/20261226.sha256). In `frontend/`, run

```sh
npm ci
node tools/package-recovery.mjs dist/tools
```

The build pins the HTML and ZIP digests. It stops on drift. The cold signer, Project reader and historical project checksum remain separate.

<span id="previous-release"></span>

## Previous releases

The [December 21 ZIP](../releases/20261221/covex-recovery-20261221.zip?raw=true) and [checksums](../releases/20261221/SHA256SUMS) remain available. Its ZIP SHA-256 is `e1a7a67d03ca54e45b79d2b7425d9c330eaded915975461541e2d1b50c5e6a64`. Use `node scripts/verify-kit.mjs --release 20261221` to check a saved copy. The December 26 reader rejects ambiguous project files and preserves historical script bytes for inspection. Keep your original export when reviewing older locks. Co-sign HTML is unchanged.

The [December 20 ZIP](../releases/20261220/covex-recovery-20261220.zip?raw=true) and [checksums](../releases/20261220/SHA256SUMS) remain available. Its ZIP SHA-256 is `b2399ebd1cde6c4be7180ebdb5ef379a804236e69792d6a131bc5777d9e8c6b3`. Verify with `node scripts/verify-kit.mjs --release 20261220`. To reproduce it, use the [December 20 source](https://github.com/CovexStudio/Covex/tree/c676ab7e0d113f8928129afec003d9f79cc17ff6/frontend). The December 21 kit updates the shared Raw script parser in the Logic tool. Both editions use identical Co-sign HTML. A data push alone cannot identify a spending path.

The [December 19 revision 2 ZIP](../releases/20261219-r2/covex-recovery-20261219-r2.zip?raw=true) added SHA-256 paths in the Logic tool. Its ZIP SHA-256 is `59c2313be1b624b26a74af43afbcf2c8b6d3b36ef746a9a932adeffb9167082e`. Check the [revision 2 manifest](../releases/20261219-r2/SHA256SUMS) with `node scripts/verify-kit.mjs --release 20261219-r2`. To reproduce that archive, run the build commands above from [a matching checkout](https://github.com/CovexStudio/Covex/tree/ec9634358f58f45311bb0ac049cc212319485be7/frontend).

If you saved [the original ZIP](../releases/20261219/covex-recovery-20261219.zip?raw=true), use its [original manifest](../releases/20261219/SHA256SUMS). Its SHA-256 is `846fe851b23e99f03f461638fe52b6b0b442cfd7291295e1eac01bbd765aff24`. Run `node scripts/verify-kit.mjs --release 20261219` to check the archived file. For your own files, append the ZIP path and extraction directory. To reproduce it, use [the original Covex source](https://github.com/CovexStudio/Covex/tree/ce836b54b9b92f479ad0f1aca0bde13837da3c94/frontend) with the build commands above. Keep the releases in separate directories.
