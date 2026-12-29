"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ZoomableImage from "../components/ZoomableImage";
import { useI18n } from "@/i18n/context";
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  FlaskConical,
  Waves,
  Sparkles,
  Smartphone,
  ClipboardList,
  Award,
} from "lucide-react";

// ============================================================================
// CONFIGURABLE QA TRACK LINKS & CONTRIBUTORS
// Swap these constants before publishing or after the 14-day beta wraps up.
// ============================================================================
const QA_REPORT_URL = "#qa-report-link"; // Bug report form or GitHub Issues template URL
const QA_CONTACT_EMAIL = "mailto:hello@xforbes.com"; // Contact email for QA questions / certificates

type BetaContributor = {
  name: string;
  device?: string;
  profileUrl?: string; // Optional GitHub or LinkedIn URL
  profileLabel?: string; // e.g., "GitHub" or "LinkedIn"
};

// Add verified student/volunteer testers here after the 14-day closed beta.
// The "Beta QA Contributors" section renders automatically once this array has entries.
const BETA_QA_CONTRIBUTORS: BetaContributor[] = [
  // {
  //   name: "Alex Rivera",
  //   device: "Pixel 7 · Android 14",
  //   profileUrl: "https://github.com/alexrivera",
  //   profileLabel: "GitHub",
  // },
];

type Locale = "en" | "es" | "fr" | "zh";

type QaPhaseItem = {
  days: string;
  title: string;
  desc: string;
};

type QaReportField = {
  label: string;
  example: string;
};

const COPY: Record<
  Locale,
  {
    statusTag: string;
    stageBadge: string;
    title: string;
    subtitle: string;
    desc: string;
    metrics: { label: string; value: string }[];
    videoHeader: string;
    videoBadge: string;
    overviewTitle: string;
    overviewBody1: string;
    overviewBody2: string;
    featuresTitle: string;
    bullets: string[];
    galleryTitle: string;
    gallerySubtitle: string;
    testingTitle: string;
    testingBody: string;
    optInLabel: string;
    playStoreLabel: string;
    privacyLink: string;
    qaTrack: {
      eyebrow: string;
      heading: string;
      intro: string;
      disclaimer: string;
      phases: QaPhaseItem[];
      reportTitle: string;
      reportSubtitle: string;
      reportFields: QaReportField[];
      reportCta: string;
      contactLabel: string;
      qualifyTitle: string;
      qualifyBody: string;
      receiveTitle: string;
      receiveItems: string[];
      contributorsTitle: string;
      contributorsSubtitle: string;
    };
    screens: { src: string; label: string; alt: string }[];
  }
