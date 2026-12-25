import{i as e,n as t,s as n,t as r}from"./index-JOhYhj_4.js";import{_,a,b,c,d,f,g,h,i,l,m,n as x,o,r as p,s,t as S,u,v,y}from"./Turntable-CctOhXMn.js";var C={uniforms:{tDiffuse:{value:null},h:{value:1/512}},vertexShader:`
      varying vec2 vUv;

      void main() {

        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

      }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform float h;

    varying vec2 vUv;

    void main() {

    	vec4 sum = vec4( 0.0 );

    	sum += texture2D( tDiffuse, vec2( vUv.x - 4.0 * h, vUv.y ) ) * 0.051;
    	sum += texture2D( tDiffuse, vec2( vUv.x - 3.0 * h, vUv.y ) ) * 0.0918;
    	sum += texture2D( tDiffuse, vec2( vUv.x - 2.0 * h, vUv.y ) ) * 0.12245;
    	sum += texture2D( tDiffuse, vec2( vUv.x - 1.0 * h, vUv.y ) ) * 0.1531;
    	sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y ) ) * 0.1633;
    	sum += texture2D( tDiffuse, vec2( vUv.x + 1.0 * h, vUv.y ) ) * 0.1531;
    	sum += texture2D( tDiffuse, vec2( vUv.x + 2.0 * h, vUv.y ) ) * 0.12245;
    	sum += texture2D( tDiffuse, vec2( vUv.x + 3.0 * h, vUv.y ) ) * 0.0918;
    	sum += texture2D( tDiffuse, vec2( vUv.x + 4.0 * h, vUv.y ) ) * 0.051;

    	gl_FragColor = sum;

    }
  `},w={uniforms:{tDiffuse:{value:null},v:{value:1/512}},vertexShader:`
    varying vec2 vUv;

    void main() {

      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

    }
  `,fragmentShader:`

  uniform sampler2D tDiffuse;
  uniform float v;

  varying vec2 vUv;

  void main() {

    vec4 sum = vec4( 0.0 );

    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 4.0 * v ) ) * 0.051;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 3.0 * v ) ) * 0.0918;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 2.0 * v ) ) * 0.12245;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 1.0 * v ) ) * 0.1531;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y ) ) * 0.1633;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 1.0 * v ) ) * 0.1531;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 2.0 * v ) ) * 0.12245;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 3.0 * v ) ) * 0.0918;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 4.0 * v ) ) * 0.051;

    gl_FragColor = sum;

  }
  `},T=n(e()),E=n(e(),1),D=T.forwardRef(({scale:e=10,frames:t=1/0,opacity:n=1,width:r=1,height:f=1,blur:g=1,near:i=0,far:l=10,resolution:x=512,smooth:o=!0,color:p=`#000000`,depthWrite:S=!1,renderOrder:u,...v},E)=>{let D=T.useRef(null),O=c(e=>e.scene),k=c(e=>e.gl),A=T.useRef(null);r*=Array.isArray(e)?e[0]:e||1,f*=Array.isArray(e)?e[1]:e||1;let[j,M,N,P,F,I,L]=T.useMemo(()=>{let e=new b(x,x),t=new b(x,x);t.texture.generateMipmaps=e.texture.generateMipmaps=!1;let n=new _(r,f).rotateX(Math.PI/2),a=new m(n),c=new h;c.depthTest=c.depthWrite=!1,c.onBeforeCompile=e=>{e.uniforms={...e.uniforms,ucolor:{value:new d(p)}},e.fragmentShader=e.fragmentShader.replace(`void main() {`,`uniform vec3 ucolor;
           void main() {
          `),e.fragmentShader=e.fragmentShader.replace(`vec4( vec3( 1.0 - fragCoordZ ), opacity );`,`vec4( ucolor * fragCoordZ * 2.0, ( 1.0 - fragCoordZ ) * 1.0 );`)};let g=new y(C),i=new y(w);return i.depthTest=g.depthTest=!1,[e,n,c,a,g,i,t]},[x,r,f,e,p]),R=e=>{P.visible=!0,P.material=F,F.uniforms.tDiffuse.value=j.texture,F.uniforms.h.value=e/256,k.setRenderTarget(L),k.render(P,A.current),P.material=I,I.uniforms.tDiffuse.value=L.texture,I.uniforms.v.value=e/256,k.setRenderTarget(j),k.render(P,A.current),P.visible=!1},z=0,B,V;return s(()=>{A.current&&(t===1/0||z<t)&&(z++,B=O.background,V=O.overrideMaterial,D.current.visible=!1,O.background=null,O.overrideMaterial=N,k.setRenderTarget(j),k.render(O,A.current),R(g),o&&R(g*.4),k.setRenderTarget(null),D.current.visible=!0,O.overrideMaterial=V,O.background=B)}),T.useImperativeHandle(E,()=>D.current,[]),T.createElement(`group`,a({"rotation-x":Math.PI/2},v,{ref:D}),T.createElement(`mesh`,{renderOrder:u,geometry:M,scale:[1,-1,1],rotation:[-Math.PI/2,0,0]},T.createElement(`meshBasicMaterial`,{transparent:!0,map:j.texture,opacity:n,depthWrite:S})),T.createElement(`orthographicCamera`,{ref:A,args:[-r/2,r/2,f/2,-f/2,i,l]}))}),O=1600,k=920,A={bg:`#101218`,bar:`#181b23`,side:`#14161d`,text:`#d9dbe3`,dim:`#6b7080`,key:`#9d9cff`,str:`#a9c7a4`,fn:`#e3c48d`},j=/("[^"]*")|\b(from|import|async|def|await|return)\b|(@[\w.]+|\b[A-Za-z_]+(?=\())/g;function M(){let e=document.createElement(`canvas`);e.width=O,e.height=k;let t=e.getContext(`2d`),n=new u(e);n.colorSpace=v,n.anisotropy=8;let _=r.code.length+r.terminal.reduce((e,t)=>e+(t.startsWith(`$`)?t.length:14),0),a=e=>{t.font=`500 ${e}px "JetBrains Mono", Menlo, monospace`},b=(e,n,r)=>{let _=(e,_)=>{t.fillStyle=_,t.fillText(e,n,r),n+=t.measureText(e).width},a=0;for(let t of e.matchAll(j))_(e.slice(a,t.index),A.text),_(t[0],t[1]?A.str:t[2]?A.key:A.fn),a=t.index+t[0].length;return _(e.slice(a),A.text),n};return{texture:n,draw:(e,_=!0)=>{t.fillStyle=A.bg,t.fillRect(0,0,O,k),t.fillStyle=A.bar,t.fillRect(0,0,O,58),[`#5b606e`,`#5b606e`,`#5b606e`].forEach((e,n)=>{t.fillStyle=e,t.beginPath(),t.arc(34+n*30,29,8,0,7),t.fill()}),t.fillStyle=A.bg,t.fillRect(150,10,290,48),t.textBaseline=`middle`,a(23),t.fillStyle=A.text,t.fillText(r.file,176,35),t.fillStyle=A.key,t.fillRect(150,8,290,3),a(31);let c=r.code.slice(0,e).split(`
