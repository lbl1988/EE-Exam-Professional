'use strict';
const topics = {
  supply: [
    ['负荷计算与负荷分级','计算负荷、需要系数、负荷等级与供电要求'],
    ['供配电系统与电源','电源方案、接线方式、供电可靠性'],
    ['短路电流与设备选择','短路计算、设备额定参数与动热稳定'],
    ['变配电所与主接线','变压器选择、主接线与运行方式'],
    ['导体与电缆','截面选择、载流量、电压损失与敷设'],
    ['继电保护与自动装置','保护配置、选择性及配合'],
    ['接地与电气安全','接地系统、防触电与等电位联结'],
    ['照明与建筑电气','照明质量、应急照明与节能']
  ],
  generation: [
    ['电力系统规划与接入','系统接入、电压等级与运行方式'],
    ['发电厂电气主接线','主接线方案、厂用电与可靠性'],
    ['变电站电气主接线','变压器选择、接线形式与设备布置'],
    ['短路电流与电气设备','短路计算、设备选择与校验'],
    ['输电线路','线路路径、导线选择与电气参数'],
    ['过电压与绝缘配合','雷电过电压、操作过电压与防护'],
    ['继电保护与系统自动化','保护配置、安全自动装置与调度自动化'],
    ['接地与电气安全','接地网、接触电压与跨步电压']
  ]
};
const questions = [
  {tag:'负荷与供电', title:'进行供配电方案设计时，确定负荷等级的主要依据是什么？', options:['用电设备的颜色','中断供电造成的后果及影响','变压器的安装年份','电缆的生产厂家'], correct:1, explanation:'负荷分级应根据中断供电对人身安全、生产、公共秩序等造成的后果进行判断，并结合现行规范及具体工程条件。'},
  {tag:'设备选择', title:'选择电气设备时，除正常运行条件外，还应考虑下列哪项？', options:['短路时的动稳定与热稳定','设备包装尺寸','设备外壳颜色','安装人员数量'], correct:0, explanation:'设备应满足正常运行的额定参数要求，并按适用条件校验短路时的动稳定和热稳定。具体校验方法需依据现行规范。'},
  {tag:'电气安全', title:'等电位联结的主要目的是什么？', options:['提高线路频率','降低同时可触及导电部分之间的电位差','增加变压器容量','代替所有保护电器'], correct:1, explanation:'等电位联结通过连接相关导电部分，降低其间可能出现的电位差；它应与其他保护措施配合使用。'}
];
[...moreQuestions,...additionalQuestions,...outlineQuestions].forEach(([tag,title,options,correct,explanation])=>questions.push({tag,title,options,correct,explanation}));
const key = 'ee-professional-progress-v1';
let state = {direction:'supply', completed:{supply:[],generation:[]}, answered:[]};
try { const saved=JSON.parse(localStorage.getItem(key)); if(saved && ['supply','generation'].includes(saved.direction) && Array.isArray(saved.completed?.supply) && Array.isArray(saved.completed?.generation) && Array.isArray(saved.answered)) state=saved; } catch (_) {}
state.wrong = Array.isArray(state.wrong) ? state.wrong.filter(i=>Number.isInteger(i)&&i>=0&&i<questions.length) : [];
state.plan = Array.isArray(state.plan) ? state.plan : [];
state.note = typeof state.note === 'string' ? state.note : '';
let questionIndex=0; let wrongOnly=false; let questionQuery="";
function matchingQuestions(){return questions.map((q,i)=>({q,i})).filter(({q,i})=>(!wrongOnly||state.wrong.includes(i))&&`${q.tag} ${q.title} ${q.explanation}`.toLowerCase().includes(questionQuery)).map(x=>x.i);}
function refreshMatches(){const matches=matchingQuestions();$("questionMatches").textContent=`${matches.length} / ${questions.length} 题`;return matches;}
const $ = id => document.getElementById(id);
function save(){try{localStorage.setItem(key,JSON.stringify(state));}catch(_){document.querySelector('.save-status').textContent='浏览器存储不可用';}}
function renderTopics(){
 const list=topics[state.direction], done=state.completed[state.direction];
 const query=$('search').value.trim().toLowerCase();
 $('topicList').replaceChildren();
 list.forEach(([title,desc],index)=>{
  if(!`${title} ${desc}`.toLowerCase().includes(query)) return;
  const row=document.createElement('div'); row.className='topic-row';
  const number=document.createElement('span');number.className='topic-number';number.textContent=String(index+1).padStart(2,'0');
  const info=document.createElement('div');info.className='topic-info';const heading=document.createElement('strong');heading.textContent=title;const p=document.createElement('p');p.textContent=desc;info.append(heading,p);
  const button=document.createElement('button');const isDone=done.includes(index);button.className='check'+(isDone?' done':'');button.textContent=isDone?'✓ 已完成':'标记完成';button.setAttribute('aria-pressed',String(isDone));button.setAttribute('aria-label',`${title}：${isDone?'取消完成':'标记完成'}`);button.addEventListener('click',()=>{state.completed[state.direction]=isDone?done.filter(i=>i!==index):[...done,index];save();renderTopics();});
  const detail=document.createElement('details');detail.className='lesson';const summary=document.createElement('summary');summary.textContent='学习要点';const body=document.createElement('div');const first=document.createElement('p');first.textContent=lessons[state.direction][index][1];const second=document.createElement('p');second.textContent=lessons[state.direction][index][2];body.append(first,second);detail.append(summary,body);info.append(detail);row.append(number,info,button);$('topicList').append(row);
 });
 $('empty').hidden=$('topicList').children.length>0;
 const count=done.filter(i=>Number.isInteger(i)&&i>=0&&i<list.length).length;const percent=Math.round(count/list.length*100);
 $('topicCount').textContent=String(list.length).padStart(2,'0');$('doneCount').textContent=String(count).padStart(2,'0');$('progressText').textContent=percent+'%';$('heroPercent').textContent=percent+'%';
 $('directionDescription').textContent=state.direction==='supply'?'从负荷计算到供配电系统，建立完整的设计思路。':'从系统接入到发输变电设施，梳理工程设计脉络。';
 document.querySelectorAll('.direction-btn').forEach(b=>{const active=b.dataset.direction===state.direction;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active));});
}
function renderQuestion(){
 const q=questions[questionIndex];$('questionTag').textContent=q.tag;$('questionNumber').textContent=`${String(questionIndex+1).padStart(2,'0')} / ${String(questions.length).padStart(2,'0')}`;$('questionTitle').textContent=q.title;$('answer').hidden=true;$('answer').textContent='';$('options').replaceChildren();
 q.options.forEach((text,index)=>{const button=document.createElement('button');button.className='option';button.textContent=`${String.fromCharCode(65+index)}.  ${text}`;button.addEventListener('click',()=>{document.querySelectorAll('.option').forEach((el,i)=>{el.disabled=true;if(i===q.correct)el.classList.add('correct');else if(i===index)el.classList.add('wrong');});$('answer').textContent=`${index===q.correct?'回答正确':'再巩固一下'} · 正确答案：${String.fromCharCode(65+q.correct)}。${q.explanation}`;$('answer').hidden=false;if(!state.answered.includes(questionIndex))state.answered.push(questionIndex); if(index!==q.correct&&!state.wrong.includes(questionIndex))state.wrong.push(questionIndex);else if(index===q.correct)state.wrong=state.wrong.filter(i=>i!==questionIndex);$('practiceCount').textContent=state.answered.length;save();});$('options').append(button);});
}
document.querySelectorAll('.direction-btn').forEach(button=>button.addEventListener('click',()=>{state.direction=button.dataset.direction;save();renderTopics();}));
$('search').addEventListener('input',renderTopics);$('nextQuestion').addEventListener('click',()=>{const matches=refreshMatches();if(!matches.length){$('answer').hidden=false;$('answer').textContent='当前筛选没有题目，请更换关键词或退出错题模式。';return;}const next=matches.find(i=>i>questionIndex);questionIndex=next===undefined?matches[0]:next;renderQuestion();});$('questionSearch').addEventListener('input',e=>{questionQuery=e.target.value.trim().toLowerCase();const matches=refreshMatches();if(matches.length){questionIndex=matches[0];renderQuestion();}else{$('answer').hidden=false;$('answer').textContent='没有匹配的题目，请更换关键词。';}});refreshMatches();$('practiceCount').textContent=state.answered.length;renderTopics();renderQuestion();
