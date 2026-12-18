(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=Object.assign({"./partials/Skilss.html":``,"./partials/about.html":`<section>
    <h2>Section About by Sasaha</h2>
</section>`,"./partials/contact.html":`<section class="contact">
    <h2>Contact section by Vitalii</h2>
</section>`,"./partials/experience.html":`<section>
    <h1>Тут був Тимофій </h1>
</section>`,"./partials/header.html":`<header>
    <h1>Hello World</h1>
</header>`,"./partials/hero.html":`<div class="hero">
    <div class="container">
        asd
    </div>
</div>`,"./partials/open-source.html":`<h2>open-source by matvi</h2>`});document.querySelectorAll(`[data-partial]`).forEach(t=>{let n=t.dataset.partial,r=e[`./partials/${n}.html`];if(typeof r!=`string`)throw Error(`Missing HTML partial: ${n}`);t.innerHTML=r});