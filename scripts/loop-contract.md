## Shared loop contract

Every command in this loop follows the same five rules. This block is copied into each skill from `scripts/loop-contract.md`. Edit it there, then run `node scripts/sync-shared.mjs`.

1. Read `LOOP.md` at the project root. If it does not exist, offer to run `/design-loop init`. Do not fail.
2. Check the step before this one. If it is missing, or the verdict is no, say so and ask whether to continue. Do not silently proceed.
3. Write only your own section of `LOOP.md` and your own detail file. Never edit another step's section.
4. Ignore a section you do not recognize. The file stays open to later additions.
5. Never write a signature. Only a person fills "Signed by".
