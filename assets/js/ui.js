'use strict';

(() => {
  const I18N = {
    de: {
      official: "OFFIZIELLE PERSÖNLICHE WEBSITE", siteHeading: "Projekte, Entwicklung & Communitys.", navProjects: "Projekte", navHosting: "Hosting",
      enterKicker: 'PERSONAL LINK HUB',
      aboutKicker: 'MEINE ARBEIT', aboutHeading: 'Über mich', aboutDescription: 'Ich arbeite an Discord-Bots, Websites und Community-Projekten. Hier findest du die Projekte und Dienste, an denen ich beteiligt bin.', aboutLive: 'Portfolio',
      welcomeTitle: 'Tommy',
      welcomeText: 'Klicken zum Eintreten & Musik starten',
      enter: 'Enter',
      settings: 'Einstellungen',
      language: 'Sprache',
      theme: 'Darstellung',
      dark: 'Dunkel',
      light: 'Hell',
      languageHint: 'Deutsch oder English',
      themeHint: 'Helles oder dunkles Design',
      infoProfileTitle: 'Profil & Discord-Status',
      infoProfileText: 'Zeigt mein Profil und meinen aktuellen Discord-Status direkt über Lanyard.',
      infoProjectsTitle: 'Projekte & Gaming',
      infoProjectsText: 'Ein Überblick über Projekte, Communities, meine Rolle und weiterführende Links.',
      infoMusicTitle: 'Musikplayer',
      infoMusicText: 'Die Musik startet über die Wiedergabetaste.',
      infoSettingsTitle: 'Persönliche Einstellungen',
      infoSettingsText: 'Sprache und Darstellung werden lokal in diesem Browser gespeichert.',
      roleTag: 'Developer & Builder',
      location: 'Österreich · Discord Bots & Gaming',
      noActivity: 'Keine aktive Aktivität',
      bio: 'Ich baue Discord-Bots mit JavaScript, betreue Communities und setze eigene Web- und Gaming-Ideen um.',
      kickerProjects: 'PROJEKTE & GEMEINSCHAFTEN',
      secProjects: 'Projekte & Gaming',
      kickerHosting: 'INFRASTRUKTUR & MODULE',
      secHosting: 'Hosting & Bots',
      refresh: 'Status',
      infoTitle: 'Über diese Seite',
      info1: 'MyLinks ist meine persönliche Startseite. Hier findest du meine Projekte, Communities, Gaming-Bereiche und wichtige externe Links an einem Ort.',
      info2: 'MyLinks lädt keine Freundesliste. Externe Dienste wie Discord werden erst geöffnet, wenn du einen entsprechenden Link auswählst.',
      footer: 'Persönlicher Bereich · Lanyard-Status'
    },
    en: {
      official: "OFFICIAL PERSONAL WEBSITE", siteHeading: "Projects, development & communities.", navProjects: "Projects", navHosting: "Hosting",
      enterKicker: 'PERSONAL LINK HUB',
      aboutKicker: 'MY WORK', aboutHeading: 'About me', aboutDescription: 'I work on Discord bots, websites and community projects. Below are the projects and services I am involved with.', aboutLive: 'Portfolio',
      welcomeTitle: 'Tommy',
      welcomeText: 'Click to enter & start music',
      enter: 'Enter',
      settings: 'Settings',
      language: 'Language',
      theme: 'Theme',
      dark: 'Dark',
      light: 'Light',
      languageHint: 'German or English',
      themeHint: 'Light or dark appearance',
      infoProfileTitle: 'Profile & Discord presence',
      infoProfileText: 'Shows my profile and current Discord presence directly through Lanyard.',
      infoProjectsTitle: 'Projects & gaming',
      infoProjectsText: 'An overview of projects, communities, my role and useful links.',
      infoMusicTitle: 'Music player',
      infoMusicText: 'Use the play button to start music.',
      infoSettingsTitle: 'Personal settings',
      infoSettingsText: 'Language and appearance are stored locally in this browser.',
      roleTag: 'Developer & Builder',
      location: 'Austria · Discord Bots & Gaming',
      noActivity: 'No active activity',
      bio: 'I build Discord bots with JavaScript, run communities and turn web & gaming ideas into real projects.',
      kickerProjects: 'PROJECTS & COMMUNITIES',
      secProjects: 'Projects & Gaming',
      kickerHosting: 'INFRASTRUCTURE & MODULES',
      secHosting: 'Hosting & Bots',
      refresh: 'Refresh',
      infoTitle: 'About this page',
      info1: 'MyLinks is my personal home page for projects, communities, gaming areas and useful external links.',
      info2: 'MyLinks does not load a friends list. External services such as Discord only open when you select a link.',
      footer: 'Personal space · Lanyard presence'
    }
  };

  const store = {
    get: (k) => { try { return localStorage.getItem('tl-' + k); } catch { return null; } },
    set: (k, v) => { try { localStorage.setItem('tl-' + k, v); } catch {} }
  };

  function applyLang(lang) {
    const next = lang === 'de' ? 'de' : 'en';
    store.set('lang', next);
    document.documentElement.lang = next;
    const labels = { en: ['Info','Settings','Close','Music player','Play or pause music','Playback position','Mute','Volume'], de: ['Info','Einstellungen','Schließen','Musikplayer','Musik abspielen oder pausieren','Wiedergabeposition','Stummschalten','Lautstärke'] };
    ['#info-button','#settings-button','#info-close','.audio-player','#audio-toggle','#audio-progress-bar','#audio-mute','#audio-volume'].forEach((selector,i)=>{const el=document.querySelector(selector); if(el){el.setAttribute('aria-label',labels[next][i]); if(el.hasAttribute('title')) el.title=labels[next][i];}});
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.dataset.i18n;
      if (I18N[next][k]) el.textContent = I18N[next][k];
    });
    document.querySelectorAll('[data-lang-opt]').forEach((b) => {
      b.setAttribute('aria-pressed', String(b.dataset.langOpt === next));
    });
    window.MyLinksSections?.render();
    window.MyLinksPresence?.rerender();
  }

  function applyTheme(theme) {
    const next = theme === 'light' ? 'light' : 'dark';
    store.set('theme', next);
    document.documentElement.setAttribute('data-theme', next);
    document.querySelectorAll('[data-theme-opt]').forEach((b) => {
      b.setAttribute('aria-pressed', String(b.dataset.themeOpt === next));
    });
  }


  applyLang(store.get('lang') || document.documentElement.lang);
  applyTheme(store.get('theme') || document.documentElement.dataset.theme);
  window.lucide?.createIcons();

  const welcome = document.getElementById('welcome-screen');
  document.getElementById('enter-button')?.addEventListener('click', () => {
    document.body.classList.remove('locked');
    welcome?.classList.add('hidden');
    window.MyLinksAudio?.startPlayback();
  }, { once: true });

  const settingsBtn = document.getElementById('settings-button');
  const settingsPanel = document.getElementById('settings-panel');
  settingsBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    const open = !settingsPanel.classList.contains('open');
    settingsPanel.classList.toggle('open', open);
    settingsPanel.setAttribute('aria-hidden', String(!open));
    settingsBtn.setAttribute('aria-expanded', String(open));
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('#settings-panel') && !e.target.closest('#settings-button')) {
      settingsPanel?.classList.remove('open');
      settingsPanel?.setAttribute('aria-hidden', 'true');
      settingsBtn?.setAttribute('aria-expanded', 'false');
    }
  });

  document.querySelectorAll('[data-lang-opt]').forEach((b) => {
    b.addEventListener('click', () => applyLang(b.dataset.langOpt));
  });
  document.querySelectorAll('[data-theme-opt]').forEach((b) => {
    b.addEventListener('click', () => applyTheme(b.dataset.themeOpt));
  });


  document.getElementById('refresh-btn')?.addEventListener('click', () => {
    window.MyLinksPresence?.refresh();
  });

  const infoOverlay = document.getElementById('info-overlay');
  document.getElementById('info-button')?.addEventListener('click', () => {
    infoOverlay?.classList.add('open');
    infoOverlay?.setAttribute('aria-hidden', 'false');
    window.lucide?.createIcons();
  });
  document.getElementById('info-close')?.addEventListener('click', () => {
    infoOverlay?.classList.remove('open');
    infoOverlay?.setAttribute('aria-hidden', 'true');
  });
  infoOverlay?.addEventListener('click', (e) => {
    if (e.target === infoOverlay) {
      infoOverlay.classList.remove('open');
      infoOverlay.setAttribute('aria-hidden', 'true');
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      settingsPanel?.classList.remove('open');
      settingsPanel?.setAttribute('aria-hidden', 'true');
      settingsBtn?.setAttribute('aria-expanded', 'false');
      infoOverlay?.classList.remove('open');
      infoOverlay?.setAttribute('aria-hidden', 'true');
    }
  });
})();
