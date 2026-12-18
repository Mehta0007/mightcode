# MightCode

A terminal UI prototype for a coding assistant, built with Bun, OpenTUI, and React.

## Run it locally

You'll need [Bun](https://bun.sh/) and a terminal.

```sh
git clone https://github.com/Mehta0007/mightcode.git
cd mightcode
bun install
bun run dev:cli
```

This opens the terminal interface in watch mode. Press **Ctrl+C** to stop it.

## What works today

The public version renders an ASCII header, a text input, and a status bar. You can type into the input, but submitting text isn't connected to a model or a tool. Treat this as a UI prototype rather than a working coding agent.

The entry point is `packages/cli/src/index.tsx`. The input UI lives in `packages/cli/src/components/input-bar.tsx`.
