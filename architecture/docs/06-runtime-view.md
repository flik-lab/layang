# 6. Runtime view

## 6.1 Send a REST request

{{flow send-rest}}

The request leaves from the main process, not from the window. The gate checks the sender first. Limits: 16 MiB per body, 64 MiB per response.

## 6.2 Activate a gRPC mock scenario

{{flow activate-scenario}}

Saving writes a new revision with a compare-and-swap. Activating builds the snapshot from disk inside the main process, so the window cannot choose a body, and the utility runtime replaces the running config. Save never means Active.

## 6.3 Stream a native gRPC call

{{flow grpc-stream}}

Bodies stay in the utility process. The window gets a `documentRef` and pulls only the lines it shows.

## 6.4 A browser app calls the mock

{{flow web-access-call}}

## 6.5 Check a workspace in CI

{{flow ci-validate}}
