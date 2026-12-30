# Preparing a recovery kit

For a plan saved in Build, keep the [Build reader](../build/v1/covex-build-recovery-v1.zip?raw=true), the [archive checksum](../build/v1/SHA256SUMS) and the [file instructions](../build/v1/README.txt). Check the ZIP against an independently trusted reference before opening it. Keep the plan checksum separate. A match between two files does not establish that the transaction is accepted or that the output is unspent.

First [identify your file](../README.md#which-file-do-you-have). A public source archive and a recovery project can both contain a file named `project.json`. Check the format and the original export method before selecting a tool. Never enter private wallet information into a downloaded event page.

For each funded coin, keep the network, transaction ID, output index, amount, script, spending conditions and recovery instructions together. A successor transaction can change the live outpoint and the required witness. Update the record when the state changes. Store sensitive material separately.

[Verify both files](../README.md#verify-the-december-20-signer)&emsp;[Open the download page](https://covexstudio.github.io/covex-recovery/)&emsp;[Builder source](https://github.com/CovexStudio/Covex/tree/main/frontend/tools/cold-recovery)

<picture>
  <source media="(max-width: 720px)" srcset="../assets/guide/ecosystem-mobile.svg">
  <img src="../assets/guide/ecosystem.svg" alt="Covex publishes the interface. Covex Wallet signs after approval. Kaspa verifies the spend. Offline recovery provides a separate path for supported contracts." width="1200">
</picture>

For a public Logic Studio v1 project or a mainnet Co-sign v1 request, [verify the December 30 revision 3 ZIP](offline-kit.md). Both readers in the ZIP require [current independent coin records](offline-kit.md#obtain-a-coin-record). The rest of this guide covers the standalone signer.

## What to keep

A trusted revision of the HTML, the matching [Project reader](../family-project.js) and an independently retained [checksum manifest](../releases/cold-20261220-r2/SHA256SUMS).

The recovery kit JSON for each covenant you depend on. Retain the original script, network, branch rules and any updated state needed to identify the current output.

A separate, protected backup of the wallet credentials you control. Do not include wallet secrets in a project file, issue, screenshot or support message.

The requirements for each branch. Record who must supply an outcome, preimage or co-signature and whether an independent refund actually exists.

A family project file lists contracts. It cannot authorize spending. A recovery kit describes a specific covenant. A wallet recovery phrase restores a wallet. These items serve different purposes.

## Check the branch

Look up the exact kind and branch in **Claimability for this kit**. The [source matrix](https://github.com/CovexStudio/Covex/blob/main/frontend/src/lib/redeemer/covenantRedeemer.js) describes the conditions. The local builder must also implement the required transaction and witness format.

| Example | What the branch can require |
| --- | --- |
| Single signature | Authorization by the key committed in the script |
| Absolute or relative lock | A valid signature and the required chain threshold or delay |
| Hashlock or time-limited claim | The correct preimage and any other required signature |
| Cooperative close | All signatures required for the exact transaction |
| Refund | A dedicated refund path, its eligible signer and its timeout |
| Oracle-dependent payout | The configured resolver signature or revealed secret, as defined in the original rule |

A timeout does not create a refund path by itself. A displayed outcome cannot supply a missing resolver signature. For a stateful covenant, verify that your kit, redeem script and outpoint match the current state.

## Practice without signing

After [checking both files](../README.md#verify-the-december-20-signer), disconnect the device from the network and open the local HTML in a current browser. Wait for **Local signer ready**. If the page says **Public inspection only**, open the verified HTML directly on the offline device. Confirm that the kit importer appears and that the family project section is available. You can stop here without entering any private information.

For software testing, use disposable fixtures only. The [source checks](../README.md#reproduce-the-files) compare claimability data and satisfiers and check the browser glue code. They cannot establish that an arbitrary real output remains spendable.

## Troubleshooting

| Symptom | Next step |
| --- | --- |
| Checksum mismatch | Stop. Confirm all files came from the same trusted revision. A saved GitHub file viewer page is HTML around a file, not its raw bytes. |
| Offline tool fails to initialize | Confirm the complete HTML was saved and the browser allows local WebAssembly. Recheck integrity before opening another copy. |
| Family project does not load | Check that the adjacent filename is exactly `family-project.js`. A project file and a recovery kit have different formats. |
| Lookup shows no matching output | Check the network, transaction ID and index. Trace any later spends and transitions. Do not sign against a guessed output. |
| Required evidence is missing | Wait for the specified evidence or inspect a documented, independently satisfiable refund. |
| A submission reply is lost | Look up the exact transaction ID and current outpoint status before any further attempt. |

## Glossary

**Outpoint** means the transaction ID and output index together. **Sompi** are integer currency units, with 100,000,000 per KAS. A **preimage** is a value whose hash matches the contract's commitment. A **witness** supplies data required by an input. **wRPC** is a network interface to a Kaspa node.

[Contributing](../CONTRIBUTING.md)&emsp;[MIT license](../LICENSE)
