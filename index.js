import{a as c,S as f,i as l}from"./assets/vendor-VVWBAj3V.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const t of document.querySelectorAll('link[rel="modulepreload"]'))i(t);new MutationObserver(t=>{for(const s of t)if(s.type==="childList")for(const n of s.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&i(n)}).observe(document,{childList:!0,subtree:!0});function o(t){const s={};return t.integrity&&(s.integrity=t.integrity),t.referrerPolicy&&(s.referrerPolicy=t.referrerPolicy),t.crossOrigin==="use-credentials"?s.credentials="include":t.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(t){if(t.ep)return;t.ep=!0;const s=o(t);fetch(t.href,s)}})();function m(r){const e=new URLSearchParams({key:"38922427-a1320c38255791562f8d90b5f",q:r,image_type:"photo",orientation:"horizontal",safesearch:!0});return c.get(`https://pixabay.com/api/?${e.toString()}`).then(o=>o.data)}function u(r){return r.map(e=>`<li class="gallery-item">
  <a class="gallery-link" href=${e.largeImageURL}>
    <img class="gallery-image" src="${e.webformatURL}" alt="${e.tags}"/>
  </a>
  <ul class="img-info-list">
    <li class="img-info-item">
      <p class="info-type">Likes</p>
      <p class="img-info">${e.likes}</p>
    </li>
    <li class="img-info-item">
      <p class="info-type">Views</p>
      <p class="img-info">${e.views}</p>
    </li>
    <li class="img-info-item">
      <p class="info-type">Comments</p>
      <p class="img-info">${e.comments}</p>
    </li>
    <li class="img-info-item">
      <p class="info-type">Downloads</p>
      <p class="img-info">${e.downloads}</p>
    </li>
  </ul>
</li>`).join("")}const p=new f(".gallery a",{captionsData:"alt",captionDelay:250});function g(r){r.innerHtml=""}function y(r){r.classList.add("is-active")}function d(r){r.classList.remove("is-active")}const a={searchForm:document.querySelector(".js-form"),galleryList:document.querySelector(".js-gallery"),loader:document.querySelector(".js-loader")};function h(r){r.preventDefault();const{target:e}=r,o=e.elements["search-text"].value.trim();if(!o){l.error({message:"Search field cannot be empty. Please enter a keyword.",position:"topRight"});return}g(a.galleryList),y(a.loader),m(o).then(i=>{if(i.hits.length===0){l.error({message:"Sorry, there are no images matching your search query. Please, try again!",position:"topRight"});return}a.galleryList.innerHTML=u(i.hits),p.refresh()}).catch(i=>{console.log(i),l.warning({message:"Oops! Something went wrong. Please, try again!",position:"topRight"})}).finally(()=>{d(a.loader),r.target.reset()})}a.searchForm.addEventListener("submit",h);
//# sourceMappingURL=index.js.map
