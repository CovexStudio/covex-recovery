Covex Build recovery, version 1

Use only the original recovery plan saved in Build before funding. This tool compares public records and reconstructs a narrow class of unsigned withdrawals. It cannot authenticate a node, certify a creator, restore a lost key, provide a missing witness or send a transaction.

Before opening the reader

Obtain the release and its SHA-256 from independently trusted locations. Verify the archive before extraction. Check the extracted reader against build-recovery.sha256 and the independently verified release. Disconnect the computer and open build-recovery.html in a current browser. No installation, account, extension or website is required. Never paste a private key, seed, signature, password or service credential.

Keep the original plan byte for byte. Bring the separate 64-character SHA-256 that you saved at the funding review. Do not copy a fresh checksum from the same untrusted file. The plan describes the expected funding transaction only. An accepted funding record does not establish that its output remains unspent.

Public transaction record

Confirm the submitted transaction against an independently synchronized Kaspa mainnet node and its accepted history. Match the transaction to its accepted block and check for displacement or reorganization. Check every previous output on that history. Use the complete ordered transaction as indexed JSON up to 2 MiB. Do not guess missing inputs, replace a missing amount with zero or supply a mempool result as acceptance. Keep the public inputs and change addresses separate from your records for sharing.

The top level must contain network "mainnet", the lowercase 64-hex transaction_id, is_accepted true, and arrays named inputs and outputs. For each input retain its numeric index, lowercase previous_outpoint_hash, numeric previous_outpoint_index and previous_outpoint_amount in sompi. For each output retain its numeric index, amount in sompi, script_public_key_version 0 and lowercase script_public_key without the version prefix. Supply the actual covenant_id and numeric covenant_authorizing_input together for bound outputs. Omit both for unbound outputs. Use exact decimal strings for amounts. Do not include signing material.

Independent coin record

Use a synchronized node with a UTXO index. Compare getServerInfo and getBlockDagInfo before and after getUtxosByAddresses for the funding lock. Check the network, sink hash and virtual DAA score. If the view changes during collection, collect again. Only use the single exact unspent entry the node returned. If missing, stop and investigate its successor independently. A funding transaction, prior receipt or earlier screenshot cannot establish a current coin.

Use a separate UTF-8 JSON file up to 32 KiB, with exactly three fields. Set network to "mainnet". Set observation to an object containing schema "covex.unspent.v1", synced true, tipHash as 64 lowercase hex characters, tipDaaScore as a positive decimal string and observedAtMs as the actual UTC Unix milliseconds at observation, a JSON integer. Set coins to a one-entry array. The entry contains only txid as 64 lowercase hex, index 0, amountSompi as a decimal string, version 0, scriptHex without the version prefix, isCoinbase false, covenantId as the binding hex or null for an unbound output, unspent true and blockDaaScore as a positive decimal string. Include every field. The reader accepts synchronized records less than 15 minutes old, subject to the local clock. Recheck after a clock change, expiry or possible reorganization.

What the outputs mean

A comparison receipt binds the independently recorded funding and coin files by SHA-256. It contains an observation, never approval or a live guarantee. Keep a separate record for every observed successor. This reader compares only the original output at index zero.

The only supported reconstruction spends one unbound output through a complete signature-only dispatch, with a constant public key and optionally a single constant score or relative age. Choose an entry explicitly. Review the required key, sequence, lock time, payment, recipient, modeled fee and exact output. A relative age is measured from the recorded block score. A positive absolute lock must be strictly below the recorded tip. A delayed alternative cannot outrank an earlier valid payout. The two paths compete for the same coin.

The unsigned request contains empty signature slots. Only a holder of the required signing key can complete that path. If the holder disappears, look for a separate reachable branch. A missing required proof, key, observer statement or collaborator can permanently prevent a spend. The file is not a Co-sign request, Logic kit or Cold signer payload. Use a compatible independent transaction builder and signer. Recheck amounts, fees, storage mass, signatures, script execution and current unspent status before separate submission. Keep private exchanges off the public recovery medium.

Manual paths

Raw or unrecognized dispatch, stateful or bound exits, multi-input transitions, multi-key signatures, variable proofs, successor actions and external evidence require separate tools and per-exit validation. A record match does not prove any such exit. Only claim independent recovery after actually rehearsing that exact path with the necessary artifacts, keys, witnesses, timing and costs. Preserve the program, source, public constructor values, compiler revision, scripts, state, settlement terms and original funding reference even when this version cannot assemble the exit.

Using the detached command

The optional command needs Node.js 22.22 or a compatible later version. It reads local files only. Run it from a clean directory, with no loaded Node hooks or untrusted environment options. Keep the receipt and request in a private location. The output filenames must be unused. Only use files from a successful run.

Run node check.mjs plan.json SHA256 accepted.json coin.json receipt.json

Replace SHA256 with the independent checksum. To reconstruct an eligible unsigned exit, run node check.mjs plan.json SHA256 accepted.json coin.json new-receipt.json terms.json unsigned.json

Supply a small UTF-8 terms object of up to 4 KiB. Use only string fields entry, recipient, lockTime, sequence and feeSompi. Choose the exact entry name and a valid mainnet key address that you independently verified. Read lockTime and sequence from that exit's direct object and feeSompi from its encoding object, only for a branch marked offline-unsigned. The reader checks those values against the script and measured request. No private information is needed.
