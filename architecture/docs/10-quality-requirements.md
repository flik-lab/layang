# 10. Quality requirements

| Scenario | Expected |
|---|---|
| A downloaded workspace whose `.git/config` sets `core.hooksPath` is opened | No program runs; Layang asks before running hooks. |
| A stream sends messages for 10 minutes | The window stays responsive; the stream keeps running past 60 s. |
| 5,000 scenarios in one workspace | The catalog shows metadata at once and indexes in the background. |
| The same workspace is checked by the desktop and by `layang validate` | Both report the same problems. |
