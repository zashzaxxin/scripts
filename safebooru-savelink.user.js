// ==UserScript==
// @name         Safebooru Save
// @namespace    https://zashzaxxin.net/scripts/1dm/safebooru-savelink.user.js
// @version      0.2
// @description  Safebooru buttons to save a link
// @match        https://*.safebooru.org/*
// @run-at       document-end
// @grant        GM_addStyle
// ==/UserScript==


GM_addStyle(`.pdf-save { margin-left: 8px; padding: 6px 10px; border: 0; border-radius: 8px; background: #1466b0; color: #fff; font: 600 13px system-ui, sans-serif; }`);

//this is actually closer to a hydrus button ngl-

document.querySelectorAll('a[href*="/index.php?page=post&s=view"]').forEach((link) => {
  const button = document.createElement('button');
  button.className = 'pdf-save';
  button.textContent = 'save';
  link.after(button);
});

