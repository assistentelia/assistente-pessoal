const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1600,height:1000},deviceScaleFactor:1.5});
await p.goto('file:///home/user/assistente-pessoal/infografico/index.html');
await p.screenshot({path:'/home/user/assistente-pessoal/infografico/infografico-delegacao.png',fullPage:true});await b.close()})()
