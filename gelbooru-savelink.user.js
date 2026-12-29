// ==UserScript==
// @name         Gelbooru Save
// @namespace    https://zashzaxxin.net/scripts/1dm/gelbooru-savelink
// @downloadURL  https://raw.githubusercontent.com/zashzaxxin/scripts/refs/heads/1dm/gelbooru-savelink.user.js
// @updateURL    https://raw.githubusercontent.com/zashzaxxin/scripts/refs/heads/1dm/gelbooru-savelink.user.js
// @version      3.2.6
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
// - [ ] make it so that when favouriting, it also adds to the list
// - [x] option to add to list without favouriting in the actual post view
// - [x] Make Links saved remove the tags at the end IF there is any
// - [ ] Make posts that are already favourited have a different colour border
// - [x] Make posts that are already saved have a different colour border
// - [x] Make it so that the display only shows posts that are... well shown at that moment
// - [x] Save for the small image options at the bottom ya
// - [x] Make it so taht videos actually... work T~T
// - [ ]
//

// Note that... I am aware the way it highlights the images, causes it to shrink a little. I know the way to circumvent that is to instead of bordering the image, you border the action like- container of the image/anchor the image exists in.... but i don't really care enough....

////////////STYLE////////////
//GM_addStyle('.styled {border: 0; line-height: 2.5; padding: 0 20px; font-size: 1rem; text-align: center; color: white; text-shadow: 1px 1px 1px black; border-radius: 10px; background-color: tomato; background-image: linear-gradient(to top left,rgb(0 0 0 / 0.2),rgb(0 0 0 / 0.2) 30%,transparent);box-shadow:inset 2px 2px 3px rgb(255 255 255 / 0.6),inset -2px -2px 3px rgb(0 0 0 / 0.6);} .styled:hover {background-color: red;} .styled:active {box-shadow: inset -2px -2px 3px rgb(255 255 255 / 0.6), inset 2px 2px 3px rgb(0 0 0 / 0.6);} .divtoggle{display: flex; align-items: center; justify-content: center;}');

//document.getElementById('myTopnav').insertAdjacentHTML( 'beforeend', '<a href="index.php?page=wiki&amp;s=list">Wiki</a>');

//const header = document.querySelector('#container header');
//header.insertAdjacentHTML( 'beforeend', '<div class="divtoggle"><button class="styled" type="button">Save Link</button></div>');


//https://gelbooru.com/gridStyle.css?16h
//was able to find where the CSS is
GM_addStyle(`
    scrollebox {
        position: relative;
    }
    scrollebox toggle {
        position: sticky;
        right: 0;
    }
    section.image-container.saved {
        border: 4px dashed darkgreen;
    }
    video.gelcomVideoPlayer.saved {
        border: 4px dashed darkgreen;
    }
    `);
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
    a.saved {
        border: 4px dashed darkgreen;
    }
    img.saved {
        border: 4px dashed darkgreen;
    }
    .saved {
        border: 4px dashed darkgreen;
    }
    .post {
        padding: 5px 10px;
        border: 0;
        border-radius: 20px;
        background-color: rgba(31, 129, 253, 0.5);
        color: #fff;
        font: 600 13px system-ui, sans-serif;
    }
    .post.saved {
        background: #b0149d;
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
/////////////////////////////

var posts   = GM_getValue('posts', []);
var pages   = GM_getValue('pages', []);
var currentPosts = [];

var _posts  = GM_getValue('posts', []);

//for a function to create a toggle, it needs to have access to:
// - the container that will host the anchor AND the toggle
// - the anchor itself (which will be an image)
function saveToggle(link) { //I might need the usage of passing a function if I wish to abstract this away. Unfortunately, that will have to wait UwU
    const toggle = document.createElement('toggle');
};

//document.getElementById('container').insertAdjacentHTML(
//    'afterbegin', '<div class="divtoggle"><button class="styled" type="button">Save Link</button></div>'
//);
const fullURL = window.location.href;
const handler = fullURL.split('&s=')[1].split("&")[0];
switch(handler) {
    case "view": //matches single "post" pages
        const actionBar = document.getElementById('scrollebox');
        const toggle    = document.createElement('toggle');
        toggle.classList.add('post');
        toggle.textContent = 'Save';
        const url  = fullURL.split('&tags=');
        const post = url[0];
        const mediaContainer = document.querySelector("section.image-container, #gelcomVideoPlayer");

        if (posts.includes(post)) {
            mediaContainer.classList.add('saved');
            toggle.classList.add('saved');
            toggle.textContent = 'Saved';
        };
        toggle.addEventListener('click', (event) => {
            event.preventDefault();

            if (posts.includes(post)) {
                var index = posts.indexOf(post);
                posts.splice(index,1);
                GM_setValue('posts', posts);
            } else {
                posts.push(post);
                posts = [...new Set(posts)];
                GM_setValue('posts', posts);
            }

            mediaContainer.classList.toggle('saved');
            toggle.classList.toggle('saved');
            if (toggle.classList.contains('saved')) {
                toggle.textContent = 'Saved';
            } else {
                toggle.textContent = 'Save';
            }
        });
        actionBar.append(toggle);
//break is not here for a reason.
    case "list": //matches "comment" and "post" lists
        //document.querySelectorAll('a[href*="/index.php?page=post&s=view&id="]').forEach((link) => {
        document.querySelectorAll('a[href*="page=post"][href*="s=view"]').forEach((link) => {
            const url  = link.href.split('&tags=');
            const post = url[0];
            const tags = url[1]; //this is bound to be undefined if there is no tags.
            const toggle = document.createElement('toggle');
            toggle.classList.add('post');
            toggle.textContent = 'Save';

            let borderElement = link;
            if ( handler === "view" ) {
                borderElement = link.querySelector("img");
            };

            if (posts.includes(post)) {
                borderElement.classList.add('saved');
                toggle.classList.add('saved');
                toggle.textContent = 'Saved';
                currentPosts.push(post);
            };

            toggle.addEventListener('click', (event) => {
                event.preventDefault();

                if (posts.includes(post)) {
                    var index = posts.indexOf(post);
                    posts.splice(index,1);
                    GM_setValue('posts', posts);
                } else {
                    const date = new Date().toISOString();
                    posts.push(post);
                    posts = [...new Set(posts)];
                    GM_setValue('posts', posts);
                }

                borderElement.classList.toggle('saved');
                toggle.classList.toggle('saved');
                if (toggle.classList.contains('saved')) {
                    toggle.textContent = 'Saved';
                } else {
                    toggle.textContent = 'Save';
                }
            });
            link.after(toggle);
        });
        if(fullURL.includes("page=post")) { //exclude non-post pages like "comment"
            document.getElementById('container').insertAdjacentHTML(
              'afterbegin', '<div id="posts-list"></div>'
            );
            
            const postList = document.getElementById('posts-list');
            postList.innerHTML = JSON.stringify(currentPosts, null, 2);
        };
        break;
};


