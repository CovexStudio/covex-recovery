# Public project recovery bundles

The [December 30 revision 3 ZIP](offline-kit.md) includes a detached project reader for version 1 recovery bundles. Before relying on it, confirm that your independently verified kit accepts a **Public project file or recovery bundle**. Keep the original public project for older readers. A release must include the upgraded reader and its checksums before it can claim bundle support.

## Save both records before funding

In Logic Studio, compare the public keys and spending rules with each participant. Save the original public project. After checking every funding path, save the recovery bundle and record the displayed SHA-256 separately. Compare the copy on another device. Its contents identify participants and the payment terms. Keep it private. Store approvals, signer replies, private keys and any required secrets separately.

The bundle includes the reviewed rule source, public keys, version 1 project checksum, compiler format, exact redeem bytes, version 0 locking script, network, expected amount, conditional exits, witness order, transaction version, fee estimates and input and output commitments. The underlying project checksum binds the artifact to its rules. The outer checksum covers the canonical contents without the checksum field. A checksum stored only inside a file cannot establish who supplied it or what happened on the network.

Before funding there is no recorded output. A matching transaction commitment does not authorize or send a payment.

## Check the original and the current output

On a separate machine, use a synchronized node with independent transaction history and a current UTXO view. Save the complete accepted transaction response with its transaction ID, acceptance flag and indexed inputs and outputs. Amounts above the exact integer range of your reader must be decimal strings. Collect the independent coin record described in the offline reader. Confirm the network, tip, amount, lock, maturity, index and absence of an existing covenant binding. Never supply wallet exports or credentials.

Open the verified project reader locally in a disconnected browser. Load your bundle, compare the checksum and confirm the project address. To record the funding output, select the independent coin file and accepted transaction under **Save a verified funding or renewal reference**. Choose **Check and save updated bundle**. Compare the matched output with the node and save the new checksum. Keep the prior file too.

A supported renewal spends the last recorded output and creates another output at the same lock. Record each step in order using independent evidence for that step. The reader recomputes transaction identity and available exit costs from the remaining amount. Relative delays restart. A path that used to fit can become unaffordable. The version 1 reader preserves up to 32 references. Keep the full history independently. If you have only an old spent record, examine every successor and its actual script with your node. Do not mark the missing coin unspent to recreate history. For a known current output you may use the original public project with the separate independent coin checks.

## A verified transfer to a second project

The linked reader supports one deliberately configured transfer between two public, stateless, unbound Logic projects. An older next-script rule does not contain this information. Keep both project files and save the matched parent output while it is still independently verifiable. If the parent has already been spent, never substitute a current unspent record for a historical one.

Before considering the transfer, compare the selected withdrawal owner, fixed recipient key, receiving project checksum, receiving lock, exact amount and transfer fee limit. The owner who must approve a withdrawal may differ from the recipient. The transfer fee and the receiving withdrawal fee are separate. The parent must offer an independent fallback. Other receiving paths can have their own authority and amounts, so inspect them separately.

After acceptance, open the parent bundle and choose its declared path. Use **Save the receiving project after confirmation**. Supply the complete accepted transfer and a fresh independent coin record for output zero at the receiving lock. The reader rebuilds the exact transfer from the recorded parent and checks the receiving project’s public keys and spending requirements. It requires the complete accepted input and output information. The saved receiving bundle retains its parent plus the matched receiving outpoint. Reopen it independently before choosing another action. No approval or submission transfers between projects.

This version cannot continue through arbitrary successors, nested handoffs, mutable state, bound outputs, private-witness projects or an unknown script. Retain the original evidence and use a separately verified procedure for those cases.

## Who can act

For each path, check the exact threshold and public keys. Losing an essential key prevents completion of that path unless the necessary approval for the same transaction was already saved. Check the other paths separately. A time requirement does not supply missing approvals. A threshold of two out of three still requires two distinct available participants. Compare the lock time and relative sequence with the current chain before requesting signatures.

An exact beneficiary and amount constrain only their own path. A flexible withdrawal requires a deliberate recipient selection. An alternative exit may place funds under a different participant’s control. Check every possible recipient, the fee cap, any minimum and maximum, and renewal obligations. A delay has no guaranteed wall-clock date.

## What the detached reader does

| Operation | Boundary |
| --- | --- |
| Inspect and reconstruct | The reader recompiles version 1 public Logic Studio rules offline and checks the public fields against the script and saved record. |
| Assemble | The reader prepares an unsigned transaction for a matching unbound output. It verifies separately supplied signatures and can export the assembled transaction. |
| Approve | A separate compatible signer must review the entire transaction, including the previous output, recipient and fee. Use input 0 and Schnorr SIGHASH_ALL for this single-input flow. |
| Check | A synchronized node must establish unspent status, maturity, execution, current relay conditions and fees. Use a check-only request and inspect the response. |
| Submit | Submission is a separate explicit online action. Check the original transaction and all outputs before considering another attempt. |

The separate Co-sign reader shows each contract and fee input, the remaining approvals, the signature threshold, any mandatory missing signer and explicitly linked output indexes. It supports the existing version 1 signature-slot format. Store signed files and replies privately. Check every input together before acting.

A completed local reconstruction establishes only that the supplied data fit the supported format. It cannot certify current network acceptance, retained keys, complete proof availability or a future fee. Arbitrary scripts, unknown successors, unsupported witness types and other binding models need their own independently verified recovery procedure. Preserve the exact compiler, original source, public constructor values, state and every successor record for those contracts.
