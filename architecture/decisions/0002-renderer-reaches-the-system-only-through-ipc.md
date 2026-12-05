---
id: "0002"
title: The renderer reaches the system only through the preload bridge
status: accepted
date: 2026-06-06
deciders: [ muhammad.fithraturrahman ]
elements: [layang.renderer, layang.renderer.bridge, layang.main.trustgate, layang.main.ipc]
options:
  - name: Node integration in the renderer
    note: any script in the window could read files and open sockets
  - name: Sandboxed renderer, preload API, trusted IPC handlers
    chosen: true
---

## Context
The renderer shows content from workspaces and responses that may come from anywhere. A downloaded workspace must not be able to run code on the machine.

## Decision
The renderer runs with `sandbox`, `contextIsolation`, `webSecurity` and no Node integration. It calls `window.layang` and `electronHttp` from the preload file. Every `ipcMain` handler is registered through `trusted-ipc-main.cjs`, which accepts only registered windows, their main frame and the trusted origin. Payloads are typed in `types/electron.d.ts`.

## Consequences
New features add a preload method and a handler, not a direct import. REST calls leave from the main process with `net.fetch`, so CORS does not apply but cookies are not sent. See ADR-0015 in `docs/architecture/adr/` and `docs/architecture/electron-ipc.md`.
