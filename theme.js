/* ============================================
   Be Ready - Theme & Language Controller
   ============================================ */

// Constants & Configuration
const THEME_CONFIG = {
  LIGHT: "light",
  DARK: "dark",
  STORAGE_KEY: "theme",
  ICON_LIGHT: "🌙",
  ICON_DARK: "☀️",
};

const LAYOUT_CONFIG = {
  TOP: "top",
  RIGHT: "right",
  LEFT: "left",
  LAYOUTS: ["top", "right", "left"],
  STORAGE_KEY: "layout",
  ICONS: {
    top: "fa-solid fa-window-maximize",
    right: "fa-solid fa-arrow-right-from-bracket",
    left: "fa-solid fa-arrow-left-from-bracket",
  },
};

const ANIMATION_CONFIG = {
  PARTICLE: {
    SYMBOLS: ["✦", "✧", "⋆", "∗", "◦"],
    OPACITY_MIN: 0.08,
    OPACITY_MAX: 0.12,
    SIZE_MIN: 8,
    SIZE_MAX: 26,
    DURATION_MIN: 4,
    DURATION_MAX: 10,
    DELAY_MAX: 3,
  },
  ORB: {
    SHAPES: ["⬡", "◇", "△", "○", "□", "◈", "▽", "⬢"],
    SIZE_MIN: 12,
    SIZE_MAX: 47,
    DURATION_MIN: 12,
    DURATION_MAX: 32,
    DELAY_MAX: 8,
    MOBILE_BREAKPOINT: 768,
    COUNT_MOBILE: 4,
    COUNT_DESKTOP: 12,
  },
  TILT: {
    MAX_DISTANCE: 500,
    STRENGTH: 8,
    TRANSLATE_Z_MULTIPLIER: 15,
    GLOW_INTENSITY_MULTIPLIER: 0.3,
    PERSPECTIVE: 1000,
    SCALE_MULTIPLIER: 0.02,
    TRANSITION_DURATION: 600,
  },
  COLOR: {
    PRIMARY: "rgba(14, 165, 233",
    HIGHLIGHT: "rgba(6, 182, 212",
  },
};

// DOM Element Cache (for performance)
let cachedElements = {
  themeBtn: null,
  layoutToggleIcon: null,
  langBtns: [],
  tiltCards: [],
};

const IS_TOUCH_DEVICE =
  "ontouchstart" in window || navigator.maxTouchPoints > 0;

function safeGetFromStorage(key, defaultValue) {
  try {
    return localStorage.getItem(key) ?? defaultValue;
  } catch (e) {
    console.warn(`Storage access failed: ${e.message}`);
    return defaultValue;
  }
}

function safeSetToStorage(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch (e) {
    console.warn(`Storage write failed: ${e.message}`);
  }
}

function updateThemeButtonIcon(isLight) {
  const btn =
    cachedElements.themeBtn || document.querySelector(".theme-toggle");
  if (btn) {
    btn.textContent = isLight
      ? THEME_CONFIG.ICON_LIGHT
      : THEME_CONFIG.ICON_DARK;
    cachedElements.themeBtn = btn;
  }
}

/**
 * Toggle between dark and light themes.
 * Persists user preference to localStorage.
 */
function toggleTheme() {
  const body = document.body;
  body.classList.toggle("light-mode");

  const isLight = body.classList.contains("light-mode");
  updateThemeButtonIcon(isLight);
  safeSetToStorage(
    THEME_CONFIG.STORAGE_KEY,
    isLight ? THEME_CONFIG.LIGHT : THEME_CONFIG.DARK,
  );
}

/**
 * Load saved theme from localStorage on page load.
 */
function loadTheme() {
  const savedTheme = safeGetFromStorage(
    THEME_CONFIG.STORAGE_KEY,
    THEME_CONFIG.DARK,
  );

  if (savedTheme === THEME_CONFIG.LIGHT) {
    document.body.classList.add("light-mode");
  }

  updateThemeButtonIcon(savedTheme === THEME_CONFIG.LIGHT);
}

