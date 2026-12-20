# Contributing to Covex Recovery

Use synthetic examples. Never include a real recovery kit, wallet words, private key, preimage or signed transaction in a public report. Describe the affected covenant kind, branch, expected result and the exact offline step that failed.

## Responsible disclosure

For a suspected vulnerability, contact the maintainers privately before publishing a reproduction. If a private reporting channel is unavailable, request one without describing the issue publicly. Include only the tool revision, affected workflow and minimal synthetic inputs.

## Code changes

For the dated ZIP, use the [reproduction guide](docs/offline-kit.md#reproduce-the-archive). Preserve old manifests and release directories when preparing a new release. Keep private-key entry and network submission out of the Logic and Co-sign tools.

For the original signer and Project reader, follow these steps.

1. Change the [upstream builder](https://github.com/CovexStudio/Covex/tree/main/frontend/tools/cold-recovery) and corresponding tests. The distributed HTML contains generated code and an embedded binary.
2. Run the [reproduction commands](README.md#reproduce-the-files) using a clean source checkout. Add a positive case and a refusal case for any changed branch.
3. Exercise loading and export in an isolated browser. Verify that local operation succeeds without fetching any remote dependency. Use test inputs only and never broadcast real transactions.
4. For a release, review the complete generated pair against the intended source revision. Verify both SHA-256 values independently. Do not change a digest just to make a failed verification pass.

## Documentation

Keep the [requirements](docs/index.md) and [verification commands](README.md#save-and-verify) in sync with the tool. Screenshots must show empty or synthetic inputs. See the [artwork generator](https://github.com/CovexStudio/Covex/blob/main/docs/guide-artwork.md).
