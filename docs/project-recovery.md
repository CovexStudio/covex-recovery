# Recover a Logic Studio project

Use this route if you saved a **version 1 public Logic Studio project**, including all required public keys. For a cold recovery kit or family project, [use the original two files](../README.md#save-and-verify). The formats serve different purposes.

## Prepare while you have access

1. Save your exported project JSON, its original locking address, transaction ID, output index, script and exact amount in sompi. Record each successor output separately. Keep the keys, approvals and preimages required by the relevant branch secure and separate.
2. Save the [standalone HTML](https://covex.studio/tools/project-recovery.html) as `project-recovery.html`. Use **Save link as**. Opening it online only displays download instructions.
3. Save [the SHA-256 reference](../project-recovery.sha256) from a trusted revision. A checksum downloaded with a file cannot independently establish who published it.
4. Verify the file before opening it. Keep a working copy on protected offline storage. Verify again before reuse.

On Linux, in the directory containing both files, run `sha256sum -c project-recovery.sha256`. On macOS use `shasum -a 256 -c project-recovery.sha256`. With Node.js 22 and this repository, the [offline verifier](../scripts/verify-project.mjs) also checks the historical files.

```sh
node scripts/verify-project.mjs /path/to/project-recovery.html
```

On Windows PowerShell, use the directory containing both downloaded files.

```powershell
$expected = (Get-Content -LiteralPath .\project-recovery.sha256 -Raw).Split(' ')[0]
$actual = (Get-FileHash -LiteralPath .\project-recovery.html -Algorithm SHA256).Hash
if ($actual -ne $expected) { throw 'Checksum mismatch. Do not open the file.' }
```

## Reconstruct and export

Open the verified file locally in an isolated browser. Do not type a wallet key or recovery phrase. Select the public JSON project. Check its displayed address against your original record. The checksum inside the project checks internal consistency. It cannot prove the identity of the creator.

Choose the path and supply the unspent output information obtained independently from a trusted node. Check that the lock has version 0, the script matches your saved project, and the coin has no covenant ID. Confirm any time or relative delay requirements separately. An alternative path may remain available after a refund path opens.

| Step | Where | Result |
| --- | --- | --- |
| Identify a current output | Trusted node | Outpoint and amount, plus maturity and binding data |
| Rebuild the spend | Offline tool | One input and one output with fee, lock time and sequence |
| Approve the transaction | Separate compatible signer | Each required participant reviews the entire version 1 transaction and signs input 0 with Schnorr SIGHASH_ALL |
| Assemble | Offline tool | Verified signatures in script order and a transaction JSON export |
| Validate and submit | Your node or independent compatible client | Check execution and relay policy first. Submit only after explicit review. Check confirmation separately. |

The signer must understand the unbound P2SH input and independently check the recipient and fee. Never sign a digest on its own. Supply the returned 64-byte signatures in hex. A trailing SIGHASH_ALL byte is accepted. A required preimage is entered only on the offline device and becomes public with the spend. Anyone with the finished transaction can relay it.

The tool does not discover live coins, hold keys, sign on your behalf, contact a node or broadcast. It verifies the local construction and signature checks. A successful export cannot establish node acceptance. Check whether a previously sent transaction already spent the output before retrying.

## Limits and rebuilding

Unsupported cases include opaque script programs, draft keys, multiple inputs, bound coins, ECDSA and alternative sighash flags. An exact output must leave enough value for the estimated fee without excessive overpayment. The tool applies the [Studio planner limits](https://github.com/CovexStudio/Covex/blob/main/docs/logic-studio.md#funding-and-spending-with-public-keys). For a successor lock, keep the corresponding redeem script and spending information.

From the matching [Covex source](https://github.com/CovexStudio/Covex/tree/main/frontend/tools/project-recovery), run the following in `frontend` with Node.js 22 and the lockfile. Compare the resulting HTML against the independent SHA-256 reference above. If you have a different revision or the digest differs, stop and check the matching release before use.

```sh
npm ci
node tools/project-recovery/build.mjs
node scripts/check-project-recovery.mjs
```

The browser check requires a local Playwright Chromium installation and generates temporary test participants. It verifies a two-of-three signature set and a transaction export without a live wallet or node.
