# Pin-Tube

[简体中文](#简体中文) · [Español](#español) · [Français](#français)

---

## 简体中文

**预约通话 →**
[GitHub](https://github.com/xforbes)

**精选于 Chrome 应用商店**

![Pin-Tube 标志](logo.png)

### Pin-Tube.
### 再也不丢失任何一个视频。

一款体验原生、智能易用的 Chrome 扩展，将简洁的图钉图标直接嵌入 YouTube 视频播放器中。让你的视频随手可得，无需堆满书签栏；还能永久隐藏 Shorts（短视频）板块和标签推荐芯片，帮你戒掉无休止刷视频。

[前往 Chrome 应用商店获取](https://chromewebstore.google.com/)

![Pin-Tube 扩展界面](interface.png)

### 痛点

**视频丢失：** 你看了一个视频，合上笔记本电脑，之后却怎么也找不到它了。用浏览器自带书签又笨又麻烦，要点好多下，还把书签栏塞得满满当当。

**无休止刷视频：** YouTube 首页塞满了让人分心的 "Shorts" 板块，让你一刷就停不下来，还有你从来用不到的标签推荐芯片。

### 解决方案

- 在 YouTube 视频播放器中直接加入一个简洁的图钉图标。
- 在 YouTube 首页最顶部注入一排小巧自然的“已固定视频”。
- 新增永久隐藏 Shorts 和标签的功能。
- 将代码打磨到"资深工程师"水准：快速、整洁、压缩混淆，防止被轻易复制。

### 无缝界面集成
### 无缝界面集成

我们编写了一个智能脚本，耐心等待 YouTube 视频播放器加载完成，然后在原生设置齿轮按钮旁边注入一个自定义的图钉 SVG 按钮。它看起来就和原生按钮一模一样。

### 动态网格对齐

为了让首页上的"已固定视频"一排看起来像原生组件，我们接入了 YouTube 的内部 CSS 变量，并使用了 ResizeObserver。当 YouTube 的网格调整尺寸时，我们的固定视频会完美适配、同步调整列数，并无缝跟随原生的深色/浅色模式。

### "智能续播"引擎

我们不想只给你一个返回视频的链接，而是要让你从上次中断的地方继续播放。我们为 pause 和 visibilitychange 事件添加了静默监听器。你一暂停或切换标签页，我们立刻保存你的确切播放时间戳，并将其追加到视频 URL 中。

### 干扰屏蔽

我们构建了一个带开关按钮的弹出菜单。开启后，我们的 CSS 会彻底清除诱发刷视频的元素：隐藏 Shorts 侧边栏链接、Shorts 网格板块以及标签推荐芯片。

![干扰屏蔽与弹出菜单](popup.png)

### 管理仪表盘

### 智能标签页管理

为防止重复打开"管理视频"标签页，我们为扩展申请了 tabs 权限。后台 service worker 会智能地检索已打开的标签页——如果仪表盘已经打开，它会直接把你的屏幕切换过去，而不再新开一个。

![新手引导与仪表盘](dashboard.png)

### 新手引导与代码混淆

我们打造了一个自动展示的新手引导页面，教会用户如何固定视频。我们使用 Vite 和 Terser 将代码压缩为单一的高强度混淆构建产物，在保护核心逻辑的同时，完全符合 Chrome 应用商店的政策要求。

### 隐私政策

---

![Logo](logo.png)

**xforbes**

打造小而美、实用高效的软件。

[作品集](https://xforbes.com) · [LinkedIn](https://linkedin.com) · [GitHub](https://github.com/xforbes)

© 2026 Ullas Kunder. 版权所有。

---

## Español

**Reserva una llamada →**
[GitHub](https://github.com/xforbes)

**Destacado en Chrome Web Store**

![Logo de Pin-Tube](logo.png)

### Pin-Tube.
### Nunca más pierdas un video.

Una extensión de Chrome inteligente y con sensación nativa que coloca un simple icono de chincheta directamente dentro del reproductor de videos de YouTube. Mantén tus videos a mano sin llenar tus marcadores y oculta permanentemente las secciones de Shorts y las etiquetas de recomendación para dejar de hacer doom-scrolling.

[Consíguelo en Chrome Web Store](https://chromewebstore.google.com/)

![Interfaz de la extensión Pin-Tube](interface.png)

### El problema

**Videos perdidos:** Veías un video, cerrabas el portátil y luego te costaba encontrarlo de nuevo. Usar los marcadores del navegador era engorroso, requería demasiados clics y llenaba tu barra de marcadores.

**Doom-scrolling:** La página de inicio de YouTube está llena de secciones de "Shorts" que te distraen y te atrapan en un desplazamiento infinito, además de etiquetas de recomendación que nunca usas.

### El plan

- Colocar un simple icono de chincheta directamente dentro del reproductor de videos de YouTube.
- Inyectar una fila pequeña y natural de esos videos fijados en la parte más alta de la página de inicio de YouTube.
- Agregar una función para ocultar permanentemente los Shorts y las etiquetas.
- Hacer el código a nivel de "Ingeniero Senior": rápido, limpio y minificado para evitar que se copie fácilmente.

### Integración de interfaz sin costuras

Escribimos un script inteligente que espera pacientemente a que cargue el reproductor de videos de YouTube e inyecta un botón SVG de chincheta personalizado justo al lado del engranaje de ajustes nativo. Parece que siempre hubiera estado ahí.

### Paridad de cuadrícula dinámica

Para que la fila de "Videos fijados" en la página de inicio parezca nativa, nos conectamos a las variables CSS internas de YouTube y usamos ResizeObserver. Nuestros videos fijados se adaptan y redimensionan sus columnas exactamente cuando se redimensiona la cuadrícula de YouTube, integrándose sin costuras con los modos oscuro/claro nativos.

### El motor de "reanudación inteligente"

No queríamos simplemente enlazar al video: queríamos que reanudaras exactamente donde lo dejaste. Agregamos oyentes silenciosos a los eventos pause y visibilitychange. En el instante en que pausas o cambias de pestaña, guardamos tu marca de tiempo exacta y la añadimos a la URL del video.

### Bloqueo de distracciones

Construimos un menú emergente con interruptores. Cuando están activos, nuestro CSS erradica por completo los detonantes del doom-scrolling: oculta los enlaces de Shorts en la barra lateral, las cuadrículas de Shorts y las etiquetas de recomendación.

![Bloqueo de distracciones y menú emergente](popup.png)

### Panel de gestión

### Gestión inteligente de pestañas

Para evitar abrir pestañas duplicadas de "Administrar videos", dimos a la extensión el permiso de pestañas. Un service worker en segundo plano busca inteligentemente entre las pestañas abiertas: si el panel ya está abierto, simplemente lleva tu pantalla hasta él en lugar de abrir otro.

![Incorporación y panel](dashboard.png)

### Incorporación y ofuscación

Creamos una pantalla de incorporación automática que enseña a los usuarios a fijar videos. Comprimimos el código con Vite y Terser en una sola compilación altamente minificada, protegiendo la lógica y cumpliendo con las políticas de Chrome Web Store.

### Política de privacidad

---

![Logo](logo.png)

**xforbes**

Creamos software pequeño y cuidado, práctico y eficiente.

[Portafolio](https://xforbes.com) · [LinkedIn](https://linkedin.com) · [GitHub](https://github.com/xforbes)

© 2026 Ullas Kunder. Todos los derechos reservados.

---

## Français

**Réserver un appel →**
[GitHub](https://github.com/xforbes)

**Mis en avant sur le Chrome Web Store**

![Logo Pin-Tube](logo.png)

### Pin-Tube.
### Ne perdez plus jamais une vidéo.

Une extension Chrome intelligente et naturelle qui place une simple icône d'épingle directement dans le lecteur vidéo de YouTube. Gardez vos vidéos à portée de main sans encombrer vos favoris, et masquez définitivement les sections Shorts et les puces de recommandation pour enfin arrêter le défilement compulsif.

[Disponible sur le Chrome Web Store](https://chromewebstore.google.com/)

![Interface de l'extension Pin-Tube](interface.png)

### Le problème

**Vidéos perdues :** Vous regardiez une vidéo, vous fermiez votre ordinateur portable, puis vous peiniez à la retrouver plus tard. Utiliser les favoris du navigateur était fastidieux, demandait trop de clics et encombrait votre barre de favoris.

**Défilement compulsif :** La page d'accueil de YouTube est remplie de sections « Shorts » qui vous distraient et vous piègent dans un défilement sans fin, ainsi que de puces de recommandation que vous n'utilisez jamais.

### Le plan

- Placer une simple icône d'épingle directement dans le lecteur vidéo de YouTube.
- Injecter une petite rangée naturelle de ces vidéos épinglées tout en haut de la page d'accueil de YouTube.
- Ajouter une fonction pour masquer définitivement les Shorts et les étiquettes.
- Faire un code de niveau « Ingénieur senior » : rapide, propre et minifié pour empêcher toute copie facile.

### Intégration d'interface transparente

Nous avons écrit un script intelligent qui attend patiemment le chargement du lecteur vidéo de YouTube, puis injecte un bouton SVG d'épingle personnalisé juste à côté de l'engrenage des paramètres natif. On croirait qu'il fait partie intégrante de l'interface.

### Parité de grille dynamique

Pour que la rangée « Vidéos épinglées » de la page d'accueil semble native, nous nous sommes branchés sur les variables CSS internes de YouTube et avons utilisé ResizeObserver. Nos vidéos épinglées adaptent et redimensionnent parfaitement leurs colonnes dès que la grille de YouTube se redimensionne, en s'intégrant naturellement aux modes sombre/clair natifs.

### Le moteur de « reprise intelligente »

Plutôt que de simplement renvoyer vers la vidéo, nous voulions que vous repreniez exactement là où vous vous étiez arrêté. Nous avons ajouté des écouteurs silencieux sur les événements pause et visibilitychange. Dès que vous mettez en pause ou changez d'onglet, nous enregistrons votre horodatage exact et l'ajoutons à l'URL de la vidéo.

### Blocage des distractions

Nous avons conçu un menu contextuel avec des interrupteurs. Une fois activés, notre CSS éradique totalement les déclencheurs du défilement compulsif : il masque les liens Shorts de la barre latérale, les grilles de Shorts et les puces de recommandation.

![Blocage des distractions et menu contextuel](popup.png)

### Tableau de bord de gestion

### Gestion intelligente des onglets

Pour éviter d'ouvrir plusieurs onglets « Gérer les vidéos », nous avons accordé à l'extension la permission tabs. Un service worker en arrière-plan recherche intelligemment les onglets ouverts : si le tableau de bord est déjà ouvert, il bascule simplement votre écran vers lui au lieu d'en ouvrir un nouveau.

![Intégration et tableau de bord](dashboard.png)

### Intégration et obfuscation

Nous avons créé un écran d'intégration automatique qui apprend aux utilisateurs à épingler des vidéos. Nous avons compressé le code avec Vite et Terser en une seule construction hautement minifiée, protégeant la logique tout en restant conforme aux politiques du Chrome Web Store.

### Politique de confidentialité

---

![Logo](logo.png)

**xforbes**

Nous créons des logiciels petits et soignés, pratiques et efficaces.

[Portfolio](https://xforbes.com) · [LinkedIn](https://linkedin.com) · [GitHub](https://github.com/xforbes)

© 2026 Ullas Kunder. Tous droits réservés.