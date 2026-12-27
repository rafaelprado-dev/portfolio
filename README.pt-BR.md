<p align="right"><a href="README.md" lang="en">English</a> / <b>Português</b></p>

# RafaelOS

Fiz um portfólio que dá boot. No computador, você pode arrastar as janelas e abrir meus projetos pelo terminal. No celular, o mesmo endereço abre o **RafaDroid**, com um aplicativo pra cada seção e um jogo de Cobrinha.

<p>
  <a href="https://rafaelprado.dev/"><img src="showcase/launch.svg" width="230" alt="Abrir o RafaelOS em rafaelprado.dev"></a>
</p>

<p>
  <a href="https://rafaelprado.dev/"><picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="showcase/rafaelos.jpg">
    <img width="77%" src="showcase/tour.gif" alt="Janela Sobre, terminal e Projetos no RafaelOS">
  </picture></a>
  <a href="showcase/rafadroid.jpg"><img width="20.8%" src="showcase/rafadroid.jpg" alt="Tela inicial do RafaDroid"></a>
</p>

## Por onde começar

Abra [rafaelprado.dev](https://rafaelprado.dev/) no computador. Se estiver com pressa, clique em **Pular abertura**. Arraste a janela **Sobre.app** pro lado, abra o **cmd.exe** e digite `projects`. É a mesma janela que abre quando você clica em **Projetos**.

O comando `help` lista os atalhos. Já o `café` mostra meu plano B pra quando acaba o café.

No celular, procure `RafaelOS` na busca ou toque em **Cobrinha** pra jogar. Se preferir ir direto ao conteúdo, aqui estão [meus projetos](https://rafaelprado.dev/projetos) e [minha experiência profissional](https://rafaelprado.dev/experiencia).

Quer guardar o portfólio pra testar os outros comandos depois? Clique em **Star** no GitHub.

## Como funciona

Usei Next.js, React e TypeScript. No celular, eu queria abrir os projetos com o polegar, sem precisar arrastar janelinhas. Por isso o RafaelOS e o RafaDroid dividem o conteúdo, mas cada um tem seu jeito de navegar.

- [RafaelOS.tsx](src/components/os/RafaelOS.tsx) escolhe entre o desktop e a tela de aplicativos do celular.
- [useWindowManager.ts](src/components/os/useWindowManager.ts) controla qual janela está aberta, em primeiro plano ou minimizada. O [useDraggablePosition.ts](src/components/os/useDraggablePosition.ts) lembra onde você deixou cada uma.
- [CommandTerminal.tsx](src/components/os/CommandTerminal.tsx) interpreta os comandos do portfólio no navegador. Ele não executa nada no terminal do computador.
- [projects.ts](src/content/projects.ts) alimenta as duas interfaces e a [página de projetos](src/app/projetos/page.tsx).

## Como rodar

Use Node.js 22 e Java 21 ou superior. Na raiz do projeto, rode:

```sh
npm ci
npm run dev
```

Abra [localhost:3000](http://localhost:3000). O comando inicia o Next.js e os emuladores de autenticação e Firestore do Firebase no projeto `demo-portfolio`. Não precisa de credenciais de produção.

Se preferir separar os logs, em vez de `npm run dev` use `npm run dev:emulators` em um terminal e `npm run dev:app` em outro. O Google Analytics só é carregado se você definir `NEXT_PUBLIC_GA_ID`.

Pare o servidor antes de rodar `npm run validate`. Esse comando confere formatação, tipos, lint, testes e build de produção. O fluxo está em [CONTRIBUTING.md](CONTRIBUTING.md).

## Licença

© 2026 [Rafael Prado](https://github.com/rafaelprado-dev). Todos os direitos reservados.

Este é meu portfólio pessoal. O código está disponível para avaliação. A reutilização exige autorização prévia por escrito. Consulte a [licença](LICENSE) e os [créditos dos materiais de terceiros](ASSET_CREDITS_AND_PERMISSIONS.md).
