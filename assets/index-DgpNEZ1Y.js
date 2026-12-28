import{i as e,n as t,r as n,t as r}from"./react-bgLjmvt9.js";import{n as i,r as a,t as o}from"./turndown-mxWBANwY.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var s=e(),c=n(),l=t(),u=[`http`,`https`,`mailto`],d=new Set(`a.blockquote.br.code.del.em.h1.h2.h3.h4.h5.h6.hr.img.input.li.ol.p.pre.s.strong.table.tbody.td.th.thead.tr.ul`.split(`.`)),f=new a({bulletListMarker:`-`,codeBlockStyle:`fenced`,emDelimiter:`_`,headingStyle:`atx`,strongDelimiter:`**`});f.use(i),f.addRule(`listItemSingleSpace`,{filter:`li`,replacement:(e,t,n)=>{let r=t.parentNode?.nodeName===`OL`?`${String(Array.prototype.indexOf.call(t.parentNode.children,t)+1)}. `:`${n.bulletListMarker??`-`} `;return r+e.trim().replace(/\n/gm,`
`+` `.repeat(r.length))+(t.nextSibling?`
`:``)}}),f.addRule(`dropUnsupportedTagsKeepContent`,{filter:e=>{if(e.nodeType!==Node.ELEMENT_NODE)return!1;let t=e.nodeName.toLowerCase();return!d.has(t)},replacement:e=>e});function p(e){return new DOMParser().parseFromString(e,`text/html`).body.innerHTML}var m=new Set(u);async function h(e){try{return await navigator.clipboard.writeText(e),!0}catch{return!1}}var g=r(),_=`Copy`;function v(e){let t=l.c(27),{markdown:n,mobilePane:r,onTogglePane:i}=e,[a,o]=s.useState(_),[c,u]=s.useState(!1),d=s.useRef(null),f,p,m;t[0]===Symbol.for(`react.memo_cache_sentinel`)?(f=()=>()=>{d.current&&clearTimeout(d.current)},p=[],t[0]=f,t[1]=p):(f=t[0],p=t[1]),s.useEffect(f,p),t[2]===n?m=t[3]:(m=async function(){n.length&&await h(n)&&(d.current&&clearTimeout(d.current),o(`Copied`),u(!0),d.current=setTimeout(()=>{o(_),u(!1)},1500))},t[2]=n,t[3]=m);let v=m,y=r===`html`?`Markdown`:`HTML`,b,x;t[4]===Symbol.for(`react.memo_cache_sentinel`)?(b=g.jsx(`h1`,{className:`text-xl font-bold text-gray-900 sm:text-2xl dark:text-white`,children:`HTML to Markdown`}),t[4]=b):b=t[4],t[5]===Symbol.for(`react.memo_cache_sentinel`)?(x=g.jsx(`a`,{"aria-label":`GitHub repository`,className:`hidden h-9 w-9 items-center justify-center rounded border border-slate-300 bg-white text-slate-700 transition hover:bg-slate-100 md:flex dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700`,href:`https://github.com/remarkablemark/html-to-markdown`,rel:`noopener noreferrer`,target:`_blank`,title:`View on GitHub`,children:g.jsx(`svg`,{"aria-hidden":`true`,className:`h-5 w-5`,fill:`currentColor`,viewBox:`0 0 24 24`,children:g.jsx(`path`,{d:`M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z`})})}),t[5]=x):x=t[5];let S=`Switch to ${y}`,C=`Switch to ${y}`,w,T;t[6]===Symbol.for(`react.memo_cache_sentinel`)?(w=g.jsx(`svg`,{"aria-hidden":`true`,className:`h-5 w-5`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,viewBox:`0 0 24 24`,children:g.jsx(`path`,{d:`M8 7h12m0 0-4-4m4 4-4 4m0 6H4m0 0 4 4m-4-4 4-4`})}),t[6]=w):w=t[6],t[7]!==i||t[8]!==S||t[9]!==C?(T=g.jsx(`button`,{"aria-label":S,className:`cursor-pointer rounded border border-slate-300 bg-white p-2 text-slate-700 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-50 md:hidden dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700`,onClick:i,title:C,type:`button`,children:w}),t[7]=i,t[8]=S,t[9]=C,t[10]=T):T=t[10];let E=`h-9 cursor-pointer rounded border border-slate-300 p-2 text-white transition active:scale-95 disabled:cursor-not-allowed disabled:opacity-50 md:px-4 md:text-sm md:font-medium dark:border-slate-600 ${c?`scale-95 bg-green-500 text-white hover:bg-green-500 dark:bg-green-600 dark:text-white dark:hover:bg-green-600`:`bg-blue-500 hover:bg-blue-600`}`,D=!n.length,O,k,A,j,M;return t[11]===v?O=t[12]:(O=()=>{v()},t[11]=v,t[12]=O),t[13]===c?k=t[14]:(k=g.jsx(`svg`,{"aria-hidden":`true`,className:`h-5 w-5 md:hidden`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,viewBox:`0 0 24 24`,children:c?g.jsx(g.Fragment,{children:g.jsx(`path`,{d:`M20 6 9 17l-5-5`})}):g.jsxs(g.Fragment,{children:[g.jsx(`rect`,{height:`13`,rx:`2`,ry:`2`,width:`13`,x:`9`,y:`9`}),g.jsx(`path`,{d:`M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1`})]})}),t[13]=c,t[14]=k),t[15]===a?A=t[16]:(A=g.jsx(`span`,{className:`hidden md:inline`,children:a}),t[15]=a,t[16]=A),t[17]!==a||t[18]!==E||t[19]!==D||t[20]!==O||t[21]!==k||t[22]!==A?(j=g.jsxs(`button`,{"aria-label":a,className:E,disabled:D,onClick:O,title:`Copy Markdown`,type:`button`,children:[k,A]}),t[17]=a,t[18]=E,t[19]=D,t[20]=O,t[21]=k,t[22]=A,t[23]=j):j=t[23],t[24]!==j||t[25]!==T?(M=g.jsxs(`header`,{className:`sticky top-0 z-10 flex h-16 items-center justify-between gap-3 border-b border-slate-300 bg-gray-50 px-4 py-2 dark:border-slate-700 dark:bg-gray-800`,children:[b,g.jsxs(`div`,{className:`flex items-center gap-2`,children:[x,T,j]})]}),t[24]=j,t[25]=T,t[26]=M):M=t[26],M}function y(e){let t=l.c(14),{headerLabel:n,id:r,name:i,onChange:a,className:o,readOnly:s,value:c}=e,u=s!==void 0&&s,d=`min-h-0 flex-col md:flex ${o}`,f;t[0]===n?f=t[1]:(f=g.jsx(`span`,{className:`block border-b border-slate-300 bg-slate-100 px-4 py-2 text-sm font-semibold dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100`,children:n}),t[0]=n,t[1]=f);let p=`min-h-0 w-full flex-1 resize-none border-0 bg-white p-3 font-mono text-sm leading-7 text-slate-900 outline-none dark:bg-slate-900 dark:text-slate-100 ${n===`Markdown`?`dark:md:bg-slate-800`:``}`,m,h;return t[2]!==r||t[3]!==i||t[4]!==a||t[5]!==u||t[6]!==p||t[7]!==c?(m=g.jsx(`textarea`,{className:p,id:r,name:i,onChange:a,readOnly:u,value:c}),t[2]=r,t[3]=i,t[4]=a,t[5]=u,t[6]=p,t[7]=c,t[8]=m):m=t[8],t[9]!==r||t[10]!==d||t[11]!==f||t[12]!==m?(h=g.jsxs(`label`,{className:d,htmlFor:r,children:[f,m]}),t[9]=r,t[10]=d,t[11]=f,t[12]=m,t[13]=h):h=t[13],h}function b(e){let t=function(e){let t=e.trim();if(!t.length)return``;try{let e=p(t);return f.turndown(e).replace(/\n{3,}/gu,`

