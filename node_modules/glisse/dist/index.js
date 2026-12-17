"use client";
import { Children, cloneElement, createContext, forwardRef, isValidElement, useCallback, useContext, useEffect, useId, useImperativeHandle, useLayoutEffect, useMemo, useRef, useState } from "react";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { createPortal, flushSync } from "react-dom";
// src/internal/styles.ts
const id = "glisse-styles";
/**
* Adds the stylesheet to the document once. It goes first in <head>, so the
* app's own CSS comes after it and wins ties, as it would if imported after.
*/
function insertStyles(css) {
	if (typeof document === "undefined" || document.getElementById(id)) return;
	const style = document.createElement("style");
	style.id = id;
	style.textContent = css;
	document.head.prepend(style);
}
// src/styles.css?inline
var styles_default = ":where(:root,[data-theme=light]){--lg-foreground:#000000e0;--lg-muted:#3c3c4399;--lg-glass:#fff9;--lg-sidebar-glass:#e3e2e199;--lg-glass-active:#ececf0d9;--lg-glass-clear:#ffffff24;--lg-glass-clear-active:#ffffff47;--lg-edge:#00000014;--lg-drop:#0000000f;--lg-selection:#0000001a;--lg-tab-selection:var(--lg-selection);--lg-tab-well:transparent;--lg-tab-vivid:#000 8%;--lg-lens:#00000008;--lg-lens-drop:#0000001c;--lg-segment-track:#7676801f;--lg-segment-thumb:#fff;--lg-segment-label:#000;--lg-segment-lens:#00000008;--lg-surface:#fafafcdb;--lg-surface-edge:#00000014;--lg-shadow:#1919231f;--lg-highlight:#3c3c4317;--lg-hover:#0000000d;--lg-separator:#3c3c4326;--lg-destructive:#ff383c;--lg-track:#3b3b424d;--lg-rail:#0000001a;--lg-within:#0000000f;--lg-within-active:#0000001c;--lg-dialog-action:#0000001a;--lg-dialog-action-active:#0000002b;--lg-on:#34c759;--lg-fill:#08f;--lg-ring:#0006;--lg-lens-shine:-1.5;--lg-rim-shine:.3;--lg-ease:cubic-bezier(.25, .1, .25, 1);--lg-field-glass:#fcfcfc80;--lg-field-glass-active:#ececf0cc;--lg-field-saturate:1.95;--lg-field-gain:1;--lg-field-shine:.5;--lg-field-outline:#0000000f;--lg-field-shade:#00000012;--lg-field-inner:#00000005;--lg-placeholder:#00000080;--lg-input-clear:#00000080;--lg-vibrant:gray;--lg-vibrant-blend:difference;--lg-vibrant-icon:.75}@supports (mix-blend-mode:plus-darker){:where(:root,[data-theme=light]){--lg-vibrant-blend:plus-darker}}:where([data-theme=dark]){--lg-foreground:#fff;--lg-field-glass:#6e6e6e59;--lg-field-glass-active:#96969666;--lg-field-saturate:1.7;--lg-field-gain:1.1;--lg-field-shine:.27;--lg-field-outline:#0003;--lg-field-shade:#0003;--lg-field-inner:transparent;--lg-placeholder:#ffffffa8;--lg-input-clear:#ffffff8c;--lg-vibrant:#7c7c7c;--lg-vibrant-blend:plus-lighter;--lg-vibrant-icon:.65;--lg-muted:#ebebf599;--lg-glass:#2828289e;--lg-sidebar-glass:#1313139e;--lg-glass-active:#4646469e;--lg-glass-clear:#ffffff1f;--lg-glass-clear-active:#ffffff3d;--lg-edge:#ffffff14;--lg-drop:transparent;--lg-selection:#ffffff25;--lg-tab-selection:transparent;--lg-tab-well:#00000040;--lg-tab-vivid:#fff 18%;--lg-lens:#ffffff0e;--lg-lens-drop:transparent;--lg-segment-track:transparent;--lg-segment-thumb:#ebebf54d;--lg-segment-label:#fff;--lg-segment-lens:transparent;--lg-surface:#1c1c1fdb;--lg-surface-edge:#ffffff21;--lg-shadow:#00000061;--lg-highlight:#ebebf521;--lg-hover:#ffffff1a;--lg-separator:#ebebf529;--lg-destructive:#ff4245;--lg-track:#ebebf54d;--lg-rail:#ffffff1a;--lg-within:#ffffff17;--lg-within-active:#ffffff2b;--lg-dialog-action:#ffffff26;--lg-dialog-action-active:#ffffff3d;--lg-on:#30d158;--lg-fill:#0091ff;--lg-ring:#ffffff80;--lg-lens-shine:1;--lg-rim-shine:.13}@media (prefers-color-scheme:dark){:where(:root:not([data-theme=light])){--lg-foreground:#fff;--lg-field-glass:#6e6e6e59;--lg-field-glass-active:#96969666;--lg-field-saturate:1.7;--lg-field-gain:1.1;--lg-field-shine:.27;--lg-field-outline:#0003;--lg-field-shade:#0003;--lg-field-inner:transparent;--lg-placeholder:#ffffffa8;--lg-input-clear:#ffffff8c;--lg-vibrant:#7c7c7c;--lg-vibrant-blend:plus-lighter;--lg-vibrant-icon:.65;--lg-muted:#ebebf599;--lg-glass:#2828289e;--lg-sidebar-glass:#1313139e;--lg-glass-active:#4646469e;--lg-glass-clear:#ffffff1f;--lg-glass-clear-active:#ffffff3d;--lg-edge:#ffffff14;--lg-drop:transparent;--lg-selection:#ffffff25;--lg-tab-selection:transparent;--lg-tab-well:#00000040;--lg-tab-vivid:#fff 18%;--lg-lens:#ffffff0e;--lg-lens-drop:transparent;--lg-segment-track:transparent;--lg-segment-thumb:#ebebf54d;--lg-segment-label:#fff;--lg-segment-lens:transparent;--lg-surface:#1c1c1fdb;--lg-surface-edge:#ffffff21;--lg-shadow:#00000061;--lg-highlight:#ebebf521;--lg-hover:#ffffff1a;--lg-separator:#ebebf529;--lg-destructive:#ff4245;--lg-track:#ebebf54d;--lg-rail:#ffffff1a;--lg-within:#ffffff17;--lg-within-active:#ffffff2b;--lg-dialog-action:#ffffff26;--lg-dialog-action-active:#ffffff3d;--lg-on:#30d158;--lg-fill:#0091ff;--lg-ring:#ffffff80;--lg-lens-shine:1;--lg-rim-shine:.13}}:where([class^=lg-],[class*=\\ lg-],.lg-input-trailing kbd,.lg-radio input,.lg-stepper button,.lg-select select,.lg-spinner>span),:where([class^=lg-],[class*=\\ lg-]):before,:where([class^=lg-],[class*=\\ lg-]):after{corner-shape:var(--lg-corner-shape,round)}.lg-glass{background-color:var(--lg-glass);background-image:var(--lg-rim,none);--lg-finish:brightness(var(--lg-gain,1)) saturate(var(--lg-saturate,1.5));-webkit-backdrop-filter:blur(var(--lg-blur,3px)) var(--lg-filter,var(--lg-finish));backdrop-filter:blur(var(--lg-blur,3px)) var(--lg-filter,var(--lg-finish));box-shadow:inset 0 0 0 .5px var(--lg-edge), 0 1px 3px var(--lg-drop);background-size:100% 100%;position:relative}.lg-glass[data-rim]{box-shadow:0 1px 3px var(--lg-drop)}.lg-glass[data-drawn]{isolation:isolate}.lg-glass[data-drawn=whole]{-webkit-backdrop-filter:none;backdrop-filter:none}.lg-drawn{z-index:-1;border-radius:inherit;pointer-events:none;position:absolute;inset:0;overflow:hidden}.lg-drawn>canvas{width:100%;height:100%;display:block;position:absolute;inset:0}.lg-drawn:after{content:\"\";background:var(--lg-rim,none) 0 0 / 100% 100%;position:absolute;inset:0}.lg-glass:after{content:\"\";border-radius:inherit;pointer-events:none;background:radial-gradient(circle 240px at var(--lg-x,50%) var(--lg-y,50%), #ffffff09, #ffffff06 50%, transparent);opacity:0;transition:opacity .22s ease-in-out;position:absolute;inset:0}.lg-glass[data-pressed]:after{opacity:1;transition-duration:0s}.lg-glass[data-variant=regular]{--lg-blur:16px}.lg-glass[data-variant=clear]{--lg-blur:.5px;background-color:var(--lg-glass-clear)}.lg-glass[data-tint]{background-color:color-mix(in srgb, var(--lg-tint) 86%, transparent)}.lg-glass[data-tint][data-variant=clear]{background-color:color-mix(in srgb, var(--lg-tint) 70%, transparent)}.lg-glass[data-interactive]{cursor:default;touch-action:manipulation;-webkit-tap-highlight-color:transparent;-webkit-touch-callout:none;-webkit-user-select:none;user-select:none;transition:background-color .2s}.lg-glass[data-interactive]:after{background:radial-gradient(circle 180px at var(--lg-x,50%) var(--lg-y,50%), #fff3, #ffffff12 55%, transparent)}.lg-glass[data-interactive][data-pressed]:not([data-tint]){background-color:var(--lg-glass-active);transition-duration:0s}.lg-glass[data-interactive][data-pressed][data-variant=clear]:not([data-tint]){background-color:var(--lg-glass-clear-active)}:is(.lg-button,.lg-input,.lg-select,.lg-stepper,.lg-segmented,.lg-dialog)[data-size=sm]{--lg-control-size:28px;--lg-control-pad:12px;--lg-control-font:13px}:is(.lg-button,.lg-input,.lg-select,.lg-stepper,.lg-segmented,.lg-dialog)[data-size=md]{--lg-control-size:32px;--lg-control-pad:14px;--lg-control-font:13px}:is(.lg-button,.lg-input,.lg-select,.lg-stepper,.lg-segmented,.lg-dialog)[data-size=lg]{--lg-control-size:40px;--lg-control-pad:16px;--lg-control-font:14px}.lg-button{height:var(--lg-control-size,40px);padding:0 var(--lg-control-pad,16px);border-radius:calc(var(--lg-control-size,40px) / 2);color:var(--lg-foreground);font:inherit;font-size:var(--lg-control-font,14px);cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent;-webkit-touch-callout:none;-webkit-user-select:none;user-select:none;--lg-glass:var(--lg-field-glass);--lg-glass-active:var(--lg-field-glass-active);--lg-saturate:var(--lg-field-saturate);--lg-gain:var(--lg-field-gain);--lg-rim-shine:var(--lg-field-shine);--lg-rim-lit:along;border:0;justify-content:center;align-items:center;gap:8px;transition:background-color .2s;display:inline-flex}.lg-button.lg-glass[data-rim]{box-shadow:inset 0 4px 10px var(--lg-field-inner), 0 0 0 .5px var(--lg-field-outline), 1.5px 0 0 -.5px var(--lg-field-shade), -1.5px 0 0 -.5px var(--lg-field-shade), 0 1px 3px var(--lg-drop)}.lg-button[data-icon]{padding-left:calc(var(--lg-control-pad,16px) - 4px)}.lg-button[data-icon=only]{width:var(--lg-control-size,40px);padding:0}.lg-button>svg{flex:none;width:20px;height:20px}.lg-button[data-tint]{background-color:var(--lg-glass)}.lg-button:is(:active,[data-pressed]){background-color:var(--lg-glass-active);transition-duration:0s}@media (hover:hover) and (pointer:fine){.lg-button:hover{background-color:var(--lg-glass-active)}}.lg-button:disabled{background-color:var(--lg-glass);opacity:.35;cursor:default}.lg-button[data-destructive]:not([data-tint]){--lg-tint:var(--lg-destructive)}.lg-button:is([data-tint],[data-destructive]){color:var(--lg-tint)}.lg-button[data-variant=filled]{--lg-button-fill:var(--lg-tint,var(--lg-fill));color:#fff}.lg-button[data-destructive]:not([data-variant=filled]){--lg-button-fill:color-mix(in srgb, var(--lg-tint) 86%, transparent);color:#fff}.lg-button:is([data-variant=filled],[data-destructive]),.lg-button:is([data-variant=filled],[data-destructive]):disabled{background-color:var(--lg-button-fill)}.lg-button:is([data-variant=filled],[data-destructive]):is(:active,[data-pressed]){background-color:color-mix(in srgb, var(--lg-button-fill) 85%, #000)}@media (hover:hover) and (pointer:fine){.lg-button:is([data-variant=filled],[data-destructive]):hover{background-color:color-mix(in srgb, var(--lg-button-fill) 88%, #fff)}.lg-button:is([data-variant=filled],[data-destructive]):hover:is(:active,[data-pressed]){background-color:color-mix(in srgb, var(--lg-button-fill) 85%, #000)}}.lg-button[data-morphing]{white-space:nowrap;justify-content:flex-start;overflow:clip}.lg-button-spinner{opacity:var(--lg-spin,1);scale:calc(.5 + .5 * var(--lg-spin,1))}.lg-button-spinner[data-slide]{margin-inline-end:calc((var(--lg-spin,1) - 1) * 20px)}.lg-button.lg-button[data-loading]{cursor:default}.lg-button.lg-button[data-loading]:not([data-variant=filled],[data-destructive]){background-color:var(--lg-glass)}.lg-button.lg-button[data-loading]:is([data-variant=filled],[data-destructive]){background-color:var(--lg-button-fill)}.lg-button:focus-visible,.lg-tab:focus-visible,.lg-switch:focus-visible,.lg-menu-item:focus-visible{outline:2px solid var(--lg-ring);outline-offset:2px}.lg-tab-bar{--lg-tab-width:84px;--lg-tab-height:32px;--lg-tab-inset:4px;--lg-thumb-inset:0px;--lg-lens-grow-x:27px;--lg-lens-grow-y:20px;padding:var(--lg-tab-inset);border-radius:calc(var(--lg-tab-height) / 2 + var(--lg-tab-inset));touch-action:pan-y;-webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none;display:inline-flex;position:relative}.lg-tab-bar-glass{border-radius:inherit;pointer-events:none;position:absolute;inset:0}:is(.lg-tab-bar,.lg-segmented)>.lg-tab-bar-glass{--lg-glass:var(--lg-field-glass);--lg-saturate:var(--lg-field-saturate);--lg-gain:var(--lg-field-gain);--lg-rim-shine:var(--lg-field-shine);--lg-rim-lit:along}:is(.lg-tab-bar,.lg-segmented)>.lg-tab-bar-glass.lg-glass[data-rim]{box-shadow:inset 0 4px 10px var(--lg-field-inner), 0 0 0 .5px var(--lg-field-outline), 1.5px 0 0 -.5px var(--lg-field-shade), -1.5px 0 0 -.5px var(--lg-field-shade), 0 1px 3px var(--lg-drop)}.lg-tab-bar-glass:before{content:\"\";border-radius:inherit;background:radial-gradient(circle 260px at var(--lg-x,20%) 50%, #ffffff17, #ffffff0b 60%, transparent);opacity:0;transition:opacity .16s;position:absolute;inset:0}:is(.lg-tab-bar,.lg-segmented)[data-lifted] .lg-tab-bar-glass:before{opacity:1;transition-duration:.12s}.lg-tab-labels{--lg-room-x:calc(var(--lg-lens-grow-x) / 2 + 4px);--lg-room-y:calc(var(--lg-lens-grow-y) / 2 + 4px);z-index:1;margin:calc(var(--lg-room-y) * -1) calc(var(--lg-room-x) * -1);padding:var(--lg-room-y) var(--lg-room-x);pointer-events:none;will-change:transform;display:flex;position:relative}.lg-tab-lensed{top:var(--lg-tab-inset);left:var(--lg-tab-inset);color:var(--lg-tab-selected,var(--lg-foreground));visibility:hidden;position:absolute}:is(.lg-tab-bar,.lg-segmented)[data-lensing] .lg-tab-tint{visibility:hidden}.lg-tab,.lg-tab-copy{width:var(--lg-tab-width);height:var(--lg-tab-height);font:inherit;flex:none;justify-content:center;align-items:center;font-size:14px;display:flex}.lg-tab{z-index:1;border-radius:calc(var(--lg-tab-height) / 2);color:var(--lg-muted);cursor:pointer;pointer-events:auto;-webkit-touch-callout:none;background:0 0;border:0;padding:0;text-decoration:none;transition:color .2s;position:relative}.lg-tab:focus-visible{outline-offset:-2px}.lg-tab-face{display:contents}.lg-tab-bar:not([data-away]) .lg-tab[data-selected]>.lg-tab-face{color:#0000}.lg-tab-text{text-box:trim-both cap alphabetic;display:block}.lg-tab-bar[data-icons]{--lg-tab-width:72px;--lg-tab-height:52px;--lg-lens-grow-x:24px;--lg-lens-grow-y:16px;--lg-tab-selected:color-mix(in srgb, var(--lg-fill), var(--lg-tab-vivid))}.lg-tab-bar[data-icons] :is(.lg-tab,.lg-tab-copy){flex-direction:column;gap:1px;font-size:10px;font-weight:500}.lg-tab-bar[data-icons] .lg-tab{color:var(--lg-foreground)}.lg-tab-icon{display:flex}.lg-tab-icon>svg{width:26px;height:26px}@media (hover:hover) and (pointer:fine){.lg-tab:hover{color:var(--lg-foreground)}}.lg-tab-lens,.lg-tab-tint,.lg-segmented-thumb{top:calc(var(--lg-tab-inset) + var(--lg-thumb-inset));left:calc(var(--lg-tab-inset) + var(--lg-thumb-inset));width:calc(var(--lg-tab-width) - 2 * var(--lg-thumb-inset));height:calc(var(--lg-tab-height) - 2 * var(--lg-thumb-inset));border-radius:calc(var(--lg-tab-height) / 2 - var(--lg-thumb-inset));pointer-events:none;transform:translateX(calc(var(--lg-tab-width) * var(--lg-index,0)));will-change:transform;transition:opacity .14s;position:absolute}.lg-tab-tint{z-index:1;color:var(--lg-tab-selected,var(--lg-foreground));overflow:hidden}.lg-tab-row{height:var(--lg-tab-height);margin:calc(var(--lg-thumb-inset) * -1) 0 0 calc(var(--lg-thumb-inset) * -1);transform:translateX(calc(var(--lg-tab-width) * var(--lg-index,0) * -1));transform-origin:0 0;will-change:transform;display:flex}.lg-tab-lens.lg-glass{z-index:2;-webkit-backdrop-filter:none;backdrop-filter:none;box-shadow:0 calc(7px / var(--lg-lift-y,1)) calc(11px / var(--lg-lift-y,1)) color-mix(in srgb, var(--lg-lens-drop) calc(var(--lg-lift,0) * 100%), transparent);background-color:#0000;background-image:none;transition:opacity .14s,background-color .14s}.lg-tab-bar[data-lifted] .lg-tab-lens.lg-glass{background-color:var(--lg-lens);transition-duration:.1s}.lg-tab-lens:before{content:\"\";border-radius:inherit;background:var(--lg-selection);transition:opacity .14s;position:absolute;inset:0}.lg-tab-bar .lg-tab-lens:before{background:var(--lg-tab-selection)}.lg-tab-bar .lg-tab-tint{background-color:var(--lg-tab-well);transition:opacity .14s,background-color .14s}.lg-tab-bar[data-lifted] .lg-tab-tint{background-color:#0000;transition-duration:.1s}.lg-tab-bar[data-lensing] .lg-tab-tint{visibility:visible}.lg-tab-bar[data-lensing] .lg-tab-row{visibility:hidden}.lg-tab-bar .lg-tab-lensed{z-index:2}.lg-tab-lens[data-pressed]:after{opacity:.2}.lg-tab-bar[data-lifted] .lg-tab-lens:before{opacity:0;transition-duration:.1s}.lg-tab-rim{border-radius:inherit;opacity:var(--lg-lift,0);position:absolute;inset:0}:is(.lg-tab-bar,.lg-segmented)[data-refracting] .lg-tab-rim{background:var(--lg-rim,none) 0 0 / 100% 100%}:is(.lg-tab-bar,.lg-segmented)[data-refracting][data-light] .lg-tab-rim{background-image:var(--lg-rim-bright,var(--lg-rim,none))}.lg-segmented[data-refracting][data-light] .lg-tab-lens.lg-glass,.lg-tab-bar[data-under][data-light] .lg-tab-lens.lg-glass{z-index:0}.lg-tab-bar[data-under][data-light] .lg-tab-lens.lg-glass,.lg-segmented[data-refracting][data-light] .lg-tab-rim{-webkit-backdrop-filter:var(--lg-filter,none);backdrop-filter:var(--lg-filter,none)}.lg-tab-bar[data-light] .lg-tab-lens:before{opacity:var(--lg-rest,1);transition:none}.lg-tab-bar[data-light] .lg-tab-lens.lg-glass{background-color:color-mix(in srgb, var(--lg-lens) calc(var(--lg-under,0) * 100%), transparent);transition:opacity .14s}:is(.lg-tab-bar,.lg-segmented)[data-hidden] :is(.lg-tab-lens,.lg-tab-tint,.lg-segmented-thumb),:is(.lg-tab-bar,.lg-segmented):not([data-ready]):not(:has([data-selected])) :is(.lg-tab-lens,.lg-tab-tint,.lg-segmented-thumb){opacity:0}.lg-segmented{--lg-tab-width:84px;--lg-tab-height:var(--lg-control-size,32px);--lg-tab-inset:0px;--lg-thumb-inset:2px;--lg-lens-grow-x:24px;--lg-lens-grow-y:16px;--lg-tab-selected:var(--lg-segment-label);border-radius:calc(var(--lg-tab-height) / 2);touch-action:pan-y;-webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none;display:inline-flex;position:relative}.lg-segmented>.lg-tab-bar-glass{background-image:var(--lg-rim,none), linear-gradient(var(--lg-segment-track) 0 0)}.lg-segmented :is(.lg-tab,.lg-tab-copy){font-size:13px}.lg-segmented .lg-tab,.lg-segmented .lg-tab:hover{color:var(--lg-segment-label)}.lg-segmented :is(.lg-tab,.lg-tab-copy)[data-selected]{font-weight:500}.lg-segmented .lg-tab-tint{display:none}.lg-segmented-thumb{background:var(--lg-segment-thumb)}.lg-segmented[data-lifted] .lg-segmented-thumb{opacity:0;transition-duration:.1s}.lg-segmented .lg-tab-lens:before{content:none}.lg-segmented[data-lifted] .lg-tab-lens.lg-glass{background-color:var(--lg-segment-lens);transition-duration:.1s}.lg-input{box-sizing:border-box;width:100%;max-width:360px;height:var(--lg-control-size,40px);padding:0 var(--lg-control-pad,14px);border-radius:calc(var(--lg-control-size,40px) / 2);color:var(--lg-foreground);--lg-glass:var(--lg-field-glass);--lg-saturate:var(--lg-field-saturate);--lg-gain:var(--lg-field-gain);--lg-rim-shine:var(--lg-field-shine);--lg-rim-lit:along;align-items:center;gap:10px;display:flex}.lg-input.lg-glass[data-rim]{box-shadow:inset 0 4px 10px var(--lg-field-inner), 0 0 0 .5px var(--lg-field-outline), 1.5px 0 0 -.5px var(--lg-field-shade), -1.5px 0 0 -.5px var(--lg-field-shade), 0 1px 3px var(--lg-drop)}.lg-input input{min-width:0;height:100%;color:inherit;font:inherit;font-size:var(--lg-control-font,14px);background:0 0;border:0;outline:0;flex:1;padding:0}.lg-input input::placeholder{color:var(--lg-placeholder)}.lg-input input::-webkit-search-cancel-button{display:none}.lg-input-icon{width:16px;height:16px;color:var(--lg-placeholder);opacity:var(--lg-vibrant-icon);flex:none;place-items:center;display:grid}.lg-input-icon>svg{width:100%;height:100%}.lg-input[data-drawn] input:placeholder-shown,.lg-input[data-drawn] .lg-input-icon{mix-blend-mode:var(--lg-vibrant-blend)}.lg-input[data-drawn] input:placeholder-shown{caret-color:var(--lg-vibrant)}.lg-input[data-drawn] input::placeholder,.lg-input[data-drawn] .lg-input-icon{color:var(--lg-vibrant)}.lg-input[data-focus-ring]{outline:2px solid var(--lg-ring);outline-offset:2px}.lg-input-trailing{color:var(--lg-placeholder);flex:none;align-items:center;gap:6px;font-size:12px;display:flex}.lg-input-trailing kbd{box-sizing:border-box;min-width:20px;height:20px;color:var(--lg-muted);background:var(--lg-within);box-shadow:inset 0 0 0 .5px color-mix(in srgb, currentColor 30%, transparent);border-radius:6px;place-items:center;padding:0 5px;font:500 12px/1 ui-monospace,SFMono-Regular,Menlo,monospace;display:grid}.lg-input-trailing:has(>kbd:only-child){margin-inline-end:-4px}.lg-input-clear{width:32px;height:min(32px,100%);color:var(--lg-input-clear);cursor:pointer;background:0 0;border:0;border-radius:50%;flex:none;place-items:center;margin-inline-end:-10px;padding:0;display:grid}.lg-input-clear svg{width:14px;height:14px}.lg-input-clear:active{color:var(--lg-foreground)}.lg-input:has(input:disabled){color:var(--lg-placeholder)}.lg-input input:disabled{-webkit-text-fill-color:currentColor;opacity:1}.lg-input:has(input:disabled) .lg-input-icon,.lg-input input:disabled::placeholder{opacity:.5}.lg-switch-thumb,.lg-slider-thumb{--lg-settled:calc(1 - var(--lg-lift,0));--lg-thumb-blur:calc(2px * var(--lg-settled) + var(--lg-thumb-frost,.5px) * var(--lg-lift,0));pointer-events:none;-webkit-backdrop-filter:blur(var(--lg-thumb-blur)) brightness(calc(1 + .15 * var(--lg-settled))) saturate(1.5);backdrop-filter:blur(var(--lg-thumb-blur)) brightness(calc(1 + .15 * var(--lg-settled))) saturate(1.5);border-radius:999px;position:absolute}.lg-ahead-thumb{-webkit-backdrop-filter:blur(2px)brightness(1.15)saturate(1.5);backdrop-filter:blur(2px)brightness(1.15)saturate(1.5)}.lg-switch-thumb,.lg-slider-thumb,.lg-ahead-thumb{box-shadow:0 6px 24px #0003,inset 0 0 0 1.5px #ffffff80,inset 0 2px 1px #ffffff73,inset 2px 7px 24px #00000017,inset -2px -7px 24px #ffffff29}.lg-ahead-thumb{border-radius:999px;width:55px;height:34px;position:absolute;top:40px;left:40px}.lg-thumb-face{border-radius:inherit;background:#fff;position:absolute;inset:0}.lg-switch{--lg-scale:calc(26 / 67);width:calc(160px * var(--lg-scale));height:calc(67px * var(--lg-scale));height:round(calc(67px * var(--lg-scale)), 2px);cursor:pointer;touch-action:pan-y;-webkit-tap-highlight-color:transparent;background:0 0;border:0;border-radius:999px;flex:none;padding:0;position:relative}.lg-switch:before{content:\"\";inset:min(0px, calc((67px * var(--lg-scale) - 44px) / 2)) -8px;position:absolute}.lg-switch-bed{pointer-events:none;position:absolute;inset:-6px -12px}.lg-switch-track,.lg-switch-fill{border-radius:999px;position:absolute}.lg-switch-track{background:var(--lg-off,var(--lg-track));inset:6px 12px}.lg-switch-fill{background:var(--lg-on);opacity:0;inset:0}.lg-switch-inset{visibility:hidden}.lg-switch-inset .lg-switch-track{width:calc((100% - 24px) * (.85 + .1 * var(--lg-lift,0)));height:calc((100% - 12px) * .75 * (.525 + .45 * var(--lg-lift,0)));margin:auto;inset:0}.lg-switch-thumb{top:50%;left:calc(-21.95px * var(--lg-scale));width:calc(146px * var(--lg-scale));height:calc(92px * var(--lg-scale));transform:translateY(-50%)scale(.65)}.lg-switch[aria-checked=true] .lg-switch-fill{opacity:1}.lg-switch[aria-checked=true] .lg-switch-thumb{transform:translate(calc(57.9px * var(--lg-scale)), -50%) scale(.65)}.lg-switch:disabled{opacity:.35;cursor:default}.lg-slider{width:100%;height:40px;position:relative}.lg-slider-bed{pointer-events:none;position:absolute;inset:-4px -16px}.lg-slider-track{background:var(--lg-rail);border-radius:3px;height:6px;position:absolute;inset:21px 16px auto}.lg-slider-fill{width:calc((100% - 36px) * var(--lg-progress) + 18px);border-radius:inherit;background:var(--lg-fill);height:100%;display:block}.lg-slider-magnified{visibility:hidden}.lg-slider-magnified .lg-slider-track{height:calc(var(--lg-slider-line,8px) * (.6 + .4 * var(--lg-lift,0)));border-radius:999px;margin:auto 0;inset:0 16px}.lg-slider-magnified .lg-slider-fill{--lg-travel:calc((100% - 36px) * var(--lg-progress));width:calc(var(--lg-travel) + min(18px, var(--lg-travel) * 4) + max(0px, 18px - (100% - 36px - var(--lg-travel)) * 4))}.lg-slider-thumb{top:0;left:calc((100% - 36px) * var(--lg-progress) - 12px);width:60px;height:40px;scale:.6}.lg-slider input{z-index:1;cursor:pointer;appearance:none;touch-action:pan-y;-webkit-tap-highlight-color:transparent;background:0 0;outline:none;width:100%;height:40px;margin:0;display:block;position:relative}.lg-slider input::-webkit-slider-runnable-track{background:0 0;height:6px}.lg-slider input::-webkit-slider-thumb{width:36px;height:40px;box-shadow:none;opacity:0;touch-action:none;appearance:none;background:0 0;border:0;margin-top:-17px}.lg-slider input::-moz-range-track{background:0 0;height:6px}.lg-slider input::-moz-range-thumb{width:36px;height:40px;box-shadow:none;opacity:0;background:0 0;border:0}.lg-slider:has(input:focus-visible) .lg-slider-thumb{outline:2px solid var(--lg-ring);outline-offset:3px}.lg-slider:has(input:disabled){opacity:.35}.lg-slider input:disabled{cursor:default}.lg-menu{display:inline-flex;position:relative}.lg-menu-card{z-index:10;box-sizing:border-box;width:200px;color:var(--lg-foreground);transform-origin:calc(100% - 20px) 20px;touch-action:none;-webkit-user-select:none;user-select:none;border-radius:20px;font-size:14px;position:absolute;top:0;right:0}.lg-menu-card[data-held=start]{transform-origin:20px 20px;left:0;right:auto}.lg-menu-card[data-side=top]{top:auto;bottom:0}.lg-menu-card[data-phase=leaving]{pointer-events:none}.lg-menu-card[data-phase=ahead]{opacity:.01;pointer-events:none;position:fixed;top:0;left:0}.lg-menu-card[data-phase=ahead] .lg-menu-surface{left:0;right:auto}.lg-menu-surface.lg-glass{--lg-blur:12px;border-radius:inherit;width:100%;height:100%;box-shadow:inset 0 0 0 .5px var(--lg-edge), 0 12px 40px var(--lg-shadow);pointer-events:none;position:absolute;top:0;right:0}.lg-menu-surface.lg-glass[data-rim]{box-shadow:0 12px 40px var(--lg-shadow)}.lg-menu-card[data-held=start] .lg-menu-surface{left:0;right:auto}.lg-menu-card[data-morphing] .lg-menu-surface.lg-glass{--lg-drop-edge:calc(1 - var(--lg-landed,0));box-shadow:inset 0 0 0 .5px color-mix(in srgb, var(--lg-edge) calc(var(--lg-drop-edge) * 100%), transparent), inset 0 1px 1px rgb(255 255 255/calc(.22 * var(--lg-drop-edge))), inset 0 -1px 1px rgb(255 255 255/calc(.08 * var(--lg-drop-edge))), inset 0 0 10px rgb(255 255 255/calc(.12 * var(--lg-drop-edge))), 0 12px 40px var(--lg-shadow);background-image:none}.lg-menu-card[data-morphing] .lg-menu-surface.lg-glass:not([data-drawn]):before{content:\"\";border-radius:inherit;background:var(--lg-rim,none) 0 0 / 100% 100%;opacity:var(--lg-landed,0);position:absolute;inset:0}.lg-menu-glyph{pointer-events:none;place-items:center;width:40px;height:40px;display:grid;position:absolute;top:0;right:0}.lg-menu-card[data-held=start] .lg-menu-glyph{left:0;right:auto}.lg-menu-glyph>svg{width:20px;height:20px}.lg-menu-content{flex-direction:column;padding:6px;display:flex;position:relative}.lg-menu-card:after{content:\"\";border-radius:inherit;pointer-events:none;opacity:0;background:linear-gradient(135deg,#ffffff1c,#ffffff06);transition:opacity .12s ease-out;position:absolute;inset:0}.lg-menu-card[data-pressed]:after{opacity:1}.lg-menu-plate{background:var(--lg-highlight);opacity:0;pointer-events:none;border-radius:14px;transition:transform .1s cubic-bezier(.2,.8,.2,1),opacity 80ms ease-out;position:absolute;top:0;left:0}.lg-menu-item{z-index:1;min-height:32px;color:inherit;font:inherit;text-align:left;cursor:pointer;background:0 0;border:0;border-radius:14px;align-items:center;gap:10px;padding:6px 12px;display:flex;position:relative}.lg-menu-icon{flex:none;justify-content:center;align-items:center;width:20px;height:20px;display:flex}.lg-menu-icon>svg{width:18px;height:18px}.lg-menu-item:focus-visible{outline-offset:-2px;background:var(--lg-highlight)}@media (hover:hover) and (pointer:fine){.lg-menu-item:hover:not(:disabled){background:var(--lg-highlight)}}.lg-menu-card[data-scrubbing] .lg-menu-item{background:0 0;outline:none}.lg-menu-item[data-destructive]{color:var(--lg-destructive)}.lg-menu-item:disabled{opacity:.38;cursor:default}.lg-menu-separator{border-top:.5px solid var(--lg-separator);flex:none;margin:7px 11px}@media (pointer:coarse){.lg-context-menu{-webkit-touch-callout:none;-webkit-user-select:none;user-select:none}}.lg-menu-card.lg-context-menu-card{z-index:20;background:0 0;border:0;outline:none;width:max-content;min-width:200px;max-width:min(320px,100vw - 16px);margin:0;padding:0;position:fixed;inset:auto;overflow:visible}.lg-context-menu-card .lg-menu-surface{left:0;right:auto}.lg-context-menu-card[data-x=end] .lg-menu-surface{left:auto;right:0}.lg-context-menu-card[data-y=end] .lg-menu-surface{top:auto;bottom:0}.lg-context-menu-card .lg-menu-content{transform-origin:0 0}.lg-context-menu-card[data-x=end] .lg-menu-content{transform-origin:100% 0}.lg-context-menu-card[data-y=end] .lg-menu-content{transform-origin:0 100%}.lg-context-menu-card[data-x=end][data-y=end] .lg-menu-content{transform-origin:100% 100%}.lg-context-menu-card[data-phase=ahead]{top:0;left:0}.lg-combobox{width:100%;max-width:360px;display:flex;position:relative}.lg-combobox-field.lg-input{max-width:none;padding-inline-end:40px}.lg-combobox-toggle{top:50%;width:28px;height:28px;color:var(--lg-foreground);opacity:.6;cursor:pointer;-webkit-tap-highlight-color:transparent;background:0 0;border:0;border-radius:50%;place-items:center;margin-top:-14px;padding:0;display:grid;position:absolute;inset-inline-end:6px}.lg-combobox-toggle>svg{transition:transform .2s cubic-bezier(.2,.8,.2,1)}.lg-combobox-toggle[aria-expanded=true]>svg{transform:rotate(180deg)}.lg-combobox[data-disabled] .lg-combobox-toggle{opacity:.3;cursor:default}.lg-combobox-card{z-index:20;box-sizing:border-box;color:var(--lg-foreground);background:0 0;border:0;border-radius:20px;margin:0;padding:0;font-size:14px;position:fixed;inset:auto;overflow:visible}.lg-combobox-card>.lg-menu-surface{transform-origin:50% 0}.lg-combobox-card[data-side=top]>.lg-menu-surface,.lg-combobox-card[data-side=top]>.lg-combobox-list{transform-origin:50% 100%}.lg-combobox-card[data-phase=leaving]{pointer-events:none}.lg-combobox-card[data-phase=ahead]{opacity:.01;pointer-events:none}.lg-combobox-list{box-sizing:border-box;max-height:min(var(--lg-combobox-height,264px), var(--lg-combobox-room,264px));border-radius:inherit;overscroll-behavior:contain;transform-origin:50% 0;flex-direction:column;padding:6px;scroll-padding-block:6px;display:flex;position:relative;overflow-y:auto}.lg-combobox-list>.lg-menu-plate{width:calc(100% - 12px);left:6px}.lg-combobox-option{box-sizing:border-box;cursor:pointer;-webkit-user-select:none;user-select:none;border-radius:14px;flex:none;justify-content:space-between;align-items:center;gap:10px;min-height:32px;padding:6px 12px;display:flex;position:relative}.lg-combobox-option>span{text-overflow:ellipsis;white-space:nowrap;min-width:0;overflow:hidden}.lg-combobox-option>svg{flex:none}.lg-combobox-option[aria-disabled=true]{opacity:.38;cursor:default}.lg-combobox-empty{opacity:.6;padding:8px 12px}@media (prefers-reduced-motion:reduce){.lg-menu-plate{transition:opacity 80ms ease-out}.lg-menu-card,.lg-combobox-card{animation:.1s ease-out lg-menu-fade}}@keyframes lg-menu-fade{0%{opacity:0}}@media (prefers-reduced-transparency:reduce),(prefers-contrast:more){.lg-glass{background-color:canvas;background-image:linear-gradient(var(--lg-glass), var(--lg-glass));-webkit-backdrop-filter:none;backdrop-filter:none}.lg-switch-thumb,.lg-slider-thumb{-webkit-backdrop-filter:none;backdrop-filter:none}.lg-thumb-face{opacity:1!important}.lg-drawn{display:none}.lg-input[data-drawn] :is(input,.lg-input-icon){mix-blend-mode:normal;caret-color:auto}.lg-input[data-drawn] input::placeholder,.lg-input[data-drawn] .lg-input-icon{color:var(--lg-placeholder)}}@media (prefers-contrast:more){.lg-glass{outline:1px solid color-mix(in srgb, currentColor 55%, transparent);outline-offset:-1px}}.lg-sheet,.lg-dialog{width:100%;max-width:none;height:100%;max-height:none;color:var(--lg-foreground);background:0 0;border:0;margin:0;padding:0;position:fixed;inset:0;overflow:clip}.lg-sheet:not([open]),.lg-dialog:not([open]){display:none}:is(.lg-sheet,.lg-dialog)[data-ahead]:not([open]){opacity:.01;pointer-events:none;display:block}.lg-dialog[data-ahead]:not([open]){place-items:center;display:grid}[data-ahead]>.lg-sheet-panel{min-height:320px}[data-ahead]>.lg-dialog-card{min-height:150px}[data-ahead]>.lg-modal-card{min-height:320px}.lg-sheet::backdrop,.lg-dialog::backdrop{background:0 0}.lg-sheet-scrim,.lg-dialog-scrim{background:var(--lg-scrim,#0003);opacity:0;position:absolute;inset:0}.lg-sheet-panel.lg-glass{--lg-blur:16px;--lg-sheet-gap:8px;right:0;bottom:max(var(--lg-sheet-inset,var(--lg-sheet-gap)), env(safe-area-inset-bottom,0px));box-sizing:border-box;width:min(100% - 2 * var(--lg-sheet-inset,var(--lg-sheet-gap)), var(--lg-sheet-width,580px));max-height:calc(100% - 2 * var(--lg-sheet-inset,var(--lg-sheet-gap)) - 18px);border-radius:var(--lg-sheet-radius,36px);box-shadow:inset 0 0 0 .5px var(--lg-edge), 0 12px 40px var(--lg-shadow);touch-action:none;will-change:transform;flex-direction:column;margin:0 auto;display:flex;position:absolute;left:0}@media (min-width:700px){.lg-sheet-panel.lg-glass{--lg-sheet-gap:20px}}.lg-sheet-panel.lg-glass[data-full-width]{--lg-sheet-tail:96px;bottom:calc(-1 * var(--lg-sheet-tail));width:auto;max-height:calc(100% - 24px + var(--lg-sheet-tail));padding-bottom:calc(var(--lg-sheet-tail) + env(safe-area-inset-bottom,0px));border-radius:var(--lg-sheet-radius,28px);margin:0}.lg-sheet-panel.lg-glass[data-rim]{box-shadow:0 12px 40px var(--lg-shadow)}.lg-sheet-panel[data-dragging]{cursor:grabbing;-webkit-user-select:none;user-select:none}.lg-sheet-handle{z-index:1;background:var(--lg-track);border-radius:2.5px;flex:none;order:-2;width:36px;height:5px;margin:6px auto 0;position:relative}.lg-sheet-bar{z-index:1;box-sizing:border-box;flex:none;order:-1;grid-template-columns:minmax(max-content,1fr) minmax(0,auto) minmax(max-content,1fr);align-items:center;column-gap:10px;min-height:52px;padding:6px 10px 0;display:grid;position:relative}.lg-sheet-bar>*{grid-row:1}.lg-sheet-handle+.lg-sheet-bar,.lg-sheet-scroll+.lg-sheet-bar{margin-top:-5px}.lg-sheet-bar .lg-sheet-title{color:inherit;letter-spacing:normal;text-align:center;text-overflow:ellipsis;text-transform:none;white-space:nowrap;border:0;grid-column:2;margin:0;padding:0;font-family:inherit;font-size:17px;font-style:normal;font-weight:600;line-height:22px;text-decoration:none;overflow:hidden}.lg-sheet-bar .lg-sheet-title:has(>:is(.lg-glass,.lg-segmented)){font-size:inherit;font-weight:400;line-height:inherit;overflow:visible}.lg-sheet-close,.lg-sheet-action{grid-column:3;justify-self:end}.lg-sheet-close[data-side=near],.lg-sheet-bar:has(>.lg-sheet-action)>.lg-sheet-close{grid-column:1;justify-self:start}button.lg-sheet-handle{z-index:2;cursor:grab;-webkit-tap-highlight-color:transparent;border:0;padding:0;position:relative}button.lg-sheet-handle:after{content:\"\";position:absolute;inset:-8px -40px -10px}button.lg-sheet-handle:focus-visible{outline:2px solid var(--lg-ring);outline-offset:3px}.lg-sheet-panel:has(>.lg-sheet-handle){--lg-sheet-over:11px}.lg-sheet-panel:has(>.lg-sheet-bar){--lg-sheet-over:52px}.lg-sheet-panel:has(>.lg-sheet-handle):has(>.lg-sheet-bar){--lg-sheet-over:58px}.lg-sheet-scroll.lg-scroll{--lg-edge-top-size:calc(var(--lg-sheet-over,0px) + 16px);margin-top:calc(-1 * var(--lg-sheet-over,0px));flex:1}.lg-sheet-panel:has(>.lg-sheet-bar)>.lg-sheet-scroll.lg-scroll{--lg-edge-top-size:var(--lg-sheet-over)}.lg-sheet-body{box-sizing:border-box;width:100%;max-width:var(--lg-sheet-width,580px);min-height:0;padding:calc(16px + var(--lg-sheet-over,0px)) 20px 20px;scroll-padding-top:var(--lg-sheet-over,0px);overscroll-behavior:contain;flex:1;margin:0 auto;overflow:hidden}.lg-sheet-panel[data-top] .lg-sheet-body{touch-action:pan-y;overflow-y:auto}.lg-dialog[open]{place-items:center;display:grid}.lg-dialog-card.lg-glass{--lg-blur:16px;box-sizing:border-box;width:min(100% - 32px, var(--lg-dialog-width,300px));border-radius:var(--lg-dialog-radius,26px);max-height:calc(100% - 32px);box-shadow:inset 0 0 0 .5px var(--lg-edge), 0 16px 48px var(--lg-shadow);will-change:transform, opacity;flex-direction:column;padding:20px 16px 16px;font-size:13px;line-height:1.3;display:flex;overflow:auto}.lg-dialog-card.lg-glass[data-rim]{box-shadow:0 16px 48px var(--lg-shadow)}.lg-dialog[data-over]>.lg-dialog-card.lg-glass{--lg-glass:var(--lg-surface);--lg-blur:30px}.lg-dialog[data-over]>.lg-dialog-scrim{background:var(--lg-scrim-over,#0000005c)}.lg-dialog-card .lg-dialog-title{letter-spacing:0;border:0;margin:0 4px;padding:0;font-size:13px;font-weight:700;line-height:1.3}.lg-dialog-card .lg-dialog-description{color:var(--lg-foreground);margin:8px 4px 0;padding:0;font-size:13px;line-height:1.3}.lg-dialog-actions{gap:8px;margin-top:16px;display:flex}.lg-dialog-actions>*{flex:1;justify-content:center}.lg-dialog-actions>.lg-button.lg-glass[data-within]:not([data-variant=filled]){--lg-glass:var(--lg-dialog-action);--lg-glass-active:var(--lg-dialog-action-active)}.lg-dialog-actions:has(>:nth-child(3)){flex-direction:column}.lg-dialog-actions:has(>:nth-child(3))>*{flex:none}.lg-modal-card.lg-dialog-card.lg-glass{width:min(100% - 32px, var(--lg-modal-width,520px));max-height:min(100% - 64px, var(--lg-modal-height,100%));--lg-glass:var(--lg-surface);--lg-blur:30px;border-radius:var(--lg-modal-radius,16px);padding:0;font-size:15px;line-height:1.4;overflow:hidden}.lg-modal-scroll{flex:1}.lg-modal-body{overscroll-behavior:contain;flex:1;min-height:0;padding:20px;overflow:auto}.lg-modal-bar.lg-sheet-bar{z-index:1;min-height:48px;padding:0 10px;position:absolute;inset:0 0 auto}.lg-modal-bar.lg-sheet-bar:not(:has(>.lg-sheet-title>:is(.lg-glass,.lg-segmented))){grid-template-columns:auto minmax(0,1fr) auto}.lg-modal-bar .lg-sheet-title:not(:has(>:is(.lg-glass,.lg-segmented))){text-align:start;font-size:13px;font-weight:700;line-height:16px}.lg-modal-card:has(>.lg-modal-bar) .lg-modal-scroll{--lg-edge-top-size:48px}.lg-modal-card:has(>.lg-modal-bar) .lg-modal-body{padding-top:68px;scroll-padding-top:68px}.lg-modal-footer{flex-wrap:wrap;flex:none;justify-content:flex-end;gap:8px;padding:0 20px 20px;display:flex}.lg-scroll{--lg-edge-top:0;--lg-edge-top-size:24px;--lg-edge-bottom:0;--lg-edge-bottom-size:0px;flex-direction:column;min-height:0;display:flex;position:relative}.lg-scroll[data-soften=filter]{--lg-edge-fade:linear-gradient(to bottom, #0006 0, #00000080 calc(.6 * var(--lg-edge-top-size)), #000c calc(.85 * var(--lg-edge-top-size)), #000 var(--lg-edge-top-size));-webkit-mask-image:var(--lg-edge-fade);-webkit-mask-image:var(--lg-edge-fade);mask-image:var(--lg-edge-fade)}.lg-scroll[data-soften=filter][data-foot]{--lg-edge-fade:linear-gradient(to bottom, #0006 0, #00000080 calc(.6 * var(--lg-edge-top-size)), #000c calc(.85 * var(--lg-edge-top-size)), #000 var(--lg-edge-top-size), #000 calc(100% - var(--lg-edge-bottom-size)), #000c calc(100% - .85 * var(--lg-edge-bottom-size)), #00000080 calc(100% - .6 * var(--lg-edge-bottom-size)), #0006 100%)}.lg-scroll{--lg-scroll-around:var(--lg-glass)}@supports (color:rgb(from red r g b / calc(alpha * 2))){.lg-scroll[data-soften=filter]>:not(.lg-scroll-edge){--lg-glass:rgb(from var(--lg-scroll-around) r g b / calc(alpha * (2 - alpha)))}}.lg-scroll-edge{height:var(--lg-edge-top-size);pointer-events:none;display:none;position:absolute;inset:0 0 auto}.lg-scroll[data-soften=backdrop][data-under]>.lg-scroll-edge:not([data-foot]),.lg-scroll[data-soften=backdrop][data-over]>.lg-scroll-edge[data-foot]{display:block}.lg-scroll-edge[data-foot]{height:var(--lg-edge-bottom-size);inset:auto 0 0}.lg-sheet-scroll{border-radius:inherit}.lg-sheet-scroll>.lg-scroll-edge{border-start-start-radius:inherit;border-start-end-radius:inherit;overflow:hidden}.lg-scroll-edge>i{--lg-edge-blur:2px;--lg-edge-end:100%;--lg-edge-mask:linear-gradient(to bottom, #000 calc(var(--lg-edge-end) - 40%), transparent var(--lg-edge-end));opacity:var(--lg-edge-top);-webkit-backdrop-filter:blur(var(--lg-edge-blur));backdrop-filter:blur(var(--lg-edge-blur));-webkit-mask-image:var(--lg-edge-mask);-webkit-mask-image:var(--lg-edge-mask);mask-image:var(--lg-edge-mask);position:absolute;inset:0}.lg-scroll-edge[data-foot]>i{--lg-edge-mask:linear-gradient(to top, #000 calc(var(--lg-edge-end) - 40%), transparent var(--lg-edge-end));opacity:var(--lg-edge-bottom)}.lg-scroll-edge:not([data-bar],[data-foot]):after{content:\"\";opacity:calc(.7 * var(--lg-edge-top));background:linear-gradient(to bottom, var(--lg-scroll-around), transparent 90%);position:absolute;inset:0}.lg-scroll-edge>i:nth-child(2){--lg-edge-blur:4px;--lg-edge-end:92%}.lg-scroll-edge>i:nth-child(3){--lg-edge-blur:6px;--lg-edge-end:82%}.lg-scroll-edge>i:nth-child(4){--lg-edge-blur:10px;--lg-edge-end:70%}.lg-scroll[data-soften=backdrop]:has(>.lg-scroll-edge[data-bar])>:first-child{--lg-edge-fade:linear-gradient(to bottom, #0006 0, #00000080 calc(.6 * var(--lg-edge-top-size)), #000c calc(.85 * var(--lg-edge-top-size)), #000 var(--lg-edge-top-size));-webkit-mask-image:var(--lg-edge-fade);-webkit-mask-image:var(--lg-edge-fade);mask-image:var(--lg-edge-fade)}.lg-scroll[data-soften=backdrop][data-foot]>:first-child{--lg-edge-fade:linear-gradient(to top, #0006 0, #00000080 calc(.6 * var(--lg-edge-bottom-size)), #000c calc(.85 * var(--lg-edge-bottom-size)), #000 var(--lg-edge-bottom-size));-webkit-mask-image:var(--lg-edge-fade);-webkit-mask-image:var(--lg-edge-fade);mask-image:var(--lg-edge-fade)}.lg-scroll[data-soften=backdrop][data-foot]:has(>.lg-scroll-edge[data-bar])>:first-child{--lg-edge-fade:linear-gradient(to bottom, #0006 0, #00000080 calc(.6 * var(--lg-edge-top-size)), #000c calc(.85 * var(--lg-edge-top-size)), #000 var(--lg-edge-top-size), #000 calc(100% - var(--lg-edge-bottom-size)), #000c calc(100% - .85 * var(--lg-edge-bottom-size)), #00000080 calc(100% - .6 * var(--lg-edge-bottom-size)), #0006 100%)}.lg-scroll[data-soften]>:first-child{scrollbar-width:none}.lg-scroll[data-soften]>:first-child::-webkit-scrollbar{display:none}.lg-scroller{inset-block:var(--lg-edge-top-size) var(--lg-edge-bottom-size);overscroll-behavior:contain;outline:none;min-width:16px;display:none;position:absolute;inset-inline-end:0;overflow:hidden scroll}.lg-scroll[data-soften]>.lg-scroller{display:block}.lg-scroller>i{width:1px;display:block}.lg-scroll[data-soften]>:first-child{margin-inline-end:var(--lg-scroll-gutter,0px)}.lg-scroll-area{flex:1}.lg-scroll-view{flex:1;min-height:0;overflow:hidden auto}.lg-scroll-area[data-bar]>.lg-scroll-view{padding-top:var(--lg-edge-top-size);scroll-padding-top:var(--lg-edge-top-size)}.lg-scroll-area[data-foot]>.lg-scroll-view{padding-bottom:var(--lg-edge-bottom-size);scroll-padding-bottom:var(--lg-edge-bottom-size)}.lg-sidebar-wrapper{--lg-sidebar-inset:8px;box-sizing:border-box;width:100%;min-height:100svh;display:flex;position:relative}.lg-sidebar-inset{flex-direction:column;flex:1;min-width:0;display:flex;position:relative}@property --lg-sidebar-trigger-room{syntax:\"<length>\";inherits:true;initial-value:0}.lg-sidebar-wrapper,.lg-sidebar{--lg-sidebar-open:.45s cubic-bezier(.25, .8, .3, 1);--lg-sidebar-close:.33s cubic-bezier(.15, .75, .25, 1);--lg-sidebar-ease:var(--lg-sidebar-open);--lg-sidebar-room:calc(var(--lg-sidebar-width,240px) + var(--lg-sidebar-inset,0px))}.lg-sidebar{box-sizing:border-box;width:calc(var(--lg-sidebar-room) + 4px);padding:var(--lg-sidebar-inset,0px);transition:width var(--lg-sidebar-ease), padding var(--lg-sidebar-ease);flex:none;justify-content:flex-end;margin-inline-end:-4px;padding-inline-end:4px;display:flex;overflow:clip}@supports (transition-timing-function:linear(0, 1)){.lg-sidebar-wrapper,.lg-sidebar{--lg-sidebar-open:.45s linear(0, .066, .203, .356, .497, .617, .714, .789, .847, .89, .922, .945, .962, .974, .982, .988, .992, .995, .998, .999, 1);--lg-sidebar-close:.33s linear(0, .148, .267, .385, .481, .578, .652, .726, .778, .83, .867, .896, .919, .941, .956, .967, .978, .985, .993, 1)}}.lg-sidebar[data-state=collapsed]{--lg-sidebar-ease:var(--lg-sidebar-close)}.lg-sidebar-wrapper:has(>.lg-sidebar[data-state=collapsed][data-collapsible=icon]),.lg-sidebar[data-state=collapsed][data-collapsible=icon]{--lg-sidebar-room:calc(var(--lg-sidebar-width-icon,50px) + var(--lg-sidebar-inset,0px))}.lg-sidebar[data-side=end]{padding-inline:4px var(--lg-sidebar-inset,0px);justify-content:flex-start;margin-inline:-4px 0}.lg-sidebar[data-state=collapsed][data-collapsible=offcanvas]{width:0;margin-inline:0;padding-inline:0}.lg-sidebar[data-state=collapsed][data-collapsible=icon]{width:calc(var(--lg-sidebar-width-icon,50px) + var(--lg-sidebar-inset,0px) + 4px)}.lg-sidebar-wrapper>.lg-sidebar:not([data-mobile]){z-index:10;width:calc(var(--lg-sidebar-width,240px) + var(--lg-sidebar-inset,0px) + 24px);padding:var(--lg-sidebar-inset,0px);pointer-events:none;justify-content:flex-start;margin:0;padding-inline-end:24px;transition:none;position:absolute;inset-block:0;inset-inline-start:0}.lg-sidebar-wrapper>.lg-sidebar[data-side=end]:not([data-mobile]){padding-inline:24px var(--lg-sidebar-inset,0px);justify-content:flex-end;inset-inline:auto 0}.lg-sidebar-wrapper>.lg-sidebar:not([data-mobile])>.lg-sidebar-panel{pointer-events:auto}.lg-sidebar-wrapper>.lg-sidebar[data-state=collapsed][data-collapsible=offcanvas]:not([data-mobile])>.lg-sidebar-panel{translate:calc(-100% - var(--lg-sidebar-inset,0px) - 1px) 0}.lg-sidebar-wrapper>.lg-sidebar[data-side=end][data-state=collapsed][data-collapsible=offcanvas]:not([data-mobile])>.lg-sidebar-panel,.lg-sidebar-wrapper>.lg-sidebar[data-state=collapsed][data-collapsible=offcanvas]:not([data-mobile]):dir(rtl)>.lg-sidebar-panel{translate:calc(100% + var(--lg-sidebar-inset,0px) + 1px) 0}.lg-sidebar-wrapper>.lg-sidebar[data-side=end][data-state=collapsed][data-collapsible=offcanvas]:not([data-mobile]):dir(rtl)>.lg-sidebar-panel{translate:calc(-100% - var(--lg-sidebar-inset,0px) - 1px) 0}@supports not selector(:dir(rtl)){.lg-sidebar-wrapper>.lg-sidebar[data-state=collapsed][data-collapsible=offcanvas]:not([data-mobile]):is([dir=rtl],[dir=rtl] *)>.lg-sidebar-panel{translate:calc(100% + var(--lg-sidebar-inset,0px) + 1px) 0}.lg-sidebar-wrapper>.lg-sidebar[data-side=end][data-state=collapsed][data-collapsible=offcanvas]:not([data-mobile]):is([dir=rtl],[dir=rtl] *)>.lg-sidebar-panel{translate:calc(-100% - var(--lg-sidebar-inset,0px) - 1px) 0}}@property --lg-sidebar-gone{syntax:\"<number>\";inherits:false;initial-value:0}.lg-sidebar-bar{--lg-sidebar-gone:0;--lg-sidebar-span:var(--lg-sidebar-width,240px);--lg-sidebar-slide:calc(var(--lg-sidebar-span) + var(--lg-sidebar-inset,0px) + 1px);--lg-sidebar-trigger-at:max(var(--lg-sidebar-trigger-offset,calc(var(--lg-sidebar-inset,0px) + 8px)), calc(var(--lg-sidebar-inset,0px) + var(--lg-sidebar-span) - 44px - var(--lg-sidebar-gone) * var(--lg-sidebar-slide)));z-index:1;inset-block:calc(var(--lg-sidebar-inset,0px) + 8px);pointer-events:none;transition:--lg-sidebar-gone var(--lg-sidebar-ease);align-items:flex-start;display:flex;position:absolute;inset-inline-start:var(--lg-sidebar-trigger-at)}.lg-sidebar[data-side=end]>.lg-sidebar-bar{inset-inline:auto var(--lg-sidebar-trigger-at)}.lg-sidebar[data-mobile]>.lg-sidebar-bar{--lg-sidebar-span:min(var(--lg-sidebar-width-mobile,280px), 100% - 2 * var(--lg-sidebar-inset,0px));--lg-sidebar-slide:calc(var(--lg-sidebar-span) + var(--lg-sidebar-inset,0px))}.lg-sidebar[data-state=collapsed]:is([data-collapsible=offcanvas],[data-mobile])>.lg-sidebar-bar{--lg-sidebar-gone:1}.lg-sidebar[data-collapsible=icon]:not([data-mobile])>.lg-sidebar-bar{transition:inset var(--lg-sidebar-ease)}.lg-sidebar[data-state=collapsed][data-collapsible=icon]:not([data-mobile])>.lg-sidebar-bar{inset-inline-start:calc(var(--lg-sidebar-inset,0px) + (var(--lg-sidebar-width-icon,50px) - 36px) / 2)}.lg-sidebar[data-state=collapsed][data-collapsible=icon][data-side=end]:not([data-mobile])>.lg-sidebar-bar{inset-inline:auto calc(var(--lg-sidebar-inset,0px) + (var(--lg-sidebar-width-icon,50px) - 36px) / 2)}.lg-sidebar-bar>.lg-sidebar-trigger{top:calc(var(--lg-sidebar-inset,0px) + 8px);pointer-events:auto;width:36px;height:36px;position:sticky}.lg-sidebar-trigger.lg-button{transition:none}.lg-sidebar-trigger.lg-button:is(:active,[data-pressed]){background-color:var(--lg-glass);background-image:linear-gradient(var(--lg-selection), var(--lg-selection)), var(--lg-rim,none)}@media (hover:hover) and (pointer:fine){.lg-sidebar-trigger.lg-button:hover:not(:active,[data-pressed]){background-color:var(--lg-glass);background-image:linear-gradient(var(--lg-hover), var(--lg-hover)), var(--lg-rim,none)}}.lg-sidebar-trigger-slot{flex:none;align-self:flex-end;width:34px;height:34px}@property --lg-sidebar-away{syntax:\"<number>\";inherits:false;initial-value:0}@property --lg-sidebar-edge{syntax:\"<length>\";inherits:false;initial-value:0}.lg-sidebar-wrapper{--lg-sidebar-away:0;--lg-sidebar-trigger-room:0px;transition:--lg-sidebar-away var(--lg-sidebar-open)}.lg-sidebar-wrapper:has(>.lg-sidebar[data-state=collapsed][data-collapsible=offcanvas]:not([data-mobile])){--lg-sidebar-away:1;transition:--lg-sidebar-away var(--lg-sidebar-close)}.lg-sidebar-wrapper:has(>.lg-sidebar[data-trigger][data-collapsible=offcanvas]:not([data-mobile])){--lg-sidebar-trigger-room:max(0px, 44px - var(--lg-sidebar-room) * (1 - var(--lg-sidebar-away)))}@supports (width:round(down, 1.5px, 1px)){.lg-sidebar-wrapper:has(>.lg-sidebar[data-trigger][data-collapsible=offcanvas]:not([data-mobile])){--lg-sidebar-pixel:1px;--lg-sidebar-edge:calc(var(--lg-sidebar-room) * (1 - var(--lg-sidebar-away)));--lg-sidebar-trigger-room:max(0px, 44px - max(round(down, var(--lg-sidebar-edge), var(--lg-sidebar-pixel)), min(var(--lg-sidebar-pixel), var(--lg-sidebar-edge) * 1000)))}@media (-webkit-min-device-pixel-ratio:2),(min-resolution:2x){.lg-sidebar-wrapper:has(>.lg-sidebar[data-trigger][data-collapsible=offcanvas]:not([data-mobile])){--lg-sidebar-pixel:.5px}}}.lg-sidebar-wrapper:has(>.lg-sidebar[data-trigger][data-mobile]){--lg-sidebar-trigger-room:44px}.lg-sidebar-wrapper>.lg-sidebar-inset{transition:border-width var(--lg-sidebar-ease);border:0 solid #0000}.lg-sidebar-wrapper[data-resizing],.lg-sidebar-wrapper[data-resizing]>.lg-sidebar,.lg-sidebar-wrapper[data-resizing]>.lg-sidebar>*,.lg-sidebar-wrapper[data-resizing]>.lg-sidebar-inset,.lg-sidebar-wrapper[data-resizing] .lg-sidebar-trigger>svg{transition:none!important;animation:none!important}.lg-sidebar-wrapper:has(>.lg-sidebar[data-state=collapsed])>.lg-sidebar-inset{--lg-sidebar-ease:var(--lg-sidebar-close)}.lg-sidebar-wrapper:has(>.lg-sidebar:not([data-mobile],[data-side=end]))>.lg-sidebar-inset{border-inline-start-width:var(--lg-sidebar-room)}.lg-sidebar-wrapper:has(>.lg-sidebar[data-side=end]:not([data-mobile]))>.lg-sidebar-inset{border-inline-end-width:var(--lg-sidebar-room)}.lg-sidebar-wrapper:has(>.lg-sidebar[data-state=collapsed][data-collapsible=offcanvas]:not([data-mobile]))>.lg-sidebar-inset{border-inline-width:0}.lg-sidebar-panel.lg-glass{--lg-blur:16px;background-color:var(--lg-sidebar-glass);top:var(--lg-sidebar-inset,0px);box-sizing:border-box;width:var(--lg-sidebar-width,240px);max-height:calc(100svh - 2 * var(--lg-sidebar-inset,0px));border-radius:var(--lg-sidebar-radius,16px);color:var(--lg-foreground);transition:width var(--lg-sidebar-ease), translate var(--lg-sidebar-ease), visibility 0s;outline:none;flex-direction:column;flex:none;font-size:13px;line-height:1.25;display:flex;position:sticky}.lg-sidebar-wrapper>.lg-sidebar>.lg-sidebar-panel.lg-glass{align-self:flex-start;height:100%}.lg-sidebar[data-state=collapsed][data-collapsible=offcanvas] .lg-sidebar-panel{visibility:hidden;transition-delay:0s,0s,.33s}.lg-sidebar[data-state=collapsed][data-collapsible=icon] .lg-sidebar-panel{width:var(--lg-sidebar-width-icon,50px)}.lg-sidebar[data-mobile],.lg-sidebar[data-mobile][data-state=collapsed][data-collapsible]{z-index:20;width:auto;padding:var(--lg-sidebar-inset,0px);pointer-events:none;justify-content:flex-start;margin:0;transition:none;position:absolute;inset:0}.lg-sidebar[data-mobile][data-side=end],.lg-sidebar[data-mobile][data-state=collapsed][data-collapsible][data-side=end]{justify-content:flex-end}.lg-sidebar[data-mobile] .lg-sidebar-panel.lg-glass{width:min(var(--lg-sidebar-width-mobile,280px), 100%);pointer-events:auto;transition:translate var(--lg-sidebar-ease), visibility 0s}.lg-sidebar[data-mobile][data-state=collapsed] .lg-sidebar-panel.lg-glass{translate:calc(-100% - var(--lg-sidebar-inset,0px)) 0;transition-delay:0s,.35s}.lg-sidebar[data-mobile][data-state=collapsed][data-side=end] .lg-sidebar-panel.lg-glass,.lg-sidebar[data-mobile][data-state=collapsed]:dir(rtl) .lg-sidebar-panel.lg-glass{translate:calc(100% + var(--lg-sidebar-inset,0px)) 0}.lg-sidebar[data-mobile][data-state=collapsed][data-side=end]:dir(rtl) .lg-sidebar-panel.lg-glass{translate:calc(-100% - var(--lg-sidebar-inset,0px)) 0}@supports not selector(:dir(rtl)){.lg-sidebar[data-mobile][data-state=collapsed]:is([dir=rtl],[dir=rtl] *) .lg-sidebar-panel.lg-glass{translate:calc(100% + var(--lg-sidebar-inset,0px)) 0}.lg-sidebar[data-mobile][data-state=collapsed][data-side=end]:is([dir=rtl],[dir=rtl] *) .lg-sidebar-panel.lg-glass{translate:calc(-100% - var(--lg-sidebar-inset,0px)) 0}}.lg-sidebar-scrim{pointer-events:auto;transition:opacity .3s var(--lg-ease);background:#0003;position:absolute;inset:0}.lg-sidebar[data-state=collapsed] .lg-sidebar-scrim{opacity:0;pointer-events:none}.lg-sidebar-header,.lg-sidebar-footer{flex-direction:column;flex:none;gap:8px;padding:10px;display:flex}.lg-sidebar-content{overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:color-mix(in srgb, currentColor 30%, transparent) transparent;flex-direction:column;flex:1;gap:14px;min-height:0;padding:10px;display:flex;overflow:hidden auto}.lg-sidebar-header+.lg-sidebar-content{padding-top:0}.lg-sidebar-panel:has(>.lg-scroll-area[data-bar])>.lg-sidebar-header{z-index:1;position:absolute;inset:0 0 auto}.lg-sidebar-panel:has(>.lg-scroll-area[data-foot])>.lg-sidebar-footer{z-index:1;position:absolute;inset:auto 0 0}.lg-sidebar-panel>.lg-scroll-area>.lg-scroll-view>.lg-sidebar-content{flex:none;overflow:visible}.lg-sidebar-panel>.lg-scroll-area[data-bar]>.lg-scroll-view>.lg-sidebar-content{padding-top:0}.lg-sidebar-panel>.lg-scroll-area{border-radius:inherit}.lg-sidebar-panel>.lg-scroll-area>.lg-scroll-edge{border-start-start-radius:inherit;border-start-end-radius:inherit;overflow:hidden}.lg-sidebar-panel>.lg-scroll-area>.lg-scroll-edge[data-foot]{border-start-start-radius:0;border-start-end-radius:0;border-end-end-radius:inherit;border-end-start-radius:inherit}.lg-sidebar-panel.lg-glass:has(>.lg-scroll-area[data-soften=backdrop]){-webkit-backdrop-filter:none;backdrop-filter:none;background-color:#0000;background-image:none}.lg-sidebar-panel.lg-glass:has(>.lg-scroll-area[data-soften=backdrop]):before{content:\"\";z-index:-1;border-radius:inherit;background-color:var(--lg-sidebar-glass);background-image:var(--lg-rim,none);-webkit-backdrop-filter:blur(var(--lg-blur,3px)) var(--lg-filter,var(--lg-finish));backdrop-filter:blur(var(--lg-blur,3px)) var(--lg-filter,var(--lg-finish));pointer-events:none;background-size:100% 100%;position:absolute;inset:0}.lg-sidebar-panel>.lg-scroll-area>.lg-scroller{scrollbar-width:thin;scrollbar-color:color-mix(in srgb, currentColor 30%, transparent) transparent}.lg-sidebar[data-collapsible=icon] :is(.lg-sidebar-header,.lg-sidebar-footer,.lg-sidebar-content){transition:padding var(--lg-sidebar-ease)}.lg-sidebar-separator{background:var(--lg-separator);border:0;flex:none;height:1px;margin:0 10px}.lg-sidebar-group{flex-direction:column;flex:none;min-width:0;display:flex;position:relative}.lg-sidebar-group-label{box-sizing:border-box;width:100%;height:24px;color:var(--lg-muted);font:inherit;text-align:start;white-space:nowrap;cursor:default;-webkit-tap-highlight-color:transparent;transition:height var(--lg-sidebar-ease), opacity .2s var(--lg-ease);background:0 0;border:0;border-radius:6px;flex:none;align-items:center;gap:4px;margin:0;padding:0 8px;font-size:11px;font-weight:600;display:flex}.lg-sidebar-group-label>span{text-overflow:ellipsis;flex:1;min-width:0;overflow:hidden}.lg-sidebar-chevron{transition:rotate .25s cubic-bezier(.32, .72, 0, 1), opacity .15s var(--lg-ease);flex:none}.lg-sidebar-chevron:dir(rtl){scale:-1 1}@supports not selector(:dir(rtl)){.lg-sidebar-chevron:is([dir=rtl],[dir=rtl] *){scale:-1 1}}[aria-expanded=true]>.lg-sidebar-chevron{rotate:90deg}[aria-expanded=true]>.lg-sidebar-chevron:dir(rtl){rotate:-90deg}@supports not selector(:dir(rtl)){[aria-expanded=true]>.lg-sidebar-chevron:is([dir=rtl],[dir=rtl] *){rotate:-90deg}}@media (hover:hover) and (pointer:fine){.lg-sidebar-group-label[aria-expanded=true]:not(:hover,:focus-visible)>.lg-sidebar-chevron{opacity:0}}.lg-sidebar-group-action,.lg-sidebar-menu-action,.lg-sidebar-menu-disclosure{width:22px;height:22px;color:var(--lg-muted);font:inherit;cursor:default;-webkit-tap-highlight-color:transparent;background:0 0;border:0;border-radius:6px;place-items:center;margin:0;padding:0;display:grid;position:absolute;inset-inline-end:4px}.lg-sidebar-group-action{top:1px}.lg-sidebar-menu-action,.lg-sidebar-menu-disclosure{top:4px}.lg-sidebar-group:has(>.lg-sidebar-group-action)>.lg-sidebar-group-label{padding-inline-end:30px}.lg-sidebar-group-action>svg,.lg-sidebar-menu-action>svg{width:14px;height:14px}@media (hover:hover) and (pointer:fine){.lg-sidebar-group-action:hover,.lg-sidebar-menu-action:hover,.lg-sidebar-menu-disclosure:hover,button.lg-sidebar-group-label:hover{color:var(--lg-foreground)}.lg-sidebar-group-action:hover,.lg-sidebar-menu-action:hover,.lg-sidebar-menu-disclosure:hover{background:var(--lg-highlight)}.lg-sidebar-menu-action[data-hover]{opacity:0}.lg-sidebar-menu-item:hover>.lg-sidebar-menu-action[data-hover],.lg-sidebar-menu-item:focus-within>.lg-sidebar-menu-action[data-hover],.lg-sidebar-menu-action[data-hover][aria-expanded=true]{opacity:1}}.lg-sidebar-collapse{transition:grid-template-rows .35s cubic-bezier(.32, .72, 0, 1), opacity .25s var(--lg-ease), visibility 0s;grid-template-rows:1fr;display:grid}.lg-sidebar-collapse>*{min-height:0;overflow:hidden}.lg-sidebar-collapse[data-lg-collapsed]{opacity:0;visibility:hidden;grid-template-rows:0fr;transition-delay:0s,0s,.35s}.lg-sidebar-panel .lg-sidebar-menu,.lg-sidebar-panel .lg-sidebar-menu-sub{flex-direction:column;gap:2px;min-width:0;margin:0;padding:0;list-style:none;display:flex}.lg-sidebar-panel .lg-sidebar-menu-item,.lg-sidebar-panel .lg-sidebar-menu-sub-item{margin:0;padding:0;list-style:none;position:relative}.lg-sidebar-panel .lg-sidebar-menu-sub{padding:2px 0 0;padding-inline-start:26px}.lg-sidebar-menu-button,.lg-sidebar-menu-sub-button{box-sizing:border-box;width:100%;min-height:30px;color:inherit;font:inherit;text-align:start;cursor:default;-webkit-tap-highlight-color:transparent;transition:width var(--lg-sidebar-ease), padding var(--lg-sidebar-ease);background:0 0;border:0;border-radius:8px;align-items:center;gap:8px;margin:0;padding:4px 8px;font-weight:500;text-decoration:none;display:flex;overflow:hidden}.lg-sidebar-menu-button[data-size=sm],.lg-sidebar-menu-sub-button{min-height:24px;padding-block:2px;font-size:12px}.lg-sidebar-menu-button[data-size=lg]{border-radius:10px;gap:10px;min-height:46px;padding:6px 8px}.lg-sidebar-menu-button>svg,.lg-sidebar-menu-button>img,.lg-sidebar-menu-sub-button>svg,.lg-sidebar-menu-sub-button>img{flex:none}.lg-sidebar-menu-button>svg,.lg-sidebar-menu-sub-button>svg{width:18px;height:18px;color:var(--lg-sidebar-icon,var(--lg-fill))}.lg-sidebar-menu-button>span:last-child,.lg-sidebar-menu-sub-button>span:last-child{text-overflow:ellipsis;white-space:nowrap;flex:1;min-width:0;overflow:hidden}.lg-sidebar-menu-item:has(>.lg-sidebar-menu-action,>.lg-sidebar-menu-disclosure)>.lg-sidebar-menu-button{padding-inline-end:30px}.lg-sidebar-menu-item:has(>.lg-sidebar-menu-badge)>.lg-sidebar-menu-button{padding-inline-end:38px}.lg-sidebar-menu-item:has(>.lg-sidebar-menu-badge):has(>.lg-sidebar-menu-action,>.lg-sidebar-menu-disclosure)>.lg-sidebar-menu-button{padding-inline-end:62px}.lg-sidebar-menu-item:has(>.lg-sidebar-menu-action,>.lg-sidebar-menu-disclosure)>.lg-sidebar-menu-badge{inset-inline-end:32px}.lg-sidebar-menu-badge{top:0;height:30px;color:var(--lg-muted);font-variant-numeric:tabular-nums;pointer-events:none;align-items:center;font-size:12px;display:flex;position:absolute;inset-inline-end:10px}@media (hover:hover) and (pointer:fine){.lg-sidebar-menu-button:hover,.lg-sidebar-menu-sub-button:hover{background:var(--lg-highlight)}}.lg-sidebar-menu-button[data-active],.lg-sidebar-menu-sub-button[data-active]{background:var(--lg-sidebar-selection,var(--lg-selection));color:var(--lg-sidebar-selection-foreground,inherit)}.lg-sidebar-menu-button[data-active]>svg,.lg-sidebar-menu-sub-button[data-active]>svg{color:var(--lg-sidebar-selection-foreground,var(--lg-sidebar-icon,var(--lg-fill)))}.lg-sidebar-menu-button[data-active]~.lg-sidebar-menu-badge,.lg-sidebar-menu-button[data-active]~.lg-sidebar-menu-disclosure{color:var(--lg-sidebar-selection-foreground,var(--lg-muted))}.lg-sidebar-menu-button:focus-visible,.lg-sidebar-menu-sub-button:focus-visible,.lg-sidebar-group-label:focus-visible,.lg-sidebar-group-action:focus-visible,.lg-sidebar-menu-action:focus-visible,.lg-sidebar-menu-disclosure:focus-visible{outline:2px solid var(--lg-ring);outline-offset:-2px}.lg-sidebar[data-state=collapsed][data-collapsible=icon] :is(.lg-sidebar-header,.lg-sidebar-footer,.lg-sidebar-content){padding-inline:8px;overflow-x:hidden}.lg-sidebar[data-state=collapsed][data-collapsible=icon] .lg-sidebar-menu-button{width:34px;padding-inline:8px}.lg-sidebar[data-state=collapsed][data-collapsible=icon] .lg-sidebar-menu-button[data-size=lg]{padding-inline:1px}.lg-sidebar[data-state=collapsed][data-collapsible=icon] .lg-sidebar-group-label{opacity:0;pointer-events:none}.lg-sidebar[data-state=collapsed][data-collapsible=icon] :is(.lg-sidebar-group-action,.lg-sidebar-menu-action,.lg-sidebar-menu-badge,.lg-sidebar-menu-disclosure,.lg-sidebar-menu-sub){display:none}.lg-sidebar-tooltip.lg-glass{--lg-blur:12px;z-index:60;color:var(--lg-foreground);white-space:nowrap;pointer-events:none;animation:lg-sidebar-tip .15s var(--lg-ease);border-radius:9px;padding:5px 10px;font-size:12px;font-weight:500;line-height:1.3;position:fixed;translate:0 -50%}@keyframes lg-sidebar-tip{0%{opacity:0}}@media (prefers-reduced-motion:reduce){.lg-sidebar,.lg-sidebar-wrapper>.lg-sidebar-inset,.lg-sidebar-bar,.lg-sidebar-panel.lg-glass,.lg-sidebar[data-mobile] .lg-sidebar-panel.lg-glass,.lg-sidebar-collapse,.lg-sidebar-group-label,.lg-sidebar-menu-button,.lg-sidebar-chevron{transition-duration:0s;transition-delay:0s}.lg-sidebar-wrapper,.lg-sidebar-wrapper:has(>.lg-sidebar[data-state=collapsed][data-collapsible=offcanvas]:not([data-mobile])){transition-duration:0s}}.lg-toolbar{min-width:0;color:var(--lg-foreground);align-items:center;gap:8px;font-size:13px;display:flex}.lg-toolbar-spacer{flex:1}.lg-toolbar-slot{align-items:center;min-width:0;display:flex}.lg-toolbar-slot:has(>.lg-toolbar-title){flex:0 auto}.lg-toolbar-title{flex-direction:column;min-width:0;padding-inline:4px;line-height:1.2;display:flex}.lg-toolbar-title-text,.lg-toolbar-subtitle{text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.lg-toolbar-title-text{font-size:15px;font-weight:600}.lg-toolbar-subtitle{color:var(--lg-muted);font-size:11px;font-weight:400}.lg-toolbar-group.lg-glass{height:36px;box-shadow:inset 0 0 0 .5px var(--lg-edge), 0 2px 8px var(--lg-drop);touch-action:manipulation;will-change:scale, translate;--lg-glass:var(--lg-field-glass);--lg-saturate:var(--lg-field-saturate);--lg-gain:var(--lg-field-gain);--lg-rim-shine:var(--lg-field-shine);--lg-rim-lit:along;border-radius:18px;flex:none;align-items:center;gap:4px;padding:0 4px;display:flex}.lg-toolbar-group.lg-glass[data-rim]{box-shadow:inset 0 4px 10px var(--lg-field-inner), 0 0 0 .5px var(--lg-field-outline), 1.5px 0 0 -.5px var(--lg-field-shade), -1.5px 0 0 -.5px var(--lg-field-shade), 0 1px 3px var(--lg-drop)}.lg-toolbar .lg-input{border-radius:18px;height:36px}.lg-toolbar .lg-input-clear{margin-inline-end:-12px}.lg-toolbar-item{box-sizing:border-box;min-width:36px;height:28px;color:inherit;font:inherit;cursor:default;-webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none;background:0 0;border:0;border-radius:14px;place-items:center;margin:0;padding:0 8px;font-weight:500;text-decoration:none;display:grid}.lg-toolbar-item>svg{width:18px;height:18px}.lg-toolbar-item:only-child{border-radius:18px;height:36px;margin-inline:-4px}.lg-toolbar-item:only-child:not([aria-label]){padding-inline:14px}.lg-toolbar-item[aria-pressed=true],.lg-toolbar-item:is(:active,[data-pressed]):not(:disabled){background-color:var(--lg-selection)}@media (hover:hover) and (pointer:fine){.lg-toolbar-item:hover:not(:disabled){background-image:linear-gradient(var(--lg-hover), var(--lg-hover))}}.lg-toolbar-item:disabled{opacity:.35}.lg-toolbar-item:focus-visible{outline:2px solid var(--lg-ring);outline-offset:-2px}.lg-checkbox,.lg-radio input{box-sizing:border-box;background:var(--lg-rail) center / 100% no-repeat;width:20px;height:20px;-webkit-backdrop-filter:blur(8px) saturate(var(--lg-field-saturate));backdrop-filter:blur(8px) saturate(var(--lg-field-saturate));box-shadow:inset 0 0 0 .5px var(--lg-edge), 0 0 0 .5px var(--lg-field-outline);vertical-align:middle;appearance:none;-webkit-tap-highlight-color:transparent;border:0;flex:none;margin:0;transition:background-color .12s,scale .12s}.lg-glass :is(.lg-checkbox,.lg-radio input){-webkit-backdrop-filter:none;backdrop-filter:none}.lg-checkbox{border-radius:6px}.lg-radio input{border-radius:50%}.lg-checkbox:active:not(:disabled),.lg-radio input:active:not(:disabled){scale:.92}.lg-checkbox:is(:checked,:indeterminate),.lg-radio input:checked{background-color:var(--lg-fill);box-shadow:none}.lg-checkbox:checked{background-image:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20' fill='none' stroke='white' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m5.5 10.5 3 3 6-7'/%3E%3C/svg%3E\")}.lg-checkbox:indeterminate{background-image:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20' fill='none' stroke='white' stroke-width='2.2' stroke-linecap='round'%3E%3Cpath d='M5.5 10h9'/%3E%3C/svg%3E\")}.lg-radio input:checked{background-image:radial-gradient(circle,#fff 0 3.5px,#0000 4px)}.lg-checkbox:disabled,.lg-radio[data-disabled]{opacity:.4}.lg-checkbox:focus-visible,.lg-radio input:focus-visible{outline:2px solid var(--lg-ring);outline-offset:2px}.lg-radio-group{color:var(--lg-foreground);flex-direction:column;gap:10px;font-size:14px;display:flex}.lg-radio-group[data-orientation=horizontal]{flex-direction:row;gap:16px}.lg-radio{align-items:center;gap:8px;display:inline-flex}.lg-stepper.lg-glass{height:var(--lg-control-size,32px);border-radius:calc(var(--lg-control-size,32px) / 2);color:var(--lg-foreground);align-items:center;display:inline-flex}.lg-stepper button{width:calc(var(--lg-control-size,32px) + 12px);border-radius:inherit;height:100%;color:inherit;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent;background:0 0;border:0;place-items:center;margin:0;padding:0;display:grid}.lg-stepper button+button{background:linear-gradient(var(--lg-separator), var(--lg-separator)) left center / 1px 16px no-repeat}.lg-stepper button:is(:active,[data-pressed]):not(:disabled,[aria-disabled=true]){background-color:var(--lg-highlight)}.lg-stepper button:is(:disabled,[aria-disabled=true]){color:var(--lg-muted);cursor:default}.lg-stepper-value{clip-path:inset(50%);white-space:nowrap;width:1px;height:1px;position:absolute;overflow:hidden}.lg-stepper button:focus-visible{outline:2px solid var(--lg-ring);outline-offset:-2px}.lg-stepper svg,.lg-select svg{fill:none;stroke:currentColor;stroke-width:1.8px;stroke-linecap:round;stroke-linejoin:round;width:16px;height:16px}.lg-select.lg-glass{height:var(--lg-control-size,40px);border-radius:calc(var(--lg-control-size,40px) / 2);color:var(--lg-foreground);--lg-glass:var(--lg-field-glass);--lg-saturate:var(--lg-field-saturate);--lg-gain:var(--lg-field-gain);--lg-rim-shine:var(--lg-field-shine);--lg-rim-lit:along;align-items:center;transition:background-color .2s;display:inline-flex;position:relative}.lg-select.lg-glass[data-rim]{box-shadow:inset 0 4px 10px var(--lg-field-inner), 0 0 0 .5px var(--lg-field-outline), 1.5px 0 0 -.5px var(--lg-field-shade), -1.5px 0 0 -.5px var(--lg-field-shade), 0 1px 3px var(--lg-drop)}.lg-select select{height:100%;padding:0 36px 0 var(--lg-control-pad,16px);border-radius:inherit;color:inherit;font:inherit;font-size:var(--lg-control-font,14px);cursor:pointer;appearance:none;background:0 0;border:0;outline:0;margin:0}.lg-select svg{color:var(--lg-muted);pointer-events:none;position:absolute;right:12px}@supports (-webkit-touch-callout:none){.lg-input input,.lg-select select{font-size:max(16px, var(--lg-control-font,14px))}}.lg-select:has(select:focus-visible){outline:2px solid var(--lg-ring);outline-offset:2px}.lg-select[data-disabled]{opacity:.4}.lg-progress{background:var(--lg-rail);border-radius:3px;width:100%;max-width:360px;height:6px;overflow:hidden}.lg-progress-fill{border-radius:inherit;background:var(--lg-fill);width:100%;height:100%;transform:translateX(calc((var(--lg-progress,0) - 1) * 100%));transition:transform .2s var(--lg-ease);display:block}.lg-progress:dir(rtl) .lg-progress-fill{transform:translateX(calc((1 - var(--lg-progress,0)) * 100%))}@supports not selector(:dir(rtl)){.lg-progress:is([dir=rtl],[dir=rtl] *) .lg-progress-fill{transform:translateX(calc((1 - var(--lg-progress,0)) * 100%))}}.lg-progress[data-indeterminate] .lg-progress-fill{width:40%;animation:1.4s ease-in-out infinite lg-progress;transform:none}@keyframes lg-progress{0%{translate:-100%}to{translate:250%}}@media (prefers-reduced-motion:reduce){.lg-progress[data-indeterminate] .lg-progress-fill{width:100%;animation:2s ease-in-out infinite alternate lg-progress-pulse}}@keyframes lg-progress-pulse{0%{opacity:.35}to{opacity:1}}.lg-spinner{width:var(--lg-spinner-size,20px);height:var(--lg-spinner-size,20px);vertical-align:middle;flex:none;display:inline-block;position:relative}.lg-spinner[data-size=sm]{--lg-spinner-size:16px}.lg-spinner[data-size=md]{--lg-spinner-size:20px}.lg-spinner[data-size=lg]{--lg-spinner-size:32px}.lg-spinner>span{opacity:.05;transform-origin:50% 166.667%;background:currentColor;border-radius:999px;width:12.5%;height:30%;animation:.8s linear infinite lg-spinner;position:absolute;top:0;left:43.75%}.lg-spinner>span:first-child{animation-delay:-.8s}.lg-spinner>span:nth-child(2){animation-delay:-.7s;transform:rotate(45deg)}.lg-spinner>span:nth-child(3){animation-delay:-.6s;transform:rotate(90deg)}.lg-spinner>span:nth-child(4){animation-delay:-.5s;transform:rotate(135deg)}.lg-spinner>span:nth-child(5){animation-delay:-.4s;transform:rotate(180deg)}.lg-spinner>span:nth-child(6){animation-delay:-.3s;transform:rotate(225deg)}.lg-spinner>span:nth-child(7){animation-delay:-.2s;transform:rotate(270deg)}.lg-spinner>span:nth-child(8){animation-delay:-.1s;transform:rotate(315deg)}@keyframes lg-spinner{0%{opacity:.05}12.5%{opacity:.6}to{opacity:.05}}@media (forced-colors:active){.lg-checkbox,.lg-radio input{appearance:auto;box-shadow:none;background:0 0}.lg-progress{forced-color-adjust:none;background:canvas;border:1px solid canvastext}.lg-combobox-card{background:canvas;border:1px solid canvastext}.lg-combobox-option[data-active]{forced-color-adjust:none;color:highlighttext;background:highlight}.lg-progress-fill{background:highlight}.lg-switch,.lg-slider,.lg-segmented,.lg-tab-bar{forced-color-adjust:none}.lg-switch,.lg-segmented,.lg-tab-bar{outline:1px solid buttontext}.lg-switch:focus-visible{outline:2px solid highlight}.lg-tab:focus-visible,.lg-slider:has(input:focus-visible) .lg-slider-thumb{outline-color:highlight}}.lg-glass.lg-glass[data-within]{--lg-glass:var(--lg-within);--lg-glass-active:var(--lg-within-active);-webkit-backdrop-filter:none;backdrop-filter:none}.lg-segmented>.lg-tab-bar-glass[data-within]{background-image:var(--lg-rim,none)}";
// src/internal/cx.ts
function cx(...names) {
	return names.filter(Boolean).join(" ");
}
// src/internal/layout.ts
/**
* `useLayoutEffect` where there's a page to lay out. On a server there's
* none, and React 18 warns of a layout effect there: it's a plain effect,
* which doesn't run there either.
*/
const useLayout = typeof document === "undefined" ? useEffect : useLayoutEffect;
// src/internal/spring.ts
const moving = /* @__PURE__ */ new Set();
let stirred = -Infinity;
/** Whether any spring is in flight: something on the page is moving. */
const springing = () => moving.size > 0 && within(stirred, 250);
/** Whether `since`, a time by the clock, was less than `span` milliseconds ago. A clock set back counts as long ago. */
function within(since, span) {
	const ago = Date.now() - since;
	return ago >= 0 && ago < span;
}
let frame = 0;
let last = 0;
function advance(s, dt) {
	const x = s.value - s.target;
	const v = s.velocity;
	const half = s.damping / 2;
	const discriminant = half * half - s.stiffness;
	if (Math.abs(discriminant) < 1e-4) {
		const decay = Math.exp(-half * dt);
		const b = v + half * x;
		s.value = s.target + decay * (x + b * dt);
		s.velocity = decay * (v - half * b * dt);
	} else if (discriminant > 0) {
		const root = Math.sqrt(discriminant);
		const r1 = -half + root;
		const r2 = -half - root;
		const a = (v - r2 * x) / (r1 - r2);
		const b = x - a;
		s.value = s.target + a * Math.exp(r1 * dt) + b * Math.exp(r2 * dt);
		s.velocity = a * r1 * Math.exp(r1 * dt) + b * r2 * Math.exp(r2 * dt);
	} else {
		const omega = Math.sqrt(-discriminant);
		const decay = Math.exp(-half * dt);
		const cos = Math.cos(omega * dt);
		const sin = Math.sin(omega * dt);
		s.value = s.target + decay * (x * cos + (v + half * x) / omega * sin);
		s.velocity = decay * (v * cos - (half * v + s.stiffness * x) / omega * sin);
	}
}
function tick$2(time) {
	frame = 0;
	stirred = Date.now();
	const dt = Math.min(.1, Math.max(0, (time - last) / 1e3));
	last = time;
	for (const s of moving) {
		advance(s, dt);
		if (Math.abs(s.value - s.target) < 1e-4 && Math.abs(s.velocity) < .001) {
			s.value = s.target;
			s.velocity = 0;
			moving.delete(s);
		}
		s.paint(s.value);
	}
	if (moving.size) frame = requestAnimationFrame(tick$2);
}
function prefersReducedMotion() {
	return matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function createSpring(value, stiffness, damping, paint) {
	const s = {
		value,
		target: value,
		velocity: 0,
		stiffness,
		damping,
		paint
	};
	return {
		paint: () => paint(s.value),
		set(target, instant = false, velocity) {
			s.target = target;
			if (velocity !== void 0) s.velocity = velocity;
			if (instant || document.hidden || prefersReducedMotion()) {
				s.value = target;
				s.velocity = 0;
				moving.delete(s);
				paint(target);
				return;
			}
			moving.add(s);
			stirred = Date.now();
			if (!frame) {
				last = Number(document.timeline?.currentTime ?? performance.now());
				frame = requestAnimationFrame(tick$2);
			}
		},
		tune(nextStiffness, nextDamping) {
			s.stiffness = nextStiffness;
			s.damping = nextDamping;
		},
		stop: () => {
			moving.delete(s);
		}
	};
}
// src/internal/svg.ts
const SVG = "http://www.w3.org/2000/svg";
let defs;
function svg(name, attributes) {
	const element = document.createElementNS(SVG, name);
	for (const [key, value] of Object.entries(attributes)) element.setAttribute(key, String(value));
	return element;
}
/** The page's one hidden `<defs>`, where every filter lives. */
function container() {
	if (defs?.isConnected) return defs;
	const root = svg("svg", {
		width: 0,
		height: 0,
		"aria-hidden": "true"
	});
	root.style.cssText = "position:absolute;pointer-events:none";
	defs = svg("defs", {});
	root.append(defs);
	document.body.append(root);
	return defs;
}
// src/internal/lens.ts
const DARK = {
	angle: 45,
	glow: .4,
	spread: .5,
	glowPower: 1.5,
	edge: .5,
	edgeWidth: 2,
	edgePower: 1.5
};
const LIGHT = {
	angle: 30,
	glow: .4,
	spread: .5,
	glowPower: 2,
	edge: .5,
	edgeWidth: 1.5,
	edgePower: 1
};
const clamp$6 = (value, min, max) => Math.min(max, Math.max(min, value));
const erf = (x) => Math.tanh(1.7724538509 * x);
function squarer(x, y, radius, exponent, edge) {
	const most = Math.max(x, y);
	const across = x / most;
	const down = y / most;
	const level = most * (across ** exponent + down ** exponent) ** (1 / exponent);
	const nx = across ** (exponent - 1);
	const ny = down ** (exponent - 1);
	const length = Math.hypot(nx, ny);
	const slope = length / (level / most) ** (exponent - 1);
	const depth = radius - level;
	const eased = depth > 0 ? slope + (1 - slope) * depth / radius : slope;
	edge.distance = -Math.min(radius, depth / eased);
	edge.x = nx / length;
	edge.y = ny / length;
}
/**
* Where a point stands against the edge of a rounded rectangle centred on the
* origin, whose corners are of `radius` and curve by `exponent` (see `Shape`).
*/
function edgeOf(x, y, halfWidth, halfHeight, radius, exponent, edge) {
	const qx = Math.abs(x) - halfWidth + radius;
	const qy = Math.abs(y) - halfHeight + radius;
	if (qx > 0 && qy > 0) {
		if (exponent === 2 || radius <= 0) {
			const length = Math.hypot(qx, qy);
			edge.distance = length - radius;
			edge.x = qx / length;
			edge.y = qy / length;
		} else squarer(qx, qy, radius, exponent, edge);
	} else if (qx > qy) {
		edge.distance = qx - radius;
		edge.x = 1;
		edge.y = 0;
	} else {
		edge.distance = qy - radius;
		edge.x = 0;
		edge.y = 1;
	}
}
const measured$1 = {
	distance: 0,
	x: 0,
	y: 0
};
function distance(x, y, halfWidth, halfHeight, radius, exponent = 2) {
	if (exponent !== 2) {
		edgeOf(x, y, halfWidth, halfHeight, radius, exponent, measured$1);
		return measured$1.distance;
	}
	const qx = Math.abs(x) - halfWidth + radius;
	const qy = Math.abs(y) - halfHeight + radius;
	return Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - radius;
}
/** A shape's edge as an SVG path, in px from its top left: for a shape whose corners no `rx` draws. */
function outline({ width, height, radius, exponent = 2 }) {
	let path = "";
	[
		[
			width - radius,
			radius,
			1,
			-1
		],
		[
			width - radius,
			height - radius,
			1,
			1
		],
		[
			radius,
			height - radius,
			-1,
			1
		],
		[
			radius,
			radius,
			-1,
			-1
		]
	].forEach(([x, y, across, down], corner) => {
		for (let step = 0; step <= 32; step++) {
			const angle = (corner % 2 ? step : 32 - step) / 32 * (Math.PI / 2);
			const [u, v] = [Math.cos(angle) ** (2 / exponent), Math.sin(angle) ** (2 / exponent)];
			path += `${path ? "L" : "M"}${(x + across * radius * u).toFixed(2)} ${(y + down * radius * v).toFixed(2)}`;
		}
	});
	return `${path}Z`;
}
function arc(sag, half) {
	const radius = (half * half + sag * sag) / (2 * sag);
	let sum = 0;
	for (let i = 0; i <= 200; i++) {
		const x = i / 200 * half;
		const slope = x / Math.sqrt(radius * radius - x * x);
		sum += i === 0 || i === 200 ? slope / 2 : slope;
	}
	const mean = sum / 200;
	return {
		radius,
		scale: mean > 0 ? .5 / mean : 1
	};
}
const slope = (x, { radius, scale }) => {
	const inside = Math.min(x, .999 * radius);
	return inside / Math.sqrt(radius * radius - inside * inside) * scale;
};
const BEZEL = (() => {
	const samples = /* @__PURE__ */ new Float32Array(256);
	let most = 0;
	for (let i = 0; i < samples.length; i++) {
		const t = Math.max(.004, i / (samples.length - 1));
		const surface = (1 - (1 - t) ** 4) ** .25;
		const incident = Math.atan((1 - t) ** 3 / surface ** 3);
		const refracted = Math.asin(Math.sin(incident) / 1.5);
		samples[i] = Math.tan(incident - refracted) * (.6 + surface);
		most = Math.max(most, samples[i]);
	}
	return samples.map((sample) => sample / most);
})();
function bezel(t) {
	const at = clamp$6(t, 0, 1) * (BEZEL.length - 1);
	const lower = Math.floor(at);
	const a = BEZEL[lower];
	return a + (BEZEL[Math.min(lower + 1, BEZEL.length - 1)] - a) * (at - lower);
}
/** The width of the band that bends, in px. */
function depthOf({ width, height }, options) {
	const depth = options.depth * (options.relative ? Math.min(width, height) : 1);
	return options.maxDepth === void 0 ? depth : Math.min(depth, options.maxDepth);
}
function puller(shape, options) {
	const halfWidth = shape.width / 2;
	const halfHeight = shape.height / 2;
	const radius = clamp$6(shape.radius, 0, Math.min(halfWidth, halfHeight));
	const exponent = shape.exponent ?? 2;
	const depth = depthOf(shape, options);
	if (options.bezel) {
		const round = clamp$6(Math.max(radius, depth), 0, Math.min(halfWidth, halfHeight));
		return (x, y, pull) => {
			pull.edge = distance(x, y, halfWidth, halfHeight, radius, exponent);
			pull.x = pull.y = pull.amount = 0;
			if (pull.edge >= 0 || depth <= 0 || -pull.edge >= depth) return;
			const qx = Math.abs(x) - halfWidth + round;
			const qy = Math.abs(y) - halfHeight + round;
			if (qx > 0 && qy > 0) {
				const most = Math.max(qx, qy);
				const towardsX = exponent === 2 ? qx : (qx / most) ** (exponent - 1);
				const towardsY = exponent === 2 ? qy : (qy / most) ** (exponent - 1);
				const length = Math.hypot(towardsX, towardsY);
				pull.x = Math.sign(x) * towardsX / length;
				pull.y = Math.sign(y) * towardsY / length;
			} else if (qx > qy) pull.x = Math.sign(x);
			else pull.y = Math.sign(y);
			pull.amount = bezel(-pull.edge / depth);
		};
	}
	const dome = options.dome * (options.relative ? Math.min(shape.width, shape.height) : 1);
	const { splay } = options;
	const innerWidth = Math.max(0, halfWidth - depth);
	const innerHeight = Math.max(0, halfHeight - depth);
	const innerRadius = clamp$6(radius, 0, Math.min(innerWidth, innerHeight));
	const ramp = depth > 0 ? 1 / (depth * Math.SQRT2) : 1e6;
	const sag = Math.max(.01, Math.min(dome, Math.min(halfWidth, halfHeight) - 1));
	const across = dome > 0 ? arc(sag, halfWidth) : null;
	const down = dome > 0 ? arc(sag, halfHeight) : null;
	const reach = .5 * Math.min(halfWidth, halfHeight);
	return (x, y, pull) => {
		pull.edge = distance(x, y, halfWidth, halfHeight, radius, exponent);
		pull.x = pull.y = pull.amount = 0;
		if (pull.edge >= 0) return;
		const ax = Math.abs(x);
		const ay = Math.abs(y);
		let dx = across ? Math.sign(x) * slope(ax, across) : clamp$6(x / halfWidth, -1, 1);
		let dy = down ? Math.sign(y) * slope(ay, down) : clamp$6(y / halfHeight, -1, 1);
		if (splay < 1 && reach > 0) {
			const keepX = Math.max(0, 1 - (halfHeight - ay) / reach) * (1 - splay);
			const keepY = Math.max(0, 1 - (halfWidth - ax) / reach) * (1 - splay);
			if (keepX > .001 || keepY > .001) {
				const before = Math.hypot(dx, dy);
				dx *= 1 - keepX;
				dy *= 1 - keepY;
				const after = Math.hypot(dx, dy);
				if (after > .001) {
					dx *= before / after;
					dy *= before / after;
				}
			}
		}
		pull.x = dx;
		pull.y = dy;
		pull.amount = .5 * (1 + erf(distance(x, y, innerWidth, innerHeight, innerRadius, exponent) * ramp));
	};
}
const bends = ({ edge, amount }) => Math.min(1, amount * 20, -edge);
/**
* Draws a lens's map, after Aave's: within a band about `depth` wide around
* the rim, each point shows content from further in, by the slope of a
* shallow dome there (or as a bezel bends, see `LensOptions.bezel`), and the
* rest is left as it is. The light is a glow along the light's axis and a
* thin lit edge. Its alpha fades out where the bend does, so the middle
* shows the content exactly: a displacement map can't hold "none" exactly in
* a byte, and WebKit, which stretches the map across a long box, would
* otherwise shift the middle by a pixel.
*/
function lensMap(shape, options, light, density) {
	const { width, height } = shape;
	const halfWidth = width / 2;
	const halfHeight = height / 2;
	const columns = Math.max(1, Math.round(width * density));
	const rows = Math.max(1, Math.round(height * density));
	const pullAcross = new Uint8ClampedArray(columns * rows * 4);
	const pullDown = new Uint8ClampedArray(columns * rows * 4);
	const caught = new Uint8ClampedArray(columns * rows * 4);
	const shapeMask = new Uint8ClampedArray(columns * rows * 4);
	const grey = (data, i, value, alpha = 255) => {
		data[i] = data[i + 1] = data[i + 2] = value;
		data[i + 3] = alpha;
	};
	const pullAt = puller(shape, options);
	const pull = {
		edge: 0,
		x: 0,
		y: 0,
		amount: 0
	};
	const cos = Math.cos(light.angle * Math.PI / 180);
	const sin = Math.sin(light.angle * Math.PI / 180);
	const glowStart = (1 - light.spread) * Math.SQRT2;
	const glowRange = light.spread * Math.SQRT2;
	for (let row = 0; row < rows; row++) for (let column = 0; column < columns; column++) {
		const i = (row * columns + column) * 4;
		const x = (column + .5) / columns * width - halfWidth;
		const y = (row + .5) / rows * height - halfHeight;
		pullAt(x, y, pull);
		const { edge, amount: falloff } = pull;
		const inside = Math.round(255 * clamp$6(-edge, 0, 1));
		if (edge >= 0) {
			grey(shapeMask, i, 0, inside);
			grey(pullAcross, i, 128);
			grey(pullDown, i, 128);
			grey(caught, i, 128, 0);
			continue;
		}
		grey(shapeMask, i, Math.round(255 * falloff), inside);
		grey(pullAcross, i, Math.round((.5 - .5 * pull.x * falloff) * 255));
		grey(pullDown, i, Math.round((.5 - .5 * pull.y * falloff) * 255));
		const facing = Math.abs(clamp$6(x / halfWidth, -1, 1) * cos + clamp$6(y / halfHeight, -1, 1) * sin);
		const glow = glowRange > .001 ? light.glow * clamp$6((facing - glowStart) / glowRange, 0, 1) ** light.glowPower * falloff : 0;
		const rim = light.edge * Math.max(0, 1 + edge / light.edgeWidth) * facing ** light.edgePower;
		const amount = Math.min(1, glow + rim);
		grey(caught, i, Math.round(127 * amount + 128), Math.round(255 * bends(pull)));
	}
	return {
		columns,
		rows,
		across: pullAcross,
		down: pullDown,
		light: caught,
		shape: shapeMask
	};
}
/**
* A lens's pull as numbers, for drawing the lens rather than filtering with
* it (see drawn.ts): four to each device pixel, the pull across and down
* (each from -1 to 1, as the map's greys are from 0 to 255), how far the
* lens bends there at all, and how far inside the lens's shape it is, both
* from 0 to 1 as the map's alphas are.
*/
function lensField(shape, options, density) {
	const { width, height } = shape;
	const columns = Math.max(1, Math.round(width * density));
	const rows = Math.max(1, Math.round(height * density));
	const data = new Float32Array(columns * rows * 4);
	const pullAt = puller(shape, options);
	const pull = {
		edge: 0,
		x: 0,
		y: 0,
		amount: 0
	};
	for (let row = 0; row < rows; row++) for (let column = 0; column < columns; column++) {
		pullAt((column + .5) / columns * width - width / 2, (row + .5) / rows * height - height / 2, pull);
		if (pull.edge >= 0) continue;
		const i = (row * columns + column) * 4;
		data[i] = pull.x * pull.amount;
		data[i + 1] = pull.y * pull.amount;
		data[i + 2] = Math.max(0, bends(pull));
		data[i + 3] = clamp$6(-pull.edge, 0, 1);
	}
	return {
		columns,
		rows,
		data
	};
}
const encoded = /* @__PURE__ */ new Map();
function encode(key, draw) {
	const cached = encoded.get(key);
	if (cached) return cached;
	const map = draw();
	const canvas = document.createElement("canvas");
	canvas.width = map.columns;
	canvas.height = map.rows;
	const context = canvas.getContext("2d", { willReadFrequently: true });
	if (!context) return null;
	const image = context.createImageData(map.columns, map.rows);
	const png = (data) => {
		image.data.set(data);
		context.putImageData(image, 0, 0);
		return canvas.toDataURL();
	};
	const result = {
		across: png(map.across),
		down: png(map.down),
		light: png(map.light),
		shape: png(map.shape)
	};
	encoded.set(key, result);
	return result;
}
/** WebKit needs filters in bounding-box units. */
const boxUnits = () => /AppleWebKit\//.test(navigator.userAgent) && !/Chrom(?:e|ium)\//.test(navigator.userAgent);
const CHANNELS = [
	"1 0 0 0 0  0 0 0 0 0  0 0 0 0 0",
	"0 0 0 0 0  0 1 0 0 0  0 0 0 0 0",
	"0 0 0 0 0  0 0 0 0 0  0 0 1 0 0"
];
const matrix = (input, values, result) => svg("feColorMatrix", {
	in: input,
	type: "matrix",
	values,
	result
});
const sum = (a, b, k2, k3, result) => svg("feComposite", {
	in: a,
	in2: b,
	operator: "arithmetic",
	k2,
	k3,
	result
});
function spread(k) {
	return [
		...CHANNELS.map((channel, i) => matrix(`ray-${k}-${i}`, `${channel}  0 0 0 0.3333 0`, `light-${k}-${i}`)),
		sum(`light-${k}-0`, `light-${k}-1`, 1, 1, `light-${k}-01`),
		sum(`light-${k}-01`, `light-${k}-2`, 1, 1, `spread-${k}`),
		matrix(`spread-${k}`, "3 0 0 0 0  0 3 0 0 0  0 0 3 0 0  0 0 0 1 0", `bent-${k}`)
	];
}
function inked(k, page) {
	const white = page === "light" ? 1 : 0;
	const steps = [];
	const own = (i) => [
		0,
		1,
		2
	].map((r) => r === i ? `${[
		0,
		1,
		2
	].map((c) => c === i ? white ? -1 : 1 : 0).join(" ")} 0 ${white}` : "0 0 0 0 0").join("  ") + "  0 0 0 1 0";
	CHANNELS.forEach((_, i) => {
		const ray = `ray-${k}-${i}`;
		steps.push(matrix(ray, "0 0 0 1 0  0 0 0 1 0  0 0 0 1 0  0 0 0 0 1", `cover-${k}-${i}`), matrix(ray, "0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0", `covers-${k}-${i}`), matrix(ray, own(i), `inks-${k}-${i}`));
	});
	steps.push(svg("feBlend", {
		in: `cover-${k}-0`,
		in2: `cover-${k}-1`,
		mode: "lighten",
		result: `most-${k}-01`
	}), svg("feBlend", {
		in: `most-${k}-01`,
		in2: `cover-${k}-2`,
		mode: "lighten",
		result: `most-${k}`
	}), matrix(`most-${k}`, `0 0 0 0 ${white}  0 0 0 0 ${white}  0 0 0 0 ${white}  1 0 0 0 0`, `inked-${k}`));
	let at = `inked-${k}`;
	CHANNELS.forEach((_, i) => {
		const [gain, loss] = white ? [`covers-${k}-${i}`, `inks-${k}-${i}`] : [`inks-${k}-${i}`, `covers-${k}-${i}`];
		steps.push(sum(at, gain, i === 0 ? .5 : 1, .5, `inked-${k}-${i}a`), sum(`inked-${k}-${i}a`, loss, 1, -.5, `inked-${k}-${i}b`));
		at = `inked-${k}-${i}b`;
	});
	const double = svg("feComponentTransfer", {
		in: at,
		result: `bent-${k}`
	});
	double.append(svg("feFuncA", {
		type: "linear",
		slope: 2,
		intercept: 0
	}));
	steps.push(double);
	return steps;
}
function graph(lenses, box, standIn) {
	const unit = box ? "objectBoundingBox" : "userSpaceOnUse";
	const filter = svg("filter", {
		filterUnits: unit,
		primitiveUnits: unit,
		"color-interpolation-filters": "sRGB"
	});
	if (box) for (const [key, value] of Object.entries({
		x: 0,
		y: 0,
		width: 1,
		height: 1
	})) filter.setAttribute(key, String(value));
	const single = lenses.length === 1;
	const parts = lenses.map(({ maps, shine, blur, ink }, k) => {
		const merged = (name) => single ? name : `${name}-${k}`;
		const image = (href, result) => svg("feImage", {
			href,
			preserveAspectRatio: "none",
			result
		});
		const boxed = [
			image(maps.across, `across-${k}`),
			image(maps.down, `down-${k}`),
			image(maps.light, merged("raw")),
			svg("feFlood", {
				"flood-color": "rgb(128, 128, 128)",
				result: `neutral-${k}`
			})
		];
		if (standIn) boxed.push(image(maps.shape, merged("shape")));
		filter.append(...boxed);
		for (const pull of ["across", "down"]) {
			const half = svg("feComponentTransfer", {
				in: `${pull}-grey-${k}`,
				result: `${pull}-pull-${k}`
			});
			half.append(svg("feFuncA", {
				type: "linear",
				slope: 0,
				intercept: .5
			}));
			filter.append(svg("feComposite", {
				in: `${pull}-${k}`,
				in2: `neutral-${k}`,
				operator: "over",
				result: `${pull}-grey-${k}`
			}), half);
		}
		const rays = CHANNELS.map((_, i) => {
			const across = svg("feDisplacementMap", {
				in: "SourceGraphic",
				in2: `across-pull-${k}`,
				xChannelSelector: "R",
				yChannelSelector: "A",
				result: `across-${k}-${i}`
			});
			const down = svg("feDisplacementMap", {
				in: `across-${k}-${i}`,
				in2: `down-pull-${k}`,
				xChannelSelector: "A",
				yChannelSelector: "R",
				result: `ray-${k}-${i}`
			});
			boxed.push(across);
			filter.append(across, down);
			return [across, down];
		});
		filter.append(...ink ? inked(k, ink) : spread(k));
		let soften;
		if (blur) {
			soften = svg("feGaussianBlur", {
				in: `bent-${k}`,
				result: `soft-${k}`
			});
			const weight = image(maps.shape, `weight-${k}`);
			boxed.push(weight);
			filter.append(weight, svg("feColorMatrix", {
				in: `weight-${k}`,
				type: "matrix",
				values: "0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  1 0 0 0 0",
				result: `bends-${k}`
			}), soften, svg("feComposite", {
				in: `soft-${k}`,
				in2: `bends-${k}`,
				operator: "in",
				result: `soft-in-${k}`
			}), svg("feComposite", {
				in: `bent-${k}`,
				in2: `bends-${k}`,
				operator: "out",
				result: `sharp-${k}`
			}), svg("feComposite", {
				in: `soft-in-${k}`,
				in2: `sharp-${k}`,
				operator: "arithmetic",
				k2: 1,
				k3: 1,
				result: `softened-${k}`
			}));
		}
		const bent = blur ? `softened-${k}` : `bent-${k}`;
		let lit = bent;
		let light;
		if (shine > 0) {
			const white = `0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 1 0 ${-128 / 255}`;
			const add = svg("feComposite", {
				in: `glint-${k}`,
				in2: bent,
				operator: "arithmetic",
				k2: shine,
				k3: 1,
				result: `lit-${k}`
			});
			filter.append(svg("feColorMatrix", {
				in: merged("raw"),
				type: "matrix",
				values: white,
				result: `glint-${k}`
			}), add);
			light = (share) => add.setAttribute("k2", String(shine * share));
			lit = `lit-${k}`;
		} else if (shine < 0) {
			const values = (by) => {
				const row = `0 0 ${by} 0 ${1 - 128 * by / 255}`;
				return `${row}  ${row}  ${row}  0 0 0 0 1`;
			};
			const shade = svg("feColorMatrix", {
				in: merged("raw"),
				type: "matrix",
				values: values(shine),
				result: `shade-${k}`
			});
			filter.append(shade, svg("feComposite", {
				in: `shade-${k}`,
				in2: bent,
				operator: "arithmetic",
				k1: 1,
				result: `lit-${k}`
			}));
			light = (share) => shade.setAttribute("values", values(shine * share));
			lit = `lit-${k}`;
		}
		filter.append(svg("feComposite", {
			in: lit,
			in2: merged("raw"),
			operator: "in",
			result: merged("inside")
		}));
		return {
			boxed,
			rays,
			soften,
			light
		};
	});
	if (!single) for (const name of [
		"raw",
		"inside",
		...standIn ? ["shape"] : []
	]) {
		const merge = svg("feMerge", { result: name });
		lenses.forEach((_, k) => merge.append(svg("feMergeNode", { in: `${name}-${k}` })));
		filter.append(merge);
	}
	filter.append(svg("feComposite", {
		in: "SourceGraphic",
		in2: "raw",
		operator: "out",
		result: "outside"
	}), svg("feComposite", {
		in: "inside",
		in2: "outside",
		operator: "arithmetic",
		k2: 1,
		k3: 1,
		result: "seen"
	}));
	if (standIn) filter.append(svg("feComposite", {
		in: "seen",
		in2: "shape",
		operator: "in"
	}));
	return {
		filter,
		parts
	};
}
function place$1(graph, placed, across, down, box) {
	if (!box) for (const [key, value] of Object.entries({
		x: 0,
		y: 0,
		width: across,
		height: down
	})) graph.filter.setAttribute(key, String(value));
	placed.forEach((lens, k) => {
		const part = graph.parts[k];
		const spectrum = [
			1 + .2 * lens.dispersion,
			1 + .1 * lens.dispersion,
			1
		];
		part.rays.forEach(([pullAcross, pullDown], i) => {
			pullAcross.setAttribute("scale", String((box ? lens.reach / across : lens.reach) * spectrum[i]));
			pullDown.setAttribute("scale", String((box ? lens.reach / down : lens.reach) * spectrum[i]));
		});
		const blur = Math.max(lens.blur, .01);
		part.soften?.setAttribute("stdDeviation", box ? `${blur / across} ${blur / down}` : String(blur));
		part.light?.(lens.light ?? 1);
		const rect = box ? {
			x: lens.x / across,
			y: lens.y / down,
			width: lens.width / across,
			height: lens.height / down
		} : {
			x: lens.x,
			y: lens.y,
			width: lens.width,
			height: lens.height
		};
		for (const element of part.boxed) for (const [key, value] of Object.entries(rect)) element.setAttribute(key, String(value));
	});
}
const SHAPES = /* @__PURE__ */ new Map([
	["round", 1],
	["squircle", 2],
	["square", Infinity],
	["bevel", 0],
	["scoop", -1],
	["notch", -Infinity]
]);
function squareness(style) {
	const shape = style.getPropertyValue("corner-top-left-shape").trim();
	const named = SHAPES.get(shape);
	if (named !== void 0) return named;
	const k = /^superellipse\(\s*(.+?)\s*\)$/.exec(shape)?.[1];
	if (!k) return 1;
	if (k.endsWith("infinity")) return k.startsWith("-") ? -Infinity : Infinity;
	const value = parseFloat(k);
	return Number.isFinite(value) ? value : 1;
}
const SQUARE = 10;
/**
* The glass's size, its corner radius, in px, and how square its corners
* are, or null while it has no size. Corners less square than round ones, cut
* straight across or scooped out, are taken as round.
*/
function shapeOf(glass, style = getComputedStyle(glass)) {
	const width = glass.offsetWidth;
	const height = glass.offsetHeight;
	if (!width || !height) return null;
	const corner = style.borderTopLeftRadius;
	const k = squareness(style);
	const radius = k >= SQUARE ? 0 : Math.min(width / 2, height / 2, corner.endsWith("%") ? Math.min(width, height) * parseFloat(corner) / 100 : parseFloat(corner) || 0);
	return k > 1 && radius > 0 ? {
		width,
		height,
		radius,
		exponent: 2 ** k
	} : {
		width,
		height,
		radius
	};
}
/** What says whether glass bends: `data-glisse-refraction="off"`, on it or on anything above it, and the nearest one says. */
const REFRACTION = "data-glisse-refraction";
/** Whether the glass is to stay flat: frosted, tinted and lit at its rim, but bending nothing. */
const flat = (glass) => glass.closest(`[${REFRACTION}]`)?.getAttribute(REFRACTION) === "off";
/** What a lens reads off its glass: how far it reaches, in px, and how far its colours split. */
function tuning(style, shape, options) {
	const page = parseFloat(style.getPropertyValue("--lg-lens-shine")) || 0;
	const tuned = options.strengthProperty ? parseFloat(style.getPropertyValue(options.strengthProperty)) : NaN;
	const own = page > 0 ? options.darkStrength ?? options.strength : options.strength;
	const strength = Number.isFinite(tuned) ? tuned : own;
	const split = options.dispersionProperty ? parseFloat(style.getPropertyValue(options.dispersionProperty)) : NaN;
	const dispersion = Number.isFinite(split) ? Math.max(0, split) : options.dispersion;
	return {
		reach: strength * (options.bezel ? depthOf(shape, options) : Math.min(shape.width, shape.height)),
		dispersion,
		page
	};
}
function fit(glass, options, sized = glass) {
	const style = getComputedStyle(glass);
	const shape = sized === glass ? shapeOf(glass, style) : shapeOf(sized);
	if (!shape) return null;
	const { width, height, radius } = shape;
	const { reach: bent, dispersion, page } = tuning(style, shape, options);
	const bends = !flat(glass);
	const reach = bends ? bent : 0;
	const shine = options.paintsLight ? 0 : options.shine === void 0 ? page : Math.sign(page) * options.shine;
	const density = Math.min(devicePixelRatio || 1, 2);
	const theme = page < 0 && !options.paintsLight ? LIGHT : DARK;
	const light = options.edgeWidth === void 0 ? theme : {
		...theme,
		edgeWidth: options.edgeWidth
	};
	const key = [
		width,
		height,
		radius,
		shape.exponent ?? 2,
		density,
		JSON.stringify(light),
		JSON.stringify(options)
	].join("|");
	const maps = encode(key, () => lensMap(shape, options, light, density));
	const blur = bends ? options.blur ?? 0 : 0;
	const ink = options.ink ? page < 0 ? "light" : "dark" : void 0;
	return maps ? {
		maps,
		key: `${key}|${shine}|${ink}`,
		shine,
		ink,
		blur,
		reach,
		dispersion,
		width,
		height
	} : null;
}
const surfaces = /* @__PURE__ */ new Map();
let made$2 = 0;
function render(surface) {
	const { content } = surface;
	const from = content.getBoundingClientRect();
	const across = content.offsetWidth ?? (content.clientWidth || from.width);
	const down = content.offsetHeight ?? (content.clientHeight || from.height);
	const shown = [];
	if (across && down) {
		const unit = from.width / across || 1;
		for (const member of surface.members) {
			const at = member.glass.getBoundingClientRect();
			if (!member.fit || !at.width || !at.height) continue;
			const width = at.width / unit;
			const height = at.height / unit;
			const reach = member.fit.reach * (Math.min(width, height) / Math.min(member.fit.width, member.fit.height)) * member.amount;
			const { dispersion } = member.fit;
			const blur = member.fit.blur * member.amount;
			const light = member.options.lightLifts ? member.amount : 1;
			member.placed = {
				x: (at.left - from.left) / unit,
				y: (at.top - from.top) / unit,
				width,
				height,
				reach,
				dispersion,
				blur,
				light
			};
			shown.push(member);
		}
	}
	if (!shown.length) {
		surface.placed = "";
		content.style.removeProperty("filter");
		if (surface.standIn) content.style.removeProperty("visibility");
		surface.standIn = false;
		return;
	}
	const box = boxUnits();
	const standIn = shown.some((member) => member.replaces);
	surface.standIn = standIn;
	const structure = shown.map((member) => member.fit.key).join("\n") + (standIn ? "\nstand-in" : "");
	if (structure !== surface.built || !surface.graph) {
		surface.graph?.filter.remove();
		surface.graph = graph(shown.map((member) => member.fit), box, standIn);
		container().append(surface.graph.filter);
		surface.built = structure;
		surface.placed = "";
	}
	const placed = shown.map((member) => member.placed);
	const next = [
		across,
		down,
		...placed.flatMap(({ x, y, width, height, reach, dispersion, blur, light = 1 }) => [
			x,
			y,
			width,
			height,
			reach,
			dispersion,
			blur,
			light
		])
	].map((value) => value.toFixed(2)).join(" ");
	if (next === surface.placed) return;
	surface.placed = next;
	place$1(surface.graph, placed, across, down, box);
	surface.graph.filter.id = `${surface.name}-${++surface.version}`;
	content.style.filter = `url("#${surface.graph.filter.id}")`;
	for (const member of shown) {
		if (!member.replaces) continue;
		content.style.visibility = "visible";
		const { x, y, width, height } = member.placed;
		const behind = member.replaces.getBoundingClientRect();
		const unit = from.width / across || 1;
		mask(member.replaces, {
			image: `url("${member.fit.maps.shape}"), linear-gradient(#000, #000)`,
			position: `${x + (from.left - behind.left) / unit}px ${y + (from.top - behind.top) / unit}px, 0 0`,
			size: `${width}px ${height}px, 100% 100%`
		});
	}
}
/** Calls back once the page has a moment to spare; the function returned calls that off. */
function whenIdle(callback) {
	if ("requestIdleCallback" in window) {
		const handle = requestIdleCallback(callback, { timeout: 500 });
		return () => cancelIdleCallback(handle);
	}
	const handle = setTimeout(callback, 50);
	return () => clearTimeout(handle);
}
let touched = -Infinity;
let held$1 = false;
let listening = false;
const pressing = /* @__PURE__ */ new Set();
const releasing = /* @__PURE__ */ new Set();
const touch = () => {
	touched = Date.now();
};
const listen$1 = () => {
	if (listening) return;
	listening = true;
	const options = {
		capture: true,
		passive: true
	};
	for (const type of [
		"pointerdown",
		"pointerup",
		"keydown"
	]) window.addEventListener(type, touch, options);
	window.addEventListener("pointerdown", () => {
		held$1 = true;
		for (const pressed of [...pressing]) pressed();
	}, options);
	const release = () => {
		if (!held$1) return;
		held$1 = false;
		for (const released of [...releasing]) released();
	};
	for (const type of [
		"pointerup",
		"pointercancel",
		"blur"
	]) window.addEventListener(type, release, options);
	window.addEventListener("pointermove", (event) => {
		if (event.buttons) {
			held$1 = true;
			touch();
		} else release();
	}, options);
};
/** Calls back whenever a press begins anywhere on the page; the function returned stops that. */
function onPress(callback) {
	listen$1();
	pressing.add(callback);
	return () => void pressing.delete(callback);
}
const CALM = 600;
const PATIENCE = 4e3;
/**
* `whenIdle`, once the page has been left alone and nothing on it is moving.
* A control that comes into the page as part of something happening, as
* inside a sheet that's opening, would otherwise rehearse in the middle of
* it: a browser calls the gaps between an animation's frames idle.
*/
function whenCalm(callback) {
	listen$1();
	let since = Date.now();
	let cancel = () => {};
	let timer = 0;
	const check = () => {
		if (held$1) {
			const released = () => {
				releasing.delete(released);
				since = Date.now();
				check();
			};
			releasing.add(released);
			cancel = () => void releasing.delete(released);
			return;
		}
		if ((within(touched, CALM) || springing()) && within(since, PATIENCE)) {
			timer = window.setTimeout(check, 100);
			return;
		}
		cancel = whenIdle(callback);
	};
	check();
	return () => {
		clearTimeout(timer);
		cancel();
	};
}
/** `whenIdle`, on a page that's shown: a hidden page gets no frames, so there it waits until it is. */
function whenShown(callback) {
	let cancel = () => {};
	const start = () => {
		if (document.hidden) return;
		document.removeEventListener("visibilitychange", start);
		cancel = whenIdle(callback);
	};
	document.addEventListener("visibilitychange", start);
	start();
	return () => {
		document.removeEventListener("visibilitychange", start);
		cancel();
	};
}
/** Whether nothing should be drawn ahead: on a page that isn't shown, where frames don't come, or for someone who's asked for less to move or less transparency. */
const quiet = () => document.hidden || matchMedia("(prefers-reduced-transparency: reduce), (prefers-contrast: more), (prefers-reduced-motion: reduce)").matches;
/** Whether `control` isn't laid out, so has no first lift to draw ahead: off the page, undisplayed, or where nothing is drawn at all, as under a test's DOM. */
const unseen = (control) => !control.getClientRects().length;
/**
* The style that lays a copy of a control over it, all but transparent and
* out of reach: where a first lift is drawn ahead of the first press, with
* what the control itself will be drawn with.
*/
const over = (control) => {
	const style = getComputedStyle(control);
	const edge = (side) => parseFloat(style[`border${side}Width`]) || 0;
	return `position:absolute;inset:${-edge("Top")}px auto auto ${-edge("Left")}px;box-sizing:border-box;width:calc(100% + ${edge("Left") + edge("Right")}px);height:calc(100% + ${edge("Top") + edge("Bottom")}px);margin:0;opacity:0.01;pointer-events:none`;
};
/**
* A copy of a control laid over it (see `over`), for a first lift to be
* drawn on ahead of the first press: inside the control, so that nothing
* around it gains a sibling; out of reach of pointer, keyboard and screen
* reader; and nameless and roleless, so that a page that looks controls up,
* or sends a form, finds only the real one.
*/
const HOOKS = [
	"data-testid",
	"data-test-id",
	"data-test",
	"data-cy",
	"data-qa"
];
function understudy(control) {
	const copy = control.cloneNode(true);
	for (const named of [copy, ...copy.querySelectorAll("*")]) for (const name of [
		"id",
		"role",
		"name",
		...HOOKS
	]) named.removeAttribute(name);
	copy.inert = true;
	copy.setAttribute("aria-hidden", "true");
	copy.style.cssText += `;${over(control)}`;
	control.append(copy);
	return copy;
}
/**
* A browser readies what a lifted control is drawn with only as it's first
* drawn, which holds the first lift up by a few frames. So while the page is
* idle, `lift` is called with a fiftieth of a lift, too little to see, and
* four frames on with none, unless the control is `held` by then. The
* function returned calls it off.
*/
function liftAhead(lift, held) {
	let frames = 0;
	const cancel = whenShown(() => {
		if (held() || quiet()) return;
		frames = 4;
		lift(.02);
		const next = () => {
			if (!frames) return;
			if (--frames) return void requestAnimationFrame(next);
			if (!held()) lift(0);
		};
		requestAnimationFrame(next);
	});
	return () => {
		cancel();
		frames = 0;
	};
}
const MASKING = [
	"image",
	"position",
	"size",
	"repeat",
	"composite"
];
function mask(element, layers) {
	for (const part of MASKING) {
		element.style.removeProperty(`-webkit-mask-${part}`);
		element.style.removeProperty(`mask-${part}`);
	}
	if (!layers) return;
	const values = {
		...layers,
		repeat: "no-repeat",
		composite: "exclude"
	};
	for (const part of MASKING) {
		element.style.setProperty(`-webkit-mask-${part}`, part === "composite" ? "xor" : values[part]);
		element.style.setProperty(`mask-${part}`, values[part]);
	}
}
/**
* Makes `glass` a lens over `content`, which must have room for the whole
* lens. Given `replaces`, the content is a stand-in for it under the glass:
* the content is shown only within the lens (keep it hidden otherwise), and
* `replaces` is hidden there. Unless the glass paints its own light, the
* glass's `--lg-lens-shine` sets the light on its rim: above 0 it brightens,
* below 0 it darkens, as on a light page. Both it and the strength property
* are read each time the lens becomes active or is refitted.
*/
function createLens(glass, content, options, replaces) {
	let surface = surfaces.get(content);
	if (!surface) {
		surface = {
			content,
			lenses: 0,
			members: [],
			name: `glisse-lens-${made$2++}`,
			standIn: false,
			built: "",
			placed: "",
			version: 0
		};
		surfaces.set(content, surface);
	}
	const shared = surface;
	shared.lenses++;
	const member = {
		glass,
		options,
		replaces,
		amount: 1
	};
	let active = false;
	const prepare = () => {
		member.fit = fit(glass, options) ?? void 0;
	};
	const lens = {
		setActive(next) {
			if (next === active) return;
			active = next;
			if (active) {
				shared.members.push(member);
				prepare();
			} else {
				shared.members.splice(shared.members.indexOf(member), 1);
				if (replaces) mask(replaces);
			}
			render(shared);
		},
		update(amount) {
			if (amount !== void 0) member.amount = clamp$6(amount, 0, 1);
			if (active) render(shared);
		},
		refit() {
			if (!active) return;
			prepare();
			render(shared);
		},
		destroy() {
			lens.setActive(false);
			if (--shared.lenses > 0) return;
			shared.graph?.filter.remove();
			surfaces.delete(content);
		}
	};
	return lens;
}
/**
* Bends the glass's backdrop with the same lens, unlit, as the glass bends
* content of its own: a filter of its own, set as `--lg-filter` for its
* `backdrop-filter`, rescaled as its bend grows. Its maps are those of the
* glass's other lenses with the same options, so cost nothing more.
*/
function createBackdropLens(glass, options) {
	const name = `glisse-bend-${made$2++}`;
	let fitted = null;
	let built = null;
	let key = "";
	let amount = 0;
	let version = 0;
	const draw = () => {
		if (!fitted || !built) return;
		const { width, height, dispersion, blur } = fitted;
		const reach = fitted.reach * amount;
		place$1(built, [{
			x: 0,
			y: 0,
			width,
			height,
			reach,
			dispersion,
			blur: blur * amount
		}], width, height, false);
		built.filter.id = `${name}-${++version}`;
		glass.style.setProperty("--lg-filter", `url("#${built.filter.id}")`);
	};
	return {
		update(next) {
			next = Math.round(clamp$6(next, 0, 1) * 20) / 20;
			if (next === amount) return;
			amount = next;
			draw();
		},
		refit() {
			fitted = fit(glass, options);
			if (!fitted) return;
			if (fitted.key !== key) {
				built?.filter.remove();
				built = graph([{
					maps: fitted.maps,
					shine: 0,
					blur: fitted.blur
				}], false, false);
				container().append(built.filter);
				key = fitted.key;
			}
			draw();
		},
		destroy() {
			built?.filter.remove();
			built = null;
			glass.style.removeProperty("--lg-filter");
		}
	};
}
const backdrops = /* @__PURE__ */ new Map();
/**
* Fits glass that bends its own backdrop, as only Chromium can: a lens's
* filter drawn for the glass's box, set as `--lg-filter` for its
* `backdrop-filter`.
*/
function fitBackdropLens(glass, options, sized = glass) {
	const fitted = fit(glass, options, sized);
	if (!fitted) return;
	const { maps, key, shine, reach, dispersion, width, height } = fitted;
	const id = `${key}|${reach}|${dispersion}`;
	let name = backdrops.get(id);
	if (!name) {
		const built = graph([{
			maps,
			shine
		}], false, false);
		place$1(built, [{
			x: 0,
			y: 0,
			width,
			height,
			reach,
			dispersion,
			blur: 0
		}], width, height, false);
		name = `glisse-backdrop-${backdrops.size}`;
		built.filter.id = name;
		container().append(built.filter);
		backdrops.set(id, name);
	}
	glass.style.setProperty("--lg-filter", `url("#${name}") var(--lg-finish, saturate(1.5))`);
}
// src/internal/optics.ts
const MEDIA = /^(IMG|VIDEO|CANVAS)$/;
const VERTEX$1 = `#version 300 es
out vec2 st;
void main() {
  vec2 corner = vec2(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0);
  st = vec2(corner.x + 1.0, 1.0 - corner.y) * 0.5;
  gl_Position = vec4(corner, 0.0, 1.0);
}`;
const FRAGMENT = `#version 300 es
precision highp float;
uniform sampler2D under;
uniform vec2 size;
uniform float radius;
uniform float curve;
uniform float turn;
uniform float depth;
uniform float bend;
uniform float split;
uniform float zoom;
uniform float soft;
uniform float finest;
uniform vec2 origin;
uniform vec2 span;
uniform float saturation;
uniform float gain;
uniform vec3 light;
uniform vec4 tint;
uniform float backed;
uniform int count;
uniform vec4 boxes[4];
uniform float rounds[4];
uniform float curves[4];
uniform vec4 paints[4];
in vec2 st;
out vec4 colour;

// A coarse level read once shows its texels as blocks. Nine readings a texel
// apart, weighted as a Gaussian, one level finer, are as soft and smooth.
vec3 media(vec2 point, float level) {
  vec2 uv = (origin + point) / span;
  if (level < 0.5) return textureLod(under, uv, level).rgb;
  float finer = max(level - 1.0, 0.0);
  vec2 step_ = exp2(finer) / vec2(textureSize(under, 0));
  vec3 sum = textureLod(under, uv, finer).rgb * 4.0;
  sum += (textureLod(under, uv + vec2(step_.x, 0.0), finer).rgb + textureLod(under, uv - vec2(step_.x, 0.0), finer).rgb +
          textureLod(under, uv + vec2(0.0, step_.y), finer).rgb + textureLod(under, uv - vec2(0.0, step_.y), finer).rgb) * 2.0;
  sum += textureLod(under, uv + step_, finer).rgb + textureLod(under, uv - step_, finer).rgb +
         textureLod(under, uv + vec2(step_.x, -step_.y), finer).rgb + textureLod(under, uv + vec2(-step_.x, step_.y), finer).rgb;
  return sum / 16.0;
}

// The way a corner's curve faces where it passes through a point, the curve
// being x^e + y^e = 1: e is 2 for a circle's and more for a squarer one, as
// CSS's corner-shape has it (see lens.ts). The larger of the two is brought
// to 1 first, as a high power of a small number is nothing at all.
vec2 facing(vec2 at, float e) {
  return normalize(pow(at / max(at.x, at.y), vec2(e - 1.0)));
}

// The point of that curve in line with a point, from the corner's centre.
vec2 onto(vec2 at, float e) {
  float most = max(at.x, at.y);
  return at / (most * pow(pow(at.x / most, e) + pow(at.y / most, e), 1.0 / e));
}

// How far outside a rounded box's edge a point is, given how far past the
// centre of its nearest corner it is, the corner being r across. In a corner
// squarer than a circle's there's no formula for it: from the point of the
// curve it's in line with, it's a few steps along the curve to the nearest.
float outside(vec2 corner, float r, float e) {
  if (e == 2.0 || r <= 0.0 || corner.x <= 0.0 || corner.y <= 0.0)
    return length(max(corner, 0.0)) + min(max(corner.x, corner.y), 0.0) - r;
  vec2 at = corner / r;
  vec2 near = onto(at, e);
  for (int i = 0; i < 6; i++) {
    vec2 along = facing(near, e).yx * vec2(-1.0, 1.0);
    near = onto(max(near + along * dot(at - near, along), 1e-6), e);
  }
  return sign(dot(at - near, facing(near, e))) * distance(at, near) * r;
}

// What's under the glass at a point: the media, if there is any, then each
// layer over it, a rounded box of one colour, softened as far as the frost.
vec4 seen(vec2 point, float level) {
  vec4 shown = backed > 0.5 ? vec4(media(point, level), 1.0) : vec4(0.0);
  float feather = max(1.0, exp2(soft) * 0.5);
  for (int i = 0; i < 4; i++) {
    if (i >= count) break;
    float away = outside(abs(point - boxes[i].xy) - boxes[i].zw + rounds[i], rounds[i], curves[i]);
    float cover = clamp(0.5 - away / feather, 0.0, 1.0) * paints[i].a;
    shown = shown * (1.0 - cover) + vec4(paints[i].rgb * cover, cover);
  }
  return shown;
}

void main() {
  vec2 point = st * size;
  vec2 from = point - size * 0.5;
  float edge = outside(abs(from) - size * 0.5 + radius, radius, curve);

  // The way in from the rim, turned smoothly round each corner.
  vec2 round = abs(from) - size * 0.5 + turn;
  vec2 out_ = round.x > 0.0 && round.y > 0.0
    ? sign(from) * (curve == 2.0 ? normalize(round) : facing(round, curve))
    : round.x > round.y ? vec2(sign(from.x), 0.0) : vec2(0.0, sign(from.y));

  float x = clamp(-edge / max(depth, 0.001), 0.0, 1.0);
  float pull = bend * (1.0 - sqrt((2.0 - x) * x));
  vec2 base = size * 0.5 + from / zoom - out_ * pull;
  vec2 spread = out_ * pull * split;
  // What's bent is also squeezed, so it's read a little softer.
  float level = max(0.0, finest + soft);

  vec4 shown;
  if (dot(spread, spread) < 0.04) {
    shown = seen(base, level);
  } else {
    // Read as softly as the readings are apart, so the colours run into each other and don't band.
    float wide = max(level, finest + log2(max(length(spread) / 3.0, 1.0)));
    vec4 a = seen(base + spread, wide);
    vec4 b = seen(base + spread * 0.6667, wide);
    vec4 c = seen(base + spread * 0.3333, wide);
    vec4 d = seen(base, wide);
    vec4 e = seen(base - spread * 0.3333, wide);
    vec4 f = seen(base - spread * 0.6667, wide);
    vec4 g = seen(base - spread, wide);
    shown = vec4(
      (a.r + b.r * 0.6667 + c.r * 0.3333) * 0.5,
      (b.g * 0.3333 + c.g * 0.6667 + d.g + e.g * 0.6667 + f.g * 0.3333) / 3.0,
      (e.b * 0.3333 + f.b * 0.6667 + g.b) * 0.5,
      (a.a + b.a + c.a + d.a + e.a + f.a + g.a) / 7.0
    );
  }

  // Colours are held times their alpha.
  shown.rgb = min(shown.rgb * gain, shown.a);
  float grey = dot(shown.rgb, vec3(0.2126, 0.7152, 0.0722));
  shown.rgb = clamp(mix(vec3(grey), shown.rgb, saturation), 0.0, shown.a);
  shown = shown * (1.0 - tint.a) + vec4(tint.rgb * tint.a, tint.a);

  // The rim catches the light as the system's key and fill highlights do: a
  // fine line along the edge and a soft glow inside it, brightest where they
  // face the light from the upper left and, less, its echo from the lower right.
  if (light.y > 0.0) {
    float line = clamp(1.0 + edge / light.x, 0.0, 1.0);
    float glow = clamp(1.0 + edge / light.z, 0.0, 1.0);
    float key = clamp(dot(out_, vec2(-0.7071, -0.7071)), 0.0, 1.0);
    float fill = clamp(dot(out_, vec2(0.7071, 0.7071)), 0.0, 1.0);
    float lit = light.y * (0.3 + 0.7 * max(key, 0.6 * fill)) * max(line * line, 0.45 * glow * glow);
    shown = shown * (1.0 - lit) + vec4(lit);
  }
  colour = shown * clamp(0.5 - edge, 0.0, 1.0);
}`;
const UNIFORMS = [
	"size",
	"radius",
	"curve",
	"turn",
	"depth",
	"bend",
	"split",
	"zoom",
	"soft",
	"finest",
	"origin",
	"span",
	"saturation",
	"gain",
	"light",
	"tint",
	"backed",
	"count",
	"boxes",
	"rounds",
	"curves",
	"paints"
];
let shared$1;
let losses = 0;
let made$1 = 0;
function stage$1() {
	if (shared$1 !== void 0) return shared$1;
	shared$1 = null;
	if (typeof document === "undefined") return null;
	try {
		shared$1 = build$1();
	} catch {}
	return shared$1;
}
function build$1() {
	const canvas = document.createElement("canvas");
	const gl = canvas.getContext?.("webgl2", {
		antialias: false,
		depth: false,
		stencil: false,
		premultipliedAlpha: true
	});
	const pen = document.createElement("canvas").getContext?.("2d", { willReadFrequently: true });
	if (!gl || !pen) return null;
	const program = gl.createProgram();
	for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX$1], [gl.FRAGMENT_SHADER, FRAGMENT]]) {
		const shader = gl.createShader(type);
		gl.shaderSource(shader, source);
		gl.compileShader(shader);
		gl.attachShader(program, shader);
	}
	gl.linkProgram(program);
	if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
	gl.useProgram(program);
	gl.uniform1i(gl.getUniformLocation(program, "under"), 0);
	gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
	gl.enable(gl.SCISSOR_TEST);
	canvas.addEventListener("webglcontextlost", () => {
		if (document.visibilityState !== "hidden") losses = performance.now() - made$1 > 1e4 ? 1 : losses + 1;
		shared$1 = losses > 3 ? null : void 0;
		for (const source of sources.values()) source.texture = null;
	}, { once: true });
	made$1 = performance.now();
	const blank = gl.createTexture();
	gl.bindTexture(gl.TEXTURE_2D, blank);
	gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
	gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, /* @__PURE__ */ new Uint8Array(4));
	gl.viewport(0, 0, 1, 1);
	gl.scissor(0, 0, 1, 1);
	gl.drawArrays(gl.TRIANGLES, 0, 3);
	pen.drawImage(canvas, 0, 0);
	gl.deleteTexture(blank);
	return {
		canvas,
		gl,
		at: Object.fromEntries(UNIFORMS.map((name) => [name, gl.getUniformLocation(program, name)])),
		largest: Math.min(Number(gl.getParameter(gl.MAX_TEXTURE_SIZE)) || 4096, 8192),
		pen
	};
}
const KEPT$1 = 3e4;
const sources = /* @__PURE__ */ new Map();
/** The media's own size, in its pixels, or null until it has one. */
function natural(media) {
	const [width, height] = media instanceof HTMLImageElement ? [media.naturalWidth, media.naturalHeight] : media instanceof HTMLVideoElement ? [media.videoWidth, media.videoHeight] : [media.width, media.height];
	if (!width || !height) return null;
	if (media instanceof HTMLImageElement && !media.complete) return null;
	if (media instanceof HTMLVideoElement && media.readyState < 2) return null;
	return [width, height];
}
const showing = ({ media, shot }, frame) => media instanceof HTMLImageElement ? decodedAs(media) : media instanceof HTMLVideoElement ? shot ?? media.currentTime : frame;
const decodes = /* @__PURE__ */ new WeakMap();
function decodedAs(picture) {
	const of = picture.currentSrc || picture.src;
	if (typeof picture.decode !== "function") return of;
	let decode = decodes.get(picture);
	if (decode?.of !== of) {
		const made = {
			of,
			done: false
		};
		decodes.set(picture, decode = made);
		const settle = () => void (made.done = true);
		picture.decode().then(settle, settle);
	}
	return decode.done ? of : `${of} `;
}
function watch(source) {
	const video = source.media;
	if (video instanceof HTMLCanvasElement) return;
	const loaded = () => {
		if (!source.barred) return;
		source.barred = false;
		const again = [...source.again];
		source.again.clear();
		for (const draw of again) draw();
	};
	const event = video instanceof HTMLVideoElement ? "loadeddata" : "load";
	video.addEventListener(event, loaded);
	source.unwatch = () => video.removeEventListener(event, loaded);
	if (!(video instanceof HTMLVideoElement) || !video.requestVideoFrameCallback) return;
	source.shot = 0;
	const next = () => {
		if (!source.held) return;
		source.shot++;
		video.requestVideoFrameCallback(next);
	};
	video.requestVideoFrameCallback(next);
}
/** Brings the source's texture up to date. False until there's something to show. */
function refresh(on, source, frame) {
	if (source.barred) return false;
	if (source.frame === frame) return !!source.texture;
	source.frame = frame;
	const { media } = source;
	if (!media.isConnected) return !!source.texture;
	if (media instanceof HTMLCanvasElement) painted = true;
	const own = natural(media);
	if (!own) return !!source.texture;
	const shows = showing(source, frame);
	if (source.texture && shows === source.shows) return true;
	const { gl } = on;
	if (!source.texture) {
		source.texture = gl.createTexture();
		gl.bindTexture(gl.TEXTURE_2D, source.texture);
		gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
		gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
		gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
		gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
	} else gl.bindTexture(gl.TEXTURE_2D, source.texture);
	try {
		const fits = Math.min(1, on.largest / own[0], on.largest / own[1]);
		if (fits < 1) {
			const paper = on.pen.canvas;
			paper.width = Math.floor(own[0] * fits);
			paper.height = Math.floor(own[1] * fits);
			on.pen.drawImage(media, 0, 0, paper.width, paper.height);
			gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, paper);
			[source.width, source.height] = [paper.width, paper.height];
		} else {
			gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, media);
			[source.width, source.height] = own;
		}
	} catch {
		source.barred = true;
		gl.deleteTexture(source.texture);
		source.texture = null;
		for (const lens of source.lenses) lens.bar();
		return false;
	}
	gl.generateMipmap(gl.TEXTURE_2D);
	source.shows = shows;
	source.version++;
	return true;
}
/** How far a filter's `name()` goes, as a number: 1 where it has none. */
function amountOf(filter, name) {
	const [, amount, percent] = new RegExp(`${name}\\(\\s*([\\d.]+)(%?)\\s*\\)`).exec(filter) ?? [];
	return amount ? parseFloat(amount) / (percent ? 100 : 1) : 1;
}
/**
* How glass finishes what's behind it before its tint, as styles.css does:
* brightened by `gain`, which clips its highlights, then saturated. Read from
* its `--lg-filter` where that's set, else from `--lg-gain` and `--lg-saturate`.
*/
function finishOf(style) {
	const filter = style.getPropertyValue("--lg-filter");
	if (filter.trim()) return {
		gain: amountOf(filter, "brightness"),
		saturation: amountOf(filter, "saturate")
	};
	const gain = parseFloat(style.getPropertyValue("--lg-gain"));
	const saturation = parseFloat(style.getPropertyValue("--lg-saturate"));
	return {
		gain: Number.isFinite(gain) ? gain : 1,
		saturation: Number.isFinite(saturation) ? saturation : 1.5
	};
}
/** Where the media's pixels lie on the page: its box, as `object-fit` and `object-position` place them in it. */
function placed(media, own, style) {
	const box = media.getBoundingClientRect();
	const fit = style.objectFit;
	if (fit === "fill" || !fit) return box;
	const across = box.width / own[0];
	const down = box.height / own[1];
	let scale = fit === "cover" ? Math.max(across, down) : fit === "contain" ? Math.min(across, down) : 1;
	if (fit === "none" || fit === "scale-down") {
		const laid = media.offsetWidth ? box.width / media.offsetWidth : 1;
		scale = fit === "none" ? laid : Math.min(laid, across, down);
	}
	const width = own[0] * scale;
	const height = own[1] * scale;
	const [x = "50%", y = "50%"] = style.objectPosition.split(" ");
	const along = (value, free, laid) => value.endsWith("%") ? free * parseFloat(value) / 100 : (parseFloat(value) || 0) * laid;
	return new DOMRect(box.x + along(x, box.width - width, media.offsetWidth ? box.width / media.offsetWidth : 1), box.y + along(y, box.height - height, media.offsetHeight ? box.height / media.offsetHeight : 1), width, height);
}
const lenses$1 = /* @__PURE__ */ new Set();
let ticking$1 = 0;
let frames$1 = 0;
let painted = false;
const LATER = -1;
let after;
function later() {
	if (!after) {
		after = new MessageChannel();
		after.port1.onmessage = () => {
			if (ticking$1 === LATER) ticking$1 = lenses$1.size ? requestAnimationFrame(tick$1) : 0;
		};
	}
	ticking$1 = LATER;
	after.port2.postMessage(0);
}
function tick$1() {
	frames$1++;
	painted = false;
	const on = stage$1();
	if (on) for (const lens of lenses$1) lens.draw(on, frames$1);
	else {
		for (const lens of [...lenses$1]) lens.bar(true);
		lenses$1.clear();
	}
	if (!lenses$1.size) ticking$1 = 0;
	else if (painted && typeof MessageChannel !== "undefined") later();
	else ticking$1 = requestAnimationFrame(tick$1);
}
const colours = /* @__PURE__ */ new Map();
let swatch;
function parse$1(colour) {
	let parsed = colours.get(colour);
	if (parsed) return parsed;
	if (swatch === void 0) {
		const canvas = document.createElement("canvas");
		canvas.width = canvas.height = 1;
		swatch = canvas.getContext("2d", { willReadFrequently: true });
	}
	const pen = swatch;
	if (!pen) return [
		0,
		0,
		0,
		0
	];
	pen.clearRect(0, 0, 1, 1);
	pen.fillStyle = "#0000";
	pen.fillStyle = colour;
	pen.fillRect(0, 0, 1, 1);
	const [r = 0, g = 0, b = 0, a = 0] = pen.getImageData(0, 0, 1, 1).data;
	parsed = [
		r / 255,
		g / 255,
		b / 255,
		a / 255
	];
	if (colours.size > 64) colours.clear();
	colours.set(colour, parsed);
	return parsed;
}
/** Whether glass over `source` draws all of itself: it's a picture, a video or a canvas, and there's WebGL 2. */
const drawsWhole = (source) => MEDIA.test(source.tagName) && !!stage$1();
/** Whether there's WebGL 2 to draw glass with at all. */
const drawsGlass = () => !!stage$1();
/** How wide the glass's bevel is, in px: `--lg-glass-depth` of half its shorter side when that's set. */
function bevel(style, shape, options) {
	const share = parseFloat(style.getPropertyValue("--lg-glass-depth"));
	return Number.isFinite(share) ? Math.max(0, Math.min(1, share)) * Math.min(shape.width, shape.height) / 2 : depthOf(shape, options);
}
const hole = (shape) => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${shape.width} ${shape.height}' preserveAspectRatio='none'>${shape.exponent ? `<path d='${outline(shape)}'/>` : `<rect width='${shape.width}' height='${shape.height}' rx='${shape.radius}'/>`}</svg>`)}")`;
/**
* Makes `glass` a lens that draws its whole face, in a canvas kept inside
* it, under everything else it holds: `media` bent, and over it the layers
* of `optic`. It follows the glass and what's under it by itself, each
* frame, so `update` does nothing.
*/
function createOpticLens(glass, media, options, optic = {}) {
	const { layers, replaces, tune, instead } = optic;
	let other = null;
	const layer = document.createElement("i");
	layer.className = "lg-drawn";
	layer.setAttribute("aria-hidden", "true");
	const canvas = document.createElement("canvas");
	const to = canvas.getContext("2d");
	layer.append(canvas);
	let source = media ? sources.get(media) : void 0;
	if (media && !source) {
		source = {
			media,
			texture: null,
			width: 0,
			height: 0,
			shows: void 0,
			frame: -1,
			version: 0,
			barred: false,
			lenses: /* @__PURE__ */ new Set(),
			held: 0,
			again: /* @__PURE__ */ new Set()
		};
		sources.set(media, source);
	}
	if (source && !source.held++) {
		clearTimeout(source.spare);
		source.unwatch?.();
		watch(source);
	}
	const from = source ?? null;
	const ready = whenIdle(() => {
		if (gone || matchMedia("(prefers-reduced-transparency: reduce), (prefers-contrast: more)").matches) return;
		const on = stage$1();
		if (on && from && !from.texture && media instanceof HTMLImageElement) refresh(on, from, frames$1);
	});
	const boxes = /* @__PURE__ */ new Float32Array(16);
	const rounds = /* @__PURE__ */ new Float32Array(4);
	const curves = /* @__PURE__ */ new Float32Array(4);
	const paints = /* @__PURE__ */ new Float32Array(16);
	let active = false;
	let gone = false;
	let shape = null;
	let depth = 0;
	let bend = 0;
	let dispersion = 0;
	let blur = 0;
	let saturation = 1.5;
	let gain = 1;
	let zoom = 1;
	let last = "";
	let was = "";
	let cut = "";
	let masked = "";
	let style = null;
	let fit = null;
	const read = () => {
		style = getComputedStyle(glass);
		fit = media ? getComputedStyle(media) : null;
		shape = shapeOf(glass, style);
		if (!shape) return;
		if (tune) {
			depth = tune.depth * Math.min(shape.width, shape.height) / 2;
			const bends = !flat(glass);
			bend = bends ? tune.bend * depth : 0;
			({dispersion, blur} = tune);
			saturation = tune.saturate ?? 1.5;
			gain = 1;
			zoom = bends ? tune.zoom ?? 1 : 1;
		} else {
			depth = bevel(style, shape, options);
			const tuned = tuning(style, shape, options);
			bend = tuned.reach / Math.max(depthOf(shape, options), .001) * depth * .5;
			dispersion = tuned.dispersion;
			const frost = parseFloat(style.getPropertyValue("--lg-blur"));
			blur = Number.isFinite(frost) ? frost : 3;
			({gain, saturation} = finishOf(style));
			const grown = parseFloat(style.getPropertyValue("--lg-glass-zoom"));
			zoom = Number.isFinite(grown) ? Math.max(.25, Math.min(8, grown)) : 1;
		}
		cut = replaces ? hole(shape) : "";
		const now = [
			shape.width,
			shape.height,
			shape.radius,
			shape.exponent ?? 2,
			depth,
			bend,
			dispersion,
			blur,
			saturation,
			gain,
			zoom
		].join("|");
		if (now === was) return;
		was = now;
		last = "";
		masked = "";
	};
	const show = (on) => {
		if (on) {
			if (layer.parentNode !== glass) glass.prepend(layer);
		} else {
			layer.remove();
			glass.removeAttribute("data-drawn");
		}
	};
	const retry = () => {
		if (gone || !other) return;
		other.setActive(false);
		other.destroy();
		other = null;
		if (!active) return;
		active = false;
		lens.setActive(true);
	};
	const drawn = {
		bar(lost) {
			if (layers && !lost) return;
			show(false);
			if (replaces) mask(replaces);
			masked = "";
			from?.lenses.delete(drawn);
			lenses$1.delete(drawn);
			if (other || !instead) return;
			other = instead();
			if (!lost) from?.again.add(retry);
			if (active) other.setActive(true);
		},
		draw(on, frame) {
			if (!to || !shape || !style) return;
			if (glass.offsetWidth !== shape.width || glass.offsetHeight !== shape.height) {
				read();
				if (!shape) return;
			}
			const at = glass.getBoundingClientRect();
			if (!at.width || !at.height || at.bottom < 0 || at.right < 0 || at.top > innerHeight || at.left > innerWidth) return;
			if (layer.checkVisibility?.() === false) return;
			const density = Math.min(devicePixelRatio || 1, 2);
			let box = at;
			const backing = from && !(from.barred && layers) ? from : null;
			if (backing && media && fit) {
				if (!refresh(on, backing, frame)) return;
				const own = natural(media);
				if (!own) return;
				box = placed(media, own, fit);
				if (!box.width || !box.height) return;
			}
			if (layer.parentNode !== glass) show(true);
			if (replaces && !backing) {
				const behind = replaces.getBoundingClientRect();
				const unit = replaces.offsetWidth ? behind.width / replaces.offsetWidth : 1;
				const position = `${((at.x - behind.x) / unit).toFixed(2)}px ${((at.y - behind.y) / unit).toFixed(2)}px, 0 0`;
				const size = `${(at.width / unit).toFixed(2)}px ${(at.height / unit).toFixed(2)}px, 100% 100%`;
				if (position + size !== masked) {
					masked = position + size;
					mask(replaces, {
						image: `${cut}, linear-gradient(#000, #000)`,
						position,
						size
					});
				}
			}
			let count = 0;
			for (const each of layers?.() ?? []) {
				if (count === 4) break;
				const its = each.getBoundingClientRect();
				if (!its.width || !its.height) continue;
				const look = getComputedStyle(each);
				const [r, g, b, a] = parse$1(look.backgroundColor);
				const alpha = a * (parseFloat(look.opacity) || 0);
				if (alpha <= 0) continue;
				const grown = each.offsetWidth ? its.width / each.offsetWidth : 1;
				boxes.set([
					(its.x + its.width / 2 - at.x) * density,
					(its.y + its.height / 2 - at.y) * density,
					its.width / 2 * density,
					its.height / 2 * density
				], count * 4);
				const cornered = shapeOf(each, look);
				rounds[count] = (cornered?.radius ?? 0) * grown * density;
				curves[count] = cornered?.exponent ?? 2;
				paints.set([
					r,
					g,
					b,
					alpha
				], count * 4);
				count++;
			}
			const tint = style.backgroundColor;
			const key = [
				(at.x - box.x).toFixed(2),
				(at.y - box.y).toFixed(2),
				at.width.toFixed(2),
				at.height.toFixed(2),
				box.width.toFixed(2),
				box.height.toFixed(2),
				density,
				depth,
				bend,
				dispersion,
				blur,
				tint,
				backing?.version,
				count,
				count ? boxes.subarray(0, count * 4).join() + rounds.subarray(0, count).join() + curves.subarray(0, count).join() + paints.subarray(0, count * 4).join() : ""
			].join("|");
			if (key === last) return;
			last = key;
			const width = Math.round(at.width * density);
			const height = Math.round(at.height * density);
			const { gl, at: set } = on;
			const roomy = (side) => Math.ceil(side * 1.25 / 64) * 64;
			if (on.canvas.width < width) on.canvas.width = roomy(width);
			if (on.canvas.height < height) on.canvas.height = roomy(height);
			const scale = Math.min(at.width, at.height) / Math.min(shape.width, shape.height) * density;
			const round = Math.min(Math.max(shape.radius, depth), Math.min(shape.width, shape.height) / 2);
			gl.viewport(0, 0, width, height);
			gl.scissor(0, 0, width, height);
			gl.clearColor(0, 0, 0, 0);
			gl.clear(gl.COLOR_BUFFER_BIT);
			gl.activeTexture(gl.TEXTURE0);
			gl.bindTexture(gl.TEXTURE_2D, backing?.texture ?? null);
			gl.uniform1f(set.backed, backing ? 1 : 0);
			gl.uniform1i(set.count, count);
			if (count) {
				gl.uniform4fv(set.boxes, boxes);
				gl.uniform1fv(set.rounds, rounds);
				gl.uniform1fv(set.curves, curves);
				gl.uniform4fv(set.paints, paints);
			}
			gl.uniform2f(set.size, width, height);
			gl.uniform1f(set.radius, shape.radius * scale);
			gl.uniform1f(set.curve, shape.exponent ?? 2);
			gl.uniform1f(set.turn, round * scale);
			gl.uniform1f(set.depth, depth * scale);
			gl.uniform1f(set.bend, bend * scale);
			gl.uniform1f(set.split, .2 * dispersion);
			gl.uniform1f(set.zoom, zoom);
			gl.uniform2f(set.origin, (at.x - box.x) * density, (at.y - box.y) * density);
			gl.uniform2f(set.span, box.width * density, box.height * density);
			const texels = from ? Math.max(from.width / (box.width * density), from.height / (box.height * density)) : 1;
			gl.uniform1f(set.finest, Math.log2(Math.max(texels, .001)));
			gl.uniform1f(set.soft, Math.log2(Math.max(1, 2.5 * blur * scale)));
			gl.uniform1f(set.saturation, saturation);
			gl.uniform1f(set.gain, gain);
			gl.uniform3f(set.light, 1.5 * density, tune?.rim ?? 0, Math.max(1.5 * density, .07 * Math.min(width, height)));
			gl.uniform4f(set.tint, ...parse$1(tint));
			gl.drawArrays(gl.TRIANGLES, 0, 3);
			if (canvas.width !== width || canvas.height !== height) {
				canvas.width = width;
				canvas.height = height;
			} else to.clearRect(0, 0, width, height);
			to.drawImage(on.canvas, 0, on.canvas.height - height, width, height, 0, 0, width, height);
			if (!glass.hasAttribute("data-drawn")) glass.setAttribute("data-drawn", "whole");
		}
	};
	const lens = {
		setActive(next) {
			if (next === active) return;
			active = next;
			if (instead && !other && (layers ? !stage$1() : from?.barred)) {
				other = instead();
				if (stage$1()) from?.again.add(retry);
			}
			if (other) return other.setActive(next);
			if (active) {
				if (from?.barred && !layers || !stage$1()) return;
				read();
				show(true);
				from?.lenses.add(drawn);
				lenses$1.add(drawn);
				drawn.draw(stage$1(), frames$1);
				ticking$1 ||= requestAnimationFrame(tick$1);
			} else {
				show(false);
				if (replaces) mask(replaces);
				masked = "";
				from?.lenses.delete(drawn);
				lenses$1.delete(drawn);
			}
		},
		update(amount) {
			other?.update(amount);
		},
		refit() {
			if (other) other.refit();
			else if (active) read();
		},
		destroy() {
			if (gone) return;
			gone = true;
			ready();
			lens.setActive(false);
			other?.destroy();
			from?.again.delete(retry);
			if (!from || !media || --from.held > 0) return;
			from.spare = setTimeout(() => {
				if (from.held) return;
				from.unwatch?.();
				if (from.texture && shared$1) shared$1.gl.deleteTexture(from.texture);
				from.texture = null;
				if (sources.get(media) === from) sources.delete(media);
			}, KEPT$1);
		}
	};
	return lens;
}
// src/internal/drawn.ts
/** Whether this browser draws its lenses rather than filtering with them. */
const drawsLens = () => boxUnits() && !!stage();
const clamp$5 = (value, min, max) => Math.min(max, Math.max(min, value));
const VERTEX = `#version 300 es
out vec2 uv;
out vec2 st;
void main() {
  vec2 corner = vec2(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0);
  uv = vec2(corner.x + 1.0, 1.0 - corner.y) * 0.5;
  st = (corner + 1.0) * 0.5;
  gl_Position = vec4(corner, 0.0, 1.0);
}`;
const BEND = `#version 300 es
precision highp float;
uniform sampler2D under;
uniform sampler2D field;
uniform vec2 size;
uniform vec2 window;
uniform vec2 origin;
uniform float scale;
uniform float reach;
uniform float split;
in vec2 st;
out vec4 colour;

vec4 at(vec2 point) {
  vec2 from = (origin + point * scale) / window;
  if (any(lessThan(from, vec2(0.0))) || any(greaterThan(from, vec2(1.0)))) return vec4(0.0);
  return texture(under, from);
}

void main() {
  vec2 point = st * size;
  vec2 pull = texture(field, st).rg * reach;
  vec4 red = at(point - pull * (1.0 + 0.2 * split));
  vec4 green = at(point - pull * (1.0 + 0.1 * split));
  vec4 blue = at(point - pull);
  colour = vec4(red.r, green.g, blue.b, (red.a + green.a + blue.a) / 3.0);
}`;
const SOFTEN = `#version 300 es
precision highp float;
uniform sampler2D under;
uniform vec2 stride;
in vec2 st;
out vec4 colour;
void main() {
  vec4 sum = vec4(0.0);
  float total = 0.0;
  for (int i = -8; i <= 8; i++) {
    float x = float(i) * 0.375;
    float weight = exp(-0.5 * x * x);
    sum += texture(under, st + stride * x) * weight;
    total += weight;
  }
  colour = sum / total;
}`;
const FINISH = `#version 300 es
precision highp float;
uniform sampler2D under;
uniform sampler2D field;
uniform float saturation;
uniform float gain;
uniform vec4 tint;
in vec2 uv;
out vec4 colour;
void main() {
  vec4 lens = texture(field, uv);
  vec4 seen = texture(under, uv);
  seen.rgb = min(seen.rgb * gain, seen.a);
  float grey = dot(seen.rgb, vec3(0.2126, 0.7152, 0.0722));
  seen.rgb = clamp(mix(vec3(grey), seen.rgb, saturation), 0.0, seen.a);
  seen.rgb = seen.rgb * (1.0 - tint.a) + tint.rgb * tint.a * seen.a;
  colour = seen * min(lens.b, lens.a);
}`;
let shared;
function stage() {
	if (shared !== void 0) return shared;
	shared = null;
	if (typeof document === "undefined") return null;
	try {
		shared = build();
	} catch {}
	return shared;
}
function build() {
	const canvas = document.createElement("canvas");
	const paper = document.createElement("canvas");
	const gl = canvas.getContext?.("webgl2", {
		antialias: false,
		depth: false,
		stencil: false
	});
	const pen = paper.getContext?.("2d");
	if (!gl || !pen) return null;
	const step = (fragment, ...names) => {
		const program = gl.createProgram();
		for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, fragment]]) {
			const shader = gl.createShader(type);
			gl.shaderSource(shader, source);
			gl.compileShader(shader);
			gl.attachShader(program, shader);
		}
		gl.linkProgram(program);
		if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
		gl.useProgram(program);
		gl.uniform1i(gl.getUniformLocation(program, "under"), 0);
		gl.uniform1i(gl.getUniformLocation(program, "field"), 1);
		return {
			program,
			at: Object.fromEntries(names.map((name) => [name, gl.getUniformLocation(program, name)]))
		};
	};
	const bend = step(BEND, "size", "window", "origin", "scale", "reach", "split");
	const soften = step(SOFTEN, "stride");
	const finish = step(FINISH, "saturation", "gain", "tint");
	if (!bend || !soften || !finish) return null;
	gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
	gl.enable(gl.SCISSOR_TEST);
	const under = texture(gl);
	const frame = gl.createFramebuffer();
	canvas.addEventListener("webglcontextlost", () => {
		shared = void 0;
	});
	return {
		canvas,
		gl,
		bend,
		soften,
		finish,
		under,
		largest: Number(gl.getParameter(gl.MAX_TEXTURE_SIZE)) || 4096,
		drawn: /* @__PURE__ */ new Map(),
		frame,
		paper,
		pen
	};
}
function texture(gl) {
	const made = gl.createTexture();
	gl.bindTexture(gl.TEXTURE_2D, made);
	gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
	gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
	gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
	gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
	return made;
}
const percent = (value, fallback) => value?.endsWith("%") ? parseFloat(value) / 100 : value === "left" || value === "top" ? 0 : value === "right" || value === "bottom" ? 1 : fallback;
function rounded(pen, box, radius) {
	pen.beginPath();
	if (radius > 0 && pen.roundRect) pen.roundRect(box.x, box.y, box.width, box.height, Math.min(radius, box.width / 2, box.height / 2));
	else pen.rect(box.x, box.y, box.width, box.height);
}
function place(pen, media, across, down, box, fit, position, radius) {
	if (!across || !down || !box.width || !box.height) return;
	let width = box.width;
	let height = box.height;
	const cover = Math.max(box.width / across, box.height / down);
	const contain = Math.min(box.width / across, box.height / down);
	const scale = fit === "cover" ? cover : fit === "contain" ? contain : fit === "scale-down" ? Math.min(1, contain) : fit === "none" ? 1 : 0;
	if (scale) {
		width = across * scale;
		height = down * scale;
	}
	const [x, y] = position.split(" ");
	pen.save();
	rounded(pen, box, radius);
	pen.clip();
	pen.drawImage(media, box.x + (box.width - width) * percent(x, .5), box.y + (box.height - height) * percent(y, .5), width, height);
	pen.restore();
}
function split(list) {
	const parts = [];
	let depth = 0;
	let from = 0;
	for (let i = 0; i < list.length; i++) if (list[i] === "(") depth++;
	else if (list[i] === ")") depth--;
	else if (list[i] === "," && !depth) {
		parts.push(list.slice(from, i).trim());
		from = i + 1;
	}
	parts.push(list.slice(from).trim());
	return parts;
}
const SIDES = {
	top: 0,
	right: 90,
	bottom: 180,
	left: 270
};
function gradient(pen, value, box) {
	const inner = /^linear-gradient\((.*)\)$/s.exec(value)?.[1];
	if (!inner) return null;
	const stops = split(inner);
	let angle = 180;
	const first = stops[0];
	if (/^-?[\d.]+deg$/.test(first)) {
		angle = parseFloat(first);
		stops.shift();
	} else if (first.startsWith("to ")) {
		const [a, b] = first.slice(3).split(" ");
		if (b === void 0) angle = SIDES[a] ?? 180;
		else {
			const across = a === "left" || b === "left" ? -1 : 1;
			const up = a === "top" || b === "top" ? 1 : -1;
			angle = Math.atan2(across * box.height, up * box.width) * 180 / Math.PI;
		}
		stops.shift();
	}
	const radians = angle * Math.PI / 180;
	const dx = Math.sin(radians);
	const dy = -Math.cos(radians);
	const half = (Math.abs(box.width * dx) + Math.abs(box.height * dy)) / 2;
	const cx = box.x + box.width / 2;
	const cy = box.y + box.height / 2;
	const made = pen.createLinearGradient(cx - dx * half, cy - dy * half, cx + dx * half, cy + dy * half);
	const placed = stops.map((stop) => {
		const at = /^(.*?)\s+(-?[\d.]+)(%|px)$/.exec(stop);
		return at ? {
			colour: at[1],
			at: at[3] === "%" ? parseFloat(at[2]) / 100 : parseFloat(at[2]) / (2 * half)
		} : {
			colour: stop,
			at: NaN
		};
	});
	if (placed.length < 2) return null;
	if (Number.isNaN(placed[0].at)) placed[0].at = 0;
	if (Number.isNaN(placed.at(-1).at)) placed.at(-1).at = 1;
	for (let i = 1; i < placed.length; i++) {
		if (!Number.isNaN(placed[i].at)) continue;
		let next = i;
		while (Number.isNaN(placed[next].at)) next++;
		for (let k = i; k < next; k++) placed[k].at = placed[i - 1].at + (placed[next].at - placed[i - 1].at) * (k - i + 1) / (next - i + 1);
	}
	try {
		let last = 0;
		for (const stop of placed) made.addColorStop(last = clamp$5(Math.max(stop.at, last), 0, 1), stop.colour);
	} catch {
		return null;
	}
	return made;
}
const images = /* @__PURE__ */ new Map();
function image(url, loaded) {
	let made = images.get(url);
	if (!made) {
		made = new Image();
		made.crossOrigin = "anonymous";
		made.src = url;
		images.set(url, made);
	}
	if (!made.complete) made.addEventListener("load", loaded, { once: true });
	return made;
}
const INKED = [
	"fill",
	"stroke",
	"stroke-width",
	"stroke-linecap",
	"stroke-linejoin",
	"stroke-dasharray",
	"opacity",
	"fill-opacity",
	"stroke-opacity"
];
function drawing(element, style) {
	const copy = element.cloneNode(true);
	const originals = [element, ...element.querySelectorAll("*")];
	const copies = [copy, ...copy.querySelectorAll("*")];
	originals.forEach((original, i) => {
		const look = original === element ? style : getComputedStyle(original);
		for (const name of INKED) copies[i].style.setProperty(name, look.getPropertyValue(name));
	});
	const box = element.getBoundingClientRect();
	copy.setAttribute("xmlns", "http://www.w3.org/2000/svg");
	copy.setAttribute("width", String(box.width || 1));
	copy.setAttribute("height", String(box.height || 1));
	for (const name of [
		"width",
		"height",
		"transform",
		"translate",
		"rotate",
		"scale"
	]) copy.style.removeProperty(name);
	copy.style.color = style.color;
	return `data:image/svg+xml,${encodeURIComponent(new XMLSerializer().serializeToString(copy))}`;
}
const transparent = (colour) => colour === "transparent" || /,\s*0\)$|\/\s*0\)$/.test(colour);
function boxes$1(element, style, alpha, changed, pieces) {
	const radius = parseFloat(style.borderTopLeftRadius) || 0;
	const colour = style.backgroundColor;
	const layer = split(style.backgroundImage).at(-1);
	const url = /^url\(["']?(.*?)["']?\)$/.exec(layer)?.[1];
	const picture = url ? image(url, changed) : null;
	const filled = !transparent(colour);
	if (filled || layer !== "none") {
		const size = style.backgroundSize.split(",").at(-1).trim();
		const position = style.backgroundPosition.split(",").at(-1).trim();
		pieces.push({
			element,
			alpha,
			media: picture ?? void 0,
			paint(pen, box) {
				if (filled) {
					pen.fillStyle = colour;
					rounded(pen, box, radius);
					pen.fill();
				}
				if (picture) {
					if (!this.barred && picture.complete && picture.naturalWidth) {
						const fit = size === "cover" || size === "contain" ? size : size === "auto" ? "none" : "fill";
						place(pen, picture, picture.naturalWidth, picture.naturalHeight, box, fit, position, radius);
					}
					return;
				}
				const fill = gradient(pen, layer, box);
				if (!fill) return;
				pen.fillStyle = fill;
				rounded(pen, box, radius);
				pen.fill();
			}
		});
	}
	const fit = style.objectFit;
	const position = style.objectPosition;
	if (element instanceof HTMLImageElement) {
		if (!element.complete) element.addEventListener("load", changed, { once: true });
		pieces.push({
			element,
			alpha,
			media: element,
			paint(pen, box) {
				if (!this.barred && element.complete && element.naturalWidth) place(pen, element, element.naturalWidth, element.naturalHeight, box, fit, position, radius);
			}
		});
	} else if (element instanceof HTMLVideoElement) pieces.push({
		element,
		alpha,
		media: element,
		live: () => `${element.currentTime}|${element.readyState}`,
		paint(pen, box) {
			if (!this.barred && element.readyState >= 2) place(pen, element, element.videoWidth, element.videoHeight, box, fit, position, radius);
		}
	});
	else if (element instanceof SVGSVGElement) {
		const picture = image(drawing(element, style), changed);
		pieces.push({
			element,
			alpha,
			paint(pen, box) {
				if (picture.complete && picture.naturalWidth) pen.drawImage(picture, box.x, box.y, box.width, box.height);
			}
		});
	} else if (element instanceof HTMLCanvasElement) {
		let frame = 0;
		pieces.push({
			element,
			alpha,
			media: element,
			live: () => frame++,
			paint(pen, box) {
				if (!this.barred && element.width && element.height) place(pen, element, element.width, element.height, box, "fill", position, radius);
			}
		});
	}
}
function words(node, style, pen, origin) {
	const found = [];
	const range = document.createRange();
	const metrics = pen.measureText("x");
	const ascent = metrics.fontBoundingBoxAscent ?? metrics.actualBoundingBoxAscent;
	const descent = metrics.fontBoundingBoxDescent ?? metrics.actualBoundingBoxDescent;
	const upper = style.textTransform === "uppercase";
	const lower = style.textTransform === "lowercase";
	let word = null;
	let right = 0;
	let top = 0;
	let at = 0;
	for (const letter of node.data) {
		range.setStart(node, at);
		range.setEnd(node, at += letter.length);
		const box = range.getClientRects()[0];
		if (!box || !box.width || !letter.trim()) {
			word = null;
			continue;
		}
		if (word && (Math.abs(box.top - top) > box.height / 2 || box.left < right - 1)) word = null;
		if (!word) {
			const baseline = box.top + (box.height - ascent - descent) / 2 + ascent;
			found.push(word = {
				text: "",
				x: box.left - origin.left,
				y: baseline - origin.top
			});
			top = box.top;
		}
		word.text += upper ? letter.toUpperCase() : lower ? letter.toLowerCase() : letter;
		right = box.right;
	}
	return found;
}
function text(node, parent, style, alpha, pen, pieces) {
	if (!node.data.trim()) return;
	const box = parent.getBoundingClientRect();
	const grown = parent instanceof HTMLElement && parent.offsetHeight ? box.height / parent.offsetHeight : 1;
	const font = `${style.fontStyle} ${style.fontWeight} ${parseFloat(style.fontSize) * grown}px ${style.fontFamily}`;
	const spacing = style.letterSpacing === "normal" ? "0px" : `${parseFloat(style.letterSpacing) * grown}px`;
	const colour = style.webkitTextFillColor || style.color;
	pen.font = font;
	const found = words(node, style, pen, box);
	if (!found.length || transparent(colour)) return;
	pieces.push({
		element: parent,
		alpha,
		paint(to, box) {
			to.font = font;
			to.fillStyle = colour;
			to.textBaseline = "alphabetic";
			if ("letterSpacing" in to) to.letterSpacing = spacing;
			for (const word of found) to.fillText(word.text, box.x + word.x, box.y + word.y);
			if ("letterSpacing" in to) to.letterSpacing = "0px";
		}
	});
}
const scenes = /* @__PURE__ */ new Map();
function scene(source) {
	const found = scenes.get(source);
	if (found) return found;
	const made = {
		source,
		lenses: /* @__PURE__ */ new Set(),
		pieces: [],
		stale: true,
		version: 0,
		measured: -1,
		from: new DOMRect(),
		boxes: [],
		key: "",
		whole: null,
		stop() {}
	};
	const mark = () => {
		made.stale = true;
	};
	const observer = new MutationObserver((records) => {
		if (records.some((record) => !(record.target instanceof Element) || !record.target.closest(".lg-drawn"))) mark();
	});
	observer.observe(source, {
		subtree: true,
		childList: true,
		characterData: true,
		attributes: true
	});
	const resizes = new ResizeObserver(mark);
	resizes.observe(source);
	window.addEventListener("resize", mark);
	source.addEventListener("load", mark, true);
	document.fonts?.addEventListener?.("loadingdone", mark);
	const theme = new MutationObserver(mark);
	theme.observe(document.documentElement, { attributes: true });
	const scheme = matchMedia("(prefers-color-scheme: dark)");
	scheme.addEventListener?.("change", mark);
	made.stop = () => {
		theme.disconnect();
		scheme.removeEventListener?.("change", mark);
		observer.disconnect();
		resizes.disconnect();
		window.removeEventListener("resize", mark);
		source.removeEventListener("load", mark, true);
		document.fonts?.removeEventListener?.("loadingdone", mark);
		const { whole } = made;
		if (whole && whole.of === shared) whole.of.gl.deleteTexture(whole.texture);
		made.whole = null;
	};
	scenes.set(source, made);
	return made;
}
function survey(made, pen) {
	made.stale = false;
	made.version++;
	const pieces = made.pieces = [];
	const changed = () => {
		made.version++;
	};
	const visit = (element, alpha) => {
		const style = getComputedStyle(element);
		if (style.display === "none" || element.classList.contains("lg-drawn")) return;
		alpha *= parseFloat(style.opacity) || 0;
		if (alpha <= 0) return;
		const shown = style.visibility !== "hidden";
		if (shown) boxes$1(element, style, alpha, changed, pieces);
		if (element instanceof SVGSVGElement) return;
		for (const child of element.childNodes) if (child instanceof Element) visit(child, alpha);
		else if (shown && child instanceof Text) text(child, element, style, alpha, pen, pieces);
	};
	visit(made.source, 1);
}
function measure(made, frame, pen) {
	if (made.measured === frame) return;
	made.measured = frame;
	if (made.stale) survey(made, pen);
	const from = made.from = made.source.getBoundingClientRect();
	let key = `${made.version}`;
	made.boxes = made.pieces.map((piece) => {
		const box = piece.element.getBoundingClientRect();
		key += `|${(box.x - from.x).toFixed(2)},${(box.y - from.y).toFixed(2)},${box.width.toFixed(2)},${box.height.toFixed(2)}`;
		if (piece.live) key += `,${piece.live()}`;
		return box;
	});
	made.key = key;
}
function readable(media) {
	const probe = document.createElement("canvas");
	probe.width = probe.height = 1;
	const pen = probe.getContext("2d");
	try {
		pen.drawImage(media, 0, 0, 1, 1);
		pen.getImageData(0, 0, 1, 1);
		return true;
	} catch {
		return false;
	}
}
function paintInto(on, made, target, left, top, density, across, down, near) {
	const { gl, pen, paper } = on;
	const from = made.from;
	if (paper.width !== across || paper.height !== down) {
		paper.width = across;
		paper.height = down;
	}
	const paint = () => {
		pen.setTransform(1, 0, 0, 1, 0, 0);
		pen.clearRect(0, 0, across, down);
		pen.setTransform(density, 0, 0, density, -left * density, -top * density);
		pen.save();
		pen.beginPath();
		pen.rect(from.x, from.y, from.width, from.height);
		pen.clip();
		made.pieces.forEach((piece, i) => {
			const box = made.boxes[i];
			if (near && (box.right < near.left || box.left > near.right || box.bottom < near.top || box.top > near.bottom)) return;
			pen.globalAlpha = piece.alpha;
			piece.paint(pen, box);
		});
		pen.restore();
	};
	const upload = () => {
		gl.activeTexture(gl.TEXTURE0);
		gl.bindTexture(gl.TEXTURE_2D, target);
		gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, paper);
	};
	paint();
	try {
		upload();
		return true;
	} catch {
		for (const piece of made.pieces) if (piece.media && !piece.barred) piece.barred = !readable(piece.media);
		paper.width = across;
		paint();
		try {
			upload();
			return true;
		} catch {
			return false;
		}
	}
}
const WHOLE = 1 << 23;
function paintWhole(on, made, density) {
	const { width, height } = made.from;
	if (!width || !height || made.pieces.some((piece) => piece.live)) return null;
	const finest = Math.min(density, on.largest / Math.max(width, height), Math.sqrt(WHOLE / (width * height)));
	if (finest < Math.min(density, 2)) return null;
	const key = `${made.key}|${finest}`;
	let whole = made.whole;
	if (whole?.of === on && whole.key === key) return whole;
	if (whole?.of !== on) whole = made.whole = {
		texture: texture(on.gl),
		of: on,
		key: "",
		density: 0,
		across: 0,
		down: 0
	};
	whole.key = "";
	whole.density = finest;
	whole.across = Math.ceil(width * finest);
	whole.down = Math.ceil(height * finest);
	if (!paintInto(on, made, whole.texture, made.from.x, made.from.y, finest, whole.across, whole.down, null)) return null;
	on.paper.width = on.paper.height = 0;
	whole.key = key;
	return whole;
}
const lenses = /* @__PURE__ */ new Set();
let ticking = 0;
let frames = 0;
function tick() {
	frames++;
	for (const lens of lenses) lens.draw(frames);
	ticking = lenses.size ? requestAnimationFrame(tick) : 0;
}
const fields = /* @__PURE__ */ new Map();
function parse(pen, colour) {
	pen.fillStyle = "#0000";
	pen.fillStyle = colour;
	const value = String(pen.fillStyle);
	if (value.startsWith("#")) {
		const [r, g, b] = [
			1,
			3,
			5
		].map((at) => parseInt(value.slice(at, at + 2), 16) / 255);
		return [
			r,
			g,
			b,
			1
		];
	}
	const [r = 0, g = 0, b = 0, a = 1] = (value.match(/[\d.]+/g) ?? []).map(Number);
	return [
		r / 255,
		g / 255,
		b / 255,
		a
	];
}
/**
* Makes `glass` a lens over `content` that draws its own bent rim, in a
* canvas kept inside it, under everything else it holds. It follows the
* glass and the content by itself, each frame, so `update` does nothing.
*/
function createDrawnLens(glass, content, options) {
	const made = scene(content);
	const layer = document.createElement("i");
	layer.className = "lg-drawn";
	layer.setAttribute("aria-hidden", "true");
	const canvas = document.createElement("canvas");
	const to = canvas.getContext("2d");
	layer.append(canvas);
	let active = false;
	let shape = null;
	let reach = 0;
	let dispersion = 0;
	let blur = 0;
	let fieldKey = "";
	let field = null;
	let fieldOf = null;
	let last = "";
	let was = "";
	const read = () => {
		const style = getComputedStyle(glass);
		shape = shapeOf(glass, style);
		if (!shape) return;
		({reach, dispersion} = tuning(style, shape, options));
		const frost = parseFloat(style.getPropertyValue("--lg-blur"));
		blur = Number.isFinite(frost) ? frost : 3;
		const density = Math.min(devicePixelRatio || 1, 2);
		const key = [
			shape.width,
			shape.height,
			shape.radius,
			shape.exponent ?? 2,
			density,
			JSON.stringify(options)
		].join("|");
		if (key !== fieldKey) field = null;
		fieldKey = key;
		const now = [
			key,
			reach,
			dispersion,
			blur
		].join("|");
		if (now === was) return;
		was = now;
		last = "";
	};
	const pull = (on) => {
		if (field && fieldOf === on) return field;
		let drawn = fields.get(fieldKey);
		if (!drawn) {
			if (fields.size > 32) fields.clear();
			const density = Math.min(devicePixelRatio || 1, 2);
			fields.set(fieldKey, drawn = lensField(shape, options, density));
		}
		const { gl } = on;
		gl.activeTexture(gl.TEXTURE1);
		field = texture(gl);
		fieldOf = on;
		gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, drawn.columns, drawn.rows, 0, gl.RGBA, gl.FLOAT, drawn.data);
		return field;
	};
	const drawn = { draw(frame) {
		const on = stage();
		if (!on || !to || !shape) return;
		if (layer.parentNode !== glass) glass.prepend(layer);
		const at = glass.getBoundingClientRect();
		if (!at.width || !at.height || at.bottom < 0 || at.right < 0 || at.top > innerHeight || at.left > innerWidth) return;
		measure(made, frame, on.pen);
		const density = Math.min(devicePixelRatio || 1, 3);
		const scale = Math.min(at.width, at.height) / Math.min(shape.width, shape.height);
		const pulled = reach * scale / 2;
		const frost = blur * scale;
		const margin = Math.ceil(pulled * (1 + .2 * dispersion)) + 1;
		const finished = getComputedStyle(glass);
		const tint = finished.backgroundColor;
		const { gain, saturation } = finishOf(finished);
		const from = made.from;
		const key = [
			(at.x - from.x).toFixed(2),
			(at.y - from.y).toFixed(2),
			at.width.toFixed(2),
			at.height.toFixed(2),
			density,
			pulled,
			dispersion,
			frost,
			tint,
			gain,
			saturation,
			fieldKey,
			made.key
		].join("|");
		if (key === last) return;
		last = key;
		const { gl, pen } = on;
		let under;
		let span;
		let origin;
		let finer = 1;
		const whole = paintWhole(on, made, density);
		if (whole) {
			under = whole.texture;
			span = [whole.across, whole.down];
			origin = [(at.x - from.x) * whole.density, (at.y - from.y) * whole.density];
			finer = whole.density / density;
		} else {
			const across = Math.ceil((at.width + 2 * margin) * density);
			const down = Math.ceil((at.height + 2 * margin) * density);
			const near = new DOMRect(at.x - margin, at.y - margin, at.width + 2 * margin, at.height + 2 * margin);
			if (!paintInto(on, made, on.under, near.x, near.y, density, across, down, near)) return;
			under = on.under;
			span = [across, down];
			origin = [margin * density, margin * density];
		}
		const width = Math.round(at.width * density);
		const height = Math.round(at.height * density);
		if (on.canvas.width < width || on.canvas.height < height) {
			on.canvas.width = Math.max(on.canvas.width, width);
			on.canvas.height = Math.max(on.canvas.height, height);
		}
		const sized = `${width}|${height}`;
		let steps = on.drawn.get(sized);
		if (!steps) {
			if (on.drawn.size >= 16) {
				for (const set of on.drawn.values()) for (const each of set) gl.deleteTexture(each);
				on.drawn.clear();
			}
			steps = [
				texture(gl),
				texture(gl),
				texture(gl)
			];
			for (const each of steps) {
				gl.bindTexture(gl.TEXTURE_2D, each);
				gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, width, height, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
			}
			on.drawn.set(sized, steps);
		}
		gl.activeTexture(gl.TEXTURE1);
		gl.bindTexture(gl.TEXTURE_2D, pull(on));
		gl.activeTexture(gl.TEXTURE0);
		gl.viewport(0, 0, width, height);
		gl.scissor(0, 0, width, height);
		gl.bindFramebuffer(gl.FRAMEBUFFER, on.frame);
		let seen = under;
		const into = (step, target) => {
			gl.useProgram(step.program);
			gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, target, 0);
			gl.bindTexture(gl.TEXTURE_2D, seen);
			seen = target;
			return step.at;
		};
		const bent = into(on.bend, steps[0]);
		gl.uniform2f(bent.size, width, height);
		gl.uniform2f(bent.window, ...span);
		gl.uniform2f(bent.origin, ...origin);
		gl.uniform1f(bent.scale, finer);
		gl.uniform1f(bent.reach, pulled * density);
		gl.uniform1f(bent.split, dispersion);
		gl.drawArrays(gl.TRIANGLES, 0, 3);
		const deviation = frost * density;
		if (deviation >= .2) {
			gl.uniform2f(into(on.soften, steps[1]).stride, deviation / width, 0);
			gl.drawArrays(gl.TRIANGLES, 0, 3);
			gl.uniform2f(into(on.soften, steps[2]).stride, 0, deviation / height);
			gl.drawArrays(gl.TRIANGLES, 0, 3);
		}
		gl.bindFramebuffer(gl.FRAMEBUFFER, null);
		gl.clearColor(0, 0, 0, 0);
		gl.clear(gl.COLOR_BUFFER_BIT);
		gl.useProgram(on.finish.program);
		gl.bindTexture(gl.TEXTURE_2D, seen);
		gl.uniform1f(on.finish.at.saturation, saturation);
		gl.uniform1f(on.finish.at.gain, gain);
		gl.uniform4f(on.finish.at.tint, ...parse(pen, tint));
		gl.drawArrays(gl.TRIANGLES, 0, 3);
		if (canvas.width !== width || canvas.height !== height) {
			canvas.width = width;
			canvas.height = height;
		} else to.clearRect(0, 0, width, height);
		to.drawImage(on.canvas, 0, on.canvas.height - height, width, height, 0, 0, width, height);
	} };
	const lens = {
		setActive(next) {
			if (next === active) return;
			active = next;
			if (active) {
				read();
				glass.prepend(layer);
				glass.setAttribute("data-drawn", "");
				made.lenses.add(drawn);
				lenses.add(drawn);
				drawn.draw(frames);
				ticking ||= requestAnimationFrame(tick);
			} else {
				layer.remove();
				glass.removeAttribute("data-drawn");
				made.lenses.delete(drawn);
				lenses.delete(drawn);
			}
		},
		update() {},
		refit() {
			if (active) read();
		},
		destroy() {
			lens.setActive(false);
			if (field && fieldOf && fieldOf === shared) fieldOf.gl.deleteTexture(field);
			field = null;
			if (made.lenses.size) return;
			made.stop();
			scenes.delete(content);
		}
	};
	return lens;
}
// src/internal/refraction.ts
const GLASS = {
	strength: 2,
	strengthProperty: "--lg-glass-bend",
	dispersion: .6,
	dispersionProperty: "--lg-glass-dispersion",
	depth: .3,
	maxDepth: 36,
	dome: 0,
	splay: 1,
	relative: true,
	bezel: true,
	paintsLight: true
};
const clamp$4 = (value, min, max) => Math.min(max, Math.max(min, value));
const RIM_WIDTH = 1.22;
const EDGE_WIDTH = .5;
/** The rim's light, white, over its edge line, at `density` pixels to the px. */
function rimMap({ width, height, radius, exponent = 2 }, shine, density, edge = [
	0,
	0,
	0,
	0
]) {
	const columns = Math.max(1, Math.round(width * density));
	const rows = Math.max(1, Math.round(height * density));
	const data = new Uint8ClampedArray(columns * rows * 4);
	const halfWidth = width / 2;
	const halfHeight = height / 2;
	const corner = clamp$4(radius, 0, Math.min(halfWidth, halfHeight));
	const half = .5 / density;
	const at = {
		distance: 0,
		x: 0,
		y: 0
	};
	const band = 2 * RIM_WIDTH + 2 / density;
	for (let row = 0; row < rows; row++) {
		const y = (row + .5) / rows * height - halfHeight;
		const down = halfHeight - Math.abs(y);
		const inner = down > band ? halfWidth - Math.max(band, down < corner ? corner : 0) : 0;
		const from = inner > 0 ? Math.ceil((halfWidth - inner) / width * columns) : columns;
		const to = columns - from;
		for (let column = 0; column < columns; column++) {
			if (column === from && to > from) column = to;
			const x = (column + .5) / columns * width - halfWidth;
			edgeOf(x, y, halfWidth, halfHeight, corner, exponent, at);
			const depth = -at.distance;
			if (depth < -half || depth > 2 * RIM_WIDTH) continue;
			const nx = Math.sign(x) * at.x;
			const ny = Math.sign(y) * at.y;
			const facing = Math.abs(nx + ny);
			const along = Math.max(0, depth) / (RIM_WIDTH * Math.sqrt(Math.max(1, facing)));
			const cover = clamp$4((depth + half) * density, 0, 1);
			const lined = clamp$4((Math.min(EDGE_WIDTH, depth + half) - Math.max(0, depth - half)) * density, 0, 1);
			const light = along < 1 ? shine * Math.min(1, facing) ** 1.5 * (1 - along ** 1.5) * cover : 0;
			const line = edge[3] * lined * (1 - light);
			const alpha = light + line;
			if (alpha <= 0) continue;
			const i = (row * columns + column) * 4;
			for (let channel = 0; channel < 3; channel++) data[i + channel] = Math.round((255 * light + edge[channel] * line) / alpha);
			data[i + 3] = Math.round(255 * alpha);
		}
	}
	return {
		columns,
		rows,
		data
	};
}
function parseColour(context, colour) {
	context.fillStyle = "#0000";
	context.fillStyle = colour;
	const value = String(context.fillStyle);
	if (value.startsWith("#")) {
		const [r, g, b] = [
			1,
			3,
			5
		].map((at) => parseInt(value.slice(at, at + 2), 16));
		return [
			r,
			g,
			b,
			1
		];
	}
	const [r = 0, g = 0, b = 0, a = 1] = (value.match(/[\d.]+/g) ?? []).map(Number);
	return [
		r,
		g,
		b,
		a
	];
}
const GLOW = .31;
const GLOW_FALL = 2.1;
const GLOW_REACH = 7;
/** The light of a rim lit along its top and bottom, white, at `density` pixels to the px. */
function alongRimMap({ width, height, radius, exponent = 2 }, shine, density) {
	const columns = Math.max(1, Math.round(width * density));
	const rows = Math.max(1, Math.round(height * density));
	const data = new Uint8ClampedArray(columns * rows * 4);
	const halfWidth = width / 2;
	const halfHeight = height / 2;
	const corner = clamp$4(radius, 0, Math.min(halfWidth, halfHeight));
	const half = .5 / density;
	const at = {
		distance: 0,
		x: 0,
		y: 0
	};
	const band = GLOW_REACH + 2 / density;
	for (let row = 0; row < rows; row++) {
		const y = (row + .5) / rows * height - halfHeight;
		if (halfHeight - Math.abs(y) > band) continue;
		for (let column = 0; column < columns; column++) {
			edgeOf((column + .5) / columns * width - halfWidth, y, halfWidth, halfHeight, corner, exponent, at);
			const depth = -at.distance;
			if (depth < -half || depth > GLOW_REACH) continue;
			const facing = at.y;
			if (facing <= 0) continue;
			const inside = Math.max(0, depth);
			const along = inside / RIM_WIDTH;
			const line = along < 1 ? 1 - along ** 1.5 : 0;
			const glow = GLOW * Math.exp(-inside / GLOW_FALL) * (1 - inside / GLOW_REACH);
			const alpha = shine * facing ** 3 * Math.max(line, glow) * clamp$4((depth + half) * density, 0, 1);
			if (alpha <= 0) continue;
			const i = (row * columns + column) * 4;
			data[i] = data[i + 1] = data[i + 2] = 255;
			data[i + 3] = Math.round(255 * alpha);
		}
	}
	return {
		columns,
		rows,
		data
	};
}
const rims = /* @__PURE__ */ new Map();
let palette;
function rimPicture(shape, shine, edge, density) {
	const key = [
		shape.width,
		shape.height,
		shape.radius,
		shape.exponent ?? 2,
		shine,
		edge ?? "along",
		density
	].join("|");
	let url = rims.get(key);
	if (!url) {
		const { columns, rows, data } = edge ? rimMap(shape, shine, density, edge) : alongRimMap(shape, shine, density);
		const canvas = document.createElement("canvas");
		canvas.width = columns;
		canvas.height = rows;
		const context = canvas.getContext("2d", { willReadFrequently: true });
		if (!context) return;
		const image = context.createImageData(columns, rows);
		image.data.set(data);
		context.putImageData(image, 0, 0);
		url = canvas.toDataURL();
		rims.set(key, url);
	}
	return url;
}
const PAST = 3;
const BETWEEN = 2;
function slicedRim(shape, shine, edge, density) {
	const corner = clamp$4(shape.radius, 0, Math.min(shape.width, shape.height) / 2);
	const most = 2 * (corner + (edge ? PAST : GLOW_REACH)) + BETWEEN;
	const wide = shape.width > most;
	const tall = shape.height > most;
	if (!wide && !tall) return rimPicture(shape, shine, edge, density);
	const tile = {
		...shape,
		width: wide ? Math.ceil(most) : shape.width,
		height: tall ? Math.ceil(most) : shape.height,
		radius: corner
	};
	const picture = rimPicture(tile, shine, edge, density);
	if (!picture) return;
	const along = (size, tiled, stretched) => {
		const end = stretched ? (tiled - BETWEEN) / 2 : size / 2;
		const pieces = [[
			0,
			end,
			0,
			end
		], [
			size - end,
			end,
			tiled - end,
			end
		]];
		if (stretched) pieces.push([
			end,
			size - 2 * end,
			end,
			BETWEEN
		]);
		return pieces;
	};
	let pieces = "";
	for (const [x, width, fromX, ofX] of along(shape.width, tile.width, wide)) for (const [y, height, fromY, ofY] of along(shape.height, tile.height, tall)) pieces += `<svg x='${x}' y='${y}' width='${width}' height='${height}' viewBox='${fromX} ${fromY} ${ofX} ${ofY}' preserveAspectRatio='none'><use href='#tile'/></svg>`;
	return "data:image/svg+xml," + encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='${shape.width}' height='${shape.height}'><defs><image id='tile' width='${tile.width}' height='${tile.height}' preserveAspectRatio='none' href='${picture}'/></defs>${pieces}</svg>`);
}
const loaded = /* @__PURE__ */ new Map();
const awaited = /* @__PURE__ */ new WeakMap();
const KEPT = 96;
function swapRim(element, url) {
	const swap = () => {
		if (awaited.get(element) !== url) return;
		awaited.delete(element);
		if (element.hasAttribute("data-rim")) element.style.setProperty("--lg-rim", `url("${url}")`);
	};
	awaited.set(element, url);
	if (element.style.getPropertyValue("--lg-rim") === `url("${url}")`) return swap();
	let picture = loaded.get(url);
	loaded.delete(url);
	loaded.set(url, picture ??= Object.assign(new Image(), { src: url }));
	if (loaded.size > KEPT) loaded.delete(loaded.keys().next().value);
	if (picture.complete) return swap();
	(picture.decode?.() ?? Promise.reject()).then(swap, swap);
}
function paintRim(element, moving = false, kept = false) {
	const style = getComputedStyle(element);
	const shape = shapeOf(element, style);
	palette ??= document.createElement("canvas").getContext("2d");
	if (!shape || !palette) return;
	const tuned = parseFloat(style.getPropertyValue("--lg-rim-shine"));
	const shine = Number.isFinite(tuned) ? clamp$4(tuned, 0, 1) : .13;
	const edge = style.getPropertyValue("--lg-rim-lit").trim() === "along" ? null : parseColour(palette, style.getPropertyValue("--lg-edge").trim() || "transparent");
	const url = (moving ? slicedRim : rimPicture)(shape, shine, edge, Math.min(devicePixelRatio || 1, 3));
	if (!url) return;
	if (kept && element.hasAttribute("data-rim") && !refractsBackdrop()) return swapRim(element, url);
	awaited.delete(element);
	element.style.setProperty("--lg-rim", `url("${url}")`);
	element.setAttribute("data-rim", "");
}
function rimless(element) {
	if (!element.hasAttribute("data-rim")) paintRim(element);
}
const PAINTED = /color$|^fill$|^stroke$|shadow$/;
const OURS = "[class^=\"lg-\"], [class*=\" lg-\"]";
function together() {
	for (const animation of document.getAnimations?.() ?? []) {
		const property = animation.transitionProperty;
		if (!property || !PAINTED.test(property)) continue;
		if ((animation.effect?.target)?.closest(OURS)) animation.finish();
	}
}
const repaints = /* @__PURE__ */ new Set();
let unwatch;
function onThemeChange(repaint) {
	repaints.add(repaint);
	if (!unwatch) {
		const run = () => {
			together();
			repaints.forEach((each) => each());
		};
		const observer = new MutationObserver(run);
		observer.observe(document.documentElement, {
			attributes: true,
			attributeFilter: ["data-theme"],
			subtree: true
		});
		const scheme = matchMedia("(prefers-color-scheme: dark)");
		scheme.addEventListener?.("change", run);
		unwatch = () => {
			observer.disconnect();
			scheme.removeEventListener?.("change", run);
		};
	}
	return () => {
		repaints.delete(repaint);
		if (repaints.size) return;
		unwatch?.();
		unwatch = void 0;
	};
}
const SPARE = 100;
const BURST = 1e3;
const STILL = 120;
let burst = -Infinity;
let spent = 0;
const arriving = (element) => !!element.closest("dialog, [popover], .lg-menu-card, .lg-combobox-card");
function onScreen(element) {
	const box = element.getBoundingClientRect();
	return !(!box.width || !box.height || box.bottom <= 0 || box.right <= 0 || box.top >= innerHeight || box.left >= innerWidth);
}
function refitting(element, fit, properties, sized, resized, patient = false, early = false) {
	let cancel;
	let fitted = false;
	let seen = false;
	const first = () => {
		fitted = true;
		fit();
	};
	const onceStill = (then) => {
		const still = setTimeout(() => {
			cancel = whenIdle(then);
		}, STILL);
		cancel = () => clearTimeout(still);
	};
	const observer = new ResizeObserver(() => {
		sized?.();
		if (!fitted && seen && !patient) return;
		cancel?.();
		if (fitted && resized) {
			resized();
			return onceStill(fit);
		}
		const now = performance.now();
		if (now - burst > BURST) {
			burst = now;
			spent = 0;
		}
		const opening = !fitted && arriving(element);
		if (!fitted && (early || !opening && spent < SPARE) && onScreen(element)) {
			cancel = void 0;
			fitted = true;
			fit();
			spent += performance.now() - now;
			return;
		}
		if (!fitted && patient && (seen || opening)) return onceStill(first);
		seen = true;
		cancel = whenIdle(first);
	});
	observer.observe(element);
	return {
		refit: () => {
			if (fitted) fit();
		},
		stop: () => {
			cancel?.();
			observer.disconnect();
			for (const name of properties) element.style.removeProperty(name);
		}
	};
}
const NONE = {
	refit() {},
	stop() {}
};
/** Only Chromium applies SVG filters to the live backdrop. */
const refractsBackdrop = () => /Chrom(?:e|ium)\//.test(navigator.userAgent);
const MARK = "data-glisse-backdrop";
let boxes = null;
function parts(text, at) {
	const found = [];
	let depth = 0;
	let from = 0;
	for (let to = 0; to <= text.length; to++) {
		const next = text[to] ?? "";
		if (next === "(") depth++;
		else if (next === ")") depth--;
		else if (to < text.length && (depth || !at.test(next))) continue;
		else {
			if (to > from) found.push(text.slice(from, to));
			from = to + 1;
		}
	}
	return found;
}
function measured(length = "", whole) {
	const terms = parts(length, /\s/);
	if (terms.length > 1) {
		let sum = 0;
		let sign = 1;
		for (const term of terms) if (term === "+" || term === "-") sign = term === "-" ? -1 : 1;
		else sum += sign * measured(term, whole);
		return sum;
	}
	const [, pick, among] = /^(calc|min|max|clamp|)\((.*)\)$/.exec(length) ?? [];
	if (among === void 0) {
		const [, value, unit] = /^(-?[\d.]+(?:e[+-]?\d+)?)(px|%)$/.exec(length) ?? [];
		return unit ? +value * (unit === "%" ? whole / 100 : 1) : NaN;
	}
	if (!pick || pick === "calc") return measured(among, whole);
	const [first = NaN, ...rest] = parts(among, /,/).map((each) => measured(each.trim(), whole));
	return pick === "clamp" ? Math.max(first, Math.min(rest[0] ?? NaN, rest[1] ?? NaN)) : Math[pick](first, ...rest);
}
const lengths = (shape) => parts(shape, /[\s,]/);
function insets(path, wide, tall) {
	const [, shape, within = ""] = /^(inset|circle|ellipse|polygon)\((.*)\)/.exec(path) ?? [];
	let cut = [];
	if (shape === "inset") {
		const [top = "0px", right = top, bottom = top, left = right] = lengths(within.split(/\s+round\s/)[0]);
		cut = [
			measured(top, tall),
			measured(right, wide),
			measured(bottom, tall),
			measured(left, wide)
		];
	} else if (shape === "polygon") {
		const points = lengths(within.replace(/^(?:nonzero|evenodd),/, ""));
		const xs = points.filter((_, index) => index % 2 === 0).map((x) => measured(x, wide));
		const ys = points.filter((_, index) => index % 2).map((y) => measured(y, tall));
		cut = [
			Math.min(...ys),
			wide - Math.max(...xs),
			tall - Math.max(...ys),
			Math.min(...xs)
		];
	} else if (shape) {
		const [radii = "", at = "50% 50%"] = within.split(/\s*\bat\s+/);
		const [x = NaN, y = NaN] = lengths(at).map((length, index) => measured(length, index ? tall : wide));
		const [rx = NaN, ry = rx] = shape === "circle" ? [measured(lengths(radii)[0], Math.hypot(wide, tall) / Math.SQRT2)] : lengths(radii).map((length, index) => measured(length, index ? tall : wide));
		cut = [
			y - ry,
			wide - x - rx,
			tall - y - ry,
			x - rx
		];
	}
	return [
		0,
		1,
		2,
		3
	].map((side) => Math.max(0, cut[side]) || 0);
}
function upright(node) {
	let [a, b, c, d] = [
		1,
		0,
		0,
		1
	];
	for (; node; node = node.parentElement) {
		const { transform = "", rotate = "", scale = "" } = getComputedStyle(node);
		const matrix = transform.slice(transform.indexOf("(") + 1).split(",").map(parseFloat);
		let [p = 1, q = 0, r = 0, s = 1] = transform.startsWith("matrix3d") ? [
			matrix[0],
			matrix[1],
			matrix[4],
			matrix[5]
		] : transform.startsWith("matrix") ? matrix : [];
		const [wide = 1, tall = wide] = scale.split(" ").map(parseFloat).filter(isFinite);
		[p, q, r, s] = [
			p * wide,
			q * tall,
			r * wide,
			s * tall
		];
		const [, by, unit] = /^(?:z |0 0 1 )?(-?[\d.]+(?:e[+-]?\d+)?)(deg|grad|rad|turn)$/.exec(rotate) ?? [];
		if (!unit && /\d*[1-9]/.test(rotate)) return false;
		const angle = +(by ?? 0) * Math.PI / {
			deg: 180,
			grad: 200,
			rad: Math.PI,
			turn: .5
		}[unit ?? "deg"];
		const [cos, sin] = [Math.cos(angle), Math.sin(angle)];
		[p, q, r, s] = [
			cos * p - sin * q,
			sin * p + cos * q,
			cos * r - sin * s,
			sin * r + cos * s
		];
		[a, b, c, d] = [
			p * a + r * b,
			q * a + s * b,
			p * c + r * d,
			q * c + s * d
		];
	}
	return a > Math.abs(b) && d > Math.abs(c);
}
const REPLACED = /^(img|video|canvas|svg)$/i;
function visibleBox(element) {
	const kept = boxes?.get(element);
	if (kept) return kept;
	let { left, top, right, bottom } = element.getBoundingClientRect();
	for (let node = element; node && node !== document.documentElement; node = node.parentElement) {
		const style = getComputedStyle(node);
		const cut = style.clipPath && style.clipPath !== "none" ? style.clipPath : "";
		const kept = node === element ? "" : `${style.overflow} ${style.overflowX} ${style.overflowY} ${style.contain} ${style.contentVisibility}`;
		const undrawn = style.contentVisibility === "hidden" && (node !== element || REPLACED.test(node.tagName));
		if (!cut && !undrawn && !/hidden|clip|auto|scroll|paint|strict|content/.test(kept)) continue;
		if (undrawn) right = left;
		const clip = node.getBoundingClientRect();
		const wide = node.offsetWidth || clip.width;
		const tall = node.offsetHeight || clip.height;
		let sides = insets(cut, wide, tall);
		if (sides.some(Boolean) && !upright(node)) sides = [
			0,
			0,
			0,
			0
		];
		const [above, after, below, before] = sides.map((side, index) => side * ((index % 2 ? clip.width / wide : clip.height / tall) || 1));
		left = Math.max(left, clip.left + before);
		top = Math.max(top, clip.top + above);
		right = Math.min(right, clip.right - after);
		bottom = Math.min(bottom, clip.bottom - below);
	}
	const box = new DOMRect(left, top, Math.max(0, right - left), Math.max(0, bottom - top));
	boxes?.set(element, box);
	return box;
}
function standsWithin(box, candidate) {
	const other = visibleBox(candidate);
	return other.left < box.right && other.right > box.left && other.top < box.bottom && other.bottom > box.top && other.left <= box.left + 1 && other.right >= box.right - 1 && other.top <= box.top + 1 && other.bottom >= box.bottom - 1;
}
const extent = (element) => {
	const held = element.parentElement;
	return held?.hasAttribute("data-lg-extent") ? held : null;
};
function reach(element, box = element.getBoundingClientRect()) {
	const held = extent(element);
	if (!held) return box;
	const to = held.getBoundingClientRect();
	const left = Math.min(box.left, to.left);
	const top = Math.min(box.top, to.top);
	return new DOMRect(left, top, Math.max(box.right, to.right) - left, Math.max(box.bottom, to.bottom) - top);
}
/** The marked content behind the glass: the closest one whose visible part the glass stands within. */
function findBackdrop(element) {
	const box = reach(element);
	const behind = (candidate) => !candidate.contains(element) && !element.contains(candidate) && !(candidate instanceof SVGElement && candidate.ownerSVGElement) && standsWithin(box, candidate);
	for (let node = element.parentElement; node && node !== document.documentElement; node = node.parentElement) {
		const found = [...node.querySelectorAll(`[${MARK}]`)].find(behind);
		if (found) return found;
	}
	return null;
}
const standing = /* @__PURE__ */ new Set();
let asking = 0;
function ask() {
	boxes = /* @__PURE__ */ new Map();
	for (const still of [...standing]) still();
	boxes = null;
	cancelAnimationFrame(asking);
	asking = standing.size ? requestAnimationFrame(ask) : 0;
}
function onMoved(still) {
	standing.add(still);
	asking ||= requestAnimationFrame(ask);
	return () => {
		standing.delete(still);
		if (standing.size) return;
		cancelAnimationFrame(asking);
		asking = 0;
	};
}
const finders = /* @__PURE__ */ new Set();
let watcher;
let sizes;
const sized = /* @__PURE__ */ new Map();
let finding = 0;
let settling;
const marked = (nodes) => [...nodes].some((node) => node instanceof Element && (node.hasAttribute(MARK) || !!node.querySelector(`[${MARK}]`)));
const sizeOf = (content) => {
	if (content.offsetWidth !== void 0) return `${content.offsetWidth} ${content.offsetHeight}`;
	const { width, height } = content.getBoundingClientRect();
	return `${width} ${height}`;
};
const tell = () => {
	for (const find of [...finders]) find();
};
function watchSizes() {
	for (const content of [...sized.keys()]) {
		if (content.isConnected && content.hasAttribute(MARK)) continue;
		sizes.unobserve(content);
		sized.delete(content);
	}
	for (const content of document.querySelectorAll(`[${MARK}]`)) {
		if (sized.has(content) || content instanceof SVGElement && content.ownerSVGElement) continue;
		sized.set(content, sizeOf(content));
		sizes.observe(content);
	}
}
function onBackdropChange(found) {
	if (!watcher) {
		watcher = new MutationObserver((records) => {
			if (finding || !records.some((record) => record.type === "attributes" || marked(record.addedNodes) || marked(record.removedNodes))) return;
			finding = requestAnimationFrame(() => {
				finding = 0;
				watchSizes();
				tell();
			});
		});
		watcher.observe(document.documentElement, {
			childList: true,
			subtree: true,
			attributes: true,
			attributeFilter: [MARK, REFRACTION]
		});
		sizes = new ResizeObserver(() => {
			let changed = false;
			for (const [content, was] of sized) {
				const now = sizeOf(content);
				if (now === was) continue;
				sized.set(content, now);
				changed = true;
			}
			if (!changed) return;
			clearTimeout(settling);
			settling = setTimeout(tell, STILL);
		});
		watchSizes();
	}
	finders.add(found);
	return () => {
		finders.delete(found);
		if (finders.size) return;
		watcher?.disconnect();
		watcher = void 0;
		sizes?.disconnect();
		sizes = void 0;
		sized.clear();
		cancelAnimationFrame(finding);
		clearTimeout(settling);
		finding = 0;
	};
}
const followed = /* @__PURE__ */ new Map();
let following = 0;
function follow() {
	for (const lenses of followed.values()) lenses.values().next().value?.update();
	following = followed.size ? requestAnimationFrame(follow) : 0;
}
function bend(element, source) {
	const whole = drawsWhole(source);
	whole || drawsLens();
	const filter = () => {
		const made = createLens(element, source, GLASS);
		let lenses = followed.get(source);
		if (!lenses) followed.set(source, lenses = /* @__PURE__ */ new Set());
		lenses.add(made);
		following ||= requestAnimationFrame(follow);
		return {
			setActive: made.setActive,
			update: made.update,
			refit: made.refit,
			destroy() {
				const lenses = followed.get(source);
				lenses?.delete(made);
				if (lenses && !lenses.size) followed.delete(source);
				made.destroy();
			}
		};
	};
	const plain = () => drawsLens() ? createDrawnLens(element, source, GLASS) : filter();
	const lens = whole ? createOpticLens(element, source, GLASS, { instead: plain }) : plain();
	let started = false;
	if (whole && element.offsetWidth) {
		started = true;
		lens.setActive(true);
	}
	const fitting = refitting(element, () => {
		paintRim(element);
		if (started) return lens.refit();
		started = true;
		lens.setActive(true);
	}, ["--lg-rim"], () => rimless(element), () => paintRim(element, true));
	return {
		refit: fitting.refit,
		stop: () => {
			fitting.stop();
			lens.destroy();
		}
	};
}
const VAST = 8e4;
/**
* Bends what's behind the element. Content marked `data-glisse-backdrop`
* behind it is bent in every browser: filtered with the glass's lens placed
* where the glass stands, or in WebKit drawn bent by the glass. Over anything else, Chromium filters the live
* backdrop with the same lens, and other browsers keep the frost and the lit
* rim. `selection` is the tab bar's lifted lens, whose own bend is below;
* with `bendsBackdrop` false it only takes its rims, and bends its backdrop
* itself.
*
* The glass reads its settings (--lg-glass-bend, --lg-glass-dispersion,
* --lg-rim-shine) when it fits, and again each time it renders, so settings
* set from React, on it or above it, take effect at once.
*
* Plain glass with `bendsBackdrop` false only frosts what's behind it, as
* glass too large to bend does (see VAST), and as any glass does under
* `data-glisse-refraction="off"` (see flat, in lens.ts).
*/
/**
* The glass this stands on, if it's inside one. Glass on glass has the glass under it behind it, not the page: it's
* a faint layer on that (see styles.css), as a control in a panel is on a Mac. What opens over the page from inside
* glass, as a menu's card, isn't on it.
*/
function glassUnder(element) {
	for (let at = element.parentElement; at; at = at.parentElement) {
		if (at.classList.contains("lg-glass")) return at;
		if (at.hasAttribute("popover") || at.matches("dialog, .lg-menu-card, .lg-combobox-card, .lg-context-menu-card")) return null;
	}
	return null;
}
function useRefraction(ref, selection = false, bendsBackdrop = true) {
	const refit = useRef(null);
	useLayout(() => {
		const element = ref.current;
		if (!element) return;
		if (selection) fitSelection(element, bendsBackdrop && refractsBackdrop());
		else {
			element.toggleAttribute("data-within", !!glassUnder(element));
			paintRim(element);
		}
	}, [
		ref,
		selection,
		bendsBackdrop
	]);
	useLayout(() => {
		const element = ref.current;
		if (!element) return;
		if (selection) {
			const stop = refractSelection(element, bendsBackdrop);
			refit.current = () => fitSelection(element, bendsBackdrop && refractsBackdrop());
			return () => {
				refit.current = null;
				stop();
			};
		}
		let across = 0;
		let down = 0;
		const whole = extent(element) ?? element;
		const over = (source) => source ? bend(element, source) : refitting(element, () => {
			paintRim(element);
			if (bendsBackdrop && !flat(element) && refractsBackdrop() && whole.offsetWidth * whole.offsetHeight <= VAST) {
				fitBackdropLens(element, GLASS, whole);
				across = whole.offsetWidth;
				down = whole.offsetHeight;
			} else {
				element.style.removeProperty("--lg-filter");
				across = down = 0;
			}
		}, ["--lg-filter", "--lg-rim"], () => rimless(element), () => {
			paintRim(element, true);
			if (across && (element.offsetWidth > across + 1 || element.offsetHeight > down + 1)) {
				element.style.removeProperty("--lg-filter");
				across = down = 0;
			}
		}, true, whole !== element);
		const behind = () => bendsBackdrop && !flat(element) && !element.hasAttribute("data-within") && !element.closest("dialog[data-over]") ? findBackdrop(element) : null;
		let source = null;
		let left = null;
		let fitting = NONE;
		let bare = false;
		let stopStanding;
		let stood = [];
		const still = () => {
			const content = source ?? left;
			const box = reach(element);
			const from = visibleBox(content);
			const now = [
				box.x,
				box.y,
				box.width,
				box.height,
				from.x,
				from.y,
				from.width,
				from.height
			];
			if (now.every((value, index) => value === stood[index])) return;
			stood = now;
			if (!source && !content.getClientRects().length) return void (left = null, hold(null));
			if (standsWithin(box, content) !== !!source) find();
		};
		const hold = (next) => {
			if (source) grown.unobserve(source);
			left = next ? null : source ?? left;
			if (!left?.isConnected || flat(element)) left = null;
			source = next;
			if (source) grown.observe(source);
			stood = [];
			if (!(source ?? left)) stopStanding = void stopStanding?.();
			else stopStanding ??= onMoved(still);
		};
		const find = () => {
			const found = behind();
			if (found === source && !bare) return void (left && !left.isConnected && hold(source));
			bare = false;
			fitting.stop();
			hold(found);
			fitting = over(found);
			paintRim(element);
		};
		const laid = element.getBoundingClientRect();
		let placed = false;
		let looking = 0;
		const grown = new ResizeObserver(() => {
			const box = element.getBoundingClientRect();
			const moved = !placed && !source && (box.left !== laid.left || box.top !== laid.top || box.width !== laid.width || box.height !== laid.height);
			if (moved) placed = true;
			if (source && !standsWithin(reach(element, box), source)) {
				fitting.stop();
				fitting = NONE;
				hold(null);
				bare = true;
				paintRim(element);
			}
			if (moved || bare) {
				cancelAnimationFrame(looking);
				looking = requestAnimationFrame(find);
			}
		});
		hold(behind());
		fitting = over(source);
		refit.current = () => fitting.refit();
		grown.observe(element);
		const stopWatching = onThemeChange(() => paintRim(element, false, true));
		let level = flat(element);
		const stopFinding = onBackdropChange(() => {
			find();
			if (level === flat(element)) return;
			level = !level;
			fitting.refit();
		});
		return () => {
			refit.current = null;
			grown.disconnect();
			cancelAnimationFrame(looking);
			stopWatching();
			stopFinding();
			stopStanding?.();
			fitting.stop();
			element.removeAttribute("data-rim");
		};
	}, [
		ref,
		selection,
		bendsBackdrop
	]);
	useEffect(() => refit.current?.());
}
const SELECTION_PROPERTIES = [
	"--lg-filter",
	"--lg-rim",
	"--lg-rim-bright"
];
/**
* Keeps a lifted selection's rims, and with `bendsBackdrop` its bend of what's
* behind it, fitted to it as it grows. Returns a function that stops.
*/
function refractSelection(element, bendsBackdrop) {
	const properties = bendsBackdrop ? SELECTION_PROPERTIES : SELECTION_PROPERTIES.filter((name) => name !== "--lg-filter");
	const fit = () => fitSelection(element, bendsBackdrop && refractsBackdrop());
	const fitting = refitting(element, fit, properties, () => element.style.getPropertyValue("--lg-rim") || fit());
	if (!bendsBackdrop) return fitting.stop;
	let level = flat(element);
	const stopWatching = onBackdropChange(() => {
		if (level === flat(element)) return;
		level = !level;
		fitting.refit();
	});
	return () => {
		stopWatching();
		fitting.stop();
	};
}
const selections = /* @__PURE__ */ new Map();
function profile(bezel, thickness) {
	const samples = /* @__PURE__ */ new Float32Array(128);
	let maximum = 0;
	for (let i = 0; i < samples.length; i++) {
		const t = Math.max(.001, i / (samples.length - 1));
		const surface = (1 - (1 - t) ** 4) ** .25;
		const incident = Math.atan((1 - t) ** 3 / surface ** 3);
		const refracted = Math.asin(Math.sin(incident) / 1.5);
		samples[i] = Math.tan(incident - refracted) * (thickness + surface * bezel);
		maximum = Math.max(maximum, samples[i]);
	}
	return {
		samples,
		maximum
	};
}
function selectionMaps({ width, height, radius, exponent = 2 }) {
	const density = Math.min(devicePixelRatio || 1, 2);
	const bezel = clamp$4(Math.min(width, height) * .12, 4, 10);
	const { samples, maximum } = profile(bezel, clamp$4(Math.min(width, height) * .2, 8, 24));
	const canvas = document.createElement("canvas");
	canvas.width = Math.ceil(width * density);
	canvas.height = Math.ceil(height * density);
	const context = canvas.getContext("2d", { willReadFrequently: true });
	const field = context.createImageData(canvas.width, canvas.height);
	const shine = context.createImageData(canvas.width, canvas.height);
	const bright = context.createImageData(canvas.width, canvas.height);
	const at = {
		distance: 0,
		x: 0,
		y: 0
	};
	for (let y = 0; y < canvas.height; y++) for (let x = 0; x < canvas.width; x++) {
		const px = (x + .5) * width / canvas.width - width / 2;
		const py = (y + .5) * height / canvas.height - height / 2;
		edgeOf(px, py, width / 2, height / 2, radius, exponent, at);
		const distance = -at.distance;
		const nx = at.x * Math.sign(px);
		const ny = at.y * Math.sign(py);
		let shift = 0;
		if (distance >= 0 && distance < bezel) {
			const sample = distance / bezel * (samples.length - 1);
			const lower = Math.floor(sample);
			const a = samples[lower];
			shift = a + (samples[Math.min(lower + 1, samples.length - 1)] - a) * (sample - lower);
		}
		const i = (y * canvas.width + x) * 4;
		field.data[i] = Math.round(127.5 + nx * shift / maximum * 127.5);
		field.data[i + 1] = Math.round(127.5 + ny * shift / maximum * 127.5);
		field.data[i + 2] = 128;
		field.data[i + 3] = 255;
		const light = -(nx + ny) * Math.SQRT1_2;
		const glint = Math.max(light, 0) ** 3;
		const reflected = Math.max(-light, 0) ** 3;
		shine.data[i] = shine.data[i + 1] = shine.data[i + 2] = 255;
		let alpha = 0;
		if (distance >= 0) {
			const bands = [
				.18,
				.42,
				.66
			].map((centre) => Math.exp(-(((distance - centre) / .22) ** 2)));
			const peak = Math.max(...bands);
			alpha = peak * (.06 + .8 * glint + .35 * reflected) * .85;
			for (let channel = 0; channel < 3; channel++) shine.data[i + channel] = Math.round(255 * (.65 + .35 * (peak ? bands[channel] / peak : 0)));
			const wide = [
				.4,
				.5,
				.6
			].map((centre) => Math.exp(-(((distance - centre) / .4) ** 2)));
			const top = Math.max(...wide);
			for (let channel = 0; channel < 3; channel++) bright.data[i + channel] = Math.round(255 * (.85 + .15 * (top ? wide[channel] / top : 0)));
			bright.data[i + 3] = Math.round(clamp$4(top * (.55 + .3 * glint + .15 * reflected), 0, 1) * 255);
		}
		shine.data[i + 3] = Math.round(clamp$4(alpha, 0, 1) * 255);
	}
	context.putImageData(field, 0, 0);
	const displacement = canvas.toDataURL();
	context.putImageData(shine, 0, 0);
	const highlight = canvas.toDataURL();
	context.putImageData(bright, 0, 0);
	return {
		displacement,
		highlight,
		brightHighlight: canvas.toDataURL(),
		scale: maximum * 2
	};
}
function selectionLens(shape) {
	const { width, height } = shape;
	const key = [
		width,
		height,
		shape.radius,
		shape.exponent ?? 2
	].join("-");
	const cached = selections.get(key);
	if (cached) return cached;
	const { displacement, highlight, brightHighlight, scale } = selectionMaps(shape);
	const id = `glisse-selection-${selections.size}`;
	const box = {
		x: 0,
		y: 0,
		width,
		height
	};
	const filter = svg("filter", {
		id,
		...box,
		filterUnits: "userSpaceOnUse",
		primitiveUnits: "userSpaceOnUse",
		"color-interpolation-filters": "sRGB"
	});
	filter.append(svg("feImage", {
		href: displacement,
		...box,
		preserveAspectRatio: "none",
		result: "field"
	}));
	for (const [name, factor, values] of [
		[
			"r",
			1.035,
			"1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0"
		],
		[
			"g",
			1,
			"0 0 0 0 0 0 1 0 0 0 0 0 0 0 0 0 0 0 1 0"
		],
		[
			"b",
			.965,
			"0 0 0 0 0 0 0 0 0 0 0 0 1 0 0 0 0 0 1 0"
		]
	]) filter.append(svg("feDisplacementMap", {
		in: "SourceGraphic",
		in2: "field",
		scale: scale * factor,
		xChannelSelector: "R",
		yChannelSelector: "G",
		result: `${name}-ray`
	}), svg("feColorMatrix", {
		in: `${name}-ray`,
		type: "matrix",
		values,
		result: name
	}));
	filter.append(svg("feComposite", {
		in: "r",
		in2: "g",
		operator: "arithmetic",
		k2: 1,
		k3: 1,
		result: "rg"
	}), svg("feComposite", {
		in: "rg",
		in2: "b",
		operator: "arithmetic",
		k2: 1,
		k3: 1
	}));
	container().append(filter);
	const result = {
		filter: `url("#${id}")`,
		rim: `url("${highlight}")`,
		brightRim: `url("${brightHighlight}")`
	};
	selections.set(key, result);
	return result;
}
function fitSelection(element, filtered) {
	const shape = shapeOf(element);
	if (!shape) return;
	const { filter, rim, brightRim } = selectionLens(shape);
	if (filtered && flat(element)) element.style.removeProperty("--lg-filter");
	else if (filtered) element.style.setProperty("--lg-filter", filter);
	element.style.setProperty("--lg-rim", rim);
	element.style.setProperty("--lg-rim-bright", brightRim);
}
const line = [];
let turn = null;
const pass = (from) => {
	if (turn !== from) return;
	turn = null;
	line.shift()?.();
};
const SETTLE$1 = 300;
const SETTLED = 2400;
const rehearsed = /* @__PURE__ */ new Map();
const marks = /* @__PURE__ */ new WeakMap();
let marking = 0;
/**
* The kind of control `control` is to rehearse as: those of one class and
* theme, with a lens as tall as `lens`, scaled alike by the page, over the
* same marked backdrop, are drawn alike.
*/
function kindOf(control, lens = control) {
	const behind = findBackdrop(control);
	if (behind && !marks.has(behind)) marks.set(behind, ++marking);
	const box = control.getBoundingClientRect();
	const scaled = (drawn, laid) => laid ? (drawn / laid).toFixed(1) : "1.0";
	return [
		control.className,
		control.dataset.variant ?? "",
		"destructive" in control.dataset ? "destructive" : "",
		"tint" in control.dataset ? control.style.getPropertyValue("--lg-tint") : "",
		control.closest("[data-theme]")?.dataset.theme ?? "",
		Math.round(lens.getBoundingClientRect().height),
		scaled(box.width, control.offsetWidth),
		scaled(box.height, control.offsetHeight),
		behind ? marks.get(behind) : 0
	].join("|");
}
/**
* Runs a rehearsal of a first lift while the page is idle (see segments.tsx),
* and again once what the lift is drawn over has changed and settled: the
* backdrop, the page's theme, or a hidden page being shown. `run` calls its
* argument when it's done, with whether it drew anything; `end` calls off one
* under way, and is also called when none is: it must do nothing then. It's
* left out while another control of the same `kind` has rehearsed. Given the
* `control`, one that wasn't laid out then is tried again once it is.
*/
function rehearsing(run, end, kind, control) {
	let cancel = () => {};
	let wait = 0;
	let settle = SETTLE$1;
	let changed = -Infinity;
	let settling = false;
	let stood = null;
	let running = false;
	const stand = (of) => {
		stood = of;
		rehearsed.set(of, (rehearsed.get(of) ?? 0) + 1);
	};
	const leave = () => {
		if (stood === null) return;
		const left = rehearsed.get(stood) - 1;
		if (left) rehearsed.set(stood, left);
		else rehearsed.delete(stood);
		stood = null;
	};
	const go = () => {
		turn = go;
		cancel = whenCalm(() => {
			const of = kind();
			if (rehearsed.has(of)) {
				stand(of);
				return pass(go);
			}
			running = true;
			run((drew) => {
				running = false;
				if (drew) stand(of);
				pass(go);
			});
		});
	};
	const queue = () => {
		settling = false;
		if (turn) line.push(go);
		else go();
	};
	const off = () => {
		running = false;
		clearTimeout(wait);
		cancel();
		end();
		const at = line.indexOf(go);
		if (at >= 0) line.splice(at, 1);
		pass(go);
	};
	const again = () => {
		off();
		leave();
		const now = performance.now();
		if (!settling) settle = now - changed > 4 * SETTLED ? SETTLE$1 : Math.min(settle * 2, SETTLED);
		changed = now;
		settling = true;
		wait = window.setTimeout(queue, settle);
	};
	const shown = () => document.hidden || again();
	document.addEventListener("visibilitychange", shown);
	const pressed = () => {
		if (!running) return;
		off();
		queue();
	};
	const stops = [
		onBackdropChange(again),
		onThemeChange(again),
		onPress(pressed)
	];
	queue();
	let stopped = false;
	const stop = () => {
		stopped = true;
		off();
		leave();
		document.removeEventListener("visibilitychange", shown);
		stops.forEach((stop) => stop());
	};
	const retry = () => {
		if (stopped || stood !== null || settling || turn === go || line.includes(go)) return;
		queue();
	};
	if (control && typeof ResizeObserver !== "undefined") {
		let was = !unseen(control);
		const laid = new ResizeObserver(() => {
			const now = !unseen(control);
			if (now && !was) retry();
			was = now;
		});
		laid.observe(control);
		stops.push(() => laid.disconnect());
	}
	return Object.assign(stop, { retry });
}
// src/internal/press.ts
const POINTER = {
	grow: 6,
	press: [417.6, 29.2],
	release: [230, 23.7]
};
const TOUCH = {
	grow: 15,
	press: [515, 27.3],
	release: [250, 11.8]
};
const STEPS$6 = 20;
/**
* Whether a drag stretches pressed glass along its way, squashes it across
* and pulls it after the pointer. `--lg-press-stretch: none` keeps it its
* shape and where it is. Read off the glass as it's pressed, so it can be
* set on the glass or on anything above it.
*/
const stretches = (el) => getComputedStyle(el).getPropertyValue("--lg-press-stretch").trim() !== "none";
/** A key's press shows for at least this long, in ms: Enter has done its work before the key is up. */
const HELD = 120;
/** `active` turns it off for glass that only sometimes answers a press. */
function usePress(ref, active = true) {
	useEffect(() => {
		const el = ref.current;
		if (!el || !active) return;
		const value = [
			1,
			1,
			0,
			0
		];
		const paint = () => {
			el.style.scale = `${value[0]} ${value[1]}`;
			el.style.translate = `${value[2]}px ${value[3]}px`;
		};
		const springs = value.map((initial, i) => createSpring(initial, ...POINTER.release, (next) => {
			value[i] = next;
			paint();
		}));
		let pointer = null;
		const target = (next, [stiffness, damping]) => {
			springs.forEach((spring, i) => {
				spring.tune(stiffness, damping);
				spring.set(next[i] ?? 0);
			});
		};
		const track = (event) => {
			if (!pointer) return;
			const { box, feel } = pointer;
			el.style.setProperty("--lg-x", `${(event.clientX - box.left) / box.width * 100}%`);
			el.style.setProperty("--lg-y", `${(event.clientY - box.top) / box.height * 100}%`);
			const { width, height } = box;
			const base = 1 + feel.grow / Math.max(width, height);
			const aspect = width / height;
			const dx = (event.clientX - pointer.x) / aspect;
			const dy = event.clientY - pointer.y;
			const length = Math.hypot(dx, dy);
			if (!length || !pointer.stretches) return target([
				base,
				base,
				0,
				0
			], feel.press);
			const nx = dx / length;
			const ny = dy / length;
			const rubber = 1 - 1 / (1 + length / height / (5 * aspect));
			const stretch = 1 + 6 / height * rubber * Math.abs(Math.abs(nx) - Math.abs(ny));
			const horizontal = Math.abs(nx) > Math.abs(ny);
			target([
				base * (horizontal ? stretch : 1 / stretch),
				base * (horizontal ? 1 / stretch : stretch),
				nx * 8 * rubber,
				ny * 8 * rubber
			], feel.press);
		};
		const move = (event) => {
			if (event.pointerId === pointer?.id) track(event);
		};
		const end = (event) => {
			if (event && event.pointerId !== pointer?.id) return;
			const feel = pointer?.feel ?? POINTER;
			pointer = null;
			delete el.dataset.pressed;
			window.removeEventListener("pointermove", move);
			window.removeEventListener("pointerup", end);
			window.removeEventListener("pointercancel", end);
			target([
				1,
				1,
				0,
				0
			], feel.release);
		};
		const down = (event) => {
			if (!event.isPrimary || event.button !== 0 || pointer || el.matches(":disabled, [aria-disabled='true']")) return;
			lift();
			pointer = {
				id: event.pointerId,
				x: event.clientX,
				y: event.clientY,
				box: el.getBoundingClientRect(),
				feel: event.pointerType === "mouse" ? POINTER : TOUCH,
				stretches: stretches(el)
			};
			el.dataset.pressed = "";
			window.addEventListener("pointermove", move);
			window.addEventListener("pointerup", end);
			window.addEventListener("pointercancel", end);
			track(event);
		};
		let key = null;
		const lift = () => {
			if (!key) return;
			clearTimeout(key.timer);
			delete key.at.dataset.pressed;
			key = null;
			window.removeEventListener("keyup", keyUp);
			if (pointer) return;
			delete el.dataset.pressed;
			target([
				1,
				1,
				0,
				0
			], POINTER.release);
		};
		const keyUp = (event) => {
			if (!key || event && event.key !== key.key) return;
			clearTimeout(key.timer);
			key.timer = window.setTimeout(lift, Math.max(0, HELD - (performance.now() - key.since)));
		};
		const keyDown = (event) => {
			if (event.repeat || key || pointer || event.metaKey || event.ctrlKey || event.altKey) return;
			if (event.key !== "Enter" && event.key !== " ") return;
			const at = event.target.closest("button, a[href], [role='button']");
			if (!at || !el.contains(at) || at.matches(":disabled, [aria-disabled='true']") || event.key === " " && at.tagName === "A") return;
			const box = el.getBoundingClientRect();
			const middle = at.getBoundingClientRect();
			el.style.setProperty("--lg-x", `${(middle.left + middle.width / 2 - box.left) / box.width * 100}%`);
			el.style.setProperty("--lg-y", `${(middle.top + middle.height / 2 - box.top) / box.height * 100}%`);
			el.dataset.pressed = "";
			at.dataset.pressed = "";
			const grown = 1 + POINTER.grow / Math.max(box.width, box.height, 1);
			target([
				grown,
				grown,
				0,
				0
			], POINTER.press);
			key = {
				key: event.key,
				at,
				since: performance.now(),
				timer: 0
			};
			window.addEventListener("keyup", keyUp);
		};
		const reset = () => {
			end();
			lift();
		};
		let copy = null;
		let frame = 0;
		const call = () => {
			cancelAnimationFrame(frame);
			copy?.remove();
			copy = null;
		};
		const ready = rehearsing((done) => {
			if (quiet() || pointer || el.matches(":disabled") || unseen(el)) return done();
			const { width, height } = el.getBoundingClientRect();
			const pulled = stretches(el);
			copy = understudy(el);
			copy.dataset.pressed = "";
			copy.style.setProperty("--lg-x", "50%");
			copy.style.setProperty("--lg-y", "50%");
			let step = 0;
			frame = requestAnimationFrame(function next() {
				if (!copy) return;
				if (step === STEPS$6) {
					call();
					return done(true);
				}
				const amount = ++step / STEPS$6;
				const grown = 1 + POINTER.grow / Math.max(width, height, 1) * Math.min(1, 2 * amount);
				const pull = pulled ? Math.max(0, 2 * amount - 1) : 0;
				const stretch = 1 + 3 / Math.max(height, 1) * pull;
				copy.style.scale = `${grown * stretch} ${grown / stretch}`;
				copy.style.translate = `${4.5 * pull}px 0px`;
				frame = requestAnimationFrame(next);
			});
		}, call, () => `press|${kindOf(el)}`, el);
		const enabled = new MutationObserver(() => el.matches(":disabled") || ready.retry());
		enabled.observe(el, { attributeFilter: ["disabled"] });
		for (let set = el.closest("fieldset"); set; set = set.parentElement?.closest("fieldset") ?? null) enabled.observe(set, { attributeFilter: ["disabled"] });
		el.addEventListener("pointerdown", down);
		el.addEventListener("keydown", keyDown);
		el.addEventListener("focusout", keyUp);
		window.addEventListener("blur", reset);
		return () => {
			end();
			lift();
			ready();
			enabled.disconnect();
			springs.forEach((spring) => spring.stop());
			el.removeEventListener("pointerdown", down);
			el.removeEventListener("keydown", keyDown);
			el.removeEventListener("focusout", keyUp);
			window.removeEventListener("blur", reset);
			el.style.removeProperty("scale");
			el.style.removeProperty("translate");
		};
	}, [ref, active]);
}
// src/spinner.tsx
const SPOKES = [
	0,
	1,
	2,
	3,
	4,
	5,
	6,
	7
];
/** Spokes that light in turn while something of unknown length goes on, as a macOS spinning progress indicator. */
const Spinner = /* @__PURE__ */ forwardRef(function Spinner({ size, className, ...props }, ref) {
	return /* @__PURE__ */ jsx("span", {
		ref,
		role: "progressbar",
		"aria-label": props["aria-labelledby"] ? void 0 : "Loading",
		className: cx("lg-spinner", className),
		"data-size": size,
		...props,
		children: SPOKES.map((spoke) => /* @__PURE__ */ jsx("span", { "aria-hidden": true }, spoke))
	});
});
// src/button.tsx
/** How wide it's laid out, to the fraction of a pixel, whatever a press has scaled it to. */
const widthOf = (el) => parseFloat(getComputedStyle(el).width) || el.offsetWidth;
const Button = /* @__PURE__ */ forwardRef(function Button({ icon, variant = "glass", destructive, tint, loading, size, children, className, style, type = "button", onClick, ...props }, forwardedRef) {
	const ref = useRef(null);
	useImperativeHandle(forwardedRef, () => ref.current);
	usePress(ref);
	useRefraction(ref);
	const slides = icon == null && children != null;
	const [spin, setSpin] = useState(loading ? "in" : null);
	if (loading && spin !== "in") setSpin("in");
	else if (!loading && spin === "in") setSpin(slides ? "out" : null);
	if (spin) icon = /* @__PURE__ */ jsx(Spinner, {
		size: "sm",
		"aria-hidden": true,
		className: "lg-button-spinner",
		"data-slide": slides ? "" : void 0
	});
	const springs = useRef(null);
	const rest = useRef("");
	const shown = useRef(null);
	const natural = useRef(null);
	const holds = [
		children,
		icon,
		loading,
		size,
		spin
	];
	if (ref.current && shown.current?.some((held, i) => held !== holds[i]) && !ref.current.hasAttribute("data-morphing")) natural.current = widthOf(ref.current);
	useEffect(() => {
		const el = ref.current;
		const settle = () => {
			el.removeAttribute("data-morphing");
			el.style.width = rest.current;
		};
		const held = {
			spun: 1,
			goal: 0,
			spin: createSpring(1, 600, 46, (value) => {
				if (value === held.spun) {
					el.style.removeProperty("--lg-spin");
					if (!value) setSpin((now) => now === "out" ? null : now);
				} else el.style.setProperty("--lg-spin", String(Math.min(1, Math.max(0, value))));
			}),
			width: createSpring(0, 600, 46, (value) => {
				if (value === held.goal) settle();
				else el.style.width = `${value}px`;
			})
		};
		springs.current = held;
		return () => {
			held.spin.stop();
			held.width.stop();
			el.style.removeProperty("--lg-spin");
			if (el.hasAttribute("data-morphing")) settle();
			springs.current = null;
		};
	}, []);
	const entered = useRef(spin);
	useLayout(() => {
		const held = springs.current;
		const before = entered.current;
		entered.current = spin;
		if (!held || before === spin || !spin) return;
		held.spun = spin === "in" ? 1 : 0;
		if (before === null) held.spin.set(0, true);
		held.spin.set(held.spun);
	}, [spin]);
	useLayout(() => {
		const el = ref.current;
		const held = springs.current;
		const before = natural.current;
		const first = shown.current === null;
		shown.current = holds;
		natural.current = null;
		if (!held || first || before === null && !el.hasAttribute("data-morphing")) return;
		const moving = el.hasAttribute("data-morphing");
		const from = moving ? widthOf(el) : before;
		if (moving) el.style.width = rest.current;
		else rest.current = el.style.width;
		const spun = el.style.getPropertyValue("--lg-spin");
		if (spin) el.style.setProperty("--lg-spin", spin === "out" ? "0" : "1");
		const to = widthOf(el);
		if (spun) el.style.setProperty("--lg-spin", spun);
		else el.style.removeProperty("--lg-spin");
		if (!to || !from || from === to) {
			if (moving) {
				held.goal = to;
				held.width.set(to, true);
			}
			return;
		}
		el.setAttribute("data-morphing", "");
		el.style.width = `${from}px`;
		held.goal = to;
		if (!moving) held.width.set(from, true);
		held.width.set(to);
	}, [
		children,
		icon,
		loading,
		size,
		spin
	]);
	return /* @__PURE__ */ jsxs("button", {
		ref,
		type,
		className: cx("lg-glass lg-button", className),
		"data-icon": icon == null ? void 0 : children == null ? "only" : "",
		"data-variant": variant === "glass" ? void 0 : variant,
		"data-destructive": destructive ? "" : void 0,
		"data-tint": tint ? "" : void 0,
		"data-size": size,
		"data-loading": loading ? "" : void 0,
		"aria-busy": loading || void 0,
		"aria-disabled": loading || void 0,
		onClick: loading ? (event) => event.preventDefault() : onClick,
		style: tint ? {
			...style,
			"--lg-tint": tint
		} : style,
		...props,
		children: [icon, children]
	});
});
// src/internal/controllable.ts
function useControllable(value, defaultValue, onChange) {
	const [uncontrolled, setUncontrolled] = useState(defaultValue);
	const controlled = value !== void 0;
	const handler = useRef(onChange);
	useEffect(() => {
		handler.current = onChange;
	});
	const set = useCallback((next) => {
		if (!controlled) setUncontrolled(next);
		handler.current?.(next);
	}, [controlled]);
	return [controlled ? value : uncontrolled, set];
}
// src/checkbox.tsx
/** A box that's ticked or not, as a macOS checkbox. It's the browser's own, so it labels and submits as one. */
const Checkbox = /* @__PURE__ */ forwardRef(function Checkbox({ checked: controlled, defaultChecked = false, onCheckedChange, indeterminate = false, className, ...props }, forwardedRef) {
	const ref = useRef(null);
	useImperativeHandle(forwardedRef, () => ref.current);
	const [checked, setChecked] = useControllable(controlled, defaultChecked, onCheckedChange);
	useEffect(() => {
		ref.current.indeterminate = indeterminate;
	}, [indeterminate]);
	return /* @__PURE__ */ jsx("input", {
		ref,
		type: "checkbox",
		className: cx("lg-checkbox", className),
		checked,
		onChange: (event) => setChecked(event.target.checked),
		...props
	});
});
// src/input.tsx
const Input = /* @__PURE__ */ forwardRef(function Input({ value: valueProp, defaultValue = "", onValueChange, icon, trailing, clearable, size, className, style, ...props }, forwardedRef) {
	const rootRef = useRef(null);
	const inputRef = useRef(null);
	const [value, setValue] = useControllable(valueProp, defaultValue, onValueChange);
	const pressed = useRef(false);
	useImperativeHandle(forwardedRef, () => inputRef.current);
	useRefraction(rootRef);
	return /* @__PURE__ */ jsxs("div", {
		ref: rootRef,
		className: cx("lg-glass lg-input", className),
		style,
		"data-size": size,
		onPointerDownCapture: () => pressed.current = true,
		onFocus: (event) => {
			if (event.target === inputRef.current) rootRef.current?.toggleAttribute("data-focus-ring", !pressed.current);
			pressed.current = false;
		},
		onBlur: (event) => {
			if (event.target === inputRef.current) rootRef.current?.removeAttribute("data-focus-ring");
			pressed.current = false;
		},
		onMouseDown: (event) => {
			const at = event.target;
			if (at === inputRef.current || at.closest("button")) return;
			event.preventDefault();
			inputRef.current?.focus();
		},
		children: [
			icon == null ? null : /* @__PURE__ */ jsx("span", {
				className: "lg-input-icon",
				children: icon
			}),
			/* @__PURE__ */ jsx("input", {
				ref: inputRef,
				value,
				onChange: (event) => setValue(event.currentTarget.value),
				...props
			}),
			trailing == null || trailing === false ? null : /* @__PURE__ */ jsx("span", {
				className: "lg-input-trailing",
				children: trailing
			}),
			(clearable ?? props.type === "search") && value && !props.disabled ? /* @__PURE__ */ jsx("button", {
				type: "button",
				className: "lg-input-clear",
				"aria-label": "Clear",
				onPointerDown: (event) => event.preventDefault(),
				onClick: () => {
					setValue("");
					inputRef.current?.focus();
				},
				children: /* @__PURE__ */ jsx("svg", {
					viewBox: "0 0 16 16",
					fill: "currentColor",
					fillRule: "evenodd",
					"aria-hidden": true,
					children: /* @__PURE__ */ jsx("path", { d: "M8 1a7 7 0 1 0 0 14A7 7 0 0 0 8 1ZM8.00 8.99 9.80 10.79 10.79 9.80 8.99 8.00 10.79 6.20 9.80 5.21 8.00 7.01 6.20 5.21 5.21 6.20 7.01 8.00 5.21 9.80 6.20 10.79Z" })
				})
			}) : null
		]
	});
});
// src/combobox.tsx
const GAP = 6;
const STEPS$5 = 12;
/** The size the list starts out of the field at, of its own. */
const START = .5;
/** How far open the list is by the time its glass has faded in whole. */
const FADE = .5;
/** The spring the list opens and closes on, its stiffness and damping: quick, and straight to rest. */
const SPRING = [1296, 72];
/** How fast the list is thrown out of the field, in openings a second: moving from its first frame. */
const THROW = 8;
/** How far back towards the field the list goes as it closes, of an opening: it's faded out by there. */
const GIVE = .2;
const labelOf = (item) => item.label ?? item.value;
const holds = (item, text) => labelOf(item).toLowerCase().includes(text.trim().toLowerCase());
function Surface$1({ at }) {
	useRefraction(at);
	return /* @__PURE__ */ jsx("span", {
		ref: at,
		className: "lg-glass lg-menu-surface",
		"aria-hidden": true
	});
}
/**
* A field of glass that lists what matches as it's typed in, to choose one
* of: the list is a card of glass under the field, or over it where there's
* more room.
*/
const Combobox = /* @__PURE__ */ forwardRef(function Combobox({ items, value: controlled, defaultValue = null, onValueChange, inputValue, onInputValueChange, filter = holds, empty = "No results", name, className, style, onKeyDown, onBlur, onClick, ...props }, forwardedRef) {
	const id = useId();
	const rootRef = useRef(null);
	const inputRef = useRef(null);
	const cardRef = useRef(null);
	const surfaceRef = useRef(null);
	const listRef = useRef(null);
	const plateRef = useRef(null);
	const litRef = useRef(false);
	const springRef = useRef(null);
	const placeRef = useRef(null);
	useImperativeHandle(forwardedRef, () => inputRef.current);
	const [value, setValue] = useControllable(controlled, defaultValue, onValueChange);
	const chosen = items.find((item) => item.value === value);
	const [text, setText] = useControllable(inputValue, chosen ? labelOf(chosen) : "", onInputValueChange);
	const [phase, setPhase] = useState("closed");
	const [typed, setTyped] = useState(false);
	const [active, setActive] = useState(null);
	const open = phase === "open";
	const mounted = phase !== "closed";
	const ahead = phase === "ahead";
	const laid = useRef(void 0);
	if (!mounted) laid.current = void 0;
	else if (!laid.current) {
		const field = rootRef.current?.getBoundingClientRect();
		laid.current = field && {
			left: field.left,
			top: field.bottom + GAP,
			width: field.width
		};
	}
	const listed = typed && text.trim() ? items.filter((item) => filter(item, text)) : items;
	const reachable = listed.filter((item) => !item.disabled);
	const activeItem = open ? reachable.find((item) => item.value === active) : void 0;
	const optionId = (item) => `${id}-option-${items.indexOf(item)}`;
	const label = chosen ? labelOf(chosen) : null;
	const read = useRef({
		value,
		label
	});
	useEffect(() => {
		if (read.current.value === value && read.current.label === label) return;
		read.current = {
			value,
			label
		};
		if (!open && text !== (label ?? "")) setText(label ?? "");
	});
	const latest = useRef({
		value,
		defaultValue,
		items,
		setValue,
		setText
	});
	latest.current = {
		value,
		defaultValue,
		items,
		setValue,
		setText
	};
	useEffect(() => {
		const input = inputRef.current;
		const form = input.form;
		if (!form) return;
		const reset = () => setTimeout(() => {
			const { value, defaultValue, items, setValue, setText } = latest.current;
			const item = items.find((item) => item.value === defaultValue);
			const label = item ? labelOf(item) : "";
			read.current = {
				value: defaultValue,
				label: item ? label : null
			};
			if (value !== defaultValue) setValue(defaultValue);
			setText(label);
			input.value = label;
			setTyped(false);
			setPhase((now) => now === "open" ? "leaving" : now);
		});
		form.addEventListener("reset", reset);
		return () => form.removeEventListener("reset", reset);
	}, []);
	const drawn = useRef(null);
	const phaseNow = useRef(phase);
	useEffect(() => {
		phaseNow.current = phase;
		if (ahead) return;
		drawn.current?.(true);
		drawn.current = null;
	});
	useEffect(() => rehearsing((done) => {
		if (quiet() || phaseNow.current !== "closed" || unseen(rootRef.current)) return done();
		drawn.current = done;
		setPhase("ahead");
	}, () => setPhase((now) => now === "ahead" ? "closed" : now), () => `combobox|${latest.current.items.length}|${rootRef.current.offsetWidth}|${kindOf(rootRef.current)}`, rootRef.current), []);
	const show = (at = chosen && !chosen.disabled ? chosen.value : null) => {
		setTyped(false);
		setActive(at);
		setPhase("open");
	};
	const leave = () => {
		setPhase((now) => now === "open" ? "leaving" : now);
		setTyped(false);
		if (text.trim() === "") {
			if (value !== null) {
				read.current = {
					value: null,
					label: null
				};
				setValue(null);
			}
			if (text !== "") setText("");
		} else if (text !== (label ?? "")) setText(label ?? "");
	};
	const choose = (item) => {
		read.current = {
			value: item.value,
			label: labelOf(item)
		};
		if (item.value !== value) setValue(item.value);
		if (text !== labelOf(item)) setText(labelOf(item));
		setTyped(false);
		setPhase("leaving");
	};
	const key = (event) => {
		onKeyDown?.(event);
		if (event.defaultPrevented || event.nativeEvent.isComposing || event.keyCode === 229) return;
		if (event.key === "ArrowDown" || event.key === "ArrowUp") {
			event.preventDefault();
			const down = event.key === "ArrowDown";
			if (!open) {
				const all = items.filter((item) => !item.disabled);
				return show(chosen && !chosen.disabled ? chosen.value : (down ? all[0] : all[all.length - 1])?.value ?? null);
			}
			if (!reachable.length) return;
			const index = reachable.findIndex((item) => item.value === active);
			const next = index < 0 ? down ? 0 : reachable.length - 1 : (index + (down ? 1 : -1) + reachable.length) % reachable.length;
			setActive(reachable[next].value);
		} else if (event.key === "Enter") {
			if (!activeItem) return;
			event.preventDefault();
			choose(activeItem);
		} else if (event.key === "Escape") {
			if (!open) return;
			event.preventDefault();
			event.stopPropagation();
			leave();
		}
	};
	useEffect(() => {
		if (!mounted) return;
		const root = rootRef.current;
		const card = cardRef.current;
		if (typeof card.showPopover === "function" && !card.hasAttribute("popover")) {
			card.setAttribute("popover", "manual");
			try {
				card.showPopover();
			} catch {
				card.removeAttribute("popover");
			}
		}
		let over = null;
		const view = window.visualViewport;
		const place = () => {
			const field = root.getBoundingClientRect();
			const set = getComputedStyle(card);
			const found = card.getBoundingClientRect();
			const [dx, dy] = [found.left - parseFloat(set.left), found.top - parseFloat(set.top)].map((by) => Number.isFinite(by) ? by : 0);
			const [top, bottom] = view ? [view.offsetTop + dy, view.offsetTop + dy + view.height] : [0, innerHeight];
			const below = bottom - field.bottom - GAP - 8;
			const above = field.top - top - GAP - 8;
			over ??= card.offsetHeight > below && above > below;
			card.dataset.side = over ? "top" : "bottom";
			card.style.left = `${field.left - dx}px`;
			card.style.width = `${field.width}px`;
			card.style.top = over ? "auto" : `${field.bottom + GAP - dy}px`;
			card.style.bottom = over ? `${(document.documentElement.clientHeight || innerHeight) - field.top + GAP + dy}px` : "auto";
			card.style.setProperty("--lg-combobox-room", `${Math.max(80, over ? above : below)}px`);
		};
		const fit = () => {
			over = null;
			place();
		};
		place();
		placeRef.current = place;
		addEventListener("scroll", place, true);
		addEventListener("resize", place);
		view?.addEventListener("resize", fit);
		view?.addEventListener("scroll", place);
		const surface = surfaceRef.current;
		const list = listRef.current;
		const clamp = (at) => Math.min(1, Math.max(0, at));
		let at = 0;
		let gone = null;
		const shape = createSpring(0, ...SPRING, (value) => {
			at = value;
			const t = clamp(value);
			const settled = value === 1;
			const fade = gone === null ? 1 : clamp((value - gone) / GIVE);
			const scale = settled ? "" : `scale(${START + .5 * t})`;
			surface.style.transform = scale;
			list.style.transform = scale;
			surface.style.opacity = String(clamp(t / FADE) * fade);
			list.style.opacity = String(clamp((t - .2) / .6) * fade * fade);
			list.style.filter = t === 1 ? "" : `blur(${4 * (1 - t)}px)`;
			if (card.dataset.phase === "leaving" && fade < .03) setPhase((now) => now === "leaving" ? "closed" : now);
		});
		const spring = {
			...shape,
			open: () => shape.set(1, false, at < .05 ? THROW : void 0),
			close() {
				gone = at - GIVE;
				shape.set(gone);
			}
		};
		springRef.current = spring;
		spring.paint();
		let frame = 0;
		if (ahead) {
			let step = 0;
			frame = requestAnimationFrame(function next() {
				if (step === STEPS$5) return setPhase((now) => now === "ahead" ? "closed" : now);
				spring.set(++step / STEPS$5, true);
				frame = requestAnimationFrame(next);
			});
		} else spring.open();
		card.inert = ahead;
		return () => {
			cancelAnimationFrame(frame);
			spring.stop();
			springRef.current = null;
			placeRef.current = null;
			removeEventListener("scroll", place, true);
			removeEventListener("resize", place);
			view?.removeEventListener("resize", fit);
			view?.removeEventListener("scroll", place);
		};
	}, [mounted, ahead]);
	useEffect(() => {
		const spring = springRef.current;
		if (!spring) return;
		if (phase === "open") spring.open();
		else if (phase === "leaving") spring.close();
	}, [phase]);
	useEffect(() => placeRef.current?.(), [listed.length]);
	const activeId = activeItem ? optionId(activeItem) : void 0;
	useLayout(() => {
		const plate = plateRef.current;
		const row = plate && activeId ? document.getElementById(activeId) : null;
		if (!plate || !row) {
			if (plate) plate.style.opacity = "0";
			litRef.current = false;
			return;
		}
		const first = !litRef.current;
		litRef.current = true;
		plate.style.height = `${row.offsetHeight}px`;
		if (first) plate.style.transition = "none";
		plate.style.transform = `translateY(${row.offsetTop}px)`;
		plate.style.opacity = "1";
		if (first) {
			plate.offsetWidth;
			plate.style.transition = "";
		}
	}, [
		activeId,
		listed,
		mounted
	]);
	useEffect(() => {
		if (activeId) document.getElementById(activeId)?.scrollIntoView?.({ block: "nearest" });
	}, [activeId]);
	return /* @__PURE__ */ jsxs("div", {
		ref: rootRef,
		className: cx("lg-combobox", className),
		style,
		"data-disabled": props.disabled ? "" : void 0,
		children: [
			/* @__PURE__ */ jsx(Input, {
				ref: inputRef,
				role: "combobox",
				"aria-haspopup": "listbox",
				"aria-expanded": open,
				"aria-controls": open ? `${id}-list` : void 0,
				"aria-autocomplete": "list",
				"aria-activedescendant": activeId,
				autoComplete: "off",
				autoCorrect: "off",
				spellCheck: false,
				...props,
				className: "lg-combobox-field",
				value: text,
				onValueChange: (next) => {
					setText(next);
					setTyped(true);
					const matches = next.trim() ? items.filter((item) => filter(item, next)) : items;
					setActive(next.trim() ? matches.find((item) => !item.disabled)?.value ?? null : null);
					setPhase("open");
				},
				onKeyDown: key,
				onClick: (event) => {
					onClick?.(event);
					if (!open && !event.defaultPrevented) show();
				},
				onBlur: (event) => {
					onBlur?.(event);
					leave();
				}
			}),
			/* @__PURE__ */ jsx("button", {
				type: "button",
				className: "lg-combobox-toggle",
				tabIndex: -1,
				"aria-label": "Show options",
				"aria-expanded": open,
				disabled: props.disabled,
				onMouseDown: (event) => event.preventDefault(),
				onClick: () => {
					inputRef.current?.focus();
					if (open) leave();
					else show();
				},
				children: /* @__PURE__ */ jsx("svg", {
					viewBox: "0 0 16 16",
					width: "16",
					height: "16",
					fill: "none",
					stroke: "currentColor",
					strokeWidth: "1.75",
					strokeLinecap: "round",
					strokeLinejoin: "round",
					"aria-hidden": true,
					children: /* @__PURE__ */ jsx("path", { d: "M4.5 6.5 8 10l3.5-3.5" })
				})
			}),
			name != null && /* @__PURE__ */ jsx("input", {
				type: "hidden",
				name,
				value: value ?? "",
				disabled: props.disabled
			}),
			mounted && createPortal(/* @__PURE__ */ jsxs("div", {
				ref: cardRef,
				className: "lg-combobox-card",
				"data-phase": phase,
				"data-lg-extent": "",
				"aria-hidden": ahead || void 0,
				style: laid.current,
				"data-theme": rootRef.current?.closest("[data-theme]")?.getAttribute("data-theme") ?? void 0,
				onMouseDown: (event) => event.preventDefault(),
				children: [/* @__PURE__ */ jsx(Surface$1, { at: surfaceRef }), /* @__PURE__ */ jsxs("div", {
					ref: listRef,
					id: `${id}-list`,
					role: "listbox",
					"aria-label": props["aria-label"],
					"aria-labelledby": props["aria-labelledby"],
					className: "lg-combobox-list",
					children: [
						/* @__PURE__ */ jsx("span", {
							ref: plateRef,
							className: "lg-menu-plate",
							"aria-hidden": true
						}),
						listed.map((item) => /* @__PURE__ */ jsxs("div", {
							id: optionId(item),
							role: "option",
							"aria-selected": item.value === value,
							"aria-disabled": item.disabled || void 0,
							className: "lg-combobox-option",
							"data-active": activeItem === item ? "" : void 0,
							onPointerMove: () => !item.disabled && active !== item.value && setActive(item.value),
							onClick: () => !item.disabled && choose(item),
							children: [/* @__PURE__ */ jsx("span", { children: labelOf(item) }), item.value === value && /* @__PURE__ */ jsx("svg", {
								viewBox: "0 0 16 16",
								width: "16",
								height: "16",
								fill: "none",
								stroke: "currentColor",
								strokeWidth: "1.75",
								strokeLinecap: "round",
								strokeLinejoin: "round",
								"aria-hidden": true,
								children: /* @__PURE__ */ jsx("path", { d: "m3.5 8.5 3 3 6-7" })
							})]
						}, item.value)),
						!listed.length && /* @__PURE__ */ jsx("div", {
							className: "lg-combobox-empty",
							children: empty
						})
					]
				})]
			}), rootRef.current?.closest("dialog") ?? document.body)
		]
	});
});
// src/internal/menu-rows.tsx
function Surface({ at }) {
	useRefraction(at);
	return /* @__PURE__ */ jsx("span", {
		ref: at,
		className: "lg-glass lg-menu-surface",
		"aria-hidden": true
	});
}
/** What a menu's card lists, over the plate that lights the row under the pointer. */
function Rows({ items, plate }) {
	const icons = items.some((item) => item !== "separator" && item.icon != null);
	return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx("span", {
		ref: plate,
		className: "lg-menu-plate",
		"aria-hidden": true
	}), items.map((item, index) => item === "separator" ? /* @__PURE__ */ jsx("div", {
		role: "separator",
		className: "lg-menu-separator"
	}, index) : /* @__PURE__ */ jsxs("button", {
		type: "button",
		role: "menuitem",
		className: "lg-menu-item",
		"data-index": index,
		"data-destructive": item.destructive ? "" : void 0,
		disabled: item.disabled,
		children: [icons && /* @__PURE__ */ jsx("span", {
			className: "lg-menu-icon",
			"aria-hidden": true,
			children: item.icon
		}), item.label]
	}, index))] });
}
const named = (row) => [...row.childNodes].filter((node) => !(node instanceof Element && node.classList.contains("lg-menu-icon"))).map((node) => node.textContent).join("").trim().toLowerCase();
const TYPING = 1e3;
const resistance = (value) => Math.sign(value) * 7 * (1 - Math.exp(-Math.abs(value) * .12 / 7));
/** The plate slides between a card's rows for a drag and for a hovering mouse alike. */
function plateOf(card, plate) {
	let current = null;
	return (row) => {
		if (current === row) return;
		const first = !current;
		current = row;
		if (!row) {
			delete card.dataset.scrubbing;
			plate.style.opacity = "0";
			return;
		}
		card.dataset.scrubbing = "";
		plate.style.width = `${row.offsetWidth}px`;
		plate.style.height = `${row.offsetHeight}px`;
		if (first) plate.style.transition = "none";
		plate.style.transform = `translate(${row.offsetLeft}px, ${row.offsetTop}px)`;
		plate.style.opacity = "1";
		if (first) {
			plate.offsetWidth;
			plate.style.transition = "";
		}
	};
}
/**
* An open card's rows answer the pointer and the keys: pressed, the card
* flexes after a drag and the row let go of is chosen; the arrows, Home and
* End move between rows, a typed name goes to its row, Escape and Tab close
* it. Returns what undoes it.
*/
function listen(card, highlight, on) {
	const rows = () => [...card.querySelectorAll(".lg-menu-item:not(:disabled)")];
	const offset = {
		scale: 1,
		x: 0,
		y: 0
	};
	const paint = () => {
		card.style.scale = String(offset.scale);
		card.style.translate = `${offset.x}px ${offset.y}px`;
	};
	const scale = createSpring(1, 650, 36, (value) => {
		offset.scale = value;
		paint();
	});
	const x = createSpring(0, 600, 30, (value) => {
		offset.x = value;
		paint();
	});
	const y = createSpring(0, 600, 30, (value) => {
		offset.y = value;
		paint();
	});
	let gesture = null;
	let suppressClickUntil = 0;
	let typed = "";
	let typedAt = -Infinity;
	const rowAt = (clientX, clientY) => {
		const row = document.elementFromPoint(clientX, clientY)?.closest(".lg-menu-item");
		return row && !row.disabled && card.contains(row) ? row : null;
	};
	const down = (event) => {
		if (!event.isPrimary || event.button !== 0) return;
		gesture = {
			id: event.pointerId,
			x: event.clientX,
			y: event.clientY,
			stretches: stretches(card)
		};
		card.setPointerCapture(event.pointerId);
		card.dataset.pressed = "";
		scale.set(1 + 5 / Math.max(card.offsetWidth, card.offsetHeight, 200));
		highlight(rowAt(event.clientX, event.clientY));
	};
	const move = (event) => {
		if (!gesture) {
			const row = event.pointerType === "mouse" ? rowAt(event.clientX, event.clientY) : null;
			if (row) highlight(row);
			return;
		}
		if (event.pointerId !== gesture.id) return;
		highlight(rowAt(event.clientX, event.clientY));
		if (!gesture.stretches) return;
		x.set(resistance(event.clientX - gesture.x), true);
		y.set(resistance(event.clientY - gesture.y), true);
	};
	const end = (event) => {
		if (event.pointerId !== gesture?.id) return;
		const chosen = event.type === "pointerup" ? rowAt(event.clientX, event.clientY) : null;
		highlight(null);
		gesture = null;
		delete card.dataset.pressed;
		scale.set(1);
		x.set(0);
		y.set(0);
		suppressClickUntil = performance.now() + 500;
		chosen?.click();
	};
	const leave = (event) => {
		if (!gesture && event.pointerType === "mouse") highlight(null);
	};
	const click = (event) => {
		const row = event.target.closest(".lg-menu-item");
		if (!row || event.detail !== 0 && performance.now() < suppressClickUntil) return;
		on.choose(Number(row.dataset.index));
	};
	const key = (event) => {
		if (event.key === "Escape") {
			event.preventDefault();
			on.close(true);
		} else if (event.key === "Tab") on.close(false);
		else if ([
			"ArrowDown",
			"ArrowUp",
			"Home",
			"End"
		].includes(event.key)) {
			event.preventDefault();
			if (!gesture) highlight(null);
			const list = rows();
			const index = list.indexOf(document.activeElement);
			list[event.key === "Home" || index < 0 && event.key === "ArrowDown" ? 0 : event.key === "End" || index < 0 ? list.length - 1 : (index + (event.key === "ArrowDown" ? 1 : -1) + list.length) % list.length]?.focus();
		} else if (event.key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey) {
			const now = performance.now();
			if (now - typedAt > TYPING) typed = "";
			if (event.key === " " && !typed) return;
			event.preventDefault();
			typed += event.key.toLowerCase();
			typedAt = now;
			const again = [...typed].every((letter) => letter === typed[0]);
			const sought = again ? typed[0] : typed;
			const list = rows();
			const from = list.indexOf(document.activeElement) + (again ? 1 : 0);
			const found = list.map((_, index) => list[(from + index + list.length) % list.length]).find((row) => named(row).startsWith(sought));
			if (!found) return;
			if (!gesture) highlight(null);
			found.focus();
		}
	};
	card.addEventListener("pointerdown", down);
	card.addEventListener("pointermove", move);
	card.addEventListener("pointerleave", leave);
	card.addEventListener("pointerup", end);
	card.addEventListener("pointercancel", end);
	card.addEventListener("lostpointercapture", end);
	card.addEventListener("click", click);
	card.addEventListener("keydown", key);
	return () => {
		[
			scale,
			x,
			y
		].forEach((spring) => spring.stop());
		card.removeEventListener("pointerdown", down);
		card.removeEventListener("pointermove", move);
		card.removeEventListener("pointerleave", leave);
		card.removeEventListener("pointerup", end);
		card.removeEventListener("pointercancel", end);
		card.removeEventListener("lostpointercapture", end);
		card.removeEventListener("click", click);
		card.removeEventListener("keydown", key);
	};
}
// src/context-menu.tsx
const STEPS$4 = 12;
/** How near the window's edge the card comes, in px. */
const EDGE = 8;
/** How long a finger rests before the menu opens under it, in ms, and how far it may stray, in px. */
const HOLD$1 = 500;
const STRAY = 10;
const clamp$3 = (value) => Math.min(1, Math.max(0, value));
/**
* An area whose own menu opens where it's right-clicked, or pressed and held
* by a finger: a card of glass as a menu's, grown out of the point.
*/
const ContextMenu = forwardRef(function ContextMenu({ items, "aria-label": label, disabled = false, onOpenChange, className, children, onContextMenu, ...props }, ref) {
	const [phase, setPhase] = useState("closed");
	const [run, setRun] = useState(0);
	const areaRef = useRef(null);
	const cardRef = useRef(null);
	const surfaceRef = useRef(null);
	const contentRef = useRef(null);
	const plateRef = useRef(null);
	const springRef = useRef(null);
	const point = useRef({
		x: 0,
		y: 0,
		keys: false
	});
	const before = useRef(null);
	const held = useRef(-Infinity);
	const pressed = useRef(null);
	const latest = useRef({
		items,
		onOpenChange
	});
	const mounted = phase !== "closed";
	const ahead = phase === "ahead";
	useImperativeHandle(ref, () => areaRef.current, []);
	useEffect(() => {
		latest.current = {
			items,
			onOpenChange
		};
	});
	const openAt = (x, y, keys = false) => {
		point.current = {
			x,
			y,
			keys
		};
		const had = !keys && pressed.current?.isConnected ? pressed.current : document.activeElement;
		if (phaseNow.current !== "open") before.current = had;
		pressed.current = null;
		setRun((now) => now + 1);
		setPhase("open");
	};
	const open = phase === "open";
	const told = useRef(open);
	useEffect(() => {
		if (told.current === open) return;
		told.current = open;
		latest.current.onOpenChange?.(open);
	}, [open]);
	const drawn = useRef(null);
	const phaseNow = useRef(phase);
	useEffect(() => {
		phaseNow.current = phase;
		if (ahead) return;
		drawn.current?.(true);
		drawn.current = null;
	});
	useEffect(() => rehearsing((done) => {
		if (quiet() || phaseNow.current !== "closed" || unseen(areaRef.current)) return done();
		drawn.current = done;
		setPhase("ahead");
	}, () => setPhase((now) => now === "ahead" ? "closed" : now), () => `context-menu|${latest.current.items.length}|${kindOf(areaRef.current)}`, areaRef.current), []);
	useEffect(() => {
		const area = areaRef.current;
		if (disabled) return;
		let timer = 0;
		let from = {
			x: 0,
			y: 0
		};
		const cancel = () => clearTimeout(timer);
		const down = (event) => {
			cancel();
			pressed.current = document.activeElement;
			if (event.pointerType !== "touch" || !event.isPrimary || cardRef.current?.contains(event.target)) return;
			from = {
				x: event.clientX,
				y: event.clientY
			};
			timer = window.setTimeout(() => {
				held.current = performance.now();
				openAt(from.x, from.y);
			}, HOLD$1);
		};
		const move = (event) => {
			if (Math.hypot(event.clientX - from.x, event.clientY - from.y) > STRAY) cancel();
		};
		const click = (event) => {
			if (performance.now() - held.current > 1500 || cardRef.current?.contains(event.target)) return;
			held.current = -Infinity;
			event.preventDefault();
			event.stopPropagation();
		};
		area.addEventListener("pointerdown", down);
		area.addEventListener("pointermove", move);
		area.addEventListener("pointerup", cancel);
		area.addEventListener("pointercancel", cancel);
		area.addEventListener("click", click, true);
		return () => {
			cancel();
			area.removeEventListener("pointerdown", down);
			area.removeEventListener("pointermove", move);
			area.removeEventListener("pointerup", cancel);
			area.removeEventListener("pointercancel", cancel);
			area.removeEventListener("click", click, true);
		};
	}, [disabled]);
	const asked = (event) => {
		onContextMenu?.(event);
		if (disabled || event.defaultPrevented) return;
		event.preventDefault();
		if (cardRef.current?.contains(event.target)) return;
		if (performance.now() - held.current < 1e3) return;
		const pointer = event.nativeEvent.pointerType;
		if (event.button !== 2 && !event.ctrlKey && pointer !== "mouse" && pointer !== "touch" && pointer !== "pen") {
			const focused = document.activeElement;
			const box = (focused && areaRef.current.contains(focused) ? focused : areaRef.current).getBoundingClientRect();
			openAt(box.left + Math.min(box.width / 2, 24), box.top + Math.min(box.height / 2, 24), true);
		} else openAt(event.clientX, event.clientY);
	};
	useEffect(() => {
		if (!mounted) return;
		const card = cardRef.current;
		const surface = surfaceRef.current;
		const content = contentRef.current;
		const highlight = plateOf(card, plateRef.current);
		const width = card.offsetWidth;
		const height = card.offsetHeight;
		const radius = parseFloat(getComputedStyle(card).borderTopLeftRadius) || 0;
		const seed = Math.min(2 * radius, width, height);
		let leaving = false;
		let held = 1;
		let shown = 0;
		const spring = createSpring(0, 600, 46, (value) => {
			const fade = leaving ? clamp$3((value / held - .1) / .9) : 1;
			const t = leaving ? held : shown = clamp$3(value);
			const settled = t === 1;
			const grown = t ** 1.45;
			const w = seed + (width - seed) * grown;
			const h = seed + (height - seed) * grown;
			const scale = Math.min(1, .85 + .195 * grown);
			card.style.transform = fade === 1 ? "" : `scale(${.96 + .04 * fade})`;
			surface.style.width = settled ? "" : `${w}px`;
			surface.style.height = settled ? "" : `${h}px`;
			surface.style.opacity = String(clamp$3(t / .08) * fade);
			content.style.opacity = String(clamp$3((t - .3) / .4) * fade);
			content.style.transform = settled ? "" : `scale(${scale})`;
			content.style.filter = settled || t < .3 ? "" : `blur(${6 * (1 - grown)}px)`;
			const across = Math.max(0, width - w / scale);
			const down = Math.max(0, height - h / scale);
			const [top, bottom] = card.dataset.y === "end" ? [down, 0] : [0, down];
			const [left, right] = card.dataset.x === "end" ? [across, 0] : [0, across];
			content.style.clipPath = settled ? "" : `inset(${top}px ${right}px ${bottom}px ${left}px round ${radius / scale}px)`;
			if (leaving && !fade) setPhase((now) => now === "leaving" ? "closed" : now);
		});
		spring.paint();
		if (ahead) {
			card.inert = true;
			const area = areaRef.current.getBoundingClientRect();
			card.style.left = `${Math.max(0, Math.min(area.left, innerWidth - width))}px`;
			card.style.top = `${Math.max(0, Math.min(area.top, innerHeight - height))}px`;
			let step = 0;
			let frame = requestAnimationFrame(function next() {
				if (step === STEPS$4) return setPhase((now) => now === "ahead" ? "closed" : now);
				spring.set(++step / STEPS$4, true);
				frame = requestAnimationFrame(next);
			});
			return () => {
				cancelAnimationFrame(frame);
				spring.stop();
			};
		}
		if (typeof card.showPopover === "function") {
			card.setAttribute("popover", "manual");
			try {
				card.showPopover();
			} catch {
				card.removeAttribute("popover");
			}
		}
		const { x, y, keys } = point.current;
		const back = x + width > innerWidth - EDGE && x - width >= EDGE;
		const up = y + height > innerHeight - EDGE && y - height >= EDGE;
		card.dataset.x = back ? "end" : "start";
		card.dataset.y = up ? "end" : "start";
		card.style.transformOrigin = `${back ? "100%" : "0"} ${up ? "100%" : "0"}`;
		card.style.left = `${Math.max(EDGE, Math.min(back ? x - width : x, innerWidth - EDGE - width))}px`;
		card.style.top = `${Math.max(EDGE, Math.min(up ? y - height : y, innerHeight - EDGE - height))}px`;
		springRef.current = {
			...spring,
			set(target, instant) {
				if (target === 0 && !leaving) held = Math.max(shown, .05);
				leaving = target === 0;
				if (leaving) spring.tune(900, 60);
				else spring.tune(600, 46);
				spring.set(target, instant);
			}
		};
		spring.set(1);
		(keys && card.querySelector(".lg-menu-item:not(:disabled)") || card).focus({ preventScroll: true });
		const opened = performance.now();
		const close = (restoreFocus = true) => {
			setPhase((now) => now === "open" ? "leaving" : now);
			if (restoreFocus && before.current instanceof HTMLElement) before.current.focus({ preventScroll: true });
		};
		const choose = (index) => {
			const item = latest.current.items[index];
			if (!item || item === "separator") return;
			close();
			item.onSelect?.();
		};
		const unlisten = listen(card, highlight, {
			choose,
			close: () => close()
		});
		const released = (event) => {
			if (event.button !== 2 || performance.now() - opened < 350) return;
			const row = event.target.closest(".lg-menu-item");
			if (row && !row.disabled) choose(Number(row.dataset.index));
		};
		const outside = (event) => {
			if (!(event.target instanceof Node && card.contains(event.target))) close(false);
		};
		const away = () => close(false);
		card.addEventListener("pointerup", released);
		document.addEventListener("pointerdown", outside, true);
		addEventListener("scroll", outside, true);
		addEventListener("resize", away);
		addEventListener("blur", away);
		return () => {
			spring.stop();
			unlisten();
			springRef.current = null;
			card.removeEventListener("pointerup", released);
			document.removeEventListener("pointerdown", outside, true);
			removeEventListener("scroll", outside, true);
			removeEventListener("resize", away);
			removeEventListener("blur", away);
		};
	}, [
		mounted,
		ahead,
		run
	]);
	useEffect(() => {
		if (phase === "leaving") springRef.current?.set(0);
	}, [phase]);
	return /* @__PURE__ */ jsxs("div", {
		...props,
		ref: areaRef,
		className: cx("lg-context-menu", className),
		onContextMenu: asked,
		children: [children, mounted && createPortal(/* @__PURE__ */ jsxs("div", {
			ref: cardRef,
			role: "menu",
			tabIndex: -1,
			"aria-label": label,
			"aria-hidden": ahead || void 0,
			className: "lg-menu-card lg-context-menu-card",
			"data-phase": phase,
			"data-lg-extent": "",
			style: ahead ? void 0 : {
				left: point.current.x,
				top: point.current.y
			},
			"data-theme": areaRef.current?.closest("[data-theme]")?.getAttribute("data-theme") ?? void 0,
			children: [/* @__PURE__ */ jsx(Surface, { at: surfaceRef }), /* @__PURE__ */ jsx("div", {
				ref: contentRef,
				role: "none",
				className: "lg-menu-content",
				children: /* @__PURE__ */ jsx(Rows, {
					items,
					plate: plateRef
				})
			})]
		}, run), areaRef.current?.closest("dialog") ?? document.body)]
	});
});
// src/internal/modal.ts
let locks = 0;
let unlock = () => {};
/** Stops the page scrolling until the function it returns is called. */
function lock() {
	if (!locks++) {
		const root = document.documentElement;
		const body = document.body;
		const { overflow, paddingRight } = root.style;
		const gutter = window.innerWidth - root.clientWidth;
		const [left, top] = [window.scrollX, window.scrollY];
		root.style.overflow = "hidden";
		if (gutter > 0) root.style.paddingRight = `${parseFloat(getComputedStyle(root).paddingRight) + gutter}px`;
		const jumped = window.scrollX !== left || window.scrollY !== top;
		if (jumped) {
			body.scrollLeft = left;
			body.scrollTop = top;
		}
		unlock = () => {
			root.style.overflow = overflow;
			root.style.paddingRight = paddingRight;
			if (jumped) window.scrollTo({
				left,
				top,
				behavior: "instant"
			});
		};
	}
	return () => {
		if (!--locks) unlock();
	};
}
/**
* A sheet's or dialog's first opening is drawn ahead, as a first lift is (see
* segments.tsx): while the page is idle its glass comes into view once, empty
* and where it can't be seen or reached, so a browser has what it takes to
* draw it before it's asked for. Returns whether that's under way, and what
* to call once it's drawn. `shown` is whether the real one is in the page.
*/
function useAhead(dialog, shown, name) {
	const [ahead, setAhead] = useState(false);
	const done = useRef(null);
	const busy = useRef(shown);
	busy.current = shown;
	useEffect(() => rehearsing((finish) => {
		const parent = dialog.current.parentElement;
		if (quiet() || busy.current || !parent || unseen(parent)) return finish();
		done.current = finish;
		setAhead(true);
	}, () => {
		done.current = null;
		setAhead(false);
	}, () => `${name}|${dialog.current.className}|${dialog.current.closest("[data-theme]")?.dataset.theme ?? ""}`, dialog.current?.parentElement), [dialog, name]);
	useEffect(() => {
		if (!shown || !done.current) return;
		done.current();
		done.current = null;
		setAhead(false);
	}, [shown]);
	const drawn = useCallback(() => {
		setAhead(false);
		done.current?.(true);
		done.current = null;
	}, []);
	return [ahead && !shown, drawn];
}
/** Shows a closed dialog where it can't be seen or reached, until the function it returns is called. */
function hide(root) {
	root.dataset.ahead = "";
	root.inert = true;
	root.setAttribute("aria-hidden", "true");
	return () => {
		delete root.dataset.ahead;
		root.inert = false;
		root.removeAttribute("aria-hidden");
	};
}
// src/dialog.tsx
function Card({ dialog, latest, ahead, open, className, children }) {
	const cardRef = useRef(null);
	const scrimRef = useRef(null);
	const shown = useRef(null);
	useLayoutEffect(() => {
		const root = cardRef.current.closest("dialog");
		if (!ahead && !root.open) root.toggleAttribute("data-over", root.ownerDocument.querySelector("dialog.lg-dialog[open]") != null);
	}, []);
	useRefraction(cardRef);
	useEffect(() => {
		const root = dialog.current;
		const card = cardRef.current;
		const scrim = scrimRef.current;
		if (!ahead && !root.open) root.showModal();
		let leaving = false;
		let gone = false;
		const spring = createSpring(0, 520, 42, (value) => {
			const t = Math.min(1, Math.max(0, value));
			card.style.opacity = String(Math.min(1, t / .6));
			card.style.transform = value === 1 ? "" : `scale(${.92 + .08 * value})`;
			scrim.style.opacity = String(t);
			if (leaving && value < .02 && !gone) {
				gone = true;
				if (root.open) root.close();
				latest.current.left();
			}
		});
		if (ahead) {
			const show = hide(root);
			let step = 0;
			let frame = requestAnimationFrame(function next() {
				if (step === 20) return latest.current.drawn();
				spring.set(++step / 20, true);
				frame = requestAnimationFrame(next);
			});
			return () => {
				cancelAnimationFrame(frame);
				spring.stop();
				show();
			};
		}
		const release = lock();
		shown.current = (now) => {
			leaving = !now;
			if (leaving) spring.tune(900, 60);
			else spring.tune(520, 42);
			spring.set(now ? 1 : 0);
		};
		spring.paint();
		shown.current(latest.current.open);
		const cancel = (event) => {
			event.preventDefault();
			if (latest.current.dismissible && latest.current.open) latest.current.ask(false);
		};
		const shut = () => {
			if (gone || root.open) return;
			gone = true;
			if (latest.current.open) latest.current.ask(false);
			latest.current.left();
		};
		const outside = () => latest.current.dismissible && latest.current.open && latest.current.ask(false);
		root.addEventListener("cancel", cancel);
		root.addEventListener("close", shut);
		scrim.addEventListener("click", outside);
		return () => {
			shown.current = null;
			gone = true;
			spring.stop();
			root.removeEventListener("cancel", cancel);
			root.removeEventListener("close", shut);
			scrim.removeEventListener("click", outside);
			release();
			if (root.open) root.close();
		};
	}, [
		dialog,
		latest,
		ahead
	]);
	useEffect(() => shown.current?.(open), [open]);
	return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx("div", {
		ref: scrimRef,
		className: "lg-dialog-scrim"
	}), /* @__PURE__ */ jsx("div", {
		ref: cardRef,
		className: cx("lg-glass lg-dialog-card", className),
		children
	})] });
}
/**
* A card of glass in the middle of the window that asks or says one thing,
* as a macOS alert does, and holds the page until it's answered.
*/
const Dialog = /* @__PURE__ */ forwardRef(function Dialog({ open: controlled, defaultOpen = false, onOpenChange, title, description, actions, dismissible = true, children, className, ...props }, forwardedRef) {
	const ref = useRef(null);
	useImperativeHandle(forwardedRef, () => ref.current);
	const id = useId();
	const [own, setOwn] = useState(defaultOpen);
	const open = controlled ?? own;
	const [shown, setShown] = useState(open);
	if (open && !shown) setShown(true);
	const [ahead, drawn] = useAhead(ref, shown, "dialog");
	const latest = useRef(null);
	latest.current = {
		open,
		dismissible,
		ask(next) {
			if (controlled === void 0) setOwn(next);
			onOpenChange?.(next);
		},
		left: () => setShown(false),
		drawn
	};
	return /* @__PURE__ */ jsxs("dialog", {
		ref,
		role: dismissible ? void 0 : "alertdialog",
		"aria-labelledby": title == null ? void 0 : `${id}-title`,
		"aria-describedby": description == null ? void 0 : `${id}-description`,
		className: cx("lg-dialog", className),
		...props,
		children: [ahead && /* @__PURE__ */ jsx(Card, {
			dialog: ref,
			latest,
			ahead: true,
			open: false,
			children: null
		}, "ahead"), shown && /* @__PURE__ */ jsxs(Card, {
			dialog: ref,
			latest,
			ahead: false,
			open,
			children: [
				title != null && /* @__PURE__ */ jsx("h2", {
					id: `${id}-title`,
					className: "lg-dialog-title",
					children: title
				}),
				description != null && /* @__PURE__ */ jsx("p", {
					id: `${id}-description`,
					className: "lg-dialog-description",
					children: description
				}),
				children,
				actions != null && /* @__PURE__ */ jsx("div", {
					className: "lg-dialog-actions",
					children: actions
				})
			]
		}, "shown")]
	});
});
// src/glass.tsx
/**
* The material itself, as SwiftUI's `glassEffect`: a surface that bends,
* frosts and lights what's behind it, in the shape its border radius gives it.
*/
const Glass = /* @__PURE__ */ forwardRef(function Glass({ variant, interactive = false, tint, className, style, ...props }, forwardedRef) {
	const ref = useRef(null);
	useImperativeHandle(forwardedRef, () => ref.current);
	usePress(ref, interactive);
	useRefraction(ref);
	return /* @__PURE__ */ jsx("div", {
		ref,
		className: cx("lg-glass", className),
		"data-variant": variant,
		"data-interactive": interactive ? "" : void 0,
		"data-tint": tint ? "" : void 0,
		style: tint ? {
			...style,
			"--lg-tint": tint
		} : style,
		...props
	});
});
// src/menu.tsx
const STEPS$3 = 20;
const LIT = 16;
const clamp$2 = (value) => Math.min(1, Math.max(0, value));
const FALL = [
	0,
	.02,
	.07,
	.13,
	.21,
	.3,
	.38,
	.47,
	.56,
	.65,
	.73,
	.82,
	.89,
	.95,
	.99,
	1,
	.98,
	.92,
	.78,
	.5,
	0
];
const INSET = [
	0,
	.07,
	.24,
	.46,
	.69,
	.88,
	1,
	.98,
	.89,
	.8,
	.72,
	.64,
	.57,
	.52,
	.42,
	.31,
	.21,
	.1,
	0,
	0,
	0
];
const TILT = [
	0,
	.4,
	.8,
	4.5,
	9.5,
	11.1,
	10.1,
	8.4,
	6.8,
	4.9,
	2.9,
	1.9,
	1.1,
	.2,
	0,
	0,
	0,
	0,
	0,
	0,
	0
];
const LEAN = Math.max(...TILT);
const curve = (points, at) => {
	const index = Math.min(points.length - 2, Math.floor(at * (points.length - 1)));
	return points[index] + (points[index + 1] - points[index]) * (at * (points.length - 1) - index);
};
const ellipsis = /* @__PURE__ */ jsxs("svg", {
	viewBox: "0 0 16 16",
	fill: "currentColor",
	"aria-hidden": true,
	children: [
		/* @__PURE__ */ jsx("circle", {
			cx: "3",
			cy: "8",
			r: "1.4"
		}),
		/* @__PURE__ */ jsx("circle", {
			cx: "8",
			cy: "8",
			r: "1.4"
		}),
		/* @__PURE__ */ jsx("circle", {
			cx: "13",
			cy: "8",
			r: "1.4"
		})
	]
});
const Menu = /* @__PURE__ */ forwardRef(function Menu({ items, "aria-label": label, icon = ellipsis, align = "end", className, ...props }, ref) {
	const [phase, setPhase] = useState("closed");
	const triggerRef = useRef(null);
	const cardRef = useRef(null);
	const surfaceRef = useRef(null);
	const glyphRef = useRef(null);
	const contentRef = useRef(null);
	const plateRef = useRef(null);
	const morphRef = useRef(null);
	const latest = useRef(items);
	const mounted = phase !== "closed";
	const ahead = phase === "ahead";
	useEffect(() => {
		latest.current = items;
	});
	const drawn = useRef(null);
	const phaseNow = useRef(phase);
	useEffect(() => {
		phaseNow.current = phase;
		if (ahead) return;
		drawn.current?.(true);
		drawn.current = null;
	});
	useEffect(() => rehearsing((done) => {
		if (quiet() || phaseNow.current !== "closed" || unseen(triggerRef.current)) return done();
		drawn.current = done;
		setPhase("ahead");
	}, () => setPhase((now) => now === "ahead" ? "closed" : now), () => `menu|${latest.current.length}|${kindOf(triggerRef.current)}`, triggerRef.current), []);
	useEffect(() => {
		if (phase === "open") morphRef.current?.set(1);
		if (phase === "leaving") morphRef.current?.set(0);
	}, [phase]);
	useEffect(() => {
		if (!mounted) return;
		const trigger = triggerRef.current;
		const card = cardRef.current;
		const surface = surfaceRef.current;
		const glyph = glyphRef.current;
		const content = contentRef.current;
		const plate = plateRef.current;
		const from = {
			width: trigger.offsetWidth,
			height: trigger.offsetHeight
		};
		const to = {
			width: card.offsetWidth,
			height: card.offsetHeight
		};
		const radius = parseFloat(getComputedStyle(card).borderTopLeftRadius);
		const trailing = card.dataset.align !== "start" !== (getComputedStyle(card).direction === "rtl");
		card.dataset.held = trailing ? "end" : "start";
		const up = !ahead && rises(trigger, to.height);
		card.dataset.side = up ? "top" : "bottom";
		const side = (trailing ? 1 : -1) * (up ? -1 : 1);
		const drop = Math.min(1.85 * from.height, .3 * Math.max(0, to.height - from.height));
		content.style.transformOrigin = "0 0";
		glyph.style.width = `${from.width}px`;
		glyph.style.height = `${from.height}px`;
		let leaving = false;
		const shape = createSpring(0, 600, 46, (value) => {
			const t = clamp$2(value);
			const settled = t === 1;
			const dip = t < .4 ? Math.sin(Math.PI * t / .4) ** 2 : 0;
			const grown = clamp$2((t - .27) / .73) ** 1.45;
			const width = from.width * (1 - .32 * dip) + (to.width - from.width) * grown;
			const fall = drop * curve(FALL, t);
			const tall = Math.min(width * (1 + .45 * clamp$2(t / .18) * clamp$2((.9 - t) / .4)), to.height - fall);
			const height = Math.max(from.height * (1 - .2 * dip) + (to.height - from.height) * grown, tall);
			const left = trailing ? to.width - width - .41 * from.width * curve(INSET, t) : .41 * from.width * curve(INSET, t);
			const top = up ? to.height - fall - height : fall;
			const lean = side * curve(TILT, t);
			const round = Math.min(width, height) / 2;
			const corner = round + (radius - round) * clamp$2((t - .9) / .09) ** 2;
			const egg = curve(TILT, t) / LEAN;
			const head = corner + ((up ? .38 : .62) * height - corner) * egg;
			const foot = corner + ((up ? .62 : .38) * height - corner) * egg;
			const corners = (by) => `${corner / by}px / ${head / by}px ${head / by}px ${foot / by}px ${foot / by}px`;
			const x = left + width / 2;
			const y = top + height / 2;
			if (settled || t === 0) delete card.dataset.morphing;
			else card.dataset.morphing = "";
			surface.style.width = settled ? "" : `${width}px`;
			surface.style.height = settled ? "" : `${height}px`;
			surface.style.transform = settled ? "" : `translate(${left - (trailing ? to.width - width : 0)}px, ${top}px) rotate(${lean}deg)`;
			surface.style.borderRadius = settled ? "" : corners(1);
			surface.style.setProperty("--lg-landed", settled ? "" : String(clamp$2((t - .9) / .09) ** 2));
			surface.style.opacity = String(clamp$2(t / .08));
			trigger.style.opacity = t === 0 || ahead ? "" : String(1 - clamp$2(t / .08));
			glyph.style.opacity = String(1 - clamp$2((t - .06) / .16));
			glyph.style.transform = `translate(${x - (trailing ? to.width - from.width / 2 : from.width / 2)}px, ${y - from.height / 2}px) rotate(${lean}deg) scale(${width / from.width})`;
			glyph.style.filter = t === 0 ? "" : `blur(${5 * clamp$2(t / .2)}px)`;
			const scale = to.width ? Math.min(1, 1.3 * width / to.width) : 1;
			const across = left + (width - to.width * scale) / 2;
			content.style.opacity = String(leaving ? clamp$2((t - .55) / .45) : clamp$2((t - .3) / .4));
			const start = up ? top + height - to.height * scale : top;
			const hidden = Math.max(0, to.height - height / scale);
			content.style.transform = settled ? "" : `translate(${x}px, ${y}px) rotate(${lean}deg) translate(${across - x}px, ${start - y}px) scale(${scale})`;
			content.style.filter = settled || t < .3 ? "" : `blur(${6 * (1 - grown)}px)`;
			content.style.clipPath = settled ? "" : `inset(${up ? hidden : 0}px ${to.width - (left + width - across) / scale}px ${up ? 0 : hidden}px ${(left - across) / scale}px round ${corners(scale)})`;
			if (leaving && value <= 0) setPhase("closed");
		});
		const morph = {
			...shape,
			set(target, instant) {
				leaving = target === 0;
				if (leaving) shape.tune(121, 15.4);
				else shape.tune(600, 46);
				shape.set(target, instant);
			}
		};
		shape.paint();
		const highlight = plateOf(card, plate);
		if (ahead) {
			card.inert = true;
			const row = card.querySelector(".lg-menu-item:not(:disabled)");
			let step = 0;
			let frame = requestAnimationFrame(function next() {
				if (step === 36) return setPhase((now) => now === "ahead" ? "closed" : now);
				if (++step === 21) highlight(row);
				shape.set(step > STEPS$3 ? 1 - .4 * (36 - step) / LIT : step / STEPS$3, true);
				frame = requestAnimationFrame(next);
			});
			return () => {
				cancelAnimationFrame(frame);
				shape.stop();
				card.inert = false;
			};
		}
		morphRef.current = morph;
		morph.set(1);
		card.querySelector(".lg-menu-item:not(:disabled)")?.focus({ preventScroll: true });
		const close = (restoreFocus = true) => {
			setPhase("leaving");
			if (restoreFocus) triggerRef.current?.focus({ preventScroll: true });
		};
		const unlisten = listen(card, highlight, {
			choose(index) {
				const item = latest.current[index];
				if (!item || item === "separator") return;
				close();
				item.onSelect?.();
			},
			close
		});
		const outside = (event) => {
			const target = event.target;
			if (!card.contains(target) && !triggerRef.current?.contains(target)) close(false);
		};
		document.addEventListener("pointerdown", outside, true);
		return () => {
			shape.stop();
			unlisten();
			morphRef.current = null;
			trigger.style.opacity = "";
			document.removeEventListener("pointerdown", outside, true);
		};
	}, [mounted, ahead]);
	const open = phase === "open";
	return /* @__PURE__ */ jsxs("div", {
		ref,
		className: cx("lg-menu", className),
		...props,
		children: [/* @__PURE__ */ jsx(Button, {
			ref: triggerRef,
			icon,
			"aria-label": label,
			"aria-haspopup": "menu",
			"aria-expanded": open,
			onClick: () => setPhase(open ? "leaving" : "open")
		}), mounted ? /* @__PURE__ */ jsxs("div", {
			ref: cardRef,
			role: "menu",
			"aria-label": label,
			"aria-hidden": ahead || void 0,
			className: "lg-menu-card",
			"data-phase": phase,
			"data-lg-extent": "",
			"data-align": align,
			children: [
				/* @__PURE__ */ jsx(Surface, { at: surfaceRef }),
				/* @__PURE__ */ jsx("span", {
					ref: glyphRef,
					className: "lg-menu-glyph",
					"aria-hidden": true,
					children: icon
				}),
				/* @__PURE__ */ jsx("div", {
					ref: contentRef,
					role: "none",
					className: "lg-menu-content",
					children: /* @__PURE__ */ jsx(Rows, {
						items,
						plate: plateRef
					})
				})
			]
		}) : null]
	});
});
/** Whether a card this tall, falling from the trigger, would pass the window's foot or be cut off by what it's in, with more room above. */
function rises(trigger, height) {
	const at = trigger.getBoundingClientRect();
	let top = 0;
	let bottom = innerHeight;
	for (let around = trigger.parentElement; around; around = around.parentElement) {
		const flow = getComputedStyle(around).overflowY;
		if (!flow || flow === "visible") continue;
		const rect = around.getBoundingClientRect();
		top = Math.max(top, rect.top);
		bottom = Math.min(bottom, rect.bottom);
	}
	const below = bottom - at.top - height;
	const above = at.bottom - height - top;
	return below < 8 && above > below;
}
// src/internal/scroll.tsx
/** How far past the edge, in px, until the backdrop under it is as soft as it gets (WebKit). */
const REACH = 24;
/** The blur at the very top, as a standard deviation: this much of the band's depth, and never past the most. */
const PER = .25;
const MOST = 12;
const STAGES = [
	[.15, 1],
	[.34, .8],
	[.6, .6],
	[1, .4]
];
const ramps = /* @__PURE__ */ new Map();
/** `up` is the same turned over, for a band at the foot. */
function ramp(end, up = false) {
	const key = up ? -end : end;
	let url = ramps.get(key);
	if (url === void 0) {
		const canvas = document.createElement("canvas");
		canvas.width = 1;
		canvas.height = 64;
		const context = canvas.getContext("2d");
		if (!context) return "";
		const fade = up ? context.createLinearGradient(0, canvas.height, 0, 0) : context.createLinearGradient(0, 0, 0, canvas.height);
		fade.addColorStop(Math.max(0, end - .4), "#000");
		fade.addColorStop(end, "transparent");
		context.fillStyle = fade;
		context.fillRect(0, 0, 1, canvas.height);
		url = canvas.toDataURL();
		ramps.set(key, url);
	}
	return url;
}
let made = 0;
function soften(id, foot = false) {
	const filter = svg("filter", {
		id,
		x: 0,
		y: 0,
		width: "100%",
		height: "100%",
		"color-interpolation-filters": "sRGB"
	});
	const band = (from, up) => {
		const name = up ? "foot" : "";
		const parts = [];
		const blurs = [];
		const boxed = (kind, attributes) => {
			const part = svg(kind, {
				x: 0,
				y: 0,
				...attributes
			});
			parts.push(part);
			return part;
		};
		let last = "SourceGraphic";
		STAGES.forEach(([, end], at) => {
			const blur = boxed("feGaussianBlur", {
				in: "SourceGraphic",
				stdDeviation: 0,
				result: `${name}blurred${at}`
			});
			blurs.push(blur);
			filter.append(boxed("feImage", {
				href: ramp(end, up),
				preserveAspectRatio: "none",
				result: `${name}ramp${at}`
			}), blur, boxed("feComposite", {
				in: `${name}blurred${at}`,
				in2: `${name}ramp${at}`,
				operator: "in",
				result: `${name}more${at}`
			}), boxed("feComposite", {
				in: last,
				in2: `${name}ramp${at}`,
				operator: "out",
				result: `${name}less${at}`
			}), boxed("feComposite", {
				in: `${name}more${at}`,
				in2: `${name}less${at}`,
				operator: "arithmetic",
				k1: 0,
				k2: 1,
				k3: 1,
				k4: 0,
				result: `${name}soft${at}`
			}));
			last = `${name}soft${at}`;
		});
		filter.append(boxed("feFlood", {
			"flood-color": "#000",
			result: `${name}band`
		}), svg("feComposite", {
			in: from,
			in2: `${name}band`,
			operator: "out",
			result: `${name}sharp`
		}), svg("feComposite", {
			in: last,
			in2: `${name}sharp`,
			operator: "arithmetic",
			k1: 0,
			k2: 1,
			k3: 1,
			k4: 0,
			result: `${name}done`
		}));
		return (depth, width, y) => {
			for (const part of parts) {
				part.setAttribute("y", String(y));
				part.setAttribute("width", String(width));
				part.setAttribute("height", String(depth));
			}
			const most = Math.min(MOST, depth * PER);
			blurs.forEach((blur, at) => blur.setAttribute("stdDeviation", String(Math.round(most * STAGES[at][0] * 100) / 100)));
		};
	};
	const top = band("SourceGraphic", false);
	const bottom = foot ? band("done", true) : void 0;
	return {
		filter,
		fit(depth, width, under = 0, height = 0) {
			top(depth, width, 0);
			bottom?.(under, width, Math.max(0, height - under));
		}
	};
}
/**
* Softens what a scroll view holds as it passes under what lies over its
* top, and keeps its scroller clear of that: blurred and faded more the
* nearer the top it is, and by nothing at the foot of what lies over it,
* with no line where it ends, as macOS and iOS draw it. Under a `bar` that's
* down the bar's depth, and with a `foot` the same is done under what lies
* over its bottom. Rendered after the view, inside the `.lg-scroll` around
* it.
*/
function ScrollEdges({ view, bar = false, foot = false }) {
	useEffect(() => {
		const element = view.current;
		const around = element?.parentElement;
		const edge = around?.querySelector(":scope > .lg-scroll-edge");
		const below = foot ? around?.querySelector(":scope > .lg-scroll-edge[data-foot]") : null;
		const scroller = around?.querySelector(":scope > .lg-scroller");
		const length = scroller?.firstElementChild;
		if (!element || !around || !edge || !scroller || !length) return;
		const within = boxUnits() ? void 0 : soften(`lg-scroll-${++made}`, foot);
		if (within) container().append(within.filter);
		let state = "";
		let under = "";
		let over = "";
		let most = 0;
		let by = 1;
		const follow = () => {
			const to = element.scrollTop / by;
			if (Math.abs(scroller.scrollTop - to) >= 1) scroller.scrollTop = to;
		};
		const lead = () => {
			const to = scroller.scrollTop * by;
			if (Math.abs(element.scrollTop - to) > by + .5) element.scrollTop = to;
		};
		const scrolled = () => {
			const top = element.scrollTop;
			const next = within ? String(top >= 1) : String(Math.round(Math.min(1, Math.max(0, top / REACH)) * 100) / 100);
			if (next !== under) {
				under = next;
				if (!within) around.style.setProperty("--lg-edge-top", next);
				if (top >= 1 || !within && top > 0) around.dataset.under = "";
				else delete around.dataset.under;
			}
			if (below && !within) {
				const left = most - top;
				const rest = String(Math.round(Math.min(1, Math.max(0, left / REACH)) * 100) / 100);
				if (rest !== over) {
					over = rest;
					around.style.setProperty("--lg-edge-bottom", rest);
					if (left > 0) around.dataset.over = "";
					else delete around.dataset.over;
				}
			}
			follow();
		};
		const read = () => {
			const scrolls = element.scrollHeight > element.clientHeight + 1 && /auto|scroll/.test(getComputedStyle(element).overflowY);
			const band = scrolls ? parseFloat(getComputedStyle(edge).height) || 0 : 0;
			const beneath = scrolls && below ? parseFloat(getComputedStyle(below).height) || 0 : 0;
			const width = around.clientWidth;
			const next = scrolls ? `${band} ${beneath} ${width} ${element.scrollHeight} ${element.clientHeight}` : "";
			if (next === state) return;
			state = next;
			if (scrolls) {
				const soften = within ? "filter" : "backdrop";
				if (around.dataset.soften !== soften) around.dataset.soften = soften;
				const gutter = `${scroller.offsetWidth - scroller.clientWidth}px`;
				if (around.style.getPropertyValue("--lg-scroll-gutter") !== gutter) around.style.setProperty("--lg-scroll-gutter", gutter);
				const tall = `${scroller.clientHeight * element.scrollHeight / element.clientHeight}px`;
				if (length.style.height !== tall) length.style.height = tall;
				by = (element.scrollHeight - element.clientHeight) / (scroller.scrollHeight - scroller.clientHeight || 1) || 1;
				most = element.scrollHeight - element.clientHeight;
				over = "";
				scrolled();
			} else delete around.dataset.soften;
			if (!within) return;
			if (band > 0) {
				within.fit(band, width, beneath, around.clientHeight);
				around.style.filter = `url(#${within.filter.id})`;
			} else around.style.removeProperty("filter");
		};
		read();
		scrolled();
		element.addEventListener("scroll", scrolled, { passive: true });
		scroller.addEventListener("scroll", lead, { passive: true });
		const sized = typeof ResizeObserver === "undefined" ? void 0 : new ResizeObserver(read);
		const watch = () => {
			if (!sized) return;
			sized.disconnect();
			sized.observe(element);
			for (const child of element.children) sized.observe(child);
		};
		watch();
		const changed = sized && typeof MutationObserver !== "undefined" ? new MutationObserver(watch) : void 0;
		changed?.observe(element, { childList: true });
		const freed = typeof MutationObserver !== "undefined" ? new MutationObserver(read) : void 0;
		if (around.parentElement) freed?.observe(around.parentElement, {
			attributes: true,
			attributeFilter: ["data-top"]
		});
		return () => {
			element.removeEventListener("scroll", scrolled);
			scroller.removeEventListener("scroll", lead);
			sized?.disconnect();
			changed?.disconnect();
			freed?.disconnect();
			within?.filter.remove();
			around.style.removeProperty("--lg-edge-top");
			around.style.removeProperty("--lg-edge-bottom");
			around.style.removeProperty("--lg-scroll-gutter");
			around.style.removeProperty("filter");
			delete around.dataset.soften;
			delete around.dataset.under;
			delete around.dataset.over;
		};
	}, [
		view,
		bar,
		foot
	]);
	return /* @__PURE__ */ jsxs(Fragment, { children: [
		/* @__PURE__ */ jsxs("div", {
			className: "lg-scroll-edge",
			"data-bar": bar ? "" : void 0,
			"aria-hidden": "true",
			children: [
				/* @__PURE__ */ jsx("i", {}),
				/* @__PURE__ */ jsx("i", {}),
				/* @__PURE__ */ jsx("i", {}),
				/* @__PURE__ */ jsx("i", {})
			]
		}),
		foot ? /* @__PURE__ */ jsxs("div", {
			className: "lg-scroll-edge",
			"data-foot": "",
			"aria-hidden": "true",
			children: [
				/* @__PURE__ */ jsx("i", {}),
				/* @__PURE__ */ jsx("i", {}),
				/* @__PURE__ */ jsx("i", {}),
				/* @__PURE__ */ jsx("i", {})
			]
		}) : null,
		/* @__PURE__ */ jsx("div", {
			className: "lg-scroller",
			"aria-hidden": "true",
			tabIndex: -1,
			children: /* @__PURE__ */ jsx("i", {})
		})
	] });
}
// src/modal.tsx
const ModalContext = /* @__PURE__ */ createContext(null);
function useModal(part) {
	const modal = useContext(ModalContext);
	if (!modal) throw new Error(`${part} must be inside a Modal`);
	return modal;
}
/** The bar across its top, which what it holds scrolls under: a `ModalTitle`, a `ModalClose`, a `ModalAction`. */
const ModalHeader = /* @__PURE__ */ forwardRef(function ModalHeader({ className, ...props }, ref) {
	return /* @__PURE__ */ jsx("div", {
		ref,
		className: cx("lg-sheet-bar lg-modal-bar", className),
		...props
	});
});
/** What it's for, in the middle of its header. Names the modal. */
const ModalTitle = /* @__PURE__ */ forwardRef(function ModalTitle({ className, ...props }, ref) {
	const modal = useModal("ModalTitle");
	return /* @__PURE__ */ jsx("h2", {
		ref,
		id: modal.title,
		className: cx("lg-sheet-title", className),
		...props
	});
});
/** What sits in its header's far corner, as a Done button does. A close button beside it takes the other corner. */
const ModalAction = /* @__PURE__ */ forwardRef(function ModalAction({ className, ...props }, ref) {
	return /* @__PURE__ */ jsx("div", {
		ref,
		className: cx("lg-sheet-action", className),
		...props
	});
});
/** A button that closes it. With nothing in it, the cross for its header's corner; with a label, a button as any other. */
const ModalClose = /* @__PURE__ */ forwardRef(function ModalClose({ className, children, icon, onClick, ...props }, ref) {
	const modal = useModal("ModalClose");
	const cross = children == null && icon == null;
	return /* @__PURE__ */ jsx(Button, {
		ref,
		className: cx(cross && "lg-sheet-close", className),
		"aria-label": cross ? "Close" : void 0,
		icon: cross ? /* @__PURE__ */ jsx("svg", {
			viewBox: "0 0 16 16",
			width: "16",
			height: "16",
			fill: "none",
			stroke: "currentColor",
			strokeWidth: "1.75",
			strokeLinecap: "round",
			"aria-hidden": "true",
			children: /* @__PURE__ */ jsx("path", { d: "M3.5 3.5l9 9M12.5 3.5l-9 9" })
		}) : icon,
		onClick: (event) => {
			onClick?.(event);
			if (!event.defaultPrevented) modal.close();
		},
		...props,
		children
	});
});
/** What it holds, which scrolls under its header when it's taller than the window. */
const ModalBody = /* @__PURE__ */ forwardRef(function ModalBody({ className, ...props }, ref) {
	const modal = useModal("ModalBody");
	useImperativeHandle(ref, () => modal.body.current);
	return /* @__PURE__ */ jsxs("div", {
		className: "lg-scroll lg-modal-scroll",
		children: [/* @__PURE__ */ jsx("div", {
			ref: modal.body,
			className: cx("lg-modal-body", className),
			...props
		}), /* @__PURE__ */ jsx(ScrollEdges, {
			view: modal.body,
			bar: modal.bar
		})]
	});
});
/** The buttons along its bottom edge, the one to press last. */
const ModalFooter = /* @__PURE__ */ forwardRef(function ModalFooter({ className, ...props }, ref) {
	return /* @__PURE__ */ jsx("div", {
		ref,
		className: cx("lg-modal-footer", className),
		...props
	});
});
const part$1 = (node, type) => isValidElement(node) && node.type === type;
/**
* A panel of glass in the middle of the window for whatever a page needs to
* ask for at length, as a form: it holds the page until it's closed, and
* what it holds scrolls when it's taller than the window.
*/
const Modal = /* @__PURE__ */ Object.assign(forwardRef(function Modal({ open: controlled, defaultOpen = false, onOpenChange, title, closeButton = true, action, footer, dismissible = true, size, children, className, ...props }, forwardedRef) {
	const ref = useRef(null);
	const bodyRef = useRef(null);
	useImperativeHandle(forwardedRef, () => ref.current);
	const id = useId();
	const [own, setOwn] = useState(defaultOpen);
	const open = controlled ?? own;
	const [shown, setShown] = useState(open);
	if (open && !shown) setShown(true);
	const [ahead, drawn] = useAhead(ref, shown, "modal");
	const latest = useRef(null);
	latest.current = {
		open,
		dismissible,
		ask(next) {
			if (controlled === void 0) setOwn(next);
			onOpenChange?.(next);
		},
		left: () => setShown(false),
		drawn
	};
	const held = Children.toArray(children);
	const header = held.find((node) => part$1(node, ModalHeader)) ?? (title != null || closeButton || action != null ? /* @__PURE__ */ jsxs(ModalHeader, { children: [
		title != null && /* @__PURE__ */ jsx(ModalTitle, { children: title }),
		closeButton && /* @__PURE__ */ jsx(ModalClose, { "data-side": action != null ? "near" : "far" }),
		action != null && /* @__PURE__ */ jsx(ModalAction, { children: action })
	] }) : null);
	const foot = held.find((node) => part$1(node, ModalFooter)) ?? (footer != null ? /* @__PURE__ */ jsx(ModalFooter, { children: footer }) : null);
	const body = held.find((node) => part$1(node, ModalBody)) ?? /* @__PURE__ */ jsx(ModalBody, { children: held.filter((node) => !part$1(node, ModalHeader) && !part$1(node, ModalFooter)) });
	const named = part$1(header, ModalHeader) && Children.toArray(header.props.children).some((node) => part$1(node, ModalTitle));
	const within = {
		title: `${id}-title`,
		body: bodyRef,
		bar: header != null,
		close: () => latest.current.open && latest.current.ask(false)
	};
	return /* @__PURE__ */ jsxs("dialog", {
		ref,
		"aria-labelledby": !named || props["aria-label"] != null ? void 0 : within.title,
		className: cx("lg-dialog lg-modal", className),
		"data-size": size,
		...props,
		children: [ahead && /* @__PURE__ */ jsx(Card, {
			dialog: ref,
			latest,
			ahead: true,
			open: false,
			className: "lg-modal-card",
			children: /* @__PURE__ */ jsx("span", {
				className: "lg-ahead-thumb",
				"aria-hidden": "true"
			})
		}, "ahead"), shown && /* @__PURE__ */ jsx(Card, {
			dialog: ref,
			latest,
			ahead: false,
			open,
			className: "lg-modal-card",
			children: /* @__PURE__ */ jsxs(ModalContext.Provider, {
				value: within,
				children: [
					body,
					foot,
					header
				]
			})
		}, "shown")]
	});
}), {
	Header: ModalHeader,
	Title: ModalTitle,
	Action: ModalAction,
	Close: ModalClose,
	Body: ModalBody,
	Footer: ModalFooter
});
// src/progress.tsx
/** A bar that fills as something gets done, as a macOS progress bar. */
const Progress = /* @__PURE__ */ forwardRef(function Progress({ value, max = 1, className, style, ...props }, ref) {
	const done = value == null ? void 0 : Math.min(1, Math.max(0, max > 0 ? value / max : 0));
	return /* @__PURE__ */ jsx("div", {
		ref,
		role: "progressbar",
		"aria-valuemin": 0,
		"aria-valuemax": max,
		"aria-valuenow": value == null ? void 0 : Math.min(max, Math.max(0, value)),
		className: cx("lg-progress", className),
		"data-indeterminate": done === void 0 ? "" : void 0,
		style: done === void 0 ? style : {
			...style,
			"--lg-progress": done
		},
		...props,
		children: /* @__PURE__ */ jsx("span", { className: "lg-progress-fill" })
	});
});
// src/radio-group.tsx
/** A choice of one from a few, as macOS radio buttons. They're the browser's own, so the arrows move the choice and a form submits it. */
const RadioGroup = /* @__PURE__ */ forwardRef(function RadioGroup({ items, value: controlled, defaultValue = null, onValueChange, name, disabled, orientation = "vertical", className, ...props }, ref) {
	const own = useId();
	const [value, setValue] = useControllable(controlled, defaultValue, onValueChange);
	return /* @__PURE__ */ jsx("div", {
		ref,
		role: "radiogroup",
		"aria-orientation": orientation,
		className: cx("lg-radio-group", className),
		"data-orientation": orientation,
		...props,
		children: items.map((item) => /* @__PURE__ */ jsxs("label", {
			className: "lg-radio",
			"data-disabled": disabled || item.disabled ? "" : void 0,
			children: [/* @__PURE__ */ jsx("input", {
				type: "radio",
				name: name ?? own,
				value: item.value,
				checked: item.value === value,
				disabled: disabled || item.disabled,
				onChange: () => setValue(item.value)
			}), /* @__PURE__ */ jsx("span", { children: item.label })]
		}, item.value))
	});
});
// src/scroll-area.tsx
/**
* A view that scrolls under a bar, as a window's content does under its
* toolbar on macOS: what passes behind the bar is blurred and faded down to
* a line at the bar's foot, and the scroller starts below it. `className`
* and `style` size the area; everything else, and the ref, is the view's
* that scrolls.
*/
const ScrollArea = forwardRef(function ScrollArea({ bar, foot, className, style, children, ...props }, ref) {
	const view = useRef(null);
	useImperativeHandle(ref, () => view.current, []);
	const length = (value) => typeof value === "number" ? `${value}px` : value;
	const depth = {
		...bar == null ? void 0 : { "--lg-edge-top-size": length(bar) },
		...foot == null ? void 0 : { "--lg-edge-bottom-size": length(foot) }
	};
	return /* @__PURE__ */ jsxs("div", {
		className: cx("lg-scroll lg-scroll-area", className),
		"data-bar": bar == null ? void 0 : "",
		"data-foot": foot == null ? void 0 : "",
		style: {
			...depth,
			...style
		},
		children: [/* @__PURE__ */ jsx("div", {
			...props,
			ref: view,
			className: "lg-scroll-view",
			children
		}), /* @__PURE__ */ jsx(ScrollEdges, {
			view,
			bar: bar != null,
			foot: foot != null
		})]
	});
});
// src/search-field.tsx
const magnifier = /* @__PURE__ */ jsxs("svg", {
	viewBox: "0 0 16 16",
	fill: "none",
	stroke: "currentColor",
	strokeWidth: 1.2,
	strokeLinecap: "round",
	"aria-hidden": true,
	children: [/* @__PURE__ */ jsx("circle", {
		cx: "7",
		cy: "7.25",
		r: "4.6"
	}), /* @__PURE__ */ jsx("path", { d: "m10.4 10.65 3.1 3.1" })]
});
/** An `Input` for searching: a magnifier icon, a "Search" placeholder and, once it has text, a button that clears it. */
const SearchField = /* @__PURE__ */ forwardRef(function SearchField({ icon = magnifier, placeholder = "Search", ...props }, ref) {
	return /* @__PURE__ */ jsx(Input, {
		ref,
		type: "search",
		icon,
		placeholder,
		...props
	});
});
const held = (at, moved) => moved || performance.now() - at >= 150;
// src/internal/segments.tsx
const clamp$1 = (value, min, max) => Math.min(max, Math.max(min, value));
const keys = [
	"ArrowLeft",
	"ArrowRight",
	"Home",
	"End"
];
const REST = [
	1024,
	58.9,
	676,
	47.8
];
const UNDER = .5;
const DRAG = [
	2500,
	94,
	576,
	44.2
];
const LENS$2 = {
	strength: .2,
	strengthProperty: "--lg-tab-bend",
	dispersion: 4,
	dispersionProperty: "--lg-tab-dispersion",
	depth: 4,
	dome: 0,
	splay: 1,
	ink: true,
	blur: 3,
	lightLifts: true
};
const SEGMENT_LENS = {
	strength: .3,
	strengthProperty: "--lg-segment-bend",
	dispersion: .1,
	depth: 2.5,
	dome: 0,
	splay: 1,
	lightLifts: true
};
function attach({ bar, glass, thumb, labels, lensed, lens, tint, row }, options, bendsBackdrop, select, ahead = true) {
	const tabs = [...labels.querySelectorAll(".lg-tab")];
	let slot = 0;
	let width = 0;
	let height = 0;
	let inset = 0;
	let padding = 0;
	let growX = 16;
	let growY = 12;
	let active = -1;
	let shown = false;
	let settleFrame = 0;
	let gesture = null;
	const state = {
		x: 0,
		lift: 0
	};
	const refraction = createLens(lens, lensed, options, labels);
	const backdrop = bendsBackdrop && refractsBackdrop() ? createBackdropLens(lens, options) : null;
	let lensing = false;
	const mark = () => bar.toggleAttribute("data-away", active < 0 || Math.abs(state.x - active * slot) > .5);
	const measure = () => {
		const style = getComputedStyle(bar);
		padding = parseFloat(style.paddingLeft) || 0;
		slot = (bar.clientWidth - padding - (parseFloat(style.paddingRight) || 0)) / tabs.length;
		inset = parseFloat(style.getPropertyValue("--lg-thumb-inset")) || 0;
		width = slot - 2 * inset;
		height = lens.offsetHeight;
		growX = parseFloat(style.getPropertyValue("--lg-lens-grow-x")) || 0;
		growY = parseFloat(style.getPropertyValue("--lg-lens-grow-y")) || 0;
	};
	const paint = () => {
		const { x, lift } = state;
		const sx = 1 + growX / width * lift;
		const sy = 1 + growY / height * lift;
		const transform = `translateX(${x}px) scale(${sx}, ${sy})`;
		lens.style.transform = tint.style.transform = transform;
		if (thumb) thumb.style.transform = transform;
		lens.style.setProperty("--lg-lift", String(clamp$1(lift, 0, 1)));
		lens.style.setProperty("--lg-lift-y", String(sy));
		row.style.transform = `scale(${1 / sx}, ${1 / sy}) translate(${-x + (sx - 1) * (inset + width / 2)}px, ${(sy - 1) * (inset + height / 2)}px)`;
		if (!gesture && lift < .01) delete bar.dataset.refracting;
		mark();
		if (lift > .01 !== lensing) {
			lensing = lift > .01;
			bar.toggleAttribute("data-lensing", lensing);
			refraction.setActive(lensing);
		}
		const amount = clamp$1(lift, 0, 1);
		const under = clamp$1((lift - UNDER) / .5, 0, 1);
		lens.style.setProperty("--lg-rest", String(clamp$1(1 - lift / UNDER, 0, 1)));
		lens.style.setProperty("--lg-under", String(under));
		bar.toggleAttribute("data-under", lift > UNDER);
		refraction.update(amount);
		backdrop?.update(under);
	};
	const x = createSpring(0, REST[0], REST[1], (value) => {
		state.x = value;
		paint();
	});
	const lift = createSpring(0, REST[2], REST[3], (value) => {
		state.lift = value;
		paint();
	});
	const move = (target, lifted, instant = false) => {
		const [slideStiffness, slideDamping, liftStiffness, liftDamping] = gesture ? DRAG : REST;
		x.tune(slideStiffness, slideDamping);
		lift.tune(liftStiffness, liftDamping);
		x.set(target, instant);
		lift.set(lifted ? 1 : 0, instant);
	};
	const settle = (instant = false) => {
		mark();
		if (gesture) return;
		const show = active >= 0;
		if (show) delete bar.dataset.hidden;
		else bar.dataset.hidden = "";
		if (show) move(active * slot, false, instant || !shown);
		shown = show;
	};
	const position = (event) => clamp$1(gesture.anchor + (event.clientX - gesture.x) / gesture.scale, 0, slot * (tabs.length - 1));
	const light = (event, box, scale) => {
		const x = (event.clientX - box.left) / scale;
		glass.style.setProperty("--lg-x", `${clamp$1(x / (box.width / scale) * 100, 0, 100)}%`);
		lens.style.setProperty("--lg-x", `${clamp$1((x - padding - inset - state.x) / width * 100, 0, 100)}%`);
	};
	const release = () => {
		const old = gesture;
		gesture = null;
		delete bar.dataset.lifted;
		delete lens.dataset.pressed;
		if (old && bar.hasPointerCapture(old.id)) bar.releasePointerCapture(old.id);
		return old;
	};
	let suppressClick = false;
	const fit = () => {
		measure();
		bar.toggleAttribute("data-light", parseFloat(getComputedStyle(lens).getPropertyValue("--lg-lens-shine")) < 0);
		backdrop?.refit();
	};
	const onPointerDown = (event) => {
		const tab = event.target.closest(".lg-tab");
		if (!event.isPrimary || event.button !== 0 || gesture || !tab) return;
		if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
		cancelAnimationFrame(settleFrame);
		settleFrame = 0;
		fit();
		const box = bar.getBoundingClientRect();
		gesture = {
			id: event.pointerId,
			x: event.clientX,
			anchor: tabs.indexOf(tab) * slot,
			moved: false,
			box,
			scale: bar.offsetWidth && box.width ? box.width / bar.offsetWidth : 1,
			at: performance.now()
		};
		suppressClick = false;
		bar.dataset.lifted = "";
		bar.dataset.refracting = "";
		delete bar.dataset.hidden;
		lens.dataset.pressed = "";
		light(event, box, gesture.scale);
		move(gesture.anchor, true, !shown);
		shown = true;
	};
	const onPointerMove = (event) => {
		if (event.pointerId !== gesture?.id) return;
		if (!gesture.moved && Math.abs(event.clientX - gesture.x) > 6) {
			gesture.moved = true;
			bar.setPointerCapture(event.pointerId);
		}
		if (gesture.moved) move(position(event), true);
		light(event, gesture.box, gesture.scale);
	};
	const onPointerEnd = (event) => {
		if (event.pointerId !== gesture?.id) return;
		if (event.type === "lostpointercapture" && event.target !== bar) return;
		const index = Math.round(position(event) / slot);
		const { moved, box } = release();
		const near = event.clientY >= box.top - 24 && event.clientY <= box.bottom + 24;
		if (event.type === "pointerup" && (moved || near)) {
			suppressClick = true;
			settleFrame = requestAnimationFrame(() => {
				settleFrame = 0;
				settle();
			});
			tabs[index]?.click();
		} else {
			suppressClick = moved;
			settle();
		}
	};
	const onTouchMove = (event) => {
		if (gesture && event.cancelable && held(gesture.at, gesture.moved)) event.preventDefault();
	};
	const onClick = (event) => {
		if (event.isTrusted && suppressClick && event.detail !== 0) {
			suppressClick = false;
			event.preventDefault();
			return;
		}
		const tab = event.target.closest(".lg-tab");
		if (!tab || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
		const index = tabs.indexOf(tab);
		if (tab instanceof HTMLAnchorElement) {
			active = index;
			settle();
		}
		select(index);
	};
	const onKeyDown = (event) => {
		const tab = event.target.closest(".lg-tab");
		if (!tab || tab instanceof HTMLAnchorElement || !keys.includes(event.key)) return;
		event.preventDefault();
		const current = tabs.indexOf(tab);
		const index = event.key === "Home" ? 0 : event.key === "End" ? tabs.length - 1 : (current + (event.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length;
		select(index);
		tabs[index]?.focus();
	};
	const reset = () => {
		cancelAnimationFrame(settleFrame);
		settleFrame = 0;
		release();
		settle(true);
	};
	const onVisibilityChange = () => {
		if (document.hidden) reset();
	};
	const observer = new ResizeObserver(() => {
		measure();
		if (!gesture) settle(true);
	});
	measure();
	bar.dataset.ready = "";
	bar.addEventListener("pointerdown", onPointerDown);
	window.addEventListener("pointermove", onPointerMove);
	window.addEventListener("pointerup", onPointerEnd);
	window.addEventListener("pointercancel", onPointerEnd);
	bar.addEventListener("lostpointercapture", onPointerEnd);
	bar.addEventListener("touchmove", onTouchMove, { passive: false });
	bar.addEventListener("click", onClick, true);
	bar.addEventListener("keydown", onKeyDown);
	document.addEventListener("visibilitychange", onVisibilityChange);
	window.addEventListener("blur", reset);
	observer.observe(bar);
	const ready = ahead ? rehearse$2(bar, options, bendsBackdrop, () => gesture ? -1 : active) : () => {};
	return {
		setActive(index) {
			cancelAnimationFrame(settleFrame);
			settleFrame = 0;
			active = index;
			settle();
		},
		hold(amount) {
			fit();
			bar.dataset.lifted = bar.dataset.refracting = lens.dataset.pressed = "";
			x.set((active + (active ? -amount : amount) / 2) * slot, true);
			lift.set(amount, true);
		},
		destroy() {
			ready();
			cancelAnimationFrame(settleFrame);
			x.stop();
			lift.stop();
			refraction.destroy();
			backdrop?.destroy();
			observer.disconnect();
			for (const key of [
				"ready",
				"hidden",
				"lifted",
				"refracting",
				"lensing",
				"away",
				"light",
				"under"
			]) delete bar.dataset[key];
			bar.removeEventListener("pointerdown", onPointerDown);
			window.removeEventListener("pointermove", onPointerMove);
			window.removeEventListener("pointerup", onPointerEnd);
			window.removeEventListener("pointercancel", onPointerEnd);
			bar.removeEventListener("lostpointercapture", onPointerEnd);
			bar.removeEventListener("touchmove", onTouchMove);
			bar.removeEventListener("click", onClick, true);
			bar.removeEventListener("keydown", onKeyDown);
			document.removeEventListener("visibilitychange", onVisibilityChange);
			window.removeEventListener("blur", reset);
		}
	};
}
const STEPS$2 = 20;
/**
* Draws a bar's first lift ahead of its first press, where it can't be seen.
* A browser readies what it draws a lift with on first drawing it, and a
* press waits while it does. So while the page is idle a copy of the bar, all
* but transparent and out of reach, lifts its selection once, a step each
* frame however long the frame takes, and is gone. Returns a function that
* calls it off.
*/
function rehearse$2(bar, options, bendsBackdrop, selected) {
	let copy = null;
	let instance = null;
	let unfit = () => {};
	let frame = 0;
	const end = () => {
		cancelAnimationFrame(frame);
		unfit();
		instance?.destroy();
		copy?.remove();
		instance = copy = null;
	};
	const run = (done) => {
		const index = selected();
		if (quiet() || index < 0 || unseen(bar)) return done();
		copy = understudy(bar);
		const part = (selector) => copy.querySelector(selector);
		unfit = refractSelection(part(".lg-tab-lens"), bendsBackdrop === false);
		instance = attach({
			bar: copy,
			glass: part(".lg-tab-bar-glass"),
			thumb: part(".lg-segmented-thumb"),
			labels: part(".lg-tab-labels"),
			lensed: part(".lg-tab-lensed"),
			lens: part(".lg-tab-lens"),
			tint: part(".lg-tab-tint"),
			row: part(".lg-tab-row")
		}, options, bendsBackdrop, () => {}, false);
		instance.setActive(index);
		let step = 0;
		frame = requestAnimationFrame(function next() {
			if (step === STEPS$2) {
				end();
				return done(true);
			}
			instance.hold(++step / STEPS$2);
			frame = requestAnimationFrame(next);
		});
	};
	return rehearsing(run, end, () => kindOf(bar, bar.querySelector(".lg-tab-lens") ?? bar), bar);
}
function content(item) {
	if (item.icon === void 0) return /* @__PURE__ */ jsx("span", {
		className: "lg-tab-text",
		children: item.label
	});
	return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx("span", {
		className: "lg-tab-icon",
		"aria-hidden": true,
		children: item.icon
	}), /* @__PURE__ */ jsx("span", {
		className: "lg-tab-label",
		children: item.label
	})] });
}
/**
* A row of choices with one selected, under a selection that lifts into a
* lens while held: a tab bar's, over glass, or a segmented control's, a thumb
* on a track. Only TabBar and SegmentedControl use it.
*/
const Segments = /* @__PURE__ */ forwardRef(function Segments({ kind, items, value: valueProp, defaultValue = null, onValueChange, link: Link = "a", className, style, ...props }, forwardedRef) {
	const segmented = kind === "segmented";
	const barRef = useRef(null);
	useImperativeHandle(forwardedRef, () => barRef.current);
	const glassRef = useRef(null);
	const thumbRef = useRef(null);
	const labelsRef = useRef(null);
	const lensedRef = useRef(null);
	const lensRef = useRef(null);
	const tintRef = useRef(null);
	const rowRef = useRef(null);
	const controller = useRef(null);
	const [value, setValue] = useControllable(valueProp, defaultValue, onValueChange);
	const selected = items.findIndex((item) => item.value === value);
	const latest = useRef({
		items,
		selected,
		setValue
	});
	const signature = items.map((item) => item.value).join("\n");
	const navigation = !segmented && items.every((item) => item.href !== void 0);
	const icons = !segmented && items.some((item) => item.icon !== void 0);
	useRefraction(glassRef);
	useRefraction(lensRef, true, segmented);
	useEffect(() => {
		latest.current = {
			items,
			selected,
			setValue
		};
	});
	useEffect(() => {
		const instance = attach({
			bar: barRef.current,
			glass: glassRef.current,
			thumb: thumbRef.current,
			labels: labelsRef.current,
			lensed: lensedRef.current,
			lens: lensRef.current,
			tint: tintRef.current,
			row: rowRef.current
		}, segmented ? SEGMENT_LENS : LENS$2, !segmented, (index) => {
			const item = latest.current.items[index];
			if (item) latest.current.setValue(item.value);
		});
		instance.setActive(latest.current.selected);
		controller.current = instance;
		return () => {
			instance.destroy();
			controller.current = null;
		};
	}, [signature, segmented]);
	useLayout(() => {
		controller.current?.setActive(selected);
	}, [selected]);
	return /* @__PURE__ */ jsxs("div", {
		ref: barRef,
		role: segmented ? "radiogroup" : navigation ? "navigation" : "tablist",
		"data-icons": icons ? "" : void 0,
		className: cx(segmented ? "lg-segmented" : "lg-tab-bar", className),
		style: {
			...style,
			"--lg-index": Math.max(selected, 0),
			"--lg-tabs": items.length
		},
		...props,
		children: [
			/* @__PURE__ */ jsx("span", {
				ref: glassRef,
				className: "lg-glass lg-tab-bar-glass",
				"aria-hidden": true
			}),
			segmented && /* @__PURE__ */ jsx("span", {
				ref: thumbRef,
				className: "lg-segmented-thumb",
				"aria-hidden": true
			}),
			/* @__PURE__ */ jsx("span", {
				ref: labelsRef,
				className: "lg-tab-labels",
				role: "none",
				children: items.map((item, index) => item.href !== void 0 ? /* @__PURE__ */ jsx(Link, {
					href: item.href,
					className: "lg-tab",
					"data-selected": index === selected ? "" : void 0,
					"aria-current": index === selected ? "page" : void 0,
					draggable: false,
					children: /* @__PURE__ */ jsx("span", {
						className: "lg-tab-face",
						children: content(item)
					})
				}, item.value) : /* @__PURE__ */ jsx("button", {
					type: "button",
					role: segmented ? "radio" : "tab",
					className: "lg-tab",
					"data-selected": index === selected ? "" : void 0,
					"aria-selected": segmented ? void 0 : index === selected,
					"aria-checked": segmented ? index === selected : void 0,
					tabIndex: index === selected || selected < 0 && index === 0 ? 0 : -1,
					children: /* @__PURE__ */ jsx("span", {
						className: "lg-tab-face",
						children: content(item)
					})
				}, item.value))
			}),
			/* @__PURE__ */ jsx("span", {
				ref: lensedRef,
				className: "lg-tab-labels lg-tab-lensed",
				"aria-hidden": true,
				children: items.map((item, index) => /* @__PURE__ */ jsx("span", {
					className: "lg-tab-copy",
					"data-selected": index === selected ? "" : void 0,
					children: content(item)
				}, item.value))
			}),
			/* @__PURE__ */ jsx("span", {
				ref: tintRef,
				className: "lg-tab-tint",
				"aria-hidden": true,
				children: /* @__PURE__ */ jsx("span", {
					ref: rowRef,
					className: "lg-tab-row",
					children: items.map((item) => /* @__PURE__ */ jsx("span", {
						className: "lg-tab-copy",
						children: content(item)
					}, item.value))
				})
			}),
			/* @__PURE__ */ jsx("span", {
				ref: lensRef,
				className: "lg-glass lg-tab-lens",
				"aria-hidden": true,
				children: /* @__PURE__ */ jsx("span", { className: "lg-tab-rim" })
			})
		]
	});
});
// src/segmented-control.tsx
/**
* A choice between a few options, as iOS 26's segmented control: a thumb on a
* track that, held or dragged, lifts into a lens over the labels.
*/
const SegmentedControl = /* @__PURE__ */ forwardRef(function SegmentedControl({ size, ...props }, ref) {
	return /* @__PURE__ */ jsx(Segments, {
		ref,
		kind: "segmented",
		"data-size": size,
		...props
	});
});
// src/select.tsx
/**
* A button of glass that shows one choice and pops up the rest, as a macOS
* pop-up button. The list is the browser's own, so it's the system's on a
* phone, and it labels and submits as a select.
*/
const Select = /* @__PURE__ */ forwardRef(function Select({ items, value: controlled, defaultValue, onValueChange, size, className, style, ...props }, forwardedRef) {
	const rootRef = useRef(null);
	const selectRef = useRef(null);
	useImperativeHandle(forwardedRef, () => selectRef.current);
	useRefraction(rootRef);
	const initial = defaultValue ?? items[0]?.value ?? "";
	const [value, setValue] = useControllable(controlled, initial, onValueChange);
	const latest = useRef({
		value,
		initial,
		setValue
	});
	latest.current = {
		value,
		initial,
		setValue
	};
	useEffect(() => {
		const select = selectRef.current;
		const form = select.form;
		if (!form) return;
		const reset = () => setTimeout(() => {
			const { value, initial, setValue } = latest.current;
			if (value !== initial) setValue(initial);
			select.value = initial;
		});
		form.addEventListener("reset", reset);
		return () => form.removeEventListener("reset", reset);
	}, []);
	return /* @__PURE__ */ jsxs("span", {
		ref: rootRef,
		className: cx("lg-glass lg-select", className),
		style,
		"data-disabled": props.disabled ? "" : void 0,
		"data-size": size,
		children: [/* @__PURE__ */ jsx("select", {
			ref: selectRef,
			value,
			onChange: (event) => setValue(event.target.value),
			...props,
			children: items.map((item) => /* @__PURE__ */ jsx("option", {
				value: item.value,
				disabled: item.disabled,
				children: item.label
			}, item.value))
		}), /* @__PURE__ */ jsx("svg", {
			viewBox: "0 0 16 16",
			"aria-hidden": "true",
			children: /* @__PURE__ */ jsx("path", { d: "m5 6.5 3-3 3 3M5 9.5l3 3 3-3" })
		})]
	});
});
// src/sheet.tsx
const CLOSE = .25;
const FLICK = .4;
const SLOP = 4;
const SCROLL_LOCK = 100;
const SETTLE = [380, 39];
const THROWN = [380, 31];
const clamp = (value) => Math.min(1, Math.max(0, value));
const band = (past, room) => (1 - 1 / (past * .55 / room + 1)) * room;
function Panel({ dialog, latest, ahead, open, active, points, handle, fullWidth, title, titleId, closeButton, action, children }) {
	const panelRef = useRef(null);
	const scrimRef = useRef(null);
	const bodyRef = useRef(null);
	const sheet = useRef(null);
	useRefraction(panelRef, false, false);
	useEffect(() => {
		const root = dialog.current;
		const panel = panelRef.current;
		const scrim = scrimRef.current;
		bodyRef.current;
		if (!ahead && !root.open) {
			const grabber = panel.querySelector(":scope > button.lg-sheet-handle");
			if (grabber) grabber.disabled = true;
			root.showModal();
			if (grabber) grabber.disabled = false;
		}
		let rests = [0];
		let closed = 0;
		let at = 0;
		let y = 0;
		let leaving = false;
		let gone = false;
		const measure = () => {
			const { snapPoints, activeSnapPoint } = latest.current;
			const heights = snapPoints?.length ? snapPoints.map((point) => typeof point === "number" ? point * window.innerHeight : parseFloat(point)) : null;
			panel.style.height = "";
			const below = Math.max(0, panel.offsetTop + panel.offsetHeight - root.clientHeight);
			panel.style.height = heights ? `${Math.max(...heights) + below}px` : "";
			const height = panel.offsetHeight - below;
			rests = heights ? heights.map((visible) => Math.max(0, height - visible)) : [0];
			closed = root.clientHeight - panel.offsetTop + 48;
			const chosen = snapPoints && activeSnapPoint != null ? snapPoints.indexOf(activeSnapPoint) : -1;
			if (chosen >= 0) at = chosen;
			at = Math.min(at, rests.length - 1);
		};
		const paint = (value) => {
			y = value;
			panel.style.transform = `translateY(${value}px)`;
			const from = Math.min(latest.current.fadeFromIndex ?? rests.length - 1, rests.length - 1);
			const [clear, dim] = from > 0 ? [rests[from - 1], rests[from]] : [closed, rests[0]];
			scrim.style.opacity = String(clamp((clear - value) / Math.max(1, clear - dim)));
			if (leaving && value >= closed - 8 && !gone) {
				gone = true;
				if (root.open) root.close();
				latest.current.left();
			}
		};
		if (ahead) {
			const show = hide(root);
			measure();
			let step = 0;
			let frame = requestAnimationFrame(function next() {
				if (step === 20) return latest.current.drawn();
				paint(closed + (rests[at] - closed) * (++step / 20));
				frame = requestAnimationFrame(next);
			});
			return () => {
				cancelAnimationFrame(frame);
				show();
			};
		}
		const release = lock();
		const spring = createSpring(0, ...SETTLE, paint);
		const rest = (velocity) => {
			if (at === rests.length - 1) panel.dataset.top = "";
			else delete panel.dataset.top;
			const [stiffness, damping] = velocity === void 0 ? SETTLE : THROWN;
			spring.tune(stiffness, damping);
			spring.set(rests[at], false, velocity);
		};
		let drag = null;
		let scrolledAt = -Infinity;
		const settle = (velocity) => {
			leaving = !latest.current.open;
			if (drag?.held) return;
			if (!leaving) return rest(velocity);
			spring.tune(...SETTLE);
			spring.set(closed, false, velocity);
		};
		sheet.current = {
			settle: () => (measure(), settle()),
			next() {
				if (leaving || rests.length < 2) return;
				at = (at + 1) % rests.length;
				rest();
				const { snapPoints, setActiveSnapPoint } = latest.current;
				setActiveSnapPoint?.(snapPoints?.[at] ?? null);
			}
		};
		measure();
		spring.set(closed, true);
		settle();
		let size = panel.offsetHeight;
		const fit = () => {
			const resting = y === (leaving ? closed : rests[at]);
			measure();
			if (!drag?.held) spring.set(leaving ? closed : rests[at], resting);
		};
		window.addEventListener("resize", fit);
		const sized = new ResizeObserver(() => {
			if (panel.offsetHeight === size) return;
			size = panel.offsetHeight;
			fit();
		});
		sized.observe(panel);
		const down = (event) => {
			if (!event.isPrimary || event.button !== 0 || gone) return;
			const target = event.target;
			if (target.closest("input, textarea, select, [contenteditable], [data-lg-no-drag]")) return;
			const under = [];
			if (event.pointerType !== "mouse") {
				for (let box = target; box && box !== panel; box = box.parentElement) if (box.scrollHeight > box.clientHeight && /auto|scroll/.test(getComputedStyle(box).overflowY)) under.push(box);
			}
			drag = {
				id: event.pointerId,
				from: y,
				start: event.clientY,
				held: false,
				trail: [],
				under
			};
			window.addEventListener("pointermove", move);
			window.addEventListener("pointerup", end);
			window.addEventListener("pointercancel", end);
		};
		const held = (event) => {
			if (drag) event.preventDefault();
		};
		const unfollow = () => {
			window.removeEventListener("pointermove", move);
			window.removeEventListener("pointerup", end);
			window.removeEventListener("pointercancel", end);
		};
		const claim = (clientY, time) => {
			if (!drag) return false;
			if (drag.held) return true;
			const by = clientY - drag.start;
			if (Math.abs(by) < SLOP) return false;
			if (drag.under.length) {
				if (!(by > 0 && drag.under.every((box) => box.scrollTop <= 0) && time - scrolledAt > SCROLL_LOCK)) {
					drag = null;
					unfollow();
					return false;
				}
			}
			drag.held = true;
			drag.start += Math.sign(by) * SLOP;
			drag.from = y;
			spring.stop();
			if (leaving) {
				leaving = false;
				latest.current.ask(true);
			}
			panel.setPointerCapture(drag.id);
			panel.dataset.dragging = "";
			getSelection()?.removeAllRanges();
			return true;
		};
		const move = (event) => {
			if (!drag || event.pointerId !== drag.id) return;
			if (!claim(event.clientY, event.timeStamp) || !drag) return;
			const top = rests[rests.length - 1];
			const low = rests[0];
			const room = Math.max(1, panel.offsetHeight);
			let next = drag.from + event.clientY - drag.start;
			if (next < top) next = top - band(top - next, room);
			else if (!latest.current.dismissible && next > low) next = low + band(next - low, room);
			drag.trail.push([event.timeStamp, event.clientY]);
			if (drag.trail.length > 6) drag.trail.shift();
			spring.set(next, true);
		};
		const end = (event) => {
			if (!drag || event.pointerId !== drag.id) return;
			const { held, trail } = drag;
			drag = null;
			unfollow();
			if (!held) return;
			delete panel.dataset.dragging;
			if (panel.hasPointerCapture(event.pointerId)) panel.releasePointerCapture(event.pointerId);
			const swallow = (click) => click.stopPropagation();
			panel.addEventListener("click", swallow, {
				capture: true,
				once: true
			});
			setTimeout(() => panel.removeEventListener("click", swallow, { capture: true }));
			const recent = trail.filter(([time]) => event.timeStamp - time <= 100);
			const [first, last] = [recent[0], recent[recent.length - 1]];
			const speed = first && last && last[0] > first[0] ? (last[1] - first[1]) / (last[0] - first[0]) : 0;
			const { dismissible, snapPoints, setActiveSnapPoint } = latest.current;
			if (!latest.current.open) return settle(speed * 1e3);
			const low = rests[0];
			let to;
			if (Math.abs(speed) > FLICK) {
				const places = rests.map((_, index) => index);
				to = (speed > 0 ? places.filter((index) => rests[index] > y + 1).pop() : places.find((index) => rests[index] < y - 1)) ?? (speed < 0 ? rests.length - 1 : dismissible ? "closed" : 0);
			} else {
				to = rests.reduce((nearest, place, index) => Math.abs(place - y) < Math.abs(rests[nearest] - y) ? index : nearest, 0);
				if (dismissible && y - low > CLOSE * (closed - low)) to = "closed";
			}
			if (to === "closed") {
				rest(speed * 1e3);
				return latest.current.ask(false);
			}
			const moved = to !== at;
			at = to;
			rest(speed * 1e3);
			if (moved) setActiveSnapPoint?.(snapPoints?.[at] ?? null);
		};
		const touch = (event) => {
			const finger = event.changedTouches[0];
			if (finger && claim(finger.clientY, event.timeStamp) && event.cancelable) event.preventDefault();
		};
		const scrolled = (event) => {
			scrolledAt = event.timeStamp;
		};
		const cancel = (event) => {
			event.preventDefault();
			if (latest.current.dismissible && latest.current.open) latest.current.ask(false);
		};
		const shut = () => {
			if (gone || root.open) return;
			gone = true;
			if (latest.current.open) latest.current.ask(false);
			latest.current.left();
		};
		const outside = () => latest.current.dismissible && latest.current.open && latest.current.ask(false);
		panel.addEventListener("pointerdown", down);
		panel.addEventListener("touchmove", touch, { passive: false });
		panel.addEventListener("scroll", scrolled, {
			capture: true,
			passive: true
		});
		panel.addEventListener("dragstart", held);
		root.addEventListener("cancel", cancel);
		root.addEventListener("close", shut);
		scrim.addEventListener("click", outside);
		return () => {
			sheet.current = null;
			gone = true;
			spring.stop();
			sized.disconnect();
			window.removeEventListener("resize", fit);
			panel.removeEventListener("pointerdown", down);
			panel.removeEventListener("touchmove", touch);
			panel.removeEventListener("scroll", scrolled, { capture: true });
			panel.removeEventListener("dragstart", held);
			unfollow();
			root.removeEventListener("cancel", cancel);
			root.removeEventListener("close", shut);
			scrim.removeEventListener("click", outside);
			release();
			if (root.open) root.close();
		};
	}, [
		dialog,
		latest,
		ahead
	]);
	useEffect(() => sheet.current?.settle(), [
		open,
		active,
		points
	]);
	const resizes = !ahead && points.includes(",");
	return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx("div", {
		ref: scrimRef,
		className: "lg-sheet-scrim"
	}), /* @__PURE__ */ jsxs("div", {
		ref: panelRef,
		className: "lg-glass lg-sheet-panel",
		"data-full-width": fullWidth ? "" : void 0,
		children: [
			handle && !resizes && /* @__PURE__ */ jsx("div", {
				className: "lg-sheet-handle",
				"aria-hidden": "true"
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "lg-scroll lg-sheet-scroll",
				children: [/* @__PURE__ */ jsx("div", {
					ref: bodyRef,
					className: "lg-sheet-body",
					children
				}), !ahead && /* @__PURE__ */ jsx(ScrollEdges, {
					view: bodyRef,
					bar: title != null || closeButton || action != null
				})]
			}),
			handle && resizes && /* @__PURE__ */ jsx("button", {
				type: "button",
				className: "lg-sheet-handle",
				"aria-label": "Resize",
				onClick: () => sheet.current?.next()
			}),
			!ahead && (title != null || closeButton || action != null) && /* @__PURE__ */ jsxs("div", {
				className: "lg-sheet-bar",
				children: [
					title != null && /* @__PURE__ */ jsx("h2", {
						id: titleId,
						className: "lg-sheet-title",
						children: title
					}),
					closeButton && /* @__PURE__ */ jsx(Button, {
						className: "lg-sheet-close",
						"data-side": action != null ? "near" : "far",
						"aria-label": "Close",
						icon: /* @__PURE__ */ jsx("svg", {
							viewBox: "0 0 16 16",
							width: "16",
							height: "16",
							fill: "none",
							stroke: "currentColor",
							strokeWidth: "1.75",
							strokeLinecap: "round",
							"aria-hidden": "true",
							children: /* @__PURE__ */ jsx("path", { d: "M3.5 3.5l9 9M12.5 3.5l-9 9" })
						}),
						onClick: () => latest.current.open && latest.current.ask(false)
					}),
					action != null && /* @__PURE__ */ jsx("div", {
						className: "lg-sheet-action",
						children: action
					})
				]
			})
		]
	})] });
}
/**
* A sheet of glass that slides up over the page from its bottom edge, as
* iOS 26's does: dragged between the heights it rests at, and down to close.
*/
const Sheet = /* @__PURE__ */ forwardRef(function Sheet({ open: controlled, defaultOpen = false, onOpenChange, snapPoints, activeSnapPoint, setActiveSnapPoint, dismissible = true, fadeFromIndex, handle = true, fullWidth = false, title, closeButton = false, action, children, className, ...props }, forwardedRef) {
	const ref = useRef(null);
	useImperativeHandle(forwardedRef, () => ref.current);
	const [own, setOwn] = useState(defaultOpen);
	const open = controlled ?? own;
	const [shown, setShown] = useState(open);
	if (open && !shown) setShown(true);
	const [ahead, drawn] = useAhead(ref, shown, "sheet");
	const titleId = useId();
	const latest = useRef(null);
	latest.current = {
		open,
		snapPoints,
		activeSnapPoint,
		fadeFromIndex,
		setActiveSnapPoint,
		dismissible,
		ask(next) {
			if (controlled === void 0) setOwn(next);
			onOpenChange?.(next);
		},
		left: () => setShown(false),
		drawn
	};
	return /* @__PURE__ */ jsx("dialog", {
		ref,
		className: cx("lg-sheet", className),
		"aria-labelledby": title != null && shown && props["aria-label"] === void 0 ? titleId : void 0,
		...props,
		children: (shown || ahead) && /* @__PURE__ */ jsx(Panel, {
			dialog: ref,
			latest,
			ahead: !shown,
			open,
			active: activeSnapPoint,
			points: snapPoints?.join() ?? "",
			handle,
			fullWidth,
			title: shown ? title : null,
			titleId,
			closeButton,
			action: shown ? action : null,
			children: shown && children
		}, shown ? "shown" : "ahead")
	});
});
// src/sidebar.tsx
const SidebarContext = createContext(null);
/** The sidebar's state, and what changes it, anywhere under a `SidebarProvider`. */
function useSidebar() {
	const context = useContext(SidebarContext);
	if (!context) throw new Error("useSidebar must be used within a SidebarProvider.");
	return context;
}
/**
* Holds a sidebar and the content beside it, and whether the sidebar is open:
* what `SidebarTrigger` and `useSidebar` reach.
*/
const SidebarProvider = /* @__PURE__ */ forwardRef(function SidebarProvider({ defaultOpen = true, open: controlled, onOpenChange, shortcut = "b", breakpoint = 768, className, children, ...props }, forwardedRef) {
	const ref = useRef(null);
	useImperativeHandle(forwardedRef, () => ref.current);
	const id = useId();
	const [open, setOpen] = useControllable(controlled, defaultOpen, onOpenChange);
	const [openMobile, setOpenMobile] = useState(false);
	const [isMobile, setIsMobile] = useState(false);
	useLayout(() => {
		const wrapper = ref.current;
		const narrow = () => wrapper.offsetWidth > 0 && wrapper.offsetWidth < breakpoint;
		let was = narrow();
		let settled = 0;
		setIsMobile(was);
		if (typeof ResizeObserver === "undefined") return;
		const observer = new ResizeObserver(() => {
			const now = narrow();
			if (now === was) return;
			was = now;
			wrapper.setAttribute("data-resizing", "");
			flushSync(() => setIsMobile(now));
			cancelAnimationFrame(settled);
			settled = requestAnimationFrame(() => {
				settled = requestAnimationFrame(() => wrapper.removeAttribute("data-resizing"));
			});
		});
		observer.observe(wrapper);
		return () => {
			observer.disconnect();
			cancelAnimationFrame(settled);
			wrapper.removeAttribute("data-resizing");
		};
	}, [breakpoint]);
	const toggleSidebar = useCallback(() => {
		if (isMobile) setOpenMobile((now) => !now);
		else setOpen(!open);
	}, [
		isMobile,
		open,
		setOpen
	]);
	useEffect(() => {
		if (!shortcut) return;
		const pressed = (event) => {
			if (event.key.toLowerCase() !== shortcut.toLowerCase() || !(event.metaKey || event.ctrlKey) || event.altKey || event.shiftKey) return;
			event.preventDefault();
			toggleSidebar();
		};
		window.addEventListener("keydown", pressed);
		return () => window.removeEventListener("keydown", pressed);
	}, [shortcut, toggleSidebar]);
	const context = useMemo(() => ({
		id,
		state: open ? "expanded" : "collapsed",
		open,
		setOpen,
		openMobile,
		setOpenMobile,
		isMobile,
		toggleSidebar
	}), [
		id,
		open,
		setOpen,
		openMobile,
		isMobile,
		toggleSidebar
	]);
	return /* @__PURE__ */ jsx(SidebarContext.Provider, {
		value: context,
		children: /* @__PURE__ */ jsx("div", {
			ref,
			className: cx("lg-sidebar-wrapper", className),
			"data-state": context.state,
			...props,
			children
		})
	});
});
const WithinContext = createContext({
	collapsible: "none",
	icons: false,
	value: null,
	select: () => {}
});
const ROW = "[data-lg-sidebar-row]";
/**
* A column of glass down the side of a window that lists where to go, as a
* macOS or iPadOS sidebar does. It's put together from its parts: a header, a
* scrolling `SidebarContent` of groups of rows, and a footer.
*/
const Sidebar = /* @__PURE__ */ forwardRef(function Sidebar({ side = "start", collapsible: asked = "offcanvas", value: controlled, defaultValue = null, onValueChange, className, onKeyDown, children, ...props }, forwardedRef) {
	const ref = useRef(null);
	useImperativeHandle(forwardedRef, () => ref.current);
	useRefraction(ref);
	const shared = useContext(SidebarContext);
	const collapsible = shared ? asked : "none";
	const isMobile = !!shared?.isMobile && collapsible !== "none";
	const open = isMobile ? shared.openMobile : collapsible === "none" || shared.open;
	const icons = !open && collapsible === "icon" && !isMobile;
	const [bar, setBar] = useState(null);
	const [triggers, setTriggers] = useState(0);
	const claim = useCallback(() => {
		setTriggers((count) => count + 1);
		return () => setTriggers((count) => count - 1);
	}, []);
	const [own, setOwn] = useState(defaultValue);
	const value = controlled === void 0 ? own : controlled;
	const told = useRef(onValueChange);
	told.current = onValueChange;
	const select = (next) => {
		if (controlled === void 0) setOwn(next);
		if (next !== value) told.current?.(next);
		if (isMobile) shared.setOpenMobile(false);
	};
	useEffect(() => {
		if (!isMobile || !open) return;
		const before = document.activeElement;
		const panel = ref.current;
		if (!panel.contains(before)) (panel.querySelector(`${ROW}[aria-current]`) ?? panel).focus({ preventScroll: true });
		const pressed = (event) => {
			if (event.key === "Escape" && !event.defaultPrevented) shared.setOpenMobile(false);
		};
		document.addEventListener("keydown", pressed);
		return () => {
			document.removeEventListener("keydown", pressed);
			if (panel.contains(document.activeElement)) before?.focus?.({ preventScroll: true });
		};
	}, [
		isMobile,
		open,
		shared
	]);
	useEffect(() => {
		const panel = ref.current;
		if (open || collapsible !== "offcanvas" || !panel.contains(document.activeElement)) return;
		const trigger = [...document.querySelectorAll("[aria-controls]")].find((button) => button.getAttribute("aria-controls") === panel.id);
		if (trigger) trigger.focus({ preventScroll: true });
		else document.activeElement.blur();
	}, [open, collapsible]);
	const step = (event) => {
		onKeyDown?.(event);
		if (event.defaultPrevented) return;
		const at = event.target.closest(ROW);
		if (!at) return;
		const by = event.key === "ArrowDown" ? 1 : event.key === "ArrowUp" ? -1 : 0;
		const edge = event.key === "Home" ? 0 : event.key === "End" ? -1 : null;
		const back = event.key === (getComputedStyle(at).direction === "rtl" ? "ArrowRight" : "ArrowLeft");
		let to;
		if (by || edge !== null) {
			const rows = [...ref.current.querySelectorAll(ROW)].filter((row) => !row.closest("[data-lg-collapsed]"));
			to = edge === null ? rows[rows.indexOf(at) + by] : rows.at(edge);
		} else if (back) to = at.closest(".lg-sidebar-menu-sub")?.closest(".lg-sidebar-menu-item")?.querySelector(ROW);
		if (!to) return;
		event.preventDefault();
		to.focus();
	};
	const within = useMemo(() => ({
		collapsible,
		icons,
		value,
		select,
		bar: shared && collapsible !== "none" ? bar : void 0,
		claim
	}), [
		collapsible,
		icons,
		value,
		controlled === void 0,
		isMobile,
		bar,
		shared
	]);
	return /* @__PURE__ */ jsx(WithinContext.Provider, {
		value: within,
		children: /* @__PURE__ */ jsxs("div", {
			className: "lg-sidebar",
			"data-state": open ? "expanded" : "collapsed",
			"data-collapsible": collapsible,
			"data-side": side,
			"data-mobile": isMobile ? "" : void 0,
			"data-trigger": triggers > 0 ? "" : void 0,
			children: [
				isMobile && /* @__PURE__ */ jsx("div", {
					className: "lg-sidebar-scrim",
					"aria-hidden": true,
					onClick: () => shared.setOpenMobile(false)
				}),
				/* @__PURE__ */ jsx("div", {
					ref: setBar,
					className: "lg-sidebar-bar"
				}),
				/* @__PURE__ */ jsx("nav", {
					ref,
					id: shared?.id,
					tabIndex: isMobile ? -1 : void 0,
					className: cx("lg-glass", "lg-sidebar-panel", className),
					onKeyDown: step,
					...props,
					children
				})
			]
		})
	});
});
const sidebarIcon = /* @__PURE__ */ jsxs("svg", {
	width: "18",
	height: "18",
	viewBox: "0 0 18 18",
	fill: "none",
	stroke: "currentColor",
	strokeWidth: "1.5",
	strokeLinejoin: "round",
	"aria-hidden": true,
	children: [/* @__PURE__ */ jsx("rect", {
		x: "2.25",
		y: "3.75",
		width: "13.5",
		height: "10.5",
		rx: "2.75"
	}), /* @__PURE__ */ jsx("path", { d: "M6.75 3.75v10.5" })]
});
const chevron = /* @__PURE__ */ jsx("svg", {
	className: "lg-sidebar-chevron",
	width: "10",
	height: "10",
	viewBox: "0 0 10 10",
	fill: "none",
	stroke: "currentColor",
	strokeWidth: "1.7",
	strokeLinecap: "round",
	strokeLinejoin: "round",
	"aria-hidden": true,
	children: /* @__PURE__ */ jsx("path", { d: "m3.5 1.5 3.5 3.5-3.5 3.5" })
});
/**
* A glass button that shows and hides the sidebar. In the sidebar's header it's
* the window's own: it rides the panel's corner as that slides away and stops
* at the content's. In the content's toolbar it stays where it is.
*/
const SidebarTrigger = /* @__PURE__ */ forwardRef(function SidebarTrigger({ icon = sidebarIcon, className, onClick, ...props }, ref) {
	const { id, isMobile, open, openMobile, toggleSidebar } = useSidebar();
	const { bar, claim } = useContext(WithinContext);
	const own = bar !== void 0;
	useEffect(() => own ? claim() : void 0, [own, claim]);
	const button = /* @__PURE__ */ jsx(Button, {
		ref,
		icon,
		"aria-label": "Toggle Sidebar",
		"aria-controls": id,
		"aria-expanded": isMobile ? openMobile : open,
		className: cx("lg-sidebar-trigger", className),
		onClick: (event) => {
			onClick?.(event);
			if (!event.defaultPrevented) toggleSidebar();
		},
		...props
	});
	if (bar === void 0) return button;
	return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx("span", {
		className: "lg-sidebar-trigger-slot",
		"aria-hidden": true
	}), bar && createPortal(button, bar)] });
});
const part = (name, className) => {
	const Part = forwardRef(({ className: more, ...props }, ref) => /* @__PURE__ */ jsx("div", {
		ref,
		className: cx(className, more),
		...props
	}));
	Part.displayName = name;
	return Part;
};
/** The content beside the sidebar, which takes the room it leaves. */
const SidebarInset = /* @__PURE__ */ forwardRef(function SidebarInset({ className, ...props }, ref) {
	return /* @__PURE__ */ jsx("main", {
		ref,
		className: cx("lg-sidebar-inset", className),
		...props
	});
});
/** Stays at the sidebar's top: a search field, a title, an account. */
const SidebarHeader = /* @__PURE__ */ part("SidebarHeader", "lg-sidebar-header");
/** Stays at the sidebar's foot. */
const SidebarFooter = /* @__PURE__ */ part("SidebarFooter", "lg-sidebar-footer");
/** The sidebar's groups, which scroll between its header and footer. */
const SidebarContent = /* @__PURE__ */ part("SidebarContent", "lg-sidebar-content");
/** A line between two parts of the sidebar. */
const SidebarSeparator = /* @__PURE__ */ forwardRef(function SidebarSeparator({ className, ...props }, ref) {
	return /* @__PURE__ */ jsx("hr", {
		ref,
		className: cx("lg-sidebar-separator", className),
		...props
	});
});
function useDisclosure({ collapsible = false, defaultOpen = true, open: controlled, onOpenChange }) {
	const id = useId();
	const [open, setOpen] = useControllable(controlled, defaultOpen, onOpenChange);
	return useMemo(() => ({
		collapsible,
		open: open || !collapsible,
		toggle: (to = !open) => {
			if (collapsible && to !== open) setOpen(to);
		},
		content: `${id}content`,
		label: `${id}label`
	}), [
		collapsible,
		open,
		setOpen,
		id
	]);
}
function Collapse({ of, children }) {
	const { icons } = useContext(WithinContext);
	if (!of.collapsible) return /* @__PURE__ */ jsx(Fragment, { children });
	const open = of.open || icons;
	return /* @__PURE__ */ jsx("div", {
		className: "lg-sidebar-collapse",
		"data-lg-collapsed": open ? void 0 : "",
		children
	});
}
const GroupContext = createContext(null);
/** A section of the sidebar: a `SidebarGroupLabel` over a `SidebarGroupContent`. With `collapsible`, its label shows and hides its content. */
const SidebarGroup = /* @__PURE__ */ forwardRef(function SidebarGroup({ collapsible, defaultOpen, open, onOpenChange, className, ...props }, ref) {
	const disclosure = useDisclosure({
		collapsible,
		defaultOpen,
		open,
		onOpenChange
	});
	return /* @__PURE__ */ jsx(GroupContext.Provider, {
		value: disclosure,
		children: /* @__PURE__ */ jsx("div", {
			ref,
			className: cx("lg-sidebar-group", className),
			"data-open": disclosure.open ? "" : void 0,
			...props
		})
	});
});
/** A group's heading. In a collapsible group it's the button that shows and hides the group's content. */
const SidebarGroupLabel = /* @__PURE__ */ forwardRef(function SidebarGroupLabel({ className, children, onClick, ...props }, ref) {
	const group = useContext(GroupContext);
	if (!group?.collapsible) return /* @__PURE__ */ jsx("div", {
		ref,
		id: group?.label,
		className: cx("lg-sidebar-group-label", className),
		onClick,
		...props,
		children
	});
	return /* @__PURE__ */ jsxs("button", {
		ref,
		type: "button",
		id: group.label,
		className: cx("lg-sidebar-group-label", className),
		"data-lg-sidebar-row": "",
		"aria-expanded": group.open,
		"aria-controls": group.content,
		onClick: (event) => {
			onClick?.(event);
			if (!event.defaultPrevented) group.toggle();
		},
		...props,
		children: [/* @__PURE__ */ jsx("span", { children }), chevron]
	});
});
/** A small button in a group's heading, at its far end: to add to the group, say. Give it an `aria-label`. */
const SidebarGroupAction = /* @__PURE__ */ forwardRef(function SidebarGroupAction({ className, type = "button", ...props }, ref) {
	return /* @__PURE__ */ jsx("button", {
		ref,
		type,
		className: cx("lg-sidebar-group-action", className),
		...props
	});
});
/** What a group holds under its label: a `SidebarMenu`, most often. */
const SidebarGroupContent = /* @__PURE__ */ forwardRef(function SidebarGroupContent({ className, ...props }, ref) {
	const group = useContext(GroupContext);
	const content = /* @__PURE__ */ jsx("div", {
		ref,
		id: group?.content,
		className: cx("lg-sidebar-group-content", className),
		...props
	});
	return group ? /* @__PURE__ */ jsx(Collapse, {
		of: group,
		children: content
	}) : content;
});
/** A list of rows. */
const SidebarMenu = /* @__PURE__ */ forwardRef(function SidebarMenu({ className, ...props }, ref) {
	return /* @__PURE__ */ jsx("ul", {
		ref,
		className: cx("lg-sidebar-menu", className),
		...props
	});
});
const ItemContext = createContext(null);
/**
* One row of a menu: a `SidebarMenuButton`, and beside it a badge or an
* action. With `collapsible`, it gets a chevron that shows and hides the
* `SidebarMenuSub` under it.
*/
const SidebarMenuItem = /* @__PURE__ */ forwardRef(function SidebarMenuItem({ collapsible, defaultOpen, open, onOpenChange, className, children, ...props }, ref) {
	const disclosure = useDisclosure({
		collapsible,
		defaultOpen,
		open,
		onOpenChange
	});
	return /* @__PURE__ */ jsx(ItemContext.Provider, {
		value: disclosure,
		children: /* @__PURE__ */ jsxs("li", {
			ref,
			className: cx("lg-sidebar-menu-item", className),
			"data-open": disclosure.collapsible && disclosure.open ? "" : void 0,
			...props,
			children: [children, disclosure.collapsible && /* @__PURE__ */ jsx("button", {
				type: "button",
				className: "lg-sidebar-menu-disclosure",
				tabIndex: -1,
				"aria-labelledby": disclosure.label,
				"aria-expanded": disclosure.open,
				"aria-controls": disclosure.content,
				onClick: () => disclosure.toggle(),
				children: chevron
			})]
		})
	});
});
function slot(render, props, children) {
	if (!render) return /* @__PURE__ */ jsx("button", {
		type: "button",
		...props,
		children
	});
	const theirs = render.props;
	const merged = { ...props };
	for (const [name, value] of Object.entries(theirs)) {
		const ours = props[name];
		if (name === "className") merged[name] = cx(ours, value);
		else if (name === "style") merged[name] = {
			...ours,
			...value
		};
		else if (/^on[A-Z]/.test(name) && typeof ours === "function" && typeof value === "function") merged[name] = (...args) => {
			value(...args);
			ours(...args);
		};
		else if (value !== void 0) merged[name] = value;
	}
	return cloneElement(render, merged, children ?? theirs.children);
}
function useRow({ isActive, value }, onClick) {
	const within = useContext(WithinContext);
	const active = isActive ?? (value !== void 0 && value === within.value);
	return {
		"data-lg-sidebar-row": "",
		"data-active": active ? "" : void 0,
		"aria-current": active ? "page" : void 0,
		onClick: (event) => {
			onClick?.(event);
			if (value !== void 0 && !event.defaultPrevented) within.select(value);
		}
	};
}
function Tip({ of, children }) {
	const ref = useRef(null);
	useRefraction(ref);
	const box = of.getBoundingClientRect();
	const rtl = getComputedStyle(of).direction === "rtl";
	const end = of.closest(".lg-sidebar")?.getAttribute("data-side") === "end";
	const style = { top: box.top + box.height / 2 };
	if (rtl !== end) style.right = window.innerWidth - box.left + 10;
	else style.left = box.right + 10;
	return createPortal(/* @__PURE__ */ jsx("div", {
		ref,
		role: "tooltip",
		className: "lg-glass lg-sidebar-tooltip",
		style,
		children
	}), document.body);
}
/**
* A row's button: an icon and a label, or anything else. In a row that holds
* others, → shows them and ← hides them.
*/
const SidebarMenuButton = /* @__PURE__ */ forwardRef(function SidebarMenuButton({ isActive, value, render, size = "default", tooltip, className, children, onClick, onKeyDown, ...props }, forwardedRef) {
	const ref = useRef(null);
	useImperativeHandle(forwardedRef, () => ref.current);
	const item = useContext(ItemContext);
	const { icons } = useContext(WithinContext);
	const parent = !!item?.collapsible && value === void 0 && !render && !icons;
	const row = useRow({
		isActive,
		value
	}, (event) => {
		onClick?.(event);
		if (parent && !event.defaultPrevented) item.toggle();
	});
	const [tipped, setTipped] = useState(false);
	const tips = tooltip != null && icons;
	const show = tips ? () => setTipped(true) : void 0;
	const hide = tips ? () => setTipped(false) : void 0;
	const keyed = (event) => {
		onKeyDown?.(event);
		if (event.defaultPrevented || !item?.collapsible || icons) return;
		const rtl = getComputedStyle(event.currentTarget).direction === "rtl";
		const opens = event.key === (rtl ? "ArrowLeft" : "ArrowRight");
		const closes = event.key === (rtl ? "ArrowRight" : "ArrowLeft");
		if (opens && !item.open || closes && item.open) {
			event.preventDefault();
			item.toggle(opens);
		}
	};
	return /* @__PURE__ */ jsxs(Fragment, { children: [slot(render, {
		ref,
		id: item?.collapsible ? item.label : void 0,
		className: cx("lg-sidebar-menu-button", className),
		"data-size": size === "default" ? void 0 : size,
		"aria-expanded": item?.collapsible ? item.open : void 0,
		onKeyDown: keyed,
		onPointerEnter: show,
		onPointerLeave: hide,
		onFocus: show,
		onBlur: hide,
		...props,
		...row
	}, children), tips && tipped && ref.current && /* @__PURE__ */ jsx(Tip, {
		of: ref.current,
		children: tooltip
	})] });
});
/** A small button at a row's far end, apart from the row's own: to eject a disk, say. Give it an `aria-label`. */
const SidebarMenuAction = /* @__PURE__ */ forwardRef(function SidebarMenuAction({ showOnHover, className, type = "button", ...props }, ref) {
	return /* @__PURE__ */ jsx("button", {
		ref,
		type,
		className: cx("lg-sidebar-menu-action", className),
		"data-hover": showOnHover ? "" : void 0,
		...props
	});
});
/** A count at a row's far end: unread messages, say. */
const SidebarMenuBadge = /* @__PURE__ */ part("SidebarMenuBadge", "lg-sidebar-menu-badge");
/** The rows under a row, set in from it. Its `SidebarMenuItem` shows and hides it when that's `collapsible`. */
const SidebarMenuSub = /* @__PURE__ */ forwardRef(function SidebarMenuSub({ className, ...props }, ref) {
	const item = useContext(ItemContext);
	const list = /* @__PURE__ */ jsx("ul", {
		ref,
		id: item?.content,
		className: cx("lg-sidebar-menu-sub", className),
		...props
	});
	return item ? /* @__PURE__ */ jsx(Collapse, {
		of: item,
		children: list
	}) : list;
});
/** One of the rows under a row. */
const SidebarMenuSubItem = /* @__PURE__ */ forwardRef(function SidebarMenuSubItem({ className, ...props }, ref) {
	return /* @__PURE__ */ jsx("li", {
		ref,
		className: cx("lg-sidebar-menu-sub-item", className),
		...props
	});
});
/** The button of a row under a row. */
const SidebarMenuSubButton = /* @__PURE__ */ forwardRef(function SidebarMenuSubButton({ isActive, value, render, className, children, onClick, ...props }, ref) {
	const row = useRow({
		isActive,
		value
	}, onClick);
	return slot(render, {
		ref,
		className: cx("lg-sidebar-menu-sub-button", className),
		...props,
		...row
	}, children);
});
// src/slider.tsx
const LENS$1 = {
	strength: .75,
	strengthProperty: "--lg-slider-bend",
	dispersion: .65,
	depth: 2,
	dome: 5,
	splay: .5
};
const OPTIC$1 = {
	depth: .3,
	bend: 2.6,
	dispersion: -.4,
	blur: .3,
	zoom: 1.08,
	rim: .9
};
function lensOf({ thumb, bed, magnified, track, fill }, behind) {
	const filtered = () => createLens(thumb, magnified, LENS$1, bed);
	if (!drawsGlass()) return filtered();
	return createOpticLens(thumb, behind && drawsWhole(behind) ? behind : null, LENS$1, {
		layers: () => [track, fill],
		replaces: bed,
		tune: OPTIC$1,
		instead: filtered
	});
}
const STEPS$1 = 20;
/**
* Draws a slider's first lift ahead of its first press, where it can't be
* seen, as a switch's is (see switch.tsx): while the page is idle a copy of
* the slider, all but transparent and out of reach, lifts its thumb once, a
* step each frame, and is gone. Returns a function that calls it off.
*/
function rehearse$1(root, busy) {
	let copy = null;
	let lens = null;
	let frame = 0;
	const end = () => {
		cancelAnimationFrame(frame);
		lens?.destroy();
		copy?.remove();
		lens = copy = null;
	};
	const run = (done) => {
		if (quiet() || busy() || unseen(root)) return done();
		copy = understudy(root);
		for (const drawn of copy.querySelectorAll(".lg-drawn")) drawn.remove();
		const part = (selector) => copy.querySelector(selector);
		const thumb = part(".lg-slider-thumb");
		const face = part(".lg-thumb-face");
		lens = lensOf({
			thumb,
			bed: part(".lg-slider-bed:not(.lg-slider-magnified)"),
			magnified: part(".lg-slider-magnified"),
			track: part(".lg-slider-magnified .lg-slider-track"),
			fill: part(".lg-slider-magnified .lg-slider-fill")
		}, findBackdrop(root));
		const clear = drawsGlass() ? .95 : .85;
		let step = 0;
		frame = requestAnimationFrame(function next() {
			if (step === STEPS$1) {
				end();
				return done(true);
			}
			const amount = ++step / STEPS$1;
			thumb.style.scale = String(.6 + .4 * amount);
			copy.style.setProperty("--lg-lift", String(amount));
			face.style.opacity = String(1 - clear * amount);
			lens.setActive(true);
			lens.update();
			frame = requestAnimationFrame(next);
		});
	};
	return rehearsing(run, end, () => kindOf(root, root.querySelector(".lg-slider-thumb")), root);
}
const Slider = /* @__PURE__ */ forwardRef(function Slider({ value: valueProp, defaultValue, onValueChange, min = 0, max = 100, step = 1, className, style, ...props }, forwardedRef) {
	const rootRef = useRef(null);
	const inputRef = useRef(null);
	const bedRef = useRef(null);
	const trackRef = useRef(null);
	const fillRef = useRef(null);
	const magnifiedRef = useRef(null);
	const thumbRef = useRef(null);
	const lensRef = useRef(null);
	const faceRef = useRef(null);
	const rehearsal = useRef(null);
	const [value, setValue] = useControllable(valueProp, defaultValue ?? min, onValueChange);
	const progress = max > min ? Math.min(1, Math.max(0, (value - min) / (max - min))) : 0;
	useImperativeHandle(forwardedRef, () => inputRef.current);
	useEffect(() => {
		const input = inputRef.current;
		const thumb = thumbRef.current;
		const face = faceRef.current;
		const root = rootRef.current;
		const drawn = drawsGlass();
		const parts = {
			thumb,
			bed: bedRef.current,
			magnified: magnifiedRef.current,
			track: trackRef.current,
			fill: fillRef.current
		};
		let behind = findBackdrop(root);
		let lens = lensRef.current = lensOf(parts, behind);
		let active = false;
		const stopFinding = onBackdropChange(() => {
			const found = findBackdrop(root);
			if (!drawn || found === behind) return;
			behind = found;
			lens.destroy();
			lens = lensRef.current = lensOf(parts, behind);
			lens.setActive(active);
			lens.update();
		});
		const lift = createSpring(0, 2e3, 80, (amount) => {
			const lifted = Math.min(1, Math.max(0, amount));
			thumb.style.scale = String(.6 + .4 * amount);
			root.style.setProperty("--lg-lift", String(lifted));
			face.style.opacity = String(1 - (drawn ? .95 : .85) * lifted);
			lens.setActive(active = amount > .01);
			lens.update();
		});
		let held = false;
		const hold = () => {
			if (input.disabled) return;
			held = true;
			lift.set(1);
		};
		const release = () => {
			held = false;
			lift.set(0);
		};
		const ready = rehearsal.current = rehearse$1(root, () => held || input.disabled);
		const ends = [
			"pointerup",
			"pointercancel",
			"lostpointercapture",
			"blur"
		];
		input.addEventListener("pointerdown", hold);
		ends.forEach((type) => input.addEventListener(type, release));
		window.addEventListener("pointerup", release);
		return () => {
			lift.stop();
			rehearsal.current = null;
			ready();
			stopFinding();
			lens.destroy();
			lensRef.current = null;
			input.removeEventListener("pointerdown", hold);
			ends.forEach((type) => input.removeEventListener(type, release));
			window.removeEventListener("pointerup", release);
		};
	}, []);
	useEffect(() => {
		if (!props.disabled) rehearsal.current?.retry();
	}, [props.disabled]);
	useLayout(() => {
		lensRef.current?.update();
	}, [progress]);
	return /* @__PURE__ */ jsxs("div", {
		ref: rootRef,
		className: cx("lg-slider", className),
		style: {
			...style,
			"--lg-progress": progress
		},
		children: [
			/* @__PURE__ */ jsx("span", {
				ref: bedRef,
				className: "lg-slider-bed",
				"aria-hidden": true,
				children: /* @__PURE__ */ jsx("span", {
					className: "lg-slider-track",
					children: /* @__PURE__ */ jsx("span", { className: "lg-slider-fill" })
				})
			}),
			/* @__PURE__ */ jsx("span", {
				ref: magnifiedRef,
				className: "lg-slider-bed lg-slider-magnified",
				"aria-hidden": true,
				children: /* @__PURE__ */ jsx("span", {
					ref: trackRef,
					className: "lg-slider-track",
					children: /* @__PURE__ */ jsx("span", {
						ref: fillRef,
						className: "lg-slider-fill"
					})
				})
			}),
			/* @__PURE__ */ jsx("span", {
				ref: thumbRef,
				className: "lg-slider-thumb",
				"aria-hidden": true,
				children: /* @__PURE__ */ jsx("span", {
					ref: faceRef,
					className: "lg-thumb-face"
				})
			}),
			/* @__PURE__ */ jsx("input", {
				ref: inputRef,
				type: "range",
				min,
				max,
				step,
				value,
				onChange: (event) => setValue(event.currentTarget.valueAsNumber),
				...props
			})
		]
	});
});
// src/stepper.tsx
/**
* Two buttons on one piece of glass that take a number down or up a step.
* It shows no number itself: put the value beside it.
*/
const Stepper = /* @__PURE__ */ forwardRef(function Stepper({ value: controlled, defaultValue = 0, onValueChange, min = -Infinity, max = Infinity, step = 1, name, disabled, size, className, ...props }, forwardedRef) {
	const ref = useRef(null);
	useImperativeHandle(forwardedRef, () => ref.current);
	usePress(ref);
	useRefraction(ref);
	const [value, setValue] = useControllable(controlled, defaultValue, onValueChange);
	const latest = useRef({
		value,
		defaultValue,
		setValue
	});
	latest.current = {
		value,
		defaultValue,
		setValue
	};
	useEffect(() => {
		const form = ref.current.closest("form");
		if (!form || name == null) return;
		const reset = () => {
			const { value, defaultValue, setValue } = latest.current;
			if (value !== defaultValue) setValue(defaultValue);
		};
		form.addEventListener("reset", reset);
		return () => form.removeEventListener("reset", reset);
	}, [name]);
	const places = (String(step).split(".")[1] ?? "").length;
	const by = (direction) => {
		const next = Math.min(max, Math.max(min, Number((value + direction * step).toFixed(places))));
		if (next !== value) setValue(next);
	};
	const again = useRef(by);
	again.current = by;
	const held = useRef(0);
	const release = () => {
		clearTimeout(held.current);
		clearInterval(held.current);
	};
	useEffect(() => release, []);
	const hold = (direction) => (event) => {
		if (event.button !== 0) return;
		release();
		held.current = window.setTimeout(() => {
			held.current = window.setInterval(() => again.current(direction), 100);
		}, 450);
	};
	const button = (direction, label, path) => {
		const spent = direction < 0 ? value <= min : value >= max;
		return /* @__PURE__ */ jsx("button", {
			type: "button",
			"aria-label": label,
			"aria-disabled": spent || void 0,
			disabled,
			onClick: (event) => event.detail === 0 && by(direction),
			onPointerDown: (event) => {
				if (event.button !== 0 || spent) return;
				by(direction);
				hold(direction)(event);
			},
			onPointerUp: release,
			onPointerLeave: release,
			onPointerCancel: release,
			children: /* @__PURE__ */ jsx("svg", {
				viewBox: "0 0 16 16",
				"aria-hidden": "true",
				children: /* @__PURE__ */ jsx("path", { d: path })
			})
		});
	};
	return /* @__PURE__ */ jsxs("div", {
		ref,
		role: "group",
		className: cx("lg-glass lg-stepper", className),
		"data-disabled": disabled ? "" : void 0,
		"data-size": size,
		...props,
		children: [
			button(-1, "Decrease", "M3.5 8h9"),
			button(1, "Increase", "M3.5 8h9M8 3.5v9"),
			/* @__PURE__ */ jsx("output", {
				className: "lg-stepper-value",
				"aria-live": "polite",
				children: value
			}),
			name != null && /* @__PURE__ */ jsx("input", {
				type: "hidden",
				name,
				value,
				disabled
			})
		]
	});
});
// src/switch.tsx
const TRAVEL = 57.9 * (26 / 67);
const unit = (value) => Math.min(1, Math.max(0, value));
const LENS = {
	strength: .45,
	strengthProperty: "--lg-switch-bend",
	dispersion: 1,
	depth: 2,
	dome: 6,
	splay: .4
};
const OPTIC = {
	depth: .35,
	bend: .6,
	dispersion: .5,
	blur: 1,
	zoom: .8,
	saturate: 1.45,
	rim: .9
};
const STEPS = 20;
/**
* Draws a switch's first lift ahead of its first press, where it can't be
* seen, as a bar's is (see segments.tsx): while the page is idle a copy of
* the switch, all but transparent and out of reach, lifts its thumb once
* along its track, a step each frame, and is gone. Returns a function that
* calls it off.
*/
function rehearse(el, travel, busy) {
	let copy = null;
	let lens = null;
	let frame = 0;
	const end = () => {
		cancelAnimationFrame(frame);
		lens?.destroy();
		copy?.remove();
		lens = copy = null;
	};
	const run = (done) => {
		if (quiet() || busy() || unseen(el)) return done();
		copy = understudy(el);
		const part = (selector) => copy.querySelector(selector);
		const thumb = part(".lg-switch-thumb");
		const face = part(".lg-thumb-face");
		lens = createLens(thumb, part(".lg-switch-inset"), LENS, part(".lg-switch-bed"));
		let step = 0;
		frame = requestAnimationFrame(function next() {
			if (step === STEPS) {
				end();
				return done(true);
			}
			const amount = ++step / STEPS;
			thumb.style.transform = `translate(${amount * travel()}px, -50%) scale(${.65 + .25 * amount})`;
			face.style.opacity = String(1 - .85 * amount);
			copy.style.setProperty("--lg-lift", String(amount));
			lens.setActive(true);
			lens.update();
			frame = requestAnimationFrame(next);
		});
	};
	return rehearsing(run, end, () => kindOf(el, el.querySelector(".lg-switch-thumb")), el);
}
const Switch = /* @__PURE__ */ forwardRef(function Switch({ checked: checkedProp, defaultChecked = false, onCheckedChange, className, ...props }, forwardedRef) {
	const ref = useRef(null);
	const bedRef = useRef(null);
	const trackRef = useRef(null);
	const insetRef = useRef(null);
	const fillRef = useRef(null);
	const insetFillRef = useRef(null);
	const thumbRef = useRef(null);
	const faceRef = useRef(null);
	const [checked, setChecked] = useControllable(checkedProp, defaultChecked, onCheckedChange);
	const travel = TRAVEL;
	const latest = useRef({
		checked,
		setChecked,
		travel
	});
	const springs = useRef(null);
	const rehearsal = useRef(null);
	useImperativeHandle(forwardedRef, () => ref.current);
	useEffect(() => {
		latest.current = {
			checked,
			setChecked,
			travel
		};
		springs.current?.position.set(checked ? 1 : 0);
		springs.current?.color.set(checked ? 1 : 0);
	}, [
		checked,
		setChecked,
		travel
	]);
	useEffect(() => {
		springs.current?.position.paint();
	}, [travel]);
	useEffect(() => {
		const el = ref.current;
		const fills = [fillRef.current, insetFillRef.current];
		const thumb = thumbRef.current;
		const face = faceRef.current;
		const filtered = () => createLens(thumb, insetRef.current, LENS, bedRef.current);
		const drawn = boxUnits() && drawsGlass();
		const lens = drawn ? createOpticLens(thumb, null, LENS, {
			layers: () => [trackRef.current, fillRef.current],
			replaces: bedRef.current,
			tune: OPTIC,
			instead: filtered
		}) : filtered();
		let x = 0;
		let scale = .65;
		const paint = () => {
			thumb.style.transform = `translate(${x}px, -50%) scale(${scale})`;
			lens.update();
		};
		const initial = latest.current.checked ? 1 : 0;
		const position = createSpring(initial, 1e3, 80, (value) => {
			x = value * latest.current.travel;
			paint();
		});
		const color = createSpring(initial, 1e3, 80, (value) => {
			for (const fill of fills) fill.style.opacity = String(unit(value));
		});
		const lift = createSpring(0, 2e3, 80, (value) => {
			scale = .65 + .25 * value;
			face.style.opacity = String(1 - .85 * unit(value));
			el.style.setProperty("--lg-lift", String(unit(value)));
			lens.setActive(value > .01);
			paint();
		});
		springs.current = {
			position,
			color
		};
		position.paint();
		color.paint();
		lift.paint();
		let gesture = null;
		let ignoreClick = false;
		const busy = () => !!gesture || el.disabled;
		const ready = drawn ? liftAhead((amount) => lift.set(amount, true), busy) : rehearsal.current = rehearse(el, () => latest.current.travel, busy);
		const sync = () => {
			position.set(latest.current.checked ? 1 : 0);
			color.set(latest.current.checked ? 1 : 0);
		};
		const settle = (next) => {
			const old = gesture;
			gesture = null;
			lift.set(0);
			if (old && el.hasPointerCapture(old.id)) el.releasePointerCapture(old.id);
			if (next === void 0 || next === latest.current.checked) return sync();
			latest.current.setChecked(next);
			requestAnimationFrame(sync);
		};
		const down = (event) => {
			if (!event.isPrimary || event.button !== 0 || el.disabled) return;
			event.preventDefault();
			ignoreClick = false;
			const box = el.getBoundingClientRect();
			gesture = {
				id: event.pointerId,
				x: event.clientX,
				y: event.clientY,
				from: latest.current.checked ? 1 : 0,
				moved: false,
				at: performance.now(),
				box,
				scale: el.offsetWidth && box.width ? box.width / el.offsetWidth : 1
			};
			el.setPointerCapture(event.pointerId);
			lift.set(1);
		};
		const move = (event) => {
			if (event.pointerId !== gesture?.id) return;
			const dx = (event.clientX - gesture.x) / gesture.scale;
			const dy = Math.abs(event.clientY - gesture.y);
			if (!held(gesture.at, gesture.moved) && dy > 10 && dy > Math.abs(dx) + 4) {
				ignoreClick = true;
				return settle();
			}
			if (!gesture.moved && Math.abs(dx) < 4) return;
			gesture.moved = true;
			const value = gesture.from + dx / latest.current.travel;
			const overshoot = value < 0 ? value : value > 1 ? value - 1 : 0;
			position.set(unit(value) + overshoot / 22);
			color.set(value > .5 ? 1 : 0);
		};
		const up = (event) => {
			if (event.pointerId !== gesture?.id) return;
			ignoreClick = true;
			const { from, x, moved, box, scale } = gesture;
			const value = from + (event.clientX - x) / scale / latest.current.travel;
			const near = event.clientY >= box.top - 24 && event.clientY <= box.bottom + 24;
			settle(moved ? value > .5 : near ? !latest.current.checked : void 0);
		};
		const keep = (event) => {
			if (gesture && event.cancelable && held(gesture.at, gesture.moved)) event.preventDefault();
		};
		const cancel = () => {
			if (!gesture) return;
			ignoreClick = true;
			settle();
		};
		const click = () => {
			if (ignoreClick) ignoreClick = false;
			else if (!el.disabled) latest.current.setChecked(!latest.current.checked);
		};
		el.addEventListener("pointerdown", down);
		el.addEventListener("pointermove", move);
		el.addEventListener("pointerup", up);
		el.addEventListener("pointercancel", cancel);
		el.addEventListener("lostpointercapture", cancel);
		el.addEventListener("touchmove", keep, { passive: false });
		el.addEventListener("click", click);
		return () => {
			springs.current = null;
			rehearsal.current = null;
			ready();
			[
				position,
				color,
				lift
			].forEach((spring) => spring.stop());
			lens.destroy();
			el.removeEventListener("pointerdown", down);
			el.removeEventListener("pointermove", move);
			el.removeEventListener("pointerup", up);
			el.removeEventListener("pointercancel", cancel);
			el.removeEventListener("lostpointercapture", cancel);
			el.removeEventListener("touchmove", keep);
			el.removeEventListener("click", click);
		};
	}, []);
	useEffect(() => {
		if (!props.disabled) rehearsal.current?.retry();
	}, [props.disabled]);
	return /* @__PURE__ */ jsxs("button", {
		ref,
		type: "button",
		role: "switch",
		"aria-checked": checked,
		className: cx("lg-switch", className),
		...props,
		children: [
			/* @__PURE__ */ jsx("span", {
				ref: bedRef,
				className: "lg-switch-bed",
				"aria-hidden": true,
				children: /* @__PURE__ */ jsx("span", {
					ref: trackRef,
					className: "lg-switch-track",
					children: /* @__PURE__ */ jsx("span", {
						ref: fillRef,
						className: "lg-switch-fill"
					})
				})
			}),
			/* @__PURE__ */ jsx("span", {
				ref: insetRef,
				className: "lg-switch-bed lg-switch-inset",
				"aria-hidden": true,
				children: /* @__PURE__ */ jsx("span", {
					className: "lg-switch-track",
					children: /* @__PURE__ */ jsx("span", {
						ref: insetFillRef,
						className: "lg-switch-fill"
					})
				})
			}),
			/* @__PURE__ */ jsx("span", {
				ref: thumbRef,
				className: "lg-switch-thumb",
				"aria-hidden": true,
				children: /* @__PURE__ */ jsx("span", {
					ref: faceRef,
					className: "lg-thumb-face"
				})
			})
		]
	});
});
// src/tab-bar.tsx
/**
* A row of tabs on glass, as iOS 26's tab bar: the selection springs between
* them, follows a drag, and lifts into a lens while held. Tabs with an `href`
* are links, and the bar is then navigation.
*/
const TabBar = /* @__PURE__ */ forwardRef(function TabBar(props, ref) {
	return /* @__PURE__ */ jsx(Segments, {
		ref,
		kind: "tab-bar",
		...props
	});
});
// src/toolbar.tsx
/**
* A window's title in its toolbar, as on macOS: a line of bold type, with a
* smaller line under it if there's more to say. Too long for the room it has,
* it's cut short.
*/
const ToolbarTitle = /* @__PURE__ */ forwardRef(function ToolbarTitle({ title, subtitle, className, ...props }, ref) {
	return /* @__PURE__ */ jsxs("div", {
		ref,
		className: cx("lg-toolbar-title", className),
		...props,
		children: [/* @__PURE__ */ jsx("span", {
			className: "lg-toolbar-title-text",
			children: title
		}), subtitle != null && subtitle !== false && /* @__PURE__ */ jsx("span", {
			className: "lg-toolbar-subtitle",
			children: subtitle
		})]
	});
});
const isGroup = (entry) => Array.isArray(entry) && entry.every((item) => item != null && typeof item === "object" && !isValidElement(item) && "label" in item);
function Group({ items }) {
	const ref = useRef(null);
	usePress(ref);
	useRefraction(ref);
	return /* @__PURE__ */ jsx("div", {
		ref,
		role: "group",
		className: "lg-glass lg-toolbar-group",
		children: items.map((item, index) => {
			const shared = {
				className: "lg-toolbar-item",
				"aria-label": item.icon == null ? void 0 : item.label,
				title: item.icon == null ? void 0 : item.label,
				onClick: item.onSelect,
				children: item.icon ?? item.label
			};
			return item.href != null && !item.disabled ? /* @__PURE__ */ jsx("a", {
				href: item.href,
				target: item.target,
				rel: item.target === "_blank" ? "noopener" : void 0,
				draggable: false,
				...shared
			}, index) : /* @__PURE__ */ jsx("button", {
				type: "button",
				"aria-pressed": item.pressed,
				disabled: item.disabled,
				...shared
			}, index);
		})
	});
}
/**
* The bar across the top of a window, as on macOS: its buttons gathered into
* groups that each float on their own piece of glass.
*/
const Toolbar = /* @__PURE__ */ forwardRef(function Toolbar({ items, className, onKeyDown, ...props }, forwardedRef) {
	const ref = useRef(null);
	useImperativeHandle(forwardedRef, () => ref.current);
	const step = (event) => {
		onKeyDown?.(event);
		if (event.defaultPrevented || !event.target.matches(".lg-toolbar-item")) return;
		const forward = getComputedStyle(ref.current).direction === "rtl" ? "ArrowLeft" : "ArrowRight";
		const back = forward === "ArrowLeft" ? "ArrowRight" : "ArrowLeft";
		const by = event.key === forward ? 1 : event.key === back ? -1 : 0;
		const edge = event.key === "Home" ? 0 : event.key === "End" ? -1 : null;
		if (!by && edge === null) return;
		const buttons = [...ref.current.querySelectorAll(".lg-toolbar-item:not(:disabled)")];
		const to = edge === null ? buttons[buttons.indexOf(event.target) + by] : buttons.at(edge);
		if (!to) return;
		event.preventDefault();
		to.focus();
	};
	return /* @__PURE__ */ jsx("div", {
		ref,
		role: "toolbar",
		className: cx("lg-toolbar", className),
		onKeyDown: step,
		...props,
		children: items.map((entry, index) => entry === "spacer" ? /* @__PURE__ */ jsx("span", { className: "lg-toolbar-spacer" }, index) : isGroup(entry) ? /* @__PURE__ */ jsx(Group, { items: entry }, index) : /* @__PURE__ */ jsx("div", {
			className: "lg-toolbar-slot",
			children: entry
		}, index))
	});
});
// src/index.ts
insertStyles(styles_default);
export { Button, Checkbox, Combobox, ContextMenu, Dialog, Glass, Input, Menu, Modal, ModalAction, ModalBody, ModalClose, ModalFooter, ModalHeader, ModalTitle, Progress, RadioGroup, ScrollArea, SearchField, SegmentedControl, Select, Sheet, Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupAction, SidebarGroupContent, SidebarGroupLabel, SidebarHeader, SidebarInset, SidebarMenu, SidebarMenuAction, SidebarMenuBadge, SidebarMenuButton, SidebarMenuItem, SidebarMenuSub, SidebarMenuSubButton, SidebarMenuSubItem, SidebarProvider, SidebarSeparator, SidebarTrigger, Slider, Spinner, Stepper, Switch, TabBar, Toolbar, ToolbarTitle, useSidebar };
