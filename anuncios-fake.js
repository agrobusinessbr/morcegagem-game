/* =====================================================================
   ANÚNCIOS FAKES DO MORCEGAGEM GAME
   Dez paródias de pop-up em pixel art, para o espaço #anuncio da Sobrevida.
   Tudo é desenhado no código: sem imagens, sem links, sem coleta de dados.

   COMO LIGAR NO JOGO
   1. Ponha este arquivo na pasta do jogo e, antes do <script> principal:
        <script src="anuncios-fake.js"></script>
   2. Em abrirAnuncio(), quando for a vez de um fake:
        const fake = AnunciosFake.criar({ bipe });      // bipe é o som do próprio jogo
        $('anuncio').replaceChildren(fake);
      No lugar de "Publicidade", escreva "Anúncio de mentira", e esconda o
      botão CONHECER ($('lAnu').hidden = true).
   O contador de 15 s, PULAR E CONTINUAR e DESISTIR continuam como estão.
   A animação para sozinha quando o painel fecha.

   O X foge três vezes. Na quarta o anúncio fecha... e abre outro.
   ===================================================================== */
const AnunciosFake = (()=>{
'use strict';
const L = 240, A = 336, ESC = 4;         // proporção 5:7; sai em 960 x 1344
const novo = (w,h) => { const c=document.createElement('canvas'); c.width=w; c.height=h; return c; };
const semMovimento = matchMedia('(prefers-reduced-motion:reduce)').matches;
let g;                                   // contexto em que se está desenhando

/* ---------- Fonte do jogo, com alguns sinais a mais ---------- */
const FONTE = {};
('A:ehhvhhh B:uhhuhhu C:ehggghe D:uhhhhhu E:vgguggv F:vgguggg G:ehgnhhf H:hhhvhhh I:e44444e J:72222ic K:hikokih L:ggggggv M:hrllhhh '+
 'N:hpljhhh O:ehhhhhe P:uhhuggg Q:ehhhlid R:uhhukih S:fgge11u T:v444444 U:hhhhhhe V:hhhhha4 W:hhhllla X:hha4ahh Y:hha4444 Z:v1248gv '+
 '0:ehjlphe 1:4c4444e 2:eh1248v 3:v2421he 4:26aiv22 5:vgu11he 6:68guhhe 7:v124888 8:ehhehhe 9:ehhf12c .:00000cc ,:0000c48 !:4444404 '+
 '?:eh12404 -:000v000 +:044v440 /:01248g0 >:8421248 <:248g842 (:2488842 ):8422248 %:op248j3 $:4fke5u4 *:0l4v4l0 _:000000v')
  .split(' ').forEach(s=>FONTE[s[0]]=[...s.slice(2)].map(c=>parseInt(c,32)));
FONTE[':'] = [0,12,12,0,12,12,0]; FONTE['"'] = [10,10,10,0,0,0,0];
const ACENTOS = { '́':[[3,-3],[2,-2]], '̀':[[1,-3],[2,-2]], '̃':[[0,-2],[1,-3],[2,-3],[3,-2],[4,-3]], '̂':[[1,-2],[2,-3],[3,-2]], '̧':[[2,7],[1,8]] };

const R = (cor,x,y,w,h) => { g.fillStyle=cor; g.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h)); };
const bola = (cor,x,y,r) => { for(let i=-r;i<=r;i++){ const l=Math.round(Math.sqrt(r*r-i*i)); R(cor,Math.round(x)-l,Math.round(y)+i,l*2+1,1); } };
const largura = (txt,e=1) => ([...txt.normalize('NFD')].filter(c=>!ACENTOS[c]).length*6-1)*e;
/** y é o topo das letras. al: 0 esquerda, .5 centro, 1 direita. */
function T(txt,x,y,cor='#fff',e=1,al=0,sombra){
  const letras = txt.normalize('NFD'); x = Math.round(x-largura(txt,e)*al); y = Math.round(y);
  for(const [c,d] of sombra?[[sombra,e],[cor,0]]:[[cor,0]]){
    let i = -1; g.fillStyle = c;
    for(const ch of letras){
      if(ACENTOS[ch]){ for(const [a,b] of ACENTOS[ch]) g.fillRect(x+(i*6+a)*e+d,y+b*e+d,e,e); continue; }
      i++; (FONTE[ch]||[]).forEach((l,n)=>{ for(let k=0;k<5;k++) if(l>>(4-k)&1) g.fillRect(x+(i*6+k)*e+d,y+n*e+d,e,e); });
    }
  }
}
const C = (txt,y,cor,e,sombra) => T(txt,L/2,y,cor,e,.5,sombra);
function quebrar(txt,max){
  const linhas = [''];
  for(const p of txt.split(' ')){ const u=linhas.length-1, t=linhas[u]?linhas[u]+' '+p:p; if(largura(t)<=max) linhas[u]=t; else linhas.push(p); }
  return linhas;
}

