import{p as o,e as i}from"./api.UIpVSieg.js";(async()=>{let s=[];try{const e=await o("/api/admin/mutate",{action:"docs.list",payload:{status:"published"}});s=(e.articles||e.data||[]).filter(t=>t.status==="published")}catch{s=[]}if(document.getElementById("docsLoading")?.remove(),!s.length){document.getElementById("docsEmpty")?.classList.remove("hidden");return}const n={};for(const e of s){const t=e.section||"General";(n[t]||=[]).push(e)}const a=document.getElementById("docsGrid");a.classList.remove("hidden"),a.classList.add("grid");for(const[e,t]of Object.entries(n)){const d=document.createElement("div");d.className="panel p-5",d.innerHTML=`
        <div class="flex items-center justify-between">
          <div class="text-xs font-extrabold uppercase tracking-widest" style="color: var(--green-ink);">${i(e)}</div>
          <span class="chip !text-[9px]">${t.length}</span>
        </div>
        <div class="mt-3 space-y-2">
          ${t.map(c=>`<a href="/docs/view?slug=${encodeURIComponent(c.slug||"")}" class="card card-hover block !rounded-xl px-4 py-3"><div class="text-sm font-semibold">${i(c.title||"")}</div>${c.excerpt?`<div class="mt-0.5 line-clamp-2 text-xs" style="color: var(--muted);">${i(c.excerpt)}</div>`:""}</a>`).join("")}
        </div>`,a.appendChild(d)}})();
