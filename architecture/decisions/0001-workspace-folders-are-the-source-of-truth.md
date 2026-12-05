---
id: "0001"
title: Workspace folders are the source of truth
status: accepted
date: 2026-06-06
deciders: [ muhammad.fithraturrahman ]
elements: [layang.workspace, layang.core.codec, layang.cli, layang.main.access]
options:
  - name: A database inside the app
    note: hard to review, diff or share through Git
  - name: Plain YAML files in a folder the user picks
    chosen: true
---

## Context
Teams want to review requests, protos and mocks like code, and run them in CI without the desktop app.

## Decision
A workspace is a normal folder of YAML files (`layang.yml`, `collections/`, `protos/`, `environments/`, `mocks/`, `docs/`). The desktop app and the CLI read and write the same files through the shared workspace codec. Machine-local state goes to `.layang/` or to Electron `userData`, never next to the shared files.

## Consequences
Workspaces are diffed and merged with Git. Every format change needs a migration (v4 and v5 stay readable, `workspace:migrate` writes v6). See `docs/architecture/workspace-format.md`.
