if(page===2){
html=hero('给用户一个互动的理由','以下为独立设计的可点击概念稿。示例内容仅在本地演示，不会发送评论或产生真实关注。',scen)+
`<div class="grid"><article><div class="row between panel"><b>模拟界面</b>${tabs(['基础版','方案版'],version,'setVersion')}</div>
<div class="phone"><b>‹　${scene?'作者主页':'评论区'}</b><div class="pic"></div>
${scene?`<h3>山川日记　·　周末徒步</h3><small>分享轻徒步路线与沿途风景</small><div class="rule">最新作品　｜　日落前的山脊</div>
${version?'<div class="hint" id="hint"><b>关注后，继续看这个系列</b><br>苏州周末徒步 · 共 6 条<br><small>可在关注页查看后续路线</small><br><button onclick="dismiss()">暂时不用</button></div>':''}
<button id="action" class="primary" style="width:100%;margin-top:12px" onclick="follow()">＋ 关注</button>`:
`<b>周末去哪里看日落？</b><div class="rule">小林　<small>山顶的视野太好了</small></div>
${version?'<div class="hint" id="hint"><b>从一个问题开始</b><br><button onclick="fill()">问问路线</button> <button onclick="dismiss()">收起</button></div>':''}
<input id="msg" maxlength="80" placeholder="分享你的想法" aria-label="评论内容"><button style="width:100%;margin-top:8px" id="action" class="primary" onclick="send()">模拟发布</button>`}
<small id="result" role="status"></small></div></article>
<article><div class="tag">运营假设　/　${L}</div><h2>${scene?'用户需要知道，关注之后能获得什么':'用户有话想说，却不知如何开头'}</h2>
<p>日志只能看见行为，动机需要访谈验证。上线前邀请目标用户完成同一任务，观察他们如何理解入口，记录犹豫点。</p>
<ol class="steps"><li><b>入组条件</b>　近 14 天高观看、未${L}，且${signals[scene]}大于零。</li>
<li><b>触发时机</b>　${scene?'再次主动进入未关注作者主页，且作者有真实可展示的系列内容。':'再次打开评论区并停留 5 秒，尚未输入内容。'}</li>
<li><b>改动</b>　${scene?'关注按钮附近呈现系列价值，交代关注后的内容入口。':'提供与内容相关的问法，用户主动选择、编辑并确认。'}</li>
<li><b>控制打扰</b>　同一用户 7 天最多一次，主动关闭后 30 天不再展示。已互动、已举报或点过不喜欢的相关内容不触发。</li>
<li><b>失败处理</b>　${scene?'系列信息缺失则保留基础版。':'没有合适话题则保留原输入框，禁止自动发布。'}</li></ol>
<button onclick="go(3);render()">查看验证计划　→</button></article></div>`
}
if(page===3){
html=hero('引导带来了额外互动吗？','线下回测只验证人群排序。以下为线上随机实验预案，尚未在快手实施。',scen)+
`<div class="grid"><article><div class="tag">01　/　人群与执行</div><h2>一次只测试一个场景</h2><p>先验证${L}场景。按近 14 天行为筛选，首次满足触发条件时，按用户随机分配 50% 基础版、50% 方案版。分组固定，控制组记录相同触发机会。双场景重叠用户同期只进一项试验。</p>
<div class="rule"><b>上线前</b><p>核验事件去重、实验分流、隐藏入口和退出逻辑。用最近基线率与最小有意义提升估算所需样本，预设双侧显著性 5%、统计功效 80%。</p></div>
<div class="rule"><b>上线中</b><p>先小流量检查错发、重复提示与样本比例。触发后观察满 7 天，按最初随机分组统计，包括没有看到组件或中途退出的人。</p></div></article>
<article><div class="tag">02　/　指标与决策</div><h2>7 日${L}用户率</h2><p>分子为分组后 7 天内${scene?'新增至少一次关注':'成功发表至少一条评论'}的去重用户数，分母为该组全部入组用户。两组比例相减得到增量百分点。</p>
<div class="rule"><b>过程指标</b><p>${scene?'系列信息展现 → 关注点击 → 关注成功 → 关注页回访':'话题提示展现 → 选用问法 → 编辑 → 评论成功'}，用于定位流失，不作为主指标。</p></div>
<div class="rule"><b>体验护栏</b><p>${scene?'24 小时内取关率、负反馈率、次日回访率。':'重复评论占比、举报率、负反馈率、次日回访率。'} 上线前约定可接受的损失界限，异常时暂停。</p></div></article></div>
<article><h2>复盘与下一步</h2><p>达到预设样本量后，报告组间差及 95% 置信区间。只有区间下限超过预设业务门槛且护栏通过才扩大流量。结果不明确时不扩量，复查触发覆盖和用户反馈。互动提高但质量受损时下线提示，优先调整引导内容。</p></article>`
}
$('app').innerHTML=html
}
function dismiss(){$('hint').remove();$('result').textContent='已关闭本次引导（演示）'}
function fill(){$('msg').value='想问问这条路线';$('msg').focus()}
function send(){let v=$('msg').value.trim();if(!v||v==='想问问这条路线'){$('result').textContent='请补充自己的具体问题';return}$('result').textContent='已模拟发布 · '+v;$('action').disabled=true}
function follow(){let b=$('action'),on=b.textContent==='已关注';b.textContent=on?'＋ 关注':'已关注';$('result').textContent=on?'已模拟取消关注':'可在关注页继续看这个系列（演示）'}
render()
</script></html>
