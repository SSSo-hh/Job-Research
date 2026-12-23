// 학과 점수를 과목까지 따라가는 계산기
{
const $=i=>document.getElementById(i),E=DE,KD=['이 학과만','이 학과로 옮기고 수학 다중전공','수학과에 남고 이 학과 다중전공'],esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const host=u=>u.replace(/^https?:\/\/(www\.|m\.|mobile\.)?/,'').split('/')[0],A=u=>`<a href="${esc(u)}">${esc(host(u))}</a>`;
const ND=E.DC.map(d=>[d,E.D[d].n]).sort((a,b)=>a[1].localeCompare(b[1],'ko')),NJ=Object.entries(E.NM).sort((a,b)=>a[1].localeCompare(b[1],'ko'));
$('dsel').innerHTML=ND.map(([d,n])=>`<option value="${d}">${esc(n)}</option>`).join('');$('jsel').innerHTML=NJ.map(([k,n])=>`<option value="${k}">${esc(n)}</option>`).join('');
let D='D06',K='K000001184',t=0;
const lev=(d,m)=>c=>(E.D[d].c[c]||[0,0,''])[m];
// 한 직업 단위의 준비도. 시험이나 대학원 경로로 채우는 역량은 2점까지 인정
function ready(u,d,t){if(u.p)return{v:1,p:1,rows:[]};const a=t===2?'D00':d,b=t===1?'D00':t===2?d:null,ks=Object.keys(u.r);let best=null;
 for(const e of u.e.length?u.e:[[]])for(const g of[['',[]],...u.g]){const f=new Set([...e,...g[1]]),rows=ks.map(c=>{const m=lev(a,0)(c),s=b?lev(b,1)(c):0,x=f.has(c)?2:0;return{c,q:u.r[c],m,s,x,h:Math.min(Math.max(m,s,x),u.r[c])}}),v=ks.length?rows.reduce((z,r)=>z+r.h,0)/rows.reduce((z,r)=>z+r.q,0):1;if(!best||v>best.v+1e-9)best={v,rows,e,g,a,b}}return best}
function calc(k,d,t){const raw=E.V[k][t][E.DC.indexOf(d)];if(raw===-1)return{no:'이수 불가'};if(raw===null)return{no:'닫힘'};const op=E.OP[`${k}|${t}|${d}`],us=E.U[k].filter(u=>!op||op.includes(u.u.split('|')[1]));return us.map(u=>({...ready(u,d,t),u})).sort((a,b)=>b.v-a.v)[0]}
function draw(){const i=E.DC.indexOf(D),d=E.D[D],r=calc(K,D,t),v=E.V[K],e=t?Math.max(v[3][i],v[3][E.z]):v[3][i],w=[.5,.75,1][e],f=x=>x.toFixed(1);
 $('dsel').value=D;$('jsel').value=K;for(const b of $('ksel').children){b.setAttribute('aria-pressed',+b.dataset.t===t);b.hidden=D==='D00'&&+b.dataset.t>0}
 const ab=r.a?[E.D[r.a].n+' 주전공',r.b?E.D[r.b].n+' 다중전공':'']:[];
 $('calc').innerHTML=r.no?`<p class="big">${r.no}</p><p>${r.no==='닫힘'?'기사 응시자격이나 면허처럼 정해진 진입 요건을 이 조합으로 채울 수 없습니다. 지도에서는 평균에 0점으로 들어갑니다.':'한 과정 안에서 이 조합으로 이수할 수 없어 계산하지 않았습니다.'}</p>`:
 `<p class="big">${f(r.v*100)} × ${w} = <b>${f(r.v*100*w)}점</b></p><p>준비도 ${f(r.v*100)}에 진로 근거 "${['없음','추정','확인'][e]}"의 비율 ${w}을 곱했습니다. 비율은 AI(Claude)가 정한 값이고(D) 지도에서 바꿀 수 있습니다.</p>`+(r.p?'<p>전공과 상관없이 갈 수 있는 직업으로 보아 모든 학과의 준비도를 100으로 두었습니다.</p>':!r.rows.length?'<p>요구 수준이 2점 이상인 역량이 없어 준비도가 100입니다.</p>':
 `<div class="scroll" tabindex="0" role="region" aria-label="준비도 계산"><table class="calc"><thead><tr><th>직업이 요구하는 역량</th><th class="n">요구</th><th class="n">${esc(ab[0])}</th>${ab[1]?`<th class="n">${esc(ab[1])}</th>`:''}<th class="n">시험, 대학원으로 채움</th><th class="n">인정</th><th>근거 과목</th></tr></thead><tbody>${r.rows.map(x=>`<tr><td>${esc(E.CN[x.c])}</td><td class="n">${x.q}</td><td class="n">${x.m}</td>${r.b?`<td class="n">${x.s}</td>`:''}<td class="n">${x.x||''}</td><td class="n"><b>${x.h}</b></td><td><small>${[...new Set([r.a,r.b])].filter(Boolean).map(z=>[z,(E.D[z].c[x.c]||[])[2]]).filter(z=>z[1]).map(z=>`${r.b?esc(E.D[z[0]].n)+': ':''}${esc(z[1])}`).join('<br>')||'관련 과목 없음'}</small></td></tr>`).join('')}<tr><td><b>합계</b></td><td class="n"><b>${r.rows.reduce((z,x)=>z+x.q,0)}</b></td><td></td>${r.b?'<td></td>':''}<td></td><td class="n"><b>${r.rows.reduce((z,x)=>z+x.h,0)}</b></td><td><small>준비도 = 인정 합계 ÷ 요구 합계</small></td></tr></tbody></table></div>`+(r.g[0]?`<p class="mut">대학원에 가는 직업이라 ${esc(E.D[r.g[0]]?.n||r.g[0])} 대학원에서 채우는 역량을 2점까지 인정했습니다.</p>`:'')+(r.e.length?'<p class="mut">시험 과목으로 공부하는 역량을 2점까지 인정했습니다.</p>':'')+(E.U[K].length>1?`<p class="mut">교과나 전공별로 나뉜 직업이라 가장 높은 "${esc(r.u.n)}"의 값을 썼습니다.</p>`:''));
 const b=d.b.filter(x=>x[0]===K);$('why').innerHTML=b.length?b.map(x=>`<p><b>${esc(x[1])}</b>, 등급 ${esc(x[4])}<br>${esc(x[2])}<br><small>${esc(x[3])}</small><br><small>${esc(x[5])}. ${x[6].map(A).join(', ')}</small></p>`).join(''):`<p>이 학과를 조사할 때 고른 대표 직업 ${d.b.length}개에 이 직업이 없습니다. "갈 수 없다"는 뜻은 아닙니다.</p>`;
 $('dn1').textContent=d.n;$('dcomp').innerHTML=Object.entries(d.c).sort((a,b)=>b[1][0]-a[1][0]||b[1][1]-a[1][1]).map(([c,x])=>`<tr><td>${esc(E.CN[c])}</td><td class="n">${x[0]}</td><td class="n">${x[1]}</td><td><small>${esc(x[2])}</small></td></tr>`).join('');
 $('dsrc').innerHTML=`과목명과 학점(A): ${d.u.map(A).join(', ')}. ${esc(d.y)}. 과목을 역량에 연결한 것은 AI(Claude)의 판단입니다(D).`;
 $('djobs').innerHTML=d.b.map(x=>`<tr><td><a href="#dept-${D}-${x[0]}">${esc(x[1])}</a></td><td>${esc(x[4])}</td><td><small>${esc(x[2])}</small></td></tr>`).join('')}
const setHash=()=>history.replaceState(null,'',`#dept-${D}-${K}`);
$('dsel').onchange=e=>{D=e.target.value;if(D==='D00')t=0;setHash();draw()};$('jsel').onchange=e=>{K=e.target.value;setHash();draw()};$('ksel').onclick=e=>{const b=e.target.closest('button');if(b){t=+b.dataset.t;draw()}};
function go(first){const h=location.hash.slice(1),a=h.match(/^dept-(D\w+?)(?:-(K\d+))?$/),b=h.match(/^job-(K\d+)$/);if(a&&E.D[a[1]]){D=a[1];if(a[2]&&E.V[a[2]])K=a[2];if(D==='D00')t=0}if(b&&E.V[b[1]])K=b[1];draw();if(a||b)$('dept').scrollIntoView()}
addEventListener('hashchange',()=>go());go(1);window.__c={calc,E};
}
