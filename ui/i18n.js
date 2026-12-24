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
    "footer":"AutoMorpheBuilder • Static interface, no custom server. Source code is in this folder."
  };
  const originals = new WeakMap();
  const lastRendered = new WeakMap();
  let activeLanguage = 'pt-BR';
  let translating = false;
  function translateTree(root) {
    if (activeLanguage === 'pt-BR') return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    translating = true;
    for (const node of nodes) {
      if (!originals.has(node) || (lastRendered.has(node) && node.data !== lastRendered.get(node))) originals.set(node, node.data);
      const original = originals.get(node);
      const key = original.trim();
      if (translations[key]) {
        const leading = original.match(/^\\s*/)?.[0] || '';
        const trailing = original.match(/\\s*$/)?.[0] || '';
        node.data = leading + translations[key] + trailing;
      } else node.data = original;
      lastRendered.set(node, node.data);
    }
    for (const el of root.querySelectorAll ? root.querySelectorAll('[data-i18n-aria]') : []) {
      const key = el.getAttribute('data-i18n-aria');
      if (key === 'navLabel') el.setAttribute('aria-label', translations.navLabel);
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