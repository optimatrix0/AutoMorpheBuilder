'use strict';
(() => {
  const translations = {
    "subtitle":"Configuration and build dashboard — accessible interface",
    "languageLabel":"Interface language",
    "navLabel":"Dashboard sections",
    "connectionTitle":"GitHub connection",
    "connectionHelp":"Enter a fine-grained personal access token with Contents, Actions and Secrets permissions for this repository. The token stays only in this page's memory and is not saved.",
    "tokenLabel":"GitHub token","connect":"Connect","disconnect":"Disconnect","disconnected":"Disconnected.",
    "appsTitle":"Applications","appsHelp":"Expand each application to edit its sources and options. Changes are sent to the repository only when you save.",
    "loadFiles":"Load repository files","addApp":"Add application","connectAndLoad":"Connect and load the files.",
    "patchesTitle":"Patches","patchesHelp":"Patches are grouped by repository and application. Each checkbox indicates whether a patch is enabled.",
    "refreshPatches":"Refresh patches from configured repositories","savePatches":"Save patches.json",
    "settingsTitle":"General settings","advancedJson":"Advanced JSON configuration","jsonHelp":"Full config.json editor. Preserve fields you do not recognize.",
    "jsonLabel":"config.json content","applyJson":"Apply JSON to form","saveConfig":"Save config.json",
    "signingTitle":"Android signing","signingHelp":"Select your PKCS12 or JKS keystore file. The browser encodes it and sends it encrypted directly to GitHub Actions Secrets using GitHub's public key. The file and passwords are not stored in the repository.",
    "keystoreLabel":"Keystore file","keystorePassword":"Keystore password","keyAlias":"Key alias (optional)","keyPassword":"Key password (if different; optional)",
    "saveSigning":"Send encrypted signing credentials","security":"Security:","securityText":"never paste keystore contents into text fields, issues or commits. Keep an offline backup.",
    "buildTitle":"Build","buildHelp":"Runs the project's existing workflow. The build uses the signing secrets configured in GitHub.",
    "buildAppsLabel":"Applications (comma-separated names; empty means all)","forceBuild":"Force rebuild even if a current version already exists",
    "runBuild":"Start build","actionsLink":"Follow runs in GitHub Actions",
    "footer":"AutoMorpheBuilder • Static interface, no custom server. Source code is in this folder.",
    "Pular para o conteúdo principal":"Skip to main content",
    "Configurações":"Settings","Assinatura":"Signing",
    "Carregando config.json e patches.json…":"Loading config.json and patches.json…",
    "Arquivos carregados do branch main.":"Files loaded from the main branch.",
    "Arquitetura preferida":"Preferred architecture","Detalhes das notificações Telegram":"Telegram notification details",
    "Atualizar URLs automaticamente":"Automatically update URLs","Respeitar adesões padrão dos patches":"Respect default patch opt-ins",
    "Nome exibido":"Display name","Identificador da compilação":"Build identifier","Repositório de patches":"Patch repository",
    "Canal/branch":"Channel/branch","Caminho APKMirror":"APKMirror path","Fixar versão APK":"Pin APK version",
    "Fixar versão dos patches":"Pin patch version","SDK mínimo":"Minimum SDK",
    "Opções avançadas deste aplicativo":"Advanced options for this application","Opções de patches em JSON":"Patch options in JSON",
    "Ativar todos":"Enable all","Desativar todos":"Disable all",
    "Todos os patches deste aplicativo foram ativados.":"All patches for this application have been enabled.",
    "Todos os patches deste aplicativo foram desativados.":"All patches for this application have been disabled.",
    "Aplicativos (nomes separados por vírgula; vazio significa todos)":"Applications (comma-separated names; empty means all)",
    "Forçar recompilação mesmo que já exista uma versão atual":"Force rebuild even if a current version already exists",\n    "Use os identificadores definidos na configuração. Deixe vazio para compilar todos.":"Use the identifiers defined in the configuration. Leave empty to build all.",\n    "nunca cole o conteúdo do keystore em campos de texto, issues ou commits. Guarde uma cópia de segurança offline.":"never paste keystore contents into text fields, issues or commits. Keep an offline backup.",\n    "Conecte-se ao GitHub primeiro.":"Connect to GitHub first.",\n    "Conectado como":"Connected as",\n    "Erro ao carregar:":"Load error:",\n    "Não foi possível salvar config.json:":"Could not save config.json:",\n    "Erro ao salvar patches:":"Error saving patches:",\n    "Falha ao solicitar atualização:":"Could not request update:",\n    "Não foi possível iniciar:":"Could not start:",\n    "Falha no envio:":"Upload failed:",\n    "Remover aplicativo ":"Remove application ",\n    "Falha na conexão:":"Connection failed:",\n    "Desconectado. Token descartado da memória.":"Disconnected. Token discarded from memory.",\n    "Opções avançadas atualizadas localmente.":"Advanced options updated locally.",\n    "JSON inválido:":"Invalid JSON:",\n    "Todos os patches deste aplicativo foram ativados.":"All patches for this application have been enabled.",\n    "Todos os patches deste aplicativo foram desativados.":"All patches for this application have been disabled.",\n    "config.json salvo no branch main. O workflow de sincronização atualizará patches.json.":"config.json saved to the main branch. The sync workflow will update patches.json.",\n    "patches.json salvo no branch main.":"patches.json saved to the main branch.",\n    "Preparando criptografia e envio…":"Preparing encryption and upload…",\n    "Segredos enviados ao GitHub Actions. O GitHub não permite consultar os valores depois de salvos.":"Secrets sent to GitHub Actions. GitHub does not allow viewing their values after saving.",\n    "Compilação solicitada com sucesso. Abra o histórico do GitHub Actions para acompanhar.":"Build successfully requested. Open GitHub Actions history to follow it."
  };
  const originals = new WeakMap();
  const lastRendered = new WeakMap();
  let activeLanguage = 'pt-BR';
  let translating = false;
  function translateTree(root) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    translating = true;
    for (const node of nodes) {
      if (!originals.has(node) || (lastRendered.has(node) && node.data !== lastRendered.get(node))) {
        originals.set(node, node.data);
      }
      const original = originals.get(node);
      const key = original.trim();
      const output = activeLanguage === 'en' && translations[key] ? translations[key] : original;
      if (node.data !== output) node.data = output;
      lastRendered.set(node, output);
    }
    for (const el of root.querySelectorAll ? root.querySelectorAll('[data-i18n-aria]') : []) {
      const key = el.getAttribute('data-i18n-aria');
      if (key === 'navLabel') {
        const label = activeLanguage === 'en' ? translations.navLabel : 'Seções do painel';
        if (el.getAttribute('aria-label') !== label) el.setAttribute('aria-label', label);
      }
    }
    translating = false;
  }
  function setLanguage(language) {
    activeLanguage = language === 'en' ? 'en' : 'pt-BR';
    document.documentElement.lang = activeLanguage;
    translateTree(document.body);
    const selector = document.getElementById('language');
    if (selector && selector.value !== activeLanguage) selector.value = activeLanguage;
    try { localStorage.setItem('automorphebuilder-language', activeLanguage); } catch (_) {}
  }
  document.addEventListener('DOMContentLoaded', () => {
    const selector = document.getElementById('language');
    let saved = 'pt-BR';
    try { saved = localStorage.getItem('automorphebuilder-language') || 'pt-BR'; } catch (_) {}
    if (selector) {
      selector.value = saved === 'en' ? 'en' : 'pt-BR';
      selector.addEventListener('change', () => setLanguage(selector.value));
    }
    setLanguage(saved);
    const observer = new MutationObserver(records => {
      if (translating || activeLanguage === 'pt-BR') return;
      for (const record of records) {
        if (record.type === 'characterData') {
          const node = record.target;
          if (lastRendered.has(node) && node.data !== lastRendered.get(node)) originals.set(node, node.data);
        }
      }
      translateTree(document.body);
    });
    observer.observe(document.body, {subtree:true,childList:true,characterData:true});
  });
  window.setInterfaceLanguage = setLanguage;
})();