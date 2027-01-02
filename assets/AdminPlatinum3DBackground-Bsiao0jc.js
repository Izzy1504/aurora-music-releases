import{r,j as i}from"./vendor-react-DIEFBmQT.js";import{C as H,A as F,u as A,b as y,F as U,P as z,R as G,g as _,c as C,V as R,h as D,i as N,j as X,k as Y,l as B,O as I,m as O,n as V,M as E}from"./vendor-three-D94j7e86.js";import{aU as W,aR as K,q as $,r as J,aT as Q}from"./index-CPpRw85v.js";import"./vendor-misc-DPfZPTM5.js";import"./vendor-capacitor-DVmJZfuF.js";import"./vendor-icons-z-0CGScF.js";import"./vendor-dexie-BQ7ImMSV.js";import"./vendor-supabase-DJIqtBtO.js";class Z extends r.Component{constructor(o){super(o),this.state={hasError:!1}}static getDerivedStateFromError(){return{hasError:!0}}render(){return this.state.hasError?this.props.fallback||null:this.props.children}}function L({isLight:e}){const{gl:o,scene:n}=A();return r.useEffect(()=>{const a=new z(o),t=new G,c=a.fromScene(t,.045);return n.environment=c.texture,"environmentIntensity"in n&&(n.environmentIntensity=e?1.05:1.35),()=>{n.environment=null,c.dispose(),t.dispose(),a.dispose()}},[o,n,e]),null}function q({isLight:e}){const{scene:o}=A();return r.useEffect(()=>{const n=e?"#e8eef6":"#050810",a=new y(n);return o.background=a,o.fog=new U(n,e?.042:.048),()=>{o.fog=null}},[o,e]),null}function ee({isLight:e,quality:o,pointerRef:n,reducedMotion:a}){const t=r.useRef({uTime:{value:0},uPointer:{value:new R(0,0)},uAmp:{value:.34}}),c=r.useMemo(()=>{const m=o==="ultra"?92:o==="balanced"?68:44,s=o==="ultra"?64:o==="balanced"?46:32;return new D(34,24,m,s)},[o]),l=r.useMemo(()=>{const m=new N({color:new y(e?"#cfd8e4":"#3d4758"),metalness:e?.78:.94,roughness:e?.24:.2,clearcoat:.85,clearcoatRoughness:.16,reflectivity:.95,envMapIntensity:e?1.15:1.55,side:X});return m.customProgramCacheKey=()=>`aurora-platinum-wave-${e?"light":"dark"}`,m.onBeforeCompile=s=>{s.uniforms.uTime=t.current.uTime,s.uniforms.uPointer=t.current.uPointer,s.uniforms.uAmp=t.current.uAmp,s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
          uniform float uTime;
          uniform vec2 uPointer;
          uniform float uAmp;

          float auroraWaveHeight(vec2 p, float t, vec2 ptr) {
            float w1 = sin(p.x * 0.38 + t * 0.58 + ptr.x * 0.45) * cos(p.y * 0.32 - t * 0.42);
            float w2 = sin(p.x * 0.72 - p.y * 0.48 + t * 0.82) * 0.42;
            float w3 = cos(length(p * 0.32 - ptr * 1.4) - t * 0.75) * 0.28;
            return (w1 + w2 + w3) * uAmp;
          }`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
          float auroraEps = 0.08;
          float auroraHC = auroraWaveHeight(position.xy, uTime, uPointer);
          float auroraHX = auroraWaveHeight(position.xy + vec2(auroraEps, 0.0), uTime, uPointer);
          float auroraHY = auroraWaveHeight(position.xy + vec2(0.0, auroraEps), uTime, uPointer);
          float auroraDX = (auroraHX - auroraHC) / auroraEps;
          float auroraDY = (auroraHY - auroraHC) / auroraEps;
          objectNormal = normalize(vec3(-auroraDX, -auroraDY, 1.0));`).replace("#include <begin_vertex>",`#include <begin_vertex>
          transformed.z += auroraWaveHeight(position.xy, uTime, uPointer);`)},m},[e]);return r.useEffect(()=>()=>{c.dispose(),l.dispose()},[c,l]),C((m,s)=>{const u=Math.min(s,.05);a||(t.current.uTime.value+=u*.55),t.current.uPointer.value.x=E.damp(t.current.uPointer.value.x,n.current.x,2.6,u),t.current.uPointer.value.y=E.damp(t.current.uPointer.value.y,n.current.y,2.6,u)}),i.jsx("mesh",{geometry:c,material:l,position:[0,-1.65,-4.4],rotation:[-Math.PI/2.24,0,0]})}function te({isLight:e,pointerRef:o,reducedMotion:n}){const a=r.useRef(null),t=r.useMemo(()=>new D(42,32,1,1),[]),c=r.useMemo(()=>new Y({transparent:!0,depthWrite:!1,blending:B,uniforms:{uTime:{value:0},uPointer:{value:new R(0,0)},uMajorColor:{value:new y(e?"#475569":"#e2e8f0")},uMinorColor:{value:new y(e?"#94a3b8":"#64748b")},uPulseColor:{value:new y(e?"#0f172a":"#f8fafc")},uMajorAlpha:{value:e?.24:.28},uMinorAlpha:{value:e?.1:.11}},vertexShader:`
        varying vec2 vWorldPos;
        varying vec2 vUv;
        void main() {
          vUv = uv;
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,fragmentShader:`
        uniform float uTime;
        uniform vec2 uPointer;
        uniform vec3 uMajorColor;
        uniform vec3 uMinorColor;
        uniform vec3 uPulseColor;
        uniform float uMajorAlpha;
        uniform float uMinorAlpha;
        varying vec2 vWorldPos;
        varying vec2 vUv;

        float gridLine(vec2 coord, float thickness) {
          vec2 grid = abs(fract(coord - 0.5) - 0.5) / max(fwidth(coord), vec2(0.0005));
          float line = min(grid.x, grid.y);
          return 1.0 - smoothstep(0.0, thickness, line);
        }

        void main() {
          vec2 pos = vWorldPos + vec2(0.0, -uTime * 0.24);
          float major = gridLine(pos * 0.42, 1.35);
          float minor = gridLine(pos * 1.68, 1.05);

          // Slow architectural scan band gliding into the horizon
          float scanWave = smoothstep(0.92, 1.0, sin(vWorldPos.y * 0.24 - uTime * 0.55) * 0.5 + 0.5);

          // Soft pointer focus halo
          float ptrDist = length((vWorldPos * 0.085) - vec2(uPointer.x * 0.7, -0.35 + uPointer.y * 0.4));
          float ptrGlow = exp(-ptrDist * ptrDist * 2.2) * 0.45;

          // Distance horizon & edge fade so grid dissolves cleanly into fog
          float distFade = exp(-dot(vWorldPos * 0.068, vWorldPos * 0.068));
          float edgeFade = smoothstep(0.0, 0.14, vUv.x) * smoothstep(1.0, 0.86, vUv.x)
                         * smoothstep(0.0, 0.16, vUv.y) * smoothstep(1.0, 0.82, vUv.y);

          float alpha = (major * uMajorAlpha + minor * uMinorAlpha * (1.0 - major));
          alpha += major * (scanWave * 0.22 + ptrGlow * 0.26);
          alpha *= distFade * edgeFade;

          if (alpha < 0.004) discard;

          vec3 col = mix(uMinorColor, uMajorColor, clamp(major + 0.15, 0.0, 1.0));
          col = mix(col, uPulseColor, clamp(scanWave * 0.55 + ptrGlow * 0.5, 0.0, 1.0));

          gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.72));
        }
      `}),[e]);return r.useEffect(()=>(a.current=c,()=>{t.dispose(),c.dispose()}),[t,c]),C((l,m)=>{const s=a.current;if(!s)return;const u=Math.min(m,.05);n||(s.uniforms.uTime.value+=u),s.uniforms.uPointer.value.x=E.damp(s.uniforms.uPointer.value.x,o.current.x,2.4,u),s.uniforms.uPointer.value.y=E.damp(s.uniforms.uPointer.value.y,o.current.y,2.4,u)}),i.jsx("mesh",{geometry:t,material:c,position:[0,-.82,-5.2],rotation:[-Math.PI/2.24,0,0]})}function oe({isLight:e,quality:o,reducedMotion:n}){const a=r.useRef(null),t=r.useMemo(()=>new I,[]),c=r.useRef(0),l=r.useMemo(()=>{const u=o==="lite"?6:8,x=o==="lite"?4:6,f=[];for(let w=0;w<x;w++)for(let d=0;d<u;d++){const M=(d-(u-1)/2)*2.38,g=-1.6-w*2.38,h=d*.73+w*1.15,p=.042+(d+w)%3*.012;f.push({x:M,z:g,phase:h,scale:p})}return f},[o]),m=r.useMemo(()=>new O(1,0),[]),s=r.useMemo(()=>new V({color:new y(e?"#64748b":"#e2e8f0"),metalness:.92,roughness:.16,emissive:new y(e?"#94a3b8":"#cbd5e1"),emissiveIntensity:e?.14:.32}),[e]);return r.useEffect(()=>{const u=a.current;return u&&(l.forEach((x,f)=>{t.position.set(x.x,-.58,x.z),t.scale.setScalar(x.scale),t.rotation.set(.4,x.phase,0),t.updateMatrix(),u.setMatrixAt(f,t.matrix)}),u.instanceMatrix.needsUpdate=!0),()=>{m.dispose(),s.dispose()}},[l,t,m,s]),C((u,x)=>{const f=a.current;if(!f||n)return;const w=Math.min(x,.05);c.current+=w;const d=c.current;for(let M=0;M<l.length;M++){const g=l[M],h=-.58+Math.sin(d*.72+g.phase)*.14;t.position.set(g.x,h,g.z),t.rotation.set(.35+d*.18,g.phase+d*.25,0),t.scale.setScalar(g.scale),t.updateMatrix(),f.setMatrixAt(M,t.matrix)}f.instanceMatrix.needsUpdate=!0}),i.jsx("instancedMesh",{ref:a,args:[m,s,l.length]})}function ne({pointerRef:e,reducedMotion:o}){const{camera:n}=A(),a=r.useMemo(()=>new _(0,-.5,-4.6),[]);return C((t,c)=>{const l=Math.min(c,.05),m=o?0:e.current.x*.42,s=3.25+(o?0:e.current.y*.22);n.position.x=E.damp(n.position.x,m,2.2,l),n.position.y=E.damp(n.position.y,s,2.2,l),n.position.z=8.4,n.lookAt(a)}),null}function re({isLight:e,quality:o,pointerRef:n,reducedMotion:a}){return i.jsxs(i.Fragment,{children:[i.jsx(q,{isLight:e}),i.jsx(L,{isLight:e}),i.jsx(ne,{pointerRef:n,reducedMotion:a}),i.jsx("hemisphereLight",{args:[e?"#ffffff":"#d8e3f2",e?"#cbd5e1":"#090d16",e?1.15:.72]}),i.jsx("directionalLight",{position:[7,10,6],intensity:e?1.75:2.15,color:e?"#f8fafc":"#f1f5f9"}),i.jsx("directionalLight",{position:[-8,5,-5],intensity:e?.9:1.15,color:e?"#e2e8f0":"#bae6fd"}),i.jsx("pointLight",{position:[0,3.2,-3.5],intensity:e?1.4:2.6,distance:22,decay:2,color:"#e2e8f0"}),i.jsx(ee,{isLight:e,quality:o,pointerRef:n,reducedMotion:a}),i.jsx(te,{isLight:e,pointerRef:n,reducedMotion:a}),i.jsx(oe,{isLight:e,quality:o,reducedMotion:a})]})}function k({isLight:e}){return i.jsx("div",{"aria-hidden":"true",className:"admin-platinum-fallback-grid absolute inset-0 pointer-events-none","data-theme":e?"light":"dark"})}function fe({enabled:e=!0,adminTheme:o="dark",perfTier:n="balanced"}){const a=o==="light",t=r.useRef({x:0,y:0}),[c,l]=r.useState(!1),[m,s]=r.useState(()=>W()),[u,x]=r.useState(()=>K()),f=r.useMemo(()=>$(),[]),w=r.useMemo(()=>J(),[]),d=w?"lite":n==="ultra"?"ultra":n==="lite"?"lite":"balanced",M=r.useMemo(()=>Q(d),[d]);r.useEffect(()=>{var T;const h=()=>{s(W())},p=()=>h(),P=()=>s(!0),b=()=>h();document.addEventListener("visibilitychange",p),window.addEventListener("blur",P),window.addEventListener("focus",b);const v=typeof window<"u"&&typeof window.matchMedia=="function"?window.matchMedia("(prefers-reduced-motion: reduce)"):null,S=j=>x(!!j.matches);return(T=v==null?void 0:v.addEventListener)==null||T.call(v,"change",S),()=>{var j;document.removeEventListener("visibilitychange",p),window.removeEventListener("blur",P),window.removeEventListener("focus",b),(j=v==null?void 0:v.removeEventListener)==null||j.call(v,"change",S)}},[]),r.useEffect(()=>{if(!e||!f||u)return;const h=p=>{if(p.pointerType&&p.pointerType!=="mouse")return;const P=window.innerWidth||1,b=window.innerHeight||1;t.current.x=(p.clientX/P-.5)*2,t.current.y=-(p.clientY/b-.5)*2};return window.addEventListener("pointermove",h,{passive:!0}),()=>window.removeEventListener("pointermove",h)},[e,f,u]);const g=e&&f&&!c;return i.jsxs("div",{"aria-hidden":"true",className:"pointer-events-none absolute inset-0 z-0 overflow-hidden select-none",children:[g?i.jsx(Z,{fallback:i.jsx(k,{isLight:a}),children:i.jsx(H,{dpr:M,frameloop:m||u?"demand":"always",camera:{position:[0,3.25,8.4],fov:42,near:.1,far:70},gl:{antialias:!w,alpha:!1,powerPreference:"high-performance",toneMapping:F,toneMappingExposure:a?1.06:1.12},onCreated:({gl:h})=>{const p=h.domElement,P=v=>{v.preventDefault(),l(!0)},b=()=>{l(!1)};p.addEventListener("webglcontextlost",P,!1),p.addEventListener("webglcontextrestored",b,!1)},style:{width:"100%",height:"100%",display:"block"},children:i.jsx(re,{isLight:a,quality:d,pointerRef:t,reducedMotion:u})})}):i.jsx(k,{isLight:a}),i.jsx("div",{className:"admin-platinum-legibility-scrim absolute inset-0","data-theme":a?"light":"dark","data-3d":g?"on":"off"})]})}export{fe as default};
