# 8. Crosscutting concepts

## 8.1 Three kinds of state

UI state lives in React. Runtime state lives in the mock servers and utility processes. Durable state lives in workspace files. Machine settings live in `userData`. None of them is copied into another as the truth.

## 8.2 Security

Sandboxed renderer, trusted IPC gate, a Content-Security-Policy and locked Electron fuses. Only granted folders are opened. Git hooks of a repository run only after consent. Imported CAs are trusted only for the hosts they signed.

## 8.3 Method keys

gRPC methods are keyed `<ServiceFullName>/<MethodName>` everywhere: scenario selection, runtime lookup, tabs and folders.

## 8.4 Logging

Logs for the gateway and the runtimes are bounded. Secrets in metadata (`authorization`, `cookie`, `x-api-key`) are redacted.
