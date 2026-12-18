const {chromium}=require('/opt/node-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1240,height:1754}});
for(const n of ['pc','celular','promo']){await p.goto('file:///home/user/thiago/tutoriais/entrada-foto/pedido-'+n+'.html');await p.screenshot({path:'/home/user/thiago/tutoriais/entrada-foto/pedido-'+n+'.png'});}
await b.close();})();
