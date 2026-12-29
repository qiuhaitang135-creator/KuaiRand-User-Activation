const clips=['日落前的山脊','清晨的湖面','山里的蓝调时刻']
const liked=[false,false,false],saved=[false,false,false],comments=['','','']
let following=false,opened=1
const glyph=d=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`
function preview(i,v){
 scene=opened=i
 version=v
 if(scene)following=false
 else comments[clip]=''
 render()
}
function openScene(i){scene=i;opened=i;render()}
function changeClip(i){clip=(i+3)%3;elapsed=0;paused=false;opened=-1;render()}
function pauseVideo(){
 paused=!paused
 $('play').innerHTML=paused?'<span class="pause">▶</span>':''
 $('play').setAttribute('aria-label',paused?'播放':'暂停')
 if(paused)cancelAnimationFrame(frame)
 else animate()
}
function closePanel(){opened=-1;render()}
function panel(){
 if(opened<0)return ''
 return `<div class="sheet" role="region" aria-label="${scene?'作者详情':'评论列表'}">
 <div class="row between"><b>${scene?'作者主页':'评论 '+([126,68,205][clip]+Number(!!comments[clip]))}</b><button class="close" aria-label="关闭" onclick="closePanel()">×</button></div>
 ${scene?`<div class="row" style="margin:14px 0"><div class="avatar">山</div><div><b>山川日记</b><br><small>苏州 · 周末徒步记录</small></div></div>
 ${version&&!following?'<div class="suggest" id="hint"><span class="annotation">新增 · 系列预览</span><b>苏州周末徒步 · 共 6 条</b><br>下一站，去灵岩山看日落<br><button onclick="dismiss()">暂时不用</button></div>':''}
 <button id="action" style="width:100%" class="send" onclick="follow()">${following?'已关注':'＋ 关注'}</button>
 <div class="posts">${clips.map((name,i)=>`<button onclick="changeClip(${i})"><canvas width="180" height="180" id="thumb${i}"></canvas><span>${name}</span></button>`).join('')}</div>`:
 `<div class="reply"><i>林</i><div><small>小林　·　昨天</small><br>${['山顶的视野太好了','湖面像镜子一样','这个时间的天空真好看'][clip]}</div></div>
 <div class="reply"><i style="background:#dce9eb;color:#32455a">七</i><div><small>七月　·　2 小时前</small><br>周末也想去走一趟</div></div>
 ${version&&!comments[clip]?'<div class="suggest" id="hint"><span class="annotation">新增 · 评论开头</span><div class="row between"><button onclick="fill()">问问路线</button><button class="muted" onclick="dismiss()">收起</button></div></div>':''}
 <form onsubmit="send();return false"><input id="msg" maxlength="80" placeholder="说点什么…" aria-label="评论内容"><button class="send" aria-label="模拟发布">发送</button></form>`}
 <div id="result" role="status"></div></div>`
}
function feed(){
 return `<div class="screen">
 <canvas id="view" width="720" height="1280"></canvas><div class="shade"></div>
 <button id="play" aria-label="${paused?'播放':'暂停'}" onclick="pauseVideo()">${paused?'<span class="pause">▶</span>':''}</button>
 <div class="topline"><span>推荐</span></div>
 <div class="caption"><button onclick="openScene(1)">@山川日记</button>${clips[clip]} · 苏州周末徒步<small>#徒步路线　#山野随拍</small></div>
 <div class="rail">
 <button aria-label="查看作者" class="avatar" onclick="openScene(1)">山${following?'':'<span class="plus">＋</span>'}</button>
 <button aria-label="点赞" aria-pressed="${liked[clip]}" class="${liked[clip]?'liked':''}" onclick="liked[clip]=!liked[clip];render()">${glyph('M12 22 2 12C-4 4 6-2 12 5 18-2 28 4 22 12Z')}${[2631,1892,3622][clip]+Number(liked[clip])}</button>
 <button aria-label="打开评论" onclick="openScene(0)">${glyph('M12 2C-1 2-3 17 9 20L8 23C28 19 26 2 12 2 M6 10h2v2H6z M11 10h2v2h-2z M16 10h2v2h-2z')}${[126,68,205][clip]+Number(!!comments[clip])}</button>
 <button aria-label="收藏" aria-pressed="${saved[clip]}" class="${saved[clip]?'saved':''}" onclick="saved[clip]=!saved[clip];render()">${glyph('M12 1 15 8 23 9 17 15 19 23 12 19 5 23 7 15 1 9 9 8Z')}${[418,216,603][clip]+Number(saved[clip])}</button>
 </div>
 <div class="bottomline"><div class="track"><div id="progress"></div></div><button onclick="changeClip(clip-1)">‹ 上一条</button>0${clip+1} / 03<button onclick="changeClip(clip+1)">下一条 ›</button></div>
 ${panel()}</div>`
}
function wireFeed(){
 animate()
 let y=0
 $('play').onpointerdown=e=>{y=e.clientY}
 $('play').onpointerup=e=>{if(Math.abs(y-e.clientY)>45){$('play').onclick=null;changeClip(clip+(y>e.clientY?1:-1))}}
 if(opened===1)backgrounds.forEach((pic,i)=>$('thumb'+i).getContext('2d').drawImage(pic,0,200,720,720,0,0,180,180))
 if(opened===0&&comments[clip])$('result').textContent='我　'+comments[clip]
}
function dismiss(){$('hint').remove();$('result').textContent='提示已收起'}
function fill(){$('msg').value='想问问这条路线';$('msg').focus()}
function send(){let v=$('msg').value.trim();if(!v||v==='想问问这条路线'){$('result').textContent='请补充自己的具体问题';return}
 comments[clip]=v;render()}
function follow(){following=!following;render();$('result').textContent=following?'已关注山川日记':'已取消关注'}

