/* AUREUM money formatting — ONE function for every money figure that is displayed, so a total can never read
   differently in two places (e.g. $128.50 in the card and $129 on the bar). Works in the browser (window.AureumMoney)
   and in Node (module.exports) so it can be tested. Amounts are formatted from whole cents; nothing is ever rounded
   to the nearest dollar or abbreviated (no "K"). */
(function(root){
  'use strict';
  /* "128.5" -> "128.50", 1234.5 -> "1,234.50", -5 -> "-5.00". sym is put in front (before the minus sign, as the app always did). */
  function exact(n, sym){
    n = Number(n); if(!isFinite(n)) n = 0;
    const neg = n < 0, cents = Math.round(Math.abs(n) * 100 + 1e-9);
    const whole = Math.floor(cents / 100), frac = cents % 100;
    return (sym == null ? '' : sym) + (neg && cents > 0 ? '-' : '') + String(whole).replace(/\B(?=(\d{3})+(?!\d))/g, ',') + '.' + (frac < 10 ? '0' : '') + frac;
  }
  /* Chart colours: the first seven are the AUREUM palette; after that every slice gets its own hue/shade (golden-angle hues,
     with the lightness changing every few slices), so no two slices of any chart ever share a colour. */
  const BASE = ['var(--gold-bright)','var(--emerald-light)','var(--blue)','var(--purple)','#e07a5f','#5aa9a3','#d98aa6'];
  function chartColor(i){
    i = Math.max(0, Math.floor(Number(i) || 0));
    if(i < BASE.length) return BASE[i];
    const k = i - BASE.length, hue = Math.round((k * 137.508 + 28) % 360), light = [58, 44, 70, 36][Math.floor(k / 7) % 4], sat = [62, 54][Math.floor(k / 28) % 2];
    return 'hsl(' + hue + ',' + sat + '%,' + light + '%)';
  }
  const api = { exact, chartColor };
  if(typeof module !== 'undefined' && module.exports) module.exports = api; else root.AureumMoney = api;
})(typeof window !== 'undefined' ? window : globalThis);