`).trim()}catch{return``}}(function(e){let t=new DOMParser().parseFromString(e,`text/html`).querySelector(`script, style`)!==null,{removedUnsafeAttrs:n,sanitizedHtml:r}=function(e){let t=new DOMParser().parseFromString(e,`text/html`),n=!1;return t.querySelectorAll(`[href], [src], [onabort], [onerror], [onload], [onclick]`).forEach(e=>{Array.from(e.attributes).forEach(t=>{let r=t.name.toLowerCase();(r.startsWith(`on`)||(r===`href`||r===`src`)&&function(e){let t=e.trim(),n=/^([a-zA-Z][a-zA-Z\d+.-]*):/u.exec(t);if(!n)return!0;let r=n[1].toLowerCase();return!m.has(r)}(t.value))&&(e.removeAttribute(t.name),n=!0)})}),{sanitizedHtml:t.body.innerHTML,removedScriptStyle:!1,removedUnsafeAttrs:n}}(o.sanitize(e,{FORBID_TAGS:[`script`,`style`]}));return{sanitizedHtml:r,removedScriptStyle:t,removedUnsafeAttrs:n}}(e).sanitizedHtml);return{markdown:t,isEmpty:!t.length}}var x={rawHtml:`<h1>Heading</h1>
<p>
  This includes <strong>bold</strong>, <em>italic</em>, and <code>inline code</code>.
