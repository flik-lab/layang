---
id: "0004"
title: One YAML file per gRPC scenario, with revisions
status: accepted
date: 2026-11-11
deciders: [ muhammad.fithraturrahman ]
elements: [layang.core.scenarios, layang.mocks.grpcmock, layang.renderer.mockui, layang.workspace]
options:
  - name: One file per method holding all its scenarios
    note: large files, merge conflicts, slow to index
  - name: One file per scenario, with a revision and a content hash
    chosen: true
---

## Context
Workspaces grew to thousands of scenarios. Edits from the desktop, the CLI and a text editor must not overwrite each other, and a running mock must say which revision it serves.

## Decision
`GrpcScenarioRepository` is the only store of scenario bodies: `mocks/grpc/scenarios/<method>/<scenario>.scenario.yml`. Saves check the expected revision and content hash. The mock server takes only parsed scenarios from it. Save does not mean Activate; Manual Send needs the saved and the applied revision to match.

## Consequences
Old `methods/*.mock.yml` files are imported once, after a verified backup. The catalog index is a cache and never the truth. See `docs/FILE_BASED_GRPC_SCENARIOS.md` and `docs/architecture/canonical-grpc-v3-and-quality-gates.md`.
