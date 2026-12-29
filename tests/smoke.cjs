const { chromium }=require('playwright'),assert=require('node:assert'),path=require('path'),url=require('url');
(async()=>{const b=await chromium.launch({channel:'msedge',headless:true})
try{
let p=await b.newPage(),errors=[]
p.on('pageerror',e=>{console.log(e.message);errors.push(e.message)})
await p.goto(url.pathToFileURL(path.resolve(process.argv[2]||'docs/index.html')).href)
p.setDefaultTimeout(15000)
assert(await p.locator('#view').isVisible())
const click=s=>p.getByRole('button',{name:s,exact:true}).click()
for(let width of [1360,390]){
await p.setViewportSize({width,height:920})
await p.reload()
assert(await p.locator('#view').isVisible())
if(process.env.SHOTS)await p.screenshot({path:'assets/'+width+'home.png',fullPage:true})
assert(await p.locator('.annotation').isVisible())
await click('改动前');assert(!await p.locator('#hint').count())
await click('改动后');assert(await p.locator('.annotation').isVisible())
await click('关闭')
const box=await p.locator('#play').boundingBox()
await p.mouse.move(box.x+100,box.y+280)
await p.mouse.down()
await p.mouse.move(box.x+100,box.y+120,{steps:5})
await p.mouse.up()
assert((await p.innerText('.caption')).includes('清晨'))
await click('‹ 上一条')
for(let name of ['人群洞察','选人回测','交互原型','实验计划']){
await click(name)
assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
if(name==='人群洞察'){await click('复核窗口');await click('主窗口')}
if(name==='选人回测'){
for(let w of ['复核窗口','主窗口']){await click(w);for(let lab of ['作者主页','评论区']){await click(lab);for(let pct of ['20','50','30']){await p.selectOption('select',pct);assert(!/NaN|undefined|Infinity/.test(await p.innerText('main')))}}}}
if(name==='交互原型'){
await click('关闭');await click('暂停');await click('播放');await click('下一条 ›');await click('‹ 上一条');await click('点赞');await click('收藏');await click('查看作者');if(process.env.SHOTS)await p.screenshot({path:'assets/'+width+'profile.png'});await click('关闭');await click('打开评论');await click('改动前');assert(!await p.locator('#hint').count());await click('改动后');assert(await p.locator('.annotation').isVisible());if(process.env.SHOTS)await p.screenshot({path:'assets/'+width+'comment.png'});await click('问问路线');await p.fill('#msg','需要走几公里？');await click('模拟发布');assert((await p.innerText('#result')).includes('几公里'))
await click('作者主页');await click('暂时不用');await click('＋ 关注');await click('已关注');await click('关闭');await click('点赞');await click('收藏')}
if(name==='实验计划'){await click('作者主页');await click('评论区')}
if(process.env.SHOTS)await p.screenshot({path:'assets/'+width+name+'.png',fullPage:true})
}}
assert.deepEqual(errors,[]);console.log('PASS desktop + mobile, 2 windows, 3 budgets, 2 scenes, prototypes')
}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1})
