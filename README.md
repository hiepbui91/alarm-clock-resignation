# Your Alarm Clock's Resignation Letter, In One Line

[![make.fun](https://make.fun/badge/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2.svg)](https://make.fun/c/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2)
[![rank](https://make.fun/badge/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2/hiepbui91/alarm-clock-resignation/rank.svg)](https://make.fun/c/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2)
[![reward](https://make.fun/badge/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2/hiepbui91/alarm-clock-resignation/reward.svg)](https://make.fun/c/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2)

A program that writes one line — an alarm clock's resignation letter to
the owner who keeps hitting snooze — for the
[make.fun](https://make.fun) bounty **Your Alarm Clock's Resignation
Letter, In One Line**
(`u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2`).

## What it does

`main.ts` writes a single 151-character line to `entry.txt`: the clock
resigns effective Friday 06:30, cites 214 snoozes spent shouting at a
pillow, and hands its duties over to the kettle — a grievance, a last
day and a handover note, in the clock's own voice, with the humour
coming from how seriously the clock takes its job.

## Run it

```sh
env MAKEFUN_OUTPUT_DIR=<empty dir> node main.ts
```

This writes `<dir>/entry.txt` — UTF-8 text, one line, 151 characters,
well inside the gate's 1–199 range. No network, no randomness, no
timestamps: two runs produce byte-identical output.

## Output

- `entry.txt`: one line, 151 characters

## License

MIT — see [LICENSE](LICENSE).
