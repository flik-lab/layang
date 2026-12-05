# 7. Deployment view

{{figure deploy "Where it runs"}}

Everything runs on the developer's machine. The desktop app is installed with Squirrel (Windows) or deb and rpm (Linux). The CLI is a portable ZIP or tarball. Mocks listen on `127.0.0.1` by default; the gateway warns when it is set to listen beyond loopback.
