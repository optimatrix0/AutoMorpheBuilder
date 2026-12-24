# AutoMorpheBuilder — painel web pessoal

Painel estático hospedado pelo GitHub Pages em:

https://optimatrix0.github.io/AutoMorpheBuilder/

O web app permite consultar e editar `config.json` e `patches.json`, solicitar a sincronização de patches e iniciar o workflow de compilação do repositório.

## Navegação

- **Início:** conexão com o GitHub e carregamento dos arquivos.
- **Configuração:** aplicativos, patches, preferências gerais e editor JSON avançado.
- **Assinatura:** envio criptografado do keystore e das senhas para GitHub Actions Secrets.
- **Compilação:** seleção dos aplicativos e disparo do workflow.
- **Sobre:** informações de acessibilidade, instalação e segurança.

## Primeiro acesso e conexão

1. Abra o endereço do painel.
2. A tela pessoal solicita a senha definida para esta instância. A senha atual é `2027`.
3. Crie um Fine-grained Personal Access Token limitado a este repositório.
4. Conceda Contents: Read and write, Actions: Read and write e Secrets: Read and write.
5. Cole o token no campo da seção Início e selecione **Conectar**.
6. Selecione **Carregar arquivos do repositório** antes de editar.

O token fica somente na memória JavaScript da página e é descartado ao desconectar ou fechar/atualizar a página. Não o armazene no navegador.

## Como configurar

- Em **Aplicativos**, expanda um item para editar os campos. As opções avançadas ficam dentro de cada aplicativo.
- Em **Patches**, expanda o repositório e o aplicativo. Cada caixa de seleção tem um rótulo associado ao nome do patch. Use os comandos para ativar ou desativar todos.
- Em **Configurações gerais**, ajuste arquitetura, notificações e opções globais.
- O editor JSON avançado permite alterar campos que não aparecem nos controles simples.
- Salve a configuração e os patches separadamente. As gravações são feitas diretamente no branch `main`.

## Assinatura Android

A seção Assinatura envia os segredos esperados pelo workflow:

- `KEYSTORE_BASE64`
- `KEYSTORE_PASSWORD`
- `KEY_ALIAS` (opcional)
- `KEY_PASSWORD` (opcional)

O navegador usa libsodium sealed-box para cifrar os valores com a chave pública do GitHub antes do envio. A biblioteca é carregada sob demanda de uma CDN externa; por isso, a seção de assinatura depende da conexão e da confiança nessa dependência. Nunca use o painel em dispositivo compartilhado. Se preferir evitar essa dependência externa, cadastre os segredos diretamente nas configurações do GitHub Actions.

## Compilação

Na seção Compilação, informe os identificadores de aplicativos separados por vírgula. Deixe o campo vazio para compilar todos. A opção Forçar recompilação é encaminhada ao workflow. O painel apenas solicita a execução; o GitHub Actions realiza a compilação.

## Instalar como PWA

Em um navegador compatível, use o comando **Instalar aplicativo** quando ele aparecer, ou o comando de instalação/adicionar à tela inicial do próprio navegador. O painel inclui um manifesto e um service worker.

O cache offline guarda somente os arquivos estáticos da interface. Não guarda tokens, arquivos de assinatura, senhas nem respostas da API. Operações que acessam o GitHub precisam de internet. Se uma versão antiga continuar aparecendo após uma atualização, feche o PWA e abra novamente; o service worker atualiza o cache do shell.

## Acessibilidade

A interface foi construída com:
- HTML semântico, landmarks e hierarquia de títulos;
- link para pular diretamente ao conteúdo principal;
- navegação por links com nomes claros;
- labels explicitamente associados a todos os campos;
- controles nativos, caixas de seleção com rótulos e áreas de toque de pelo menos 48 px;
- foco visível e ordem de leitura linear;
- mensagens de estado com `role="status"` e `aria-live="polite"`;
- diálogos nativos com título e campos rotulados;
- suporte a teclado, layout responsivo e preferência por movimento reduzido;
- português do Brasil como idioma inicial e tradução para inglês.

Essas práticas melhoram a compatibilidade, mas não substituem testes reais com TalkBack, Jieshuo e diferentes navegadores. A experiência precisa ser validada em uso real.

## Senha e segurança: leia antes de usar

A senha `2027` é somente uma barreira de conveniência no navegador. Como GitHub Pages publica arquivos estáticos, a verificação da senha pode ser inspecionada e contornada. Ela **não** protege o repositório, a URL, os arquivos, nem substitui autenticação no servidor. Não coloque dados privados no site.

O repositório é público. Um token com permissão de escrita é poderoso. Scripts executados na mesma origem podem acessar o token enquanto estiver conectado. Revise o código antes de usar, mantenha o token com escopo mínimo e desconecte ao terminar.