/* ---------- Sprites: os personagens são os do jogo ---------- */
const CORES = { k:'#23140e', s:'#e0a070', d:'#b87849', w:'#ffffff', p:'#8b95a3', y:'#ffd23c', Y:'#d8981c', r:'#e03a2c', R:'#9c2018', b:'#3f6fc4', B:'#2a4c90',
  n:'#6b3a1e', t:'#e2cc96', m:'#4a2a18', g:'#6fce3c', v:'#ff8fa8', l:'#2a9a5c', L:'#175a36' };
const ARTE = {
  produtor:['.....yyyyyy.....','....yyYyyYyy....','....yyyyyyyy....','....RRRRRRRR....','.yyyyyyyyyyyyyy.','yYYYYYYYYYYYYYYy','....ssksskss....','....ssssssss....','....smmmmmms....','.....dssssd.....','..rrrbrwwrbrrr..','.rrRrbRrrRbrRrr.','.rR.rbrRRrbr.Rr.','.ss.bbbbbbbb.ss.','.ss.bbbBBbbb.ss.','....bbbbbbbb....','....bbb..bbb....','....bbb..bbb....','....nnn..nnn....','...nnnn..nnnn...'],
  gerente:['................','.....pppppp.....','....pppppppp....','....ppsssspp....','....pssssssp....','....ssssssss....','....ssksskss....','....ssssssss....','....sswwwwss....','.....dssssd.....','...lllwyywlll...','..llllwyywllll..','..ll.llyyll.ll..','..ll.llyyll.ttt.','..ss.llllll.tyyt','....LLLLLLLLtyyt','....LLL..LLLtttt','....LLL..LLL....','....kkk..kkk....','...kkkk..kkkk...'],
  vaca:['.k..k.................','.kkkk...www...........','pwwwwp.wwwwwwwwwwww...','.wkwww.wwwwwwwwwwwwww.','.wwwwwwwwwwwwwwwwwwwwp','.wwwwwwwwwwwwwwwwwwwwp','.kvvwwwwwwwwwwwwwwwwwp','..kk.pwwwwwwwwwwwwwwwp','.....ppwwwwwwwwwwwwwwp','......ppwwppppppwwwwwk','......ww.pw....ww.pw.k','......ww.pw....ww.pw..','......ww.pw....ww.pw..','......kk.kk....kk.kk..'],
  milho:['.yyy.','yYyYy','yyyyy','YyYyY','gyyyg','gYyYg','ggygg','.ggg.','..g..'],
  morcegoA:['k......................k','kk....................kk','kkkk.....k....k.....kkkk','kkkkkk...kk..kk...kkkkkk','kkkkkkkk.kkkkkk.kkkkkkkk','.kkkkkkkkkykkykkkkkkkkk.','..kkkkkkkkkkkkkkkkkkkk..','...kk.kkkkkwwkkkkk.kk...','.......k.kkkkkk.k.......','..........kkkk..........','...........kk...........'],
  morcegoB:['.........k....k.........','.........kk..kk.........','.........kkkkkk.........','.....kkkkkykkykkkkkk....','..kkkkkkkkkkkkkkkkkkkk..','.kkkkkkkkkkwwkkkkkkkkkk.','kkkkkkkk.kkkkkk.kkkkkkkk','kkkk.kk...kkkk...kk.kkkk','kk.........kk.........kk','k......................k','........................'],
};
function S(nome,x,y,e=1,troca={}){
  ARTE[nome].forEach((l,j)=>[...l].forEach((ch,i)=>{ if(ch!=='.') R(troca[ch]||CORES[ch],x+i*e,y+j*e,e,e); }));
}
function trator(x,y,t){
  const p = Math.floor(t*8)%2;
  R('#3a3a3a',x+22,y+4+p,4,16); if(Math.floor(t*3)%2) bola('#777',x+24,y-3,4); bola('#999',x+20,y-11,3);
  R('#c22a1e',x+6,y+20+p,46,18); R('#e84a38',x+6,y+20+p,46,4); R('#ffd23c',x+6,y+26+p,6,5);
  R('#c22a1e',x+50,y+p,32,38); R('#9fd8ee',x+54,y+5+p,24,16); R('#8f1d16',x+46,y-3+p,40,4);
  bola('#23140e',x+70,y+40,17); bola('#ffd23c',x+70,y+40,8); bola('#8c6a10',x+70,y+40,3);
  bola('#23140e',x+18,y+46,11); bola('#ffd23c',x+18,y+46,5);
}
/** Janela cinza dos anos 90. */
function janela(x,y,w,h,titulo,cor='#000a84'){
  R('#000',x,y,w,h); R('#fff',x,y,w-1,h-1); R('#808080',x+1,y+1,w-2,h-2); R('#c6c6c6',x+1,y+1,w-3,h-3); R(cor,x+3,y+3,w-7,14); T(titulo,x+7,y+7,'#fff');
}
const pisca = (t,f=2) => semMovimento || Math.floor(t*f)%2===0;

