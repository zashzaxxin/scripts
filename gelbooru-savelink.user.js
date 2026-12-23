// ==UserScript==
// @name         Gelbooru Save
// @namespace    https://zashzaxxin.net/scripts/1dm/gelbooru-savelink.user.js
// @version      0.12
// @description  Adding a button ontop of Gelbooru to save a link
// @match        https://*.gelbooru.com/*
// @run-at       document-end
// @grant        GM_addStyle
// ==/UserScript==

GM_addStyle('.styled {border: 0; line-height: 2.5; padding: 0 20px; font-size: 1rem; text-align: center; color: white; text-shadow: 1px 1px 1px black; border-radius: 10px; background-color: tomato; background-image: linear-gradient(to top left,rgb(0 0 0 / 0.2),rgb(0 0 0 / 0.2) 30%,transparent);box-shadow:inset 2px 2px 3px rgb(255 255 255 / 0.6),inset -2px -2px 3px rgb(0 0 0 / 0.6);} .styled:hover {background-color: red;} .styled:active {box-shadow: inset -2px -2px 3px rgb(255 255 255 / 0.6), inset 2px 2px 3px rgb(0 0 0 / 0.6);} .divbutton{display: flex; align-items: center; justify-content: center;}');
document.getElementById('container').insertAdjacentHTML(
    'afterbegin', '<div class="divbutton"><button class="styled" type="button">Save Link</button></div>'
  );
