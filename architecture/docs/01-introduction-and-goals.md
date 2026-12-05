# 1. Introduction and goals

Layang is a desktop API workbench for REST, WebSocket, gRPC and gRPC-Web. It sends requests, serves mocks, writes docs and runs benchmarks. Everything lives in a workspace folder, so the desktop app, the CLI and Git all work on the same files.

## 1.1 Requirements overview

| # | Requirement |
|---|---|
| R1 | Send REST, WebSocket, gRPC and gRPC-Web requests, unary and server streaming. |
| R2 | Import protos and ZIPs, browse services and methods, keep revisions. |
| R3 | Serve gRPC, REST and WebSocket mocks locally, and gRPC-Web for browsers (Web Access). |
| R4 | Build Markdown and HTML docs, OpenAPI 3.1 and gRPC references. |
| R5 | Do everything above from the CLI too, for CI. |

## 1.2 Quality goals

| # | Goal | What it means |
|---|---|---|
| Q1 | Safe with untrusted workspaces | Opening a downloaded workspace runs no code. |
| Q2 | Git-friendly | Every saved thing is a readable YAML file. |
| Q3 | Responsive with large data | Thousands of scenarios and long streams do not freeze the window. |
| Q4 | Same result everywhere | A scenario behaves the same in the desktop, the CLI and CI. |

## 1.3 Stakeholders

| Who | Expects |
|---|---|
| {{element developer}} | A fast workbench for the APIs they build. |
| {{element frontend}} | Mocks that behave like the real back end, reachable from a browser. |
| {{element ci}} | A CLI that fails the build on a broken workspace. |
