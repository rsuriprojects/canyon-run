// The jet: a single-engine stealth fighter with two leaning tails. Smooth skin, painted panels, wear and burnt metal. No real markings.
'use strict';
const PAINTS=[{name:'Storm',a:'#8b939a',b:'#a5adb3',c:'#e9ecee',n:'07'},{name:'Rescue',a:'#d9d5ca',b:'#efece3',c:'#e8662a',n:'21'},{name:'Midnight',a:'#262d38',b:'#343d4b',c:'#3fd0c9',n:'88'},{name:'Dune',a:'#a98f68',b:'#c2ab84',c:'#5d3a22',n:'34'}];
function jetSkin(P){return tex(1024,1024,(c)=>{const U=(x,z)=>[(x/12+.5)*1024,(1-(z/17+.5))*1024],poly=(L,f)=>{c.fillStyle=f;c.beginPath();L.forEach(p=>c.lineTo(...U(...p)));c.closePath();c.fill()},line=(L,w=2,col='rgba(12,16,20,.55)')=>{c.strokeStyle=col;c.lineWidth=w;c.beginPath();L.forEach(p=>c.lineTo(...U(...p)));c.stroke()},two=f=>{f(1);f(-1)};
 c.fillStyle=P.a;c.fillRect(0,0,1024,1024);for(let i=0;i<150;i++){const x=(hash(i,1)-.5)*11,z=(hash(i,2)-.5)*16;c.fillStyle=`rgba(${i%2?'255,255,255':'0,0,0'},${.03+hash(i,3)*.05})`;const[X,Y]=U(x,z);c.fillRect(X,Y,20+hash(i,4)*70,20+hash(i,5)*70)}
 two(s=>{poly([[s*1.55,2.9],[s*5.35,-1.0],[s*5.35,-1.5],[s*1.55,2.2]],P.b);poly([[s*5.35,-1.2],[s*4.7,-.55],[s*4.7,-2.9],[s*5.35,-2.9]],P.c);poly([[s*3.75,.45],[s*3.45,.75],[s*3.45,-3],[s*3.75,-3]],P.c);
  line([[s*1.6,-1.9],[s*3.4,-2.05],[s*3.4,-3]]);line([[s*3.8,-3],[s*3.8,-2.0],[s*5.1,-1.95]]);line([[s*1.6,1.6],[s*4.9,-.9]]);line([[s*1.6,.2],[s*4.4,-1.3]]);line([[s*2.4,2],[s*2.4,-2]]);line([[s*3.1,1.3],[s*3.1,-2]]);line([[s*.55,6],[s*.62,2.5],[s*1.25,1],[s*1.25,-5]]);line([[s*.7,.8],[s*.7,-5]],1.6);
  for(const z of[3.6,2.2,.7,-.8,-2.2,-3.6])line([[s*.2,z],[s*1.3,z-.22],[s*1.5,z]],1.7);poly([[s*.45,-.4],[s*.98,-.4],[s*.98,-1.1],[s*.45,-1.1]],'#14181c');for(let i=0;i<5;i++)line([[s*.47,-.5-i*.13],[s*.96,-.5-i*.13]],2,'rgba(150,158,165,.6)')});
 poly([[-.28,1.2],[.28,1.2],[.28,.2],[-.28,.2]],P.b);line([[-.28,1.2],[.28,1.2],[.28,.2],[-.28,.2],[-.28,1.2]]);poly([[-.62,8.7],[.62,8.7],[.5,7.2],[-.5,7.2]],'#3c4248');
 // burnt metal round the engine
 {const a=U(0,-4.6)[1],b=U(0,-7.4)[1],g=c.createLinearGradient(0,a,0,b);g.addColorStop(0,'rgba(60,54,52,0)');g.addColorStop(.35,'rgba(112,84,66,.75)');g.addColorStop(.62,'rgba(70,72,112,.85)');g.addColorStop(1,'rgba(38,34,34,.95)');c.fillStyle=g;const[x0]=U(-1.15,0),[x1]=U(1.15,0);c.fillRect(x0,a,x1-x0,b-a)}
 // the tail fins use the empty corner beside the nose
 {const[x,y]=U(3.0,8.2);c.fillStyle=P.a;c.fillRect(x,y,240,240);c.fillStyle=P.c;c.fillRect(x,y,240,46);c.strokeStyle='rgba(12,16,20,.5)';c.lineWidth=2;c.beginPath();c.moveTo(x+150,y+20);c.lineTo(x+150,y+240);c.moveTo(x,y+130);c.lineTo(x+240,y+130);c.stroke();c.fillStyle='rgba(16,20,24,.85)';c.font='700 92px "Chakra Petch","Arial Narrow",sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(P.n,x+84,y+100)}
 c.fillStyle='rgba(16,20,24,.7)';c.font='700 78px "Chakra Petch","Arial Narrow",sans-serif';c.textAlign='center';c.textBaseline='middle';{for(const X of[-2.75,2.75]){const[x,y]=U(X,-.55);c.save();c.translate(x,y);c.scale(-1,1);c.fillText(P.n,0,0);c.restore()}}
 for(let i=0;i<260;i++){const[x,y]=U((hash(i,6)-.5)*10.4,(hash(i,7)-.5)*15);c.strokeStyle=i%2?'rgba(255,255,255,.16)':'rgba(0,0,0,.20)';c.lineWidth=1+hash(i,8);c.beginPath();c.moveTo(x,y);c.lineTo(x+(hash(i,9)-.5)*8,y+10+hash(i,10)*44);c.stroke()}})}
function jetGeo(){const p=[],u=[],ix=[],add=(x,y,z,a,b)=>{p.push(x,y,z);u.push(a===undefined?x/12+.5:a,b===undefined?z/17+.5:b);return p.length/3-1};
 // body: from nose to engine
 const w=curve([[-6.4,.98],[-4.5,1.25],[-2,1.62],[1,1.66],[2.8,1.45],[4.2,.92],[6,.62],[7.6,.32],[8.6,.03]]),t=curve([[-6.4,.62],[-4,.86],[-1,1.06],[1.6,1.12],[3.2,1.0],[5,.74],[6.6,.42],[8,.12],[8.6,0]]),b=curve([[-6.4,-.58],[-3,-.82],[1,-.86],[3,-.8],[5,-.52],[7,-.32],[8.6,-.06]]),k=curve([[-6.4,.02],[-2,.10],[2,.12],[5,.04],[8.6,-.03]]);
 const n=34,H=[[0,-1],[.42,-.99],[.72,-.88],[.9,-.5],[1,0],[.86,.30],[.62,.62],[.40,.86],[.2,.97],[0,1]],full=[...H,...H.slice(1,-1).reverse().map(q=>[-q[0],q[1]])],m=full.length;
 for(let i=0;i<=n;i++){const z=lerp(-6.4,8.6,i/n);for(const[X,Y]of full)add(X*w(z),Y>=0?lerp(k(z),t(z),Y):lerp(k(z),b(z),-Y),z)}
 for(let i=0;i<n;i++)for(let j=0;j<m;j++){const a=i*m+j,c=i*m+(j+1)%m;ix.push(a,a+m,c,c,a+m,c+m)}
 // wings and tails: thin, rounded in front
 const fin=(f,nu,uv)=>{for(const s of[-1,1])for(const e of[-1,1]){const st=p.length/3,nv=8;for(let i=0;i<=nu;i++)for(let j=0;j<=nv;j++){const v=j/nv,th=Math.sin(Math.PI*Math.sqrt(v))*.5,[x,y,z,nx,ny,h]=f(i/nu,v);const q=uv?uv(i/nu,v,s*e):[];add(s*(x+nx*th*h*e),y+ny*th*h*e,z,q[0],q[1])}for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){const a=st+i*(nv+1)+j,b=a+nv+1;(s*e>0)?ix.push(a,b,a+1,a+1,b,b+1):ix.push(a,a+1,b,b,a+1,b+1)}}};
 fin((q,v)=>[lerp(1.3,5.35,q),.10+q*.02,lerp(lerp(2.95,-1.05,q),lerp(-3.0,-2.55,q),v),0,1,lerp(.34,.07,q)],8);
 fin((q,v)=>[lerp(1.05,3.35,q),.0,lerp(lerp(-4.0,-6.0,q),lerp(-7.0,-7.3,q),v),0,1,lerp(.16,.05,q)],4);
 const cu=3/12+.5,cv=8.2/17+.5;fin((q,v)=>[lerp(1.18,2.32,q),lerp(.55,2.75,q),lerp(lerp(-2.9,-4.9,q),lerp(-6.0,-6.5,q),v),.89,-.46,lerp(.2,.06,q)],5,(q,v,f)=>[cu+(f>0?v:1-v)*.21,cv-(1-q)*.21]);
 // intakes
 for(const s of[-1,1]){const a=p.length/3,q=[[1.0,-.62,3.5],[1.75,-.30,3.1],[1.72,.42,3.3],[1.02,.60,3.9],[1.0,-.70,.4],[1.66,-.35,.4],[1.64,.44,.4],[1.0,.7,.4]];for(const v of q)add(s*v[0],v[1],v[2]);for(let j=0;j<4;j++){const b=a+j,c=a+(j+1)%4;s>0?ix.push(b,c,b+4,c,c+4,b+4):ix.push(b,b+4,c,c,b+4,c+4)}}
 const g=new THREE.BufferGeometry;g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(u,2));g.setIndex(ix);g.computeVertexNormals();return g}
