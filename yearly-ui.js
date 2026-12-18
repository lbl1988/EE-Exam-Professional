'use strict';
function closeAnnualPlayer(){
  $('annualVideo').replaceChildren();
  $('annualPlayer').hidden=true;
  document.querySelectorAll('.annual-play').forEach(button=>button.setAttribute('aria-pressed','false'));
}
function openAnnualPlayer(item,button){
  const frame=document.createElement('iframe');
  frame.src=`https://player.bilibili.com/player.html?bvid=${encodeURIComponent(item.bvid)}&page=1&high_quality=1&autoplay=0`;
  frame.title=`视频：${item.title}`;
  frame.allow='fullscreen; picture-in-picture';
  frame.allowFullscreen=true;
  frame.referrerPolicy='strict-origin-when-cross-origin';
  $('annualVideo').replaceChildren(frame);
  $('annualPlayerTitle').textContent=item.title;
  $('annualPlayerOriginal').href=`https://www.bilibili.com/video/${item.bvid}/`;
  $('annualPlayer').hidden=false;
  document.querySelectorAll('.annual-play').forEach(control=>control.setAttribute('aria-pressed',String(control===button)));
  $('annualPlayer').scrollIntoView({behavior:'smooth',block:'start'});
}
function renderAnnualResources(){
  closeAnnualPlayer();
  const year=$('annualYear').value,direction=$('annualDirection').value;
  const filtered=annualResources.filter(r=>(year==='all'||String(r.year)===year)&&(direction==='all'||r.direction===direction));
  const list=$('annualList');list.replaceChildren();
  for(const item of filtered){
    const article=document.createElement('article');article.className='annual-card';
    const meta=document.createElement('div');meta.className='annual-meta';meta.textContent=`${item.year}  /  ${item.scope}`;
    const title=document.createElement('h4');title.textContent=item.title;
    const publisher=document.createElement('p');publisher.textContent=`发布者：${item.publisher} · 视频讲解`;
    const actions=document.createElement('div');actions.className='annual-actions';
    const play=document.createElement('button');play.type='button';play.className='annual-play';play.textContent='▶ 站内播放';play.setAttribute('aria-pressed','false');play.setAttribute('aria-label',`站内播放：${item.title}`);play.addEventListener('click',()=>openAnnualPlayer(item,play));
    const link=document.createElement('a');link.href=`https://www.bilibili.com/video/${item.bvid}/`;link.target='_blank';link.rel='noopener noreferrer';link.textContent='查看原视频 ↗';
    actions.append(play,link);article.append(meta,title,publisher,actions);list.append(article);
  }
  $('annualCount').textContent=`${filtered.length} 条资料`;$('annualEmpty').hidden=filtered.length>0;
}
$('annualPlayerClose').addEventListener('click',closeAnnualPlayer);
$('annualYear').addEventListener('change',renderAnnualResources);
$('annualDirection').addEventListener('change',renderAnnualResources);
renderAnnualResources();
