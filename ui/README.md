# Painel acessível do AutoMorpheBuilder

Esta é uma interface estática, hospedada pelo GitHub Pages na pasta `ui/`. Ela consome os arquivos `config.json` e `patches.json` do branch `main`, permite editá-los pela API do GitHub, solicita a sincronização de patches e dispara o workflow de compilação.

## Acessibilidade

- HTML semântico, títulos hierárquicos, regiões nomeadas e link para pular ao conteúdo.
- Formulários com rótulos associados, botões com nomes explícitos e mensagens de estado com anúncios ao leitor de tela.
- Controles nativos de formulário, detalhes recolhíveis e expansíveis, sem depender de gestos ou ícones.
- Layout responsivo, foco visível, contraste e respeito à preferência por movimento reduzido.

## Permissões do token

Crie um Fine-grained Personal Access Token limitado a este repositório, com:
- Contents: Read and write
- Actions: Read and write
- Actions: Read and write (para gravar os segredos e iniciar workflows)

O token é mantido apenas na memória da página e descartado ao desconectar ou fechar/atualizar a página. Não o salve no navegador nem o compartilhe.

## Assinatura

O painel envia o arquivo selecionado e as senhas diretamente para os segredos do repositório (o job de compilação já usa o ambiente `signing` e consegue ler esses segredos). O valor é criptografado no navegador com a chave pública retornada pelo GitHub e o esquema sealed-box do libsodium antes do envio. O arquivo e as senhas não são enviados para commits, não ficam em `localStorage` e os campos são limpos após o envio.

O carregamento de libsodium é feito sob demanda por CDN. A primeira utilização da seção de assinatura exige conexão com a internet.

Segredos esperados pelo workflow:
- `KEYSTORE_BASE64`
- `KEYSTORE_PASSWORD`
- `KEY_ALIAS` (opcional)
- `KEY_PASSWORD` (opcional)

O workflow de compilação já utiliza o ambiente `signing`. Se já existirem segredos de mesmo nome no ambiente, eles têm precedência sobre os segredos do repositório.

## Publicação

O workflow `.github/workflows/ui-pages.yml` publica o conteúdo desta pasta no GitHub Pages. Se a primeira publicação não ativar Pages automaticamente, abra Settings → Pages e escolha GitHub Actions como origem. Endereço esperado:

https://optimatrix0.github.io/AutoMorpheBuilder/

## Limitações e segurança

- O painel opera no branch `main`; commits são feitos diretamente pela API do GitHub.
- Não use o painel em dispositivo compartilhado. Desconecte ao terminar.
- Um token com permissão de escrita é poderoso: qualquer script executado na mesma origem pode agir com as permissões desse token. Revise alterações no código antes de usar e mantenha o token com escopo mínimo.
- O repositório é público. Nunca coloque keystores, senhas, tokens ou dados privados em arquivos do repositório.