`),d=116,f=104;r.code.split(`
`).forEach((e,n)=>{t.fillStyle=A.dim,t.textAlign=`right`,t.fillText(String(n+1),78,104+n*49)}),t.textAlign=`left`,c.forEach((e,t)=>{f=104+t*49,d=b(e,116,f)}),t.fillStyle=A.side,t.fillRect(0,604,O,316),t.fillStyle=`#262a35`,t.fillRect(0,604,O,2),a(21),t.fillStyle=A.dim,t.fillText(`Terminal`,40,636),a(28);let g=e-r.code.length,h=688;for(let e of r.terminal){if(g<=0)break;let n=e.startsWith(`$`),r=n?e.slice(0,g):e;if(!n&&g<10)break;t.fillStyle=n?A.text:A.str,t.fillText(r,40,h),d=40+t.measureText(r).width,f=h,g-=n?e.length:14,h+=54}_&&(t.fillStyle=A.key,t.fillRect(d+5,f-19,15,36)),n.needsUpdate=!0},total:_}}var N=t(),P={color:`#c9cbcf`,metalness:.92,roughness:.3},F={color:`#2a2c31`,metalness:.55,roughness:.42},I={color:`#0c0d10`,metalness:.3,roughness:.35};function L({still:e}){let t=E.useMemo(M,[]),n=c(e=>e.invalidate),r=E.useRef({n:0,wait:.9,blink:0,on:!0});return E.useEffect(()=>{let _=!0,a=()=>{_&&(t.draw(e?t.total:r.current.n),n())};return a(),document.fonts.load(`500 30px "JetBrains Mono"`).then(a,()=>{}),()=>{_=!1}},[t,e,n]),s((n,_)=>{if(e)return;let a=r.current;a.n<t.total?(a.wait-=_,a.wait<=0&&(a.n+=1,a.wait=.022+Math.random()*.05,t.draw(a.n))):(a.blink+=_,a.blink>.55&&(a.blink=0,a.on=!a.on,t.draw(a.n,a.on)))}),N.jsxs(`mesh`,{position:[0,0,.073],children:[N.jsx(`planeGeometry`,{args:[6.26,3.6]}),N.jsx(`meshBasicMaterial`,{map:t.texture,toneMapped:!1})]})}function R({still:e}){return N.jsxs(`group`,{children:[N.jsxs(`group`,{position:[0,2.95,-.55],rotation:[-.045,0,0],children:[N.jsx(i,{args:[6.44,3.78,.1],radius:.05,smoothness:5,castShadow:!0,children:N.jsx(`meshStandardMaterial`,{...P})}),N.jsx(i,{args:[6.38,3.72,.06],radius:.028,smoothness:4,position:[0,0,.04],children:N.jsx(`meshStandardMaterial`,{...I})}),N.jsx(i,{args:[4.2,2.1,.2],radius:.09,smoothness:5,position:[0,-.1,-.12],castShadow:!0,children:N.jsx(`meshStandardMaterial`,{...F})}),N.jsx(L,{still:e})]}),N.jsx(i,{args:[1.05,2.4,.12],radius:.05,smoothness:5,position:[0,1.24,-.92],rotation:[.12,0,0],castShadow:!0,receiveShadow:!0,children:N.jsx(`meshStandardMaterial`,{...P})}),N.jsx(i,{args:[2.1,.09,1.5],radius:.04,smoothness:5,position:[0,.045,-.6],castShadow:!0,receiveShadow:!0,children:N.jsx(`meshStandardMaterial`,{...P})})]})}var z=[Array(15).fill(1),[...Array(13).fill(1),2],[1.5,...Array(12).fill(1),1.5],[1.8,...Array(11).fill(1),2.2],[2.3,...Array(10).fill(1),2.7],[1.2,1.2,1.2,6.4,1,1,1,1,1]];function B(){let e=new l,t=[[-.5,0,-.5],[.5,0,-.5],[.5,0,.5],[-.5,0,.5],[-.43,1,-.43],[.43,1,-.43],[.43,1,.43],[-.43,1,.43]];return e.setAttribute(`position`,new f([[4,7,6,5],[3,2,6,7],[2,1,5,6],[1,0,4,5],[0,3,7,4]].flatMap(([e,n,r,_])=>[e,n,r,e,r,_].flatMap(e=>t[e])),3)),e.computeVertexNormals(),e}function V(){let e=E.useRef(null),t=E.useMemo(B,[]),n=E.useMemo(()=>z.flatMap((e,t)=>{let n=-7.5;return e.map(e=>{let r={x:n+e/2,w:e,r:t};return n+=e,r})}),[]);return E.useLayoutEffect(()=>{let t=new g;n.forEach((n,r)=>{t.position.set(n.x*.228,.085,(n.r-2.5)*.228),t.scale.set(n.w*.228-.03,.055,.198),t.updateMatrix(),e.current.setMatrixAt(r,t.matrix)}),e.current.instanceMatrix.needsUpdate=!0},[n]),N.jsxs(`group`,{position:[-.35,.02,1.32],rotation:[.035,0,0],children:[N.jsx(i,{args:[3.62,.1,1.56],radius:.045,smoothness:5,position:[0,.05,0],castShadow:!0,receiveShadow:!0,children:N.jsx(`meshStandardMaterial`,{...P})}),N.jsx(`instancedMesh`,{ref:e,args:[t,void 0,n.length],castShadow:!0,receiveShadow:!0,children:N.jsx(`meshStandardMaterial`,{...F,metalness:.1,roughness:.6})})]})}function H(){return N.jsxs(`group`,{position:[2.35,.02,1.4],rotation:[0,-.12,0],children:[N.jsxs(`mesh`,{scale:[.31,.2,.52],castShadow:!0,children:[N.jsx(`sphereGeometry`,{args:[1,48,24,0,Math.PI*2,0,Math.PI/2]}),N.jsx(`meshStandardMaterial`,{...F,roughness:.35})]}),N.jsxs(`mesh`,{position:[0,.165,-.27],rotation:[0,0,Math.PI/2],children:[N.jsx(`cylinderGeometry`,{args:[.055,.055,.05,24]}),N.jsx(`meshStandardMaterial`,{...P})]})]})}function U({still:e}){return N.jsxs(S,{still:e,yaw:-.42,eye:[3.9,15.2],look:1.75,aspect:1.24,float:.07,zoom:2.2,children:[N.jsx(i,{args:[7.5,.2,4.3],radius:.09,smoothness:6,position:[0,-.1,.35],castShadow:!0,receiveShadow:!0,children:N.jsx(`meshStandardMaterial`,{color:`#33363d`,metalness:.35,roughness:.5})}),N.jsx(R,{still:e}),N.jsx(V,{}),N.jsx(H,{})]})}function W({still:e,active:t,onReady:n}){return N.jsxs(o,{shadows:`percentage`,dpr:[1,1.75],camera:{fov:29,position:[0,3.9,15.2]},gl:{antialias:!0,alpha:!0,powerPreference:`high-performance`},frameloop:e?`demand`:t?`always`:`never`,onCreated:()=>requestAnimationFrame(n),"aria-hidden":`true`,children:[N.jsx(`ambientLight`,{intensity:.25}),N.jsx(`directionalLight`,{position:[5,5,-7],intensity:2.4,color:`#c9ccff`}),N.jsx(`directionalLight`,{position:[-4.5,9,6.5],intensity:1.7,castShadow:!0,"shadow-mapSize":[2048,2048],"shadow-radius":6,"shadow-bias":-4e-4,"shadow-normalBias":.02,children:N.jsx(`orthographicCamera`,{attach:`shadow-camera`,args:[-6,6,6,-6,1,24]})}),N.jsxs(p,{resolution:256,frames:1,children:[N.jsx(`color`,{attach:`background`,args:[`#8d8f94`]}),N.jsx(x,{intensity:3,position:[0,7,1],rotation:[Math.PI/2,0,0],scale:[11,7,1]}),N.jsx(x,{intensity:2.2,position:[-8,3,3],rotation:[0,Math.PI/2,0],scale:[7,4,1]}),N.jsx(x,{intensity:1,position:[8,2,4],rotation:[0,-Math.PI/2,0],scale:[5,3,1]})]}),N.jsx(U,{still:e}),N.jsx(D,{position:[0,-.75,0],scale:13,blur:2.4,opacity:.8,far:3,resolution:512,frames:e?1:1/0,color:`#000000`})]})}export{W as default};