/**
 * Update active language button styling
 */
function updateActiveLangButton(lang) {
  cachedElements.langBtns = document.querySelectorAll(".lang-btn");
  cachedElements.langBtns.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });
}

/**
 * Initialize header controls: theme loading + active language button.
 * Call this in DOMContentLoaded.
 */
function initHeaderControls() {
  loadTheme();
  loadLayout();
  if (!IS_TOUCH_DEVICE) {
    create3DOrbs();
    init3DTiltCards();
  }

  const currentLang = getCurrentLanguage();
  updateActiveLangButton(currentLang);
}

/**
 * Factory function to create animated elements with depth effect
 */
function createAnimatedElement(config) {
  const {
    containerSelector = "body",
    className,
    symbols,
    count = 20,
    getSize,
    getDuration,
    getDelay,
    getOpacity,
    getBlur,
  } = config;

  const container = document.querySelector(containerSelector);
  if (!container) return;

  for (let i = 0; i < count; i++) {
    const element = document.createElement("div");
    element.className = className;

    const depth = Math.random();
    const symbol = symbols[Math.floor(Math.random() * symbols.length)];
    const size = getSize(depth);
    const duration = getDuration();
    const delay = getDelay();
    const opacity = getOpacity(depth);
    const blur = getBlur(depth);

    element.textContent = symbol;
    element.style.cssText = `
            position: fixed;
            color: ${ANIMATION_CONFIG.COLOR.PRIMARY}, ${opacity});
            font-size: ${size}px;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation: ${className === "particle" ? "float" : "orbFloat"} ${duration}s ease-in-out infinite;
            animation-delay: ${delay}s;
            pointer-events: none;
            z-index: 0;
            filter: blur(${blur}px);
            will-change: transform${className === "orb-3d" ? ", opacity" : ""};
            ${className === "orb-3d" ? "transform-style: preserve-3d;" : ""}
            ${className === "particle" ? `text-shadow: 0 0 ${10 + (1 - depth) * 15}px ${ANIMATION_CONFIG.COLOR.PRIMARY}, ${0.2 + (1 - depth) * 0.3});` : ""}
        `;
    container.appendChild(element);
  }
}

/**
 * Create floating particle effect with 3D depth.
 * @param {string} containerSelector - CSS selector for particle container.
 * @param {number} count - Number of particles.
 */
function createParticles(containerSelector = "body", count = 20) {
  createAnimatedElement({
    containerSelector,
    className: "particle",
    symbols: ANIMATION_CONFIG.PARTICLE.SYMBOLS,
    count,
    getSize: () =>
      Math.random() *
        (ANIMATION_CONFIG.PARTICLE.SIZE_MAX -
          ANIMATION_CONFIG.PARTICLE.SIZE_MIN) +
      ANIMATION_CONFIG.PARTICLE.SIZE_MIN,
    getDuration: () =>
      Math.random() *
        (ANIMATION_CONFIG.PARTICLE.DURATION_MAX -
          ANIMATION_CONFIG.PARTICLE.DURATION_MIN) +
      ANIMATION_CONFIG.PARTICLE.DURATION_MIN,
    getDelay: () => Math.random() * ANIMATION_CONFIG.PARTICLE.DELAY_MAX,
    getOpacity: (depth) =>
      ANIMATION_CONFIG.PARTICLE.OPACITY_MIN +
      (1 - depth) *
        (ANIMATION_CONFIG.PARTICLE.OPACITY_MAX -
          ANIMATION_CONFIG.PARTICLE.OPACITY_MIN),
    getBlur: (depth) => depth * 1.5,
  });
}

/**
 * Create 3D floating orbs as background decoration.
 * Enhanced with depth layers, varying shapes, and glow effects.
 */
