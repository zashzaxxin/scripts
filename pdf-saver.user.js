// ==UserScript==
// @name         One-tap PDF Saver
// @namespace    https://example.dev/userscripts
// @version      1.0.0
// @description  Adds a Save button next to every PDF link
// @match        https://docs.example.com/*
// @grant        GM_download
// @grant        GM_addStyle
// ==/UserScript==

GM_addStyle(`.pdf-save { margin-left: 8px; padding: 6px 10px; border: 0; border-radius: 8px;
  background: #1466b0; color: #fff; font: 600 13px system-ui, sans-serif; }`);

document.querySelectorAll('a[href$=".pdf"]').forEach((link) => {
    const button = document.createElement('button');
    button.className = 'pdf-save';
    button.textContent = 'Save';
    button.addEventListener('click', (event) => {
        event.preventDefault();
        GM_download({
            url: link.href,
            name: decodeURIComponent(link.pathname.split('/').pop()),
            headers: { Referer: location.href },
            onprogress: (p) => { if (p.total > 0) button.textContent = Math.round(p.loaded / p.total * 100) + '%'; },
            onload: () => { button.textContent = 'Accepted'; },
            onerror: (e) => { button.textContent = e.error === 'not_permitted' ? 'Not allowed' : 'Failed'; },
        });
    });
    link.after(button);
});
