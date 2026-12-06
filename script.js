(function(){
var NUM='5592985218645';
function wa(msg){return 'https://wa.me/'+NUM+'?text='+encodeURIComponent(msg)}
var ICON='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15L2 22l5.1-1.3A10 10 0 1 0 12 2zm5.2 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.4.6-.3.4c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.1 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1.1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.2.1.7-.1 1.3z"/></svg>';
var S=[
['Direito do Consumidor',['Problemas com compras e produtos','Cobranças indevidas','Negativação indevida','Problemas com bancos','Análise de contratos','Cancelamento de serviços']],
['Direito Civil',['Responsabilidade civil','Indenizações','Danos materiais e morais','Contratos','Conflitos contratuais']],
['Direito de Família',['Divórcio','Pensão alimentícia','Guarda de filhos','Direito de visitas','União estável','Partilha de bens']],
['Direito Bancário',['Revisão de contratos','Empréstimos indevidos','Fraudes bancárias','Cobranças abusivas','Problemas com cartão de crédito']],
['Direito Previdenciário',['Aposentadoria','Benefícios por incapacidade','BPC/LOAS','Revisão de benefícios','Pensão por morte']],
['Direito Trabalhista',['Verbas rescisórias','Horas extras','Direitos trabalhistas','Reconhecimento de vínculo empregatício','Rescisão contratual']]
];
var grid=document.getElementById('grid');
S.forEach(function(c){
  var card=document.createElement('article');card.className='card';
  var h=document.createElement('h3');h.textContent=c[0];card.appendChild(h);
  var ul=document.createElement('ul');
  c[1].forEach(function(it){
    var li=document.createElement('li');
    var sp=document.createElement('span');sp.textContent=it;
    var a=document.createElement('a');a.className='mini';a.target='_blank';a.rel='noopener';
    a.href=wa('Olá, Dr. Gabriel! Gostaria de conversar sobre uma questão relacionada a "'+it+'" ('+c[0]+').');
    a.setAttribute('aria-label','Conversar no WhatsApp sobre '+it);
    a.innerHTML=ICON;
    li.appendChild(sp);li.appendChild(a);ul.appendChild(li);
  });
  card.appendChild(ul);
  var b=document.createElement('a');b.className='btn btn-line';b.target='_blank';b.rel='noopener';
  b.href=wa('Olá, Dr. Gabriel! Gostaria de conversar sobre uma questão relacionada ao '+c[0]+'.');
  b.textContent='Falar sobre '+c[0];
  card.appendChild(b);grid.appendChild(card);
});
document.querySelectorAll('[data-wa]').forEach(function(a){a.href=wa(a.getAttribute('data-wa'))});
var btn=document.getElementById('menuBtn'),nav=document.getElementById('nav');
function close(){nav.classList.remove('open');btn.setAttribute('aria-expanded','false')}
btn.addEventListener('click',function(){var o=nav.classList.toggle('open');btn.setAttribute('aria-expanded',o)});
nav.querySelectorAll('a').forEach(function(a){a.addEventListener('click',close)});
document.addEventListener('keydown',function(e){if(e.key==='Escape')close()});
})();
