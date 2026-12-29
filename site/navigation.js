document.addEventListener('DOMContentLoaded',()=>{const basePath='',localized=n=>window.wordFor?.(n)||n,formatPages=[],misciftTools=[{"name": "Classroom timer", "path": "classroom-timer.html"}, {"name": "Random name picker", "path": "random-name-picker.html"}, {"name": "Group maker", "path": "group-maker.html"}, {"name": "Station rotation planner", "path": "station-rotation-planner.html"}, {"name": "Projector board", "path": "projector-board.html"}, {"name": "All tools", "path": "tools.html"}, {"name": "Comparisons", "path": "comparisons.html"}, {"name": "Media", "path": "media-library.html"}, {"name": "Docs", "path": "docs.html"}, {"name": "Guides", "path": "guides.html"}, {"name": "Benchmarks", "path": "benchmarks.html"}, {"name": "Countries and languages", "path": "countries.html"}, {"name": "About us", "path": "about.html"}, {"name": "Support", "path": "support.html"}, {"name": "Privacy policy", "path": "privacy.html"}, {"name": "Terms of service", "path": "terms.html"}, {"name": "License", "path": "license.html"}, {"name": "Contact", "path": "contact.html"}, {"name": "Status", "path": "status.html"}, {"name": "Principles", "path": "manifesto.html"}, {"name": "Donate", "path": "donate.html"}, {"name": "Donation terms", "path": "donation-terms.html"}, {"name": "Review guidelines", "path": "review-guidelines.html"}, {"name": "Security and compliance", "path": "security-and-compliance.html"}, {"name": "Legal", "path": "legal.html"}, {"name": "Knowledge base", "path": "info.html"}, {"name": "Class tools", "path": "class-tools.html"}, {"name": "Lesson planning", "path": "lesson-planning.html"}];
    const search = document.getElementById('search-container');
    const trigger = document.getElementById('search-toggle');
    const field = document.getElementById('hero-search');
    const matches = document.getElementById('search-dropdown');
    function showSearch(open) {
        search.hidden = !open;
        document.body.classList.toggle('search-open',open);
        trigger.setAttribute('aria-label',open?'Close search':'Search tools');
        trigger.firstElementChild.className='fa-solid '+(open?'fa-xmark':'fa-magnifying-glass');
        trigger.setAttribute('aria-expanded',String(open));
        if (open) {
            dismissNav();
            field.focus();
            field.select();
        }
    }
    trigger.onclick = () => showSearch(search.hidden);
    field.oninput = () => {
        const taskLookup={"classroom-timer.html":["start a five minute quiet reading countdown","classroom timer","silent reading","time a two minute warm up","lesson countdown","bell work","count down the last minute of a quiz","exam timer","assessment time","time a short classroom break","break timer","transition time"],"random-name-picker.html":["choose a student to present first","random name picker","student selection","draw a name from a class list","name randomizer","turn taking","pick the next discussion speaker","student picker","discussion order","choose a numbered seat at random","random seat picker","anonymous participation"],"group-maker.html":["split 24 students into teams","random group maker","team assignment","pair students for a reading exercise","partner generator","paired work","make small groups for a workshop","team generator","collaborative learning","divide a class for a debate","class splitter","debate teams"],"station-rotation-planner.html":["plan four rotating activity stations","station planner","learning centers","schedule a science lab rotation","rotation timer","lab groups","organize groups for math stations","group rotation","math centers","arrange a circuit of classroom activities","station schedule","rotation chart"],"projector-board.html":["display instructions on a classroom screen","projector board","classroom display","show the next task to the whole room","teacher board","activity prompts","put a writing prompt on the projector","lesson display","writing activity","display a morning task on screen","class board","morning routine"]};
        const compact = text => text.normalize('NFD').toLowerCase().replace(/[^\p{L}\p{N}]/gu,'');
        const query = compact(field.value.trim().replace(/^(?:how do i|which browser tool can i use to)\s+/i,''));
        matches.replaceChildren();
        if (!query) return;
 const tools=misciftTools.filter(t=>[t.name,localized(t.name),...(taskLookup[t.path]||[])].some(n=>compact(n).includes(query)));
         for (const tool of tools) {
            const link = document.createElement('a');
            link.href = basePath + tool.path;
            link.textContent = localized(tool.name);
            const row = document.createElement('li');
            row.append(link);
            matches.append(row);
        }
        if (!tools.length) matches.innerHTML = '<li>No tools found</li>';
        matches.scrollTop = 0;
    };
    search.onkeydown = e => {
        const first = matches.querySelector('a');
        if (e.key === 'Enter' && e.target === field) first?.click();
        if (['ArrowDown','ArrowUp'].includes(e.key)) {
            e.preventDefault();
            const row = e.target.closest('li');
            const next = e.key === 'ArrowDown' ? row?.nextElementSibling : row?.previousElementSibling;
            (next?.firstElementChild || (row ? field : first))?.focus();
        }
    };
    document.addEventListener('click', e => {
        if (!search.contains(e.target) && !trigger.contains(e.target)) showSearch(false);
    });
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && !search.hidden) { showSearch(false); trigger.focus(); }
    });
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    if (mobileBtn && navLinks) {
        mobileBtn.addEventListener('click', () => {
            mobileBtn.setAttribute('aria-expanded', String(navLinks.classList.toggle('nav-active')));
        });
    }

    const dropBtns = document.querySelectorAll('.dropbtn');
    dropBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const content = btn.nextElementSibling;
            if (content.style.display === 'block') {
                content.style.display = 'none';
            } else {
                document.querySelectorAll('.dropdown-content').forEach(c => c.style.display = 'none');
                content.style.display = 'block';
            }
        });
    });

    function dismissNav() {
        navLinks?.classList.remove('nav-active');
        mobileBtn?.setAttribute('aria-expanded','false');
        dropBtns.forEach(btn => btn.nextElementSibling.style.display = 'none');
    }
    document.addEventListener('click', e => { if (!e.target.closest('header')) dismissNav(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') dismissNav(); });
    const closeMenus = document.querySelectorAll('.close-menu');
    closeMenus.forEach(btn => {
        btn.addEventListener('click', () => {
            btn.closest('.dropdown-content').style.display = 'none';
        });
    });
});

// Background canvas
// Static edge artwork. No animation loop, file access or pointer tracking.
document.addEventListener('DOMContentLoaded', () => {
  const canvas = document.createElement('canvas')
  canvas.className = 'page-art'
  canvas.setAttribute('aria-hidden', 'true')
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  document.body.append(canvas)

  function paint() {
    const w = canvas.clientWidth, h = canvas.clientHeight
    if (!w || !h) return
    const scale = Math.min(Math.max(1, window.devicePixelRatio || 1), 2, Math.sqrt(2000000 / (w*h)))
    canvas.width = Math.round(w*scale)
    canvas.height = Math.round(h*scale)
    ctx.scale(canvas.width/w, canvas.height/h)
    const narrow = w < 720
    const width = w * (narrow ? .30 : .39)
    const ink = (alpha) => 'rgba(0,105,99,'+alpha+')'

    for (const right of [false,true]) {
      ctx.save()
      if (right) {
        ctx.translate(w,0)
        ctx.scale(-1,1)
      }
      // Light beneath the folds vanishes before the page content begins.
      const glow = ctx.createRadialGradient(0,h*.34,0,0,h*.34,width)
      glow.addColorStop(0,'rgba(98,219,204,.16)')
      glow.addColorStop(1,'rgba(98,219,204,0)')
      ctx.fillStyle = glow
      ctx.fillRect(0,0,width,h)
      if (narrow) ctx.translate(0, 52)
      const edge = ctx.createLinearGradient(0,0,width,0)
      edge.addColorStop(0,ink(.36))
      edge.addColorStop(.34,ink(.23))
      edge.addColorStop(.75,ink(.06))
      edge.addColorStop(1,ink(0))
      ctx.strokeStyle = ctx.fillStyle = edge
      ctx.lineWidth = .95
      const path = (t) => {
        ctx.moveTo(-3,h*((right ? .18:.36)+t*.47))
        ctx.bezierCurveTo(
          width*.24,h*((right ? .88:-.12)+t*(right ? -.51:.32)),
          width*.46,h*((right ? -.09:.75)+t*(right ? .25:-.57)),
          width,h*((right ? .24:.06)+t*.14))
      }
      const count = narrow ? 6 : 12
      for(let j=0;j<=count;j++){
        const t=j/count
        ctx.beginPath()
        path(t)
        ctx.globalAlpha = .3+.55*Math.sin(Math.PI*t)
        ctx.stroke()
      }
      // A single translucent fold along the outside of the linework.
      ctx.beginPath()
      path(.12)
      ctx.lineTo(width,h*.22)
      ctx.bezierCurveTo(width*.45,h*.57,width*.25,h*.16,-3,h*(right ? .36:.76))
      ctx.closePath()
      ctx.globalAlpha=.16
      ctx.fill()
      ctx.restore()
    }
    const fade = ctx.createLinearGradient(0,0,0,h)
    fade.addColorStop(0,'rgba(0,0,0,.25)')
    fade.addColorStop(.2,'black')
    fade.addColorStop(.52,'black')
    fade.addColorStop(.94,'transparent')
    ctx.globalCompositeOperation='destination-in'
    ctx.fillStyle=fade
    ctx.fillRect(0,0,w,h)
  }
  if ('ResizeObserver' in window) new ResizeObserver(paint).observe(canvas)
  else paint()
})
const themeBtn=document.querySelector('.theme-toggle')
function applyTheme(t){document.documentElement.dataset.theme=t;themeBtn.setAttribute('aria-label',t==='dark'?'Switch to light mode':'Switch to dark mode')}
applyTheme(document.documentElement.dataset.theme)
themeBtn.onclick=()=>{const t=document.documentElement.dataset.theme==='dark'?'light':'dark';applyTheme(t);try{localStorage.setItem('miscift.theme',t)}catch{}}
const directory=document.querySelector('#toolSearch')
if(directory){
 const filter=document.querySelector('#category-select')
 function refresh(){
  let count=0
  for(const section of document.querySelectorAll('[data-group]')){
   let n=0
   for(let item of section.querySelectorAll('li')){
    item.hidden=!(filter.value==='all'||filter.value===section.dataset.group)||!item.textContent.toLowerCase().includes(directory.value.toLowerCase().trim())
    if(!item.hidden)n++
   }
   section.hidden=!n;count+=n
  }
  document.querySelector('#total').textContent=count
  for(const button of document.querySelectorAll('[data-filter]'))button.setAttribute('aria-pressed',button.dataset.filter===filter.value)
 }
 for(const button of document.querySelectorAll('[data-filter]'))button.onclick=()=>{filter.value=button.dataset.filter;refresh()}
 filter.onchange=directory.oninput=refresh;document.querySelector('#clear-tools').onclick=()=>{directory.value='';filter.value='all';refresh();directory.focus()};refresh()
}