/* ---------- Os anúncios ----------
   botoes: [texto, x, y, largura, altura, cor, cor da letra, resposta] */
const LISTA = [
{ id:'premio', nome:'Visitante 1.000.000', botoes:[['RESGATAR PRÊMIO',40,276,160,26,'#1fae3a','#fff','FRETE DO SACO VAZIO: R$ 4.870. PASSA NO CRÉDITO?']],
  desenhar(t){
    R('#e8261c',0,0,L,A); g.fillStyle='#ffce1f';
    for(let i=0;i<12;i++){ const a=i*Math.PI/6+(semMovimento?0:t*.3); g.beginPath(); g.moveTo(120,190); g.lineTo(120+Math.cos(a)*300,190+Math.sin(a)*300); g.lineTo(120+Math.cos(a+.26)*300,190+Math.sin(a+.26)*300); g.fill(); }
    R('#7a0c08',0,24,L,102); R('#fff',0,24,L,2); R('#fff',0,124,L,2);
    C('PARABÉNS!',38,pisca(t,4)?'#ffe94a':'#fff',3,'#000');
    C('VOCÊ É O VISITANTE',70,'#fff'); C('1.000.000',84,'#fff',3,'#000'); C('DESTA PORTEIRA',112,'#ffe94a');
    const y = 140+(semMovimento?0:Math.abs(Math.sin(t*4))*-6);
    R('#23140e',85,y+6,70,78); R('#f4ead2',87,y+8,66,74); R('#d8c79a',143,y+8,10,74); R('#23140e',93,y,54,9); R('#f4ead2',95,y+2,50,7); R('#1f7a2a',87,y+30,66,22); T('ADUBO',120,y+34,'#fff',2,.5);
    R('#7a0c08',0,234,L,34); C('GANHOU 1 SACO DE ADUBO!*',241,'#ffe94a'); C('*SACO VAZIO. ADUBO NÃO INCLUSO',255,'#fff');
  } },
{ id:'vacas', nome:'Vacas solteiras', botoes:[['MUGIR AGORA',40,284,160,26,'#e0206a','#fff','MIMOSA VISUALIZOU E NÃO MUGIU.']],
  desenhar(t){
    R('#ffd3e2',0,0,L,A); for(let i=0;i<16;i++){ const x=(i*67)%230, y=(i*89+300-(semMovimento?0:t*14))%340; R('#ffb4cf',x,y,3,3); R('#ffb4cf',x+4,y,3,3); R('#ffb4cf',x,y+2,7,3); R('#ffb4cf',x+2,y+5,3,2); }
    R('#e0206a',0,22,L,46); C('VACAS SOLTEIRAS',30,'#fff',2,'#8a0c3c'); C('A 2 KM DE VOCÊ!',52,'#ffe94a');
    [['MIMOSA, 4 ANOS','AMA SAL MINERAL','E SILÊNCIO',{}],['ESTRELA, 5 ANOS','NÃO QUER NADA SÉRIO.','SÓ PASTO',{w:'#b4693a',p:'#7c4320'}],['PINTADA, 6 ANOS','PULOU A CERCA','UMA VEZ SÓ',{w:'#4a4552',p:'#2c2833'}]].forEach(([n,a,b,c],i)=>{
      const y=76+i*67; R('#c98aa4',11,y+2,L-20,61); R('#fff',9,y,L-20,61); R('#8ed05e',13,y+4,68,53); R('#9fdcf2',13,y+4,68,24);
      S('vaca',17+(semMovimento?0:Math.round(Math.sin(t*2+i))),y+17,2.75,c);
      T(n,88,y+9,'#8a0c3c'); T(a,88,y+25,'#3a2630'); T(b,88,y+37,'#3a2630');
      if(pisca(t+i*.3)) bola('#1fae3a',90,y+52,2); T('PASTANDO AGORA',97,y+49,'#14802a');
    });
  } },
{ id:'virus', nome:'Trator com vírus', botoes:[['LIMPAR TRATOR',50,271,140,26,'#c6c6c6','#000','ERRO 404: DIESEL NÃO ENCONTRADO.']],
  desenhar(t){
    R('#008284',0,0,L,A); for(const d of [10,5,0]) janela(4+d/2,22+d,L-14,284,'ANTIVÍRUS DO ZÉ','#b00c0c');
    C('SEU TRATOR ESTÁ COM',48,'#000'); C('37 VÍRUS!',64,pisca(t,3)?'#d40000':'#ff6a00',3,'#fff');
    R('#fff',20,96,200,82); R('#8ed05e',20,156,200,22); R('#bfe6f5',20,96,200,60); trator(74,111,semMovimento?0:t);
    [[40,112],[54,142],[182,118],[196,146]].forEach(([x,y],i)=>{ const b=semMovimento?0:Math.sin(t*5+i*2)*3; bola('#6a1fb0',x,y+b,5); for(const [a,c] of [[-7,0],[6,0],[0,-7],[0,6]]) R('#6a1fb0',x+a,y+b+c,2,2); R('#fff',x-3,y+b-1,2,2); R('#fff',x+2,y+b-1,2,2); });
    ['FERRUGEM.EXE','CARRAPATO.DLL','CUNHADO_PEDIU_EMPRESTADO.BAT'].forEach((s,i)=>{ T('X',20,188+i*14,'#d40000'); T(s,32,188+i*14,'#000'); });
    const p = semMovimento ? .8 : (t/4)%1; R('#808080',20,234,200,16); R('#fff',21,235,199,15); for(let i=0;i<Math.floor(p*22);i++) R('#000a84',23+i*9,237,7,11);
    C('PROCURANDO MAIS VÍRUS...',256,'#000');
  } },
{ id:'truque', nome:'O truque que agrônomos odeiam', botoes:[['VER O TRUQUE',40,280,160,26,'#1660d0','#fff','O TRUQUE: ELE FEZ ANÁLISE DE SOLO.']],
  desenhar(t){
    R('#fff',0,0,L,A); R('#c01818',0,0,L,20); T('VERDADES DO AGRO',8,7,'#fff');
    C('PRODUTOR ACHA',32,'#111',2); C('TRUQUE SIMPLES',52,'#111',2); C('E COLHE O DOBRO',72,'#111',2);
    R('#9fd8ee',12,98,216,132); R('#4c8a34',12,180,216,50); for(let x=16;x<220;x+=14) for(let y=186;y<228;y+=11) R('#6fb845',x,y,8,5);
    S('produtor',76,110,5.5);
    g.strokeStyle='#ff1414'; g.lineWidth=4; g.beginPath(); g.ellipse(120,140,54,38,0,0,7); g.stroke();
    const d = semMovimento?0:Math.sin(t*6)*5; R('#ff1414',18+d,136,24,9); for(let i=0;i<11;i++) R('#ff1414',42+d+i,130+i,1,21-i*2);
    R('#ffe94a',12,212,216,18); C('AGRÔNOMOS ODEIAM ELE!',218,'#c01818');
    C('O MOTIVO NÚMERO 7',242,'#111'); C('VAI DERRUBAR SEU CHAPÉU',258,'#111');
  } },
{ id:'biscoitos', nome:'Esta fazenda usa biscoitos', botoes:[['ACEITAR TODOS',24,216,192,26,'#1f7a2a','#fff','BISCOITO ACEITO. AGORA SÃO 3 HORAS DE PROSA.'],['ACEITAR COM CAFÉ',24,248,192,26,'#6b3a1e','#fff','CAFÉ PASSANDO. A VISITA TÉCNICA FICOU PRA AMANHÃ.'],['RECUSAR E FAZER DESFEITA',36,284,168,20,'#fff6e0','#a08a6a','A DONA DA CASA FICOU SENTIDA. VOLTE E ACEITE.']],
  desenhar(t){
    R('#fff6e0',0,0,L,A); for(let x=0;x<L;x+=16) for(let y=72;y<166;y+=16) R((x+y-72)/16%2?'#e03a2c':'#fff',x,y,16,16);
    C('ESTA FAZENDA',28,'#6b3a1e',2); C('USA BISCOITOS',50,'#6b3a1e',2);
    for(let i=-26;i<=26;i++){ const l=Math.sqrt(1-(i/26)**2)*66; R('#b8c4cc',92-l,126+i,l*2,1); R('#fff',92-l*.92,124+i*.9,l*1.84,1); }
    [[58,118],[84,122],[110,120],[134,122],[70,104],[96,104],[120,106],[84,90],[108,90]].forEach(([x,y],i)=>{ bola('#a8681c',x,y+1,12); bola('#f0b850',x,y,11); bola('#ffdc8a',x-3,y-4,4); for(const [a,b] of [[4,3],[-5,4],[5,-4]]) R('#c8862c',x+a,y+b,2,2); });
    R('#1f7cf0',178,108,32,32); R('#62a8ff',178,108,6,32); R('#1250ac',176,106,36,4); R('#3a1a0c',180,107,28,3); R('#1f7cf0',210,114,10,4); R('#1f7cf0',216,118,4,12); R('#1f7cf0',210,128,10,4);
    for(const i of [0,1,2]) for(let k=0;k<5;k++) R('#9a8f88',184+i*9+(semMovimento?k%2:Math.sin(t*3+k+i)*2),100-k*4,2,4);
    C('USAMOS BISCOITOS PARA MELHORAR',178,'#3a2015'); C('SUA EXPERIÊNCIA NA VARANDA.',194,'#3a2015');
  } },
{ id:'metodo', nome:'Método Morcego 3.0', botoes:[['QUERO MORCEGAR',30,282,180,26,'#ffd23c','#23140e','MATRÍCULA ADIADA. O PROFESSOR TÁ MORCEGANDO.']],
  desenhar(t){
    R('#1c1030',0,0,L,A); bola('#ffe9a0',120,62,40); bola('#fff3c8',114,56,30);
    const a = !semMovimento && Math.floor(t*5)%2, dy = semMovimento?0:Math.sin(t*3)*4; S(a?'morcegoB':'morcegoA',60,34+dy,5,{k:'#4b2a78'});
    C('MÉTODO MORCEGO',112,'#ffd23c',2,'#000'); C('3.0',132,'#ffd23c',2,'#000'); C('BATA A META SEM SAIR DA REDE',154,'#fff');
    ['COMO SUMIR NO MEIO DA SAFRA','"TÔ SEM SINAL" AVANÇADO','FOTO VELHA, VISITA NOVA'].forEach((s,i)=>{ T('+',24,172+i*14,'#8ee85a'); T(s,36,172+i*14,'#e6dcff'); });
    C('DE R$ 1.997 POR APENAS',220,'#b8a8d8'); C('12X DE R$ 1.996',233,'#8ee85a',2,'#000');
    R('#c01818',30,256,180,18); C('OFERTA ACABA EM 00:0'+(semMovimento?7:7-Math.floor(t)%3),262,'#fff');
  } },
{ id:'chuva', nome:'Baixe chuva grátis', botoes:[['DOWNLOAD',12,216,104,28,'#1fae3a','#fff','DOWNLOAD CONCLUÍDO. CHOVEU NO VIZINHO.'],['DOWNLOAD',124,216,104,28,'#ff8420','#fff','BOTÃO ERRADO. VOCÊ BAIXOU 3 VERANICOS.'],['BAIXAR',12,250,62,24,'#1660d0','#fff','BAIXOU FOI O PREÇO DA SOJA.'],['ESTE É O VERDADEIRO',80,250,148,24,'#e03a2c','#fff','NÃO ERA.']],
  desenhar(t){
    R('#1d4f86',0,0,L,A); C('BAIXE CHUVA',28,'#fff',3,'#0a2442'); C('GRÁTIS E SEM CADASTRO',58,'#ffe94a');
    for(let i=0;i<34;i++){ const x=48+(i*37)%146, y=116+((i*29+(semMovimento?0:t*90))%50); R('#8fd0ff',x,y,2,6); }
    for(const [x,y,r] of [[76,104,18],[104,94,24],[138,96,22],[166,106,16]]) bola('#b9c9da',x,y+3,r);
    for(const [x,y,r] of [[76,101,17],[104,91,22],[138,93,20],[166,103,14]]) bola('#fff',x,y,r);
    T('CHUVA-40MM.ZIP',12,174,'#fff'); T('99%',228,174,'#8ee85a',1,1);
    R('#0a2442',12,186,216,12); R('#8ee85a',14,188,semMovimento?208:206+Math.sin(t*4)*2,8); C('FALTA SÓ 1%... DESDE OUTUBRO',204,'#cfe6ff');
    C('1 MILHÃO DE PRODUTORES',284,'#cfe6ff'); C('AINDA ESTÃO ESPERANDO',298,'#cfe6ff');
  } },
{ id:'roleta', nome:'Roleta do Gerente', botoes:[['GIRAR A ROLETA',40,280,160,28,'#ffd23c','#23140e','VOCÊ GANHOU: JUROS! QUE SORTE, HEIN?',2.6]],
  desenhar(t,giro){
    R('#0f5a38',0,0,L,A); for(let i=0;i<24;i++) R('#13693f',(i*53)%240,(i*71)%330,4,4);
    C('ROLETA DO GERENTE',28,'#ffd23c',2,'#052a18'); C('100% DE CHANCE DE GANHAR!*',50,'#fff');
    const x=120,y=150,a0 = giro!=null ? giro*(5.2-giro)*4 : semMovimento?0:t*.5;
    bola('#052a18',x,y+3,78); bola('#ffd23c',x,y,78);
    for(let i=0;i<6;i++){ const a=a0+i*Math.PI/3; g.fillStyle=['#e03a2c','#1660d0','#8a2ca8'][i%3]; g.beginPath(); g.moveTo(x,y); g.arc(x,y,72,a,a+Math.PI/3); g.fill(); }
    for(let i=0;i<6;i++){ const a=a0+(i+.5)*Math.PI/3; T('JUROS',x+Math.cos(a)*48,y+Math.sin(a)*48-3,'#fff',1,.5,'#000'); }
    bola('#ffd23c',x,y,12); bola('#fff',x,y,7); for(let i=0;i<14;i++) R('#fff',x-7+i/2,68+i,14-i,1);
    S('gerente',8,214,3); R('#fff',66,236,164,32); R('#fff',61,248,6,6); T('CONFIA, TÁ APROVADO.',74,242,'#23140e'); T('*GANHAR JUROS',74,255,'#c01818');
  } },
{ id:'espiga', nome:'Aumente sua espiga', botoes:[['QUERO UM ESPIGÃO',36,280,168,26,'#1f7a2a','#fff','RECEITA ENVIADA: ADUBO, CHUVA E PACIÊNCIA.']],
  desenhar(t){
    R('#fff7c8',0,0,L,A); R('#1f7a2a',0,22,L,56); C('AUMENTE SUA',28,'#fff',2,'#0c3a12'); C('ESPIGA EM 7 DIAS',52,'#ffe94a',2,'#0c3a12');
    R('#a8d8f0',14,88,100,146); R('#8ee0a0',126,88,100,146); R('#8c4a2a',14,212,100,22); R('#8c4a2a',126,212,100,22);
    T('ANTES',64,95,'#23140e',1,.5); T('DEPOIS',176,95,'#23140e',1,.5);
    S('milho',56,185,3); const e = semMovimento?11:8+Math.floor(Math.min(1,(t%4)/2)*3); S('milho',176-e*2.5,212-e*9,e);
    for(let i=0;i<11;i++) R('#23140e',18,112+i*9,i%5?4:8,1);
    if(pisca(t)){ T('UAU!',132,202,'#e03a2c',1); }
    C('VIZINHO NENHUM VAI ACREDITAR*',243,'#23140e'); C('*NEM NÓS',259,'#7a6a3a');
  } },
{ id:'principe', nome:'Príncipe da Soja', botoes:[['ACEITAR HERANÇA',40,278,160,26,'#1660d0','#fff','AS 40 MIL SACAS ESTÃO COM 38% DE UMIDADE.']],
  desenhar(t){
    R('#d8dde6',0,0,L,A); R('#fff',6,22,L-12,292); R('#e03a2c',6,22,L-12,16); T('1 E-MAIL MUITO URGENTE',14,27,'#fff');
    const y = semMovimento?0:Math.round(Math.sin(t*3)*2);
    bola('#c8a24a',40,80+y,20); bola('#f4dfa4',39,78+y,18); bola('#fff3cf',33,70+y,5); R('#23140e',32,76+y,3,4); R('#23140e',44,76+y,3,4); R('#23140e',33,86+y,13,2); R('#23140e',31,84+y,2,2); R('#23140e',46,84+y,2,2);
    R('#ffd23c',26,54+y,28,8); for(const x of [26,37,48]){ R('#ffd23c',x,47+y,6,8); R('#e03a2c',x+2,56+y,2,3); }
    T('DE: PRÍNCIPE DA SOJA',70,56,'#111'); T('PARA: VOCÊ, MEU AMIGO',70,72,'#111'); T('ASSUNTO: HERANÇA!!!',70,88,'#c01818');
    R('#c4cad4',14,108,L-28,1);
    ['PREZADO AMIGO,','','HERDEI 40 MIL SACAS DE SOJA','E QUERO DIVIDIR COM VOCÊ.','','SÓ PRECISO DO SEU CAMINHÃO,','DO SEU DIESEL, DO SEU ARMAZÉM','E DE UM ALMOÇO.','','COM CARINHO, O PRÍNCIPE'].forEach((s,i)=>T(s,18,120+i*15,'#23140e'));
  } },
];

