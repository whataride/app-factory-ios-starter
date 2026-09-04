<h1 align="center">
  <img alt="logo" src="./assets/icon.png" width="124px" style="border-radius:10px"/><br/>
Mobile App </h1>

> This Project is based on [Obytes starter](https://starter.obytes.com)

## Requirements

- [React Native dev environment ](https://reactnative.dev/docs/environment-setup)
- [Node.js LTS release](https://nodejs.org/en/)
- [Git](https://git-scm.com/)
- [Watchman](https://facebook.github.io/watchman/docs/install#buildinstall), required only for macOS or Linux users
- [Pnpm](https://pnpm.io/installation)
- [Cursor](https://www.cursor.com/) or [VS Code Editor](https://code.visualstudio.com/download) ⚠️ Make sure to install all recommended extension from `.vscode/extensions.json`

## 👋 Quick start

Clone the repo to your machine and install deps :

```sh
git clone https://github.com/user/repo-name

cd ./repo-name

pnpm install
```

To run the app on ios

```sh
pnpm ios
```

To run the app on Android

```sh
pnpm android
```

## 🏭 Autonomous build (`/ios-factory`)

This kit ships a Claude Code slash command that builds a product on top of it from a
seed file, one milestone at a time, running each milestone in the local iOS Simulator
before it counts as done.

```sh
git clone --depth 1 https://github.com/whataride/app-factory-ios-starter.git my-app
cd my-app && rm -rf .git && git init && git add -A \
  && git commit -m "chore: instantiate starter kit"
cp app-seed.template.md app-seed.md   # or app-seed.example.md; fill in every <placeholder>
pnpm install
claude                                # must be started from my-app/
```

Then `/ios-factory M1`, and `/ios-factory M2` for each milestone after it. The command
refuses to run inside a checkout of the starter itself — it only builds products. See
[.claude/commands/ios-factory.md](.claude/commands/ios-factory.md).

## ✍️ Documentation

- [Rules and Conventions](https://starter.obytes.com/getting-started/rules-and-conventions/)
- [Project structure](https://starter.obytes.com/getting-started/project-structure)
- [Environment vars and config](https://starter.obytes.com/getting-started/environment-vars-config)
- [UI and Theming](https://starter.obytes.com/ui-and-theme/ui-theming)
- [Components](https://starter.obytes.com/ui-and-theme/components)
- [Forms](https://starter.obytes.com/ui-and-theme/Forms)
- [Data fetching](https://starter.obytes.com/guides/data-fetching)
- [Contribute to starter](https://starter.obytes.com/how-to-contribute/)
