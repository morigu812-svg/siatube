// Offline UI regression: every external request is fulfilled with synthetic metadata.
// Supply PLAYWRIGHT_MODULE and CHROMIUM_PATH for an environment-owned browser.
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const http=require('node:http');
const path=require('node:path');
const os=require('node:os');
const root=path.resolve(__dirname,'../dist');
const video=process.env.KAZU_TEST_VIDEO;
if(!video)throw Error('KAZU_TEST_VIDEO must point to an original silent MP4 fixture');
const mime={'.js':'text/javascript','.css':'text/css','.html':'text/html','.mp4':'video/mp4','.txt':'text/plain'};
const server=http.createServer((req,res)=>{
 const u=new URL(req.url,'http://localhost');
 let filename=u.pathname==='/__test-media.mp4'?video:path.join(root,u.pathname);
 if(!fs.existsSync(filename)||!fs.statSync(filename).isFile())filename=path.join(root,'index.html');
 let body=fs.readFileSync(filename);
 if(u.pathname==='/music-test')body=Buffer.from(body.toString().replace('<html lang="ja">','<html lang="ja" data-kazu-edition="music">'));
 res.writeHead(200,{'Content-Type':mime[path.extname(filename)]||'text/html','Accept-Ranges':'bytes'});res.end(body);
});
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const origin='http://127.0.0.1:'+server.address().port;
 const profile=fs.mkdtempSync(path.join(os.tmpdir(),'kazu-ui-'));
 const errors=[],requests=[];let context,page,metadataAt=0,streamAt=0;
 const id='abcdefghijk',channelId='UC'+'a'.repeat(22),icon='https://yt3.ggpht.com/synthetic-avatar=s88';
 const png=Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVQIHWP4z8DwHwAFgAI/ScLbtAAAAABJRU5ErkJggg==','base64');
 async function launch(){
  context=await chromium.launchPersistentContext(profile,{headless:true,executablePath:process.env.CHROMIUM_PATH,viewport:{width:1280,height:900},args:['--no-sandbox','--disable-dev-shm-usage','--autoplay-policy=no-user-gesture-required']});
  await context.route('**/*',async route=>{
   const u=new URL(route.request().url());requests.push(u.pathname+u.search);
   if(u.origin===origin)return route.continue();
   if(u.hostname==='media.example'){
    const body=fs.readFileSync(video),range=/bytes=(\d+)-(\d*)/.exec(route.request().headers().range||'');
    if(range){const start=Number(range[1]),end=range[2]?Math.min(Number(range[2]),body.length-1):body.length-1;return route.fulfill({status:206,contentType:'video/mp4',headers:{'Accept-Ranges':'bytes','Content-Range':`bytes ${start}-${end}/${body.length}`},body:body.subarray(start,end+1)});}
    return route.fulfill({contentType:'video/mp4',headers:{'Accept-Ranges':'bytes'},body});
   }
   const json=data=>route.fulfill({status:200,contentType:'application/json',headers:{'Access-Control-Allow-Origin':'*'},body:JSON.stringify(data)});
   if(/ytimg|ggpht|googleusercontent/.test(u.hostname))return route.fulfill({contentType:'image/png',body:png});
   if(u.pathname.startsWith('/api/suggest'))return json(['synthetic one','synthetic two']);
   if(u.pathname.startsWith('/api/video/')){await new Promise(r=>setTimeout(r,1800));metadataAt=Date.now();return json({id,title:'Synthetic video',author:{id:channelId,name:'Synthetic channel',thumbnail:icon},views:1200,description:{run0:'Test'},'Related-videos':{relatedVideos:[]}});}
   if(u.pathname.startsWith('/api/stream/')){streamAt=Date.now();return json({streams:{muxed:[{mediaType:'muxed',ext:'mp4',height:360,streamUrl:'https://media.example/silent-fixture.mp4',hasAudio:true,hasVideo:true}]}});}
   if(u.pathname.startsWith('/api/channel/'))return json({id:channelId,avatar:icon});
   if(u.searchParams.has('kazuSearch')){
    const empty=u.searchParams.get('q').startsWith('empty');
    const rows=empty?[]:[{videoRenderer:{videoId:id,title:{simpleText:'Synthetic MV (Official Music Video)'},ownerText:{runs:[{text:'Synthetic channel',navigationEndpoint:{browseEndpoint:{browseId:channelId}}}]},channelThumbnailSupportedRenderers:{channelThumbnailWithLinkRenderer:{thumbnail:{thumbnails:[{url:icon}]}}},viewCountText:{simpleText:'12,000 回視聴'}}},{videoRenderer:{videoId:'12345678901',title:{simpleText:'Synthetic Official Audio'}}},{channelRenderer:{channelId,title:{simpleText:'Synthetic channel'},thumbnail:{thumbnails:[{url:icon}]}}},{playlistRenderer:{playlistId:'PLsynthetic',title:{simpleText:'Synthetic playlist'}}}];
    return json({source:u.searchParams.get('kazuSearch'),html:u.searchParams.get('kazuSearch')==='yahoo'?'<html></html>':'var ytInitialData = '+JSON.stringify({contents:{rows}})+';'});
   }
   if(/version\.txt$/.test(u.pathname))return json('2.2.106');
   return json({items:[],trending:[],music:[],gaming:[]});
  });
  await context.addInitScript(()=>{Object.defineProperty(console,'error',{value:console.error.bind(console),writable:false});});
  page=await context.newPage();page.on('console',msg=>{if(msg.type()==='error')errors.push(msg.text());});page.setDefaultTimeout(10000);page.on('pageerror',e=>errors.push(e.message));
 }
 try{
  await launch();
  await page.goto(origin);
  await page.evaluate(()=>{localStorage.setItem('defaultPlaybackMode','mp4');localStorage.setItem('yt_autoplay_enabled_v1','false');});
  await page.goto(origin+'/watch?v='+id);
  await page.waitForFunction(()=>document.querySelector('video')?.readyState>=1);console.log('media ready');
  assert.ok(streamAt>0&&(metadataAt===0||streamAt<metadataAt),'stream starts before delayed metadata returns');
  await page.locator('video').evaluate(async v=>{v.currentTime=7;await new Promise(r=>v.addEventListener('seeked',r,{once:true}));await v.play();v.pause();});
  await page.waitForFunction(()=>JSON.parse(localStorage.getItem('kazu-playback-position-v1:abcdefghijk')||'null')?.position>=7);
  await page.waitForFunction(()=>document.body.textContent.includes('Synthetic video'));
  await page.goto(origin+'/history');
  await page.getByRole('heading',{name:'Synthetic video',exact:true}).waitFor();console.log('history ready');
  assert.ok(await page.getByText(/7秒から再開/).count());
  assert.ok(await page.evaluate(()=>JSON.parse(localStorage.getItem('kazu-watch-history-v2')).records.some(row=>row.id==='abcdefghijk')));
  await context.close();await launch();
  await page.goto(origin+'/watch?v='+id);
  await page.waitForFunction(()=>document.querySelector('video')?.currentTime>=7);
  await page.goto(origin+'/search?q=synthetic');
  await page.locator('.channel-info img').first().waitFor();
  assert.ok((await page.locator('.channel-info img').first().getAttribute('src')).includes('synthetic-avatar'));
  const input=page.locator('input.search-input');await input.fill('synthetic');
  await page.getByRole('option',{name:'synthetic one',exact:true}).waitFor();
  await page.getByRole('option',{name:'synthetic one',exact:true}).click();
  await page.reload();await page.locator('input.search-input').fill('');await page.locator('input.search-input').click();
  await page.getByRole('option',{name:/synthetic one/}).waitFor();
  await page.setViewportSize({width:390,height:844});
  await page.goto(origin+'/music-test');
  await page.locator('input.search-input').fill('empty & 日本語');await page.locator('input.search-input').press('Enter');
  const link=page.getByRole('link',{name:/カズチューブで/});await link.waitFor();
  assert.equal(new URL(await link.getAttribute('href')).searchParams.get('q'),'empty & 日本語');
  await page.locator('input.search-input').fill('synthetic');await page.locator('input.search-input').press('Enter');
  await page.locator('.kazu-music-card').first().waitFor();
  assert.equal(await page.locator('.kazu-music-card').count(),3);
  assert.equal(await page.locator('button.kazu-music-card').count(),1);
  assert.equal(await page.locator('a.kazu-music-card').count(),2);
  const destinations=await page.locator('a.kazu-music-card').evaluateAll(nodes=>nodes.map(node=>node.href));
  assert.ok(destinations.some(href=>new URL(href).searchParams.get('list')==='PLsynthetic'));
  assert.ok(destinations.some(href=>new URL(href).searchParams.get('channel')==='UC'+'a'.repeat(22)));
  assert.equal(errors.length,0,errors.join('\n'));
  console.log(JSON.stringify({checks:['playback starts before metadata','position saved on pause','history includes saved position','browser close/reopen restores position','channel avatar rendered','prediction results selectable','search history survives reload','mobile MV filtering retains channels and playlists','zero-result link keeps query'],pageErrors:errors},null,2));
 }catch(error){console.error({errors,requests,body:await page?.locator('body').innerText().catch(()=>null),state:await page?.evaluate(()=>({storage:{...localStorage},media:[...document.querySelectorAll('video')].map(v=>({time:v.currentTime,duration:v.duration,ready:v.readyState,seeking:v.seeking,paused:v.paused}))})).catch(()=>null)});throw error;}finally{await context?.close();server.close();fs.rmSync(profile,{recursive:true,force:true});}
})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
