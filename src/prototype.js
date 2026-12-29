if(page===2){
html=hero('评论提示与作者系列预览','切换基础版和方案版可以对比改动。评论和关注仅在本页模拟。',scen)+
`<div class="grid"><article><div class="row between panel"><b>模拟界面</b>${tabs(['基础版','方案版'],version,'setVersion')}</div>
<div class="phone"><b>‹　${scene?'作者主页':'评论区'}</b><div class="pic"></div>
${scene?`<h3>山川日记　·　周末徒步</h3><small>分享轻徒步路线与沿途风景</small><div class="rule">最新作品　｜　日落前的山脊</div>
${version?'<div class="hint" id="hint"><b>苏州周末徒步 · 共 6 条</b><br>下一站，去灵岩山看日落<br><small>关注后，新路线会出现在关注页</small><br><button onclick="dismiss()">暂时不用</button></div>':''}
<button id="action" class="primary" style="width:100%;margin-top:12px" onclick="follow()">＋ 关注</button>`:
`<b>周末去哪里看日落？</b><div class="rule">小林　<small>山顶的视野太好了</small></div>
${version?'<div class="hint" id="hint"><b>想了解这条路线？</b><br><button onclick="fill()">问问路线</button> <button onclick="dismiss()">收起</button></div>':''}
<input id="msg" maxlength="80" placeholder="分享你的想法" aria-label="评论内容"><button style="width:100%;margin-top:8px" id="action" class="primary" onclick="send()">模拟发布</button>`}
<small id="result" role="status"></small></div></article>
<article><div class="tag">${L}提示</div><h2>${scene?'把下一条视频的主题写在关注按钮旁':'给想问路线的人留个开头'}</h2>
<p>${scene?'有人可能只喜欢眼前这条视频。试用时，我会先问他觉得这个账号还会发什么，再看系列介绍有没有帮他做决定。':'有人打开评论区只是想看别人怎么说。我想先听听他们上一次想留言却没发出去的原因，再决定要不要加这句提示。'}</p>
<ol class="steps"><li><b>给谁看</b>　近两周长观看次数排在前一半，${scene?'进过作者主页，却没关注过新作者。':'看过评论区，却没发过评论。'}</li>
<li><b>什么时候出现</b>　${scene?'用户再次打开尚未关注的作者主页，且作者有系列作品。':'再次打开评论区，停留 5 秒后还没开始输入。'}</li>
<li><b>用户能做什么</b>　${scene?'看完系列介绍，可以关注，也可以点“暂时不用”收起介绍。':'点“问问路线”后，输入框只填入半句话。用户自己补完、确认后才会发布。'}</li>
<li><b>多久提醒一次</b>　每人 7 天最多一次。主动关掉后，30 天内不再提醒。</li>
<li><b>哪些情况不提醒</b>　已经互动过、举报过或点过“不喜欢”。${scene?'没有系列资料时也保留原页面。':'没有合适的话题时只显示原输入框。'}</li></ol>
<button onclick="go(3);render()">查看验证计划　→</button></article></div>`
}
if(page===3){
html=hero('怎么判断这次改动有没有用','我打算先测作者主页，再测评论区。以下是实验计划，两项都还没上线。',scen)+
`<div class="grid"><article><div class="tag">分组方式</div><h2>同一个人只参加一项实验</h2><p>根据过去 14 天的记录选人。第一次满足展示条件时，随机让一半人用原版，一半人用新版。之后不换组。原版不显示提示，但会记下这次展示机会。</p>
<div class="rule"><b>测试前</b><p>先查近期的${L}率，再定下提升多少才值得推广。用这两个数估算每组需要多少人（双侧检验，显著性水平 5%，统计功效 80%）。</p></div>
<div class="rule"><b>第一批用户</b><p>先检查两组人数是否接近，有没有重复记录、提示发错人或关不掉的情况。分组后跟踪 7 天，没看到提示或中途离开的人也算在原组里。</p></div></article>
<article><div class="tag">主要指标</div><h2>7 天内有多少人${scene?'关注了新作者':'发了评论'}</h2><p>每组用 7 天内至少${scene?'关注一位新作者':'成功发过一条评论'}的人数除以该组总人数。一个人${scene?'关注多位作者':'发多条评论'}也只算一次。最后比较新版和原版相差几个百分点。</p>
<div class="rule"><b>如果效果不明显</b><p>${scene?'先查有多少人看到了系列介绍、点了关注，最后关注成功。再看他们有没有回到关注页。':'先查有多少人看到了提示、点了示例问法。再看有多少人开始编辑，最后又有多少人发了出去。'}</p></div>
<div class="rule"><b>也要看副作用</b><p>${scene?'尤其要看有多少人关注后 24 小时内又取关了。':'尤其要看重复评论和举报有没有增加。'} 同时跟踪负反馈率和次日回访率，超过事先约定的容忍范围就暂停。</p></div></article></div>
<article class="section"><h2>何时扩大试验范围</h2><p>样本收齐后，计算两组差值的 95% 置信区间。只有区间下限超过事先定好的提升目标，其他指标也在可接受范围内，才让更多人使用新版。如果结果还不明确，就保留原版，回头看提示出现的时机和用户反馈。</p></article>`
}
$('app').innerHTML=html
}
function dismiss(){$('hint').remove();$('result').textContent='已关闭本次引导（演示）'}
function fill(){$('msg').value='想问问这条路线';$('msg').focus()}
function send(){let v=$('msg').value.trim();if(!v||v==='想问问这条路线'){$('result').textContent='请补充自己的具体问题';return}$('result').textContent='已模拟发布 · '+v;$('action').disabled=true}
function follow(){let b=$('action'),on=b.textContent==='已关注';b.textContent=on?'＋ 关注':'已关注';$('result').textContent=on?'已模拟取消关注':'可在关注页继续看这个系列（演示）'}
render()
</script></html>
