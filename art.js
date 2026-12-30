/* Nail designs and brand bits, all drawn in code. nail(design) returns a 60x92 almond nail. */
const SHAPE='M30 2C44 2 56 27 56 55C56 79 48 90 30 90C12 90 4 79 4 55C4 27 16 2 30 2Z';
const C={milk:'#F6CFC8',pink:'#F48FB1',hot:'#EC5F93',pale:'#FBD3DF',white:'#fff',gold:'#C99A3B',sky:'#9DBBEF',blue:'#3F63D8',yel:'#FFD95A',red:'#D8344F',green:'#79B77B',ink:'#40222E',lilac:'#C9B2EC',peach:'#FFB28A'};
const base=c=>`<rect width="60" height="92" fill="${c}"/>`;
const tip=c=>`<path d="M0 0H60V46C52 25 8 25 0 46Z" fill="${c}"/>`;
const smile=(c,w=4)=>`<path d="M0 46C8 25 52 25 60 46" fill="none" stroke="${c}" stroke-width="${w}"/>`;
const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const bead=(x,y)=>dot(x,y,3.2,C.gold)+dot(x-1,y-1,1,'#fff3c4');
const many=(a,f)=>a.map(p=>f(...p)).join('');
const star=(x,y,r,c)=>{let p='';for(let i=0;i<10;i++){const q=i%2?r*.48:r,a=Math.PI*i/5-Math.PI/2;p+=`${(x+q*Math.cos(a)).toFixed(1)},${(y+q*Math.sin(a)).toFixed(1)} `}return `<polygon points="${p}" fill="${c}" stroke="${c}" stroke-width="2" stroke-linejoin="round"/>`};
const heart=(x,y,s,c)=>`<path transform="translate(${x} ${y}) scale(${s})" d="M0 9C-14-1-9-11-4-10C-1-10 0-6 0-6C0-6 1-10 4-10C9-11 14-1 0 9Z" fill="${c}"/>`;
const daisy=(x,y,s=1,c='#fff',m=C.yel)=>`<g transform="translate(${x} ${y}) scale(${s})">${[0,60,120,180,240,300].map(a=>`<ellipse cy="-6.5" rx="4" ry="6" fill="${c}" transform="rotate(${a})"/>`).join('')}${dot(0,0,3.8,m)}</g>`;
const stripes=(cs,h=9)=>cs.map((c,i)=>c?`<path d="M0 ${8+i*(h+3)}Q30 ${3+i*(h+3)} 60 ${8+i*(h+3)}V${8+h+i*(h+3)}Q30 ${3+h+i*(h+3)} 0 ${8+h+i*(h+3)}Z" fill="${c}"/>`:'').join('');
const checks=(a,b)=>{let s=base(a);for(let y=0;y<8;y++)for(let x=0;x<5;x++)if((x+y)%2)s+=`<rect x="${x*12}" y="${y*12}" width="12" height="12" fill="${b}"/>`;return s};
const D={
 pinkTip:()=>base(C.milk)+tip(C.hot)+smile(C.pale,5),
 stars:()=>base(C.milk)+tip('#fff')+star(41,27,8,C.pink)+star(20,64,9,C.pink)+bead(14,34)+bead(46,70),
 goldTip:()=>base(C.milk)+tip('#fff')+smile(C.gold,3.5),
 pinkStripe:()=>base(C.milk)+stripes([C.pink,C.white,C.peach,C.pale,C.hot,C.white,C.pink])+bead(12,30)+bead(48,66),
 blueStripe:()=>base(C.milk)+stripes([C.blue,C.white,C.sky,'',C.blue,C.white,C.sky]),
 blueDots:()=>base(C.milk)+tip(C.sky)+many([[30,14],[18,28],[42,28],[30,42],[14,52],[46,54],[30,64],[17,74],[43,77]],(x,y)=>dot(x,y,3.6,'#fff')),
 swirl:()=>base(C.milk)+tip('#fff')+`<path d="M22 22C32 12 42 24 32 36C22 50 38 56 34 66C30 76 18 70 24 62" fill="none" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/>`,
 blueTip:()=>base(C.milk)+tip(C.blue)+`<path d="M8 27Q30 10 52 27" stroke="${C.yel}" stroke-width="6" fill="none"/>`+smile(C.sky),
 pearl:()=>base('#F4C6B8')+many([[22,22],[38,24],[20,42],[40,44],[21,63],[39,65],[30,80]],(x,y)=>`<ellipse cx="${x}" cy="${y}" rx="9" ry="8" fill="#FFE9DE"/>`)+bead(30,12)+bead(46,78),
 daisies:()=>base(C.pale)+daisy(22,24)+daisy(42,46)+daisy(20,68)+daisy(44,80,.7),
 blueDaisy:()=>base(C.sky)+daisy(38,28)+daisy(18,50)+daisy(40,72),
 gingham:()=>base('#fff')+[0,20,40].map(x=>`<rect x="${x}" width="10" height="92" fill="${C.pink}" opacity=".5"/>`).join('')+[2,22,42,62,82].map(y=>`<rect y="${y}" width="60" height="10" fill="${C.pink}" opacity=".5"/>`).join(''),
 berry:()=>base(C.red)+`<path d="M0 92V76L12 66L20 74L30 64L40 74L48 66L60 76V92Z" fill="${C.green}"/>`+many([[30,16],[20,32],[40,32],[30,46],[16,54],[44,54]],(x,y)=>`<ellipse cx="${x}" cy="${y}" rx="2" ry="3.2" fill="${C.yel}"/>`),
 cow:()=>base('#fff')+`<path d="M8 8C30 2 36 22 24 30C12 34 4 26 8 8ZM44 34C60 30 62 54 50 58C36 60 34 42 44 34ZM8 56C24 48 30 66 20 74C8 80 0 66 8 56ZM36 76C48 70 54 84 44 90H34Z" fill="${C.ink}"/>`,
 smiley:()=>base('#FFF1C2')+dot(30,48,17,C.yel)+dot(24,44,2.4,C.ink)+dot(36,44,2.4,C.ink)+`<path d="M21 51Q30 61 39 51" fill="none" stroke="${C.ink}" stroke-width="2.6" stroke-linecap="round"/>`,
 check:()=>checks('#fff',C.lilac), checkPink:()=>checks('#fff',C.pink),
 rainbow:()=>base('#DDEBFF')+[C.red,C.peach,C.yel,C.green,C.sky,C.lilac].map((c,i)=>`<circle cx="30" cy="66" r="${26-i*3.6}" fill="${c}"/>`).join('')+dot(30,66,5,'#DDEBFF')+`<rect y="66" width="60" height="26" fill="#DDEBFF"/>`+many([[8,68],[16,65],[22,69],[52,68],[44,65],[38,69]],(x,y)=>dot(x,y,6,'#fff')),
 cloud:()=>base('#BBD3FA')+many([[20,30],[30,25],[38,31],[18,66],[28,60],[40,66]],(x,y)=>dot(x,y,8,'#fff')),
 ladybird:()=>base(C.red)+`<path d="M0 0H60V24Q30 36 0 24Z" fill="${C.ink}"/><path d="M30 28V92" stroke="${C.ink}" stroke-width="2.5"/>`+many([[18,44],[42,44],[20,66],[40,66]],(x,y)=>dot(x,y,5,C.ink)),
 solidPink:()=>base(C.pink), solidPale:()=>base(C.pale), solidRed:()=>base('#A91F38'), nude:()=>base('#E9BFB2'), lilac:()=>base(C.lilac), solidYel:()=>base('#FFE48A'),
 french:()=>base(C.milk)+tip('#fff'),
 redHeart:()=>base(C.milk)+heart(30,46,1.5,'#A91F38'), redTip:()=>base(C.milk)+tip('#A91F38'),
 goldLines:()=>base('#EBC4B8')+`<path d="M4 70C20 60 20 30 44 8M20 92C30 70 36 56 58 48" stroke="${C.gold}" stroke-width="2.4" fill="none"/>`+bead(30,38),
 marble:()=>base('#fff')+`<path d="M6 10C24 26 16 40 34 50S40 76 56 84M34 50C44 44 46 30 58 26M22 34C12 44 10 56 4 60" stroke="#C8B9BE" stroke-width="2.4" fill="none"/><path d="M12 8C28 24 22 38 38 48" stroke="${C.gold}" stroke-width="1.6" fill="none"/>`,
 tort:()=>base('#D98F45')+`<path d="M8 12C26 4 34 20 22 28S0 24 8 12ZM42 26C58 24 58 44 46 46S30 32 42 26ZM10 44C26 40 30 58 18 62S0 50 10 44ZM40 60C56 56 58 78 44 80S28 66 40 60ZM16 74C26 70 30 86 20 90H8Z" fill="#5B2E17"/>`,
 tortTip:()=>base(C.milk)+`<path d="M0 0H60V46C52 25 8 25 0 46Z" fill="#D98F45"/><path d="M20 10C32 4 36 18 26 22S12 16 20 10ZM42 20C54 18 54 34 48 34S34 26 42 20ZM6 26C14 22 18 30 8 36Z" fill="#5B2E17"/>`,
 wild:()=>base(C.milk)+`<path d="M30 92C28 70 30 50 24 24M30 74C38 60 40 50 42 38M29 82C20 74 16 66 14 56" stroke="${C.green}" stroke-width="2" fill="none"/>`+daisy(24,22,.8,C.lilac)+daisy(43,36,.7,'#fff')+daisy(13,54,.65,C.pink),
 butterfly:()=>base('#FCE6EE')+`<g transform="translate(30 46)"><path d="M0 0C-8-20-26-18-20-2C-28 6-12 22 0 4C12 22 28 6 20-2C26-18 8-20 0 0Z" fill="${C.lilac}"/><path d="M0-10V12" stroke="${C.ink}" stroke-width="3" stroke-linecap="round"/></g>`,
};
let _n=0;
const bow=(x,y,s,c,l='none')=>`<g transform="translate(${x} ${y}) scale(${s})" fill="${c}" stroke="${l}" stroke-width="1.4" stroke-linejoin="round"><path d="M-2 2C-8 8-9 14-13 20L-6 18L-3 22C-2 14 0 8 1 3ZM2 2C8 8 9 14 13 20L6 18L3 22C2 14 0 8-1 3Z"/><path d="M0 0C-7-11-20-12-21-5C-22 5-10 8 0 1C10 8 22 5 21-5C20-12 7-11 0 0Z"/><circle r="3.4"/></g>`;
const spark=(x,y,r,c)=>`<path transform="translate(${x} ${y}) scale(${r})" d="M0-1Q.12-.12 .7 0Q.12 .12 0 1Q-.12 .12-.7 0Q-.12-.12 0-1Z" fill="${c}"/>`;
const aura=(a,b)=>{const id='a'+(_n++);return `<radialGradient id="${id}" cx=".5" cy=".55" r=".5"><stop offset=".1" stop-color="${b}"/><stop offset="1" stop-color="${a}"/></radialGradient><rect width="60" height="92" fill="url(#${id})"/>`};
const sheen=(a,b)=>{const id='a'+(_n++);return `<linearGradient id="${id}" x2="1" y2="1"><stop stop-color="${a}"/><stop offset=".45" stop-color="${b}"/><stop offset=".6" stop-color="#fff"/><stop offset="1" stop-color="${a}"/></linearGradient><rect width="60" height="92" fill="url(#${id})"/>`};
const tipStripes=cs=>cs.map((c,i)=>`<g transform="translate(0 ${-i*8})">${tip(c)}</g>`).join('');
Object.assign(D,{
 bow:()=>base(C.milk)+bow(30,46,1.05,'#E98BA8'), bowTip:()=>base(C.milk)+tip('#F7B9CA')+smile('#fff',3)+bow(30,40,.7,'#fff',C.gold),
 hearts:()=>base('#FCE3EA')+heart(20,28,.7,'#D9587F')+heart(42,48,.7,'#D9587F')+heart(20,70,.7,'#D9587F'),
 heartTip:()=>base(C.milk)+tip('#D9587F')+heart(30,62,.7,'#D9587F'),
 aura:()=>aura('#FBDDE6','#E9628E'), auraLilac:()=>aura('#F3EAFB','#B59AE0'), auraPeach:()=>aura('#FFEFE2','#FF9F7E'),
 glaze:()=>sheen('#F3CBD4','#FDEBEF'), glazeGold:()=>sheen('#F3CBD4','#FDEBEF')+smile(C.gold,2.6),
 sparkle:()=>base(C.milk)+spark(24,30,15,C.gold)+spark(42,56,10,C.gold)+spark(20,72,7,C.gold),
 sparkPink:()=>base('#E98BA8')+spark(34,34,14,'#fff')+spark(20,62,9,'#fff'),
 cherry:()=>base(C.milk)+`<path d="M22 58C24 44 30 36 38 30C40 42 42 50 42 62" fill="none" stroke="#5E8C57" stroke-width="2.4"/><path d="M38 30C44 22 52 24 54 30C48 34 42 34 38 30Z" fill="#79B77B"/>`+dot(21,62,8,'#C4263F')+dot(42,67,8,'#C4263F')+dot(18,59,2,'#fff')+dot(39,64,2,'#fff'),
 stripeTipA:()=>base(C.milk)+tipStripes(['#fff',C.hot,'#fff',C.hot,'#fff']),
 stripeTipB:()=>base(C.milk)+tipStripes([C.hot,'#fff',C.hot,'#fff',C.hot]),
 stripeTipC:()=>base(C.milk)+tipStripes(['#fff',C.pink,'#fff',C.pink,'#fff']),
 redFrench:()=>base(C.milk)+tip('#C4263F'),
 sun:()=>base('#FCE37C')+dot(60,46,24,'#F9B52E')+[-72,-44,-16,16,44,72].map(a=>`<rect x="-41" y="-2.6" width="12" height="5.2" rx="2.6" fill="#F2A21F" transform="translate(60 46) rotate(${a})"/>`).join(''),
 yelTip:()=>base('#E9B4AC')+tip('#FCE37C'), solidCoral:()=>base('#F28C9C'),
 pinkDots:()=>base('#fff')+many([[30,12],[16,28],[44,28],[30,40],[14,54],[46,54],[30,66],[15,80],[45,80]],(x,y)=>dot(x,y,4,'#F28C9C')),
 pinkLines:()=>base('#fff')+[8,26,44].map(x=>`<rect x="${x}" width="8" height="92" fill="#F28C9C"/>`).join(''),
});

