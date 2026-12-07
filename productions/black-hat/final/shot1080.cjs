const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1920,height:1080}});
for(const n of process.argv[4].split(",").map(Number)){await p.goto("about:blank");await p.goto('file://'+process.argv[2]+'#'+n);await p.waitForTimeout(500);
await p.addStyleTag({content:'#n,.meta{display:none!important}'});await p.screenshot({path:process.argv[3]+'/slide'+n+'.png'});}
await b.close()})();
