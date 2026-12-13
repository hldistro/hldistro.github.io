(() => {
  "use strict";

  const I18N = {
    en: {
      title: "HLD: Humanized Linux Distro",
      skip: "Skip to main content",
      "nav.overview": "Overview",
      "nav.arch": "Architecture",
      "nav.editions": "Editions",
      "nav.stack": "System Stack",
      "nav.releases": "Releases",
      "nav.links": "Links",
      "cta.selectIso": "Select ISO",
      "theme.toLight": "Switch to Light",
      "theme.toDark": "Switch to Dark",
      "hero.pill": "0.1 Pre-alpha · Humanized Linux Distro",
      "hero.title": "Plug-N-Play LLVM-built Linux without traditional package bloat.",
      "hero.lead": "An independent lightweight distribution built with LLVM/Clang and uutils, paired with the modular XDE desktop over an XLibre fork. Apps run via Flatpak and AppImage with zero system package friction, while the base OS and kernel update atomically from CI/CD.",
      "hero.ctaPrimary": "Inspect Editions",
      "hero.ctaSecondary": "Explore Architecture",
      "specs.baseLabel": "Base",
      "specs.baseVal": "Independent (LLVM + glibc)",
      "specs.initLabel": "Init",
      "specs.desktopLabel": "Desktop",
      "specs.statusLabel": "Status",
      "specs.statusVal": "0.1 Pre-alpha",
      "showcase.shotAlt": "XDE desktop session screenshot showing desktop icons and the bottom xde-panelbar",
      "arch.eyebrow": "01 · System Architecture",
      "arch.title": "Independent LLVM base, Rust userland, and modular XDE graphics.",
      "arch.sub": "Built from scratch without systemd or GNU coreutils bloat, keeping base updates separate from desktop applications.",
      "arch.c1Title": "Base System & Kernel",
      "arch.c1Desc": "Mainline Linux 7.3.7 (LLVM=1) with compressed linux-firmware (20261124), Clang/LLVM 19.1.7, lld, compiler-rt, libunwind, libc++, and glibc 2.41. Userland replaces GNU with uutils-coreutils, uutils-shadow, opendoas, runit 2.1.2, eudev, and seatd for rootless X11.",
      "arch.c2Title": "Humanized Desktop Layer (XDE + XLibre)",
      "arch.c2Desc": "Custom XLibre 25.2.0 fork with XScale per-monitor mixed-DPI scaling (1x, 1.25x, 1.5x, 2x) and seatd support. Modular XDE components: xde-wm (XCB/Cairo/Pango), xde-compositor (OpenGL/GLX + Lua), xde-panelbar, xde-desktop, xde-spotlight, xde-notifyd, and xde-settings (C11 + SDL3).",
      "arch.c3Title": "Apps & System Updates",
      "arch.c3Desc": "No traditional system package manager: user apps run sandboxed via Flatpak and AppImage (kernel FUSE_FS and USER_NS enabled; store integration in progress). Base OS and kernel archives update atomically from CI/CD via xde-settings.",
      "arch.c4Title": "Storage & Boot",
      "arch.c4Desc": "Default ext4 root filesystem with vfat, exfat, btrfs, and ntfs3 kernel support. Hybrid UEFI + BIOS booting via Limine 12.11.3 and console installer hld-install (GPT: 512 MiB EFI + ext4 root). Planned: Clay + SDL3 GUI installer and kernel rollback entries in limine.conf.",
      "ed.eyebrow": "02 · Target Images",
      "ed.title": "Editions & Downloads",
      "ed.tabWorkstation": "Workstation (XDE)",
      "ed.tabConsole": "Console Base (TTY)",
      "ed.verifyLabel": "Verify command template",
      "ed.copyCmd": "Copy Command",
      "ed.copied": "Copied",
      "ed.copyFailed": "Copy failed",
      "ed.openModal": "Checksum & Mirror Spec",
      "ed.downloadSoon": "Download ISO (Coming soon)",
      "ed.specArch": "Architecture",
      "ed.specKernel": "Kernel",
      "ed.specEnv": "Environment",
      "ed.specBoot": "Bootloader & Init",
      "ed.specSize": "Image Size",
      "ed.specSha": "SHA256",
      "idx.eyebrow": "03 · Core Stack & Mirrors",
      "idx.title": "System Stack & Mirror Index",
      "idx.manifestBadge": "0.1 Pre-alpha inventory",
      "idx.searchLabel": "Filter stack or mirrors",
      "idx.searchPlaceholder": "Search by component, version, or mirror...",
      "idx.filterAll": "All",
      "idx.filterCore": "System Stack",
      "idx.filterMirror": "Mirrors",
      "idx.refresh": "Refresh Manifest",
      "idx.testError": "Test Offline State",
      "idx.colKey": "Component",
      "idx.colLayer": "Layer",
      "idx.colDesc": "Version / Details",
      "idx.colStatus": "Status",
      "idx.lKernel": "Kernel",
      "idx.dLinux": "7.3.7 mainline (LLVM=1) + linux-firmware 20261124",
      "idx.lToolchain": "Toolchain",
      "idx.dLlvm": "Clang/LLVM 19.1.7, lld, compiler-rt, libunwind, libc++",
      "idx.lBase": "Core Libs",
      "idx.lUserland": "Userland",
      "idx.dUutils": "Rust uutils-coreutils, uutils-shadow, opendoas",
      "idx.lInit": "Init & Seat",
      "idx.dRunit": "runit 2.1.2, eudev, seatd (libseat)",
      "idx.lBoot": "Bootloader",
      "idx.dLimine": "12.11.3 hybrid UEFI + BIOS",
      "idx.lCli": "Console Tools",
      "idx.dCli": "hld-install, impala, ed [OpenBSD], nano, vim, lspci, lsusb",
      "idx.lDisplay": "Display Server",
      "idx.dXlibre": "XLibre 25.2.0 fork with XScale mixed-DPI",
      "idx.lDesktop": "Desktop (XDE)",
      "idx.dXde": "xde-wm, xde-compositor, xde-panelbar, xde-desktop, xde-spotlight, xde-notifyd, xde-settings",
      "idx.lMirror": "Mirror",
      "idx.dMirrorEu": "CI/CD base & ISO artifact mirror (EU)",
      "idx.dMirrorNa": "CI/CD base & ISO artifact mirror (NA)",
      "status.active": "Active",
      "status.integrating": "Integrating",
      "status.soon": "Coming soon",
      "idx.loadingTitle": "Refreshing index metadata...",
      "idx.loadingDesc": "Checking stack manifest and mirror availability.",
      "idx.emptyTitle": "No matching entries",
      "idx.emptyDesc": "Nothing matched the current search query or category filter.",
      "idx.reset": "Reset filter",
      "idx.errorTitle": "Index endpoint unreachable",
      "idx.errorDesc": "Mirror or CI/CD manifest sync failed in this offline check.",
      "idx.retry": "Retry Sync",
      "rel.eyebrow": "04 · Dispatch",
      "rel.title": "Releases & Roadmap",
      "rel.r1Title": "0.1 Pre-alpha: Console Base & Installer",
      "rel.r1Sub": "LLVM/Clang 19.1.7 base, Linux 7.3.7, runit 2.1.2, Limine 12.11.3, and hld-install are operational; XDE integration is underway.",
      "rel.r1Badge": "Current",
      "rel.r2Title": "XDE Desktop & Flatpak / AppImage Center",
      "rel.r2Sub": "Integrating XLibre 25.2.0 + XScale, XDE modules, and built-in sandboxed app store plus CI/CD kernel updater.",
      "rel.inProgress": "In progress",
      "rel.r3Title": "GUI Installer & Limine Rollback",
      "rel.r3Sub": "Planned Clay + SDL3 graphical installer and automated kernel rollback entries in limine.conf.",
      "rel.planned": "Planned",
      "ch.eyebrow": "05 · Channels",
      "ch.title": "Project Links",
      "ch.repo": "Source Repository",
      "ch.repoHint": "Git host pending",
      "ch.docs": "Documentation Wiki",
      "ch.docsHint": "Docs URL pending",
      "ch.issues": "Issue Tracker",
      "ch.issuesHint": "Tracker URL pending",
      "ch.forum": "Community Channel",
      "ch.forumHint": "Matrix / Telegram / Forum pending",
      "footer.note": "Open-source license notice and maintainer attribution will publish with the first source release.",
      "footer.nav": "Navigation",
      "footer.artifacts": "Artifacts",
      "footer.logo": "Official SVG Logo",
      "footer.pgp": "PGP Key (Coming soon)",
      "footer.manifest": "CI/CD Manifest (Coming soon)",
      "palette.placeholder": "Jump to section, switch edition, or change theme...",
      "palette.empty": "No matching commands found.",
      "modal.pill": "Image verification",
      "modal.title": "Checksum & Mirror Specification",
      "modal.close": "Close",
      "modal.activeProfile": "Active profile:",
      "modal.cmdLabel": "Verification Command",
      "modal.mirrorLabel": "Primary Mirror",
      "modal.pgpLabel": "PGP Key Fingerprint",
      "modal.shaLabel": "SHA256 Checksum",
      "modal.pending": "Pending publication",
      "modal.copyBtn": "Copy Spec Template",
      "modal.doneBtn": "Close Spec"
    },
    ru: {
      title: "HLD: Humanized Linux Distro",
      skip: "Перейти к основному содержимому",
      "nav.overview": "Обзор",
      "nav.arch": "Архитектура",
      "nav.editions": "Редакции",
      "nav.stack": "Стек системы",
      "nav.releases": "Релизы",
      "nav.links": "Ссылки",
      "cta.selectIso": "Выбрать ISO",
      "theme.toLight": "Светлая тема",
      "theme.toDark": "Тёмная тема",
      "hero.pill": "0.1 Pre-alpha · Humanized Linux Distro",
      "hero.title": "Чистый Plug-N-Play Linux на стеке LLVM без традиционного пакетного менеджера.",
      "hero.lead": "Независимый легковесный дистрибутив, собранный тулчейном LLVM/Clang и uutils, с модульной графической средой XDE поверх форка XLibre. Программы устанавливаются в один клик через Flatpak и AppImage без возни с системными пакетами, а база и ядро обновляются атомарно из CI/CD.",
      "hero.ctaPrimary": "Выбрать редакцию",
      "hero.ctaSecondary": "Изучить архитектуру",
      "specs.baseLabel": "База",
      "specs.baseVal": "Независимая (LLVM + glibc)",
      "specs.initLabel": "Init",
      "specs.desktopLabel": "Среда",
      "specs.statusLabel": "Статус",
      "specs.statusVal": "0.1 Pre-alpha",
      "showcase.shotAlt": "Скриншот рабочего стола XDE со значками и нижней панелью xde-panelbar",
      "arch.eyebrow": "01 · Архитектура системы",
      "arch.title": "Независимая база на LLVM, окружение на Rust и модульная графика XDE.",
      "arch.sub": "Собран с нуля без systemd и GNU coreutils: базовая система обновляется отдельно от пользовательских приложений.",
      "arch.c1Title": "Базовая система и ядро",
      "arch.c1Desc": "Mainline Linux 7.3.7 (собран с LLVM=1) и сжатый linux-firmware (20261124), Clang/LLVM 19.1.7, lld, compiler-rt, libunwind, libc++ и glibc 2.41. Вместо GNU используются uutils-coreutils, uutils-shadow, opendoas, runit 2.1.2, eudev и seatd (libseat) для безрутового X11.",
      "arch.c2Title": "Графическая среда (XDE + форк XLibre)",
      "arch.c2Desc": "Собственный форк XLibre 25.2.0 с расширением XScale для per-monitor / mixed-DPI масштабирования (1x, 1.25x, 1.5x, 2x) и поддержкой seatd. Модули XDE: xde-wm (XCB/Cairo/Pango), xde-compositor (OpenGL/GLX + Lua), xde-panelbar, xde-desktop, xde-spotlight, xde-notifyd и xde-settings на C11 + SDL3.",
      "arch.c3Title": "Приложения и обновления базы",
      "arch.c3Desc": "Без традиционного пакетного менеджера: приложения работают изолированно через Flatpak и каталог AppImage во встроенном магазине XDE (поддержка FUSE_FS и USER_NS заложена, магазин в интеграции). Архивы базы и ядра обновляются атомарно из CI/CD через xde-settings.",
      "arch.c4Title": "Хранилище и загрузка",
      "arch.c4Desc": "Файловая система по умолчанию ext4 (в ядре включены vfat, exfat, модули btrfs и ntfs3). Гибридная загрузка UEFI + BIOS через Limine 12.11.3 и консольный установщик hld-install (GPT: 512 MiB EFI + ext4 root). В планах: GUI-установщик на Clay + SDL3 и откат версий ядра в limine.conf.",
      "ed.eyebrow": "02 · Целевые образы",
      "ed.title": "Редакции и загрузка",
      "ed.tabWorkstation": "Workstation (XDE)",
      "ed.tabConsole": "Консольная база (TTY)",
      "ed.verifyLabel": "Шаблон команды проверки",
      "ed.copyCmd": "Копировать",
      "ed.copied": "Скопировано",
      "ed.copyFailed": "Ошибка",
      "ed.openModal": "Контрольные суммы и зеркала",
      "ed.downloadSoon": "Скачать ISO (Скоро)",
      "ed.specArch": "Архитектура",
      "ed.specKernel": "Ядро",
      "ed.specEnv": "Окружение",
      "ed.specBoot": "Загрузчик и Init",
      "ed.specSize": "Размер образа",
      "ed.specSha": "SHA256",
      "idx.eyebrow": "03 · Компоненты и зеркала",
      "idx.title": "Индекс стека и зеркал",
      "idx.manifestBadge": "Состав 0.1 Pre-alpha",
      "idx.searchLabel": "Фильтр по компонентам или зеркалам",
      "idx.searchPlaceholder": "Поиск по компоненту, версии или зеркалу...",
      "idx.filterAll": "Все",
      "idx.filterCore": "Стек системы",
      "idx.filterMirror": "Зеркала",
      "idx.refresh": "Обновить список",
      "idx.testError": "Тест офлайн-ошибки",
      "idx.colKey": "Компонент",
      "idx.colLayer": "Слой",
      "idx.colDesc": "Версия и детали",
      "idx.colStatus": "Статус",
      "idx.lKernel": "Ядро",
      "idx.dLinux": "7.3.7 mainline (LLVM=1) + linux-firmware 20261124",
      "idx.lToolchain": "Тулчейн",
      "idx.dLlvm": "Clang/LLVM 19.1.7, lld, compiler-rt, libunwind, libc++",
      "idx.lBase": "Базовая libc",
      "idx.lUserland": "Userland",
      "idx.dUutils": "Rust uutils-coreutils, uutils-shadow, opendoas",
      "idx.lInit": "Init и сессии",
      "idx.dRunit": "runit 2.1.2, eudev, seatd (libseat)",
      "idx.lBoot": "Загрузчик",
      "idx.dLimine": "12.11.3 гибридный UEFI + BIOS",
      "idx.lCli": "Консольные утилиты",
      "idx.dCli": "hld-install, impala, ed [OpenBSD], nano, vim, lspci, lsusb",
      "idx.lDisplay": "Дисплейный сервер",
      "idx.dXlibre": "Форк XLibre 25.2.0 с расширением XScale DPI",
      "idx.lDesktop": "Среда XDE",
      "idx.dXde": "xde-wm, xde-compositor, xde-panelbar, xde-desktop, xde-spotlight, xde-notifyd, xde-settings",
      "idx.lMirror": "Зеркало",
      "idx.dMirrorEu": "Зеркало артефактов CI/CD и ISO (Европа)",
      "idx.dMirrorNa": "Зеркало артефактов CI/CD и ISO (Северная Америка)",
      "status.active": "Активно",
      "status.integrating": "В интеграции",
      "status.soon": "Скоро",
      "idx.loadingTitle": "Обновление метаданных индекса...",
      "idx.loadingDesc": "Проверка манифеста компонентов и доступности зеркал.",
      "idx.emptyTitle": "Ничего не найдено",
      "idx.emptyDesc": "По текущему запросу или фильтру записей не обнаружено.",
      "idx.reset": "Сбросить фильтр",
      "idx.errorTitle": "Источник индекса недоступен",
      "idx.errorDesc": "Проверка синхронизации зеркала или манифеста CI/CD завершилась ошибкой.",
      "idx.retry": "Повторить",
      "rel.eyebrow": "04 · Статус разработки",
      "rel.title": "Релизы и дорожная карта",
      "rel.r1Title": "0.1 Pre-alpha: консольная база и установщик",
      "rel.r1Sub": "База на LLVM/Clang 19.1.7, Linux 7.3.7, runit 2.1.2, Limine 12.11.3 и hld-install уже работают; интеграция XDE в процессе.",
      "rel.r1Badge": "Текущий этап",
      "rel.r2Title": "Графическая среда XDE и центр Flatpak / AppImage",
      "rel.r2Sub": "Интеграция форка XLibre 25.2.0 + XScale, модулей XDE, встроенного каталога приложений и центра обновлений ядра из CI/CD.",
      "rel.inProgress": "В процессе",
      "rel.r3Title": "GUI-установщик и откат ядер в Limine",
      "rel.r3Sub": "Планируется лёгкий установщик на Clay + SDL3 и автоматический откат версий ядра через limine.conf.",
      "rel.planned": "В планах",
      "ch.eyebrow": "05 · Каналы",
      "ch.title": "Ссылки проекта",
      "ch.repo": "Исходный код",
      "ch.repoHint": "Адрес Git-репозитория ожидается",
      "ch.docs": "Документация / Wiki",
      "ch.docsHint": "Ссылка на документацию ожидается",
      "ch.issues": "Трекер задач",
      "ch.issuesHint": "Ссылка на трекер ожидается",
      "ch.forum": "Сообщество",
      "ch.forumHint": "Matrix / Telegram / Форум ожидаются",
      "footer.note": "Сведения о лицензии и сопровождающих будут опубликованы вместе с первым открытым релизом исходников.",
      "footer.nav": "Навигация",
      "footer.artifacts": "Артефакты",
      "footer.logo": "Официальный SVG-логотип",
      "footer.pgp": "PGP-ключ (Скоро)",
      "footer.manifest": "Манифест CI/CD (Скоро)",
      "palette.placeholder": "Перейти к разделу, переключить редакцию или тему...",
      "palette.empty": "Подходящих команд не найдено.",
      "modal.pill": "Проверка образа",
      "modal.title": "Контрольные суммы и зеркала",
      "modal.close": "Закрыть",
      "modal.activeProfile": "Выбранный профиль:",
      "modal.cmdLabel": "Команда проверки",
      "modal.mirrorLabel": "Основное зеркало",
      "modal.pgpLabel": "Отпечаток PGP-ключа",
      "modal.shaLabel": "Контрольная сумма SHA256",
      "modal.pending": "Ожидается публикация",
      "modal.copyBtn": "Копировать шаблон",
      "modal.doneBtn": "Закрыть"
    }
  };

  const EDITION_SLOTS = {
    workstation: {
      en: {
        label: "Workstation (XDE)",
        title: "Workstation Edition (XDE)",
        desc: "Desktop target combining the LLVM-built base system with XDE over XLibre 25.2.0 and XScale. XDE integration is currently in progress for 0.1 Pre-alpha.",
        cmd: "sha256sum hld-0.1-prealpha-workstation-x86_64.iso",
        arch: "x86_64",
        kernel: "Linux 7.3.7 (LLVM=1)",
        desktop: "XDE (XLibre 25.2.0 + XScale)",
        format: "Limine 12.11.3 · runit 2.1.2",
        size: "Pending ISO release",
        sha: "Pending ISO release"
      },
      ru: {
        label: "Workstation (XDE)",
        title: "Редакция Workstation (XDE)",
        desc: "Основная настольная редакция на базе LLVM/Clang и uutils со средой XDE поверх форка XLibre 25.2.0 и XScale. Интеграция XDE сейчас в процессе для 0.1 Pre-alpha.",
        cmd: "sha256sum hld-0.1-prealpha-workstation-x86_64.iso",
        arch: "x86_64",
        kernel: "Linux 7.3.7 (LLVM=1)",
        desktop: "XDE (XLibre 25.2.0 + XScale)",
        format: "Limine 12.11.3 · runit 2.1.2",
        size: "Ожидается публикация ISO",
        sha: "Ожидается публикация ISO"
      }
    },
    console: {
      en: {
        label: "Console Base (TTY)",
        title: "Console Base Edition (TTY)",
        desc: "Working 0.1 Pre-alpha console base and installer environment featuring hld-install, impala, opendoas, ed [OpenBSD], nano, vim, clang 19.1.7, lld, lspci, and lsusb.",
        cmd: "sha256sum hld-0.1-prealpha-console-x86_64.iso",
        arch: "x86_64",
        kernel: "Linux 7.3.7 (LLVM=1)",
        desktop: "TTY + hld-install, impala, clang",
        format: "Limine 12.11.3 · runit 2.1.2",
        size: "Pending ISO release",
        sha: "Pending ISO release"
      },
      ru: {
        label: "Консольная база (TTY)",
        title: "Редакция Console Base (TTY)",
        desc: "Рабочая консольная база 0.1 Pre-alpha и среда установки: hld-install, impala, opendoas, ed [OpenBSD], nano, vim, clang 19.1.7, lld, lspci и lsusb.",
        cmd: "sha256sum hld-0.1-prealpha-console-x86_64.iso",
        arch: "x86_64",
        kernel: "Linux 7.3.7 (LLVM=1)",
        desktop: "TTY + hld-install, impala, clang",
        format: "Limine 12.11.3 · runit 2.1.2",
        size: "Ожидается публикация ISO",
        sha: "Ожидается публикация ISO"
      }
    }
  };

  let currentLang = "en";
  let onLangCallbacks = [];

  function t(key) {
    return (I18N[currentLang] && I18N[currentLang][key]) || I18N.en[key] || key;
  }

  function setupLanguage() {
    const langBtn = document.getElementById("lang-toggle");
    const mobileLangBtn = document.getElementById("mobile-lang-btn");
    const searchInput = document.getElementById("index-search-input");
    const paletteInput = document.getElementById("palette-input");
    const shotImg = document.getElementById("xde-screenshot");

    function applyLang(lang) {
      currentLang = lang === "ru" ? "ru" : "en";
      document.documentElement.lang = currentLang;
      document.title = t("title");

      document.querySelectorAll("[data-i18n]").forEach((el) => {
        const key = el.getAttribute("data-i18n");
        if (key) el.textContent = t(key);
      });

      if (searchInput) searchInput.placeholder = t("idx.searchPlaceholder");
      if (paletteInput) paletteInput.placeholder = t("palette.placeholder");
      if (shotImg) shotImg.alt = t("showcase.shotAlt");

      if (langBtn) {
        langBtn.textContent = currentLang.toUpperCase();
        langBtn.setAttribute(
          "aria-label",
          currentLang === "en" ? "Switch language to Russian" : "Переключить язык на английский"
        );
      }
      if (mobileLangBtn) {
        mobileLangBtn.textContent = currentLang === "en" ? "Русский (RU)" : "English (EN)";
      }

      try {
        window.localStorage.setItem("hld-lang", currentLang);
      } catch {
        // Ignore storage restrictions.
      }

      for (const cb of onLangCallbacks) cb(currentLang);
    }

    let savedLang = "en";
    try {
      const saved = window.localStorage.getItem("hld-lang");
      if (saved === "ru" || saved === "en") savedLang = saved;
    } catch {
      // Ignore storage restrictions.
    }

    function toggleLang() {
      applyLang(currentLang === "en" ? "ru" : "en");
    }

    if (langBtn) langBtn.addEventListener("click", toggleLang);
    if (mobileLangBtn) mobileLangBtn.addEventListener("click", toggleLang);

    return {
      init: () => applyLang(savedLang),
      toggleLang
    };
  }

  function setupTheme() {
    const root = document.documentElement;
    const themeToggle = document.getElementById("theme-toggle");
    const mobileThemeBtn = document.getElementById("mobile-theme-btn");

    function syncLabels() {
      const isDark = root.getAttribute("data-theme") === "dark";
      if (themeToggle) {
        themeToggle.setAttribute("aria-pressed", String(!isDark));
        const label = isDark ? t("theme.toLight") : t("theme.toDark");
        themeToggle.setAttribute("aria-label", label);
        themeToggle.setAttribute("title", label);
      }
      if (mobileThemeBtn) {
        mobileThemeBtn.setAttribute("aria-pressed", String(!isDark));
        mobileThemeBtn.textContent = isDark ? t("theme.toLight") : t("theme.toDark");
      }
    }

    function applyTheme(theme) {
      root.setAttribute("data-theme", theme);
      syncLabels();
      try {
        window.localStorage.setItem("hld-theme", theme);
      } catch {
        // Ignore storage restrictions.
      }
    }

    let savedTheme = "dark";
    try {
      const saved = window.localStorage.getItem("hld-theme");
      if (saved === "light" || saved === "dark") savedTheme = saved;
    } catch {
      // Ignore storage restrictions.
    }

    applyTheme(savedTheme);
    onLangCallbacks.push(syncLabels);

    function toggleTheme() {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
    }

    if (themeToggle) themeToggle.addEventListener("click", toggleTheme);
    if (mobileThemeBtn) mobileThemeBtn.addEventListener("click", toggleTheme);

    return { toggleTheme };
  }

  function setupMobileDrawer() {
    const menuBtn = document.getElementById("menu-toggle");
    const drawer = document.getElementById("mobile-drawer");
    if (!menuBtn || !drawer) return;

    function setOpen(open, returnFocus = false) {
      drawer.hidden = !open;
      menuBtn.setAttribute("aria-expanded", String(open));
      menuBtn.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
      if (open) {
        const firstLink = drawer.querySelector("a[href], button");
        if (firstLink) firstLink.focus();
      } else if (returnFocus) {
        menuBtn.focus();
      }
    }

    menuBtn.addEventListener("click", () => {
      const open = menuBtn.getAttribute("aria-expanded") !== "true";
      setOpen(open);
    });

    drawer.addEventListener("click", (event) => {
      if (event.target.closest("a[href]")) {
        setOpen(false);
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !drawer.hidden) {
        setOpen(false, true);
      }
    });

    const desktopMedia = window.matchMedia("(min-width: 861px)");
    const closeOnDesktop = (event) => {
      if (event.matches && !drawer.hidden) {
        setOpen(false);
      }
    };
    if (typeof desktopMedia.addEventListener === "function") {
      desktopMedia.addEventListener("change", closeOnDesktop);
    }
  }

  function bindTablistKeyboard(tablist, tabs, onSelect) {
    tablist.addEventListener("keydown", (event) => {
      const idx = tabs.indexOf(document.activeElement);
      if (idx === -1) return;

      let nextIdx = idx;
      if (event.key === "ArrowRight") nextIdx = (idx + 1) % tabs.length;
      else if (event.key === "ArrowLeft") nextIdx = (idx - 1 + tabs.length) % tabs.length;
      else if (event.key === "Home") nextIdx = 0;
      else if (event.key === "End") nextIdx = tabs.length - 1;
      else return;

      event.preventDefault();
      tabs[nextIdx].focus();
      onSelect(tabs[nextIdx]);
    });
  }

  async function copyText(text) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch {
        // Fallback below when clipboard API is blocked.
      }
    }
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "absolute";
    ta.style.left = "-9999px";
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch {
      ok = false;
    } finally {
      document.body.removeChild(ta);
    }
    return ok;
  }

  function bindCopyFeedback(button, defaultKey, getText, statusEl) {
    let resetTimer = 0;
    button.addEventListener("click", async () => {
      const ok = await copyText(getText());
      window.clearTimeout(resetTimer);
      button.textContent = ok ? t("ed.copied") : t("ed.copyFailed");
      if (statusEl) {
        statusEl.textContent = ok ? t("ed.copied") : t("ed.copyFailed");
      }
      resetTimer = window.setTimeout(() => {
        button.textContent = t(defaultKey);
      }, 1600);
    });
  }

  function setupEditions() {
    const tablist = document.querySelector("#editions .segmented");
    const tabs = Array.from(document.querySelectorAll("#editions .segmented__item"));
    const panel = document.getElementById("edition-panel");
    const titleEl = document.getElementById("edition-title");
    const descEl = document.getElementById("edition-desc");
    const cmdEl = document.getElementById("edition-cmd");
    const modalLabelEl = document.getElementById("modal-edition-label");
    const modalCmdEl = document.getElementById("modal-edition-cmd");
    if (!tablist || !panel || tabs.length === 0) return { getActiveEdition: () => "workstation", selectByKey: () => {} };

    const fieldMap = {
      arch: document.getElementById("spec-arch"),
      kernel: document.getElementById("spec-kernel"),
      desktop: document.getElementById("spec-desktop"),
      format: document.getElementById("spec-format"),
      size: document.getElementById("spec-size"),
      sha: document.getElementById("spec-sha")
    };

    let activeEdition = "workstation";

    function renderEdition(key) {
      const slot = EDITION_SLOTS[key];
      if (!slot) return;
      const data = slot[currentLang] || slot.en;

      if (titleEl) titleEl.textContent = data.title;
      if (descEl) descEl.textContent = data.desc;
      if (cmdEl) cmdEl.textContent = data.cmd;
      if (fieldMap.arch) fieldMap.arch.textContent = data.arch;
      if (fieldMap.kernel) fieldMap.kernel.textContent = data.kernel;
      if (fieldMap.desktop) fieldMap.desktop.textContent = data.desktop;
      if (fieldMap.format) fieldMap.format.textContent = data.format;
      if (fieldMap.size) fieldMap.size.textContent = data.size;
      if (fieldMap.sha) fieldMap.sha.textContent = data.sha;
      if (modalLabelEl) modalLabelEl.textContent = data.label;
      if (modalCmdEl) modalCmdEl.textContent = data.cmd;
    }

    function selectEdition(tab) {
      const key = tab.dataset.edition;
      if (!EDITION_SLOTS[key]) return;

      activeEdition = key;
      for (const tabItem of tabs) {
        const active = tabItem === tab;
        tabItem.classList.toggle("is-active", active);
        tabItem.setAttribute("aria-selected", String(active));
        if (active) tabItem.removeAttribute("tabindex");
        else tabItem.setAttribute("tabindex", "-1");
      }

      panel.setAttribute("aria-labelledby", tab.id);
      renderEdition(key);
    }

    for (const tab of tabs) {
      tab.addEventListener("click", () => selectEdition(tab));
    }
    bindTablistKeyboard(tablist, tabs, selectEdition);
    onLangCallbacks.push(() => renderEdition(activeEdition));

    const copyBtn = document.getElementById("copy-cmd-btn");
    const copyStatus = document.getElementById("copy-status");
    if (copyBtn && cmdEl) {
      bindCopyFeedback(copyBtn, "ed.copyCmd", () => cmdEl.textContent || "", copyStatus);
    }

    return {
      getActiveEdition: () => activeEdition,
      selectByKey: (key) => {
        const match = tabs.find((tabItem) => tabItem.dataset.edition === key);
        if (match) selectEdition(match);
      }
    };
  }

  function openDialogSafe(dialog) {
    if (typeof dialog.showModal === "function") {
      dialog.showModal();
    } else {
      dialog.setAttribute("open", "");
    }
  }

  function closeDialogSafe(dialog, returnFocusEl) {
    if (typeof dialog.close === "function" && dialog.open) {
      dialog.close();
    } else {
      dialog.removeAttribute("open");
      if (returnFocusEl) returnFocusEl.focus();
    }
  }

  function setupSpecModal(getActiveEdition) {
    const dialog = document.getElementById("spec-modal");
    const openBtn = document.getElementById("open-spec-modal");
    const closeBtn = document.getElementById("close-spec-modal");
    const doneBtn = document.getElementById("modal-done-btn");
    const copySpecBtn = document.getElementById("modal-copy-btn");
    const modalCopyStatus = document.getElementById("modal-copy-status");
    if (!dialog || !openBtn) return;

    openBtn.addEventListener("click", () => openDialogSafe(dialog));
    if (closeBtn) closeBtn.addEventListener("click", () => closeDialogSafe(dialog, openBtn));
    if (doneBtn) doneBtn.addEventListener("click", () => closeDialogSafe(dialog, openBtn));

    dialog.addEventListener("close", () => openBtn.focus());

    dialog.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && typeof dialog.close !== "function" && dialog.hasAttribute("open")) {
        closeDialogSafe(dialog, openBtn);
      }
    });

    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) {
        closeDialogSafe(dialog, openBtn);
      }
    });

    if (copySpecBtn) {
      bindCopyFeedback(
        copySpecBtn,
        "modal.copyBtn",
        () => {
          const key = typeof getActiveEdition === "function" ? getActiveEdition() : "workstation";
          return `HLD_EDITION=${key}\nMIRROR=pending\nPGP=pending\nSHA256=pending`;
        },
        modalCopyStatus
      );
    }
  }

  function setupIndexExplorer() {
    const searchInput = document.getElementById("index-search-input");
    const filterButtons = Array.from(document.querySelectorAll("#index .segmented__item[data-filter]"));
    const rows = Array.from(document.querySelectorAll("#index-tbody tr"));
    const readyView = document.getElementById("index-ready-view");
    const loadingView = document.getElementById("index-loading-view");
    const emptyView = document.getElementById("index-empty-view");
    const errorView = document.getElementById("index-error-view");
    const countEl = document.getElementById("index-count");
    const syncStatusEl = document.getElementById("index-sync-status");
    const syncBtn = document.getElementById("sync-index-btn");
    const simulateErrorBtn = document.getElementById("simulate-error-btn");
    const resetBtn = document.getElementById("reset-index-btn");
    const retryBtn = document.getElementById("retry-index-btn");

    if (!readyView || !loadingView || !emptyView || !errorView) return;

    let activeFilter = "all";
    let syncTimer = 0;

    function setView(mode) {
      readyView.hidden = mode !== "ready";
      loadingView.hidden = mode !== "loading";
      emptyView.hidden = mode !== "empty";
      errorView.hidden = mode !== "error";
    }

    function updateFilterButtons() {
      for (const btn of filterButtons) {
        const active = btn.dataset.filter === activeFilter;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-pressed", String(active));
      }
    }

    function updateCount(matches) {
      if (!countEl) return;
      countEl.textContent =
        currentLang === "ru"
          ? `Показано ${matches} из ${rows.length}`
          : `Showing ${matches} of ${rows.length} entries`;
    }

    function applyFilter() {
      const query = (searchInput ? searchInput.value : "").trim().toLowerCase();
      let matches = 0;

      for (const row of rows) {
        const kind = row.dataset.kind || "";
        const text = `${row.textContent || ""} ${row.dataset.search || ""}`.toLowerCase();
        const matchesKind = activeFilter === "all" || kind === activeFilter;
        const matchesQuery = query === "" || text.includes(query);
        const visible = matchesKind && matchesQuery;
        row.hidden = !visible;
        if (visible) matches += 1;
      }

      updateCount(matches);
      setView(matches === 0 ? "empty" : "ready");
    }

    function runSync(simulateFailure) {
      window.clearTimeout(syncTimer);
      setView("loading");
      if (syncStatusEl) {
        syncStatusEl.textContent = currentLang === "ru" ? "Проверка..." : "Checking...";
      }

      syncTimer = window.setTimeout(() => {
        const offline = simulateFailure || navigator.onLine === false;
        if (offline) {
          setView("error");
          if (syncStatusEl) {
            syncStatusEl.textContent = currentLang === "ru" ? "Нет связи" : "Unreachable";
          }
          return;
        }
        applyFilter();
        if (syncStatusEl) {
          const now = new Date();
          const hh = String(now.getHours()).padStart(2, "0");
          const mm = String(now.getMinutes()).padStart(2, "0");
          const ss = String(now.getSeconds()).padStart(2, "0");
          syncStatusEl.textContent = `${currentLang === "ru" ? "Проверено" : "Checked"} ${hh}:${mm}:${ss}`;
        }
      }, 450);
    }

    for (const btn of filterButtons) {
      btn.addEventListener("click", () => {
        window.clearTimeout(syncTimer);
        activeFilter = btn.dataset.filter || "all";
        updateFilterButtons();
        applyFilter();
      });
    }

    if (searchInput) {
      searchInput.addEventListener("input", () => {
        window.clearTimeout(syncTimer);
        applyFilter();
      });
    }

    if (syncBtn) syncBtn.addEventListener("click", () => runSync(false));
    if (simulateErrorBtn) simulateErrorBtn.addEventListener("click", () => runSync(true));

    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        window.clearTimeout(syncTimer);
        if (searchInput) searchInput.value = "";
        activeFilter = "all";
        updateFilterButtons();
        applyFilter();
        if (searchInput) searchInput.focus();
      });
    }

    if (retryBtn) retryBtn.addEventListener("click", () => runSync(false));

    onLangCallbacks.push(applyFilter);
    applyFilter();
  }

  function setupCommandPalette(langCtrl, themeCtrl, editionsCtrl) {
    const dialog = document.getElementById("cmd-palette");
    const input = document.getElementById("palette-input");
    const resultsEl = document.getElementById("palette-results");
    const emptyEl = document.getElementById("palette-empty");
    const closeBtn = document.getElementById("close-palette-btn");
    const triggers = [
      document.getElementById("open-palette-btn")
    ].filter(Boolean);

    if (!dialog || !input || !resultsEl || !emptyEl) return;

    let lastTrigger = triggers[0] || null;
    let selectedIndex = 0;

    function getActions() {
      if (currentLang === "ru") {
        return [
          { title: "Перейти к обзору", sub: "Описание HLD и интерактивный предпросмотр XDE", badge: "Раздел", run: () => jumpTo("overview") },
          { title: "Перейти к архитектуре", sub: "Ядро Linux 7.3.7, LLVM 19.1.7, XDE, Flatpak и Limine", badge: "Раздел", run: () => jumpTo("architecture") },
          { title: "Перейти к редакциям", sub: "Workstation (XDE) и Консольная база (TTY)", badge: "Раздел", run: () => jumpTo("editions") },
          { title: "Перейти к индексу стека", sub: "Системные компоненты и зеркала", badge: "Раздел", run: () => jumpTo("index") },
          { title: "Перейти к релизам и ссылкам", sub: "Дорожная карта 0.1 Pre-alpha и каналы проекта", badge: "Раздел", run: () => jumpTo("releases") },
          { title: "Редакция: Workstation (XDE)", sub: "XDE поверх форка XLibre 25.2.0 и XScale", badge: "Редакция", run: () => { editionsCtrl.selectByKey("workstation"); jumpTo("editions"); } },
          { title: "Редакция: Консольная база (TTY)", sub: "Рабочая база 0.1 Pre-alpha и hld-install", badge: "Редакция", run: () => { editionsCtrl.selectByKey("console"); jumpTo("editions"); } },
          { title: "Переключить язык (EN / RU)", sub: "Сменить язык интерфейса на английский", badge: "Язык", run: () => langCtrl.toggleLang() },
          { title: "Переключить тему (Светлая / Тёмная)", sub: "Сменить палитру нейтральных поверхностей", badge: "Тема", run: () => themeCtrl.toggleTheme() }
        ];
      }
      return [
        { title: "Go to Overview", sub: "Hero and interactive XDE desktop showcase", badge: "Section", run: () => jumpTo("overview") },
        { title: "Go to System Architecture", sub: "Linux 7.3.7, LLVM 19.1.7, XDE, Flatpak, Limine", badge: "Section", run: () => jumpTo("architecture") },
        { title: "Go to Editions & Downloads", sub: "Workstation (XDE) and Console Base (TTY)", badge: "Section", run: () => jumpTo("editions") },
        { title: "Go to System Stack & Mirrors", sub: "Filter core stack components and mirror nodes", badge: "Section", run: () => jumpTo("index") },
        { title: "Go to Releases & Links", sub: "0.1 Pre-alpha roadmap and project channels", badge: "Section", run: () => jumpTo("releases") },
        { title: "Switch Edition: Workstation (XDE)", sub: "XDE over XLibre 25.2.0 fork with XScale", badge: "Edition", run: () => { editionsCtrl.selectByKey("workstation"); jumpTo("editions"); } },
        { title: "Switch Edition: Console Base (TTY)", sub: "Working 0.1 Pre-alpha console + hld-install", badge: "Edition", run: () => { editionsCtrl.selectByKey("console"); jumpTo("editions"); } },
        { title: "Switch Language (EN / RU)", sub: "Switch interface language to Russian", badge: "Language", run: () => langCtrl.toggleLang() },
        { title: "Toggle Light / Dark Theme", sub: "Switch between neutral gray themes", badge: "Theme", run: () => themeCtrl.toggleTheme() }
      ];
    }

    function jumpTo(id) {
      const target = document.getElementById(id);
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    let visibleActions = [];

    function renderList() {
      const q = input.value.trim().toLowerCase();
      const allActions = getActions();
      visibleActions = q
        ? allActions.filter((a) => `${a.title} ${a.sub} ${a.badge}`.toLowerCase().includes(q))
        : allActions;

      resultsEl.innerHTML = "";
      emptyEl.hidden = visibleActions.length > 0;
      if (visibleActions.length === 0) return;

      if (selectedIndex >= visibleActions.length) selectedIndex = 0;

      visibleActions.forEach((action, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.role = "option";
        btn.className = idx === selectedIndex ? "palette-item is-selected" : "palette-item";
        btn.setAttribute("aria-selected", String(idx === selectedIndex));

        const textWrap = document.createElement("span");
        textWrap.className = "palette-item__text";

        const titleSpan = document.createElement("span");
        titleSpan.className = "palette-item__title";
        titleSpan.textContent = action.title;

        const subSpan = document.createElement("span");
        subSpan.className = "palette-item__sub";
        subSpan.textContent = action.sub;

        textWrap.appendChild(titleSpan);
        textWrap.appendChild(subSpan);

        const badge = document.createElement("span");
        badge.className = "palette-item__badge";
        badge.textContent = action.badge;

        btn.appendChild(textWrap);
        btn.appendChild(badge);

        btn.addEventListener("click", () => {
          closeDialogSafe(dialog, lastTrigger);
          action.run();
        });

        resultsEl.appendChild(btn);
      });
    }

    function openPalette(triggerEl) {
      lastTrigger = triggerEl || document.activeElement;
      input.value = "";
      selectedIndex = 0;
      renderList();
      openDialogSafe(dialog);
      input.focus();
    }

    for (const btn of triggers) {
      btn.addEventListener("click", () => openPalette(btn));
    }

    if (closeBtn) {
      closeBtn.addEventListener("click", () => closeDialogSafe(dialog, lastTrigger));
    }

    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) closeDialogSafe(dialog, lastTrigger);
    });

    dialog.addEventListener("close", () => {
      if (lastTrigger && typeof lastTrigger.focus === "function") lastTrigger.focus();
    });

    input.addEventListener("input", () => {
      selectedIndex = 0;
      renderList();
    });

    dialog.addEventListener("keydown", (event) => {
      if (event.key === "ArrowDown" && visibleActions.length > 0) {
        event.preventDefault();
        selectedIndex = (selectedIndex + 1) % visibleActions.length;
        renderList();
      } else if (event.key === "ArrowUp" && visibleActions.length > 0) {
        event.preventDefault();
        selectedIndex = (selectedIndex - 1 + visibleActions.length) % visibleActions.length;
        renderList();
      } else if (event.key === "Enter" && document.activeElement === input && visibleActions[selectedIndex]) {
        event.preventDefault();
        const chosen = visibleActions[selectedIndex];
        closeDialogSafe(dialog, lastTrigger);
        chosen.run();
      } else if (event.key === "Escape" && typeof dialog.close !== "function" && dialog.hasAttribute("open")) {
        closeDialogSafe(dialog, lastTrigger);
      }
    });

    document.addEventListener("keydown", (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (dialog.open || dialog.hasAttribute("open")) {
          closeDialogSafe(dialog, lastTrigger);
        } else {
          openPalette(document.activeElement);
        }
      }
    });
  }

  function setupScrollReveal() {
    const targets = Array.from(document.querySelectorAll("[data-reveal]"));
    if (targets.length === 0) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion || typeof window.IntersectionObserver !== "function") {
      for (const el of targets) el.classList.add("is-revealed");
      return;
    }

    document.documentElement.classList.add("js-reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.06, rootMargin: "0px 0px -16px 0px" }
    );

    for (const el of targets) {
      observer.observe(el);
    }
  }

  const langCtrl = setupLanguage();
  const themeCtrl = setupTheme();
  setupMobileDrawer();
  const editionsCtrl = setupEditions();
  setupSpecModal(editionsCtrl.getActiveEdition);
  setupIndexExplorer();
  setupCommandPalette(langCtrl, themeCtrl, editionsCtrl);
  langCtrl.init();
  setupScrollReveal();
})();
