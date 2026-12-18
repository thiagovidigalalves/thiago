const {chromium}=require('/opt/node-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1240,height:1754},deviceScaleFactor:1});
await p.goto('file:///home/user/thiago/tutoriais/entrada-foto/pedido.html');await p.screenshot({path:'/home/user/thiago/tutoriais/entrada-foto/pedido-fornecedor.png'});
await p.pdf({path:'/home/user/thiago/tutoriais/entrada-foto/pedido-fornecedor.pdf',width:'1240px',height:'1754px',printBackground:true});await b.close();})();
