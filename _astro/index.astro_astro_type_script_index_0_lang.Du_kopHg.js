import{p as g,e as l,d as o,f as n}from"./api.UIpVSieg.js";const i=t=>t.slug?"/blog/view?slug="+encodeURIComponent(t.slug):"/blog";function m(t){return o(`<a class="card card-hover flex flex-col overflow-hidden">
      <div class="relative aspect-[16/7]" style="background: linear-gradient(140deg, color-mix(in srgb, var(--green) 18%, var(--bg-soft)), color-mix(in srgb, var(--gold) 12%, var(--bg-soft)));">
        ${t.cover?`<img src="${l(t.cover)}" alt="" class="absolute inset-0 h-full w-full object-cover" loading="lazy" />`:'<div class="absolute inset-0 flex items-center justify-center"><svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="var(--green-ink)" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="m10 9 5 3-5 3Z"/></svg></div>'}
      </div>
      <div class="flex flex-1 flex-col p-5">
        <div class="mb-2 flex flex-wrap gap-1.5">${(Array.isArray(t.tags)?t.tags.slice(0,2):[]).map(r=>`<span class="chip chip-accent !text-[10px]">${l(r)}</span>`).join("")}</div>
        <h2 class="font-bold leading-snug">${l(t.title||"")}</h2>
        <p class="mt-2 line-clamp-3 flex-1 text-sm" style="color: var(--muted);">${l(t.excerpt||"")}</p>
        <div class="mt-3 text-[11px]" style="color: var(--muted);">${n(t.published_at)} · ${l(t.author||"")}</div>
      </div>
    </a>`)}(async()=>{let t=[];try{const e=await g("/api/admin/mutate",{action:"blog.list",payload:{status:"published"}});t=(e.posts||e.data||[]).filter(a=>a.status==="published")}catch{t=[]}if(document.getElementById("blogLoading")?.remove(),!t.length){document.getElementById("blogEmpty")?.classList.remove("hidden");return}const r=[...new Set(t.flatMap(e=>Array.isArray(e.tags)?e.tags:[]))].slice(0,12);if(r.length){const e=document.getElementById("tagRow");e.classList.remove("hidden"),e.classList.add("flex"),e.innerHTML=r.map(a=>`<span class="chip">${l(a)}</span>`).join("")}document.getElementById("blogContent")?.classList.remove("hidden");const[s,...d]=t;if(s){const e=o(`<a class="card card-hover mt-10 grid overflow-hidden md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        <div class="relative min-h-[220px]" style="background: linear-gradient(140deg, color-mix(in srgb, var(--green) 22%, var(--bg-soft)), color-mix(in srgb, var(--gold) 14%, var(--bg-soft)));">
          ${s.cover?`<img src="${l(s.cover)}" alt="" class="absolute inset-0 h-full w-full object-cover" loading="lazy" />`:'<div class="absolute inset-0 flex items-center justify-center"><svg viewBox="0 0 24 24" width="42" height="42" fill="none" stroke="var(--green-ink)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="m10 9 5 3-5 3Z"/></svg></div>'}
        </div>
        <div class="flex flex-col justify-center p-7">
          <span class="chip chip-gold !text-[9px]">Latest</span>
          <h2 class="mt-3 text-2xl font-extrabold leading-snug"></h2>
          <p class="mt-2 line-clamp-3 text-sm leading-relaxed" style="color: var(--muted);"></p>
          <div class="mt-4 text-[11px]" style="color: var(--muted);"></div>
        </div>
      </a>`);e.querySelector("h2").textContent=s.title||"",e.querySelector("p.line-clamp-3").textContent=s.excerpt||"",e.querySelector(".text-[11px]").textContent=`${n(s.published_at)} · ${s.author||""}`,e.href=i(s),document.getElementById("featuredWrap").appendChild(e)}const c=document.getElementById("restGrid");for(const e of d.slice(0,29)){const a=m(e);a.href=i(e),c.appendChild(a)}})();
