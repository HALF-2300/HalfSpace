# HalfSpace

## Servers are off by default

The owner runs 20+ projects on one 32 GB Windows PC, often with several sessions at once, so nothing
here starts at sign-in.

- Start a server only when the task needs it, reuse one already running on its port, and stop it when
  you are done (`preview_stop` for anything started with `preview_start`).
- Start servers from the configurations in `.claude/launch.json` with `preview_start`.
- Never add anything that starts at sign-in (Startup-folder items, `Run` registry keys, logon scheduled
  tasks, always-on supervisors). If the project seems to need one, ask the owner.
- Start background processes hidden (`windowsHide: true` in Node, `CREATE_NO_WINDOW` or `pythonw` in
  Python), never with no console at all (`DETACHED_PROCESS`, Node `detached: true`): every console tool
  it runs, such as `git`, then opens its own Windows Terminal window.