</p>
<ul>
  <li>Unordered item one</li>
  <li>Unordered item two</li>
</ul>
<ol>
  <li>Ordered item one</li>
  <li>Ordered item two</li>
</ol>
<p>
  Visit <a href="https://example.com">Example</a> for more details.
</p>
<p>
  <img
    src="https://picsum.photos/100"
    alt="Sample image"
  />
</p>
<blockquote>
  <p>Blockquote</p>
</blockquote>
<pre><code class="language-javascript">const greeting = "Hello";
console.log(greeting);
</code></pre>
<table>
  <thead>
    <tr>
      <th>Feature</th>
      <th>Status</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Sanitization</td>
      <td>Required</td>
    </tr>
    <tr>
      <td>Determinism</td>
      <td>Required</td>
    </tr>
  </tbody>
</table>
<hr />
<ul>
  <li><input type="checkbox" checked /> Completed checklist item</li>
  <li><input type="checkbox" /> Pending checklist item</li>
</ul>
`,origin:`sample`,updatedAtMs:Date.now()};function S(){let[e,t]=s.useState(x),[n,r]=s.useState(()=>b(x.rawHtml)),[i,a]=s.useState(`html`),o=s.useRef(null);return o.current??=function(e,t){let n,r=(...r)=>{n!==void 0&&globalThis.clearTimeout(n),n=globalThis.setTimeout(()=>{n=void 0,e(...r)},t)};return r.cancel=()=>{n!==void 0&&(globalThis.clearTimeout(n),n=void 0)},r}(e=>{r(b(e))},300),s.useEffect(()=>()=>{o.current?.cancel()},[]),s.useEffect(()=>{e.origin!==`sample`&&o.current?.(e.rawHtml)},[e.origin,e.rawHtml]),g.jsxs(`section`,{className:`flex min-h-0 flex-1 flex-col overflow-hidden`,children:[g.jsx(v,{markdown:n.markdown,mobilePane:i,onTogglePane:function(){a(e=>e===`html`?`markdown`:`html`)}}),g.jsxs(`div`,{className:`grid min-h-0 flex-1 md:grid-cols-2`,children:[g.jsx(y,{headerLabel:`HTML`,id:`html-input`,name:`htmlInput`,onChange:function(e){t({rawHtml:e.currentTarget.value,origin:`user`,updatedAtMs:Date.now()})},className:`${i===`html`?`flex`:`hidden`} md:border-r md:border-slate-300 dark:md:border-slate-700`,value:e.rawHtml}),g.jsx(y,{headerLabel:`Markdown`,id:`markdown-output`,name:`markdownOutput`,className:i===`markdown`?`flex`:`hidden`,readOnly:!0,value:n.markdown})]})]})}var C=document.getElementById(`root`);c.createRoot(C).render(g.jsx(s.StrictMode,{children:g.jsx(function(){let e=l.c(1),t;return e[0]===Symbol.for(`react.memo_cache_sentinel`)?(t=g.jsx(`main`,{className:`flex min-h-screen w-full flex-col bg-white text-slate-900 dark:bg-slate-950 dark:text-slate-100`,children:g.jsx(S,{})}),e[0]=t):t=e[0],t},{})}));