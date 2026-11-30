# One-Line Tech Roast

[![make.fun](https://make.fun/badge/competition/u-hamsyh-one-line-tech-roast-9db19b54)](https://make.fun/bounty/u-hamsyh-one-line-tech-roast-9db19b54)
[![make.fun entry](https://make.fun/badge/entry/fynix39/one-line-tech-roast)](https://make.fun/bounty/u-hamsyh-one-line-tech-roast-9db19b54)
[![make.fun bounty](https://make.fun/badge/bounty/u-hamsyh-one-line-tech-roast-9db19b54)](https://make.fun/bounty/u-hamsyh-one-line-tech-roast-9db19b54)

Entry for the [One-Line Tech Roast bounty on make.fun](https://make.fun/bounty/u-hamsyh-one-line-tech-roast-9db19b54): one program that writes a single original roast line about AI to `/output/entry.txt`.

## The line

> I told the AI to be more human. It started replying 'per my last email.'

## Run

Requires Node 22.18 or later. No dependencies, no network access.

```sh
node main.ts
```

This writes the line above to `/output/entry.txt`, validates the 1–160 character gate, and verifies the written file by reading it back. The program is deterministic: every run produces the same bytes.
