/* Mijn voeding: de diertjes van Mijn Maatje, met hun rassen. Alles zelf getekend.
   RAS: id -> [dier, naam, prijs, vachtkleur, kenmerken]. De kleur is een vertrekpunt: die kan je in de app nog wijzigen. */
const RAS={
 tuxedo:['kat','Tuxedo',0,'#35323a',{wit:1}],
 cypers:['kat','Cypers',20,'#a39a8c',{strepen:1}],
 lapjes:['kat','Lapjeskat',20,'#f6efe2',{lappen:['#d98a45','#4a4440']}],
 siamees:['kat','Siamees',25,'#efe2cc',{punten:'#6b5044'}],
 pers:['kat','Pers',25,'#d9d5cf',{pluis:1}],
 mainecoon:['kat','Maine coon',30,'#a0714a',{pluis:1,strepen:1,pluim:1}],
 sphynx:['kat','Sphynx',30,'#e8c4b4',{kaal:1}],
 teckel:['hond','Teckel',20,'#8a5636',{lang:1}],
 beagle:['hond','Beagle',20,'#c98a4e',{zadel:'#4a3a32',wit:1}],
 dalmatier:['hond','Dalmatiër',25,'#f8f5ee',{stippen:'#35323a',oor:'#35323a'}],
 collie:['hond','Bordercollie',25,'#35323a',{wit:1,bles:1,pluis:1}],
 corgi:['hond','Corgi',25,'#d99550',{wit:1,bles:1,puntoor:1}],
 shihtzu:['hond','Shih tzu',25,'#c08d5c',{wit:1,bles:1,lanhaar:1}],
 poedel:['hond','Poedel',30,'#e9d9c4',{krul:1}],
 hollander:['konijn','Hollander',20,'#5b4a42',{wit:1,bles:1}],
 hangoor:['konijn','Hangoor',20,'#c9a27a',{hangoor:1}],
 californier:['konijn','Californiër',25,'#f8f5ee',{punten:'#4a4440'}],
 angora:['konijn','Angora',30,'#f3e8dc',{pluis:1}],
 wilde:['eend','Wilde eend',20,'#a89a88',{kop:'#3f7350',kraag:'#fff',borst:'#7a4a36'}],
 kuif:['eend','Kuifeend',20,'#35323a',{flank:'#f8f5ee',kuif:1}],
 mandarijn:['eend','Mandarijneend',30,'#c98a4e',{kop:'#4f7a6a',wang:'#f0dcb8',borst:'#6d4a78',flank:'#e8c48a'}],
 witbuik:['egel','Witbuikegel',20,'#c4a98a',{licht:1}],
 sneeuwegel:['egel','Sneeuwegel',25,'#f3ebdc',{licht:1}],
 poolvos:['vos','Poolvos',25,'#f8f7f4',{pluis:1}],
 zilvervos:['vos','Zilvervos',25,'#55555f',{}],
 fennek:['vos','Fennek',30,'#e6c898',{grootoor:1}],
 schildpat:['cavia','Driekleur',20,'#f6efe2',{lappen:['#c98a4e','#4a4440']}],
 rozet:['cavia','Rozetcavia',25,'#c98a4e',{krul:1,wit:1}]
};
/* o: pet, ras, ev (avond, kat en vos slapen lager), fur (effen kleur), vul (kleur of patroon), clip(id,vorm) geeft een verwijzing, mix(kleur,mate) */
function dierSVG(o){
  const {pet,ev,fur,vul,clip,mix}=o,K=(RAS[o.ras]&&RAS[o.ras][0]===pet?RAS[o.ras][4]:{}),L='#5a4636',W='#fbf7ef',px=270,py=116,sw=1.6;
  const el=(x,y,rx,ry,f,ex)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+f+'"'+(ex||'')+'/>',lijn=(b=sw)=>' stroke="'+L+'" stroke-width="'+b+'"',pad=(d,f,b=1.2)=>'<path d="'+d+'" fill="'+f+'"'+(b?lijn(b):'')+'/>',str=(d,c,b)=>'<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+b+'" stroke-linecap="round"/>';
  /* een vorm met tekening erin die nooit buiten de rand komt */
  const vorm=(n,x,y,rx,ry,binnen)=>{const v=el(x,y,rx,ry,vul);return binnen?v+'<g clip-path="'+clip(n,'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'"/>')+'">'+binnen+'</g>'+el(x,y,rx,ry,'none',lijn()):el(x,y,rx,ry,vul,lijn())};
  /* donzige rand: bolletjes rond een ovaal, achter de vorm */
  const dons=(x,y,rx,ry,n,r)=>Array.from({length:n},(_,i)=>{const a=i/n*Math.PI*2;return el((x+Math.cos(a)*rx).toFixed(1),(y+Math.sin(a)*ry).toFixed(1),r,r,fur,lijn(1))}).join('');
  const donker=c=>parseInt(c.slice(1,3),16)+parseInt(c.slice(3,5),16)+parseInt(c.slice(5,7),16)<330;
  const oog=(x,y,c)=>str('M'+(x-2)+' '+y+'q2 1.5 4 0',c||L,1.2);
  const vlek=(c)=>K.lappen?el(px+7,py-14,9,7,K.lappen[0])+el(px-5,py-3,7,5,K.lappen[1])+el(px+15,py-3,5,4,K.lappen[1]):'';
  let p='',kop;
  if(pet==='kat'||pet==='vos'){
    const vos=pet==='vos',hy=ev?py-12:py-22,hx=ev?px-14:px-12,r=10,st=K.punten||fur,oorH=K.kaal||K.grootoor?5:0,tw=(vos?8:5)+(K.pluis?3.5:0)-(K.kaal?2:0);
    kop={x:hx,y:hy,r};const ooglijn=K.punten||(donker(fur)?'#f1e8da':L);
    p+='<g class="tail">'+str('M'+(px+16)+' '+(py-2)+'c14 0 16-14 8-20',L,tw+2)+str('M'+(px+16)+' '+(py-2)+'c14 0 16-14 8-20',st,tw)+(vos?el(px+24,py-22,4,4,W):K.wit?el(px+24,py-22,2.4,2.4,W):'')+(K.strepen?str('M'+(px+24)+' '+(py-7)+'l5 2M'+(px+25)+' '+(py-13)+'l5 0',mix(fur,-.35),1.6):'')+'</g>';
    if(K.pluis)p+=dons(px,py-8,16.5,10.5,16,3.4);
    p+=vorm('l',px,py-8,18,12,vlek()+(K.strepen?str('M'+(px+1)+' '+(py-21)+'q3 5 1 9M'+(px+7)+' '+(py-20)+'q3 5 1 9M'+(px+13)+' '+(py-18)+'q3 4 1 8',mix(fur,-.35),1.8):'')+(K.wit?el(px-14,py-3,9,8,W):'')+(K.kaal?str('M'+(px+2)+' '+(py-15)+'q4 2 8 0M'+(px+3)+' '+(py-11)+'q4 2 8 0',mix(fur,-.2),1):''));
    if(K.wit||K.punten)p+=el(px-9,py+3,4.2,2.4,K.wit?W:K.punten,lijn(1))+el(px+1,py+3.6,4.2,2.4,K.wit?W:K.punten,lijn(1));
    if(K.pluis)p+=dons(hx,hy+1.5,9.6,8.6,13,2.8);
    /* twee gelijke oren, stevig op de kop */
    const oor=(s,f)=>{const X=a=>(hx+s*a).toFixed(1),b=K.grootoor||K.kaal?3:0;
      return pad('M'+X(9.6)+' '+(hy-2.5)+'Q'+X(9.4+b)+' '+(hy-9)+' '+X(9+b)+' '+(hy-14.5-oorH)+'Q'+X(5+b/2)+' '+(hy-12.5-oorH/2)+' '+X(1.6)+' '+(hy-9.4)+'z',f)+pad('M'+X(7.9)+' '+(hy-7)+'L'+X(7.9+b)+' '+(hy-11.6-oorH)+'L'+X(4.4)+' '+(hy-9.6)+'z',K.punten?mix(K.punten,.3):'#e6a596',0)};
    p+=oor(-1,K.lappen?K.lappen[0]:st)+oor(1,K.lappen?K.lappen[1]:st);
    if(K.pluim)p+=str('M'+(hx-9)+' '+(hy-14)+'l-1-4M'+(hx+9)+' '+(hy-14)+'l1-4',mix(fur,-.4),1.3);
    p+=vorm('k',hx,hy,r,r,(K.lappen?el(hx-6,hy-6,7,6,K.lappen[0])+el(hx+8,hy-5,5,6,K.lappen[1]):'')+(K.wit?pad('M'+hx+' '+(hy-2)+'c-2 4-9 3-9 7v6h18v-6c0-4-7-3-9-7z',W,0):'')+(K.punten?el(hx,hy+4.6,5.4,4.6,K.punten,' opacity=".85"'):'')+(K.strepen?str('M'+(hx-3)+' '+(hy-9)+'v4M'+hx+' '+(hy-10)+'v5M'+(hx+3)+' '+(hy-9)+'v4M'+(hx-10)+' '+(hy+2)+'h3M'+(hx+7)+' '+(hy+2)+'h3',mix(fur,-.35),1.4):'')+(vos?pad('M'+(hx-10)+' '+(hy+1)+'q5 1 10 4 5-3 10-4v10h-20z',W,0):''));
    const oy=K.wit||K.punten?hy-2:hy,oc=K.punten?L:ooglijn;p+=oog(hx-4,oy,oc)+oog(hx+4,oy,oc)+pad('M'+(hx-1.4)+' '+(hy+3)+'h2.8l-1.4 1.6z','#e6a596',.6)+(vos?'':str('M'+(hx-6)+' '+(hy+4)+'l-6-1M'+(hx-6)+' '+(hy+5.5)+'l-6 1M'+(hx+6)+' '+(hy+4)+'l6-1M'+(hx+6)+' '+(hy+5.5)+'l6 1',L,.5));
  }
  if(pet==='hond'){
    const hx=px-12-(K.lang?6:0),hy=py-20+(K.lang?3:0),r=10,oorK=K.oor||mix(fur,donker(fur)?.12:-.3),rx=K.lang?23:18,ry=K.lang?9:11,ly=K.lang?py-6:py-8,oc=donker(fur)?'#f1e8da':L;kop={x:hx,y:hy,r};
    if(K.lanhaar)p+='<g class="tail">'+pad('M'+(px+11)+' '+(py-13)+'c0-13 9-18 15-12 5 5 2 12 1 17-3-1-4-3-5-5-1 3-3 4-5 5 0-3-1-5-2-7-1 2-2 3-4 2z',W)+'</g>';
    else p+='<g class="tail">'+str('M'+(px+16)+' '+(py-10)+'q10-6 8-14',L,(K.pluis?8:4)+2)+str('M'+(px+16)+' '+(py-10)+'q10-6 8-14',fur,K.pluis?8:4)+(K.krul?el(px+24,py-24,4.5,4.5,fur,lijn(1)):K.wit?el(px+24,py-23.5,2.2,2.2,W):'')+'</g>';
    if(K.krul)p+=dons(px,ly,17,10,14,3.8);if(K.pluis)p+=dons(px,ly,17,9.6,15,3);
    p+=vorm('l',px,ly,rx,ry,(K.zadel?el(px+5,py-17,15,9,K.zadel):'')+(K.wit?el(px-13,py-3,9,8,W):'')+(K.stippen?[[-3,-14],[5,-16],[12,-11],[2,-7],[9,-4],[-6,-3],[15,-5],[-11,-9]].map(([x,y],i)=>el(px+x,py+y,i%2?1.6:2.2,i%2?1.5:1.9,K.stippen)).join(''):'')+(K.krul?str('M'+(px-2)+' '+(py-13)+'q3-3 6 0M'+(px+6)+' '+(py-8)+'q3-3 6 0M'+(px-4)+' '+(py-5)+'q3-3 6 0',mix(fur,-.2),1.1):''));
    p+=el(px-9,py+3,4.2,2.4,K.wit?W:fur,lijn(1))+el(px+2,py+3.4,4.2,2.4,K.wit?W:fur,lijn(1));
    if(K.lanhaar){const v='M'+(px-19)+' '+(py-8)+'c2-9 10-12 19-12 11 0 19 5 20 14l1 9-4-1-2 2-4-2-3 2-4-2-4 2-4-2-4 2-4-2-3 2-3-2z';p+='<path d="'+v+'" fill="'+vul+'"/><g clip-path="'+clip('v','<path d="'+v+'"/>')+'">'+el(px-15,py-2,11,14,W)+el(px+17,py+4,8,9,W)+'</g><path d="'+v+'" fill="none"'+lijn()+' stroke-linejoin="round"/>'+str('M'+(px-3)+' '+(py-8)+'q-1 5 0 9M'+(px+4)+' '+(py-11)+'q0 7 1 11M'+(px+11)+' '+(py-9)+'q1 5 1 8',mix(fur,-.25),1.1)}
    if(K.puntoor)p+=pad('M'+(hx-9)+' '+(hy-4)+'l-1-13 9 7z',fur)+pad('M'+(hx+2)+' '+(hy-9)+'l7-8 1 13z',fur)+str('M'+(hx-8)+' '+(hy-8)+'l0-4M'+(hx+7.5)+' '+(hy-8)+'l0-4','#e6a596',1.8);
    if(K.krul)p+=dons(hx,hy-7,6.5,3.5,9,4);
    p+=vorm('k',hx,hy,r,r,(K.bles||K.wit?pad('M'+(hx-1.8)+' '+(hy-11)+'h3.6c0 6 1 8 6 12v11h-15.6v-11c5-4 6-6 6-12z',W,0):'')+(K.stippen?el(hx+5,hy-6,2,1.7,K.stippen)+el(hx-5,hy-7,1.5,1.4,K.stippen):''));
    if(K.lanhaar)p+=[-1,1].map(s=>{const X=a=>hx+s*a;return pad('M'+X(8)+' '+(hy-7)+'C'+X(14)+' '+(hy-5)+' '+X(14.5)+' '+(hy+6)+' '+X(13)+' '+(hy+13)+'l'+(-s*2)+'-1.500 '+(-s*1.500)+' 2.500 '+(-s*2)+'-2.500C'+X(8.500)+' '+(hy+6)+' '+X(9.500)+' '+hy+' '+X(8)+' '+(hy-7)+'z',mix(fur,-.18))}).join('')+pad('M'+(hx-3)+' '+(hy-9)+'c-6-4-5-9-2-9 1 0 2 1 3 2 0-3 1-5 2-5s2 2 2 5c1-1 2-2 3-2 3 0 4 5-2 9z',fur)+pad('M'+hx+' '+(hy-9.500)+'l-4.500-2.600v5.200zM'+hx+' '+(hy-9.500)+'l4.500-2.600v5.200z','#c8574a',.9);
    if(!K.puntoor&&!K.lanhaar)p+=K.krul?el(hx-10,hy+1,4.5,7,fur,lijn(1.1))+el(hx+10,hy+1,4.5,7,fur,lijn(1.1)):pad('M'+(hx-9)+' '+(hy-6)+'c-5 2-5 '+(K.lang?14:10)+'-1 '+(K.lang?17:13)+' 3-3 3-8 3-13z',oorK)+pad('M'+(hx+9)+' '+(hy-6)+'c5 2 5 '+(K.lang?14:10)+' 1 '+(K.lang?17:13)+'-3-3-3-8-3-13z',oorK);
    if(K.lanhaar)p+=pad('M'+hx+' '+(hy+3)+'c-3-1-8 1-8 5l2-.5v3l2-1.500 1.500 3 2.500-2 2.500 2 1.500-3 2 1.500v-3l2 .5c0-4-5-6-8-5z',W,1);
    p+=el(hx,hy+(K.lanhaar?4.500:5),4,K.lanhaar?2:3,K.wit||K.stippen?W:'#f2e3cc')+el(hx,hy+4,1.7,1.3,'#3a2f2a')+oog(hx-4,hy-1,K.bles||K.wit?L:oc)+oog(hx+4,hy-1,K.bles||K.wit?L:oc);
  }
  if(pet==='konijn'){
    const hx=px-12,hy=py-20,r=9,st=K.punten||fur,oc=donker(fur)?'#f1e8da':L;kop={x:hx,y:hy,r};
    p+=el(px+15,py-10,4.4,4.4,K.punten||'#fff',lijn(1));if(K.pluis)p+=dons(px,py-8,15,10,15,3.6);
    p+=vorm('l',px,py-8,16,11,K.wit?'<rect x="'+(px-18)+'" y="'+(py-22)+'" width="17" height="30" fill="'+W+'"/>':'');
    p+=el(px-9,py+2.4,4,2.3,K.wit?W:st,lijn(1))+el(px+1,py+2.8,4,2.3,K.wit?W:st,lijn(1));
    if(!K.hangoor)p+=pad('M'+(px-16)+' '+(py-27)+'c-3-10-1-19 2-19s4 8 2 19z',st)+pad('M'+(px-10)+' '+(py-27)+'c0-10 3-18 6-17s2 9-2 18z',st)+str('M'+(px-14)+' '+(py-41)+'v9M'+(px-5.5)+' '+(py-40)+'l-2 9','#e9b3a4',1.4);
    if(K.pluis)p+=dons(hx,hy,8.6,8.2,12,2.8)+el(px-14,py-47,3,3,fur,lijn(1))+el(px-4,py-45,3,3,fur,lijn(1));
    p+=vorm('k',hx,hy,r,r,(K.bles?pad('M'+(hx-1.4)+' '+(hy-10)+'h2.8c0 6 1 8 4 11v10h-10.8v-10c3-3 4-5 4-11z',W,0):'')+(K.punten?el(hx,hy+4,3.6,4,K.punten):''));
    if(K.hangoor)p+=pad('M'+(hx-6)+' '+(hy-8)+'c-8 0-9 12-6 18 5 1 6-8 7-14z',mix(fur,-.16))+pad('M'+(hx+6)+' '+(hy-8)+'c8 0 9 12 6 18-5 1-6-8-7-14z',mix(fur,-.16));
    {const c=K.bles?L:oc,a=K.bles?3:3.6;p+=oog(hx-a,hy+(K.bles?1:-1),c)+oog(hx+a,hy+(K.bles?1:-1),c)}p+=el(hx,hy+(K.bles?4:2.6),1.2,.9,'#e6a596');
  }
  if(pet==='eend'){
    const hx=px-12,hy=py-24,r=8;kop={x:hx,y:hy,r};const d='M'+(px-14)+' '+py+'c-6-12 2-22 14-22 10 0 18 6 20 16-10 8-24 10-34 6z',ok=K.kop||(donker(fur)?fur:null);
    p+=pad('M'+(px-6)+' '+py+'l-3 4h6zM'+(px+4)+' '+py+'l-3 4h6z','#e39a4f',.8)+'<path d="'+d+'" fill="'+vul+'"/>'+'<g clip-path="'+clip('l','<path d="'+d+'"/>')+'">'+(K.borst?el(px-14,py-7,9,12,K.borst):'')+(K.flank?el(px+4,py-5,11,6,K.flank):'')+'</g><path d="'+d+'" fill="none"'+lijn()+'/>'+str('M'+(px+2)+' '+(py-12)+'q8 0 10 6',donker(fur)?'#f1e8da':L,1.1);
    if(K.kuif)p+=str('M'+(hx+4)+' '+(hy-7)+'q8-1 9 6',K.kop||fur,3);
    p+=el(hx,hy,r,r,K.kop||vul,lijn());if(K.wang)p+='<g clip-path="'+clip('k','<circle cx="'+hx+'" cy="'+hy+'" r="'+r+'"/>')+'">'+el(hx+2,hy+2,7,4,K.wang)+'</g>'+str('M'+(hx+5)+' '+(hy+3)+'l5 6M'+(hx+3)+' '+(hy+5)+'l3 6','#d9773d',2);
    if(K.kraag)p+=str('M'+(hx-5.5)+' '+(hy+7)+'q6 3 11-.5',K.kraag,2.4);
    p+=pad('M'+(hx-7)+' '+(hy+.5)+'l-8 2 8 2.6z',K.kop&&!K.wang?'#e8c84f':K.wang?'#d0604a':'#e3b04b',1)+oog(hx-1,hy-2,ok?'#f1e8da':L);
  }
  if(pet==='egel'){
    kop={x:px-22,y:py-8,r:7};const d='M'+(px-20)+' '+py+'c0-14 10-22 22-22s20 8 20 22z',st=mix(fur,donker(fur)?.3:-.35);
    p+='<path d="'+d+'" fill="'+vul+'"'+lijn()+'/>'+str([[-14,-12,-4,-5],[-7,-17,-2,-6],[1,-20,0,-6],[9,-17,3,-5],[15,-11,5,-4],[-8,-8,-3,-4],[0,-11,0,-5],[8,-8,3,-4]].map(([x,y,a,b])=>'M'+(px+x)+' '+(py+y)+'l'+a+' '+b).join(''),st,1.4)+pad('M'+(px-20)+' '+py+'c-6 0-10-4-10-8 4-3 9-3 13-1 2 3 2 7 0 9z',K.licht?W:'#e8d2b4')+el(px-30,py-8,1.6,1.4,'#3a2f2a')+oog(px-22,py-6)+el(px-10,py+1,3.4,2,K.licht?W:'#e8d2b4',lijn(1))+el(px+8,py+1,3.4,2,K.licht?W:'#e8d2b4',lijn(1))+el(px-16,py-9,2.6,2.4,K.licht?'#f2d3c8':'#d9b995',lijn(1));
  }
  if(pet==='cavia'){
    const hx=px-15,hy=py-9;kop={x:hx,y:hy,r:8};const rug=[[-4,-17],[3,-19],[10,-17],[16,-12]];
    p+=el(px-10,py+2,3.6,2,'#e9b3a4',lijn(1))+el(px+9,py+2,3.6,2,'#e9b3a4',lijn(1));if(K.krul)p+=str(rug.map(([x,y])=>'M'+(px+x)+' '+(py+y+4)+'l-2-6M'+(px+x)+' '+(py+y+4)+'l3-5').join(''),L,3.2)+str(rug.map(([x,y])=>'M'+(px+x)+' '+(py+y+4)+'l-2-6M'+(px+x)+' '+(py+y+4)+'l3-5').join(''),fur,1.8);
    p+=vorm('l',px,py-8,21,10.5,vlek()+(K.wit?el(px-18,py-6,12,16,W):''));p+=pad('M'+(hx+2)+' '+(hy-7)+'c1-6 8-6 8 0 0 4-4 6-7 4z',mix(fur,-.2));
    p+=oog(hx-2,hy-1.5,donker(fur)&&!K.wit?'#f1e8da':L)+el(hx-6.4,hy+1.6,1.3,1,'#e08a7a')+str('M'+(hx-5)+' '+(hy+4)+'q2 1.4 4 0',L,1);
  }
  if(pet==='schildpad'){
    kop={x:px-24,y:py-12,r:7};const h='#a9bd7e',d='M'+(px-18)+' '+(py-2)+'c0-14 8-21 19-21s20 7 20 21z';
    p+=str('M'+(px+19)+' '+(py-2)+'l6 2',L,3.6)+el(px-9,py,5.4,4,h,lijn(1.1))+el(px+11,py,5.4,4,h,lijn(1.1))+str('M'+(px-16)+' '+(py-4)+'q-4-1-7-6',L,8.4)+str('M'+(px-16)+' '+(py-4)+'q-4-1-7-6',h,6)+el(px-24,py-12,7,6.4,h,lijn(1.3));
    p+='<path d="'+d+'" fill="'+vul+'"'+lijn()+'/>'+pad('M'+(px-4)+' '+(py-18)+'h10l4 7-4 7h-10l-4-7z',mix(fur,.22),1)+str('M'+(px-8)+' '+(py-11)+'l-9 1M'+(px+10)+' '+(py-11)+'l10 1M'+(px-4)+' '+(py-4)+'v2M'+(px+6)+' '+(py-4)+'v2M'+(px-4)+' '+(py-18)+'l-2-3M'+(px+6)+' '+(py-18)+'l2-3',L,1)+pad('M'+(px-19)+' '+(py-3)+'h41q0 3-3 3h-35q-3 0-3-3z',mix(fur,-.2),1.1)+oog(px-26,py-13)+str('M'+(px-29)+' '+(py-8.6)+'q2 1.2 4 0',L,1);
  }
  return {svg:p,kop};
}
