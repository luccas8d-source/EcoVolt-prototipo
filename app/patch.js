(() => {
const originalRender = render;
const originalGoto = goto;
const historyStack = [];
goto = function(n) {
 if (n !== page) historyStack.push({page, product});
 originalGoto(n);
};
function voltarTela() {
 if (historyStack.length) {
  const prev=historyStack.pop(); product=prev.product; originalGoto(prev.page);
 } else if (page===0) {
  location.href='index.html?login=1';
 } else {
  originalGoto(0);
 }
}
function botaoVoltar() {
 const svg=document.querySelector('#stage svg');
 if(!svg)return;
 const title=[...svg.querySelectorAll('text')].find(t=>t.getAttribute('x')==='22' && t.getAttribute('y')==='54');
 if(title)title.textContent='‹  Voltar';
 hit(10,30,135,37,'Voltar para tela anterior',voltarTela);
}
const cart = new Map();
const entrega = {cep:"", endereco:""};
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]));
const text = (x,y,t,size=13,fill='#173e2e',weight=400) => `<text x="${x}" y="${y}" font-family="Arial,sans-serif" font-size="${size}" fill="${fill}" font-weight="${weight}">${esc(t)}</text>`;
function paint(title, content) {
 const stage=document.getElementById('stage');
 stage.innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 390 844" width="100%" height="100%"><rect width="390" height="844" rx="30" fill="#f0f4f1"/><rect width="390" height="155" fill="#0b2926"/>${text(22,54,'E C O V O L T',12,'#bde5cd',700)}${text(22,95,title,23,'white',700)}${content}<rect x="0" y="766" width="390" height="78" fill="#ffffff"/>${text(28,810,'Início',11)}${text(96,810,'Explorar',11)}${text(167,810,'Favoritos',11)}${text(245,810,'Avisos',11)}${text(320,810,'Perfil',11)}</svg>`;
 hit(17,773,69,65,'Início',()=>goto(0));hit(88,773,69,65,'Explorar',()=>goto(1));hit(160,773,69,65,'Favoritos',()=>goto(12));hit(233,773,69,65,'Notificações',()=>goto(9));hit(305,773,70,65,'Perfil',()=>goto(8));
}
function cartView(){
 let parts=[]; let entries=[...cart.entries()].filter(([,q])=>q>0);
 if(!entries.length)parts.push(text(22,220,'Seu carrinho está vazio.',15));
 entries.forEach(([id,qty],i)=>{let y=170+i*101;parts.push(`<rect x="18" y="${y}" width="354" height="92" rx="18" fill="#ffffff" stroke="#dfeae3"/>`);parts.push(text(30,y+29,items[id][0],14,'#173e2e',700));parts.push(text(30,y+54,'Valor a definir',11,'#789487'));parts.push(`<rect x="230" y="${y+55}" width="30" height="27" rx="8" fill="#e2f2e7"/><rect x="324" y="${y+55}" width="30" height="27" rx="8" fill="#e2f2e7"/>`);parts.push(text(240,y+74,'−',19));parts.push(text(282,y+74,qty,15,'#173e2e',700));parts.push(text(333,y+74,'+',19));});
 parts.push(`<rect x="18" y="645" width="354" height="43" rx="14" fill="#237048"/>${text(entries.length?85:135,673,entries.length?'Continuar para entrega':'Voltar ao início',14,'white',700)}`);
 paint('Carrinho',parts.join(''));
 entries.forEach(([id],i)=>{let y=170+i*101;hit(230,y+55,30,27,'Diminuir '+items[id][0],()=>{cart.set(id,Math.max(0,(cart.get(id)||0)-1));render()});hit(324,y+55,30,27,'Aumentar '+items[id][0],()=>{notice('Essa peça já está no carrinho.')})});
 if(entries.length) hit(18,645,354,43,'Continuar para entrega',()=>goto(4));
 else hit(18,645,354,43,'Voltar ao início',()=>goto(0));
}
function simpleView(kind){
 let title=kind===13?'Reusar peças':kind===14?'Descarte consciente':kind===15?'Prepare suas peças':kind===16?'Ponto de coleta':'O que pode descartar';
 let rows=[];
 if(kind===13){rows=['Processador para reuso','Placa de vídeo para reuso','Memória RAM para reuso','Gabinete para reuso'];}
 if(kind===14){rows=['Como preparar as peças','Como achar um ponto de coleta','O que pode ser descartado'];}
 if(kind===15)rows=['1. Faça cópia dos seus arquivos.','2. Apague seus dados pessoais.','3. Separe e embale com cuidado.'];
 if(kind===16)rows=['Pesquise pontos de coleta de','eletrônicos na sua cidade.','Confirme antes se aceitam a peça.'];
 if(kind===17)rows=['Peças de computador e cabos','podem ter coleta especializada.','Confirme os itens com o local.'];
 let content=text(22,180,kind===13?'Escolha uma peça. Exemplos ilustrativos.':kind===14?'Escolha uma orientação.':'Orientações para uma destinação consciente.',12,'#527467');
 rows.forEach((label,i)=>{let y=200+i*90;content+=`<rect x="18" y="${y}" width="354" height="73" rx="18" fill="#fff" stroke="#dfeae3"/>${text(34,y+43,label,13,'#173e2e',700)}`;if(kind===13||kind===14)content+=text(340,y+43,'›',21,'#237048',700)});
 content+=`<rect x="18" y="650" width="354" height="43" rx="14" fill="#237048"/>${text(165,677,'Voltar',14,'white',700)}`;
 paint(title,content);
 if(kind===13)rows.forEach((_,i)=>hit(18,200+i*90,354,73,'Ver '+rows[i],()=>detail(i)));
 if(kind===14)rows.forEach((_,i)=>hit(18,200+i*90,354,73,rows[i],()=>goto(15+i)));
 hit(18,650,354,43,'Voltar',voltarTela);
}
render=function(){
 if(page===3){cartView();botaoVoltar();return} if(page>=13&&page<=17){simpleView(page);botaoVoltar();return}
 originalRender();
 document.querySelectorAll('#stage button[aria-label="Voltar"]').forEach(b=>b.remove());
 if(page===2)document.querySelectorAll('#stage button[aria-label="Adicionar ao carrinho"]').forEach(b=>b.remove());
 if(page===4){
  const stage=document.getElementById('stage'), svg=stage.querySelector('svg');
  stage.querySelectorAll('button[aria-label="Campos de endereço demonstrativos"]').forEach(b=>b.remove());
  svg.querySelectorAll('text').forEach(t=>{if(t.textContent==='CEP'||t.textContent==='Rua, número e complemento')t.remove()});
  function campo(label,key,top,placeholder){
   const input=document.createElement('input');input.setAttribute('aria-label',label);input.placeholder=placeholder;input.value=entrega[key];input.autocomplete='off';
   if(key==='cep'){input.inputMode='numeric';input.maxLength=9;}
   Object.assign(input.style,{position:'absolute',left:'11%',top:top,width:'78%',height:'4%',border:'0',outline:'none',background:'transparent',fontSize:'14px',color:'#173e2e',zIndex:'10',fontFamily:'Arial,sans-serif'});
   input.addEventListener('input',()=>{entrega[key]=input.value});stage.appendChild(input);
  }
  campo('CEP','cep','33.4%','CEP');campo('Rua, número e complemento','endereco','39.2%','Rua, número e complemento');
 }
 if(page===0){hit(140,394,110,112,'Reusar',()=>goto(13));hit(262,394,110,112,'Descartar',()=>goto(14))}
 if(page===2)hit(18,646,354,43,'Adicionar ao carrinho',()=>{cart.set(product,1);goto(3)});
 if(page===6||page===7){const total=[...cart.values()].reduce((a,b)=>a+b,0);textAt(document.querySelector('#stage svg'),'350',page===6?'273':'433',total+' '+(total===1?'item':'itens'))}
 if(page===12&&favs.size){let svg=document.querySelector('#stage svg');svg.querySelectorAll('text').forEach(t=>{if(/Tudo pronto para guardar|Seus favoritos começam vazios|Toque no robô vazado|para ela aparecer aqui/.test(t.textContent))t.remove()})}
 botaoVoltar();
};
render();
})();