> = {
  en: {
    statusTag: "Closed Beta · Test Release",
    stageBadge: "Google Play Closed Beta",
    title: "KOMA",
    subtitle: "Every line sings. A tactile falling-block arcade game.",
    desc: "Stack glossy squircle blocks, chain multi-line clears, and climb through endless 5-level phase shifts powered by real-time procedural Web Audio synthesis.",
    metrics: [
      { label: "Stage", value: "Closed Beta" },
      { label: "Release Track", value: "Test Release" },
      { label: "Platform", value: "Android (Capacitor)" },
      { label: "Audio Engine", value: "Web Audio API" },
    ],
    videoHeader: "kyma_promo.mp4",
    videoBadge: "Gameplay Preview",
    overviewTitle: "Crafted for the flow state",
    overviewBody1:
      "KOMA pairs classic endless line-clearing arcade mechanics with a live procedural synthesizer. Every move, rotation, hard drop, and line clear generates real-time FM and filtered-noise audio with zero external sound files.",
    overviewBody2:
      "Every 5 levels unlocks a new visual palette and deterministic Phase Modifier, shifting gravity curves, lock delays, and scoring bonuses as you climb from Drift to Zenith.",
    featuresTitle: "Core Mechanics & Tech",
    bullets: [
      "6 Endless Phase Tiers: Drift, Pulse, Resonance, Prism, Solaris, and Zenith.",
      "100% procedural Web Audio API sound engine with FM synthesis and zero sample assets.",
      "2×2 block shatter VFX, additive light streaks, and canvas score popups.",
      "Native Android wrapper via Capacitor 7 with tactile haptic feedback and score sharing.",
    ],
    galleryTitle: "Phase Progression Showcase",
    gallerySubtitle:
      "Each 5-level milestone transforms the board palette, side glows, and active scoring rules.",
    testingTitle: "Early Test Release — Join the Closed Beta",
    testingBody:
      "This is an early test release before our main xforbes.game title. Play around, test frame pacing and audio latency across Android devices, and share your honest feedback to help us improve.",
    optInLabel: "1. Opt in on Web →",
    playStoreLabel: "2. Get on Google Play ↗",
    privacyLink: "Privacy Policy",
    qaTrack: {
      eyebrow: "Optional Track · 14 Days",
      heading: "Students & Aspiring Devs — Volunteer QA Track",
      intro:
        "Open to everyone to play and test. If you're a student or aspiring developer, you can use this 14-day closed beta to practice real-world QA documentation on a live Google Play test release.",
      disclaimer:
        "Note: This is an unpaid volunteer beta contribution, not employment or a formal internship.",
      phases: [
        {
          days: "Days 1–2",
          title: "Setup & Smoke Test",
          desc: "Install from Google Play, note your device model and Android version, and verify launch, audio, touch controls, and haptics.",
        },
        {
          days: "Days 3–7",
          title: "Edge-Case Testing",
          desc: "Test phase transitions (Drift → Pulse → Resonance), rapid taps/rotations, app backgrounding, interruptions (calls/notifications), and Bluetooth audio latency.",
        },
        {
          days: "Days 8–11",
          title: "Regression Check",
          desc: "Re-test after any mid-beta update and verify whether reported issues are resolved.",
        },
        {
          days: "Days 12–14",
          title: "Final Sign-Off",
          desc: "Submit a short summary covering frame pacing, audio sync, and 1–2 UX suggestions.",
        },
      ],
      reportTitle: "How to Document Reports",
      reportSubtitle:
        "Include these 5 fields in each bug or device-pass report so issues are easy to reproduce:",
      reportFields: [
        {
          label: "Device & OS",
          example: "e.g., Redmi Note 13, Android 14, Bluetooth earbuds",
        },
        {
          label: "Phase / Screen",
          example: "e.g., Lv 5–9 · Pulse",
        },
        {
          label: "Steps to reproduce",
          example: "2–3 short bullets describing what you did",
        },
        {
          label: "Expected vs. Actual",
          example: "What should happen vs. what happened instead",
        },
        {
          label: "Severity + media",
          example: "Cosmetic / Minor / Major / Crash + optional screenshot or recording",
        },
      ],
      reportCta: "Submit a QA Report →",
      contactLabel: "Questions? Email QA",
      qualifyTitle: "To qualify",
      qualifyBody:
        'Stay opted in for all 14 days, play across 3–4 sessions, and submit at least 2 structured reports (device "pass" reports count if no major bugs are found).',
      receiveTitle: "What you receive",
      receiveItems: [
        "A signed PDF Certificate of Contribution (Volunteer QA Tester — KOMA Closed Beta) with the 14-day dates and testing summary.",
        "Public credit on the KOMA Beta QA Contributors list (with an optional GitHub or LinkedIn link).",
        "A short LinkedIn-ready bullet summary for your Volunteering or Projects section.",
      ],
      contributorsTitle: "Beta QA Contributors",
      contributorsSubtitle:
        "Verified volunteer testers who completed the 14-day KOMA Closed Beta QA track.",
    },
    screens: [
      {
        src: "/img/koma/01_drift.png",
        label: "Lv 1–4 · Drift",
        alt: "KOMA Level 1 Drift phase gameplay",
      },
      {
        src: "/img/koma/02_pulse.png",
        label: "Lv 5–9 · Pulse",
        alt: "KOMA Level 5 Pulse phase gameplay",
      },
      {
        src: "/img/koma/04_resonance.png",
        label: "Lv 10–14 · Resonance",
        alt: "KOMA Level 10 Resonance phase gameplay",
      },
      {
        src: "/img/koma/05_prism.png",
        label: "Lv 15–19 · Prism",
        alt: "KOMA Level 15 Prism phase gameplay",
      },
      {
        src: "/img/koma/06_solaris.png",
        label: "Lv 20–24 · Solaris",
        alt: "KOMA Level 20 Solaris phase gameplay",
      },
      {
        src: "/img/koma/07_zenith.png",
        label: "Lv 25+ · Zenith",
        alt: "KOMA Level 25 Zenith phase gameplay",
      },
    ],
  },
  es: {
    statusTag: "Etapa de Despliegue de Prueba · Closed Testing",
    stageBadge: "Prueba Cerrada en Google Play",
    title: "KOMA",
    subtitle: "Cada línea canta. Un arcade táctil de bloques.",
    desc: "Apila bloques brillantes, encadena limpiezas múltiples y asciende por fases cada 5 niveles con síntesis procedural Web Audio en tiempo real.",
    metrics: [
      { label: "Estado", value: "Despliegue de Prueba" },
      { label: "Canal", value: "Closed Testing" },
      { label: "Plataforma", value: "Android (Capacitor)" },
      { label: "Audio", value: "Web Audio API" },
    ],
    videoHeader: "kyma_promo.mp4",
    videoBadge: "Vista Previa",
    overviewTitle: "Diseñado para el estado de flujo",
    overviewBody1:
      "KOMA combina mecánicas arcade clásicas con un sintetizador procedural en vivo. Cada movimiento, rotación y caída genera audio en tiempo real sin archivos de sonido externos.",
    overviewBody2:
      "Cada 5 niveles desbloquea una nueva paleta visual y un modificador de fase determinista desde Drift hasta Zenith.",
    featuresTitle: "Mecánicas y Tecnología",
    bullets: [
      "6 Fases infinitas: Drift, Pulse, Resonance, Prism, Solaris y Zenith.",
      "Motor de sonido 100% procedural con Web Audio API y síntesis FM.",
      "Efectos de partículas 2×2, estelas de luz y puntuación flotante en canvas.",
      "Empaquetado nativo en Android con Capacitor 7 y vibración háptica.",
    ],
    galleryTitle: "Galería de Fases",
    gallerySubtitle:
      "Cada hito de 5 niveles transforma la paleta del tablero y las reglas de puntuación.",
    testingTitle: "Lanzamiento de Prueba Temprano — Beta Cerrada",
    testingBody:
      "Esta es una versión de prueba temprana antes de nuestro título principal xforbes.game. Prueba las funciones en Android y comparte tus comentarios para ayudarnos a mejorar.",
    optInLabel: "1. Registrarse en la Web →",
    playStoreLabel: "2. Obtener en Google Play ↗",
    privacyLink: "Política de Privacidad",
    qaTrack: {
      eyebrow: "Ruta Opcional · 14 Días",
      heading: "Estudiantes y Devs — Ruta Voluntaria de QA",
      intro:
        "Abierto a todos para jugar y probar. Si eres estudiante o aspirante a desarrollador, puedes usar esta beta cerrada de 14 días para practicar documentación real de QA en un lanzamiento de prueba en Google Play.",
      disclaimer:
        "Nota: Esta es una contribución voluntaria en fase beta, no un empleo ni una pasantía formal.",
      phases: [
        {
          days: "Días 1–2",
          title: "Configuración y Smoke Test",
          desc: "Instala desde Google Play, anota modelo y versión de Android, y verifica inicio, audio, controles táctiles y háptica.",
        },
        {
          days: "Días 3–7",
          title: "Pruebas de Casos Límite",
          desc: "Prueba transiciones de fase (Drift → Pulse → Resonance), toques rápidos, segundo plano, interrupciones (llamadas/notificaciones) y latencia Bluetooth.",
        },
        {
          days: "Días 8–11",
          title: "Control de Regresión",
          desc: "Vuelve a probar tras cualquier actualización intermedia y verifica si los fallos reportados se resolvieron.",
        },
        {
          days: "Días 12–14",
          title: "Cierre Final",
          desc: "Envía un resumen breve sobre fluidez de cuadros, sincronización de audio y 1–2 sugerencias de UX.",
        },
      ],
      reportTitle: "Cómo Documentar Reportes",
      reportSubtitle:
        "Incluye estos 5 campos en cada reporte de error o verificación de dispositivo:",
      reportFields: [
        {
          label: "Dispositivo y SO",
          example: "ej., Redmi Note 13, Android 14, auriculares Bluetooth",
        },
        {
          label: "Fase / Pantalla",
          example: "ej., Nv 5–9 · Pulse",
        },
        {
          label: "Pasos para reproducir",
          example: "2–3 viñetas breves con lo que hiciste",
        },
        {
          label: "Esperado vs. Real",
          example: "Qué debería pasar vs. qué ocurrió realmente",
        },
        {
          label: "Severidad + captura",
          example: "Cosmetic / Minor / Major / Crash + captura o grabación opcional",
        },
      ],
      reportCta: "Enviar un Reporte de QA →",
      contactLabel: "¿Dudas? Escribir a QA",
      qualifyTitle: "Para calificar",
      qualifyBody:
        'Mantente inscrito los 14 días, juega en 3–4 sesiones y envía al menos 2 reportes estructurados (cuentan reportes de dispositivo "sin fallos" si no encuentras errores graves).',
      receiveTitle: "Qué recibes",
      receiveItems: [
        "Certificado PDF firmado de Contribución (Volunteer QA Tester — KOMA Closed Beta) con las fechas de los 14 días y resumen de pruebas.",
        "Crédito público en la lista KOMA Beta QA Contributors (con enlace opcional a GitHub o LinkedIn).",
        "Un resumen breve listo para LinkedIn en tu sección de Voluntariado o Proyectos.",
      ],
      contributorsTitle: "Colaboradores de QA Beta",
      contributorsSubtitle:
        "Evaluadores voluntarios verificados que completaron la ruta de 14 días de KOMA.",
    },
    screens: [
      { src: "/img/koma/01_drift.png", label: "Nv 1–4 · Drift", alt: "KOMA Drift" },
      { src: "/img/koma/02_pulse.png", label: "Nv 5–9 · Pulse", alt: "KOMA Pulse" },
      { src: "/img/koma/04_resonance.png", label: "Nv 10–14 · Resonance", alt: "KOMA Resonance" },
      { src: "/img/koma/05_prism.png", label: "Nv 15–19 · Prism", alt: "KOMA Prism" },
      { src: "/img/koma/06_solaris.png", label: "Nv 20–24 · Solaris", alt: "KOMA Solaris" },
      { src: "/img/koma/07_zenith.png", label: "Nv 25+ · Zenith", alt: "KOMA Zenith" },
    ],
  },
  fr: {
    statusTag: "Phase de Déploiement Test · Closed Testing",
    stageBadge: "Test Fermé Google Play",
    title: "KOMA",
    subtitle: "Chaque ligne chante. Jeu d'arcade tactile.",
    desc: "Empilez des blocs brillants, enchaînez les lignes et progressez à travers des phases évolutives propulsées par la synthèse Web Audio en temps réel.",
    metrics: [
      { label: "Phase", value: "Déploiement Test" },
      { label: "Canal", value: "Closed Testing" },
      { label: "Plateforme", value: "Android (Capacitor)" },
      { label: "Audio", value: "Web Audio API" },
    ],
    videoHeader: "kyma_promo.mp4",
    videoBadge: "Aperçu Vidéo",
    overviewTitle: "Conçu pour l'état de flow",
    overviewBody1:
      "KOMA associe le gameplay arcade classique à un synthétiseur procédural en direct. Chaque action génère un son FM en temps réel sans aucun fichier audio externe.",
    overviewBody2:
      "Tous les 5 niveaux, une nouvelle palette visuelle et un modificateur de phase déterministe se débloquent, de Drift à Zenith.",
    featuresTitle: "Mécaniques & Architecture",
    bullets: [
      "6 Paliers sans fin : Drift, Pulse, Resonance, Prism, Solaris et Zenith.",
      "Moteur sonore 100 % procédural via Web Audio API et synthèse FM.",
      "Effets visuels d'éclats 2×2 et scores flottants sur canvas.",
      "Application Android via Capacitor 7 avec retour haptique natif.",
    ],
    galleryTitle: "Aperçu des Phases",
    gallerySubtitle:
      "Chaque palier de 5 niveaux transforme les couleurs du plateau et les bonus.",
    testingTitle: "Version de Test Anticipée — Bêta Fermée",
    testingBody:
      "Il s'agit d'une version de test anticipée avant notre titre principal xforbes.game. Testez les fonctionnalités sur Android et partagez vos retours pour nous aider à l'améliorer.",
    optInLabel: "1. S'inscrire sur le Web →",
    playStoreLabel: "2. Télécharger sur Google Play ↗",
    privacyLink: "Politique de Confidentialité",
    qaTrack: {
      eyebrow: "Parcours Optionnel · 14 Jours",
      heading: "Étudiants & Devs — Parcours QA Bénévole",
      intro:
        "Ouvert à tous pour jouer et tester. Si vous êtes étudiant ou futur développeur, profitez de cette bêta fermée de 14 jours pour pratiquer la documentation QA sur une vraie version Google Play.",
      disclaimer:
        "Note : Il s'agit d'une contribution bénévole à une bêta, et non d'un emploi ni d'un stage officiel.",
      phases: [
        {
          days: "Jours 1–2",
          title: "Installation & Smoke Test",
          desc: "Installez depuis Google Play, notez votre appareil et version Android, puis vérifiez lancement, audio, tactile et haptique.",
        },
        {
          days: "Jours 3–7",
          title: "Tests de Cas Limites",
          desc: "Testez les transitions (Drift → Pulse → Resonance), appuis rapides, mise en arrière-plan, interruptions (appels/notifications) et latence Bluetooth.",
        },
        {
          days: "Jours 8–11",
          title: "Vérification de Régression",
          desc: "Retestez après toute mise à jour et vérifiez si les problèmes signalés sont corrigés.",
        },
        {
          days: "Jours 12–14",
          title: "Bilan Final",
          desc: "Envoyez un court résumé sur la fluidité, la synchro audio et 1–2 suggestions UX.",
        },
      ],
      reportTitle: "Comment Documenter un Rapport",
      reportSubtitle:
        "Incluez ces 5 champs dans chaque rapport de bug ou de test réussi :",
      reportFields: [
        {
          label: "Appareil & OS",
          example: "ex., Redmi Note 13, Android 14, écouteurs Bluetooth",
        },
        {
          label: "Phase / Écran",
          example: "ex., Niv 5–9 · Pulse",
        },
        {
          label: "Étapes pour reproduire",
          example: "2–3 points décrivant vos actions",
        },
        {
          label: "Attendu vs. Observé",
          example: "Comportement attendu vs. comportement réel",
        },
        {
          label: "Gravité + média",
          example: "Cosmetic / Minor / Major / Crash + capture ou vidéo optionnelle",
        },
      ],
      reportCta: "Soumettre un Rapport QA →",
      contactLabel: "Questions ? Contacter QA",
      qualifyTitle: "Pour être éligible",
      qualifyBody:
        "Restez inscrit pendant les 14 jours, jouez sur 3–4 sessions et envoyez au moins 2 rapports structurés (les rapports « RAS » comptent).",
      receiveTitle: "Ce que vous recevez",
      receiveItems: [
        "Un Certificat de Contribution PDF signé (Volunteer QA Tester — KOMA Closed Beta) avec les dates des 14 jours et un résumé.",
        "Une mention publique dans la liste KOMA Beta QA Contributors (avec lien GitHub ou LinkedIn optionnel).",
        "Un court résumé prêt pour LinkedIn dans votre section Bénévolat ou Projets.",
      ],
      contributorsTitle: "Contributeurs QA Bêta",
      contributorsSubtitle:
        "Testeurs bénévoles vérifiés ayant complété le parcours QA de 14 jours.",
    },
    screens: [
      { src: "/img/koma/01_drift.png", label: "Niv 1–4 · Drift", alt: "KOMA Drift" },
      { src: "/img/koma/02_pulse.png", label: "Niv 5–9 · Pulse", alt: "KOMA Pulse" },
      { src: "/img/koma/04_resonance.png", label: "Niv 10–14 · Resonance", alt: "KOMA Resonance" },
      { src: "/img/koma/05_prism.png", label: "Niv 15–19 · Prism", alt: "KOMA Prism" },
      { src: "/img/koma/06_solaris.png", label: "Niv 20–24 · Solaris", alt: "KOMA Solaris" },
      { src: "/img/koma/07_zenith.png", label: "Niv 25+ · Zenith", alt: "KOMA Zenith" },
    ],
  },
  zh: {
    statusTag: "测试部署阶段 · 封闭测试 (Closed Testing)",
    stageBadge: "Google Play 封闭测试",
    title: "KOMA",
    subtitle: "每一行都在歌唱，触感十足的方块街机游戏。",
    desc: "堆叠光泽方块、连续消行，并在实时程序化 Web Audio 合成音效的驱动下，穿越每 5 级一次的阶段视觉蜕变。",
    metrics: [
      { label: "当前阶段", value: "测试部署中" },
      { label: "测试渠道", value: "封闭测试 (Closed Testing)" },
      { label: "目标平台", value: "Android (Capacitor)" },
      { label: "音频引擎", value: "Web Audio API" },
    ],
    videoHeader: "kyma_promo.mp4",
    videoBadge: "实机预览",
    overviewTitle: "为心流状态而打造",
    overviewBody1:
      "KOMA 将经典无尽消行玩法与实时程序化合成器相结合。每次移动、旋转、硬降与消行都由 FM 合成与滤波噪声实时生成，零外部音频文件。",
    overviewBody2:
      "每提升 5 级都会解锁全新的视觉主题与阶段机制修正，从 Drift 一路攀升至 Zenith。",
    featuresTitle: "核心玩法与技术",
    bullets: [
      "6 大无尽阶段主题：Drift、Pulse、Resonance、Prism、Solaris 与 Zenith。",
      "100% 程序化 Web Audio API 音效引擎，零外部音频资源。",
      "2×2 方块破碎粒子特效、光束拖尾与画布实时得分弹出。",
      "基于 Capacitor 7 打包 Android 原生应用，支持触觉震动反馈。",
    ],
    galleryTitle: "阶段视觉展示",
    gallerySubtitle: "每 5 级里程碑都会重塑棋盘配色、侧边光效与得分规则。",
    testingTitle: "早期测试版 — 加入封闭测试 (Closed Beta)",
    testingBody:
      "这是我们主游戏 xforbes.game 发布前的早期测试版本。欢迎在 Android 设备上体验各项功能并反馈建议，帮助我们不断完善。",
    optInLabel: "1. 网页端加入测试 →",
    playStoreLabel: "2. 前往 Google Play 下载 ↗",
    privacyLink: "隐私政策",
    qaTrack: {
      eyebrow: "可选路线 · 14 天",
      heading: "学生与准开发者 — 志愿 QA 测试路线",
      intro:
        "面向所有人开放体验与测试。如果你是在校学生或准开发者，可以借助这次为期 14 天的封闭测试，在真实的 Google Play 测试版上练习规范的 QA 文档编写。",
      disclaimer:
        "说明：本项目属于无偿志愿测试贡献，并非雇佣关系或正式实习。",
      phases: [
        {
          days: "第 1–2 天",
          title: "安装与冒烟测试",
          desc: "从 Google Play 安装，记录设备型号与 Android 版本，并验证启动、音频、触控与震动反馈。",
        },
        {
          days: "第 3–7 天",
          title: "边界场景测试",
          desc: "测试阶段切换（Drift → Pulse → Resonance）、快速点击/旋转、切后台、来电/通知打断以及蓝牙音频延迟。",
        },
        {
          days: "第 8–11 天",
          title: "回归验证",
          desc: "在中期版本更新后重新测试，确认已反馈的问题是否修复。",
        },
        {
          days: "第 12–14 天",
          title: "最终确认",
          desc: "提交简短总结，涵盖帧率流畅度、音画同步以及 1–2 条体验改进建议。",
        },
      ],
      reportTitle: "如何编写测试报告",
      reportSubtitle: "每份缺陷或设备通过报告请包含以下 5 项信息：",
      reportFields: [
        {
          label: "设备与系统",
          example: "例：Redmi Note 13，Android 14，蓝牙耳机",
        },
        {
          label: "阶段 / 界面",
          example: "例：Lv 5–9 · Pulse",
        },
        {
          label: "复现步骤",
          example: "2–3 条简明操作步骤",
        },
        {
          label: "预期 vs 实际",
          example: "正常应如何表现 vs 实际发生了什么",
        },
        {
          label: "严重程度与附件",
          example: "Cosmetic / Minor / Major / Crash + 可选截图或录屏",
        },
      ],
      reportCta: "提交 QA 报告 →",
      contactLabel: "有疑问？联系 QA",
      qualifyTitle: "达标条件",
      qualifyBody:
        "全程保持加入测试满 14 天，至少游玩 3–4 次，并提交至少 2 份结构化报告（若未发现严重问题，提交设备“通过”报告同样计入）。",
      receiveTitle: "你将获得",
      receiveItems: [
        "签署的 PDF 贡献证书（Volunteer QA Tester — KOMA Closed Beta），附带 14 天周期与测试摘要。",
        "在 KOMA Beta QA Contributors 名单中公开署名（可选附带 GitHub 或 LinkedIn 链接）。",
        "一段可直接用于 LinkedIn 志愿经历或项目经历的简明亮点描述。",
      ],
      contributorsTitle: "Beta QA 贡献者",
      contributorsSubtitle: "已完成 14 天 KOMA 封闭测试 QA 路线的认证志愿测试者。",
    },
    screens: [
      { src: "/img/koma/01_drift.png", label: "Lv 1–4 · Drift", alt: "KOMA Drift" },
      { src: "/img/koma/02_pulse.png", label: "Lv 5–9 · Pulse", alt: "KOMA Pulse" },
      { src: "/img/koma/04_resonance.png", label: "Lv 10–14 · Resonance", alt: "KOMA Resonance" },
      { src: "/img/koma/05_prism.png", label: "Lv 15–19 · Prism", alt: "KOMA Prism" },
      { src: "/img/koma/06_solaris.png", label: "Lv 20–24 · Solaris", alt: "KOMA Solaris" },
      { src: "/img/koma/07_zenith.png", label: "Lv 25+ · Zenith", alt: "KOMA Zenith" },
    ],
  },
};

