# 4. Solution strategy

- Files first: the workspace folder is the only shared state ({{decision 0001}}).
- A sandboxed window that asks the main process for everything ({{decision 0002}}).
- Heavy and long work in utility processes, away from the window and the main loop ({{decision 0003}}).
- One file per gRPC scenario, with revisions, so edits never overwrite each other ({{decision 0004}}).
- One shared library for the desktop and the CLI, so both give the same result.