function nail(k,outline){const id='n'+(_n++);return `<g><clipPath id="${id}"><path d="${SHAPE}"/></clipPath><g clip-path="url(#${id})">${D[k]()}<path d="M15 26C17 18 21 13 25 11C22 26 19 42 19 54C14 50 13 36 15 26Z" fill="#fff" opacity=".6"/></g><path d="${SHAPE}" fill="none" stroke="${outline||'#40222E'}" stroke-opacity="${outline?1:.22}" stroke-width="${outline?5:1.5}"/></g>`}
function nailRow(a){const s=[.72,.86,.95,.88,1.08];let x=0,o='';a.forEach((k,i)=>{o+=`<g transform="translate(${x} ${100-92*s[i]}) scale(${s[i]})">${nail(k)}</g>`;x+=60*s[i]+7});return `<svg viewBox="-2 -2 ${x-3} 104" aria-hidden="true">${o}</svg>`}

const BOW=`<svg class="bow" viewBox="-24 -14 48 38" aria-hidden="true">${bow(0,0,1,'#F9D7E1','#C08A2E')}</svg>`;
const RULE=`<svg class="rule" viewBox="0 0 240 24" aria-hidden="true"><path d="M0 12H100M140 12H240" stroke="#D9B77A" stroke-width="2"/><g fill="none" stroke="#C08A2E"><path transform="translate(120 12)" stroke-width="2" d="M0 9C-14-1-9-11-4-8C-1-7 0-4 0-4C0-4 1-7 4-8C9-11 14-1 0 9Z"/></g></svg>`;