export default function KomaProfilePage() {
  const { locale } = useI18n();
  const c = COPY[(locale as Locale) in COPY ? (locale as Locale) : "en"];

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play();
      setIsPlaying(true);
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !videoRef.current.muted;
    setIsMuted(videoRef.current.muted);
  };

  return (
    <div className="bg-white text-black min-h-screen font-sans selection:bg-black selection:text-white">
      <Header />

      <main className="pt-24 md:pt-32 pb-20">
        {/* HERO */}
        <section className="max-w-5xl mx-auto px-6 flex flex-col items-center text-center gap-6 pb-16 border-b-2 border-black">
          <div className="inline-flex items-center gap-2 border-2 border-black px-4 py-1.5 text-xs font-mono font-bold uppercase tracking-widest bg-amber-300 text-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
            <FlaskConical className="w-3.5 h-3.5" />
            <span>{c.statusTag}</span>
          </div>

          <Image
            src="/img/koma/icon.png"
            alt="KOMA App Icon"
            width={88}
            height={88}
          />

          <h1 className="text-5xl md:text-7xl font-serif font-black tracking-tight m-0">
            {c.title}
          </h1>

          <p className="text-xl md:text-2xl font-medium text-neutral-900 m-0">
            {c.subtitle}
          </p>

          <p className="text-base md:text-lg max-w-2xl mx-auto leading-relaxed text-neutral-700 m-0">
            {c.desc}
          </p>

          {/* Closed Beta Action Links */}
          <div className="flex flex-wrap items-center justify-center gap-3 mt-1">
            <a
              href="https://play.google.com/apps/testing/com.xforbs.koma"
              target="_blank"
              rel="noopener noreferrer"
              className="border-2 border-black bg-black text-white px-5 py-2.5 text-xs font-mono font-bold uppercase tracking-wider shadow-[4px_4px_0px_0px_rgba(0,0,0,0.25)] hover:bg-neutral-800 transition-colors"
            >
              {c.optInLabel}
            </a>
            <a
              href="https://play.google.com/store/apps/details?id=com.xforbs.koma"
              target="_blank"
              rel="noopener noreferrer"
              className="border-2 border-black bg-white text-black px-5 py-2.5 text-xs font-mono font-bold uppercase tracking-wider shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:bg-black hover:text-white transition-colors"
            >
              {c.playStoreLabel}
            </a>
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full max-w-3xl mt-2 text-left">
            {c.metrics.map((m) => (
              <div key={m.label} className="border-2 border-black p-3 bg-neutral-50">
                <div className="text-[11px] font-mono uppercase text-neutral-500 font-bold">
                  {m.label}
                </div>
                <div className="font-bold text-sm text-black">{m.value}</div>
              </div>
            ))}
          </div>
        </section>

        {/* VIDEO PREVIEW */}
        <section className="max-w-5xl mx-auto px-6 py-14 border-b-2 border-black">
          <div className="border-2 border-black bg-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] overflow-hidden">
            <div className="flex items-center justify-between px-4 py-2.5 bg-neutral-950 border-b-2 border-black text-white font-mono text-xs">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400 inline-block" />
                <span>{c.videoHeader}</span>
              </div>
              <span className="uppercase tracking-widest text-neutral-400">
                {c.videoBadge}
              </span>
            </div>

            <div className="relative w-full bg-[#070b14] group flex justify-center">
              <video
                ref={videoRef}
                src="/kyma-promo.mp4"
                autoPlay
                loop
                muted={isMuted}
                playsInline
                className="w-full max-h-[620px] object-contain"
              />

              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-4 flex items-center justify-between opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                <div className="flex items-center gap-3">
                  <button
                    onClick={togglePlay}
                    className="w-9 h-9 rounded-full bg-white/20 backdrop-blur flex items-center justify-center hover:bg-white/40 transition-colors cursor-pointer"
                    aria-label={isPlaying ? "Pause video" : "Play video"}
                  >
                    {isPlaying ? (
                      <Pause className="w-4 h-4 text-white" />
                    ) : (
                      <Play className="w-4 h-4 text-white fill-white ml-0.5" />
                    )}
                  </button>
                  <button
                    onClick={toggleMute}
                    className="w-9 h-9 rounded-full bg-white/20 backdrop-blur flex items-center justify-center hover:bg-white/40 transition-colors cursor-pointer"
                    aria-label={isMuted ? "Unmute video" : "Mute video"}
                  >
                    {isMuted ? (
                      <VolumeX className="w-4 h-4 text-white" />
                    ) : (
                      <Volume2 className="w-4 h-4 text-white" />
                    )}
                  </button>
                </div>
                <span className="font-mono text-xs text-white/80 uppercase tracking-wider">
                  {c.stageBadge}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* OVERVIEW & MECHANICS */}
        <section className="max-w-6xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 gap-14 border-b-2 border-black">
          <div className="flex flex-col gap-5">
            <h2 className="text-2xl font-serif font-bold uppercase border-b-2 border-black pb-3 flex items-center gap-2">
              <Waves className="w-5 h-5" />
              <span>{c.overviewTitle}</span>
            </h2>
            <p className="text-base md:text-lg leading-relaxed text-neutral-800 m-0">
              {c.overviewBody1}
            </p>
            <p className="text-base md:text-lg leading-relaxed text-neutral-800 m-0">
              {c.overviewBody2}
            </p>
          </div>

          <div className="flex flex-col gap-5">
            <h2 className="text-2xl font-serif font-bold uppercase border-b-2 border-black pb-3 flex items-center gap-2">
              <Sparkles className="w-5 h-5" />
              <span>{c.featuresTitle}</span>
            </h2>
            <ul className="text-base md:text-lg leading-relaxed list-disc list-outside pl-5 space-y-3 text-neutral-800 m-0">
              {c.bullets.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* SHOWCASE GALLERY */}
        <section className="max-w-6xl mx-auto px-6 py-16 border-b-2 border-black">
          <div className="mb-10">
            <h2 className="text-3xl md:text-4xl font-serif font-black uppercase tracking-tight m-0">
              {c.galleryTitle}
            </h2>
            <p className="text-neutral-600 mt-2 text-base m-0">
              {c.gallerySubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {c.screens.map((screen) => (
              <div
                key={screen.src}
                className="border-2 border-black bg-[#070b14] shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] overflow-hidden flex flex-col"
              >
                <div className="px-3 py-2 bg-white border-b-2 border-black font-mono text-xs font-bold uppercase tracking-wider flex items-center justify-between">
                  <span>{screen.label}</span>
                  <span className="text-neutral-400">PNG</span>
                </div>
                <div className="w-full overflow-hidden">
                  <ZoomableImage src={screen.src} alt={screen.alt} />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CLOSED TESTING NOTICE */}
        <section className="max-w-4xl mx-auto px-6 pt-16 pb-16">
          <div className="border-2 border-black bg-amber-50 p-6 md:p-8 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] flex flex-col sm:flex-row items-start gap-4">
            <div className="w-11 h-11 border-2 border-black bg-amber-300 flex items-center justify-center shrink-0">
              <Smartphone className="w-5 h-5 text-black" />
            </div>
            <div className="flex flex-col gap-2">
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-amber-900">
                {c.statusTag}
              </span>
              <h3 className="text-xl font-serif font-bold text-black m-0">
                {c.testingTitle}
              </h3>
              <p className="text-sm md:text-base text-neutral-800 leading-relaxed m-0">
                {c.testingBody}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="https://play.google.com/apps/testing/com.xforbs.koma"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block border-2 border-black bg-black text-white px-4 py-2 text-xs font-mono font-bold uppercase tracking-wider hover:bg-neutral-800 transition-colors"
                >
                  {c.optInLabel}
                </a>
                <a
                  href="https://play.google.com/store/apps/details?id=com.xforbs.koma"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block border-2 border-black bg-white text-black px-4 py-2 text-xs font-mono font-bold uppercase tracking-wider hover:bg-black hover:text-white transition-colors"
                >
                  {c.playStoreLabel}
                </a>
                <Link
                  href="/koma/privacy"
                  className="inline-block border-2 border-black bg-white text-black px-4 py-2 text-xs font-mono font-bold uppercase tracking-wider hover:bg-black hover:text-white transition-colors"
                >
                  {c.privacyLink}
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* VOLUNTEER QA TRACK (OPTIONAL) */}
        <section className="max-w-6xl mx-auto px-6 pt-14 border-t-2 border-black">
          {/* 1. Section Header & Intro */}
          <div className="max-w-3xl mb-10">
            <span className="inline-block border-2 border-black bg-neutral-100 px-3 py-1 font-mono text-xs font-bold uppercase tracking-widest text-neutral-800 mb-3">
              {c.qaTrack.eyebrow}
            </span>
            <h2 className="text-2xl md:text-3xl font-serif font-black tracking-tight text-black m-0">
              {c.qaTrack.heading}
            </h2>
            <p className="text-sm md:text-base text-neutral-700 leading-relaxed mt-3 mb-0">
              {c.qaTrack.intro}
            </p>
            <p className="text-xs md:text-sm font-mono text-neutral-600 mt-2 mb-0">
              {c.qaTrack.disclaimer}
            </p>
          </div>

          {/* 2. 14-Day Testing Flow (4-column grid on desktop, stacked on mobile) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
            {c.qaTrack.phases.map((phase) => (
              <div
                key={phase.days}
                className="border-2 border-black bg-neutral-50 p-4 flex flex-col gap-2"
              >
                <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-neutral-500">
                  {phase.days}
                </span>
                <h3 className="text-base font-serif font-bold text-black m-0">
                  {phase.title}
                </h3>
                <p className="text-xs md:text-sm text-neutral-700 leading-relaxed m-0">
                  {phase.desc}
                </p>
              </div>
            ))}
          </div>

          {/* 3. How to Document Reports & 4. Completion Criteria + Recognition */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* How to Document Reports */}
            <div className="border-2 border-black bg-white p-6 flex flex-col justify-between gap-5">
              <div>
                <h3 className="text-lg font-serif font-bold uppercase border-b-2 border-black pb-2.5 flex items-center gap-2 m-0">
                  <ClipboardList className="w-4 h-4 shrink-0" />
                  <span>{c.qaTrack.reportTitle}</span>
                </h3>
                <p className="text-xs md:text-sm text-neutral-600 mt-3 mb-4">
                  {c.qaTrack.reportSubtitle}
                </p>
                <ol className="list-decimal list-outside pl-5 space-y-2.5 text-xs md:text-sm text-neutral-800 m-0">
                  {c.qaTrack.reportFields.map((field) => (
                    <li key={field.label}>
                      <span className="font-bold text-black">{field.label}</span>{" "}
                      <span className="text-neutral-600">({field.example})</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-neutral-200">
                <a
                  href={QA_REPORT_URL}
                  className="inline-block border-2 border-black bg-white text-black px-4 py-2 text-xs font-mono font-bold uppercase tracking-wider hover:bg-black hover:text-white transition-colors"
                >
                  {c.qaTrack.reportCta}
                </a>
                <a
                  href={QA_CONTACT_EMAIL}
                  className="text-xs font-mono font-bold uppercase tracking-wider text-neutral-600 hover:text-black underline underline-offset-4"
                >
                  {c.qaTrack.contactLabel}
                </a>
              </div>
            </div>

            {/* Completion Criteria & Recognition */}
            <div className="border-2 border-black bg-neutral-50 p-6 flex flex-col gap-5">
              <div>
                <h3 className="text-lg font-serif font-bold uppercase border-b-2 border-black pb-2.5 flex items-center gap-2 m-0">
                  <Award className="w-4 h-4 shrink-0" />
                  <span>{c.qaTrack.qualifyTitle}</span>
                </h3>
                <p className="text-xs md:text-sm text-neutral-800 leading-relaxed mt-3 m-0">
                  {c.qaTrack.qualifyBody}
                </p>
              </div>

              <div>
                <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-black mb-2.5 mt-0">
                  {c.qaTrack.receiveTitle}
                </h4>
                <ul className="list-disc list-outside pl-5 space-y-2 text-xs md:text-sm text-neutral-800 leading-relaxed m-0">
                  {c.qaTrack.receiveItems.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 5. BETA QA CONTRIBUTORS (renders only when BETA_QA_CONTRIBUTORS has entries) */}
        {BETA_QA_CONTRIBUTORS.length > 0 && (
          <section className="max-w-6xl mx-auto px-6 pt-14 mt-14 border-t-2 border-black">
            <div className="mb-6">
              <h2 className="text-2xl font-serif font-black uppercase tracking-tight text-black m-0">
                {c.qaTrack.contributorsTitle}
              </h2>
              <p className="text-xs md:text-sm text-neutral-600 mt-1.5 m-0">
                {c.qaTrack.contributorsSubtitle}
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {BETA_QA_CONTRIBUTORS.map((contributor) => (
                <div
                  key={contributor.name}
                  className="border-2 border-black bg-white p-4 flex items-center justify-between gap-3"
                >
                  <div>
                    <div className="font-bold text-sm text-black">
                      {contributor.name}
                    </div>
                    {contributor.device && (
                      <div className="font-mono text-[11px] text-neutral-500 mt-0.5">
                        {contributor.device}
                      </div>
                    )}
                  </div>
                  {contributor.profileUrl && (
                    <a
                      href={contributor.profileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="border-2 border-black px-2.5 py-1 text-[11px] font-mono font-bold uppercase tracking-wider hover:bg-black hover:text-white transition-colors shrink-0"
                    >
                      {contributor.profileLabel || "Profile"} ↗
                    </a>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}
