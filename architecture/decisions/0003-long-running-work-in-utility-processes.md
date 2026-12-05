---
id: "0003"
title: Long-running runtime work runs in utility processes
status: accepted
date: 2026-09-16
deciders: [ muhammad.fithraturrahman ]
elements: [layang.utility, layang.utility.runtimecore, layang.utility.payloads, layang.transport, layang.main.runtimehost]
options:
  - name: Everything in the main process
    note: a busy stream or a crash freezes or kills every window
  - name: A utility runtime plus disposable transport processes
    chosen: true
---

## Context
Streams, large payloads and native gRPC calls can run for minutes and hold a lot of memory.

## Decision
A long-lived utility process is the default owner of the gRPC, REST and WebSocket mocks, native gRPC calls and large payload documents; the main process only routes lifecycle commands. `LAYANG_RUNTIME_MODE=main` keeps the old path as a rollback. Each gRPC-Web transport runs in its own disposable utility process that also holds its payload documents. The main process talks to them with command, response and event envelopes. Commands have a deadline (60 s by default) and at most 128 can be pending.

## Consequences
A crash in a transport loses one call, not the app. Late responses after a timeout are ignored. The protocol in `lib/runtime/runtime-protocol.cjs` is a contract between processes and is tested on its own.
