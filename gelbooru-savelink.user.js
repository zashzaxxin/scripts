// ==UserScript==
// @name         Gelbooru Save
// @namespace    https://zashzaxxin.net/scripts/1dm/gelbooru-savelink
// @downloadURL  https://raw.githubusercontent.com/zashzaxxin/scripts/refs/heads/1dm/gelbooru-savelink.user.js
// @updateURL  https://raw.githubusercontent.com/zashzaxxin/scripts/refs/heads/1dm/gelbooru-savelink.user.js
// @version      1.4.5
// @description  Adding toggles to Gelbooru
// @match        https://*.gelbooru.com/*
// @run-at       document-end
// @grant        GM_addStyle
// @grant        GM_download
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_log
// ==/UserScript==

//TODO:
// - [ ] A toggle to save all saved searches into a markdown file, with a list containing said searchs
// - [ ] If possible, get existing saved searches from Gelbooru. Might need cookies, or use of the API

GM_addStyle('.styled {border: 0; line-height: 2.5; padding: 0 20px; font-size: 1rem; text-align: center; color: white; text-shadow: 1px 1px 1px black; border-radius: 10px; background-color: tomato; background-image: linear-gradient(to top left,rgb(0 0 0 / 0.2),rgb(0 0 0 / 0.2) 30%,transparent);box-shadow:inset 2px 2px 3px rgb(255 255 255 / 0.6),inset -2px -2px 3px rgb(0 0 0 / 0.6);} .styled:hover {background-color: red;} .styled:active {box-shadow: inset -2px -2px 3px rgb(255 255 255 / 0.6), inset 2px 2px 3px rgb(0 0 0 / 0.6);} .divtoggle{display: flex; align-items: center; justify-content: center;}');

//document.getElementById('myTopnav').insertAdjacentHTML( 'beforeend', '<a href="index.php?page=wiki&amp;s=list">Wiki</a>');

//const header = document.querySelector('#container header');
//header.insertAdjacentHTML( 'beforeend', '<div class="divtoggle"><button class="styled" type="button">Save Link</button></div>');

//Save a search//
document.getElementById('container').insertAdjacentHTML(
    'afterbegin', '<div class="divtoggle"><button class="styled" type="button">Save Link</button></div>'
);

document.getElementById('container').insertAdjacentHTML(
    'afterbegin', '<div id="posts-list"></div>'
);
var posts = GM_getValue('posts', []);
const postList = document.getElementById('posts-list');
postList.innerHTML = JSON.stringify(posts, null, 2);

//https://gelbooru.com/gridStyle.css?16h
//was able to find where the CSS is
GM_addStyle(`
    article.thumbnail-preview {
        position: relative;
    }
    article.thumbnail-preview toggle {
        position: absolute;
        bottom: 12px;
        right: 12px;
        z-index: 1;
    }
    .post {
        margin-left: 8px;
        padding: 6px 10px;
        border: 0;
        border-radius: 20px;
        background: #1466b0;
        color: #fff;
        font: 600 13px system-ui, sans-serif;
    }
    .post.save {
        margin-left: 8px;
        padding: 6px 10px;
        border: 0;
        border-radius: 8px;
        background: #1466b0;
        color: #fff;
        font: 600 13px system-ui, sans-serif;
    }
    .post.saved {
        background: #b0149d;
    }
    .post.save {
        margin-left: 8px;
        padding: 6px 10px;
        border: 0;
        border-radius: 8px;
        background: #1466b0;
        color: #fff;
        font: 600 13px system-ui, sans-serif;
    }

    .post input {
        display: none;
    }

    .save-icon {
        position: absolute;
        cursor: pointer;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background-color: #333;
        transition: 0.4s;
        border-radius: 34px;
    }

    .post-icon:before {
        position: absolute;
        content: "";
        height: 26px;
        width: 26px;
        left: 4px;
        bottom: 4px;
        background-color: #FFF;
        transition: 0.4s;
        border-radius: 50%;
    }

    input:checked + .post-icon {
        background-color: #060;
    }

    input:checked + .post-icon:before {
        transform: translateX(26px);
    }
    `);
GM_addStyle(`.post-saved { margin-left: 8px; padding: 6px 10px; border: 0; border-radius: 8px; background: #b0149d; color: #fff; font: 600 13px system-ui, sans-serif; }`);

document.querySelectorAll('a[href*="/index.php?page=post&s=view&id="]').forEach((link) => {
    const toggle = document.createElement('toggle');
    toggle.classList.add('post');
    toggle.textContent = 'Save';

    if (posts.includes(link.href)) {
        toggle.classList.add('saved');
        toggle.textContent = 'Saved';
    };

    toggle.addEventListener('click', (event) => {
        event.preventDefault();

        if (posts.includes(link.href)) {
            var index = posts.indexOf(link.href);
            posts.splice(index,1);
            GM_setValue('posts', posts);
        } else {
            posts.push(link.href);
            posts = [...new Set(posts)];
            GM_setValue('posts', posts);
        }

        toggle.classList.toggle('saved');
        if (toggle.classList.contains('saved')) {
            toggle.textContent = 'Saved';
        } else {
            toggle.textContent = 'Save';
        }
    });
    link.after(toggle);
});


