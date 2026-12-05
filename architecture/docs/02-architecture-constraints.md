# 2. Architecture constraints

| Constraint | Why |
|---|---|
| Electron desktop app for Windows and Linux | One code base for both platforms. |
| Works offline and on internal networks | Targets are often internal, with self-signed certificates. |
| The CLI needs no installed Node.js | It ships with a private Node runtime. |
| MIT licence, open source | Published on GitHub. |
| Older workspace formats stay readable | Teams upgrade at different times. |