function create3DOrbs() {
  if (IS_TOUCH_DEVICE) return;

  const count =
    window.innerWidth < ANIMATION_CONFIG.ORB.MOBILE_BREAKPOINT
      ? ANIMATION_CONFIG.ORB.COUNT_MOBILE
      : ANIMATION_CONFIG.ORB.COUNT_DESKTOP;

  createAnimatedElement({
    containerSelector: "body",
    className: "orb-3d",
    symbols: ANIMATION_CONFIG.ORB.SHAPES,
    count,
    getSize: () =>
      Math.random() *
        (ANIMATION_CONFIG.ORB.SIZE_MAX - ANIMATION_CONFIG.ORB.SIZE_MIN) +
      ANIMATION_CONFIG.ORB.SIZE_MIN,
    getDuration: () =>
      Math.random() *
        (ANIMATION_CONFIG.ORB.DURATION_MAX -
          ANIMATION_CONFIG.ORB.DURATION_MIN) +
      ANIMATION_CONFIG.ORB.DURATION_MIN,
    getDelay: () => Math.random() * ANIMATION_CONFIG.ORB.DELAY_MAX,
    getOpacity: (depth) => 0.03 + (1 - depth) * 0.08,
    getBlur: (depth) => depth * 2.5,
  });
}

/**
 * Reset card transforms with optional animation
 */
function resetCardTransforms(cards, animate = false) {
  cards.forEach((card) => {
    card.style.transform = "";
    card.style.boxShadow = "";

    if (animate) {
      card.style.transition = `transform 0.6s cubic-bezier(0.23, 1, 0.32, 1), box-shadow 0.6s ease`;
      setTimeout(() => {
        card.style.transition = "";
      }, ANIMATION_CONFIG.TILT.TRANSITION_DURATION);
    }
  });
}

/**
 * Initialize enhanced 3D tilt effect on cards using mouse movement.
 * Features: dynamic radial glow, depth-based tilt, smooth spring animation.
 * Throttled for performance. Disabled on touch devices.
 * ⚠️ Memory leak fixed: Properly cleanup event listeners
 */
let mouseMoveHandler = null;
let mouseLeaveHandler = null;
let mutationObserver = null;