/* ---------- Motor: botões, X fujão e caixinha de resposta ---------- */
const FUGAS = [[8,26],[112,150],[216,204]], GRITOS = ['QUASE!','ERROU!','FOI POR POUCO!'];
function botao([txt,x,y,w,h,cor,letra],apertado){
  const d = apertado?1:0; R('#000',x,y,w,h); R(cor,x+1,y+1,w-2,h-2);
  g.globalAlpha=.45; R('#fff',x+1,y+1,w-2,2); R('#000',x+1,y+h-3,w-2,2); g.globalAlpha=1;
  T(txt,x+w/2+d,y+h/2-3+d,letra,1,.5);
}
let fila = [];
function sortear(atual){                 // passa por todos antes de repetir
  if(!fila.length) fila = LISTA.map((_,i)=>i).sort(()=>Math.random()-.5);
  const i = fila.pop(); return i===atual ? sortear(atual) : i;
}

/** Devolve um <canvas> pronto para pôr no #anuncio.
    opcoes: id (qual anúncio; vazio = sorteio), bipe (função de som do jogo), aoTrocar(id) */
function criar({ id, bipe=()=>{}, aoTrocar=()=>{} }={}){
  const tela = novo(L*ESC,A*ESC), saida = tela.getContext('2d'), base = novo(L,A), b = base.getContext('2d');
  saida.imageSmoothingEnabled = false;
  tela.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;object-fit:contain;image-rendering:auto;touch-action:manipulation;cursor:pointer';
  tela.setAttribute('role','img');
  let n, t, fugas, grito, caixa, giro, trocaEm, ouvido = false, antes = 0;
  function abrir(i){
    n=i; t=0; fugas=0; grito=0; caixa=null; giro=null; trocaEm=0;
    tela.setAttribute('aria-label','Anúncio de mentira: '+LISTA[n].nome); aoTrocar(LISTA[n].id);
  }
  const posX = () => fugas ? FUGAS[fugas-1] : [220,3];
  function desenhar(){
    g = b; const ad = LISTA[n]; ad.desenhar(t,giro);
    for(const q of ad.botoes) botao(q,giro!=null);
    R('#111',0,A-18,L,18); C('ANÚNCIO DE MENTIRA',A-12,'#fff');
    const [x,y] = posX(); R('#000',x,y,17,17); R('#fff',x+1,y+1,15,15); R('#d40000',x+2,y+2,13,13); T('X',x+6,y+5,'#fff');
    if(grito>0){ const s=GRITOS[fugas-1], w=largura(s,2)+14; R('#000',L/2-w/2,92,w,26); R('#ffe94a',L/2-w/2+2,94,w-4,22); C(s,98,'#d40000',2); }
    if(caixa){
      const ls = quebrar(caixa,176), h = 56+ls.length*14+(trocaEm?-22:0), y0 = Math.round(150-h/2);
      g.globalAlpha=.5; R('#000',0,0,L,A-18); g.globalAlpha=1;
      janela(16,y0,208,h,'AVISO'); ls.forEach((s,i)=>C(s,y0+27+i*14,'#000'));
      if(!trocaEm) botao(['OK',90,y0+h-28,60,20,'#c6c6c6','#000']);
    }
    saida.drawImage(base,0,0,L*ESC,A*ESC);
  }
  function quadro(agora){
    if(tela.isConnected) ouvido = true; else if(ouvido) return;       // painel fechou: para de animar
    requestAnimationFrame(quadro);
    if(agora-antes<40) return;
    const dt = Math.min(.1,(agora-antes)/1000); antes = agora;
    t+=dt; grito-=dt;
    if(giro!=null && (giro+=dt)>=LISTA[n].botoes[0][8]){ giro=LISTA[n].botoes[0][8]; if(!caixa){ caixa=LISTA[n].botoes[0][7]; bipe(523,1047,.25); } }
    if(trocaEm && (trocaEm-=dt)<=0) abrir(sortear(n));
    desenhar();
  }
  tela.addEventListener('click',ev=>{
    ev.preventDefault();
    const r = tela.getBoundingClientRect(), e = Math.min(r.width/L,r.height/A);
    const x = (ev.clientX-r.left-(r.width-L*e)/2)/e, y = (ev.clientY-r.top-(r.height-A*e)/2)/e;
    if(trocaEm) return;
    if(caixa){ caixa=null; giro=null; bipe(440,330,.06); return desenhar(); }
    const [a,c] = posX(), q = LISTA[n].botoes.find(q=>x>=q[1]&&x<=q[1]+q[3]&&y>=q[2]&&y<=q[2]+q[4]);
    if(x>a-8&&x<a+25&&y>c-8&&y<c+25){
      if(fugas<FUGAS.length){ fugas++; grito=.9; bipe(500,1200,.1); }
      else { caixa='ANÚNCIO FECHADO! ABRINDO OUTRO ANÚNCIO...'; trocaEm=1.8; bipe(300,90,.3,'sawtooth'); }
    }else if(q && giro==null){ if(q[8]) giro=0; else caixa=q[7]; bipe(660,880,.08); }
    desenhar();
  });
  tela.abrir = id => { abrir(LISTA.findIndex(a=>a.id===id)); desenhar(); };
  const i = LISTA.findIndex(a=>a.id===id); abrir(i<0?sortear():i); desenhar(); requestAnimationFrame(quadro);
  return tela;
}
return { criar, lista:LISTA.map(({id,nome})=>({id,nome})) };
})();
