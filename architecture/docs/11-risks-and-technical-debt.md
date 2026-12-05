# 11. Risks and technical debt

| Risk or debt | Note |
|---|---|
| REST from `net.fetch` differs from browser fetch | Cookies, proxies and redirects may behave differently; verify in a packaged app. |
| A full native start compiles every scenario | Listing is incremental; a full start is not yet O(changes). |
| Web Access runs inside the main process | A busy gRPC-Web stream can still slow the main loop; the other mocks run in the utility runtime. |
| Legacy gateway profiles and CLI commands | Kept for compatibility; Web Access replaces them. |