function init3DTiltCards() {
  if (IS_TOUCH_DEVICE) return;

  // Cleanup existing listeners first
  if (mouseMoveHandler) {
    document.removeEventListener("mousemove", mouseMoveHandler);
  }
  if (mouseLeaveHandler) {
    document.removeEventListener("mouseleave", mouseLeaveHandler);
  }
  if (mutationObserver) {
    mutationObserver.disconnect();
  }

  const TILT_SELECTORS =
    ".card, .stat-card, .feature-card, .quick-action-card, .sys-control-card, .security-card, .device-card";
  let ticking = false;
  let cardCache = null;
  let lastCacheTime = 0;
  const CACHE_DURATION = 2000; // Cache for 2 seconds

  function getCards() {
    const now = Date.now();
    if (!cardCache || now - lastCacheTime > CACHE_DURATION) {
      cardCache = document.querySelectorAll(TILT_SELECTORS);
      lastCacheTime = now;
    }
    return cardCache;
  }

  mouseMoveHandler = function (e) {
    if (ticking) return;
    ticking = true;

    requestAnimationFrame(function () {
      const cards = getCards();

      cards.forEach((card) => {
        const rect = card.getBoundingClientRect();
        const cardCenterX = rect.left + rect.width / 2;
        const cardCenterY = rect.top + rect.height / 2;
        const distX = e.clientX - cardCenterX;
        const distY = e.clientY - cardCenterY;
        const maxDist = ANIMATION_CONFIG.TILT.MAX_DISTANCE;

        if (Math.abs(distX) < maxDist && Math.abs(distY) < maxDist) {
          const proximity =
            1 - Math.sqrt(distX * distX + distY * distY) / maxDist;
          const tiltStrength = ANIMATION_CONFIG.TILT.STRENGTH;
          const rotateY = (distX / maxDist) * tiltStrength;
          const rotateX = -(distY / maxDist) * tiltStrength;
          const translateZ =
            proximity * ANIMATION_CONFIG.TILT.TRANSLATE_Z_MULTIPLIER;
          const glowIntensity =
            proximity * ANIMATION_CONFIG.TILT.GLOW_INTENSITY_MULTIPLIER;
          const scale = 1 + proximity * ANIMATION_CONFIG.TILT.SCALE_MULTIPLIER;

          card.style.transform = `perspective(${ANIMATION_CONFIG.TILT.PERSPECTIVE}px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(${translateZ}px) scale(${scale})`;
          card.style.boxShadow = `0 ${10 + translateZ}px ${30 + translateZ}px ${ANIMATION_CONFIG.COLOR.PRIMARY}, ${glowIntensity}), 0 0 ${glowIntensity * 60}px ${ANIMATION_CONFIG.COLOR.PRIMARY}, ${glowIntensity * 0.3})`;

          const mouseXPercent = ((e.clientX - rect.left) / rect.width) * 100;
          const mouseYPercent = ((e.clientY - rect.top) / rect.height) * 100;
          card.style.setProperty("--mouse-x", mouseXPercent + "%");
          card.style.setProperty("--mouse-y", mouseYPercent + "%");
        } else {
          resetCardTransforms([card], false);
        }
      });
      ticking = false;
    });
  };

  mouseLeaveHandler = function () {
    const cards = getCards();
    resetCardTransforms(cards, true);
  };

  document.addEventListener("mousemove", mouseMoveHandler);
  document.addEventListener("mouseleave", mouseLeaveHandler);

  // Update cache when DOM changes
  mutationObserver = new MutationObserver(() => {
    cardCache = null;
  });
  mutationObserver.observe(document.body, { childList: true, subtree: true });
}

/**
 * Cleanup 3D tilt effects and event listeners
 * Call this before page unload or when re-initializing
 */
function cleanup3DTiltCards() {
  if (mouseMoveHandler) {
    document.removeEventListener("mousemove", mouseMoveHandler);
    mouseMoveHandler = null;
  }
  if (mouseLeaveHandler) {
    document.removeEventListener("mouseleave", mouseLeaveHandler);
    mouseLeaveHandler = null;
  }
  if (mutationObserver) {
    mutationObserver.disconnect();
    mutationObserver = null;
  }
}

// Cleanup on page unload to prevent memory leaks
window.addEventListener("beforeunload", () => {
  cleanup3DTiltCards();
});

// Listen for language changes from language.js
window.addEventListener("languageChanged", (e) => {
  const lang = e.detail.language;
  updateActiveLangButton(lang);
});

/**
 * Show footer modal for Privacy, Terms, or Contact.
 * @param {string} type - 'privacy' | 'terms' | 'contact'
 */