const JU={lit:{value:1}};
function makeJet(paint,ghost){const g=new THREE.Group,mat=(o={},def='')=>new THREE.ShaderMaterial({uniforms:{...AU,...JU,t:{value:null},col:{value:new V3(1,1,1)},sp:{value:.35},...o},vertexShader:'varying vec3 n,w;varying vec2 q;void main(){q=uv;n=mat3(modelMatrix)*normal;vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}',fragmentShader:def+AIR+`uniform sampler2D t;uniform vec3 col;uniform float lit,sp;varying vec3 n,w;varying vec2 q;void main(){vec3 N=normalize(n),v=normalize(w-cameraPosition);if(dot(N,v)>0.)N=-N;
 #ifdef GHOST
 float r=pow(1.-abs(dot(N,v)),1.4);gl_FragColor=vec4(vec3(.45,.95,1.),.16+r*.55);
 #else
 vec3 a=col;
 #ifdef MAP
 a=texture2D(t,q).rgb;a*=a;
 #endif
 float d=max(dot(N,sunD),0.)*lit;vec3 h=normalize(sunD-v);float s=pow(max(dot(N,h),0.),46.)*lit;vec3 c=a*(vec3(2.7,1.95,1.25)*d+mix(vec3(.16,.17,.16),vec3(.46,.58,.76),N.y*.5+.5));float f=pow(1.-abs(dot(N,v)),4.);c+=skyCol(reflect(v,N))*(.04+f*.42)*(sp+.35)+vec3(2.4,1.7,1.)*s*sp;gl_FragColor=vec4(finish(c),1.);
 #endif
 }`,side:THREE.DoubleSide,transparent:!!ghost,depthWrite:!ghost});
 const sk=mat({},ghost?'#define GHOST\n':'#define MAP\n');if(!ghost)sk.uniforms.t.value=jetSkin(PAINTS[paint]);const body=new THREE.Mesh(jetGeo(),sk);g.add(body);const D=c=>ghost?sk:mat({col:{value:new V3(...c)},sp:{value:c[3]||.4}});
 const can=new THREE.Mesh(new THREE.SphereGeometry(1,22,14),D([.05,.035,.012,2.2]));can.scale.set(.47,.50,1.65);can.position.set(0,.80,4.35);g.add(can);
 const L=(q,c)=>{const m=new THREE.Mesh(new THREE.LatheGeometry(q.map(a=>new THREE.Vector2(a[0],a[1])),30).rotateX(-Math.PI/2),c);g.add(m);return m};L([[.98,6.2],[.94,6.6],[.80,7.15],[.72,7.3],[.68,7.1],[.74,6.6]],D([.09,.075,.07,.9]));L([[0,6.5],[.72,6.62]],D([.02,.015,.012]));
 let flame=null;if(!ghost){const fm=new THREE.ShaderMaterial({uniforms:{p:{value:1},T:{value:0}},vertexShader:'varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform float p,T;varying vec2 q;void main(){float y=q.y,d=.72+.28*sin(y*30.-T*50.)*(1.-y);vec3 c=mix(vec3(1.,.93,.8),mix(vec3(1.,.50,.14),vec3(.42,.40,1.),y*.6),smoothstep(0.,.55,y));gl_FragColor=vec4(c*d*(1.-y)*p,1.);}',transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide});flame=new THREE.Group;for(const[r,l]of[[.66,1],[.40,.72]]){const e=new THREE.CylinderGeometry(.06,r,5,18,6,true);e.rotateX(-Math.PI/2);e.translate(0,0,-2.5);const m=new THREE.Mesh(e,fm);m.scale.z=l;flame.add(m)}
  const gm=new THREE.SpriteMaterial({map:tex(64,64,(c)=>{const r=c.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'rgba(255,190,110,1)');r.addColorStop(.3,'rgba(255,120,40,.45)');r.addColorStop(1,'rgba(255,90,20,0)');c.fillStyle=r;c.fillRect(0,0,64,64)}),blending:THREE.AdditiveBlending,depthWrite:false,transparent:true});const gs=new THREE.Sprite(gm);gs.scale.set(4.4,4.4,1);gs.position.z=-.5;flame.add(gs);flame.position.z=-7.0;flame.userData={fm,gs};g.add(flame)}
 return{g,flame,body,paint}}
