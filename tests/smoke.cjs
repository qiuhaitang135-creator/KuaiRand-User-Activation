const { chromium }=require('playwright'),assert=require('node:assert'),path=require('path'),url=require('url');
(async()=>{const b=await chromium.launch({channel:'msedge',headless:true})
try{
let p=await b.newPage(),errors=[]
p.on('pageerror',e=>errors.push(e.message))
await p.goto(url.pathToFileURL(path.resolve(process.argv[2]||'docs/index.html')).href)
p.setDefaultTimeout(15000)
const click=s=>p.getByRole('button',{name:s,exact:true}).click()
for(let width of [1360,390]){
await p.setViewportSize({width,height:920})
for(let name of ['人群洞察','选人回测','交互原型','实验计划']){
await click(name)
assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
if(name==='人群洞察'){await click('复核窗口');await click('主窗口')}
if(name==='选人回测'){
for(let w of ['复核窗口','主窗口']){await click(w);for(let lab of ['作者主页','评论区']){await click(lab);for(let pct of ['20','50','30']){await p.selectOption('select',pct);assert(!/NaN|undefined|Infinity/.test(await p.innerText('main')))}}}}
if(name==='交互原型'){
await click('评论区');await click('基础版');await click('方案版');await click('问问路线');await p.fill('#msg','需要走几公里？');await click('模拟发布');assert((await p.innerText('#result')).includes('几公里'))
await click('作者主页');await click('暂时不用');await click('＋ 关注');await click('已关注');await click('评论区')}
if(name==='实验计划'){await click('作者主页');await click('评论区')}
if(process.env.SHOTS)await p.screenshot({path:'assets/'+width+name+'.png',fullPage:true})
}}
assert.deepEqual(errors,[]);console.log('PASS desktop + mobile, 2 windows, 3 budgets, 2 scenes, prototypes')
}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1})