function showFooterModal(type) {
  const lang = getCurrentLanguage();
  const content = {
    privacy: {
      ar: `🔒 سياسة الخصوصية\n\n• نحن نحترم خصوصيتك ونلتزم بحماية بياناتك الشخصية.\n• لا نشارك معلوماتك مع أطراف ثالثة دون موافقتك.\n• يتم تشفير جميع البيانات باستخدام بروتوكولات أمان متقدمة.\n• يمكنك طلب حذف بياناتك في أي وقت.\n• نستخدم ملفات تعريف الارتباط لتحسين تجربتك.\n\n© ${new Date().getFullYear()} Be Ready - جميع الحقوق محفوظة.`,
      en: `🔒 Privacy Policy\n\n• We respect your privacy and are committed to protecting your personal data.\n• We do not share your information with third parties without your consent.\n• All data is encrypted using advanced security protocols.\n• You can request deletion of your data at any time.\n• We use cookies to improve your experience.\n\n© ${new Date().getFullYear()} Be Ready - All rights reserved.`,
    },
    terms: {
      ar: `📋 الشروط والأحكام\n\n• باستخدامك لهذا النظام، فإنك توافق على هذه الشروط.\n• يجب عدم محاولة الوصول غير المصرح به إلى النظام.\n• تتحمل المسؤولية الكاملة عن أمان حسابك.\n• نحتفظ بالحق في تعديل هذه الشروط في أي وقت.\n• يُحظر استخدام النظام لأغراض غير قانونية.\n• في حالة مخالفة الشروط، يحق لنا تعليق حسابك.\n\n© ${new Date().getFullYear()} Be Ready - جميع الحقوق محفوظة.`,
      en: `📋 Terms & Conditions\n\n• By using this system, you agree to these terms.\n• Unauthorized access attempts are strictly prohibited.\n• You are fully responsible for your account security.\n• We reserve the right to modify these terms at any time.\n• Using the system for illegal purposes is prohibited.\n• Violation of terms may result in account suspension.\n\n© ${new Date().getFullYear()} Be Ready - All rights reserved.`,
    },
    contact: {
      ar: `📞 اتصل بنا\n\n📧 البريد الإلكتروني: support@beready.com.eg\n📱 الهاتف: +20 2 1234 5678\n🏢 العنوان: القاهرة، جمهورية مصر العربية\n⏰ ساعات العمل: الأحد - الخميس، 8 صباحاً - 5 مساءً\n\n💬 للدعم الفني: tech@beready.com.eg\n🌐 الموقع: www.beready.com.eg\n\nنسعد بتواصلكم! 😊`,
      en: `📞 Contact Us\n\n📧 Email: support@beready.com.eg\n📱 Phone: +20 2 1234 5678\n🏢 Address: Cairo, Egypt\n⏰ Working Hours: Sun - Thu, 8 AM - 5 PM\n\n💬 Tech Support: tech@beready.com.eg\n🌐 Website: www.beready.com.eg\n\nWe'd love to hear from you! 😊`,
    },
  };
  alert(content[type][lang]);
}

/* ============================================
   Layout Management
   ============================================ */

function loadLayout() {
  const savedLayout = safeGetFromStorage(
    LAYOUT_CONFIG.STORAGE_KEY,
    LAYOUT_CONFIG.TOP,
  );
  applyLayout(savedLayout);
}

function toggleLayout() {
  const currentLayout = safeGetFromStorage(
    LAYOUT_CONFIG.STORAGE_KEY,
    LAYOUT_CONFIG.TOP,
  );
  const nextIndex =
    (LAYOUT_CONFIG.LAYOUTS.indexOf(currentLayout) + 1) %
    LAYOUT_CONFIG.LAYOUTS.length;
  const nextLayout = LAYOUT_CONFIG.LAYOUTS[nextIndex];
  safeSetToStorage(LAYOUT_CONFIG.STORAGE_KEY, nextLayout);
  applyLayout(nextLayout);
}

function applyLayout(layout) {
  // Remove all layout classes
  LAYOUT_CONFIG.LAYOUTS.forEach((l) => {
    document.body.classList.remove(`layout-${l}`);
  });
  document.body.classList.remove("layout-side");

  // Add appropriate classes
  if (layout === LAYOUT_CONFIG.RIGHT || layout === LAYOUT_CONFIG.LEFT) {
    document.body.classList.add("layout-side", `layout-${layout}`);
  } else {
    document.body.classList.add("layout-top");
  }

  // Update layout toggle button icon
  const layoutBtnIcon = document.querySelector(".layout-toggle i");
  if (layoutBtnIcon) {
    layoutBtnIcon.className =
      LAYOUT_CONFIG.ICONS[layout] || LAYOUT_CONFIG.ICONS[LAYOUT_CONFIG.TOP];
  }
}
