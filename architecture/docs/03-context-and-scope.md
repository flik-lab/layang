# 3. Context and scope

{{figure c1 "C1 · Context"}}

| Neighbour | What passes |
|---|---|
| {{element targets}} | Requests and responses, over HTTP(S), WebSocket and gRPC. |
| {{element clientapp}} | Calls to the mocks instead of the real back end. |
| {{element githost}} | The workspace, as a Git repository. |
| {{element ci}} | CLI runs: validate, mock:check, docs:check. |
| {{element releases}} | Installers, the portable CLI and updates. |
