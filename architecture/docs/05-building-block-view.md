# 5. Building block view

## 5.1 Level 1: Layang

{{figure c2 "C2 · Containers"}}

| Building block | Responsibility |
|---|---|
| {{element layang.renderer}} | The window: editors, viewers, UI state. |
| {{element layang.main}} | Windows, files, Git, certificates, transports and runtimes. |
| {{element layang.mocks}} | gRPC, REST and WebSocket mocks (in the utility runtime) and Web Access (in the main process). |
| {{element layang.utility}} | Runs the mocks, native gRPC calls and large payloads. |
| {{element layang.transport}} | One disposable process per gRPC-Web transport. |
| {{element layang.cli}} | The same features without the desktop app. |
| {{element layang.core}} | Workspace codec, scenarios, matchers, proto loading. |
| {{element layang.workspace}} | The shared files. |
| {{element layang.settings}} | Per-machine settings and secrets. |

## 5.2 Level 2: Workbench UI

{{figure c3-renderer "C3 · Workbench UI"}}

Features live in `app/playground/features/<name>/`. Only the preload bridge talks to the main process.

## 5.3 Level 2: Electron main process

{{figure c3-main "C3 · Electron main process"}}

## 5.4 Level 2: Utility runtime

{{figure c3-utility "C3 · Utility runtime"}}

## 5.5 Level 2: Mock servers

{{figure c3-mocks "C3 · Mock servers"}}

## 5.6 Level 2: CLI

{{figure c3-cli "C3 · CLI"}}

## 5.7 Level 2: Shared library

{{figure c3-core "C3 · Shared library"}}
