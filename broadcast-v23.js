export function renderV23(o,projector,screen,h){
 const stage=document.getElementById('stage'),lower=document.getElementById('lower');
 const n=Number((document.body.dataset.theme||'').match(/^v23-(\d+)$/)?.[1]);
 const active=n>=6&&n<=17&&screen==='live'&&!!o.player;
 stage.classList.toggle('v23-active',active);stage.classList.toggle('v23-live',active&&projector);stage.dataset.v23=active?n:'';
 if(!active)return;
 const {esc,money,playerPic,stats,bidCards}=h,p=o.player,l=o.live||{};
 const title=['IPL PREMIUM','NEON HOLOGRAM','ROYAL GOLD','BID BATTLE','CRYSTAL GLASS','DIGITAL RADAR','SIDE TOWER','CARBON SPORTS','EMERALD ELITE','ULTRA COMPACT'];
 const live=['MEGA AUCTION ARENA','HOLOGRAM UNIVERSE','GOLDEN PALACE','BATTLE ARENA','DIGITAL COMMAND CENTER','CYBERPUNK 2077','PROFESSIONAL TV STUDIO','PLAYER PORTAL','AGCC SIGNATURE','GIANT LED BOARD'];
 lower.innerHTML=`<div class="v23-decor" aria-hidden="true"></div><div class="v23-photo">${playerPic(p)}</div><div class="v23-info"><small>${esc(l.status==='bidding'?'LIVE AUCTION':(l.status||'LIVE').toUpperCase())}</small><h1>${esc(p.name)}</h1><p>${esc(p.role||p.category||'')} ${p.village?' • '+esc(p.village):''}</p><div class="v23-base">BASE PRICE <b>${money(p.base)}</b></div></div><div class="v23-bids">${bidCards(o)}</div><div class="v23-stats">${stats(p)}</div>`;
}
