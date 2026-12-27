<p align="right"><b>English</b> / <a href="README.pt-BR.md" lang="pt-BR">Português</a></p>

# RafaelOS

My portfolio boots up. On a computer, you can drag windows around and open my projects from a command prompt. On a phone, the same URL opens **RafaDroid**, with an app for each section and a game of Snake.

<p>
  <a href="https://rafaelprado.dev/"><img src="showcase/launch.svg" width="230" alt="Live demo at rafaelprado.dev"></a>
</p>

<p>
  <a href="https://rafaelprado.dev/"><picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="showcase/rafaelos.jpg">
    <img width="77%" src="showcase/tour.gif" alt="RafaelOS desktop, terminal and project explorer">
  </picture></a>
  <a href="showcase/rafadroid.jpg"><img width="20.8%" src="showcase/rafadroid.jpg" alt="RafaDroid home screen"></a>
</p>

## Try this first

Open [rafaelprado.dev](https://rafaelprado.dev/) on a computer. Pick **Pular abertura** to skip the boot sequence. Drag **Sobre.app** out of the way, open **cmd.exe** and type `projects`. It brings up the same window as the **Projetos** button.

Two more commands worth trying: `help` lists the shortcuts, and `café` tests my backup plan for running out of coffee. The interface is in Brazilian Portuguese.

On a phone, search for `RafaelOS` or tap **Cobrinha** to play Snake. If you just want to read, here are [my projects](https://rafaelprado.dev/projetos) and [work history](https://rafaelprado.dev/experiencia).

Want to come back for the other commands? Use **Star** to save the repo on GitHub.

## How it fits together

I built the site with Next.js, React and TypeScript. I wanted a phone to feel like a phone, so the two layouts share content, not windows.

- [RafaelOS.tsx](src/components/os/RafaelOS.tsx) switches between the desktop and the mobile launcher.
- [useWindowManager.ts](src/components/os/useWindowManager.ts) handles opening, focusing and minimizing windows. [useDraggablePosition.ts](src/components/os/useDraggablePosition.ts) remembers where you left them.
- [CommandTerminal.tsx](src/components/os/CommandTerminal.tsx) maps a small set of commands to actions in the browser. It never runs a system shell.
- [projects.ts](src/content/projects.ts) feeds both interfaces and the [plain projects page](src/app/projetos/page.tsx).

## Run locally

Use Node.js 22 and Java 21 or later. From the repository root:

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). The dev script starts Next.js and the Firebase Authentication and Firestore emulators under `demo-portfolio`. No production credentials needed.

To keep the emulator logs separate, run `npm run dev:emulators` in one terminal and `npm run dev:app` in another instead. Google Analytics stays off unless you set `NEXT_PUBLIC_GA_ID`.

Stop the dev server before running `npm run validate`. It checks formatting, types, lint, tests and the production build. See [CONTRIBUTING.md](CONTRIBUTING.md) for the workflow.

## License

© 2026 [Rafael Prado](https://github.com/rafaelprado-dev). All rights reserved.

This is my personal portfolio, available for review only. Reuse requires prior written permission. See the [license](LICENSE) and [third-party credits](ASSET_CREDITS_AND_PERMISSIONS.md).
