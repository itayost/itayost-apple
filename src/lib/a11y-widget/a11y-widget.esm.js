/* eslint-disable */
/*! Based on OpenNagish v1.1.5 | MIT License | by Leonid Shoresh | modified by ItayOst */
function kt(){return`
    :host {
      all: initial;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, sans-serif;
      font-size: 16px;
      line-height: 1.5;
      color: #1a1a2e;
    }
    *, *::before, *::after {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    .anid-trigger {
      position: fixed;
      z-index: 2147483647;
      width: var(--anid-size);
      height: var(--anid-size);
      border-radius: var(--anid-radius);
      background: var(--anid-color);
      border: 3px solid #fff;
      box-shadow: 0 4px 16px rgba(0,0,0,0.3);
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: transform 0.2s, box-shadow 0.2s;
      touch-action: none;
    }
    .anid-trigger:hover, .anid-trigger:focus-visible {
      transform: scale(1.1);
      box-shadow: 0 6px 24px rgba(0,0,0,0.4);
    }
    .anid-trigger:focus-visible {
      outline: 3px solid #ffab00;
      outline-offset: 2px;
    }
    .anid-trigger svg {
      width: var(--anid-icon);
      height: var(--anid-icon);
      fill: var(--anid-on-color);
    }
    .anid-trigger[aria-expanded="true"] {
      background: var(--anid-color);
    }
    .anid-trigger[aria-expanded="true"] svg {
      display: none;
    }
    .anid-trigger[aria-expanded="true"]::after {
      content: '\u2715';
      color: var(--anid-on-color);
      font-size: 22px;
      font-weight: bold;
    }

    .anid-panel {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif;
      position: fixed;
      z-index: 2147483646;
      width: 380px;
      max-width: calc(100vw - 24px);
      max-height: calc(100vh - 100px);
      background: #ffffff;
      border-radius: 16px;
      box-shadow: 0 8px 40px rgba(0,0,0,0.25);
      overflow: hidden;
      display: flex;
      flex-direction: column;
      opacity: 0;
      visibility: hidden;
      transform: translateY(20px) scale(0.95);
      transition: opacity 0.25s ease, transform 0.25s ease, visibility 0.25s;
    }
    .anid-panel.anid-open {
      opacity: 1;
      visibility: visible;
      transform: translateY(0) scale(1);
    }

    .anid-panel-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 16px 20px;
      background: var(--anid-color);
      color: var(--anid-on-color);
      gap: 8px;
      flex-shrink: 0;
    }
    .anid-panel-title {
      font-size: 18px;
      font-weight: 700;
      flex: 1;
    }
    .anid-lang-select {
      background: transparent;
      border: 1px solid currentColor;
      color: var(--anid-on-color);
      padding: 4px 8px;
      border-radius: 6px;
      font-size: 13px;
      cursor: pointer;
    }
    .anid-lang-select option {
      color: #1a1a2e;
      background: #fff;
    }
    .anid-close-btn {
      background: none;
      border: none;
      color: var(--anid-on-color);
      font-size: 22px;
      cursor: pointer;
      width: 36px;
      height: 36px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: background 0.15s;
    }
    .anid-close-btn:hover, .anid-close-btn:focus-visible {
      background: rgba(255,255,255,0.2);
    }
    .anid-close-btn:focus-visible {
      outline: 2px solid #ffab00;
    }

    .anid-panel-body {
      overflow-y: auto;
      flex: 1;
      padding: 8px 0;
      scrollbar-width: thin;
      scrollbar-color: #ccc transparent;
    }
    .anid-panel-body::-webkit-scrollbar {
      width: 6px;
    }
    .anid-panel-body::-webkit-scrollbar-track {
      background: transparent;
    }
    .anid-panel-body::-webkit-scrollbar-thumb {
      background: #ccc;
      border-radius: 3px;
    }

    .anid-category {
      border-bottom: 1px solid #eee;
    }
    .anid-category:last-child {
      border-bottom: none;
    }
    .anid-category-header {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 12px 20px;
      background: none;
      border: none;
      width: 100%;
      cursor: pointer;
      font-size: 15px;
      font-weight: 600;
      color: #1a1a2e;
      text-align: inherit;
      transition: background 0.15s;
    }
    .anid-category-header:hover {
      background: #f5f5f5;
    }
    .anid-category-header:focus-visible {
      outline: 2px solid var(--anid-accent);
      outline-offset: -2px;
    }
    .anid-category-icon {
      font-size: 20px;
      width: 28px;
      text-align: center;
      flex-shrink: 0;
    }
    .anid-category-chevron {
      margin-inline-start: auto;
      transition: transform 0.2s;
      font-size: 12px;
    }
    .anid-category[data-expanded="true"] .anid-category-chevron {
      transform: rotate(180deg);
    }
    .anid-category-content {
      max-height: 0;
      overflow: hidden;
      transition: max-height 0.3s ease;
    }
    .anid-category[data-expanded="true"] .anid-category-content {
      max-height: 2000px;
    }

    .anid-feature {
      display: flex;
      align-items: center;
      padding: 10px 20px 10px 48px;
      gap: 12px;
      min-height: 44px;
    }
    [dir="rtl"] .anid-feature {
      padding: 10px 48px 10px 20px;
    }
    .anid-feature-label {
      flex: 1;
      font-size: 14px;
      color: #333;
    }

    .anid-toggle {
      position: relative;
      width: 44px;
      height: 24px;
      flex-shrink: 0;
    }
    .anid-toggle input {
      opacity: 0;
      width: 0;
      height: 0;
      position: absolute;
    }
    .anid-toggle-slider {
      position: absolute;
      inset: 0;
      background: #ccc;
      border-radius: 12px;
      cursor: pointer;
      transition: background 0.2s;
    }
    .anid-toggle-slider::before {
      content: '';
      position: absolute;
      width: 20px;
      height: 20px;
      border-radius: 50%;
      background: #fff;
      top: 2px;
      left: 2px;
      transition: transform 0.2s;
    }
    [dir="rtl"] .anid-toggle-slider::before {
      left: auto;
      right: 2px;
    }
    .anid-toggle input:checked + .anid-toggle-slider {
      background: var(--anid-accent);
    }
    .anid-toggle input:checked + .anid-toggle-slider::before {
      transform: translateX(20px);
    }
    [dir="rtl"] .anid-toggle input:checked + .anid-toggle-slider::before {
      transform: translateX(-20px);
    }
    .anid-toggle input:focus-visible + .anid-toggle-slider {
      outline: 2px solid #ffab00;
      outline-offset: 2px;
    }

    .anid-btn-group {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }
    .anid-btn {
      padding: 6px 12px;
      border: 1px solid #ccc;
      border-radius: 6px;
      background: #f5f5f5;
      color: #333;
      cursor: pointer;
      font-size: 13px;
      min-width: 44px;
      min-height: 32px;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      transition: background 0.15s, border-color 0.15s;
    }
    .anid-btn:hover {
      background: #e0e0e0;
    }
    .anid-btn:focus-visible {
      outline: 2px solid var(--anid-accent);
      outline-offset: 1px;
    }
    .anid-btn.anid-active {
      background: var(--anid-accent);
      color: #fff;
      border-color: var(--anid-accent);
    }

    .anid-slider-wrap {
      display: flex;
      align-items: center;
      gap: 8px;
      width: 120px;
    }
    .anid-slider {
      width: 100%;
      height: 4px;
      -webkit-appearance: none;
      appearance: none;
      background: #ddd;
      border-radius: 2px;
      outline: none;
    }
    .anid-slider::-webkit-slider-thumb {
      -webkit-appearance: none;
      width: 18px;
      height: 18px;
      border-radius: 50%;
      background: var(--anid-accent);
      cursor: pointer;
    }
    .anid-slider::-moz-range-thumb {
      width: 18px;
      height: 18px;
      border: none;
      border-radius: 50%;
      background: var(--anid-accent);
      cursor: pointer;
    }
    .anid-slider:focus-visible {
      outline: 2px solid #ffab00;
      outline-offset: 2px;
    }

    .anid-panel-footer {
      padding: 12px 20px;
      border-top: 1px solid #eee;
      display: flex;
      justify-content: center;
      flex-shrink: 0;
    }
    .anid-reset-btn {
      padding: 8px 24px;
      border: 2px solid #c62828;
      border-radius: 8px;
      background: transparent;
      color: #c62828;
      font-size: 14px;
      font-weight: 600;
      cursor: pointer;
      min-height: 44px;
      transition: background 0.15s, color 0.15s;
    }
    .anid-reset-btn:hover {
      background: #c62828;
      color: #fff;
    }
    .anid-reset-btn:focus-visible {
      outline: 2px solid #ffab00;
      outline-offset: 2px;
    }

    .anid-sub-options {
      padding: 4px 20px 8px 64px;
    }
    [dir="rtl"] .anid-sub-options {
      padding: 4px 64px 8px 20px;
    }

    .anid-heading-list, .anid-landmark-list {
      list-style: none;
      padding: 4px 20px 8px 48px;
      max-height: 200px;
      overflow-y: auto;
    }
    [dir="rtl"] .anid-heading-list, [dir="rtl"] .anid-landmark-list {
      padding: 4px 48px 8px 20px;
    }
    .anid-heading-list li, .anid-landmark-list li {
      margin: 2px 0;
    }
    .anid-heading-list button, .anid-landmark-list button {
      background: none;
      border: none;
      color: var(--anid-accent);
      cursor: pointer;
      font-size: 13px;
      padding: 4px 8px;
      border-radius: 4px;
      text-align: inherit;
      width: 100%;
      min-height: 32px;
      transition: background 0.15s;
    }
    .anid-heading-list button:hover, .anid-landmark-list button:hover {
      background: #e3f2fd;
    }
    .anid-heading-list button:focus-visible, .anid-landmark-list button:focus-visible {
      outline: 2px solid var(--anid-accent);
    }

    .anid-overlay {
      position: fixed;
      z-index: 2147483645;
      top: 0; left: 0; right: 0; bottom: 0;
      background: rgba(0,0,0,0.85);
      color: #eee;
      overflow-y: auto;
      padding: 40px 20px;
      font-family: monospace;
      font-size: 14px;
      line-height: 1.8;
      white-space: pre-wrap;
    }
    .anid-overlay-close {
      position: fixed;
      top: 16px;
      right: 16px;
      z-index: 2147483646;
      background: #c62828;
      color: #fff;
      border: none;
      width: 44px;
      height: 44px;
      border-radius: 50%;
      font-size: 20px;
      cursor: pointer;
    }

    .anid-statement-modal {
      position: fixed;
      z-index: 2147483645;
      top: 50%; left: 50%;
      transform: translate(-50%, -50%);
      width: 600px;
      max-width: calc(100vw - 40px);
      max-height: calc(100vh - 80px);
      background: #fff;
      border-radius: 12px;
      box-shadow: 0 16px 48px rgba(0,0,0,0.3);
      overflow-y: auto;
      padding: 32px;
    }
    .anid-statement-modal h2 {
      font-size: 22px;
      margin-bottom: 16px;
      color: #1a1a2e;
    }
    .anid-statement-modal p {
      margin-bottom: 12px;
      color: #333;
      line-height: 1.7;
    }
    .anid-statement-backdrop {
      position: fixed;
      z-index: 2147483644;
      inset: 0;
      background: rgba(0,0,0,0.5);
    }

    .anid-shortcut {
      display: inline-block;
      font-size: 10px;
      font-family: inherit;
      padding: 1px 5px;
      margin-inline-start: 6px;
      background: #eee;
      color: #666;
      border: 1px solid #ddd;
      border-radius: 3px;
      vertical-align: middle;
      line-height: 1.4;
    }

    .anid-live-region {
      position: absolute;
      width: 1px;
      height: 1px;
      overflow: hidden;
      clip: rect(0,0,0,0);
      white-space: nowrap;
    }

    @media (max-width: 768px) {
      .anid-panel {
        width: 100vw !important;
        max-width: 100vw !important;
        height: 100vh !important;
        max-height: 100vh !important;
        border-radius: 0 !important;
        top: 0 !important;
        left: 0 !important;
        right: 0 !important;
        bottom: 0 !important;
      }
      /* The open panel is full screen and has its own close button. */
      .anid-trigger[aria-expanded="true"] { visibility: hidden; }
    }
  `}var S={he:{dir:"rtl",panelTitle:"\u05D4\u05E0\u05D2\u05E9\u05EA \u05D0\u05EA\u05E8",close:"\u05E1\u05D2\u05D5\u05E8",resetAll:"\u05D0\u05D9\u05E4\u05D5\u05E1 \u05D4\u05DB\u05DC",categoryVision:"\u05EA\u05E6\u05D5\u05D2\u05D4 \u05D5\u05E8\u05D0\u05D9\u05D9\u05D4",categoryNavigation:"\u05E0\u05D9\u05D5\u05D5\u05D8 \u05D5\u05E7\u05E8\u05D9\u05D0\u05D4",categoryMedia:"\u05DE\u05D3\u05D9\u05D4 \u05D5\u05EA\u05D5\u05DB\u05DF",categoryCompliance:"\u05EA\u05D0\u05D9\u05DE\u05D5\u05EA \u05D5\u05DE\u05D9\u05D3\u05E2",fontSize:"\u05D2\u05D5\u05D3\u05DC \u05D2\u05D5\u05E4\u05DF",fontSizeIncrease:"\u05D4\u05D2\u05D3\u05DC",fontSizeDecrease:"\u05D4\u05E7\u05D8\u05DF",fontSizeReset:"\u05D0\u05D9\u05E4\u05D5\u05E1",highContrast:"\u05E0\u05D9\u05D2\u05D5\u05D3\u05D9\u05D5\u05EA \u05D2\u05D1\u05D5\u05D4\u05D4",contrastDark:"\u05DB\u05D4\u05D4",contrastLight:"\u05D1\u05D4\u05D9\u05E8",contrastInvert:"\u05D4\u05E4\u05D5\u05DA",darkMode:"\u05DE\u05E6\u05D1 \u05DB\u05D4\u05D4",monochrome:"\u05D2\u05D5\u05D5\u05E0\u05D9 \u05D0\u05E4\u05D5\u05E8",saturation:"\u05E8\u05D5\u05D5\u05D9\u05D9\u05EA \u05E6\u05D1\u05E2",textSpacing:"\u05DE\u05E8\u05D5\u05D5\u05D7\u05D9 \u05D8\u05E7\u05E1\u05D8",dyslexiaFont:"\u05D2\u05D5\u05E4\u05DF \u05DC\u05D3\u05D9\u05E1\u05DC\u05E7\u05E6\u05D9\u05D4",hideImages:"\u05D4\u05E1\u05EA\u05E8 \u05EA\u05DE\u05D5\u05E0\u05D5\u05EA",colorBlindSim:"\u05E1\u05D9\u05DE\u05D5\u05DC\u05E6\u05D9\u05D9\u05EA \u05E2\u05D9\u05D5\u05D5\u05E8\u05D5\u05DF \u05E6\u05D1\u05E2\u05D9\u05DD",protanopia:"\u05E4\u05E8\u05D5\u05D8\u05E0\u05D5\u05E4\u05D9\u05D4 (\u05D0\u05D3\u05D5\u05DD)",deuteranopia:"\u05D3\u05D5\u05D9\u05D8\u05E8\u05E0\u05D5\u05E4\u05D9\u05D4 (\u05D9\u05E8\u05D5\u05E7)",tritanopia:"\u05D8\u05E8\u05D9\u05D8\u05E0\u05D5\u05E4\u05D9\u05D4 (\u05DB\u05D7\u05D5\u05DC)",keyboardNav:"\u05E0\u05D9\u05D5\u05D5\u05D8 \u05DE\u05E7\u05DC\u05D3\u05EA",focusIndicators:"\u05DE\u05D3\u05D2\u05D9\u05E9\u05D9 \u05DE\u05D9\u05E7\u05D5\u05D3",headingStructure:"\u05DE\u05E4\u05EA \u05DB\u05D5\u05EA\u05E8\u05D5\u05EA",pageStructure:"\u05DE\u05D1\u05E0\u05D4 \u05D3\u05E3",readingGuide:"\u05E1\u05E8\u05D2\u05DC \u05E7\u05E8\u05D9\u05D0\u05D4",lineMask:"\u05DE\u05E1\u05DB\u05EA \u05E9\u05D5\u05E8\u05D4",bigCursor:"\u05E1\u05DE\u05DF \u05D2\u05D3\u05D5\u05DC",screenReaderPreview:"\u05EA\u05E6\u05D5\u05D2\u05EA \u05E7\u05D5\u05E8\u05D0 \u05DE\u05E1\u05DA",linkHighlight:"\u05D4\u05D3\u05D2\u05E9\u05EA \u05E7\u05D9\u05E9\u05D5\u05E8\u05D9\u05DD",imageAltText:"\u05D8\u05E7\u05E1\u05D8 \u05D7\u05DC\u05D5\u05E4\u05D9 \u05DC\u05EA\u05DE\u05D5\u05E0\u05D5\u05EA",stopAnimations:"\u05E2\u05E6\u05D5\u05E8 \u05D0\u05E0\u05D9\u05DE\u05E6\u05D9\u05D5\u05EA",muteSounds:"\u05D4\u05E9\u05EA\u05E7 \u05E6\u05DC\u05D9\u05DC\u05D9\u05DD",accessibilityStatement:"\u05D4\u05E6\u05D4\u05E8\u05EA \u05E0\u05D2\u05D9\u05E9\u05D5\u05EA",complianceBadge:"\u05EA\u05D2 \u05EA\u05D0\u05D9\u05DE\u05D5\u05EA",generateStatement:"\u05E6\u05D5\u05E8 \u05D4\u05E6\u05D4\u05E8\u05EA \u05E0\u05D2\u05D9\u05E9\u05D5\u05EA",generateBadge:"\u05E6\u05D5\u05E8 \u05EA\u05D2",language:"\u05E9\u05E4\u05D4",on:"\u05E4\u05D5\u05E2\u05DC",off:"\u05DB\u05D1\u05D5\u05D9",openPanel:"\u05E4\u05EA\u05D7 \u05EA\u05E4\u05E8\u05D9\u05D8 \u05E0\u05D2\u05D9\u05E9\u05D5\u05EA",closePanel:"\u05E1\u05D2\u05D5\u05E8 \u05EA\u05E4\u05E8\u05D9\u05D8 \u05E0\u05D2\u05D9\u05E9\u05D5\u05EA",jumpTo:"\u05E7\u05E4\u05D5\u05E5 \u05D0\u05DC",level:"\u05E8\u05DE\u05D4",noHeadings:"\u05DC\u05D0 \u05E0\u05DE\u05E6\u05D0\u05D5 \u05DB\u05D5\u05EA\u05E8\u05D5\u05EA",noLandmarks:"\u05DC\u05D0 \u05E0\u05DE\u05E6\u05D0\u05D5 \u05D0\u05D6\u05D5\u05E8\u05D9\u05DD",main:"\u05E8\u05D0\u05E9\u05D9",header:"\u05DB\u05D5\u05EA\u05E8\u05EA \u05E2\u05DC\u05D9\u05D5\u05E0\u05D4",footer:"\u05DB\u05D5\u05EA\u05E8\u05EA \u05EA\u05D7\u05EA\u05D5\u05E0\u05D4",nav:"\u05E0\u05D9\u05D5\u05D5\u05D8",aside:"\u05E6\u05D3\u05D3\u05D9",form:"\u05D8\u05D5\u05E4\u05E1",search:"\u05D7\u05D9\u05E4\u05D5\u05E9",statementTitle:"\u05D4\u05E6\u05D4\u05E8\u05EA \u05E0\u05D2\u05D9\u05E9\u05D5\u05EA",statementIntro:'\u05D0\u05E0\u05D5 \u05E9\u05D5\u05D0\u05E4\u05D9\u05DD \u05DC\u05D4\u05E0\u05D2\u05D9\u05E9 \u05D0\u05EA \u05D4\u05D0\u05EA\u05E8 \u05DC\u05DB\u05DC\u05DC \u05D4\u05D0\u05D5\u05DB\u05DC\u05D5\u05E1\u05D9\u05D9\u05D4, \u05DC\u05E8\u05D1\u05D5\u05EA \u05D0\u05E0\u05E9\u05D9\u05DD \u05E2\u05DD \u05DE\u05D5\u05D2\u05D1\u05DC\u05D5\u05D9\u05D5\u05EA, \u05D1\u05D4\u05EA\u05D0\u05DD \u05DC\u05EA\u05E7\u05DF \u05D4\u05D9\u05E9\u05E8\u05D0\u05DC\u05D9 \u05EA"\u05D9 5568 \u05D5\u05DC\u05D4\u05E0\u05D7\u05D9\u05D5\u05EA WCAG 2.1 \u05D1\u05E8\u05DE\u05D4 AA.',statementCoordinator:"\u05E8\u05DB\u05D6 \u05E0\u05D2\u05D9\u05E9\u05D5\u05EA",statementPhone:"\u05D8\u05DC\u05E4\u05D5\u05DF",statementEmail:'\u05D3\u05D5\u05D0"\u05DC',statementLastAudit:"\u05EA\u05D0\u05E8\u05D9\u05DA \u05D1\u05D3\u05D9\u05E7\u05EA \u05E0\u05D2\u05D9\u05E9\u05D5\u05EA \u05D0\u05D7\u05E8\u05D5\u05E0\u05D4",statementAccommodations:"\u05D4\u05EA\u05D0\u05DE\u05D5\u05EA \u05E0\u05D2\u05D9\u05E9\u05D5\u05EA \u05E9\u05D1\u05D5\u05E6\u05E2\u05D5",copied:"\u05D4\u05D5\u05E2\u05EA\u05E7 \u05DC\u05DC\u05D5\u05D7",embedCode:"\u05E7\u05D5\u05D3 \u05DC\u05D4\u05D8\u05DE\u05E2\u05D4",copyCode:"\u05D4\u05E2\u05EA\u05E7",badgeCompliant:"\u05EA\u05D5\u05D0\u05DD \u05EA\u05E7\u05DF",poweredBy:"\u05DE\u05D5\u05E4\u05E2\u05DC \u05E2\u05DC \u05D9\u05D3\u05D9",contrastAndColors:"\u05D4\u05EA\u05D0\u05DE\u05EA \u05E0\u05D9\u05D2\u05D5\u05D3\u05D9\u05D5\u05EA \u05D5\u05E6\u05D1\u05E2\u05D9\u05DD",fontSizeAdjustment:"\u05E9\u05D9\u05E0\u05D5\u05D9 \u05D2\u05D5\u05D3\u05DC \u05D2\u05D5\u05E4\u05DF",keyboardNavigation:"\u05E0\u05D9\u05D5\u05D5\u05D8 \u05D1\u05D0\u05DE\u05E6\u05E2\u05D5\u05EA \u05DE\u05E7\u05DC\u05D3\u05EA",screenReaderCompat:"\u05EA\u05D0\u05D9\u05DE\u05D5\u05EA \u05DC\u05E7\u05D5\u05E8\u05D0\u05D9 \u05DE\u05E1\u05DA",linkHighlighting:"\u05D4\u05D3\u05D2\u05E9\u05EA \u05E7\u05D9\u05E9\u05D5\u05E8\u05D9\u05DD",animationControl:"\u05E2\u05E6\u05D9\u05E8\u05EA \u05D0\u05E0\u05D9\u05DE\u05E6\u05D9\u05D5\u05EA",noAltText:"(\u05DC\u05DC\u05D0 \u05D8\u05E7\u05E1\u05D8 \u05D7\u05DC\u05D5\u05E4\u05D9)",ttsHover:"\u05D4\u05E7\u05E8\u05D0\u05D4 \u05D1\u05E8\u05D9\u05D7\u05D5\u05E3",ttsSelection:"\u05D4\u05E7\u05E8\u05D0\u05EA \u05D8\u05E7\u05E1\u05D8 \u05DE\u05E1\u05D5\u05DE\u05DF",ttsReadPage:"\u05D4\u05E7\u05E8\u05D0\u05EA \u05D4\u05D3\u05E3",ttsStop:"\u05E2\u05E6\u05D5\u05E8 \u05D4\u05E7\u05E8\u05D0\u05D4",ttsReading:"\u05DE\u05E7\u05E8\u05D9\u05D0...",shortcutPanelToggle:"\u05E4\u05EA\u05D7/\u05E1\u05D2\u05D5\u05E8 \u05EA\u05E4\u05E8\u05D9\u05D8 \u05E0\u05D2\u05D9\u05E9\u05D5\u05EA",keyboardShortcuts:"\u05E7\u05D9\u05E6\u05D5\u05E8\u05D9 \u05DE\u05E7\u05DC\u05D3\u05EA",stmt_intro:"\u05DE\u05D1\u05D5\u05D0",stmt_intro_p1:"\u05D4\u05D6\u05D9\u05E8\u05D4 \u05D4\u05D0\u05D9\u05E0\u05D8\u05E8\u05E0\u05D8\u05D9\u05EA \u05D4\u05E0\u05D4 \u05E4\u05DC\u05D8\u05E4\u05D5\u05E8\u05DE\u05D4 \u05DC\u05D1\u05D9\u05D8\u05D5\u05D9 \u05D5\u05D9\u05D9\u05E6\u05D5\u05D2 \u05E2\u05E6\u05DE\u05D9, \u05D4\u05D9\u05D0 \u05DE\u05E9\u05DE\u05E9\u05EA \u05D0\u05D5\u05EA\u05E0\u05D5 \u05DB\u05D6\u05D9\u05E8\u05D4 \u05D7\u05D1\u05E8\u05EA\u05D9\u05EA \u05D5\u05E4\u05D5\u05DC\u05D9\u05D8\u05D9\u05EA. \u05D0\u05E0\u05D5 \u05E8\u05D5\u05DB\u05E9\u05D9\u05DD \u05D5\u05DE\u05D5\u05DB\u05E8\u05D9\u05DD, \u05E2\u05D5\u05D1\u05D3\u05D9\u05DD \u05D5\u05E0\u05D7\u05E9\u05E4\u05D9\u05DD \u05D1\u05D0\u05DE\u05E6\u05E2\u05D5\u05EA\u05D4 \u05DB\u05D9\u05D5\u05DD \u05D9\u05D5\u05EA\u05E8 \u05DE\u05D1\u05E2\u05D1\u05E8.",stmt_intro_p2:"\u05D0\u05E0\u05D5 \u05DE\u05E9\u05E7\u05D9\u05E2\u05D9\u05DD \u05DE\u05E9\u05D0\u05D1\u05D9\u05DD \u05E8\u05D1\u05D9\u05DD \u05DC\u05D4\u05E4\u05D5\u05DA \u05D0\u05EA\u05E8 \u05D6\u05D4 \u05DC\u05E0\u05D2\u05D9\u05E9 \u05D1\u05DB\u05D3\u05D9 \u05DC\u05D0\u05E4\u05E9\u05E8 \u05D0\u05EA \u05D7\u05D5\u05D5\u05D9\u05EA \u05D4\u05D2\u05DC\u05D9\u05E9\u05D4 \u05DC\u05DB\u05DC\u05DC \u05D4\u05D0\u05D5\u05DB\u05DC\u05D5\u05E1\u05D9\u05D9\u05D4 \u05D5\u05DC\u05D0\u05E0\u05E9\u05D9\u05DD \u05E2\u05DD \u05DE\u05D5\u05D2\u05D1\u05DC\u05D5\u05D9\u05D5\u05EA \u05D1\u05E4\u05E8\u05D8. \u05D4\u05DE\u05D5\u05D8\u05D5 \u05E9\u05DE\u05D5\u05D1\u05D9\u05DC \u05D0\u05D5\u05EA\u05E0\u05D5 \u05D4\u05E0\u05D5 \u05DB\u05D1\u05D5\u05D3 \u05D4\u05D0\u05D3\u05DD \u05D5\u05D7\u05D9\u05E8\u05D5\u05EA\u05D5.",stmt_widget:"\u05E9\u05D9\u05DE\u05D5\u05E9 \u05D1\u05E8\u05DB\u05D9\u05D1 \u05D4\u05D4\u05E0\u05D2\u05E9\u05D4",stmt_widget_p:"\u05D1\u05D0\u05EA\u05E8 \u05D6\u05D4 \u05DE\u05D5\u05D8\u05DE\u05E2 \u05EA\u05D5\u05E1\u05E3 \u05D4\u05E0\u05D2\u05D9\u05E9\u05D5\u05EA OpenNagish \u05D4\u05DE\u05E1\u05D9\u05D9\u05E2 \u05D1\u05D4\u05E0\u05D2\u05E9\u05EA \u05D4\u05D0\u05EA\u05E8 \u05DC\u05D1\u05E2\u05DC\u05D9 \u05DE\u05D5\u05D2\u05D1\u05DC\u05D5\u05D9\u05D5\u05EA.",stmt_menu:"\u05DE\u05D3\u05E8\u05D9\u05DA \u05DC\u05DE\u05E9\u05EA\u05DE\u05E9 \u05D1\u05EA\u05E4\u05E8\u05D9\u05D8",stmt_menu_1:"\u05D4\u05EA\u05D0\u05DE\u05EA \u05D2\u05D5\u05D3\u05DC \u05D2\u05D5\u05E4\u05DF \u05DC\u05E6\u05E8\u05DB\u05D9 \u05D4\u05E7\u05E8\u05D9\u05D0\u05D4 \u05D4\u05D0\u05D9\u05E9\u05D9\u05D9\u05DD",stmt_menu_2:"\u05E9\u05D9\u05E0\u05D5\u05D9 \u05E0\u05D9\u05D2\u05D5\u05D3\u05D9\u05D5\u05EA \u05E6\u05D1\u05E2\u05D9\u05DD \u05DC\u05DE\u05E6\u05D1 \u05D1\u05E2\u05DC \u05E0\u05D9\u05D2\u05D5\u05D3\u05D9\u05D5\u05EA \u05D2\u05D1\u05D5\u05D4\u05D4",stmt_menu_3:"\u05D4\u05D9\u05E4\u05D5\u05DA \u05E6\u05D1\u05E2\u05D9\u05DD \u05DC\u05DE\u05EA\u05D0\u05D9\u05DD \u05DC\u05D4\u05E2\u05D3\u05E4\u05D5\u05EA \u05D0\u05D9\u05E9\u05D9\u05D5\u05EA",stmt_menu_4:"\u05D4\u05D3\u05D2\u05E9\u05EA \u05E7\u05D9\u05E9\u05D5\u05E8\u05D9\u05DD \u05D5\u05D4\u05DB\u05D5\u05EA\u05E8\u05D5\u05EA \u05DC\u05D6\u05D9\u05D4\u05D5\u05D9 \u05E7\u05DC \u05D9\u05D5\u05EA\u05E8",stmt_menu_5:"\u05DE\u05E6\u05D1 \u05E7\u05E8\u05D9\u05D0\u05D4 \u05E0\u05E7\u05D9 \u05D5\u05DE\u05E8\u05D5\u05DB\u05D6",stmt_menu_6:"\u05DE\u05D3\u05E8\u05D9\u05DA \u05E7\u05E8\u05D9\u05D0\u05D4 \u05DC\u05E2\u05D6\u05E8\u05D4 \u05D1\u05E2\u05E7\u05D9\u05D1\u05D4 \u05D0\u05D7\u05E8 \u05D4\u05D8\u05E7\u05E1\u05D8",stmt_menu_7:"\u05E4\u05D5\u05E0\u05D8 \u05DE\u05D9\u05D5\u05D7\u05D3 \u05DC\u05D3\u05D9\u05E1\u05DC\u05E7\u05E6\u05D9\u05D4",stmt_menu_8:"\u05D0\u05E4\u05E9\u05E8\u05D5\u05D9\u05D5\u05EA \u05E1\u05DE\u05DF \u05E2\u05DB\u05D1\u05E8 \u05DE\u05D5\u05EA\u05D0\u05DE\u05D5\u05EA",stmt_menu_9:"\u05E2\u05E6\u05D9\u05E8\u05EA \u05D0\u05E0\u05D9\u05DE\u05E6\u05D9\u05D5\u05EA \u05D5\u05DB\u05E4\u05EA\u05D5\u05E8\u05D9 \u05EA\u05E0\u05D5\u05E2\u05D4",stmt_shortcuts:"\u05E7\u05D9\u05E6\u05D5\u05E8\u05D9 \u05DE\u05E7\u05DC\u05D3\u05EA",stmt_sc_esc:"\u05E4\u05EA\u05D9\u05D7\u05D4 \u05D5\u05E1\u05D2\u05D9\u05E8\u05D4 \u05E9\u05DC \u05E1\u05E8\u05D2\u05DC \u05D4\u05E0\u05D2\u05D9\u05E9\u05D5\u05EA",stmt_sc_ctrl_plus:"\u05D4\u05D2\u05D3\u05DC\u05EA \u05D4\u05D8\u05E7\u05E1\u05D8 \u05D1\u05D0\u05EA\u05E8",stmt_sc_ctrl_minus:"\u05D4\u05E7\u05D8\u05E0\u05EA \u05D4\u05D8\u05E7\u05E1\u05D8 \u05D1\u05D0\u05EA\u05E8",stmt_sc_ctrl_0:"\u05D4\u05D7\u05D6\u05E8\u05EA \u05D4\u05D0\u05EA\u05E8 \u05DC\u05D2\u05D3\u05DC\u05D5 \u05D4\u05DE\u05E7\u05D5\u05E8\u05D9",stmt_sc_space:"\u05D2\u05DC\u05D9\u05DC\u05D4 \u05DC\u05DE\u05D8\u05D4 \u05D1\u05D0\u05EA\u05E8",stmt_sc_f11:"\u05DE\u05E1\u05DA \u05DE\u05DC\u05D0",stmt_clarify:"\u05DC\u05DE\u05E2\u05DF \u05D4\u05E1\u05E8 \u05E1\u05E4\u05E7",stmt_clarify_p1:"\u05D0\u05E0\u05D7\u05E0\u05D5 \u05DE\u05D7\u05D5\u05D9\u05D1\u05D9\u05DD \u05DC\u05D4\u05E4\u05D5\u05DA \u05D0\u05EA \u05D0\u05EA\u05E8\u05D9\u05E0\u05D5 \u05DC\u05E0\u05D2\u05D9\u05E9 \u05DC\u05DB\u05DC\u05DC \u05D4\u05D0\u05E0\u05E9\u05D9\u05DD, \u05D1\u05E2\u05DC\u05D9 \u05D9\u05DB\u05D5\u05DC\u05D5\u05EA \u05D5\u05D1\u05E2\u05DC\u05D9 \u05DE\u05D5\u05D2\u05D1\u05DC\u05D5\u05D9\u05D5\u05EA. \u05D1\u05D0\u05EA\u05E8 \u05D6\u05D4 \u05EA\u05D5\u05DB\u05DC\u05D5 \u05DC\u05DE\u05E6\u05D5\u05D0 \u05D0\u05EA \u05D4\u05D8\u05DB\u05E0\u05D5\u05DC\u05D5\u05D2\u05D9\u05D4 \u05D4\u05DE\u05EA\u05D0\u05D9\u05DE\u05D4 \u05DC\u05E6\u05E8\u05DB\u05D9\u05DD \u05E9\u05DC\u05DB\u05DD.",stmt_clarify_p2:"\u05D9\u05D9\u05EA\u05DB\u05DF \u05D5\u05EA\u05DE\u05E6\u05D0\u05D5 \u05D0\u05DC\u05DE\u05E0\u05D8\u05D9\u05DD \u05E9\u05D0\u05D9\u05E0\u05DD \u05DE\u05D5\u05E0\u05D2\u05E9\u05D9\u05DD \u05DB\u05D9 \u05D8\u05E8\u05DD \u05D4\u05D5\u05E0\u05D2\u05E9\u05D5 \u05D0\u05D5 \u05E9\u05DC\u05D0 \u05E0\u05DE\u05E6\u05D0\u05D4 \u05D8\u05DB\u05E0\u05D5\u05DC\u05D5\u05D2\u05D9\u05D4 \u05DE\u05EA\u05D0\u05D9\u05DE\u05D4 \u05D5\u05DC\u05E6\u05D3 \u05D6\u05D4 \u05D0\u05E0\u05D5 \u05DE\u05D1\u05D8\u05D9\u05D7\u05D9\u05DD \u05DB\u05D9 \u05DE\u05EA\u05D1\u05E6\u05E2\u05D9\u05DD \u05DE\u05E8\u05D1 \u05D4\u05DE\u05D0\u05DE\u05E6\u05D9\u05DD \u05DC\u05E9\u05E4\u05E8 \u05D5\u05DC\u05D4\u05E0\u05D2\u05E9 \u05D1\u05E8\u05DE\u05D4 \u05D2\u05D1\u05D5\u05D4\u05D4 \u05D5\u05D1\u05DC\u05D9 \u05E4\u05E9\u05E8\u05D5\u05EA.",stmt_clarify_p3:"\u05D1\u05DE\u05D9\u05D3\u05D4 \u05D5\u05E0\u05EA\u05E7\u05DC\u05EA\u05DD \u05D1\u05E7\u05D5\u05E9\u05D9 \u05D1\u05D2\u05DC\u05D9\u05E9\u05D4 \u05D1\u05D0\u05EA\u05E8 \u05D5\u05E6\u05E4\u05D9\u05D9\u05D4 \u05D1\u05EA\u05D5\u05DB\u05E0\u05D5 \u05D0\u05E0\u05D5 \u05DE\u05EA\u05E0\u05E6\u05DC\u05D9\u05DD \u05D5\u05E0\u05E9\u05DE\u05D7 \u05DE\u05D0\u05D5\u05D3 \u05DB\u05D9 \u05EA\u05E4\u05E0\u05D5 \u05D0\u05EA \u05EA\u05E9\u05D5\u05DE\u05EA \u05DC\u05D9\u05D1\u05E0\u05D5 \u05DC\u05DB\u05DA.",stmt_custom:"\u05D4\u05E6\u05D4\u05E8\u05D4 \u05E0\u05D5\u05E1\u05E4\u05EA \u05DE\u05D4\u05D0\u05EA\u05E8",kb_nav_title:"\u05DE\u05E7\u05E9\u05D9 \u05E0\u05D9\u05D5\u05D5\u05D8:",kb_nav_tab:"\u05DE\u05E2\u05D1\u05E8 \u05DC\u05D0\u05DC\u05DE\u05E0\u05D8 \u05D4\u05D1\u05D0",kb_nav_shift_tab:"\u05DE\u05E2\u05D1\u05E8 \u05DC\u05D0\u05DC\u05DE\u05E0\u05D8 \u05D4\u05E7\u05D5\u05D3\u05DD",kb_nav_enter:"\u05D4\u05E4\u05E2\u05DC\u05EA \u05D0\u05DC\u05DE\u05E0\u05D8",kb_nav_esc:"\u05E1\u05D2\u05D9\u05E8\u05EA \u05EA\u05E4\u05E8\u05D9\u05D8\u05D9\u05DD",kb_nav_arrows:"\u05E0\u05D9\u05D5\u05D5\u05D8 \u05D1\u05EA\u05D5\u05DA \u05E8\u05E9\u05D9\u05DE\u05D5\u05EA",kb_acc_title:"\u05E7\u05D9\u05E6\u05D5\u05E8\u05D9 \u05DE\u05E7\u05DC\u05D3\u05EA \u05E0\u05D2\u05D9\u05E9\u05D5\u05EA:",kb_acc_plus:"\u05D4\u05D2\u05D3\u05DC\u05EA \u05D8\u05E7\u05E1\u05D8",kb_acc_minus:"\u05D4\u05E7\u05D8\u05E0\u05EA \u05D8\u05E7\u05E1\u05D8",kb_acc_reset:"\u05D0\u05D9\u05E4\u05D5\u05E1 \u05D2\u05D5\u05D3\u05DC \u05D8\u05E7\u05E1\u05D8",modal_statement:"\u05D4\u05E6\u05D4\u05E8\u05EA \u05E0\u05D2\u05D9\u05E9\u05D5\u05EA",modal_keyboard:"\u05E0\u05D9\u05D5\u05D5\u05D8 \u05DE\u05E7\u05DC\u05D3\u05EA"},en:{dir:"ltr",panelTitle:"Accessibility",close:"Close",resetAll:"Reset All",categoryVision:"Vision & Display",categoryNavigation:"Navigation & Reading",categoryMedia:"Media & Content",categoryCompliance:"Compliance & Info",fontSize:"Font Size",fontSizeIncrease:"Increase",fontSizeDecrease:"Decrease",fontSizeReset:"Reset",highContrast:"High Contrast",contrastDark:"Dark",contrastLight:"Light",contrastInvert:"Invert",darkMode:"Dark Mode",monochrome:"Grayscale",saturation:"Color Saturation",textSpacing:"Text Spacing",dyslexiaFont:"Dyslexia Font",hideImages:"Hide Images",colorBlindSim:"Color Blind Simulation",protanopia:"Protanopia (Red)",deuteranopia:"Deuteranopia (Green)",tritanopia:"Tritanopia (Blue)",keyboardNav:"Keyboard Navigation",focusIndicators:"Focus Indicators",headingStructure:"Heading Map",pageStructure:"Page Structure",readingGuide:"Reading Guide",lineMask:"Line Focus",bigCursor:"Big Cursor",screenReaderPreview:"Screen Reader Preview",linkHighlight:"Highlight Links",imageAltText:"Image Alt Text",stopAnimations:"Stop Animations",muteSounds:"Mute Sounds",accessibilityStatement:"Accessibility Statement",complianceBadge:"Compliance Badge",generateStatement:"Generate Statement",generateBadge:"Generate Badge",language:"Language",on:"On",off:"Off",openPanel:"Open accessibility menu",closePanel:"Close accessibility menu",jumpTo:"Jump to",level:"Level",noHeadings:"No headings found",noLandmarks:"No landmarks found",main:"Main",header:"Header",footer:"Footer",nav:"Navigation",aside:"Aside",form:"Form",search:"Search",statementTitle:"Accessibility Statement",statementIntro:"We strive to make this website accessible to all users, including people with disabilities, in accordance with Israeli Standard SI 5568 and WCAG 2.1 Level AA guidelines.",statementCoordinator:"Accessibility Coordinator",statementPhone:"Phone",statementEmail:"Email",statementLastAudit:"Last accessibility audit date",statementAccommodations:"Accessibility accommodations performed",copied:"Copied to clipboard",embedCode:"Embed code",copyCode:"Copy",badgeCompliant:"Compliant",poweredBy:"Powered by",contrastAndColors:"Contrast and color adjustments",fontSizeAdjustment:"Font size adjustment",keyboardNavigation:"Keyboard navigation",screenReaderCompat:"Screen reader compatibility",linkHighlighting:"Link highlighting",animationControl:"Animation control",noAltText:"(no alt text)",ttsHover:"Read on Hover",ttsSelection:"Read Selection",ttsReadPage:"Read Page Aloud",ttsStop:"Stop Reading",ttsReading:"Reading...",shortcutPanelToggle:"Toggle accessibility menu",keyboardShortcuts:"Keyboard Shortcuts",stmt_intro:"Introduction",stmt_intro_p1:"The internet is a platform for expression and representation. It serves as a social and civic space where we shop, work, and connect more than ever before.",stmt_intro_p2:"We invest significant resources to make this website accessible, so that everyone - including people with disabilities - can browse with ease. Our guiding principle is human dignity and freedom.",stmt_widget:"Using the Accessibility Widget",stmt_widget_p:"This website uses the OpenNagish accessibility widget to help make the site more accessible for people with disabilities.",stmt_menu:"Menu Guide",stmt_menu_1:"Adjust font size to suit your reading needs",stmt_menu_2:"Switch to a high-contrast color mode",stmt_menu_3:"Invert colors to match personal preferences",stmt_menu_4:"Highlight links and headings for easier identification",stmt_menu_5:"Enable a clean, focused reading mode",stmt_menu_6:"Use a reading guide to follow text on the page",stmt_menu_7:"Apply a dyslexia-friendly font",stmt_menu_8:"Customize the mouse cursor",stmt_menu_9:"Stop animations and motion effects",stmt_shortcuts:"Keyboard Shortcuts",stmt_sc_esc:"Open and close the accessibility toolbar",stmt_sc_ctrl_plus:"Increase text size on the site",stmt_sc_ctrl_minus:"Decrease text size on the site",stmt_sc_ctrl_0:"Restore the site to its original text size",stmt_sc_space:"Scroll down the page",stmt_sc_f11:"Toggle full screen",stmt_clarify:"Our Commitment",stmt_clarify_p1:"We are committed to making our website accessible to everyone, regardless of ability. You will find tools here designed to meet a range of needs.",stmt_clarify_p2:"Some elements may not yet be fully accessible because they have not been updated or because a suitable solution is not yet available. Even so, we continue to make every reasonable effort to improve accessibility to a high standard.",stmt_clarify_p3:"If you experience any difficulty browsing or viewing content on this site, we apologise and would appreciate your bringing it to our attention.",stmt_custom:"Additional Statement from the Site",kb_nav_title:"Navigation keys:",kb_nav_tab:"Move to the next element",kb_nav_shift_tab:"Move to the previous element",kb_nav_enter:"Activate the focused element",kb_nav_esc:"Close open menus and dialogs",kb_nav_arrows:"Navigate within lists and menus",kb_acc_title:"Accessibility shortcuts:",kb_acc_plus:"Increase text size",kb_acc_minus:"Decrease text size",kb_acc_reset:"Reset text size",modal_statement:"Accessibility Statement",modal_keyboard:"Keyboard Navigation"},ar:{dir:"rtl",panelTitle:"\u0625\u0645\u0643\u0627\u0646\u064A\u0629 \u0627\u0644\u0648\u0635\u0648\u0644",close:"\u0625\u063A\u0644\u0627\u0642",resetAll:"\u0625\u0639\u0627\u062F\u0629 \u062A\u0639\u064A\u064A\u0646 \u0627\u0644\u0643\u0644",categoryVision:"\u0627\u0644\u0639\u0631\u0636 \u0648\u0627\u0644\u0631\u0624\u064A\u0629",categoryNavigation:"\u0627\u0644\u062A\u0646\u0642\u0644 \u0648\u0627\u0644\u0642\u0631\u0627\u0621\u0629",categoryMedia:"\u0627\u0644\u0648\u0633\u0627\u0626\u0637 \u0648\u0627\u0644\u0645\u062D\u062A\u0648\u0649",categoryCompliance:"\u0627\u0644\u0627\u0645\u062A\u062B\u0627\u0644 \u0648\u0627\u0644\u0645\u0639\u0644\u0648\u0645\u0627\u062A",fontSize:"\u062D\u062C\u0645 \u0627\u0644\u062E\u0637",fontSizeIncrease:"\u062A\u0643\u0628\u064A\u0631",fontSizeDecrease:"\u062A\u0635\u063A\u064A\u0631",fontSizeReset:"\u0625\u0639\u0627\u062F\u0629 \u062A\u0639\u064A\u064A\u0646",highContrast:"\u062A\u0628\u0627\u064A\u0646 \u0639\u0627\u0644\u064A",contrastDark:"\u062F\u0627\u0643\u0646",contrastLight:"\u0641\u0627\u062A\u062D",contrastInvert:"\u0645\u0639\u0643\u0648\u0633",darkMode:"\u0627\u0644\u0648\u0636\u0639 \u0627\u0644\u062F\u0627\u0643\u0646",monochrome:"\u062A\u062F\u0631\u062C \u0631\u0645\u0627\u062F\u064A",saturation:"\u062A\u0634\u0628\u0639 \u0627\u0644\u0644\u0648\u0646",textSpacing:"\u062A\u0628\u0627\u0639\u062F \u0627\u0644\u0646\u0635",dyslexiaFont:"\u062E\u0637 \u0639\u0633\u0631 \u0627\u0644\u0642\u0631\u0627\u0621\u0629",hideImages:"\u0625\u062E\u0641\u0627\u0621 \u0627\u0644\u0635\u0648\u0631",colorBlindSim:"\u0645\u062D\u0627\u0643\u0627\u0629 \u0639\u0645\u0649 \u0627\u0644\u0623\u0644\u0648\u0627\u0646",protanopia:"\u0628\u0631\u0648\u062A\u0627\u0646\u0648\u0628\u064A\u0627 (\u0623\u062D\u0645\u0631)",deuteranopia:"\u062F\u064A\u0648\u062A\u064A\u0631\u0627\u0646\u0648\u0628\u064A\u0627 (\u0623\u062E\u0636\u0631)",tritanopia:"\u062A\u0631\u064A\u062A\u0627\u0646\u0648\u0628\u064A\u0627 (\u0623\u0632\u0631\u0642)",keyboardNav:"\u0627\u0644\u062A\u0646\u0642\u0644 \u0628\u0644\u0648\u062D\u0629 \u0627\u0644\u0645\u0641\u0627\u062A\u064A\u062D",focusIndicators:"\u0645\u0624\u0634\u0631\u0627\u062A \u0627\u0644\u062A\u0631\u0643\u064A\u0632",headingStructure:"\u062E\u0631\u064A\u0637\u0629 \u0627\u0644\u0639\u0646\u0627\u0648\u064A\u0646",pageStructure:"\u0647\u064A\u0643\u0644 \u0627\u0644\u0635\u0641\u062D\u0629",readingGuide:"\u062F\u0644\u064A\u0644 \u0627\u0644\u0642\u0631\u0627\u0621\u0629",lineMask:"\u062A\u0631\u0643\u064A\u0632 \u0627\u0644\u0633\u0637\u0631",bigCursor:"\u0645\u0624\u0634\u0631 \u0643\u0628\u064A\u0631",screenReaderPreview:"\u0645\u0639\u0627\u064A\u0646\u0629 \u0642\u0627\u0631\u0626 \u0627\u0644\u0634\u0627\u0634\u0629",linkHighlight:"\u062A\u0645\u064A\u064A\u0632 \u0627\u0644\u0631\u0648\u0627\u0628\u0637",imageAltText:"\u0646\u0635 \u0628\u062F\u064A\u0644 \u0644\u0644\u0635\u0648\u0631",stopAnimations:"\u0625\u064A\u0642\u0627\u0641 \u0627\u0644\u0631\u0633\u0648\u0645 \u0627\u0644\u0645\u062A\u062D\u0631\u0643\u0629",muteSounds:"\u0643\u062A\u0645 \u0627\u0644\u0623\u0635\u0648\u0627\u062A",accessibilityStatement:"\u0628\u064A\u0627\u0646 \u0625\u0645\u0643\u0627\u0646\u064A\u0629 \u0627\u0644\u0648\u0635\u0648\u0644",complianceBadge:"\u0634\u0627\u0631\u0629 \u0627\u0644\u0627\u0645\u062A\u062B\u0627\u0644",generateStatement:"\u0625\u0646\u0634\u0627\u0621 \u0628\u064A\u0627\u0646",generateBadge:"\u0625\u0646\u0634\u0627\u0621 \u0634\u0627\u0631\u0629",language:"\u0627\u0644\u0644\u063A\u0629",on:"\u0645\u0641\u0639\u0651\u0644",off:"\u0645\u0639\u0637\u0651\u0644",openPanel:"\u0641\u062A\u062D \u0642\u0627\u0626\u0645\u0629 \u0625\u0645\u0643\u0627\u0646\u064A\u0629 \u0627\u0644\u0648\u0635\u0648\u0644",closePanel:"\u0625\u063A\u0644\u0627\u0642 \u0642\u0627\u0626\u0645\u0629 \u0625\u0645\u0643\u0627\u0646\u064A\u0629 \u0627\u0644\u0648\u0635\u0648\u0644",jumpTo:"\u0627\u0646\u062A\u0642\u0644 \u0625\u0644\u0649",level:"\u0645\u0633\u062A\u0648\u0649",noHeadings:"\u0644\u0645 \u064A\u062A\u0645 \u0627\u0644\u0639\u062B\u0648\u0631 \u0639\u0644\u0649 \u0639\u0646\u0627\u0648\u064A\u0646",noLandmarks:"\u0644\u0645 \u064A\u062A\u0645 \u0627\u0644\u0639\u062B\u0648\u0631 \u0639\u0644\u0649 \u0645\u0639\u0627\u0644\u0645",main:"\u0631\u0626\u064A\u0633\u064A",header:"\u0627\u0644\u0631\u0623\u0633",footer:"\u0627\u0644\u062A\u0630\u064A\u064A\u0644",nav:"\u0627\u0644\u062A\u0646\u0642\u0644",aside:"\u062C\u0627\u0646\u0628\u064A",form:"\u0646\u0645\u0648\u0630\u062C",search:"\u0628\u062D\u062B",statementTitle:"\u0628\u064A\u0627\u0646 \u0625\u0645\u0643\u0627\u0646\u064A\u0629 \u0627\u0644\u0648\u0635\u0648\u0644",statementIntro:"\u0646\u0633\u0639\u0649 \u062C\u0627\u0647\u062F\u064A\u0646 \u0644\u062C\u0639\u0644 \u0647\u0630\u0627 \u0627\u0644\u0645\u0648\u0642\u0639 \u0645\u062A\u0627\u062D\u064B\u0627 \u0644\u062C\u0645\u064A\u0639 \u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645\u064A\u0646\u060C \u0628\u0645\u0627 \u0641\u064A \u0630\u0644\u0643 \u0627\u0644\u0623\u0634\u062E\u0627\u0635 \u0630\u0648\u064A \u0627\u0644\u0625\u0639\u0627\u0642\u0629\u060C \u0648\u0641\u0642\u064B\u0627 \u0644\u0644\u0645\u0639\u064A\u0627\u0631 \u0627\u0644\u0625\u0633\u0631\u0627\u0626\u064A\u0644\u064A SI 5568 \u0648\u0625\u0631\u0634\u0627\u062F\u0627\u062A WCAG 2.1 \u0645\u0633\u062A\u0648\u0649 AA.",statementCoordinator:"\u0645\u0646\u0633\u0642 \u0625\u0645\u0643\u0627\u0646\u064A\u0629 \u0627\u0644\u0648\u0635\u0648\u0644",statementPhone:"\u0647\u0627\u062A\u0641",statementEmail:"\u0628\u0631\u064A\u062F \u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A",statementLastAudit:"\u062A\u0627\u0631\u064A\u062E \u0622\u062E\u0631 \u0641\u062D\u0635 \u0644\u0625\u0645\u0643\u0627\u0646\u064A\u0629 \u0627\u0644\u0648\u0635\u0648\u0644",statementAccommodations:"\u062A\u0633\u0647\u064A\u0644\u0627\u062A \u0625\u0645\u0643\u0627\u0646\u064A\u0629 \u0627\u0644\u0648\u0635\u0648\u0644 \u0627\u0644\u0645\u0646\u0641\u0630\u0629",copied:"\u062A\u0645 \u0627\u0644\u0646\u0633\u062E \u0625\u0644\u0649 \u0627\u0644\u062D\u0627\u0641\u0638\u0629",embedCode:"\u0643\u0648\u062F \u0627\u0644\u062A\u0636\u0645\u064A\u0646",copyCode:"\u0646\u0633\u062E",badgeCompliant:"\u0645\u062A\u0648\u0627\u0641\u0642",poweredBy:"\u0645\u062F\u0639\u0648\u0645 \u0645\u0646",contrastAndColors:"\u062A\u0639\u062F\u064A\u0644\u0627\u062A \u0627\u0644\u062A\u0628\u0627\u064A\u0646 \u0648\u0627\u0644\u0623\u0644\u0648\u0627\u0646",fontSizeAdjustment:"\u062A\u0639\u062F\u064A\u0644 \u062D\u062C\u0645 \u0627\u0644\u062E\u0637",keyboardNavigation:"\u0627\u0644\u062A\u0646\u0642\u0644 \u0628\u0644\u0648\u062D\u0629 \u0627\u0644\u0645\u0641\u0627\u062A\u064A\u062D",screenReaderCompat:"\u0627\u0644\u062A\u0648\u0627\u0641\u0642 \u0645\u0639 \u0642\u0627\u0631\u0626 \u0627\u0644\u0634\u0627\u0634\u0629",linkHighlighting:"\u062A\u0645\u064A\u064A\u0632 \u0627\u0644\u0631\u0648\u0627\u0628\u0637",animationControl:"\u0627\u0644\u062A\u062D\u0643\u0645 \u0641\u064A \u0627\u0644\u0631\u0633\u0648\u0645 \u0627\u0644\u0645\u062A\u062D\u0631\u0643\u0629",noAltText:"(\u0644\u0627 \u064A\u0648\u062C\u062F \u0646\u0635 \u0628\u062F\u064A\u0644)",ttsHover:"\u0627\u0644\u0642\u0631\u0627\u0621\u0629 \u0639\u0646\u062F \u0627\u0644\u062A\u0645\u0631\u064A\u0631",ttsSelection:"\u0642\u0631\u0627\u0621\u0629 \u0627\u0644\u0646\u0635 \u0627\u0644\u0645\u062D\u062F\u062F",ttsReadPage:"\u0642\u0631\u0627\u0621\u0629 \u0627\u0644\u0635\u0641\u062D\u0629 \u0628\u0635\u0648\u062A \u0639\u0627\u0644\u064D",ttsStop:"\u0625\u064A\u0642\u0627\u0641 \u0627\u0644\u0642\u0631\u0627\u0621\u0629",ttsReading:"\u062C\u0627\u0631\u0650 \u0627\u0644\u0642\u0631\u0627\u0621\u0629...",shortcutPanelToggle:"\u0641\u062A\u062D/\u0625\u063A\u0644\u0627\u0642 \u0642\u0627\u0626\u0645\u0629 \u0625\u0645\u0643\u0627\u0646\u064A\u0629 \u0627\u0644\u0648\u0635\u0648\u0644",keyboardShortcuts:"\u0627\u062E\u062A\u0635\u0627\u0631\u0627\u062A \u0644\u0648\u062D\u0629 \u0627\u0644\u0645\u0641\u0627\u062A\u064A\u062D",stmt_intro:"\u0645\u0642\u062F\u0645\u0629",stmt_intro_p1:"\u0627\u0644\u0625\u0646\u062A\u0631\u0646\u062A \u0645\u0646\u0635\u0629 \u0644\u0644\u062A\u0639\u0628\u064A\u0631 \u0639\u0646 \u0627\u0644\u0630\u0627\u062A \u0648\u0627\u0644\u062A\u0645\u062B\u064A\u0644\u060C \u0648\u0647\u064A \u062A\u0639\u0645\u0644 \u0643\u0641\u0636\u0627\u0621 \u0627\u062C\u062A\u0645\u0627\u0639\u064A \u0648\u0633\u064A\u0627\u0633\u064A \u062D\u064A\u062B \u0646\u062A\u0633\u0648\u0642 \u0648\u0646\u0639\u0645\u0644 \u0648\u0646\u062A\u0648\u0627\u0635\u0644 \u0623\u0643\u062B\u0631 \u0645\u0646 \u0623\u064A \u0648\u0642\u062A \u0645\u0636\u0649.",stmt_intro_p2:"\u0646\u0633\u062A\u062B\u0645\u0631 \u0645\u0648\u0627\u0631\u062F \u0643\u0628\u064A\u0631\u0629 \u0644\u062C\u0639\u0644 \u0647\u0630\u0627 \u0627\u0644\u0645\u0648\u0642\u0639 \u0645\u062A\u0627\u062D\u064B\u0627\u060C \u062D\u062A\u0649 \u064A\u062A\u0645\u0643\u0646 \u0627\u0644\u062C\u0645\u064A\u0639 - \u0628\u0645\u0646 \u0641\u064A\u0647\u0645 \u0630\u0648\u0648 \u0627\u0644\u0625\u0639\u0627\u0642\u0629 - \u0645\u0646 \u0627\u0644\u062A\u0635\u0641\u0647 \u0628\u0633\u0647\u0648\u0644\u0629. \u0645\u0628\u062F\u0639\u0646\u0627 \u0627\u0644\u062A\u0648\u062C\u064A\u0647\u064A \u0647\u0648 \u0627\u0644\u0643\u0631\u0627\u0645\u0629 \u0627\u0644\u0625\u0646\u0633\u0627\u0646\u064A\u0629 \u0648\u0627\u0644\u062D\u0631\u064A\u0629.",stmt_widget:"\u0627\u0633\u062A\u062E\u062F\u0627\u0645 \u0648\u062F\u062C\u0629 \u0625\u0645\u0643\u0627\u0646\u064A\u0629 \u0627\u0644\u0648\u0635\u0648\u0644",stmt_widget_p:"\u064A\u0633\u062A\u062E\u062F\u0645 \u0647\u0630\u0627 \u0627\u0644\u0645\u0648\u0642\u0639 \u0648\u062F\u062C\u0629 \u0625\u0645\u0643\u0627\u0646\u064A\u0629 \u0627\u0644\u0648\u0635\u0648\u0644 OpenNagish \u0644\u0644\u0645\u0633\u0627\u0639\u062F\u0629 \u0641\u064A \u062C\u0639\u0644 \u0627\u0644\u0645\u0648\u0642\u0639 \u0623\u0643\u062B\u0631 \u0633\u0647\u0648\u0644\u0629 \u0644\u0630\u0648\u064A \u0627\u0644\u0625\u0639\u0627\u0642\u0629.",stmt_menu:"\u062F\u0644\u064A\u0644 \u0627\u0644\u0642\u0627\u0626\u0645\u0629",stmt_menu_1:"\u0636\u0628\u0637 \u062D\u062C\u0645 \u0627\u0644\u062E\u0637 \u0644\u0627\u062D\u062A\u064A\u0627\u062C\u0627\u062A \u0627\u0644\u0642\u0631\u0627\u0621\u0629 \u0627\u0644\u0634\u062E\u0635\u064A\u0629",stmt_menu_2:"\u0627\u0644\u062A\u0628\u062F\u064A\u0644 \u0625\u0644\u0649 \u0648\u0636\u0639 \u0627\u0644\u0623\u0644\u0648\u0627\u0646 \u0639\u0627\u0644\u064A\u0629 \u0627\u0644\u062A\u0628\u0627\u064A\u0646",stmt_menu_3:"\u0639\u0643\u0633 \u0627\u0644\u0623\u0644\u0648\u0627\u0646 \u0644\u062A\u0646\u0627\u0633\u0628 \u0627\u0644\u062A\u0641\u0636\u064A\u0644\u0627\u062A \u0627\u0644\u0634\u062E\u0635\u064A\u0629",stmt_menu_4:"\u062A\u0645\u064A\u064A\u0632 \u0627\u0644\u0631\u0648\u0627\u0628\u0637 \u0648\u0627\u0644\u0639\u0646\u0627\u0648\u064A\u0646 \u0644\u062A\u0633\u0647\u064A\u0644 \u0627\u0644\u062A\u0639\u0631\u0641 \u0639\u0644\u064A\u0647\u0627",stmt_menu_5:"\u062A\u0641\u0639\u064A\u0644 \u0648\u0636\u0639 \u0627\u0644\u0642\u0631\u0627\u0621\u0629 \u0627\u0644\u0646\u0638\u064A\u0641 \u0648\u0627\u0644\u0645\u0631\u0643\u0632",stmt_menu_6:"\u0627\u0633\u062A\u062E\u062F\u0627\u0645 \u062F\u0644\u064A\u0644 \u0627\u0644\u0642\u0631\u0627\u0621\u0629 \u0644\u062A\u062A\u0628\u0639 \u0627\u0644\u0646\u0635 \u0641\u064A \u0627\u0644\u0635\u0641\u062D\u0629",stmt_menu_7:"\u062A\u0637\u0628\u064A\u0642 \u062E\u0637 \u0645\u0646\u0627\u0633\u0628 \u0644\u0639\u0633\u0631 \u0627\u0644\u0642\u0631\u0627\u0621\u0629",stmt_menu_8:"\u062A\u062E\u0635\u064A\u0635 \u0645\u0624\u0634\u0631 \u0627\u0644\u0645\u0627\u0648\u0633",stmt_menu_9:"\u0625\u064A\u0642\u0627\u0641 \u0627\u0644\u0631\u0633\u0648\u0645 \u0627\u0644\u0645\u062A\u062D\u0631\u0643\u0629 \u0648\u062A\u0623\u062B\u064A\u0631\u0627\u062A \u0627\u0644\u062D\u0631\u0643\u0629",stmt_shortcuts:"\u0627\u062E\u062A\u0635\u0627\u0631\u0627\u062A \u0644\u0648\u062D\u0629 \u0627\u0644\u0645\u0641\u0627\u062A\u064A\u062D",stmt_sc_esc:"\u0641\u062A\u062D \u0648\u0625\u063A\u0644\u0627\u0642 \u0634\u0631\u064A\u0637 \u0625\u0645\u0643\u0627\u0646\u064A\u0629 \u0627\u0644\u0648\u0635\u0648\u0644",stmt_sc_ctrl_plus:"\u062A\u0643\u0628\u064A\u0631 \u0627\u0644\u0646\u0635 \u0641\u064A \u0627\u0644\u0645\u0648\u0642\u0639",stmt_sc_ctrl_minus:"\u062A\u0635\u063A\u064A\u0631 \u0627\u0644\u0646\u0635 \u0641\u064A \u0627\u0644\u0645\u0648\u0642\u0639",stmt_sc_ctrl_0:"\u0625\u0639\u0627\u062F\u0629 \u0627\u0644\u0645\u0648\u0642\u0639 \u0625\u0644\u0649 \u062D\u062C\u0645\u0647 \u0627\u0644\u0623\u0635\u0644\u064A",stmt_sc_space:"\u0627\u0644\u062A\u0645\u0631\u064A\u0631 \u0644\u0623\u0633\u0641\u0644 \u0641\u064A \u0627\u0644\u0635\u0641\u062D\u0629",stmt_sc_f11:"\u062A\u0628\u062F\u064A\u0644 \u0645\u0644\u0621 \u0627\u0644\u0634\u0627\u0634\u0629",stmt_clarify:"\u0627\u0644\u062A\u0632\u0627\u0645\u0646\u0627",stmt_clarify_p1:"\u0646\u0644\u062A\u0632\u0645 \u0628\u062C\u0639\u0644 \u0645\u0648\u0642\u0639\u0646\u0627 \u0645\u062A\u0627\u062D\u064B\u0627 \u0644\u0644\u062C\u0645\u064A\u0639 \u0628\u063A\u0636 \u0627\u0644\u0646\u0638\u0631 \u0639\u0646 \u0642\u062F\u0631\u0627\u062A\u0647\u0645. \u0633\u062A\u062C\u062F\u0648\u0646 \u0647\u0646\u0627 \u0623\u062F\u0648\u0627\u062A \u0645\u0635\u0645\u0645\u0629 \u0644\u062A\u0644\u0628\u064A\u0629 \u0645\u062C\u0645\u0648\u0639\u0629 \u0645\u0646 \u0627\u0644\u0627\u062D\u062A\u064A\u0627\u062C\u0627\u062A.",stmt_clarify_p2:"\u0642\u062F \u0644\u0627 \u062A\u0643\u0648\u0646 \u0628\u0639\u0636 \u0627\u0644\u0639\u0646\u0627\u0635\u0631 \u0645\u062A\u0627\u062D\u0629 \u0628\u0627\u0644\u0643\u0627\u0645\u0644 \u0644\u0623\u0646\u0647\u0627 \u0644\u0645 \u064A\u062A\u0645 \u062A\u062D\u062F\u064A\u062B\u0647\u0627 \u0628\u0639\u062F \u0623\u0648 \u0644\u0623\u0646 \u0627\u0644\u062D\u0644 \u0627\u0644\u0645\u0646\u0627\u0633\u0628 \u063A\u064A\u0631 \u0645\u062A\u0648\u0641\u0631 \u062D\u062A\u0649 \u0627\u0644\u0622\u0646. \u0648\u0645\u0639 \u0630\u0644\u0643\u060C \u0646\u0648\u0627\u0635\u0644 \u0628\u0630\u0644 \u0643\u0644 \u062C\u0647\u062F \u0645\u0639\u0642\u0648\u0644 \u0644\u062A\u062D\u0633\u064A\u0646 \u0625\u0645\u0643\u0627\u0646\u064A\u0629 \u0627\u0644\u0648\u0635\u0648\u0644 \u0625\u0644\u0649 \u0645\u0633\u062A\u0648\u0649 \u0639\u0627\u0644\u064D.",stmt_clarify_p3:"\u0625\u0630\u0627 \u0648\u0627\u062C\u0647\u062A\u0645 \u0623\u064A \u0635\u0639\u0648\u0628\u0629 \u0641\u064A \u062A\u0635\u0641\u062D \u0627\u0644\u0645\u0648\u0642\u0639 \u0623\u0648 \u0639\u0631\u0636 \u0645\u062D\u062A\u0648\u0627\u0647\u060C \u0646\u0639\u062A\u0630\u0631 \u0648\u0646\u0642\u062F\u0631 \u0644\u0648 \u0623\u0648\u0644\u064A\u062A\u0645 \u0627\u0647\u062A\u0645\u0627\u0645\u0646\u0627 \u0644\u0630\u0644\u0643.",stmt_custom:"\u0628\u064A\u0627\u0646 \u0625\u0636\u0627\u0641\u064A \u0645\u0646 \u0627\u0644\u0645\u0648\u0642\u0639",kb_nav_title:"\u0645\u0641\u0627\u062A\u064A\u062D \u0627\u0644\u062A\u0646\u0642\u0644:",kb_nav_tab:"\u0627\u0644\u0627\u0646\u062A\u0642\u0627\u0644 \u0625\u0644\u0649 \u0627\u0644\u0639\u0646\u0635\u0631 \u0627\u0644\u062A\u0627\u0644\u064A",kb_nav_shift_tab:"\u0627\u0644\u0627\u0646\u062A\u0642\u0627\u0644 \u0625\u0644\u0649 \u0627\u0644\u0639\u0646\u0635\u0631 \u0627\u0644\u0633\u0627\u0628\u0642",kb_nav_enter:"\u062A\u0641\u0639\u064A\u0644 \u0627\u0644\u0639\u0646\u0635\u0631 \u0627\u0644\u0645\u062D\u062F\u062F",kb_nav_esc:"\u0625\u063A\u0644\u0627\u0642 \u0627\u0644\u0642\u0648\u0627\u0626\u0645 \u0627\u0644\u0645\u0641\u062A\u0648\u062D\u0629",kb_nav_arrows:"\u0627\u0644\u062A\u0646\u0642\u0644 \u062F\u0627\u062E\u0644 \u0627\u0644\u0642\u0648\u0627\u0626\u0645",kb_acc_title:"\u0627\u062E\u062A\u0635\u0627\u0631\u0627\u062A \u0625\u0645\u0643\u0627\u0646\u064A\u0629 \u0627\u0644\u0648\u0635\u0648\u0644:",kb_acc_plus:"\u062A\u0643\u0628\u064A\u0631 \u0627\u0644\u0646\u0635",kb_acc_minus:"\u062A\u0635\u063A\u064A\u0631 \u0627\u0644\u0646\u0635",kb_acc_reset:"\u0625\u0639\u0627\u062F\u0629 \u062A\u0639\u064A\u064A\u0646 \u062D\u062C\u0645 \u0627\u0644\u0646\u0635",modal_statement:"\u0628\u064A\u0627\u0646 \u0625\u0645\u0643\u0627\u0646\u064A\u0629 \u0627\u0644\u0648\u0635\u0648\u0644",modal_keyboard:"\u0627\u0644\u062A\u0646\u0642\u0644 \u0628\u0644\u0648\u062D\u0629 \u0627\u0644\u0645\u0641\u0627\u062A\u064A\u062D"},ru:{dir:"ltr",panelTitle:"\u0414\u043E\u0441\u0442\u0443\u043F\u043D\u043E\u0441\u0442\u044C",close:"\u0417\u0430\u043A\u0440\u044B\u0442\u044C",resetAll:"\u0421\u0431\u0440\u043E\u0441\u0438\u0442\u044C \u0432\u0441\u0451",categoryVision:"\u0412\u0438\u0434 \u0438 \u0434\u0438\u0441\u043F\u043B\u0435\u0439",categoryNavigation:"\u041D\u0430\u0432\u0438\u0433\u0430\u0446\u0438\u044F \u0438 \u0447\u0442\u0435\u043D\u0438\u0435",categoryMedia:"\u041C\u0435\u0434\u0438\u0430 \u0438 \u043A\u043E\u043D\u0442\u0435\u043D\u0442",categoryCompliance:"\u0421\u043E\u043E\u0442\u0432\u0435\u0442\u0441\u0442\u0432\u0438\u0435 \u0438 \u0438\u043D\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u044F",fontSize:"\u0420\u0430\u0437\u043C\u0435\u0440 \u0448\u0440\u0438\u0444\u0442\u0430",fontSizeIncrease:"\u0423\u0432\u0435\u043B\u0438\u0447\u0438\u0442\u044C",fontSizeDecrease:"\u0423\u043C\u0435\u043D\u044C\u0448\u0438\u0442\u044C",fontSizeReset:"\u0421\u0431\u0440\u043E\u0441",highContrast:"\u0412\u044B\u0441\u043E\u043A\u0430\u044F \u043A\u043E\u043D\u0442\u0440\u0430\u0441\u0442\u043D\u043E\u0441\u0442\u044C",contrastDark:"\u0422\u0451\u043C\u043D\u044B\u0439",contrastLight:"\u0421\u0432\u0435\u0442\u043B\u044B\u0439",contrastInvert:"\u0418\u043D\u0432\u0435\u0440\u0441\u0438\u044F",darkMode:"\u0422\u0451\u043C\u043D\u044B\u0439 \u0440\u0435\u0436\u0438\u043C",monochrome:"\u041E\u0442\u0442\u0435\u043D\u043A\u0438 \u0441\u0435\u0440\u043E\u0433\u043E",saturation:"\u041D\u0430\u0441\u044B\u0449\u0435\u043D\u043D\u043E\u0441\u0442\u044C \u0446\u0432\u0435\u0442\u0430",textSpacing:"\u0418\u043D\u0442\u0435\u0440\u0432\u0430\u043B\u044B \u0442\u0435\u043A\u0441\u0442\u0430",dyslexiaFont:"\u0428\u0440\u0438\u0444\u0442 \u0434\u043B\u044F \u0434\u0438\u0441\u043B\u0435\u043A\u0441\u0438\u0438",hideImages:"\u0421\u043A\u0440\u044B\u0442\u044C \u0438\u0437\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u0438\u044F",colorBlindSim:"\u0421\u0438\u043C\u0443\u043B\u044F\u0446\u0438\u044F \u0434\u0430\u043B\u044C\u0442\u043E\u043D\u0438\u0437\u043C\u0430",protanopia:"\u041F\u0440\u043E\u0442\u0430\u043D\u043E\u043F\u0438\u044F (\u043A\u0440\u0430\u0441\u043D\u044B\u0439)",deuteranopia:"\u0414\u0435\u0439\u0442\u0435\u0440\u0430\u043D\u043E\u043F\u0438\u044F (\u0437\u0435\u043B\u0451\u043D\u044B\u0439)",tritanopia:"\u0422\u0440\u0438\u0442\u0430\u043D\u043E\u043F\u0438\u044F (\u0441\u0438\u043D\u0438\u0439)",keyboardNav:"\u041D\u0430\u0432\u0438\u0433\u0430\u0446\u0438\u044F \u0441 \u043A\u043B\u0430\u0432\u0438\u0430\u0442\u0443\u0440\u044B",focusIndicators:"\u0418\u043D\u0434\u0438\u043A\u0430\u0442\u043E\u0440\u044B \u0444\u043E\u043A\u0443\u0441\u0430",headingStructure:"\u041A\u0430\u0440\u0442\u0430 \u0437\u0430\u0433\u043E\u043B\u043E\u0432\u043A\u043E\u0432",pageStructure:"\u0421\u0442\u0440\u0443\u043A\u0442\u0443\u0440\u0430 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B",readingGuide:"\u041B\u0438\u043D\u0435\u0439\u043A\u0430 \u0447\u0442\u0435\u043D\u0438\u044F",lineMask:"\u0424\u043E\u043A\u0443\u0441 \u043D\u0430 \u0441\u0442\u0440\u043E\u043A\u0435",bigCursor:"\u0411\u043E\u043B\u044C\u0448\u043E\u0439 \u043A\u0443\u0440\u0441\u043E\u0440",screenReaderPreview:"\u041F\u0440\u0435\u0434\u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440 \u0434\u043B\u044F \u0447\u0442\u0435\u0446\u0430 \u044D\u043A\u0440\u0430\u043D\u0430",linkHighlight:"\u0412\u044B\u0434\u0435\u043B\u0438\u0442\u044C \u0441\u0441\u044B\u043B\u043A\u0438",imageAltText:"\u0410\u043B\u044C\u0442-\u0442\u0435\u043A\u0441\u0442 \u0438\u0437\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u0438\u0439",stopAnimations:"\u041E\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C \u0430\u043D\u0438\u043C\u0430\u0446\u0438\u0438",muteSounds:"\u041E\u0442\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0437\u0432\u0443\u043A\u0438",accessibilityStatement:"\u0414\u0435\u043A\u043B\u0430\u0440\u0430\u0446\u0438\u044F \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E\u0441\u0442\u0438",complianceBadge:"\u0417\u043D\u0430\u0447\u043E\u043A \u0441\u043E\u043E\u0442\u0432\u0435\u0442\u0441\u0442\u0432\u0438\u044F",generateStatement:"\u0421\u043E\u0437\u0434\u0430\u0442\u044C \u0434\u0435\u043A\u043B\u0430\u0440\u0430\u0446\u0438\u044E",generateBadge:"\u0421\u043E\u0437\u0434\u0430\u0442\u044C \u0437\u043D\u0430\u0447\u043E\u043A",language:"\u042F\u0437\u044B\u043A",on:"\u0412\u043A\u043B",off:"\u0412\u044B\u043A\u043B",openPanel:"\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u043C\u0435\u043D\u044E \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E\u0441\u0442\u0438",closePanel:"\u0417\u0430\u043A\u0440\u044B\u0442\u044C \u043C\u0435\u043D\u044E \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E\u0441\u0442\u0438",jumpTo:"\u041F\u0435\u0440\u0435\u0439\u0442\u0438 \u043A",level:"\u0423\u0440\u043E\u0432\u0435\u043D\u044C",noHeadings:"\u0417\u0430\u0433\u043E\u043B\u043E\u0432\u043A\u0438 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u044B",noLandmarks:"\u041E\u0440\u0438\u0435\u043D\u0442\u0438\u0440\u044B \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u044B",main:"\u041E\u0441\u043D\u043E\u0432\u043D\u043E\u0439",header:"\u0428\u0430\u043F\u043A\u0430",footer:"\u041F\u043E\u0434\u0432\u0430\u043B",nav:"\u041D\u0430\u0432\u0438\u0433\u0430\u0446\u0438\u044F",aside:"\u0411\u043E\u043A\u043E\u0432\u043E\u0439",form:"\u0424\u043E\u0440\u043C\u0430",search:"\u041F\u043E\u0438\u0441\u043A",statementTitle:"\u0414\u0435\u043A\u043B\u0430\u0440\u0430\u0446\u0438\u044F \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E\u0441\u0442\u0438",statementIntro:"\u041C\u044B \u0441\u0442\u0440\u0435\u043C\u0438\u043C\u0441\u044F \u0441\u0434\u0435\u043B\u0430\u0442\u044C \u044D\u0442\u043E\u0442 \u0441\u0430\u0439\u0442 \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u044B\u043C \u0434\u043B\u044F \u0432\u0441\u0435\u0445 \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u0435\u0439, \u0432\u043A\u043B\u044E\u0447\u0430\u044F \u043B\u044E\u0434\u0435\u0439 \u0441 \u043E\u0433\u0440\u0430\u043D\u0438\u0447\u0435\u043D\u043D\u044B\u043C\u0438 \u0432\u043E\u0437\u043C\u043E\u0436\u043D\u043E\u0441\u0442\u044F\u043C\u0438, \u0432 \u0441\u043E\u043E\u0442\u0432\u0435\u0442\u0441\u0442\u0432\u0438\u0438 \u0441 \u0438\u0437\u0440\u0430\u0438\u043B\u044C\u0441\u043A\u0438\u043C \u0441\u0442\u0430\u043D\u0434\u0430\u0440\u0442\u043E\u043C SI 5568 \u0438 \u0440\u0435\u043A\u043E\u043C\u0435\u043D\u0434\u0430\u0446\u0438\u044F\u043C\u0438 WCAG 2.1 \u0443\u0440\u043E\u0432\u043D\u044F AA.",statementCoordinator:"\u041A\u043E\u043E\u0440\u0434\u0438\u043D\u0430\u0442\u043E\u0440 \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E\u0441\u0442\u0438",statementPhone:"\u0422\u0435\u043B\u0435\u0444\u043E\u043D",statementEmail:"\u042D\u043B. \u043F\u043E\u0447\u0442\u0430",statementLastAudit:"\u0414\u0430\u0442\u0430 \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0435\u0433\u043E \u0430\u0443\u0434\u0438\u0442\u0430 \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E\u0441\u0442\u0438",statementAccommodations:"\u0412\u044B\u043F\u043E\u043B\u043D\u0435\u043D\u043D\u044B\u0435 \u0430\u0434\u0430\u043F\u0442\u0430\u0446\u0438\u0438 \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E\u0441\u0442\u0438",copied:"\u0421\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D\u043E \u0432 \u0431\u0443\u0444\u0435\u0440 \u043E\u0431\u043C\u0435\u043D\u0430",embedCode:"\u041A\u043E\u0434 \u0434\u043B\u044F \u0432\u0441\u0442\u0430\u0432\u043A\u0438",copyCode:"\u041A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C",badgeCompliant:"\u0421\u043E\u043E\u0442\u0432\u0435\u0442\u0441\u0442\u0432\u0443\u0435\u0442",poweredBy:"\u0420\u0430\u0431\u043E\u0442\u0430\u0435\u0442 \u043D\u0430",contrastAndColors:"\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0430 \u043A\u043E\u043D\u0442\u0440\u0430\u0441\u0442\u043D\u043E\u0441\u0442\u0438 \u0438 \u0446\u0432\u0435\u0442\u043E\u0432",fontSizeAdjustment:"\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0430 \u0440\u0430\u0437\u043C\u0435\u0440\u0430 \u0448\u0440\u0438\u0444\u0442\u0430",keyboardNavigation:"\u041D\u0430\u0432\u0438\u0433\u0430\u0446\u0438\u044F \u0441 \u043A\u043B\u0430\u0432\u0438\u0430\u0442\u0443\u0440\u044B",screenReaderCompat:"\u0421\u043E\u0432\u043C\u0435\u0441\u0442\u0438\u043C\u043E\u0441\u0442\u044C \u0441 \u043F\u0440\u043E\u0433\u0440\u0430\u043C\u043C\u0430\u043C\u0438 \u0447\u0442\u0435\u043D\u0438\u044F \u044D\u043A\u0440\u0430\u043D\u0430",linkHighlighting:"\u0412\u044B\u0434\u0435\u043B\u0435\u043D\u0438\u0435 \u0441\u0441\u044B\u043B\u043E\u043A",animationControl:"\u0423\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435 \u0430\u043D\u0438\u043C\u0430\u0446\u0438\u044F\u043C\u0438",noAltText:"(\u043D\u0435\u0442 \u0430\u043B\u044C\u0442-\u0442\u0435\u043A\u0441\u0442\u0430)",ttsHover:"\u041E\u0437\u0432\u0443\u0447\u043A\u0430 \u043F\u0440\u0438 \u043D\u0430\u0432\u0435\u0434\u0435\u043D\u0438\u0438",ttsSelection:"\u041E\u0437\u0432\u0443\u0447\u043A\u0430 \u0432\u044B\u0434\u0435\u043B\u0435\u043D\u043D\u043E\u0433\u043E \u0442\u0435\u043A\u0441\u0442\u0430",ttsReadPage:"\u041E\u0437\u0432\u0443\u0447\u0438\u0442\u044C \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443",ttsStop:"\u041E\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C \u043E\u0437\u0432\u0443\u0447\u043A\u0443",ttsReading:"\u0427\u0438\u0442\u0430\u044E...",shortcutPanelToggle:"\u041E\u0442\u043A\u0440\u044B\u0442\u044C/\u0437\u0430\u043A\u0440\u044B\u0442\u044C \u043C\u0435\u043D\u044E \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E\u0441\u0442\u0438",keyboardShortcuts:"\u0413\u043E\u0440\u044F\u0447\u0438\u0435 \u043A\u043B\u0430\u0432\u0438\u0448\u0438",stmt_intro:"\u0412\u0432\u0435\u0434\u0435\u043D\u0438\u0435",stmt_intro_p1:"\u0418\u043D\u0442\u0435\u0440\u043D\u0435\u0442 \u0441\u043B\u0443\u0436\u0438\u0442 \u043F\u0440\u043E\u0441\u0442\u0440\u0430\u043D\u0441\u0442\u0432\u043E\u043C \u0434\u043B\u044F \u0441\u0430\u043C\u043E\u0432\u044B\u0440\u0430\u0436\u0435\u043D\u0438\u044F \u0438 \u043F\u0440\u0435\u0434\u0441\u0442\u0430\u0432\u043B\u0435\u043D\u0438\u044F \u0438\u043D\u0442\u0435\u0440\u0435\u0441\u043E\u0432. \u0421\u0435\u0433\u043E\u0434\u043D\u044F \u0432 \u0441\u0435\u0442\u0438 \u043C\u044B \u043F\u043E\u043A\u0443\u043F\u0430\u0435\u043C \u0438 \u043F\u0440\u043E\u0434\u0430\u0451\u043C, \u0440\u0430\u0431\u043E\u0442\u0430\u0435\u043C \u0438 \u043E\u0431\u0449\u0430\u0435\u043C\u0441\u044F \u043A\u0430\u043A \u043D\u0438\u043A\u043E\u0433\u0434\u0430 \u043F\u0440\u0435\u0436\u0434\u0435.",stmt_intro_p2:"\u041C\u044B \u0432\u043A\u043B\u0430\u0434\u044B\u0432\u0430\u0435\u043C \u0437\u043D\u0430\u0447\u0438\u0442\u0435\u043B\u044C\u043D\u044B\u0435 \u0441\u0440\u0435\u0434\u0441\u0442\u0432\u0430 \u0432 \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E\u0441\u0442\u044C \u044D\u0442\u043E\u0433\u043E \u0441\u0430\u0439\u0442\u0430, \u0447\u0442\u043E\u0431\u044B \u0438\u043C \u043C\u043E\u0433\u043B\u0438 \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u044C\u0441\u044F \u0432\u0441\u0435 \u043F\u043E\u0441\u0435\u0442\u0438\u0442\u0435\u043B\u0438, \u0432 \u0442\u043E\u043C \u0447\u0438\u0441\u043B\u0435 \u043B\u044E\u0434\u0438 \u0441 \u043E\u0433\u0440\u0430\u043D\u0438\u0447\u0435\u043D\u043D\u044B\u043C\u0438 \u0432\u043E\u0437\u043C\u043E\u0436\u043D\u043E\u0441\u0442\u044F\u043C\u0438. \u041C\u044B \u0440\u0443\u043A\u043E\u0432\u043E\u0434\u0441\u0442\u0432\u0443\u0435\u043C\u0441\u044F \u043F\u0440\u0438\u043D\u0446\u0438\u043F\u0430\u043C\u0438 \u0447\u0435\u043B\u043E\u0432\u0435\u0447\u0435\u0441\u043A\u043E\u0433\u043E \u0434\u043E\u0441\u0442\u043E\u0438\u043D\u0441\u0442\u0432\u0430 \u0438 \u0441\u0432\u043E\u0431\u043E\u0434\u044B.",stmt_widget:"\u0412\u0438\u0434\u0436\u0435\u0442 \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E\u0441\u0442\u0438",stmt_widget_p:"\u041D\u0430 \u044D\u0442\u043E\u043C \u0441\u0430\u0439\u0442\u0435 \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D \u0432\u0438\u0434\u0436\u0435\u0442 \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E\u0441\u0442\u0438 OpenNagish, \u043A\u043E\u0442\u043E\u0440\u044B\u0439 \u043F\u043E\u043C\u043E\u0433\u0430\u0435\u0442 \u0441\u0434\u0435\u043B\u0430\u0442\u044C \u0440\u0435\u0441\u0443\u0440\u0441 \u0443\u0434\u043E\u0431\u043D\u0435\u0435 \u0434\u043B\u044F \u043B\u044E\u0434\u0435\u0439 \u0441 \u043E\u0433\u0440\u0430\u043D\u0438\u0447\u0435\u043D\u043D\u044B\u043C\u0438 \u0432\u043E\u0437\u043C\u043E\u0436\u043D\u043E\u0441\u0442\u044F\u043C\u0438.",stmt_menu:"\u0421\u043F\u0440\u0430\u0432\u043A\u0430 \u043F\u043E \u043C\u0435\u043D\u044E",stmt_menu_1:"\u0418\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u0435 \u0440\u0430\u0437\u043C\u0435\u0440\u0430 \u0448\u0440\u0438\u0444\u0442\u0430 \u043F\u043E\u0434 \u0432\u0430\u0448\u0438 \u043F\u043E\u0442\u0440\u0435\u0431\u043D\u043E\u0441\u0442\u0438",stmt_menu_2:"\u0412\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435 \u0440\u0435\u0436\u0438\u043C\u0430 \u0432\u044B\u0441\u043E\u043A\u043E\u0439 \u043A\u043E\u043D\u0442\u0440\u0430\u0441\u0442\u043D\u043E\u0441\u0442\u0438",stmt_menu_3:"\u0418\u043D\u0432\u0435\u0440\u0441\u0438\u044F \u0446\u0432\u0435\u0442\u043E\u0432 \u043F\u043E \u043B\u0438\u0447\u043D\u044B\u043C \u043F\u0440\u0435\u0434\u043F\u043E\u0447\u0442\u0435\u043D\u0438\u044F\u043C",stmt_menu_4:"\u0412\u044B\u0434\u0435\u043B\u0435\u043D\u0438\u0435 \u0441\u0441\u044B\u043B\u043E\u043A \u0438 \u0437\u0430\u0433\u043E\u043B\u043E\u0432\u043A\u043E\u0432 \u0434\u043B\u044F \u0443\u0434\u043E\u0431\u0441\u0442\u0432\u0430 \u0432\u043E\u0441\u043F\u0440\u0438\u044F\u0442\u0438\u044F",stmt_menu_5:"\u0420\u0435\u0436\u0438\u043C \u0447\u0442\u0435\u043D\u0438\u044F \u0431\u0435\u0437 \u043B\u0438\u0448\u043D\u0438\u0445 \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u043E\u0432",stmt_menu_6:"\u041B\u0438\u043D\u0435\u0439\u043A\u0430 \u0434\u043B\u044F \u0441\u043E\u043F\u0440\u043E\u0432\u043E\u0436\u0434\u0435\u043D\u0438\u044F \u0442\u0435\u043A\u0441\u0442\u0430 \u043F\u0440\u0438 \u0447\u0442\u0435\u043D\u0438\u0438",stmt_menu_7:"\u0428\u0440\u0438\u0444\u0442, \u0443\u0434\u043E\u0431\u043D\u044B\u0439 \u043F\u0440\u0438 \u0434\u0438\u0441\u043B\u0435\u043A\u0441\u0438\u0438",stmt_menu_8:"\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0430 \u0443\u043A\u0430\u0437\u0430\u0442\u0435\u043B\u044F \u043C\u044B\u0448\u0438",stmt_menu_9:"\u041E\u0442\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435 \u0430\u043D\u0438\u043C\u0430\u0446\u0438\u0438 \u0438 \u0434\u0432\u0438\u0436\u0443\u0449\u0438\u0445\u0441\u044F \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u043E\u0432",stmt_shortcuts:"\u0421\u043E\u0447\u0435\u0442\u0430\u043D\u0438\u044F \u043A\u043B\u0430\u0432\u0438\u0448",stmt_sc_esc:"\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0438 \u0437\u0430\u043A\u0440\u044B\u0442\u044C \u043F\u0430\u043D\u0435\u043B\u044C \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E\u0441\u0442\u0438",stmt_sc_ctrl_plus:"\u0423\u0432\u0435\u043B\u0438\u0447\u0438\u0442\u044C \u0440\u0430\u0437\u043C\u0435\u0440 \u0442\u0435\u043A\u0441\u0442\u0430 \u043D\u0430 \u0441\u0430\u0439\u0442\u0435",stmt_sc_ctrl_minus:"\u0423\u043C\u0435\u043D\u044C\u0448\u0438\u0442\u044C \u0440\u0430\u0437\u043C\u0435\u0440 \u0442\u0435\u043A\u0441\u0442\u0430 \u043D\u0430 \u0441\u0430\u0439\u0442\u0435",stmt_sc_ctrl_0:"\u0412\u0435\u0440\u043D\u0443\u0442\u044C \u0438\u0441\u0445\u043E\u0434\u043D\u044B\u0439 \u0440\u0430\u0437\u043C\u0435\u0440 \u0442\u0435\u043A\u0441\u0442\u0430",stmt_sc_space:"\u041F\u0440\u043E\u043A\u0440\u0443\u0442\u0438\u0442\u044C \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443 \u0432\u043D\u0438\u0437",stmt_sc_f11:"\u041F\u043E\u043B\u043D\u043E\u044D\u043A\u0440\u0430\u043D\u043D\u044B\u0439 \u0440\u0435\u0436\u0438\u043C",stmt_clarify:"\u041D\u0430\u0448\u0438 \u043E\u0431\u044F\u0437\u0430\u0442\u0435\u043B\u044C\u0441\u0442\u0432\u0430",stmt_clarify_p1:"\u041C\u044B \u0441\u0442\u0440\u0435\u043C\u0438\u043C\u0441\u044F \u0441\u0434\u0435\u043B\u0430\u0442\u044C \u0441\u0430\u0439\u0442 \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u044B\u043C \u0434\u043B\u044F \u0432\u0441\u0435\u0445 \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u0435\u0439, \u043D\u0435\u0437\u0430\u0432\u0438\u0441\u0438\u043C\u043E \u043E\u0442 \u0438\u0445 \u0432\u043E\u0437\u043C\u043E\u0436\u043D\u043E\u0441\u0442\u0435\u0439. \u0417\u0434\u0435\u0441\u044C \u0432\u044B \u043D\u0430\u0439\u0434\u0451\u0442\u0435 \u0438\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442\u044B, \u043F\u043E\u0434\u043E\u0431\u0440\u0430\u043D\u043D\u044B\u0435 \u0441 \u0443\u0447\u0451\u0442\u043E\u043C \u0440\u0430\u0437\u043D\u044B\u0445 \u043F\u043E\u0442\u0440\u0435\u0431\u043D\u043E\u0441\u0442\u0435\u0439.",stmt_clarify_p2:"\u041E\u0442\u0434\u0435\u043B\u044C\u043D\u044B\u0435 \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u044B \u0441\u0430\u0439\u0442\u0430 \u043C\u043E\u0433\u0443\u0442 \u0431\u044B\u0442\u044C \u0435\u0449\u0451 \u043D\u0435 \u043F\u043E\u043B\u043D\u043E\u0441\u0442\u044C\u044E \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u044B: \u043E\u043D\u0438 \u043E\u0436\u0438\u0434\u0430\u044E\u0442 \u0434\u043E\u0440\u0430\u0431\u043E\u0442\u043A\u0438 \u0438\u043B\u0438 \u0434\u043B\u044F \u043D\u0438\u0445 \u043F\u043E\u043A\u0430 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u043E \u043F\u043E\u0434\u0445\u043E\u0434\u044F\u0449\u0435\u0435 \u0440\u0435\u0448\u0435\u043D\u0438\u0435. \u0422\u0435\u043C \u043D\u0435 \u043C\u0435\u043D\u0435\u0435 \u043C\u044B \u043F\u0440\u043E\u0434\u043E\u043B\u0436\u0430\u0435\u043C \u043F\u0440\u0438\u043B\u0430\u0433\u0430\u0442\u044C \u0432\u0441\u0435 \u0440\u0430\u0437\u0443\u043C\u043D\u044B\u0435 \u0443\u0441\u0438\u043B\u0438\u044F, \u0447\u0442\u043E\u0431\u044B \u043F\u043E\u0432\u044B\u0448\u0430\u0442\u044C \u0443\u0440\u043E\u0432\u0435\u043D\u044C \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E\u0441\u0442\u0438.",stmt_clarify_p3:"\u0415\u0441\u043B\u0438 \u0432\u0430\u043C \u043D\u0435\u0443\u0434\u043E\u0431\u043D\u043E \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u044C\u0441\u044F \u0441\u0430\u0439\u0442\u043E\u043C \u0438\u043B\u0438 \u043F\u0440\u043E\u0441\u043C\u0430\u0442\u0440\u0438\u0432\u0430\u0442\u044C \u0435\u0433\u043E \u0441\u043E\u0434\u0435\u0440\u0436\u0438\u043C\u043E\u0435, \u043F\u0440\u0438\u043D\u043E\u0441\u0438\u043C \u0438\u0437\u0432\u0438\u043D\u0435\u043D\u0438\u044F \u0438 \u0431\u0443\u0434\u0435\u043C \u043F\u0440\u0438\u0437\u043D\u0430\u0442\u0435\u043B\u044C\u043D\u044B, \u0435\u0441\u043B\u0438 \u0432\u044B \u0441\u043E\u043E\u0431\u0449\u0438\u0442\u0435 \u043D\u0430\u043C \u043E\u0431 \u044D\u0442\u043E\u043C.",stmt_custom:"\u0414\u043E\u043F\u043E\u043B\u043D\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0435 \u0437\u0430\u044F\u0432\u043B\u0435\u043D\u0438\u0435 \u043E\u0442 \u0441\u0430\u0439\u0442\u0430",kb_nav_title:"\u041A\u043B\u0430\u0432\u0438\u0448\u0438 \u043D\u0430\u0432\u0438\u0433\u0430\u0446\u0438\u0438:",kb_nav_tab:"\u041F\u0435\u0440\u0435\u0445\u043E\u0434 \u043A \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0435\u043C\u0443 \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u0443",kb_nav_shift_tab:"\u041F\u0435\u0440\u0435\u0445\u043E\u0434 \u043A \u043F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0435\u043C\u0443 \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u0443",kb_nav_enter:"\u0410\u043A\u0442\u0438\u0432\u0430\u0446\u0438\u044F \u0432\u044B\u0431\u0440\u0430\u043D\u043D\u043E\u0433\u043E \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u0430",kb_nav_esc:"\u0417\u0430\u043A\u0440\u044B\u0442\u0438\u0435 \u043E\u0442\u043A\u0440\u044B\u0442\u044B\u0445 \u043C\u0435\u043D\u044E \u0438 \u043E\u043A\u043E\u043D",kb_nav_arrows:"\u041D\u0430\u0432\u0438\u0433\u0430\u0446\u0438\u044F \u043F\u043E \u0441\u043F\u0438\u0441\u043A\u0430\u043C \u0438 \u043C\u0435\u043D\u044E",kb_acc_title:"\u0421\u043E\u0447\u0435\u0442\u0430\u043D\u0438\u044F \u0434\u043B\u044F \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E\u0441\u0442\u0438:",kb_acc_plus:"\u0423\u0432\u0435\u043B\u0438\u0447\u0438\u0442\u044C \u0440\u0430\u0437\u043C\u0435\u0440 \u0442\u0435\u043A\u0441\u0442\u0430",kb_acc_minus:"\u0423\u043C\u0435\u043D\u044C\u0448\u0438\u0442\u044C \u0440\u0430\u0437\u043C\u0435\u0440 \u0442\u0435\u043A\u0441\u0442\u0430",kb_acc_reset:"\u0421\u0431\u0440\u043E\u0441\u0438\u0442\u044C \u0440\u0430\u0437\u043C\u0435\u0440 \u0442\u0435\u043A\u0441\u0442\u0430",modal_statement:"\u0417\u0430\u044F\u0432\u043B\u0435\u043D\u0438\u0435 \u043E \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E\u0441\u0442\u0438",modal_keyboard:"\u041A\u043B\u0430\u0432\u0438\u0430\u0442\u0443\u0440\u043D\u0430\u044F \u043D\u0430\u0432\u0438\u0433\u0430\u0446\u0438\u044F"}},H="he";function St(n){var e;if(n&&n!=="auto"&&S[n])return n;let t=(e=document.documentElement.lang)==null?void 0:e.split("-")[0].toLowerCase();return t&&S[t]?t:"en"}function ht(n){S[n]&&(H=n)}function w(){return H}function a(n){var t;return((t=S[H])==null?void 0:t[n])||S.en[n]||n}function A(){var n;return((n=S[H])==null?void 0:n.dir)||"ltr"}function At(){return Object.keys(S)}var ut="opennagish_prefs",x=null;function I(){if(x)return x;try{let n=localStorage.getItem(ut);x=n?JSON.parse(n):{}}catch(n){x={}}return x}function Et(){try{localStorage.setItem(ut,JSON.stringify(x))}catch(n){}}function mt(n,t){let e=I();return e[n]!==void 0?e[n]:t}function y(n,t){I(),x[n]=t,Et()}function z(n){I(),delete x[n],Et()}function Tt(){x={};try{localStorage.removeItem(ut)}catch(n){}}function pt(){return{...I()}}var ie={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"};function h(n){return typeof n!="string"?"":n.replace(/[&<>"']/g,t=>ie[t])}function P(n,t={},e=[]){let i=document.createElement(n);for(let[o,s]of Object.entries(t))o==="className"?i.className=s:o==="textContent"?i.textContent=s:o==="innerHTML"?i.innerHTML=s:o.startsWith("on")&&typeof s=="function"?i.addEventListener(o.slice(2).toLowerCase(),s):i.setAttribute(o,s);for(let o of e)typeof o=="string"?i.appendChild(document.createTextNode(o)):o&&i.appendChild(o);return i}function p(n,t){let e=document.getElementById(n);if(e)return e.textContent=t,e;let i=document.createElement("style");return i.id=n,i.textContent=t,document.head.appendChild(i),i}function m(n){let t=document.getElementById(n);t&&t.remove()}function k(n,t){let e=t.querySelector(".anid-live-region");e&&(e.textContent="",requestAnimationFrame(()=>{e.textContent=n}))}var oe=-3,ne=5,se=.125,Lt=24,ae=1.15,re='script,style,noscript,template,svg,iframe,canvas,#opennagish-widget,[id^="anid-"]',Ct="anid-font-size-freeze",$t="input,textarea,select",le=n=>[...n.childNodes].some(t=>t.nodeType===3&&t.nodeValue.trim()),R=class{constructor(t){this.ctx=t,this.level=0,this.saved=new Map,this.observer=null,this.timer=null,this._refresh=()=>{clearTimeout(this.timer),this.timer=setTimeout(()=>this.apply(),150)}}setLevel(t){this.level=Math.max(oe,Math.min(ne,t)),y("fontSize",this.level),this.apply()}increase(){this.setLevel(this.level+1)}decrease(){this.setLevel(this.level-1)}reset(){this.setLevel(0)}_restore(){for(let[t,e]of this.saved)for(let[i,[o,s]]of Object.entries(e))o?t.style.setProperty(i,o,s):t.style.removeProperty(i);this.saved.clear()}_collect(){let t=[],e=(i,o)=>{if(i.matches(re))return;let s=getComputedStyle(i),r=o||s.position==="fixed"||s.position==="sticky";(le(i)||i.matches($t))&&t.push({el:i,size:parseFloat(s.fontSize),line:parseFloat(s.lineHeight),pinned:r});for(let d of i.children)e(d,r)};for(let i of document.body.children)e(i,!1);return t}apply(){var t;clearTimeout(this.timer),(t=this.observer)==null||t.disconnect(),p(Ct,"*, *::before, *::after { transition: none !important; }"),this._restore(),this.level!==0&&this._scale(),document.body.offsetHeight,m(Ct),this.level!==0&&this._watch()}_scale(){let t=1+this.level*se;for(let{el:e,size:i,line:o,pinned:s}of this._collect()){let r=s?Math.min(t,ae):t;i>Lt&&(r=1+(r-1)*(Lt/i));let d={},c=(l,u)=>{d[l]=[e.style.getPropertyValue(l),e.style.getPropertyPriority(l)],e.style.setProperty(l,u,"important")};c("font-size",`${(i*r).toFixed(2)}px`),Number.isFinite(o)&&c("line-height",`${(o*r).toFixed(2)}px`),e.matches($t)&&(c("min-width","0"),c("max-width","100%")),this.saved.set(e,d)}}_watch(){this.observer=this.observer||new MutationObserver(this._refresh),this.observer.observe(document.body,{childList:!0,subtree:!0}),window.removeEventListener("resize",this._refresh),window.addEventListener("resize",this._refresh)}enable(){this.apply()}disable(){this.level=0,this.apply(),window.removeEventListener("resize",this._refresh),z("fontSize")}};var ft="anid-contrast",Mt={dark:`
    html { filter: invert(1) hue-rotate(180deg) !important; }
    html img, html video, html canvas, html svg image,
    html [style*="background-image"] {
      filter: invert(1) hue-rotate(180deg) !important;
    }
  `,light:`
    html body { background: #fff !important; color: #000 !important; }
    html body *:not(#opennagish-widget) {
      background-color: #fff !important;
      color: #000 !important;
      border-color: #000 !important;
      box-shadow: none !important;
    }
    html body a { color: #0000EE !important; }
    html body img { opacity: 0.9; }
  `,invert:`
    html { filter: invert(1) !important; }
    html img, html video, html canvas, html svg image {
      filter: invert(1) !important;
    }
  `},B=class{constructor(t){this.ctx=t,this.mode="none"}setMode(t){this.mode=t,t==="none"||!Mt[t]?m(ft):p(ft,Mt[t])}enable(){}disable(){this.mode="none",m(ft)}};var Ht="anid-dark-mode",ce=`
  html body {
    background-color: #1a1a2e !important;
    color: #e0e0e0 !important;
  }
  html body *:not(#opennagish-widget) {
    background-color: transparent !important;
    color: #e0e0e0 !important;
    border-color: #444 !important;
  }
  html body a { color: #90caf9 !important; }
  html body input, html body textarea, html body select {
    background-color: #2d2d44 !important;
    color: #e0e0e0 !important;
    border-color: #555 !important;
  }
  html body button {
    background-color: #2d2d44 !important;
    color: #e0e0e0 !important;
  }
  html body img { opacity: 0.85; }
`,D=class{constructor(t){this.ctx=t,this.active=!1}enable(){this.active||(this.active=!0,p(Ht,ce))}disable(){this.active=!1,m(Ht)}toggle(){this.active?this.disable():this.enable()}};var It="anid-monochrome",de="html { filter: grayscale(100%) !important; }",N=class{constructor(t){this.ctx=t,this.active=!1}enable(){this.active||(this.active=!0,p(It,de))}disable(){this.active=!1,m(It)}toggle(){this.active?this.disable():this.enable()}};var bt="anid-saturation",O=class{constructor(t){this.ctx=t,this.value=100}setValue(t){this.value=t,t===100?m(bt):p(bt,`html { filter: saturate(${t}%) !important; }`)}enable(){this.apply()}apply(){this.value!==100&&this.setValue(this.value)}disable(){this.value=100,m(bt)}};var zt="anid-spacing",he=`
  html body *:not(#opennagish-widget) {
    line-height: 1.8 !important;
    letter-spacing: 0.12em !important;
    word-spacing: 0.16em !important;
  }
  html body p, html body li, html body dd {
    margin-bottom: 1em !important;
  }
`,j=class{constructor(t){this.ctx=t,this.active=!1}enable(){this.active||(this.active=!0,p(zt,he))}disable(){this.active=!1,m(zt)}toggle(){this.active?this.disable():this.enable()}};var Pt="anid-dyslexia-font",ue=`
  @font-face {
    font-family: 'OpenDyslexic';
    src: url('https://cdn.jsdelivr.net/npm/open-dyslexic@1.0.3/woff/OpenDyslexic-Regular.woff') format('woff');
    font-weight: normal;
    font-style: normal;
    font-display: swap;
  }
  @font-face {
    font-family: 'OpenDyslexic';
    src: url('https://cdn.jsdelivr.net/npm/open-dyslexic@1.0.3/woff/OpenDyslexic-Bold.woff') format('woff');
    font-weight: bold;
    font-style: normal;
    font-display: swap;
  }
  html body, html body *:not(#opennagish-widget) {
    font-family: 'OpenDyslexic', sans-serif !important;
  }
`,G=class{constructor(t){this.ctx=t,this.active=!1}enable(){this.active||(this.active=!0,p(Pt,ue))}disable(){this.active=!1,m(Pt)}toggle(){this.active?this.disable():this.enable()}};var Rt="anid-hide-images",me=`
  html.anid-hide-images body img.anid-hidden-img,
  html.anid-hide-images body picture.anid-hidden-img {
    opacity: 0.08 !important;
    filter: blur(10px) !important;
    pointer-events: none !important;
  }
  html.anid-hide-images body .anid-hidden-bg {
    background-image: none !important;
  }
`,Bt="opennagish-widget",pe="anid-reading-guide";function T(n){return n?n.id===Bt||n.id===pe?!0:!!(n.closest&&n.closest("#"+Bt)):!1}function ge(n){if(!n)return{w:0,h:0};let t=n.getBoundingClientRect?n.getBoundingClientRect():{width:0,height:0};return{w:Math.max(n.naturalWidth||0,n.offsetWidth||0,t.width||0,parseInt(n.getAttribute("width"),10)||0),h:Math.max(n.naturalHeight||0,n.offsetHeight||0,t.height||0,parseInt(n.getAttribute("height"),10)||0)}}function Dt(n){if(!n)return!0;let t=n.toLowerCase();return t.startsWith("data:image/svg")||/(?:^|[\\/_-])(?:icon|favicon|sprite|emoji|logo-sm|badge)(?:[\\/_.-]|$)/.test(t)}function fe(n){let t=n.tagName.toLowerCase();if(t!=="img"&&t!=="picture"||T(n))return!1;let e=t==="picture"?n.querySelector("img"):n;if(!e)return!1;let i=ge(e),o=Math.round(i.w),s=Math.round(i.h);if(o>0&&s>0&&o<=36&&s<=36)return!1;let r=e.currentSrc||e.src||"";return Dt(r)&&o<=64&&s<=64?!1:o===0&&s===0?r.length>0&&!Dt(r):n.closest('button, [role="button"], label, input, select, textarea')&&o<=64&&s<=64?!1:n.closest('a, [role="link"]')?!(o<=56&&s<=56):o>36||s>36}function be(n){if(!n||n.nodeType!==1||T(n))return!1;let t=n.tagName.toLowerCase();if(["button","input","select","textarea","label","svg","path","style","script"].includes(t))return!1;let e=(n.getAttribute("role")||"").toLowerCase();if(e==="button"||e==="link"||e==="menuitem"||e==="tab")return!1;if(t==="a"||t==="button"){let d=(n.textContent||"").replace(/\s+/g," ").trim(),c=n.children.length<=1&&n.querySelector("img");if(d.length>0&&!c)return!1}let i="";try{i=window.getComputedStyle(n).backgroundImage||""}catch(d){return!1}if(!i||i==="none"||i.indexOf("url(")===-1)return!1;let o=n.getBoundingClientRect();if(o.width<40||o.height<40||Array.from(n.childNodes).filter(d=>d.nodeType===3).map(d=>(d.textContent||"").trim()).join("").length>1)return!1;let r=n.closest('a, button, [role="button"]');if(r&&r!==n){let d=(r.textContent||"").trim(),c=(n.textContent||"").trim();if(d.length>1&&c.length>1)return!1}return!0}function ye(){document.querySelectorAll("body img, body picture").forEach(n=>{T(n)||n.classList.toggle("anid-hidden-img",fe(n))})}function ve(){document.querySelectorAll("body div, body span, body figure, body section, body article, body a, body li, body header, body main, body aside").forEach(n=>{T(n)||!n.classList.contains("anid-hidden-bg")&&be(n)&&n.classList.add("anid-hidden-bg")})}function q(){ye(),ve()}var yt=null;function Nt(){clearTimeout(yt),yt=setTimeout(q,250)}var K=class{constructor(t){this.ctx=t,this.active=!1,this.observer=null,this._imgLoadHandlers=[]}enable(){this.active||(this.active=!0,p(Rt,me),document.documentElement.classList.add("anid-hide-images"),q(),!this.observer&&document.body&&(this.observer=new MutationObserver(()=>{document.documentElement.classList.contains("anid-hide-images")&&Nt()}),this.observer.observe(document.body,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["src","srcset","style","class","loading"]})),document.querySelectorAll("body img").forEach(t=>{if(!T(t)&&!t.complete){let e=()=>Nt();t.addEventListener("load",e,{once:!0}),t.addEventListener("error",e,{once:!0}),this._imgLoadHandlers.push({img:t,onLoad:e})}}),setTimeout(q,600),setTimeout(q,1500))}disable(){this.active=!1,document.documentElement.classList.remove("anid-hide-images"),m(Rt),this.observer&&(this.observer.disconnect(),this.observer=null),clearTimeout(yt),this._imgLoadHandlers.forEach(({img:t,onLoad:e})=>{t.removeEventListener("load",e),t.removeEventListener("error",e)}),this._imgLoadHandlers=[],document.querySelectorAll(".anid-hidden-img, .anid-hidden-bg").forEach(t=>{t.classList.remove("anid-hidden-img"),t.classList.remove("anid-hidden-bg")})}toggle(){this.active?this.disable():this.enable()}};var Ot="anid-color-blind",vt="anid-color-blind-svg",xe={protanopia:"0.567,0.433,0,0,0 0.558,0.442,0,0,0 0,0.242,0.758,0,0 0,0,0,1,0",deuteranopia:"0.625,0.375,0,0,0 0.7,0.3,0,0,0 0,0.3,0.7,0,0 0,0,0,1,0",tritanopia:"0.95,0.05,0,0,0 0,0.433,0.567,0,0 0,0.475,0.525,0,0 0,0,0,1,0"},F=class{constructor(t){this.ctx=t,this.mode=null}setMode(t){this.mode=t;let e=xe[t];if(!e){this.disable();return}let i=document.getElementById(vt);i||(i=document.createElementNS("http://www.w3.org/2000/svg","svg"),i.id=vt,i.setAttribute("style","position:absolute;width:0;height:0;"),i.innerHTML='<defs><filter id="anid-cb-filter"><feColorMatrix type="matrix" values=""/></filter></defs>',document.body.appendChild(i)),i.querySelector("feColorMatrix").setAttribute("values",e),p(Ot,"html { filter: url(#anid-cb-filter) !important; }"),y("colorBlindMode",t)}enable(){this.mode&&this.setMode(this.mode)}disable(){this.mode=null,m(Ot);let t=document.getElementById(vt);t&&t.remove(),z("colorBlindMode")}toggle(){this.mode?this.disable():this.setMode("protanopia")}};var W=class{constructor(t){this.ctx=t,this.modal=null,this.backdrop=null,this._escHandler=null}show(){this.close();let e=A()==="rtl",i=e?"padding-right: 20px;":"padding-left: 20px;",s=[{key:"Tab",action:"kb_nav_tab"},{key:"Shift + Tab",action:"kb_nav_shift_tab"},{key:"Enter/Space",action:"kb_nav_enter"},{key:"ESC",action:"kb_nav_esc"},{key:"Arrow Keys",action:"kb_nav_arrows"}].filter(l=>{let u=a(l.action);return u&&u!==l.action}).map(l=>{let u=a(l.action);return`<li><strong>${h(l.key)}</strong> - ${h(u)}</li>`}).join(""),d=[{key:"Ctrl + Plus",action:"kb_acc_plus"},{key:"Ctrl + Minus",action:"kb_acc_minus"},{key:"Ctrl + 0",action:"kb_acc_reset"}].filter(l=>{let u=a(l.action);return u&&u!==l.action}).map(l=>{let u=a(l.action);return`<li><strong>${h(l.key)}</strong> - ${h(u)}</li>`}).join(""),c=`
      <div style="line-height:1.6;">
        <p><strong>${h(a("kb_nav_title"))}</strong></p>
        <ul style="margin:12px 0;${i}">${s}</ul>
        <p><strong>${h(a("kb_acc_title"))}</strong></p>
        <ul style="margin:12px 0;${i}">${d}</ul>
      </div>
    `;this._renderModal(a("modal_keyboard")||"Keyboard Navigation",c,e)}_renderModal(t,e,i){this.backdrop=document.createElement("div"),this.backdrop.style.cssText=`
      position: fixed; z-index: 2147483644;
      inset: 0; background: rgba(0,0,0,0.5);
    `,this.backdrop.addEventListener("click",()=>this.close()),this.modal=document.createElement("div"),this.modal.setAttribute("role","dialog"),this.modal.setAttribute("aria-modal","true"),this.modal.setAttribute("aria-label",t),this.modal.style.cssText=`
      position: fixed; z-index: 2147483645;
      top: 50%; left: 50%; transform: translate(-50%, -50%);
      width: 500px; max-width: calc(100vw - 40px); max-height: calc(100vh - 80px);
      background: #fff; border-radius: 16px;
      box-shadow: 0 20px 50px rgba(0,0,0,0.2);
      overflow-y: auto; padding: 24px;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      color: #334155; line-height: 1.7;
      direction: ${i?"rtl":"ltr"};
    `,this.modal.innerHTML=`
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;padding-bottom:12px;border-bottom:1px solid #e2e8f0;">
        <h3 style="font-size:18px;font-weight:600;margin:0;color:#1a202c;">${h(t)}</h3>
        <button type="button" class="anid-modal-close" style="
          width:32px;height:32px;border-radius:50%;cursor:pointer;
          display:flex;align-items:center;justify-content:center;
          font-size:18px;transition:all 0.2s ease;
          background:#f1f5f9;color:#64748b;border:none;
        ">\xD7</button>
      </div>
      <div class="anid-modal-body">${e}</div>
    `,document.body.appendChild(this.backdrop),document.body.appendChild(this.modal),this.modal.querySelector(".anid-modal-close").addEventListener("click",()=>this.close()),this.modal.querySelector(".anid-modal-close").focus(),this._escHandler=o=>{o.key==="Escape"&&this.close()},document.addEventListener("keydown",this._escHandler)}close(){this.modal&&(this.modal.remove(),this.modal=null),this.backdrop&&(this.backdrop.remove(),this.backdrop=null),this._escHandler&&(document.removeEventListener("keydown",this._escHandler),this._escHandler=null)}toggle(){this.modal?this.close():this.show()}enable(){this.show()}disable(){this.close()}};var jt="anid-focus",_e=`
  html body a:focus-visible,
  html body button:focus-visible,
  html body input:focus-visible,
  html body select:focus-visible,
  html body textarea:focus-visible,
  html body [tabindex]:focus-visible {
    outline: 4px solid #ff6f00 !important;
    outline-offset: 3px !important;
    box-shadow: 0 0 0 6px rgba(255,111,0,0.3) !important;
    transition: outline 0.1s ease !important;
  }
`,U=class{constructor(t){this.ctx=t,this.active=!1}enable(){this.active||(this.active=!0,p(jt,_e))}disable(){this.active=!1,m(jt)}toggle(){this.active?this.disable():this.enable()}};var Y=class{constructor(t){this.ctx=t}populateList(t){t.innerHTML="";let e=document.querySelectorAll("h1, h2, h3, h4, h5, h6");if(e.length===0){t.innerHTML=`<li style="padding:8px;color:#888;font-size:13px;">${a("noHeadings")}</li>`;return}e.forEach((i,o)=>{let s=i.tagName[1],r=i.textContent.trim().slice(0,60),d=document.createElement("li"),c=(parseInt(s)-1)*12,l=document.createElement("button");l.style.paddingInlineStart=`${c}px`,l.textContent=`H${s}: ${r}`,l.addEventListener("click",()=>{i.scrollIntoView({behavior:"smooth",block:"center"}),i.focus({preventScroll:!0}),i.style.outline="3px solid #1565c0",i.style.outlineOffset="4px",setTimeout(()=>{i.style.outline="",i.style.outlineOffset=""},2e3)}),d.appendChild(l),t.appendChild(d)})}enable(){}disable(){}};var Gt={banner:"header",navigation:"nav",main:"main",contentinfo:"footer",complementary:"aside",form:"form",search:"search"},V=class{constructor(t){this.ctx=t}populateList(t){t.innerHTML="";let e=[];if(document.querySelectorAll("[role]").forEach(i=>{let o=i.getAttribute("role");Gt[o]&&e.push({el:i,label:i.getAttribute("aria-label")||a(Gt[o]),role:o})}),["header","nav","main","footer","aside","form","search"].forEach(i=>{document.querySelectorAll(i).forEach(o=>{o.getAttribute("role")||e.push({el:o,label:o.getAttribute("aria-label")||a(i),role:i})})}),e.length===0){t.innerHTML=`<li style="padding:8px;color:#888;font-size:13px;">${a("noLandmarks")}</li>`;return}e.forEach(({el:i,label:o,role:s})=>{let r=document.createElement("li"),d=document.createElement("button");d.textContent=`${s}: ${o}`,d.addEventListener("click",()=>{i.scrollIntoView({behavior:"smooth",block:"start"}),i.setAttribute("tabindex","-1"),i.focus({preventScroll:!0})}),r.appendChild(d),t.appendChild(r)})}enable(){}disable(){}};var qt="#1565c0";var X=class{constructor(t){this.ctx=t,this.active=!1,this.guide=null,this._onMove=null,this._watchTimer=null}enable(){this.active||(this.active=!0,document.documentElement.classList.add("anid-reading-guide-active"),document.querySelectorAll("#anid-reading-guide").forEach(t=>{t!==this.guide&&t.remove()}),this.guide||(this.guide=this._buildGuide()),document.documentElement.contains(this.guide)||document.documentElement.appendChild(this.guide),this._positionGuide(window.innerHeight/2),this._onMove||(this._onMove=t=>this._updateGuide(t),document.addEventListener("pointermove",this._onMove,{passive:!0,capture:!0}),document.addEventListener("mousemove",this._onMove,{passive:!0,capture:!0}),document.addEventListener("touchmove",this._onMove,{passive:!0,capture:!0}),window.addEventListener("scroll",this._onMove,{passive:!0,capture:!0}),window.addEventListener("resize",this._onMove,{passive:!0,capture:!0})),this._watchTimer=setInterval(()=>{this.active&&(document.documentElement.contains(this.guide)||document.documentElement.appendChild(this.guide))},700))}disable(){this.active=!1,document.documentElement.classList.remove("anid-reading-guide-active"),this._onMove&&(document.removeEventListener("pointermove",this._onMove),document.removeEventListener("mousemove",this._onMove),document.removeEventListener("touchmove",this._onMove),window.removeEventListener("scroll",this._onMove),window.removeEventListener("resize",this._onMove),this._onMove=null),this._watchTimer&&(clearInterval(this._watchTimer),this._watchTimer=null),this.guide&&(this.guide.remove(),this.guide=null)}toggle(){this.active?this.disable():this.enable()}_buildGuide(){let t=document.createElement("div");return t.id="anid-reading-guide",t.setAttribute("data-anid-reading-guide",""),t.setAttribute("aria-hidden","true"),t.style.cssText=`
      position: fixed !important;
      left: 0 !important;
      right: 0 !important;
      width: 100% !important;
      height: 40px !important;
      margin: 0 !important;
      padding: 0 !important;
      pointer-events: none !important;
      z-index: 2147483640 !important;
      filter: none !important;
      transform: none !important;
      mix-blend-mode: normal !important;
      isolation: isolate !important;
      background: transparent !important;
      border-top: 3px solid ${qt} !important;
      border-bottom: 3px solid ${qt} !important;
      box-shadow: 0 0 0 9999px rgba(0, 0, 0, 0.34) !important;
      opacity: 1 !important;
      visibility: visible !important;
      display: block !important;
      top: 0px !important;
    `,t}_positionGuide(t){if(!this.guide)return;let e=Math.max(0,window.innerHeight-40),i=Math.max(0,Math.min(e,t-40/2));this.guide.style.top=i+"px",this.guide.style.display="block",this.guide.style.visibility="visible"}_updateGuide(t){if(!this.guide||!this.active)return;document.documentElement.contains(this.guide)||document.documentElement.appendChild(this.guide);let e=typeof t.clientY=="number"?t.clientY:null;e===null&&t.touches&&t.touches.length&&(e=t.touches[0].clientY),typeof e=="number"&&this._positionGuide(e)}};var J=class{constructor(t){this.ctx=t,this.active=!1,this.maskTop=null,this.maskBottom=null,this._onMove=null}enable(){this.active||(this.active=!0,this.maskTop||(this.maskTop=this._createOverlay("top"),this.maskBottom=this._createOverlay("bottom"),document.body.appendChild(this.maskTop),document.body.appendChild(this.maskBottom)),this.maskTop.style.display="",this.maskBottom.style.display="",this._onMove=t=>{let i=t.clientY;this.maskTop.style.height=`${Math.max(0,i-80/2)}px`,this.maskBottom.style.top=`${i+80/2}px`,this.maskBottom.style.height=`${Math.max(0,window.innerHeight-i-80/2)}px`},document.addEventListener("mousemove",this._onMove))}_createOverlay(t){let e=document.createElement("div");return e.className=`anid-line-mask-${t}`,e.style.cssText=`
      position: fixed;
      left: 0;
      width: 100%;
      background: rgba(0, 0, 0, 0.6);
      pointer-events: none;
      z-index: 2147483640;
      transition: height 0.05s linear, top 0.05s linear;
    `,t==="top"?(e.style.top="0",e.style.height="0"):(e.style.bottom="0",e.style.height="0"),e}disable(){this.active=!1,this._onMove&&(document.removeEventListener("mousemove",this._onMove),this._onMove=null),this.maskTop&&(this.maskTop.remove(),this.maskTop=null),this.maskBottom&&(this.maskBottom.remove(),this.maskBottom=null)}toggle(){this.active?this.disable():this.enable()}};var Kt="anid-big-cursor",we=`
  html body, html body *:not(#opennagish-widget) {
    cursor: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='48' height='48' viewBox='0 0 48 48'%3E%3Cpath d='M8 4l28 20H20l-1 1 9 17-5 2-9-17-6 6z' fill='%23000' stroke='%23fff' stroke-width='2'/%3E%3C/svg%3E") 4 4, auto !important;
  }
  html body a, html body a *, html body button, html body button *,
  html body [role="button"], html body input[type="submit"],
  html body input[type="button"], html body label, html body select {
    cursor: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='48' height='48' viewBox='0 0 48 48'%3E%3Cpath d='M20 4v28h5l-1-1 8-13h8L12 42V4z' fill='%23000' stroke='%23fff' stroke-width='2'/%3E%3C/svg%3E") 14 4, pointer !important;
  }
`,Z=class{constructor(t){this.ctx=t,this.active=!1}enable(){this.active||(this.active=!0,p(Kt,we))}disable(){this.active=!1,m(Kt)}toggle(){this.active?this.disable():this.enable()}};var Q=class{constructor(t){this.ctx=t,this.overlay=null,this._escHandler=null}toggle(){this.overlay?this.close():this.show()}show(){let t=this.extractContent();this.overlay=document.createElement("div"),this.overlay.setAttribute("role","dialog"),this.overlay.setAttribute("aria-modal","true"),this.overlay.setAttribute("aria-label",a("screenReaderPreview")),this.overlay.style.cssText=`
      position: fixed;
      z-index: 2147483645;
      top: 0; left: 0; right: 0; bottom: 0;
      background: rgba(0,0,0,0.92);
      color: #e0e0e0;
      overflow-y: auto;
      padding: 60px 40px 40px;
      font-family: 'Courier New', monospace;
      font-size: 15px;
      line-height: 2;
      white-space: pre-wrap;
    `,this.overlay.textContent=t;let e=document.createElement("button");e.textContent=`\u2715 ${a("close")}`,e.setAttribute("aria-label",a("close")),e.style.cssText=`
      position: fixed;
      top: 12px; inset-inline-end: 12px;
      z-index: 2147483646;
      background: #c62828;
      color: #fff;
      border: none;
      padding: 10px 20px;
      border-radius: 8px;
      font-size: 16px;
      cursor: pointer;
      min-width: 44px;
      min-height: 44px;
    `,e.addEventListener("click",()=>this.close()),this.overlay.appendChild(e),document.body.appendChild(this.overlay),e.focus(),this._escHandler=i=>{i.key==="Escape"&&this.close()},document.addEventListener("keydown",this._escHandler)}close(){this.overlay&&(this.overlay.remove(),this.overlay=null),this._escHandler&&(document.removeEventListener("keydown",this._escHandler),this._escHandler=null)}extractContent(){let t=[],e=document.title;e&&t.push(`[Page Title] ${e}
`);let i=document.documentElement.lang;i&&t.push(`[Language] ${i}
`);let o=s=>{if(s.nodeType===Node.TEXT_NODE){let c=s.textContent.trim();c&&t.push(c);return}if(s.nodeType!==Node.ELEMENT_NODE)return;let r=s.tagName.toLowerCase(),d=s.getAttribute("role");if(!["script","style","noscript","template"].includes(r)&&!(s.hidden||s.getAttribute("aria-hidden")==="true")&&s.id!=="opennagish-widget"){if(/^h[1-6]$/.test(r)){t.push(`
[${"#".repeat(parseInt(r[1]))} Heading ${r[1]}] ${s.textContent.trim()}`);return}if(r==="img"){let c=s.alt||a("noAltText");t.push(`[Image: ${c}]`);return}if(r==="a"&&s.href){t.push(`[Link: ${s.textContent.trim()} -> ${s.href}]`);return}if(["nav","header","footer","main","aside"].includes(r)||d){let c=s.getAttribute("aria-label");t.push(`
--- [${d||r}${c?": "+c:""}] ---`)}r==="li"&&t.push("  \u2022 ");for(let c of s.childNodes)o(c)}};return o(document.body),t.join(`
`)}enable(){}disable(){this.close()}};var Ft="anid-highlight-links",ke=`
  html.anid-highlight-links body a[href],
  html.anid-highlight-links body area[href],
  html.anid-highlight-links body .anid-highlight-link {
    background-color: #ffff00 !important;
    color: #000000 !important;
    -webkit-text-fill-color: #000000 !important;
    padding: 2px 4px !important;
    border-radius: 3px !important;
    text-decoration: underline !important;
    outline: 2px solid #ca8a04 !important;
    outline-offset: 1px !important;
    box-decoration-break: clone !important;
    -webkit-box-decoration-break: clone !important;
  }
`,Wt="opennagish-widget";function tt(n){return n?n.id===Wt?!0:!!(n.closest&&n.closest("#"+Wt)):!1}function Se(){let n=new Set;["a[href]","area[href]",'[role="link"]','[role="menuitem"]',"summary",'[aria-haspopup="true"]',"nav button","header button",'[role="navigation"] button',"nav li > span","nav li > button","header li > span","header li > button",'[class*="menu"] li > span','[class*="menu"] li > button','[class*="Menu"] li > span','[class*="Menu"] li > button','[class*="nav"] li > span','[class*="nav"] li > button'].forEach(e=>{try{document.querySelectorAll(e).forEach(i=>{tt(i)||i.closest&&i.closest("a[href]")&&i.tagName!=="A"||n.add(i)})}catch(i){}});try{document.querySelectorAll('nav li, header li, [class*="menu"] li, [class*="Menu"] li, [class*="nav"] li').forEach(e=>{if(tt(e)||!e.querySelector(':scope > ul, :scope > ol, :scope > [class*="sub"], :scope > [class*="dropdown"], :scope > [class*="child"]'))return;let o=e.querySelector(":scope > a, :scope > span, :scope > button");o&&!tt(o)&&n.add(o)})}catch(e){}return n}function et(){let t=Se();document.querySelectorAll(".anid-highlight-link").forEach(n=>{tt(n)||t.has(n)||n.classList.remove("anid-highlight-link")}),t.forEach(n=>{n.classList.toggle("anid-highlight-link",!0)})}var xt=null;function Ae(){clearTimeout(xt),xt=setTimeout(et,120)}var it=class{constructor(t){this.ctx=t,this.active=!1,this.observer=null}enable(){this.active||(this.active=!0,p(Ft,ke),document.documentElement.classList.add("anid-highlight-links"),et(),!this.observer&&document.body&&(this.observer=new MutationObserver(()=>{document.documentElement.classList.contains("anid-highlight-links")&&Ae()}),this.observer.observe(document.body,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["class","style","hidden","aria-expanded","aria-hidden","open"]})),setTimeout(et,400),setTimeout(et,1200))}disable(){this.active=!1,document.documentElement.classList.remove("anid-highlight-links"),m(Ft),this.observer&&(this.observer.disconnect(),this.observer=null),clearTimeout(xt),document.querySelectorAll(".anid-highlight-link").forEach(t=>{t.classList.remove("anid-highlight-link")})}toggle(){this.active?this.disable():this.enable()}};var _t="data-anid-alt-shown",ot=class{constructor(t){this.ctx=t,this.active=!1,this.overlays=[]}enable(){this.active||(this.active=!0,document.querySelectorAll("img").forEach(t=>{if(t.getAttribute(_t))return;let e=t.alt||t.getAttribute("aria-label")||"",i=e||`\u26A0 ${a("noAltText")}`,o=document.createElement("span");o.className="anid-alt-overlay",o.style.cssText=`
        position: absolute;
        bottom: 4px;
        left: 4px;
        right: 4px;
        background: ${e?"rgba(21,101,192,0.9)":"rgba(198,40,40,0.9)"};
        color: #fff;
        font-size: 12px;
        padding: 4px 8px;
        border-radius: 4px;
        z-index: 2147483630;
        pointer-events: none;
        word-break: break-word;
        max-height: 60px;
        overflow: hidden;
        font-family: sans-serif;
        line-height: 1.4;
      `,o.textContent=i;let s=t.parentElement;if(s){let r=getComputedStyle(s).position;r==="static"&&(s.style.position="relative"),s.appendChild(o),t.setAttribute(_t,"true"),this.overlays.push({overlay:o,img:t,wrapper:s,hadPosition:r})}}))}disable(){this.active=!1,this.overlays.forEach(({overlay:t,img:e,wrapper:i,hadPosition:o})=>{t.remove(),e.removeAttribute(_t),o==="static"&&(i.style.position="")}),this.overlays=[]}toggle(){this.active?this.disable():this.enable()}};var Ut="anid-animations",L="data-anid-orig-src",Ee=`
  html body *:not(#opennagish-widget),
  html body *:not(#opennagish-widget)::before,
  html body *:not(#opennagish-widget)::after {
    animation-duration: 0.001ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.001ms !important;
    scroll-behavior: auto !important;
  }
`,nt=class{constructor(t){this.ctx=t,this.active=!1}enable(){this.active||(this.active=!0,p(Ut,Ee),document.querySelectorAll('img[src$=".gif"], img[src*=".gif?"]').forEach(t=>{if(!t.getAttribute(L))try{let e=document.createElement("canvas");e.width=t.naturalWidth||t.width||100,e.height=t.naturalHeight||t.height||100,e.getContext("2d").drawImage(t,0,0,e.width,e.height),t.setAttribute(L,t.src),t.src=e.toDataURL()}catch(e){}}))}disable(){this.active=!1,m(Ut),document.querySelectorAll(`[${L}]`).forEach(t=>{t.src=t.getAttribute(L),t.removeAttribute(L)})}toggle(){this.active?this.disable():this.enable()}};var C="data-anid-orig-src",st=class{constructor(t){this.ctx=t,this.active=!1,this.mutedElements=[]}enable(){this.active||(this.active=!0,document.querySelectorAll("audio, video").forEach(t=>{t.muted||(t.muted=!0,t.pause(),this.mutedElements.push(t))}),document.querySelectorAll("iframe").forEach(t=>{try{let e=t.src||"";if(!e||t.getAttribute(C))return;if((e.includes("youtube")||e.includes("vimeo")||e.includes("dailymotion"))&&!e.includes("mute=1")&&!e.includes("muted=1")){t.setAttribute(C,e);let i=e.includes("?")?"&":"?";t.src=e+i+"mute=1"}}catch(e){}}))}disable(){this.active=!1,this.mutedElements.forEach(t=>{t.muted=!1}),this.mutedElements=[],document.querySelectorAll(`iframe[${C}]`).forEach(t=>{t.src=t.getAttribute(C),t.removeAttribute(C)})}toggle(){this.active?this.disable():this.enable()}};var _="#1565c0",at=class{constructor(t){this.ctx=t,this.modal=null,this.backdrop=null,this._escHandler=null,this._triggerBtn=null}show(){let t=this.ctx.config;if(t.statementUrl){window.open(t.statementUrl,"_blank","noopener,noreferrer");return}this.close();let i=A()==="rtl",o=i?"right":"left",s=i?"padding-right: 20px;":"padding-left: 20px;",r=t.statementData||{},d=[];for(let g=1;g<=9;g++){let f="stmt_menu_"+g,E=a(f);E&&E!==f&&d.push(`<li>${h(E)}</li>`)}let l=[{key:"Esc",action:"stmt_sc_esc"},{key:"Ctrl +",action:"stmt_sc_ctrl_plus"},{key:"Ctrl -",action:"stmt_sc_ctrl_minus"},{key:"Ctrl 0",action:"stmt_sc_ctrl_0"},{key:"Space",action:"stmt_sc_space"},{key:"F11",action:"stmt_sc_f11"}].filter(g=>{let f=a(g.action);return f&&f!==g.action}).map(g=>{let f=a(g.action);return`<p style="margin-bottom:8px;"><strong>${h(g.key)}</strong> - ${h(f)}</p>`}).join(""),b=[{key:"Tab",action:"kb_nav_tab"},{key:"Shift + Tab",action:"kb_nav_shift_tab"},{key:"Enter/Space",action:"kb_nav_enter"},{key:"ESC",action:"kb_nav_esc"},{key:"Arrow Keys",action:"kb_nav_arrows"}].filter(g=>{let f=a(g.action);return f&&f!==g.action}).map(g=>{let f=a(g.action);return`<li><strong>${h(g.key)}</strong> - ${h(f)}</li>`}).join(""),M=[{key:"Ctrl + Plus",action:"kb_acc_plus"},{key:"Ctrl + Minus",action:"kb_acc_minus"},{key:"Ctrl + 0",action:"kb_acc_reset"}].filter(g=>{let f=a(g.action);return f&&f!==g.action}).map(g=>{let f=a(g.action);return`<li><strong>${h(g.key)}</strong> - ${h(f)}</li>`}).join(""),ct=[r.phone&&[a("statementPhone"),`tel:${String(r.phone).replace(/[^\d+]/g,"")}`,r.phone],r.email&&[a("statementEmail"),`mailto:${r.email}`,r.email]].filter(Boolean).map(([g,f,E])=>`<p style="margin-bottom:8px;"><strong>${h(g)}:</strong> <a href="${h(f)}" dir="ltr" style="color:${_};text-decoration:underline;">${h(E)}</a></p>`).join(""),dt=t.accessibilityStatement?`<div style="border-top:1px solid #e0e0e0;margin-top:20px;padding-top:15px;">
           <h3 style="color:${_};margin-bottom:10px;">${h(a("stmt_custom"))}</h3>
           <p>${h(t.accessibilityStatement)}</p>
         </div>`:"",ee=`
      <div style="line-height:1.8;text-align:${o};">
        <h3 style="color:${_};margin-bottom:15px;">${h(a("stmt_intro"))}</h3>
        <p style="margin-bottom:12px;">${h(a("stmt_intro_p1"))}</p>
        <p style="margin-bottom:12px;">${h(a("stmt_intro_p2"))}</p>

        <h3 style="color:${_};margin:20px 0 15px 0;">${h(a("stmt_widget"))}</h3>
        <p style="margin-bottom:12px;">${h(a("stmt_widget_p"))}</p>

        <h3 style="color:${_};margin:20px 0 15px 0;">${h(a("stmt_menu"))}</h3>
        <ul style="margin-bottom:15px;${s}line-height:1.6;">${d.join("")}</ul>

        <h3 style="color:${_};margin:20px 0 15px 0;">${h(a("stmt_shortcuts"))}</h3>
        ${l}

        <h3 style="color:${_};margin:20px 0 15px 0;">${h(a("kb_nav_title"))}</h3>
        <ul style="margin:12px 0;${s}">${b}</ul>

        <h3 style="color:${_};margin:20px 0 15px 0;">${h(a("kb_acc_title"))}</h3>
        <ul style="margin:12px 0;${s}">${M}</ul>

        <h3 style="color:${_};margin:20px 0 15px 0;">${h(a("stmt_clarify"))}</h3>
        <p style="margin-bottom:12px;">${h(a("stmt_clarify_p1"))}</p>
        <p style="margin-bottom:12px;">${h(a("stmt_clarify_p2"))}</p>
        <p style="margin-bottom:12px;">${h(a("stmt_clarify_p3"))}</p>

        ${ct}
        ${dt}
      </div>
    `;this._renderModal(a("modal_statement")||a("statementTitle"),ee,i)}_renderModal(t,e,i){this.backdrop=document.createElement("div"),this.backdrop.style.cssText=`
      position: fixed; z-index: 2147483644;
      inset: 0; background: rgba(0,0,0,0.5);
    `,this.backdrop.addEventListener("click",()=>this.close()),this.modal=document.createElement("div"),this.modal.setAttribute("role","dialog"),this.modal.setAttribute("aria-modal","true"),this.modal.setAttribute("aria-label",t),this.modal.style.cssText=`
      position: fixed; z-index: 2147483645;
      top: 50%; left: 50%; transform: translate(-50%, -50%);
      width: 600px; max-width: calc(100vw - 40px); max-height: calc(100vh - 80px);
      background: #fff; border-radius: 16px;
      box-shadow: 0 20px 50px rgba(0,0,0,0.2);
      overflow-y: auto; padding: 24px;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      color: #334155; line-height: 1.7;
      direction: ${i?"rtl":"ltr"};
    `,this.modal.innerHTML=`
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;padding-bottom:12px;border-bottom:1px solid #e2e8f0;">
        <h3 style="font-size:18px;font-weight:600;margin:0;color:#1a202c;">${h(t)}</h3>
        <button type="button" class="anid-modal-close" aria-label="${h(a("close"))}" style="
          width:32px;height:32px;border-radius:50%;cursor:pointer;
          display:flex;align-items:center;justify-content:center;
          font-size:18px;transition:all 0.2s ease;
          background:#f1f5f9;color:#64748b;border:none;
        ">\xD7</button>
      </div>
      <div class="anid-modal-body">${e}</div>
    `,document.body.appendChild(this.backdrop),document.body.appendChild(this.modal),this.modal.querySelector(".anid-modal-close").addEventListener("click",()=>this.close()),this.modal.querySelector(".anid-modal-close").focus(),this._escHandler=o=>{if(o.key==="Escape")return this.close();if(o.key!=="Tab"||!this.modal)return;let s=[...this.modal.querySelectorAll("button, a[href]")],r=s[0],d=s[s.length-1],c=document.activeElement,l=!this.modal.contains(c);(o.shiftKey?c===r||l:c===d||l)&&(o.preventDefault(),(o.shiftKey?d:r).focus())},document.addEventListener("keydown",this._escHandler)}close(){var t,e;this.modal&&(this.modal.remove(),this.modal=null,(e=(t=this.ctx).focusTrigger)==null||e.call(t)),this.backdrop&&(this.backdrop.remove(),this.backdrop=null),this._escHandler&&(document.removeEventListener("keydown",this._escHandler),this._escHandler=null)}enable(){}disable(){this.close()}};var Te="#1565c0",Xt=n=>[1,3,5].map(t=>parseInt(n.slice(t,t+2),16)),Le=n=>"#"+n.map(t=>Math.round(t).toString(16).padStart(2,"0")).join("");function Yt(n){let[t,e,i]=Xt(n).map(o=>{let s=o/255;return s<=.04045?s/12.92:((s+.055)/1.055)**2.4});return .2126*t+.7152*e+.0722*i}function Vt(n,t){let[e,i]=[Yt(n),Yt(t)].sort((o,s)=>s-o);return(e+.05)/(i+.05)}function Jt(n){let t=String(n||"").trim().toLowerCase(),e=/^#[0-9a-f]{3}$/.test(t)?"#"+[...t.slice(1)].map(r=>r+r).join(""):t,i=/^#[0-9a-f]{6}$/.test(e)?e:Te,o=Vt(i,"#ffffff")>=4.5?"#ffffff":"#000000",s=i;for(;Vt(s,"#ffffff")<4.5;)s=Le(Xt(s).map(r=>r*.94));return{color:i,onColor:o,accent:s}}var rt=class{constructor(t){this.ctx=t,this.modal=null,this.backdrop=null,this._escHandler=null}_buildSvg(){let t="WCAG 2.1 AA + SI 5568",e=`OpenNagish ${a("badgeCompliant")}`;return`<svg xmlns="http://www.w3.org/2000/svg" width="240" height="40" viewBox="0 0 240 40">
  <defs>
    <linearGradient id="abg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#1976d2"/>
      <stop offset="100%" stop-color="#0d47a1"/>
    </linearGradient>
  </defs>
  <rect width="240" height="40" rx="8" fill="url(#abg)"/>
  <rect x="1" y="1" width="238" height="38" rx="7" fill="none" stroke="#fff" stroke-opacity="0.25"/>
  <circle cx="20" cy="20" r="12" fill="#fff" fill-opacity="0.2"/>
  <text x="20" y="25" text-anchor="middle" fill="#fff" font-size="16" font-family="sans-serif">&#x267F;</text>
  <text x="40" y="16" fill="#fff" font-size="11" font-family="sans-serif" font-weight="bold">${h(t)}</text>
  <text x="40" y="31" fill="#fff" font-size="10" font-family="sans-serif" opacity="0.85">${h(e)}</text>
</svg>`}show(){this.close();let t=this._buildSvg(),e=`<a href="#" title="Accessibility"><img src="data:image/svg+xml,${encodeURIComponent(t.trim())}" alt="WCAG 2.1 AA + SI 5568 Accessible" width="240" height="40"></a>`,i=w()==="he"||w()==="ar"?"rtl":"ltr";this.backdrop=document.createElement("div"),this.backdrop.style.cssText="position:fixed;z-index:2147483644;inset:0;background:rgba(0,0,0,0.5);",this.backdrop.addEventListener("click",()=>this.close()),this.modal=document.createElement("div"),this.modal.setAttribute("role","dialog"),this.modal.setAttribute("aria-modal","true"),this.modal.setAttribute("dir",i),this.modal.setAttribute("aria-label",a("complianceBadge")),this.modal.style.cssText=`
      position:fixed;z-index:2147483645;
      top:50%;left:50%;transform:translate(-50%,-50%);
      width:520px;max-width:calc(100vw - 40px);
      background:#fff;border-radius:12px;
      box-shadow:0 16px 48px rgba(0,0,0,0.3);
      padding:32px;font-family:sans-serif;color:#1a1a2e;
    `,this.modal.innerHTML=`
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:20px;">
        <h2 style="font-size:20px;margin:0;">${h(a("complianceBadge"))}</h2>
        <button id="anid-badge-close" style="background:none;border:none;font-size:24px;cursor:pointer;width:44px;height:44px;border-radius:50%;display:flex;align-items:center;justify-content:center;" aria-label="${h(a("close"))}">&#x2715;</button>
      </div>
      <div style="text-align:center;padding:24px;background:#f5f5f5;border-radius:8px;margin-bottom:20px;">${t}</div>
      <label style="display:block;font-size:13px;color:#666;margin-bottom:6px;font-weight:600;">${h(a("embedCode"))}</label>
      <textarea readonly style="width:100%;height:80px;padding:10px;border:1px solid #ddd;border-radius:8px;font-size:12px;font-family:monospace;resize:none;background:#fafafa;direction:ltr;text-align:left;">${h(e)}</textarea>
      <button id="anid-badge-copy" style="display:block;margin-top:14px;padding:10px 24px;background:#1565c0;color:#fff;border:none;border-radius:8px;cursor:pointer;font-size:14px;min-height:44px;font-weight:600;margin-inline-start:auto;">${h(a("copyCode"))}</button>
    `,document.body.appendChild(this.backdrop),document.body.appendChild(this.modal);let o=this.modal.querySelector("#anid-badge-copy");this.modal.querySelector("#anid-badge-close").addEventListener("click",()=>this.close()),o.addEventListener("click",()=>{this._copyToClipboard(e).then(()=>{o.textContent=a("copied"),o.style.background="#2e7d32",setTimeout(()=>{o.textContent=a("copyCode"),o.style.background="#1565c0"},2e3),this.ctx.announce(a("copied"))}).catch(()=>{})}),this._escHandler=s=>{s.key==="Escape"&&this.close()},document.addEventListener("keydown",this._escHandler),this.modal.querySelector("#anid-badge-close").focus()}_copyToClipboard(t){var e;return(e=navigator.clipboard)!=null&&e.writeText?navigator.clipboard.writeText(t):new Promise((i,o)=>{try{let s=document.createElement("textarea");s.value=t,s.style.cssText="position:fixed;left:-9999px;top:-9999px;opacity:0;",document.body.appendChild(s),s.select();let r=document.execCommand("copy");s.remove(),r?i():o(new Error("execCommand failed"))}catch(s){o(s)}})}close(){this.modal&&(this.modal.remove(),this.modal=null),this.backdrop&&(this.backdrop.remove(),this.backdrop=null),this._escHandler&&(document.removeEventListener("keydown",this._escHandler),this._escHandler=null)}enable(){}disable(){this.close()}};var Ce={he:"he-IL",en:"en-US",ar:"ar-SA",ru:"ru-RU"},Zt="data-anid-tts-hl",lt=class{constructor(t){this.ctx=t,this.hoverActive=!1,this.selectionActive=!1,this.reading=!1,this._onMouseOver=this._onMouseOver.bind(this),this._onMouseUp=this._onMouseUp.bind(this),this._highlighted=null,this._savedStyles=null,this._hoverDebounce=null,this._warmUpVoices()}_warmUpVoices(){this.supported&&(this.synth.getVoices().length||this.synth.addEventListener("voiceschanged",()=>{},{once:!0}))}_unlockAudio(){if(!this._audioUnlocked)try{let t=new(window.AudioContext||window.webkitAudioContext),e=t.createBuffer(1,1,22050),i=t.createBufferSource();i.buffer=e,i.connect(t.destination),i.start(),t.resume().then(()=>t.close()),this._audioUnlocked=!0}catch(t){}}get synth(){return window.speechSynthesis}get supported(){return"speechSynthesis"in window}_getLang(){let e=document.documentElement.lang||w()||"en";return Ce[e]||e}_findVoice(t){let e=this.synth.getVoices();if(!e.length)return null;let i=t.split("-")[0].toLowerCase();return e.find(o=>o.lang.toLowerCase().startsWith(i))||e.find(o=>o.default)||e[0]}_speak(t){if(!this.supported||!t.trim())return;this._unlockAudio(),this._clearResumeTimer();let e=()=>{let i=new SpeechSynthesisUtterance(t),o=this._getLang(),s=this._findVoice(o);s?(i.voice=s,i.lang=s.lang):i.lang=o,i.rate=1,i.pitch=1,i.onend=()=>{this.reading=!1,this._clearResumeTimer()},i.onerror=()=>{this.reading=!1,this._clearResumeTimer()},this.reading=!0,this.synth.speak(i),this._startResumeTimer()};this.synth.speaking||this.synth.pending?(this.synth.cancel(),setTimeout(e,80)):e()}_startResumeTimer(){this._resumeTimer=setInterval(()=>{this.synth.speaking&&!this.synth.paused&&(this.synth.pause(),this.synth.resume())},1e4)}_clearResumeTimer(){this._resumeTimer&&(clearInterval(this._resumeTimer),this._resumeTimer=null)}stop(){this.supported&&(this.synth.cancel(),this.reading=!1,this._clearResumeTimer(),this._clearHighlight())}enableHover(){this.hoverActive||(this.hoverActive=!0,document.addEventListener("mouseover",this._onMouseOver,!0))}disableHover(){this.hoverActive=!1,document.removeEventListener("mouseover",this._onMouseOver,!0),this._clearHighlight(),clearTimeout(this._hoverDebounce),!this.selectionActive&&!this.reading&&this.stop()}_onMouseOver(t){let e=t.target;!e||e.nodeType!==1||e.closest("#opennagish-widget")||(clearTimeout(this._hoverDebounce),this._hoverDebounce=setTimeout(()=>{let i=this._getElementText(e);i&&(this._clearHighlight(),this._savedStyles={outline:e.style.outline,outlineOffset:e.style.outlineOffset,background:e.style.background},e.setAttribute(Zt,""),e.style.outline="3px solid #1565c0",e.style.outlineOffset="2px",e.style.background="rgba(21,101,192,0.08)",this._highlighted=e,this._speak(i))},300))}_getElementText(t){return t.tagName==="IMG"?t.alt||"":t.tagName==="INPUT"||t.tagName==="TEXTAREA"?t.value||t.placeholder||"":(t.innerText||t.textContent||"").trim().substring(0,500)}_clearHighlight(){this._highlighted&&(this._highlighted.removeAttribute(Zt),this._savedStyles&&(this._highlighted.style.outline=this._savedStyles.outline,this._highlighted.style.outlineOffset=this._savedStyles.outlineOffset,this._highlighted.style.background=this._savedStyles.background),this._highlighted=null,this._savedStyles=null)}enableSelection(){this.selectionActive||(this.selectionActive=!0,document.addEventListener("mouseup",this._onMouseUp,!0))}disableSelection(){this.selectionActive=!1,document.removeEventListener("mouseup",this._onMouseUp,!0),!this.hoverActive&&!this.reading&&this.stop()}_onMouseUp(){let t=window.getSelection(),e=t?t.toString().trim():"";e.length>0&&this._speak(e)}readPage(){let t=this._extractPageText();t&&(this.ctx.announce(a("ttsReading")),this._speak(t))}_extractPageText(){let t=[],e=i=>{if(i.nodeType===Node.TEXT_NODE){let s=i.textContent.trim();s&&t.push(s);return}if(i.nodeType!==Node.ELEMENT_NODE)return;let o=i.tagName.toLowerCase();if(!["script","style","noscript","template"].includes(o)&&!(i.hidden||i.getAttribute("aria-hidden")==="true")&&i.id!=="opennagish-widget")for(let s of i.childNodes)e(s)};return e(document.body),t.join(" ").substring(0,5e3)}enable(){}disable(){this.disableHover(),this.disableSelection(),this.stop()}};var $e='<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M12 2a2 2 0 1 1 0 4 2 2 0 0 1 0-4zm9 7h-6l-1.41-1.41A2 2 0 0 0 12.17 7H12a2 2 0 0 0-1.42.59L9 9H3a1 1 0 0 0 0 2h5l1 1v3l-2 5a1 1 0 0 0 1.8.8L11 16h2l2.2 4.8a1 1 0 0 0 1.8-.8l-2-5v-3l1-1h5a1 1 0 0 0 0-2z"/></svg>',Qt={darkMode:"darkMode",monochrome:"monochrome",textSpacing:"spacing",dyslexiaFont:"dyslexiaFont",hideImages:"hideImages",colorBlindSim:"colorBlind",keyboardNav:"keyboardNav",focusIndicators:"focus",readingGuide:"readingGuide",lineMask:"lineMask",bigCursor:"cursor",linkHighlight:"links",imageAltText:"images",stopAnimations:"animations",muteSounds:"muteSounds"},Me=["bottom-left","bottom-right","top-left","top-right","middle-left","middle-right"],He=768,te={circle:"50%",rounded:"28%",square:"4px"},$=null,wt=class{constructor(){this.isOpen=!1,this.modules={},this.shadowHost=null,this.shadowRoot=null,this.panel=null,this.trigger=null,this.config=window.OpenNagishConfig||{},this._keydownHandler=null,this._resizeHandler=null,this._destroyed=!1}init(){let t=mt("lang")||St(this.config.lang);ht(t),this.shadowHost=document.createElement("div"),this.shadowHost.id="opennagish-widget",this.shadowHost.style.cssText="all:initial;",document.body.appendChild(this.shadowHost),this.shadowRoot=this.shadowHost.attachShadow({mode:"open"});let e=document.createElement("style");e.textContent=kt(),this.shadowRoot.appendChild(e),this.applyTheme();let i=P("div",{className:"anid-live-region",role:"status","aria-live":"polite","aria-atomic":"true"});this.shadowRoot.appendChild(i),this.createTrigger(),this.createPanel(),this.initModules(),this.restoreState(),this.bindGlobalKeys(),this.bindViewportListeners()}_isMobile(){return window.innerWidth<=He}_responsive(t,e,i){let o=this._isMobile()&&this.config[e]!=null?this.config[e]:this.config[t],s=parseInt(o,10);return Number.isFinite(s)?s:i}_getSize(){return Math.max(44,Math.min(96,this._responsive("size","mobileSize",56)))}applyTheme(){let t=Jt(this.config.color),e=this._getSize(),i={"--anid-color":t.color,"--anid-on-color":t.onColor,"--anid-accent":t.accent,"--anid-size":`${e}px`,"--anid-icon":`${Math.round(e/2)}px`,"--anid-radius":te[this.config.shape]||te.circle};for(let[o,s]of Object.entries(i))this.shadowHost.style.setProperty(o,s)}createTrigger(){let t=this._getPosition();this.trigger=P("button",{className:"anid-trigger","aria-label":a("openPanel"),"aria-expanded":"false","aria-controls":"anid-panel",innerHTML:$e}),this.positionElement(this.trigger,t),this.config.draggable===!1?this.trigger.addEventListener("click",()=>this.toggle()):this.makeDraggable(this.trigger),this.shadowRoot.appendChild(this.trigger)}createPanel(){let t=this._getPosition();this.panel=P("div",{className:"anid-panel",id:"anid-panel",role:"dialog","aria-label":a("panelTitle"),"aria-modal":"false"}),this.panel.setAttribute("dir",A()),this.positionPanel(t),this.panel.innerHTML=this.buildPanelHTML(),this.shadowRoot.appendChild(this.panel),this.bindPanelEvents()}_getPosition(){let t=this.config.position||"bottom-left";return Me.includes(t)?t:"bottom-left"}buildPanelHTML(){let e=At().map(i=>{let o={he:"\u05E2\u05D1\u05E8\u05D9\u05EA",en:"English",ar:"\u0627\u0644\u0639\u0631\u0628\u064A\u0629",ru:"\u0420\u0443\u0441\u0441\u043A\u0438\u0439"};return`<option value="${i}" ${i===w()?"selected":""}>${o[i]||i}</option>`}).join("");return`
      <div class="anid-panel-header">
        <span class="anid-panel-title">${a("panelTitle")}</span>
        <select class="anid-lang-select" aria-label="${a("language")}">${e}</select>
        <button class="anid-close-btn" aria-label="${a("closePanel")}">&#x2715;</button>
      </div>
      <div class="anid-panel-body">
        ${this.buildCategory("vision",a("categoryVision"),"\u{1F441}",[{id:"fontSize",type:"buttons",shortcut:"Alt+F"},{id:"highContrast",type:"contrast",shortcut:"Alt+C"},{id:"darkMode",type:"toggle",shortcut:"Alt+D"},{id:"monochrome",type:"toggle"},{id:"saturation",type:"slider"},{id:"textSpacing",type:"toggle"},{id:"dyslexiaFont",type:"toggle"},{id:"hideImages",type:"toggle"},{id:"colorBlindSim",type:"colorblind"}])}
        ${this.buildCategory("navigation",a("categoryNavigation"),"\u{1F9ED}",[{id:"keyboardNav",type:"action",shortcut:"Alt+K"},{id:"focusIndicators",type:"toggle"},{id:"headingStructure",type:"headings"},{id:"pageStructure",type:"landmarks"},{id:"readingGuide",type:"toggle",shortcut:"Alt+G"},{id:"lineMask",type:"toggle"},{id:"bigCursor",type:"toggle"},{id:"screenReaderPreview",type:"action"}])}
        ${this.buildCategory("media",a("categoryMedia"),"\u{1F50A}",[{id:"ttsHover",type:"toggle"},{id:"ttsSelection",type:"toggle"},{id:"ttsReadPage",type:"action",shortcut:"Alt+T"},{id:"linkHighlight",type:"toggle",shortcut:"Alt+L"},{id:"imageAltText",type:"toggle"},{id:"stopAnimations",type:"toggle"},{id:"muteSounds",type:"toggle",shortcut:"Alt+M"}])}
        ${this.buildCategory("compliance",a("categoryCompliance"),"\u2705",[{id:"accessibilityStatement",type:"action"},...this.config.showBadge===!0?[{id:"complianceBadge",type:"action"}]:[]])}
      </div>
      <div class="anid-panel-footer">
        <button class="anid-reset-btn">${a("resetAll")}</button>
      </div>
    `}buildCategory(t,e,i,o){let s=t==="vision"?"true":"false",r="";for(let d of o)r+=this.buildFeature(d);return`
      <div class="anid-category" data-category="${t}" data-expanded="${s}">
        <button class="anid-category-header" aria-expanded="${s}">
          <span class="anid-category-icon">${i}</span>
          <span>${e}</span>
          <span class="anid-category-chevron">&#x25BC;</span>
        </button>
        <div class="anid-category-content" role="region"${s==="true"?"":" inert"}>
          ${r}
        </div>
      </div>
    `}buildFeature(t){let e=a(t.id),i=t.shortcut?` <kbd class="anid-shortcut">${t.shortcut}</kbd>`:"",o=`${e}${i}`;switch(t.type){case"toggle":return`
          <div class="anid-feature" data-feature="${t.id}">
            <span class="anid-feature-label">${o}</span>
            <label class="anid-toggle">
              <input type="checkbox" data-toggle="${t.id}" aria-label="${e}">
              <span class="anid-toggle-slider"></span>
            </label>
          </div>`;case"buttons":return`
          <div class="anid-feature" data-feature="${t.id}">
            <span class="anid-feature-label">${o}</span>
            <div class="anid-btn-group">
              <button class="anid-btn" data-action="fontDecrease" aria-label="${a("fontSizeDecrease")} A-">A-</button>
              <button class="anid-btn" data-action="fontReset" aria-label="${a("fontSizeReset")} A">A</button>
              <button class="anid-btn" data-action="fontIncrease" aria-label="${a("fontSizeIncrease")} A+">A+</button>
            </div>
          </div>`;case"contrast":return`
          <div class="anid-feature" data-feature="${t.id}">
            <span class="anid-feature-label">${o}</span>
            <div class="anid-btn-group">
              <button class="anid-btn" data-action="contrastDark" aria-label="${a("contrastDark")}">${a("contrastDark")}</button>
              <button class="anid-btn" data-action="contrastLight" aria-label="${a("contrastLight")}">${a("contrastLight")}</button>
              <button class="anid-btn" data-action="contrastInvert" aria-label="${a("contrastInvert")}">${a("contrastInvert")}</button>
            </div>
          </div>`;case"slider":return`
          <div class="anid-feature" data-feature="${t.id}">
            <span class="anid-feature-label">${o}</span>
            <div class="anid-slider-wrap">
              <input type="range" class="anid-slider" data-slider="${t.id}" min="0" max="200" value="100" aria-label="${e}">
            </div>
          </div>`;case"colorblind":return`
          <div class="anid-feature" data-feature="${t.id}">
            <span class="anid-feature-label">${o}</span>
            <label class="anid-toggle">
              <input type="checkbox" data-toggle="${t.id}" aria-label="${e}">
              <span class="anid-toggle-slider"></span>
            </label>
          </div>
          <div class="anid-sub-options" data-sub="${t.id}" style="display:none">
            <div class="anid-btn-group">
              <button class="anid-btn" data-action="cbProtanopia">${a("protanopia")}</button>
              <button class="anid-btn" data-action="cbDeuteranopia">${a("deuteranopia")}</button>
              <button class="anid-btn" data-action="cbTritanopia">${a("tritanopia")}</button>
            </div>
          </div>`;case"headings":return`
          <div class="anid-feature" data-feature="${t.id}">
            <span class="anid-feature-label">${o}</span>
            <button class="anid-btn" data-action="toggleHeadings">${a("jumpTo")}</button>
          </div>
          <ul class="anid-heading-list" data-list="headings" style="display:none"></ul>`;case"landmarks":return`
          <div class="anid-feature" data-feature="${t.id}">
            <span class="anid-feature-label">${o}</span>
            <button class="anid-btn" data-action="toggleLandmarks">${a("jumpTo")}</button>
          </div>
          <ul class="anid-landmark-list" data-list="landmarks" style="display:none"></ul>`;case"action":return`
          <div class="anid-feature" data-feature="${t.id}">
            <span class="anid-feature-label">${o}</span>
            <button class="anid-btn" data-action="${t.id}">${e}</button>
          </div>`;default:return""}}bindPanelEvents(){let t=this.shadowRoot;t.querySelector(".anid-close-btn").addEventListener("click",()=>this.close()),t.querySelector(".anid-lang-select").addEventListener("change",e=>{let i=e.target.value;ht(i),y("lang",i),this.rebuildPanel(),k(a("panelTitle"),t)}),t.querySelector(".anid-reset-btn").addEventListener("click",()=>{this.resetAll(),k(a("resetAll"),t)}),t.querySelectorAll(".anid-category-header").forEach(e=>{e.addEventListener("click",()=>{let i=e.closest(".anid-category"),o=i.dataset.expanded==="true";i.dataset.expanded=o?"false":"true",e.setAttribute("aria-expanded",String(!o)),i.querySelector(".anid-category-content").toggleAttribute("inert",o)})}),t.querySelectorAll("[data-toggle]").forEach(e=>{e.addEventListener("change",()=>{this.handleToggle(e.dataset.toggle,e.checked)})}),t.querySelectorAll("[data-action]").forEach(e=>{e.addEventListener("click",()=>{this.handleAction(e.dataset.action)})}),t.querySelectorAll("[data-slider]").forEach(e=>{e.addEventListener("input",()=>{this.handleSlider(e.dataset.slider,parseInt(e.value,10))})})}handleToggle(t,e){var s,r,d,c,l;if(t==="ttsHover"){e?(s=this.modules.tts)==null||s.enableHover():(r=this.modules.tts)==null||r.disableHover(),y(t,e),k(`${a(t)} ${e?a("on"):a("off")}`,this.shadowRoot);return}if(t==="ttsSelection"){e?(d=this.modules.tts)==null||d.enableSelection():(c=this.modules.tts)==null||c.disableSelection(),y(t,e),k(`${a(t)} ${e?a("on"):a("off")}`,this.shadowRoot);return}let i=Qt[t],o=i?this.modules[i]:null;if(o&&(e?o.enable():o.disable(),y(t,e)),t==="colorBlindSim"){let u=this.shadowRoot.querySelector('[data-sub="colorBlindSim"]');u&&(u.style.display=e?"":"none"),e||(l=this.modules.colorBlind)==null||l.disable()}k(`${a(t)} ${e?a("on"):a("off")}`,this.shadowRoot)}handleAction(t){var e,i,o,s,r,d,c,l,u,b,v;switch(t){case"fontIncrease":(e=this.modules.fontSize)==null||e.increase();break;case"fontDecrease":(i=this.modules.fontSize)==null||i.decrease();break;case"fontReset":(o=this.modules.fontSize)==null||o.reset();break;case"contrastDark":this.toggleContrast("dark");break;case"contrastLight":this.toggleContrast("light");break;case"contrastInvert":this.toggleContrast("invert");break;case"cbProtanopia":(s=this.modules.colorBlind)==null||s.setMode("protanopia");break;case"cbDeuteranopia":(r=this.modules.colorBlind)==null||r.setMode("deuteranopia");break;case"cbTritanopia":(d=this.modules.colorBlind)==null||d.setMode("tritanopia");break;case"toggleHeadings":this.toggleList("headings");break;case"toggleLandmarks":this.toggleList("landmarks");break;case"screenReaderPreview":(c=this.modules.screenReader)==null||c.toggle();break;case"keyboardNav":this.close(),(l=this.modules.keyboardNav)==null||l.show();break;case"ttsReadPage":(u=this.modules.tts)==null||u.readPage();break;case"accessibilityStatement":this.close(),(b=this.modules.statement)==null||b.show();break;case"complianceBadge":(v=this.modules.badge)==null||v.show();break}}handleSlider(t,e){var i;t==="saturation"&&((i=this.modules.saturation)==null||i.setValue(e),y("saturation",e))}toggleContrast(t){var s;let i=mt("contrast","none")===t?"none":t;(s=this.modules.contrast)==null||s.setMode(i),y("contrast",i),this.updateContrastButtons(i);let o=i==="none"?`${a("highContrast")} ${a("off")}`:`${a("highContrast")} ${a(i==="dark"?"contrastDark":i==="light"?"contrastLight":"contrastInvert")}`;k(o,this.shadowRoot)}updateContrastButtons(t){this.shadowRoot.querySelectorAll('[data-action^="contrast"]').forEach(e=>{let i=e.dataset.action.replace("contrast","").toLowerCase();e.classList.toggle("anid-active",i===t)})}toggleList(t){var o,s;let e=this.shadowRoot.querySelector(`[data-list="${t}"]`);if(!e)return;let i=e.style.display!=="none";e.style.display=i?"none":"",i||(t==="headings"?(o=this.modules.headings)==null||o.populateList(e):(s=this.modules.pageStructure)==null||s.populateList(e))}initModules(){let t={shadowRoot:this.shadowRoot,config:this.config,focusTrigger:()=>{var e;return(e=this.trigger)==null?void 0:e.focus()},announce:e=>k(e,this.shadowRoot)};this.modules={fontSize:new R(t),contrast:new B(t),darkMode:new D(t),monochrome:new N(t),saturation:new O(t),spacing:new j(t),dyslexiaFont:new G(t),hideImages:new K(t),colorBlind:new F(t),keyboardNav:new W(t),focus:new U(t),headings:new Y(t),pageStructure:new V(t),readingGuide:new X(t),lineMask:new J(t),cursor:new Z(t),screenReader:new Q(t),links:new it(t),images:new ot(t),animations:new nt(t),muteSounds:new st(t),tts:new lt(t),statement:new at(t),badge:new rt(t)}}restoreState(){var e,i,o,s,r,d,c;let t=pt();for(let[l,u]of Object.entries(Qt))if(l!=="colorBlindSim"&&t[l]){(e=this.modules[u])==null||e.enable();let b=this.shadowRoot.querySelector(`[data-toggle="${l}"]`);b&&(b.checked=!0)}if(t.ttsHover){(i=this.modules.tts)==null||i.enableHover();let l=this.shadowRoot.querySelector('[data-toggle="ttsHover"]');l&&(l.checked=!0)}if(t.ttsSelection){(o=this.modules.tts)==null||o.enableSelection();let l=this.shadowRoot.querySelector('[data-toggle="ttsSelection"]');l&&(l.checked=!0)}if(t.fontSize&&((s=this.modules.fontSize)==null||s.setLevel(t.fontSize)),t.contrast&&t.contrast!=="none"&&((r=this.modules.contrast)==null||r.setMode(t.contrast),this.updateContrastButtons(t.contrast)),t.saturation!==void 0&&t.saturation!==100){(d=this.modules.saturation)==null||d.setValue(t.saturation);let l=this.shadowRoot.querySelector('[data-slider="saturation"]');l&&(l.value=t.saturation)}if(t.colorBlindMode){(c=this.modules.colorBlind)==null||c.setMode(t.colorBlindMode);let l=this.shadowRoot.querySelector('[data-toggle="colorBlindSim"]');l&&(l.checked=!0);let u=this.shadowRoot.querySelector('[data-sub="colorBlindSim"]');u&&(u.style.display="")}}resetAll(){var t;for(let e of Object.values(this.modules))(t=e.disable)==null||t.call(e);Tt(),y("lang",w()),this.rebuildPanel()}rebuildPanel(){this.panel.setAttribute("dir",A()),this.panel.innerHTML=this.buildPanelHTML(),this.bindPanelEvents(),this.restoreState(),this.isOpen&&(this.updatePanelPosition(),this.panel.classList.add("anid-open")),this.trigger.setAttribute("aria-expanded",String(this.isOpen)),this.trigger.setAttribute("aria-label",this.isOpen?a("closePanel"):a("openPanel"))}toggle(){this.isOpen?this.close():this.open()}open(){var t;this.isOpen=!0,this.updatePanelPosition(),this.panel.classList.add("anid-open"),this.trigger.setAttribute("aria-expanded","true"),this.trigger.setAttribute("aria-label",a("closePanel")),(t=this.panel.querySelector(".anid-close-btn"))==null||t.focus()}close(){this.isOpen=!1,this.panel.classList.remove("anid-open"),this.trigger.setAttribute("aria-expanded","false"),this.trigger.setAttribute("aria-label",a("openPanel")),this.trigger.focus()}bindGlobalKeys(){let t={KeyD:()=>this._flipToggle("darkMode"),KeyF:e=>{var i,o;e.shiftKey?(i=this.modules.fontSize)==null||i.decrease():(o=this.modules.fontSize)==null||o.increase()},KeyK:()=>this._flipToggle("keyboardNav"),KeyG:()=>this._flipToggle("readingGuide"),KeyL:()=>this._flipToggle("linkHighlight"),KeyC:()=>this.toggleContrast("dark"),KeyM:()=>this._flipToggle("muteSounds"),KeyT:()=>{var e;return(e=this.modules.tts)==null?void 0:e.readPage()},KeyR:()=>this.resetAll()};this._keydownHandler=e=>{if(e.key==="Escape"&&this.isOpen){this.close();return}if(e.altKey&&e.code==="KeyA"){e.preventDefault(),this.toggle();return}if(e.altKey&&this.isOpen){let i=t[e.code];i&&(e.preventDefault(),i(e))}},document.addEventListener("keydown",this._keydownHandler)}_flipToggle(t){let e=this.shadowRoot.querySelector(`[data-toggle="${t}"]`);e&&(e.checked=!e.checked,this.handleToggle(t,e.checked))}_getBottomOffset(){let e=window.innerWidth<=768?this.config.mobileBottomOffset:this.config.bottomOffset,i=parseInt(e,10);return i>0?i:0}_offsets(){return{x:Math.max(0,this._responsive("offsetX","mobileOffsetX",20)),y:Math.max(0,this._responsive("offsetY","mobileOffsetY",20+this._getBottomOffset()))}}positionElement(t,e){let{x:i,y:o}=this._offsets(),[s,r]=e.split("-");Object.assign(t.style,{top:"auto",bottom:"auto",left:"auto",right:"auto"}),t.style[r]=`${i}px`,s==="middle"?t.style.top=`calc(50% - ${this._getSize()/2}px)`:s==="bottom"?t.style.bottom=`calc(${o}px + var(--anid-lift, 0px))`:t.style.top=`${o}px`}positionPanel(t){this.panel.style[t.split("-")[1]]=`${this._offsets().x}px`}updatePanelPosition(){if(window.innerWidth<=768)return;let t=this.trigger.getBoundingClientRect(),e=window.innerHeight,i=window.innerWidth,o=12,s=Math.min(380,i-2*o),r=t.top,d=e-t.bottom,c=t.left;if(c+s>i-o&&(c=i-s-o),c<o&&(c=o),this.panel.style.left=`${c}px`,this.panel.style.right="auto",r>d){let l=e-t.top+o;this.panel.style.bottom=`${l}px`,this.panel.style.top="auto",this.panel.style.maxHeight=`${Math.max(200,r-2*o)}px`}else{let l=t.bottom+o;this.panel.style.top=`${l}px`,this.panel.style.bottom="auto",this.panel.style.maxHeight=`${Math.max(200,e-l-o)}px`}}clampTrigger(){let t=this.trigger.getBoundingClientRect(),e=window.innerWidth,i=window.innerHeight,o=this.trigger.offsetWidth,s=this.trigger.offsetHeight,r=this.trigger.style.top!==""&&this.trigger.style.top!=="auto",d=this.trigger.style.left!==""&&this.trigger.style.left!=="auto";if(r&&d){let c=t.left,l=t.top,u=Math.max(0,Math.min(c,e-o)),b=Math.max(0,Math.min(l,i-s));c!==u&&(this.trigger.style.left=`${u}px`),l!==b&&(this.trigger.style.top=`${b}px`)}else(t.right>e||t.left<0||t.bottom>i||t.top<0)&&(this.trigger.style.left=`${Math.max(0,Math.min(t.left,e-o))}px`,this.trigger.style.top=`${Math.max(0,Math.min(t.top,i-s))}px`,this.trigger.style.right="auto",this.trigger.style.bottom="auto")}bindViewportListeners(){let t;this._resizeHandler=()=>{clearTimeout(t),t=setTimeout(()=>{this.applyTheme(),this._userMoved||this.positionElement(this.trigger,this._getPosition()),this.clampTrigger(),this.isOpen&&this.updatePanelPosition()},100)},window.addEventListener("resize",this._resizeHandler),window.addEventListener("orientationchange",this._resizeHandler)}makeDraggable(t){let e=!1,i,o,s,r,d=u=>{let b=u.touches?u.touches[0]:u;i=b.clientX,o=b.clientY;let v=t.getBoundingClientRect();s=v.left,r=v.top,e=!1,document.addEventListener("mousemove",c),document.addEventListener("mouseup",l),document.addEventListener("touchmove",c,{passive:!1}),document.addEventListener("touchend",l)},c=u=>{let b=u.touches?u.touches[0]:u,v=b.clientX-i,M=b.clientY-o;if((Math.abs(v)>5||Math.abs(M)>5)&&(e=!0),e){u.preventDefault();let ct=window.innerWidth-t.offsetWidth,dt=window.innerHeight-t.offsetHeight;t.style.left=`${Math.max(0,Math.min(s+v,ct))}px`,t.style.top=`${Math.max(0,Math.min(r+M,dt))}px`,t.style.right="auto",t.style.bottom="auto"}},l=()=>{document.removeEventListener("mousemove",c),document.removeEventListener("mouseup",l),document.removeEventListener("touchmove",c),document.removeEventListener("touchend",l),e&&(this._userMoved=!0,this.updatePanelPosition())};t.addEventListener("mousedown",d),t.addEventListener("touchstart",d,{passive:!0}),t.addEventListener("click",u=>{if(e){e=!1,u.stopPropagation();return}this.toggle()})}destroy(){var e,i;if(this._destroyed)return;this._destroyed=!0;let t=pt();for(let o of Object.values(this.modules))(e=o.disable)==null||e.call(o);for(let[o,s]of Object.entries(t))y(o,s);this._keydownHandler&&document.removeEventListener("keydown",this._keydownHandler),this._resizeHandler&&(window.removeEventListener("resize",this._resizeHandler),window.removeEventListener("orientationchange",this._resizeHandler)),(i=this.shadowHost)!=null&&i.parentNode&&this.shadowHost.parentNode.removeChild(this.shadowHost),this.modules={},this.shadowRoot=null,this.shadowHost=null,this.panel=null,this.trigger=null,$===this&&($=null)}};function co(n){$&&$.destroy(),n&&(window.OpenNagishConfig={...window.OpenNagishConfig,...n});let t=new wt;return t.init(),$=t,t}export{co as init};
