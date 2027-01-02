var Se=Object.defineProperty;var Ee=(i,t,e)=>t in i?Se(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var g=(i,t,e)=>Ee(i,typeof t!="symbol"?t+"":t,e);var dt=globalThis,ht=dt.ShadowRoot&&(dt.ShadyCSS===void 0||dt.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,St=Symbol(),Vt=new WeakMap,K=class{constructor(t,e,s){if(this._$cssResult$=!0,s!==St)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o,e=this.t;if(ht&&t===void 0){let s=e!==void 0&&e.length===1;s&&(t=Vt.get(e)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),s&&Vt.set(e,t))}return t}toString(){return this.cssText}},Gt=i=>new K(typeof i=="string"?i:i+"",void 0,St),b=(i,...t)=>{let e=i.length===1?i[0]:t.reduce((s,o,r)=>s+(a=>{if(a._$cssResult$===!0)return a.cssText;if(typeof a=="number")return a;throw Error("Value passed to 'css' function must be a 'css' function result: "+a+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(o)+i[r+1],i[0]);return new K(e,i,St)},qt=(i,t)=>{if(ht)i.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of t){let s=document.createElement("style"),o=dt.litNonce;o!==void 0&&s.setAttribute("nonce",o),s.textContent=e.cssText,i.appendChild(s)}},Et=ht?i=>i:i=>i instanceof CSSStyleSheet?(t=>{let e="";for(let s of t.cssRules)e+=s.cssText;return Gt(e)})(i):i;var{is:Te,defineProperty:Ce,getOwnPropertyDescriptor:Me,getOwnPropertyNames:Ne,getOwnPropertySymbols:Oe,getPrototypeOf:De}=Object,pt=globalThis,Kt=pt.trustedTypes,Pe=Kt?Kt.emptyScript:"",Le=pt.reactiveElementPolyfillSupport,Y=(i,t)=>i,Tt={toAttribute(i,t){switch(t){case Boolean:i=i?Pe:null;break;case Object:case Array:i=i==null?i:JSON.stringify(i)}return i},fromAttribute(i,t){let e=i;switch(t){case Boolean:e=i!==null;break;case Number:e=i===null?null:Number(i);break;case Object:case Array:try{e=JSON.parse(i)}catch{e=null}}return e}},Xt=(i,t)=>!Te(i,t),Yt={attribute:!0,type:String,converter:Tt,reflect:!1,useDefault:!1,hasChanged:Xt};Symbol.metadata??=Symbol("metadata"),pt.litPropertyMetadata??=new WeakMap;var C=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=Yt){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){let s=Symbol(),o=this.getPropertyDescriptor(t,s,e);o!==void 0&&Ce(this.prototype,t,o)}}static getPropertyDescriptor(t,e,s){let{get:o,set:r}=Me(this.prototype,t)??{get(){return this[e]},set(a){this[e]=a}};return{get:o,set(a){let n=o?.call(this);r?.call(this,a),this.requestUpdate(t,n,s)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??Yt}static _$Ei(){if(this.hasOwnProperty(Y("elementProperties")))return;let t=De(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(Y("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(Y("properties"))){let e=this.properties,s=[...Ne(e),...Oe(e)];for(let o of s)this.createProperty(o,e[o])}let t=this[Symbol.metadata];if(t!==null){let e=litPropertyMetadata.get(t);if(e!==void 0)for(let[s,o]of e)this.elementProperties.set(s,o)}this._$Eh=new Map;for(let[e,s]of this.elementProperties){let o=this._$Eu(e,s);o!==void 0&&this._$Eh.set(o,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){let e=[];if(Array.isArray(t)){let s=new Set(t.flat(1/0).reverse());for(let o of s)e.unshift(Et(o))}else t!==void 0&&e.push(Et(t));return e}static _$Eu(t,e){let s=e.attribute;return s===!1?void 0:typeof s=="string"?s:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){let t=new Map,e=this.constructor.elementProperties;for(let s of e.keys())this.hasOwnProperty(s)&&(t.set(s,this[s]),delete this[s]);t.size>0&&(this._$Ep=t)}createRenderRoot(){let t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return qt(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,s){this._$AK(t,s)}_$ET(t,e){let s=this.constructor.elementProperties.get(t),o=this.constructor._$Eu(t,s);if(o!==void 0&&s.reflect===!0){let r=(s.converter?.toAttribute!==void 0?s.converter:Tt).toAttribute(e,s.type);this._$Em=t,r==null?this.removeAttribute(o):this.setAttribute(o,r),this._$Em=null}}_$AK(t,e){let s=this.constructor,o=s._$Eh.get(t);if(o!==void 0&&this._$Em!==o){let r=s.getPropertyOptions(o),a=typeof r.converter=="function"?{fromAttribute:r.converter}:r.converter?.fromAttribute!==void 0?r.converter:Tt;this._$Em=o;let n=a.fromAttribute(e,r.type);this[o]=n??this._$Ej?.get(o)??n,this._$Em=null}}requestUpdate(t,e,s,o=!1,r){if(t!==void 0){let a=this.constructor;if(o===!1&&(r=this[t]),s??=a.getPropertyOptions(t),!((s.hasChanged??Xt)(r,e)||s.useDefault&&s.reflect&&r===this._$Ej?.get(t)&&!this.hasAttribute(a._$Eu(t,s))))return;this.C(t,e,s)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,e,{useDefault:s,reflect:o,wrapped:r},a){s&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,a??e??this[t]),r!==!0||a!==void 0)||(this._$AL.has(t)||(this.hasUpdated||s||(e=void 0),this._$AL.set(t,e)),o===!0&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[o,r]of this._$Ep)this[o]=r;this._$Ep=void 0}let s=this.constructor.elementProperties;if(s.size>0)for(let[o,r]of s){let{wrapped:a}=r,n=this[o];a!==!0||this._$AL.has(o)||n===void 0||this.C(o,void 0,r,n)}}let t=!1,e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(s=>s.hostUpdate?.()),this.update(e)):this._$EM()}catch(s){throw t=!1,this._$EM(),s}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(t){}firstUpdated(t){}};C.elementStyles=[],C.shadowRootOptions={mode:"open"},C[Y("elementProperties")]=new Map,C[Y("finalized")]=new Map,Le?.({ReactiveElement:C}),(pt.reactiveElementVersions??=[]).push("2.1.2");var Mt=globalThis,Jt=i=>i,ut=Mt.trustedTypes,Qt=ut?ut.createPolicy("lit-html",{createHTML:i=>i}):void 0,Nt="$lit$",M=`lit$${Math.random().toFixed(9).slice(2)}$`,Ot="?"+M,Be=`<${Ot}>`,R=document,J=()=>R.createComment(""),Q=i=>i===null||typeof i!="object"&&typeof i!="function",Dt=Array.isArray,ae=i=>Dt(i)||typeof i?.[Symbol.iterator]=="function",Ct=`[ 	
\f\r]`,X=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,te=/-->/g,ee=/>/g,H=RegExp(`>|${Ct}(?:([^\\s"'>=/]+)(${Ct}*=${Ct}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),se=/'/g,oe=/"/g,re=/^(?:script|style|textarea|title)$/i,Pt=i=>(t,...e)=>({_$litType$:i,strings:t,values:e}),d=Pt(1),Ge=Pt(2),qe=Pt(3),N=Symbol.for("lit-noChange"),v=Symbol.for("lit-nothing"),ie=new WeakMap,U=R.createTreeWalker(R,129);function ne(i,t){if(!Dt(i)||!i.hasOwnProperty("raw"))throw Error("invalid template strings array");return Qt!==void 0?Qt.createHTML(t):t}var le=(i,t)=>{let e=i.length-1,s=[],o,r=t===2?"<svg>":t===3?"<math>":"",a=X;for(let n=0;n<e;n++){let c=i[n],p,u,l=-1,h=0;for(;h<c.length&&(a.lastIndex=h,u=a.exec(c),u!==null);)h=a.lastIndex,a===X?u[1]==="!--"?a=te:u[1]!==void 0?a=ee:u[2]!==void 0?(re.test(u[2])&&(o=RegExp("</"+u[2],"g")),a=H):u[3]!==void 0&&(a=H):a===H?u[0]===">"?(a=o??X,l=-1):u[1]===void 0?l=-2:(l=a.lastIndex-u[2].length,p=u[1],a=u[3]===void 0?H:u[3]==='"'?oe:se):a===oe||a===se?a=H:a===te||a===ee?a=X:(a=H,o=void 0);let m=a===H&&i[n+1].startsWith("/>")?" ":"";r+=a===X?c+Be:l>=0?(s.push(p),c.slice(0,l)+Nt+c.slice(l)+M+m):c+M+(l===-2?n:m)}return[ne(i,r+(i[e]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),s]},tt=class i{constructor({strings:t,_$litType$:e},s){let o;this.parts=[];let r=0,a=0,n=t.length-1,c=this.parts,[p,u]=le(t,e);if(this.el=i.createElement(p,s),U.currentNode=this.el.content,e===2||e===3){let l=this.el.content.firstChild;l.replaceWith(...l.childNodes)}for(;(o=U.nextNode())!==null&&c.length<n;){if(o.nodeType===1){if(o.hasAttributes())for(let l of o.getAttributeNames())if(l.endsWith(Nt)){let h=u[a++],m=o.getAttribute(l).split(M),x=/([.?@])?(.*)/.exec(h);c.push({type:1,index:r,name:x[2],strings:m,ctor:x[1]==="."?ft:x[1]==="?"?gt:x[1]==="@"?bt:j}),o.removeAttribute(l)}else l.startsWith(M)&&(c.push({type:6,index:r}),o.removeAttribute(l));if(re.test(o.tagName)){let l=o.textContent.split(M),h=l.length-1;if(h>0){o.textContent=ut?ut.emptyScript:"";for(let m=0;m<h;m++)o.append(l[m],J()),U.nextNode(),c.push({type:2,index:++r});o.append(l[h],J())}}}else if(o.nodeType===8)if(o.data===Ot)c.push({type:2,index:r});else{let l=-1;for(;(l=o.data.indexOf(M,l+1))!==-1;)c.push({type:7,index:r}),l+=M.length-1}r++}}static createElement(t,e){let s=R.createElement("template");return s.innerHTML=t,s}};function I(i,t,e=i,s){if(t===N)return t;let o=s!==void 0?e._$Co?.[s]:e._$Cl,r=Q(t)?void 0:t._$litDirective$;return o?.constructor!==r&&(o?._$AO?.(!1),r===void 0?o=void 0:(o=new r(i),o._$AT(i,e,s)),s!==void 0?(e._$Co??=[])[s]=o:e._$Cl=o),o!==void 0&&(t=I(i,o._$AS(i,t.values),o,s)),t}var mt=class{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){let{el:{content:e},parts:s}=this._$AD,o=(t?.creationScope??R).importNode(e,!0);U.currentNode=o;let r=U.nextNode(),a=0,n=0,c=s[0];for(;c!==void 0;){if(a===c.index){let p;c.type===2?p=new Z(r,r.nextSibling,this,t):c.type===1?p=new c.ctor(r,c.name,c.strings,this,t):c.type===6&&(p=new _t(r,this,t)),this._$AV.push(p),c=s[++n]}a!==c?.index&&(r=U.nextNode(),a++)}return U.currentNode=R,o}p(t){let e=0;for(let s of this._$AV)s!==void 0&&(s.strings!==void 0?(s._$AI(t,s,e),e+=s.strings.length-2):s._$AI(t[e])),e++}},Z=class i{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,s,o){this.type=2,this._$AH=v,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=s,this.options=o,this._$Cv=o?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,e=this._$AM;return e!==void 0&&t?.nodeType===11&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=I(this,t,e),Q(t)?t===v||t==null||t===""?(this._$AH!==v&&this._$AR(),this._$AH=v):t!==this._$AH&&t!==N&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):ae(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==v&&Q(this._$AH)?this._$AA.nextSibling.data=t:this.T(R.createTextNode(t)),this._$AH=t}$(t){let{values:e,_$litType$:s}=t,o=typeof s=="number"?this._$AC(t):(s.el===void 0&&(s.el=tt.createElement(ne(s.h,s.h[0]),this.options)),s);if(this._$AH?._$AD===o)this._$AH.p(e);else{let r=new mt(o,this),a=r.u(this.options);r.p(e),this.T(a),this._$AH=r}}_$AC(t){let e=ie.get(t.strings);return e===void 0&&ie.set(t.strings,e=new tt(t)),e}k(t){Dt(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,s,o=0;for(let r of t)o===e.length?e.push(s=new i(this.O(J()),this.O(J()),this,this.options)):s=e[o],s._$AI(r),o++;o<e.length&&(this._$AR(s&&s._$AB.nextSibling,o),e.length=o)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){let s=Jt(t).nextSibling;Jt(t).remove(),t=s}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}},j=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,s,o,r){this.type=1,this._$AH=v,this._$AN=void 0,this.element=t,this.name=e,this._$AM=o,this.options=r,s.length>2||s[0]!==""||s[1]!==""?(this._$AH=Array(s.length-1).fill(new String),this.strings=s):this._$AH=v}_$AI(t,e=this,s,o){let r=this.strings,a=!1;if(r===void 0)t=I(this,t,e,0),a=!Q(t)||t!==this._$AH&&t!==N,a&&(this._$AH=t);else{let n=t,c,p;for(t=r[0],c=0;c<r.length-1;c++)p=I(this,n[s+c],e,c),p===N&&(p=this._$AH[c]),a||=!Q(p)||p!==this._$AH[c],p===v?t=v:t!==v&&(t+=(p??"")+r[c+1]),this._$AH[c]=p}a&&!o&&this.j(t)}j(t){t===v?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},ft=class extends j{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===v?void 0:t}},gt=class extends j{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==v)}},bt=class extends j{constructor(t,e,s,o,r){super(t,e,s,o,r),this.type=5}_$AI(t,e=this){if((t=I(this,t,e,0)??v)===N)return;let s=this._$AH,o=t===v&&s!==v||t.capture!==s.capture||t.once!==s.once||t.passive!==s.passive,r=t!==v&&(s===v||o);o&&this.element.removeEventListener(this.name,this,s),r&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},_t=class{constructor(t,e,s){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=s}get _$AU(){return this._$AM._$AU}_$AI(t){I(this,t)}},ce={M:Nt,P:M,A:Ot,C:1,L:le,R:mt,D:ae,V:I,I:Z,H:j,N:gt,U:bt,B:ft,F:_t},He=Mt.litHtmlPolyfillSupport;He?.(tt,Z),(Mt.litHtmlVersions??=[]).push("3.3.3");var de=(i,t,e)=>{let s=e?.renderBefore??t,o=s._$litPart$;if(o===void 0){let r=e?.renderBefore??null;s._$litPart$=o=new Z(t.insertBefore(J(),r),r,void 0,e??{})}return o._$AI(i),o};var Lt=globalThis,_=class extends C{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=de(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return N}};_._$litElement$=!0,_.finalized=!0,Lt.litElementHydrateSupport?.({LitElement:_});var Ue=Lt.litElementPolyfillSupport;Ue?.({LitElement:_});(Lt.litElementVersions??=[]).push("4.2.2");var he=b`
  :host {
    --ps-frost: var(--preset-schedule-frost-color, #7cb4e3);
    --ps-eco: var(--preset-schedule-eco-color, #7cc47f);
    --ps-comfort: var(--preset-schedule-comfort-color, #f6ad55);
    --ps-boost: var(--preset-schedule-boost-color, #ef6b6b);
    --ps-off: var(--secondary-background-color, #e8e8e8);
    --ps-on-color: #1d1d1d;
    --ps-radius: var(--ha-card-border-radius, 12px);
  }
`,y=b`
  * { box-sizing: border-box; }
  [hidden] { display: none !important; }
  .label { font-size: 14px; color: var(--secondary-text-color); }
  .muted { color: var(--secondary-text-color); font-size: 14px; margin: 0 0 12px; }
  button { font: inherit; color: inherit; cursor: pointer; }
  button:disabled { cursor: default; opacity: .45; }
  button:focus-visible, input:focus-visible, select:focus-visible {
    outline: 2px solid var(--primary-color); outline-offset: 2px;
  }
  button.text {
    display: inline-flex; align-items: center; gap: 6px; border: 0; background: none; color: var(--primary-color);
    padding: 8px 10px; border-radius: 8px; font-weight: 500; font-size: 14px; min-height: 40px;
  }
  button.text:hover:not(:disabled) { background: color-mix(in srgb, var(--primary-color) 10%, transparent); }
  button.text.danger { color: var(--error-color, #db4437); }
  button.text ha-icon { --mdc-icon-size: 20px; }
  button.icon {
    display: inline-flex; align-items: center; justify-content: center; border: 0; background: none;
    width: 40px; height: 40px; border-radius: 50%; color: var(--secondary-text-color); flex: none;
  }
  button.icon:hover { background: color-mix(in srgb, var(--primary-text-color) 8%, transparent); }
  button.icon.small { width: 32px; height: 32px; --mdc-icon-size: 18px; }
  button.primary {
    border: 0; background: var(--primary-color); color: var(--text-primary-color, white);
    padding: 0 20px; height: 40px; border-radius: 20px; font-weight: 500;
  }
  .badge { display: inline-block; padding: 2px 8px; border-radius: 10px; font-size: 12px; font-weight: 500; white-space: nowrap; }
  .p-frost { background: var(--ps-frost); color: var(--ps-on-color); }
  .p-eco { background: var(--ps-eco); color: var(--ps-on-color); }
  .p-comfort { background: var(--ps-comfort); color: var(--ps-on-color); }
  .p-boost { background: var(--ps-boost); color: var(--ps-on-color); }
  .p-off { background: var(--ps-off); color: var(--secondary-text-color); }
  .p-none, .p-null, .p-undefined { background: var(--disabled-color, #bdbdbd); color: var(--ps-on-color); }
  .boost-stripe { background: repeating-linear-gradient(135deg, var(--ps-boost) 0 4px, transparent 4px 8px); }
  .toggle {
    display: inline-flex; flex-direction: row; align-items: center; gap: 10px; cursor: pointer; font-size: 14px;
    min-height: 40px; color: var(--primary-text-color); position: relative;
  }
  .toggle input { position: absolute; opacity: 0; width: 1px; height: 1px; }
  .toggle .track {
    width: 36px; height: 20px; border-radius: 10px; background: var(--disabled-color, #bdbdbd);
    position: relative; transition: background .15s; flex: none;
  }
  .toggle .thumb {
    position: absolute; top: 2px; left: 2px; width: 16px; height: 16px; border-radius: 50%; background: white;
    transition: transform .15s; box-shadow: 0 1px 2px rgba(0,0,0,.3);
  }
  .toggle input:checked + .track { background: var(--primary-color); }
  .toggle input:checked + .track .thumb { transform: translateX(16px); }
  .toggle input:focus-visible + .track { outline: 2px solid var(--primary-color); outline-offset: 2px; }
  @media (prefers-reduced-motion: reduce) { .toggle .track, .toggle .thumb { transition: none; } }
`,P=b`
  label { display: flex; flex-direction: column; gap: 4px; font-size: 13px; color: var(--secondary-text-color); }
  label.inline { flex-direction: row; align-items: center; gap: 6px; }
  input[type=text], input[type=search], input[type=number], input[type=time], select {
    font: inherit; font-size: 15px; color: var(--primary-text-color);
    background: var(--input-fill-color, var(--secondary-background-color));
    border: 1px solid var(--divider-color); border-radius: 8px; padding: 8px 10px; min-height: 40px;
  }
  input[type=search] { width: 100%; }
  input:disabled, select:disabled { opacity: .5; }
  input[type=checkbox] { width: 18px; height: 18px; accent-color: var(--primary-color); }
  h3 { font-size: 15px; font-weight: 500; margin: 16px 0 8px; }
  .form-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 12px 16px; margin: 8px 0 12px; }
  .form-grid.temperatures { grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); }
  .pick-list {
    display: flex; flex-direction: column; height: 320px; overflow: auto; margin-top: 8px;
    border: 1px solid var(--divider-color); border-radius: 10px;
  }
  .pick-list.short { height: auto; max-height: 220px; margin-bottom: 12px; }
  .pick {
    display: grid; grid-template-columns: 24px 1fr; column-gap: 10px; padding: 8px 12px;
    color: var(--primary-text-color); font-size: 14px; cursor: pointer;
  }
  .pick + .pick { border-top: 1px solid var(--divider-color); }
  .pick input { grid-row: span 2; align-self: center; }
  .pick small { color: var(--secondary-text-color); font-size: 12px; }
  .pick.taken { opacity: .55; cursor: default; }
  .spacer { flex: 1; }
`,W=({checked:i,label:t="",ariaLabel:e="",onChange:s})=>d`
  <label class="toggle">
    <input type="checkbox" .checked=${!!i} aria-label=${e||t}
      @change=${o=>s(o.target.checked,o.target)}>
    <span class="track"><span class="thumb"></span></span>
    ${t?d`<span>${t}</span>`:""}
  </label>
`;var pe={en:{title:"HArmony Heating",presence:"Presence",auto:"Automatic",home:"Home",away:"Away",now_home:"Now: home",now_away:"Now: away",boost_window:"Boost window",boost_hint:"Zones that take part run on boost at these times (eco and comfort blocks).",control:"Control thermostats",dry_run:"Dry run: nothing is set. The panel shows what would be set.",not_ready:"Waiting for the thermostats after start\u2026",settings:"Settings",add_zone:"Add zone",import:"Import schedule helpers",preset:{frost:"Frost",eco:"Eco",comfort:"Comfort",boost:"Boost",off:"Off",none:"Manual"},next:"from {time}: {preset}",resume:"Back to schedule",edit_zone:"Edit zone",manual_until:"manual until {time}",kept:"kept until back to schedule",unavailable:"unavailable",would_set:"would set {preset}",stays_off:"not heating, the plan does not switch it on",virtual:"no presets, gets temperatures",temperatures:"Temperatures of the presets",temperatures_hint:"Only for thermostats without presets. Each zone can have its own.",temperatures_zone_hint:"For this zone's thermostats without presets. Empty: the value from the settings.",no_zones:"No zones yet. Add a zone or import the plans from schedule helpers.",no_thermostats:"No thermostats in this zone yet.",days:["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],days_long:["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],split:"Split",remove:"Remove",start:"Start",end:"End",copy_to:"Also apply to",weekdays:"Mon\u2013Fri",weekend:"Sat\u2013Sun",all:"All",save:"Save",cancel:"Cancel",close:"Close",delete_zone:"Delete zone",confirm_delete:"Delete zone {name}?",name:"Name",icon:"Icon",thermostats:"Thermostats",search:"Search",in_zone:"in {zone}",boost_part:"Takes part in the boost window",persons:"Persons for away",persons_hint:"Away when all selected persons are gone. Persons without location (unknown) do not count.",manual_minutes:"A manual change lasts (minutes)",away_preset:"Preset when away",away_delay:"Away only after (minutes)",start_delay:"Wait after Home Assistant starts (seconds)",import_intro:"Blocks become comfort, the time between them eco. If a zone with the same name exists, its plan is replaced. Thermostats are added in the zone afterwards.",boost_from:"Boost window from",none:"none",take_over:"Import",zone_name:"Zone name",editor_hint:"Drag the borders, double-click splits a block. Arrow keys move a selected border by 15 minutes.",day_hint:"Click a day to edit it",saved:"Saved",repair:"Repair heating faults",repair_hint:"Switches thermostats on again that a restart switched off, and off and on when the device does not heat for 5 minutes. When off, faults are only reported.",fault:{lost:"switched off by a restart",device_off:"device is off",unreachable:"device cannot be reached",setpoint:"device is set to {got}\xB0 instead of {want}\xB0",own_sensor:"device measures {got}\xB0 itself and stops heating at {want}\xB0",not_heating:"device does not heat, valve should be {want} % open"},health:{battery:"Battery {value} %",battery_low:"Battery almost empty",link:"Signal {value} of 255",last_seen:"Last contact {value}",radio_bad:"Bad radio connection"},log:"Heating faults",log_hint:"What was found and repaired.",log_more:"Show all",log_less:"Show less",event:{restored:"was off after a restart, switched on again",repaired:"{fault} \u2013 repaired",cleared:"{fault} \u2013 heats again by itself",failed:"{fault} \u2013 switching off and on did not help"}},de:{title:"HArmony Heating",presence:"Anwesenheit",auto:"Automatisch",home:"Zuhause",away:"Abwesend",now_home:"Gerade: zuhause",now_away:"Gerade: abwesend",boost_window:"Boost-Fenster",boost_hint:"Zonen mit Boost-Teilnahme laufen in diesen Zeiten auf Boost (Eco- und Komfort-Bl\xF6cke).",control:"Thermostate steuern",dry_run:"Probebetrieb: Es wird nichts gesetzt. Das Panel zeigt, was gesetzt w\xFCrde.",not_ready:"Warte nach dem Start auf die Thermostate \u2026",settings:"Einstellungen",add_zone:"Zone hinzuf\xFCgen",import:"Zeitplan-Helfer \xFCbernehmen",preset:{frost:"Frost",eco:"Eco",comfort:"Komfort",boost:"Boost",off:"Aus",none:"Manuell"},next:"ab {time}: {preset}",resume:"Zum Plan zur\xFCck",edit_zone:"Zone bearbeiten",manual_until:"manuell bis {time}",kept:"bleibt bis \u201EZum Plan zur\xFCck\u201C",unavailable:"nicht erreichbar",would_set:"w\xFCrde {preset} setzen",stays_off:"heizt nicht, der Plan schaltet es nicht ein",virtual:"ohne Presets, bekommt Temperaturen",temperatures:"Temperaturen der Presets",temperatures_hint:"Nur f\xFCr Thermostate ohne Presets. Jede Zone kann eigene Werte haben.",temperatures_zone_hint:"F\xFCr die Thermostate dieser Zone ohne Presets. Leer: Wert aus den Einstellungen.",no_zones:"Noch keine Zonen. Lege eine Zone an oder \xFCbernimm die Pl\xE4ne aus Zeitplan-Helfern.",no_thermostats:"Diese Zone hat noch keine Thermostate.",days:["Mo","Di","Mi","Do","Fr","Sa","So"],days_long:["Montag","Dienstag","Mittwoch","Donnerstag","Freitag","Samstag","Sonntag"],split:"Teilen",remove:"Entfernen",start:"Beginn",end:"Ende",copy_to:"Auch \xFCbernehmen f\xFCr",weekdays:"Mo\u2013Fr",weekend:"Sa\u2013So",all:"Alle",save:"Speichern",cancel:"Abbrechen",close:"Schlie\xDFen",delete_zone:"Zone l\xF6schen",confirm_delete:"Zone {name} l\xF6schen?",name:"Name",icon:"Icon",thermostats:"Thermostate",search:"Suchen",in_zone:"in {zone}",boost_part:"Nimmt am Boost-Fenster teil",persons:"Personen f\xFCr die Abwesenheit",persons_hint:"Abwesend, wenn alle ausgew\xE4hlten Personen weg sind. Personen ohne Ortung (unbekannt) z\xE4hlen nicht.",manual_minutes:"Manuelle \xC4nderung gilt (Minuten)",away_preset:"Preset bei Abwesenheit",away_delay:"Abwesend erst nach (Minuten)",start_delay:"Nach dem HA-Start warten (Sekunden)",import_intro:"Bl\xF6cke werden zu Komfort, die Zeit dazwischen zu Eco. Gibt es schon eine Zone mit dem Namen, wird ihr Plan ersetzt. Thermostate tr\xE4gst du danach in der Zone ein.",boost_from:"Boost-Fenster aus",none:"keins",take_over:"\xDCbernehmen",zone_name:"Zonenname",editor_hint:"Grenzen ziehen, Doppelklick teilt einen Block. Pfeiltasten verschieben eine gew\xE4hlte Grenze um 15 Minuten.",day_hint:"Tag anklicken zum Bearbeiten",saved:"Gespeichert",repair:"Heizst\xF6rungen beheben",repair_hint:"Schaltet Thermostate wieder ein, die ein Neustart ausgeschaltet hat, und schaltet sie aus und wieder ein, wenn das Ger\xE4t 5 Minuten lang nicht heizt. Ohne Haken werden St\xF6rungen nur gemeldet.",fault:{lost:"nach einem Neustart aus",device_off:"Ger\xE4t ist aus",unreachable:"Ger\xE4t ist nicht erreichbar",setpoint:"Ger\xE4t steht auf {got}\xB0 statt {want}\xB0",own_sensor:"Ger\xE4t misst selbst {got}\xB0 und h\xF6rt bei {want}\xB0 auf zu heizen",not_heating:"Ger\xE4t heizt nicht, Ventil soll {want} % offen sein"},health:{battery:"Batterie {value} %",battery_low:"Batterie fast leer",link:"Signal {value} von 255",last_seen:"Letzter Kontakt {value}",radio_bad:"Funkverbindung schlecht"},log:"Heizst\xF6rungen",log_hint:"Was erkannt und behoben wurde.",log_more:"Alle anzeigen",log_less:"Weniger anzeigen",event:{restored:"war nach einem Neustart aus, wieder eingeschaltet",repaired:"{fault} \u2013 behoben",cleared:"{fault} \u2013 heizt von selbst wieder",failed:"{fault} \u2013 Aus- und Einschalten hat nicht geholfen"}}},$=i=>{let t=(i?.locale?.language||i?.language||"en").split("-")[0],e=pe[t]||pe.en,s=(a,n={})=>String(a).replace(/\{(\w+)\}/g,(c,p)=>n[p]??""),o=a=>a==null?"":Number(a).toLocaleString(t,{maximumFractionDigits:1}),r=a=>s(e.fault[a.reason]??a.reason,{want:o(a.want),got:o(a.got)});return{t:e,fmt:(a,n={})=>s(e[a]??a,n),fault:r,health:(a,n)=>s(e.health[a],{value:n}),event:a=>s(e.event[a.kind]??a.kind,{fault:a.reason?r(a):""}),preset:a=>e.preset[a]||a||"\u2013"}};var w="preset_schedule",E=["mon","tue","wed","thu","fri","sat","sun"],V=["frost","eco","comfort","boost"];var ue=[0,3,6,9,12,15,18,21,24],S=i=>`${String(Math.floor(i/60)).padStart(2,"0")}:${String(i%60).padStart(2,"0")}`,me=i=>{let[t,e]=String(i).split(":").map(Number);return Number.isFinite(t)&&Number.isFinite(e)?t*60+e:null},$t=i=>Math.round(i/15)*15,z=i=>JSON.parse(JSON.stringify(i)),L=i=>`${i/1440*100}%`,F=(i,t)=>t+1<i.length?i[t+1].start:1440,xt=i=>{let t=new Map;for(let o of i)t.set(o.start,{...o});let e=[...t.values()].sort((o,r)=>o.start-r.start),s=[];for(let o of e)s.length&&s[s.length-1].preset===o.preset||s.push(o);return(!s.length||s[0].start!==0)&&s.unshift({start:0,preset:s[0]?.preset??"eco"}),s},vt=i=>{let t=[{start:0,preset:"off"}];for(let e of i)t.push({start:e.start,preset:"boost"}),e.end<1440&&t.push({start:e.end,preset:"off"});return xt(t)},fe=i=>{let t=[];return i.forEach((e,s)=>{e.preset==="boost"&&t.push({start:e.start,end:F(i,s)})}),t},ge=i=>{let t=new Intl.DateTimeFormat("en-GB",{timeZone:i,weekday:"short",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(new Date),e=s=>t.find(o=>o.type===s)?.value;return{day:["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].indexOf(e("weekday")),minute:Number(e("hour"))*60+Number(e("minute"))}},Bt=(i,t)=>{if(!t)return"";let e=new Date(t),s=i?.config?.time_zone,o=i?.language||"en",r=e.toLocaleTimeString(o,{timeZone:s,hour:"2-digit",minute:"2-digit"}),a=n=>n.toLocaleDateString("en-CA",{timeZone:s});return a(e)===a(new Date)?r:`${e.toLocaleDateString(o,{timeZone:s,weekday:"short"})} ${r}`},yt=(i,t)=>{let e=new Date(t),s=i?.config?.time_zone,o=i?.language||"en",r=e.toLocaleTimeString(o,{timeZone:s,hour:"2-digit",minute:"2-digit"}),a=n=>n.toLocaleDateString("en-CA",{timeZone:s});return a(e)===a(new Date)?r:`${e.toLocaleDateString(o,{timeZone:s,day:"2-digit",month:"2-digit"})} ${r}`},G=(i,t)=>{let e=i.entities?.[t],s=e?.device_id?i.devices?.[e.device_id]:null,o=e?.area_id||s?.area_id;return o&&i.areas?.[o]?i.areas[o].name:s?s.name_by_user||s.name:i.states[t]?.attributes.friendly_name||t},Ht=i=>i?.attributes.vtherm_over_climate?.underlying_entities||[],Ut=i=>{let t=i?.attributes.preset_modes||[];return Rt(i)&&!Ht(i).length&&!(t.includes("eco")&&t.includes("comfort"))},Rt=i=>!!((i?.attributes.supported_features||0)&1),f=(i,t,e={})=>i.dispatchEvent(new CustomEvent(t,{detail:e,bubbles:!0,composed:!0})),O=(i,t)=>f(i,"hass-notification",{message:t}),A=async(i,t,e)=>{try{return await t.callWS(e)}catch(s){throw O(i,s.message||String(s)),s}},k=(i,t)=>{customElements.get(i)||customElements.define(i,t)};var It=(i,t,{selected:e=-1,labels:s=!1,onPick:o=null,onSplit:r=null}={})=>i.map((a,n)=>{let c=F(i,n),p=t(a.preset),u=(c-a.start)/14.4>7;return d`<span class="seg p-${a.preset} ${n===e?"selected":""}" data-seg=${n}
      style="left:${L(a.start)};width:${L(c-a.start)}" title="${p} ${S(a.start)}–${S(c)}"
      @click=${o?()=>o(n):null}
      @dblclick=${r?l=>r(n,l):null}>${s&&u?d`<span class="seg-label">${p}<small>${S(a.start)}–${S(c)}</small></span>`:""}</span>`}),jt=()=>d`${ue.map(i=>d`<span style="left:${i/24*100}%">${i}</span>`)}`,Wt=b`
  .seg { position: absolute; top: 0; bottom: 0; border-right: 1px solid color-mix(in srgb, var(--card-background-color, white) 70%, transparent); }
  .scale { position: relative; height: 14px; font-size: 11px; color: var(--secondary-text-color); }
  .scale span { position: absolute; transform: translateX(-50%); }
  .scale span:first-child { transform: none; }
  .scale span:last-child { transform: translateX(-100%); }
`,et=class extends _{render(){let{t,preset:e}=$(this.hass),s=this.now||{day:-1,minute:0};return d`
      <div class="week" title=${this.editable?t.day_hint:""}>
        <div class="row"><span></span><div class="scale">${jt()}</div></div>
        ${E.map((o,r)=>d`
          <div class="row">
            <span class="day ${r===s.day?"today":""}">${t.days[r]}</span>
            <button class="bar" ?disabled=${!this.editable} aria-label=${t.days_long[r]}
              @click=${a=>this._edit(o,a)}>
              ${It(this.week?.[o]||[],e)}
              ${(this.boost?.[o]||[]).map(a=>d`
                <span class="boost-overlay boost-stripe" style="left:${L(a.start)};width:${L(a.end-a.start)}"></span>`)}
              ${r===s.day?d`<span class="now" style="left:${L(s.minute)}"></span>`:""}
            </button>
          </div>`)}
      </div>`}_edit(t,e){let s=e.composedPath().find(o=>o.dataset?.seg!==void 0);f(this,"edit-day",{day:t,segment:s?Number(s.dataset.seg):0})}};g(et,"properties",{hass:{attribute:!1},week:{attribute:!1},boost:{attribute:!1},now:{attribute:!1},editable:{type:Boolean}}),g(et,"styles",[y,Wt,b`
    :host { display: block; }
    .week { display: flex; flex-direction: column; gap: 4px; }
    .row { display: grid; grid-template-columns: 32px 1fr; align-items: center; gap: 8px; }
    .day { font-size: 12px; color: var(--secondary-text-color); text-align: right; }
    .day.today { color: var(--primary-color); font-weight: 600; }
    .bar {
      position: relative; height: 22px; border: 0; padding: 0; border-radius: 6px; overflow: hidden;
      background: var(--secondary-background-color); display: block; width: 100%;
    }
    .bar:not(:disabled):hover { box-shadow: 0 0 0 2px color-mix(in srgb, var(--primary-color) 50%, transparent); }
    .bar:disabled { opacity: 1; cursor: default; }
    .boost-overlay { position: absolute; top: 0; height: 7px; pointer-events: none; }
    .now { position: absolute; top: 0; bottom: 0; width: 2px; background: var(--primary-text-color); pointer-events: none; }
    @media (max-width: 600px) { .row { grid-template-columns: 24px 1fr; gap: 6px; } }
  `]);k("preset-schedule-week",et);var be=i=>i.hold==="manual"||i.hold==="kept",st=class extends _{render(){let{hass:t,zone:e,data:s}=this,{t:o,fmt:r,preset:a}=$(t),n=!!t.user?.is_admin,c=e.status,p=e.thermostats.map(u=>s.thermostats[u]).filter(Boolean);return d`
      <section class="card ${e.enabled?"":"disabled"}">
        <div class="head">
          <ha-icon class="icon-zone" .icon=${e.icon}></ha-icon>
          <div class="title">
            <h2>${e.name}</h2>
            <div class="sub">
              <span class="badge p-${c.desired}">${a(c.desired)}</span>
              ${c.next_change?d`<span>${r("next",{time:Bt(t,c.next_change),preset:a(c.next_preset)})}</span>`:""}
            </div>
          </div>
          <div class="actions">
            ${p.some(be)?d`
              <button class="text" @click=${()=>this._resume({zone_id:e.id})}>
                <ha-icon icon="mdi:calendar-sync"></ha-icon>${o.resume}</button>`:""}
            ${n?d`
              <button class="icon" title=${o.edit_zone} aria-label=${o.edit_zone}
                @click=${()=>f(this,"open-dialog",{kind:"zone",zoneId:e.id})}>
                <ha-icon icon="mdi:pencil"></ha-icon></button>`:""}
            ${W({checked:e.enabled,ariaLabel:e.name,onChange:(u,l)=>this._ws({type:`${w}/zone/enabled`,zone_id:e.id,enabled:u},l)})}
          </div>
        </div>
        <preset-schedule-week .hass=${t} .week=${e.week} .now=${this.now} ?editable=${n}
          .boost=${e.boost&&s.boost.enabled?s.boost.week:null}
          @edit-day=${u=>f(this,"open-dialog",{kind:"day",zoneId:e.id,...u.detail})}>
        </preset-schedule-week>
        <div class="thermostats">
          ${p.length?p.map(u=>this._thermostat(u)):d`<div class="muted">${o.no_thermostats}</div>`}
        </div>
      </section>`}_thermostat(t){let{hass:e}=this,{t:s,fmt:o,preset:r,fault:a,health:n}=$(e),c=e.states[t.entity_id]?.attributes||{},p=t.hold==="off"?"off":t.preset,u=[];t.available?t.hold==="manual"?u.push(t.until?o("manual_until",{time:Bt(e,t.until)}):s.preset.none):t.hold==="off"?u.push(s.stays_off):t.hold==="kept"&&u.push(s.kept):u.push(s.unavailable),t.would_set&&u.push(o("would_set",{preset:r(t.would_set)}));let l=t.fault?.health,h=[];return l&&(l.battery_low&&h.push(n("battery_low")),l.battery!=null&&h.push(n("battery",l.battery)),l.radio_bad&&h.push(n("radio_bad")),l.link!=null&&h.push(n("link",l.link)),l.last_seen&&h.push(n("last_seen",yt(e,l.last_seen)))),d`
      <div class="thermostat ${t.available?"":"unavailable"}">
        <button class="name" @click=${()=>f(this,"hass-more-info",{entityId:t.entity_id})}>
          ${G(e,t.entity_id)}</button>
        <span class="temp">${c.current_temperature!=null?`${c.current_temperature}\xB0`:""}${c.temperature!=null?d` <small>→ ${c.temperature}°</small>`:""}</span>
        <span class="badge p-${p}">${r(p)}</span>
        ${be(t)?d`
          <button class="icon small" title=${s.resume} aria-label=${s.resume}
            @click=${()=>this._resume({entity_id:t.entity_id})}><ha-icon icon="mdi:calendar-sync"></ha-icon></button>`:""}
        ${t.fault?d`<span class="note fault"><ha-icon icon="mdi:alert"></ha-icon>${a(t.fault)}</span>`:""}
        ${h.length?d`<span class="note">${h.join(" \xB7 ")}</span>`:""}
        ${u.length?d`<span class="note">${u.join(" \xB7 ")}</span>`:""}
      </div>`}_resume(t){this._ws({type:`${w}/resume`,...t})}async _ws(t,e){try{await A(this,this.hass,t)}catch{e&&(e.checked=!e.checked)}}};g(st,"properties",{hass:{attribute:!1},zone:{attribute:!1},data:{attribute:!1},now:{attribute:!1}}),g(st,"styles",[y,b`
    :host { display: block; }
    .card {
      background: var(--ha-card-background, var(--card-background-color, white));
      border-radius: var(--ps-radius); box-shadow: var(--ha-card-box-shadow, none);
      border: 1px solid var(--divider-color, rgba(0,0,0,.12)); padding: 16px;
    }
    .disabled preset-schedule-week, .disabled .thermostats { opacity: .5; }
    .head { display: flex; align-items: center; gap: 12px; margin-bottom: 12px; }
    .icon-zone { color: var(--state-icon-color, var(--secondary-text-color)); --mdc-icon-size: 28px; flex: none; }
    .title { flex: 1; min-width: 0; }
    h2 { margin: 0; font-size: 18px; font-weight: 500; }
    .sub { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-top: 4px; font-size: 13px; color: var(--secondary-text-color); }
    .actions { display: flex; align-items: center; gap: 4px; flex-wrap: wrap; justify-content: flex-end; }
    .thermostats { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 8px; margin-top: 14px; }
    .thermostat {
      display: flex; flex-wrap: wrap; align-items: center; gap: 4px 10px; padding: 8px 10px; min-height: 48px;
      border-radius: 10px; background: var(--secondary-background-color);
    }
    .thermostat.unavailable { opacity: .6; }
    .name {
      border: 0; background: none; padding: 0; font-weight: 500; text-align: left; flex: 1; min-width: 0;
      overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
    }
    .temp { font-size: 13px; font-variant-numeric: tabular-nums; }
    .temp small { color: var(--secondary-text-color); }
    .note { flex-basis: 100%; font-size: 12px; color: var(--secondary-text-color); }
    .note.fault { display: flex; align-items: center; gap: 6px; color: var(--primary-text-color); --mdc-icon-size: 16px; }
    .note.fault ha-icon { color: var(--warning-color, #ffa600); flex: none; }
    @media (max-width: 600px) { .card { padding: 12px; } .head { flex-wrap: wrap; } }
  `]);k("preset-schedule-zone-card",st);var _e=5,ot=class extends _{constructor(){super(),this._all=!1}render(){let{hass:t,events:e}=this;if(!e?.length)return"";let{t:s,event:o}=$(t),r=this._all?e:e.slice(0,_e);return d`
      <ul>
        ${r.map(a=>d`
          <li class=${a.kind}>
            <ha-icon icon=${a.kind==="failed"?"mdi:alert":"mdi:check"}></ha-icon>
            <time datetime=${a.time}>${yt(t,a.time)}</time>
            <button class="name" @click=${()=>f(this,"hass-more-info",{entityId:a.entity_id})}>
              ${G(t,a.entity_id)}</button>
            <span>${o(a)}</span>
          </li>`)}
      </ul>
      ${e.length>_e?d`
        <button class="text" aria-expanded=${this._all} @click=${()=>{this._all=!this._all}}>
          ${this._all?s.log_less:s.log_more}</button>`:""}`}};g(ot,"properties",{hass:{attribute:!1},events:{attribute:!1},_all:{state:!0}}),g(ot,"styles",[y,b`
    :host { display: block; }
    ul { list-style: none; margin: 0; padding: 0; }
    li {
      display: grid; grid-template-columns: 20px 92px 140px 1fr; gap: 4px 10px; align-items: center;
      padding: 8px 0; font-size: 14px; --mdc-icon-size: 18px;
    }
    li + li { border-top: 1px solid var(--divider-color); }
    ha-icon { color: var(--success-color, #43a047); }
    .failed ha-icon { color: var(--warning-color, #ffa600); }
    time { color: var(--secondary-text-color); font-size: 13px; font-variant-numeric: tabular-nums; }
    .name {
      border: 0; background: none; padding: 0; font-weight: 500; text-align: left;
      overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
    }
    @media (max-width: 600px) {
      li { grid-template-columns: 20px auto 1fr; }
      li span { grid-column: 2 / -1; }
      .name { order: 0; }
    }
  `]);k("preset-schedule-fault-log",ot);var it=class extends _{firstUpdated(){this.renderRoot.querySelector("dialog").showModal();let e=this.querySelector("[autofocus]");e&&requestAnimationFrame(()=>e.focus())}disconnectedCallback(){super.disconnectedCallback(),this.renderRoot.querySelector("dialog")?.close()}render(){return d`
      <dialog aria-labelledby="title"
        @cancel=${t=>{t.preventDefault(),f(this,"closed")}}
        @pointerdown=${t=>{this._downOnBackdrop=t.target===t.currentTarget}}
        @click=${t=>this._downOnBackdrop&&t.target===t.currentTarget&&f(this,"closed")}>
        <div class="frame">
          <header>
            <h2 id="title">${this.heading}</h2>
            <button class="icon" aria-label=${this.closeLabel||"Close"} @click=${()=>f(this,"closed")}>
              <ha-icon icon="mdi:close"></ha-icon></button>
          </header>
          <div class="body"><slot></slot></div>
          <footer><slot name="footer"></slot></footer>
        </div>
      </dialog>`}};g(it,"properties",{heading:{},closeLabel:{attribute:!1}}),g(it,"styles",[y,b`
    dialog {
      /* A card colour that a theme made see-through is laid over the opaque page colour. */
      --ps-dialog-color: var(--ha-dialog-surface-background, var(--mdc-theme-surface, var(--card-background-color, white)));
      background: linear-gradient(var(--ps-dialog-color), var(--ps-dialog-color)), var(--primary-background-color, white);
      color: var(--primary-text-color);
      border: 1px solid var(--divider-color, transparent); border-radius: 16px; padding: 0;
      width: min(760px, calc(100vw - 32px)); max-width: none; max-height: calc(100dvh - 32px);
      box-shadow: 0 10px 40px rgba(0,0,0,.45); overflow: hidden;
      font-family: var(--ha-font-family-body, Roboto, sans-serif);
    }
    dialog::backdrop { background: rgba(0,0,0,.6); }
    .frame { display: flex; flex-direction: column; max-height: calc(100dvh - 34px); }
    header { display: flex; align-items: center; justify-content: space-between; padding: 12px 12px 0 24px; }
    h2 { font-size: 20px; font-weight: 500; margin: 0; }
    .body { padding: 8px 24px 16px; overflow: auto; }
    footer { display: flex; align-items: center; justify-content: flex-end; gap: 8px; padding: 12px 16px 16px; border-top: 1px solid var(--divider-color); }
    @media (max-width: 600px) {
      dialog { width: 100vw; max-height: 100dvh; height: 100dvh; border-radius: 0; border: 0; }
      .frame { max-height: 100dvh; height: 100%; }
      .body { padding: 8px 16px 16px; flex: 1; }
    }
  `]);k("preset-schedule-dialog",it);var at=class extends _{constructor(){super(),this._blocks=null,this._selected=0,this._dragging=null,this._copyTo=[]}willUpdate(){if(this._blocks||!this.params||!this.data)return;let{day:t,zoneId:e,segment:s=0}=this.params;this._blocks=e?z(this.data.zones.find(o=>o.id===e).week[t]):vt(this.data.boost.week[t]||[]),this._selected=Math.min(s,this._blocks.length-1)}get _isBoost(){return!this.params.zoneId}render(){if(!this._blocks)return"";let{t,preset:e}=$(this.hass),{day:s,zoneId:o}=this.params,r=E.indexOf(s),a=o?this.data.zones.find(h=>h.id===o)?.name:t.boost_window,n=this._blocks,c=n[this._selected]?this._selected:0,p=n[c],u=F(n,c),l=this._isBoost?["off","boost"]:V;return d`
      <preset-schedule-dialog .heading=${`${a} \xB7 ${t.days_long[r]}`} .closeLabel=${t.close}
        @closed=${()=>f(this,"closed")}>
        <p class="muted">${t.editor_hint}</p>
        <div class="scale">${jt()}</div>
        <div class="editor-bar">
          ${It(n,e,{selected:c,labels:!0,onPick:h=>{this._selected=h},onSplit:(h,m)=>this._splitAt(h,this._minuteAt(m.clientX))})}
          ${n.slice(1).map((h,m)=>d`
            <span class="handle ${this._dragging===m+1?"active":""}" role="slider" tabindex="0"
              aria-label="${t.start} ${e(h.preset)}" aria-valuemin="0" aria-valuemax=${1440}
              aria-valuenow=${h.start} aria-valuetext=${S(h.start)} style="left:${L(h.start)}"
              @pointerdown=${x=>this._drag(x,m+1)} @keydown=${x=>this._key(x,m+1)}>
              <span class="handle-time">${S(h.start)}</span></span>`)}
        </div>
        <div class="block-form">
          <label>${t.start}
            <input type="time" step="900" .value=${S(p.start)} ?disabled=${c===0}
              @change=${h=>this._setStart(c,h.target)}></label>
          <label>${t.end}<input type="time" .value=${S(u===1440?0:u)} disabled></label>
          <div class="preset-choice" role="radiogroup">
            ${l.map(h=>d`
              <button role="radio" aria-checked=${p.preset===h} class="choice p-${h} ${p.preset===h?"on":""}"
                @click=${()=>this._setPreset(c,h)}>${e(h)}</button>`)}
          </div>
          <div class="block-buttons">
            <button class="text" ?disabled=${u-p.start<30} @click=${()=>this._splitAt(c)}>
              <ha-icon icon="mdi:call-split"></ha-icon>${t.split}</button>
            <button class="text" ?disabled=${n.length<2} @click=${()=>this._remove(c)}>
              <ha-icon icon="mdi:delete-outline"></ha-icon>${t.remove}</button>
          </div>
        </div>
        <div class="copy">
          <span class="label">${t.copy_to}</span>
          <div class="day-chips">
            ${E.map((h,m)=>d`
              <button class="chip-toggle ${this._copyTo.includes(h)?"on":""}" aria-pressed=${this._copyTo.includes(h)}
                ?disabled=${h===s} @click=${()=>this._toggleCopy([h])}>${t.days[m]}</button>`)}
            <button class="text" @click=${()=>this._toggleCopy(E.slice(0,5))}>${t.weekdays}</button>
            <button class="text" @click=${()=>this._toggleCopy(E.slice(5))}>${t.weekend}</button>
            <button class="text" @click=${()=>this._toggleCopy(E)}>${t.all}</button>
          </div>
        </div>
        <button slot="footer" class="text" @click=${()=>f(this,"closed")}>${t.cancel}</button>
        <button slot="footer" class="primary" autofocus @click=${this._save}>${t.save}</button>
      </preset-schedule-dialog>`}_minuteAt(t){let e=this.renderRoot.querySelector(".editor-bar").getBoundingClientRect();return(t-e.left)/e.width*1440}_commit(t,e){this._blocks=xt(t);let s=this._blocks.findIndex(o=>o.start===e);this._selected=s>=0?s:Math.min(this._selected,this._blocks.length-1)}_clamp(t,e){let s=this._blocks[t-1];return Math.max(s.start+15,Math.min(F(this._blocks,t)-15,e))}_move(t,e){let s=z(this._blocks);s[t].start=this._clamp(t,e),this._blocks=s,this._selected=t}_setStart(t,e){let s=me(e.value);s===null||t===0||(this._move(t,$t(s)),this._commit(this._blocks,this._blocks[t].start),e.value=S(this._blocks[this._selected].start))}_setPreset(t,e){let s=z(this._blocks);s[t].preset=e,this._commit(s,s[t].start)}_splitAt(t,e){let s=this._blocks[t],o=F(this._blocks,t),r=Math.max(s.start+15,Math.min(o-15,$t(e??(s.start+o)/2)));if(r<=s.start||r>=o)return;let a=this._isBoost?s.preset==="boost"?"off":"boost":s.preset==="comfort"?"eco":"comfort",n=z(this._blocks);n.splice(t+1,0,{start:r,preset:a}),this._commit(n,r)}_remove(t){let e=z(this._blocks);e.splice(t,1),e.length&&(e[0].start=0),this._commit(e,t>0?e[t-1].start:0)}_drag(t,e){t.preventDefault();let s=t.currentTarget;s.setPointerCapture(t.pointerId),s.focus(),this._dragging=e,this._selected=e;let o=a=>{let n=this._clamp(e,$t(this._minuteAt(a.clientX)));n!==this._blocks[e].start&&this._move(e,n)},r=()=>{s.removeEventListener("pointermove",o),s.removeEventListener("pointerup",r),s.removeEventListener("pointercancel",r),this._dragging=null,this._commit(this._blocks,this._blocks[e].start)};s.addEventListener("pointermove",o),s.addEventListener("pointerup",r),s.addEventListener("pointercancel",r)}_key(t,e){let s={ArrowLeft:-15,ArrowDown:-15,ArrowRight:15,ArrowUp:15,PageDown:-60,PageUp:60}[t.key];s&&(t.preventDefault(),this._move(e,this._blocks[e].start+s))}_toggleCopy(t){let e=t.filter(o=>o!==this.params.day),s=e.every(o=>this._copyTo.includes(o));this._copyTo=s?this._copyTo.filter(o=>!e.includes(o)):[...new Set([...this._copyTo,...e])]}async _save(){let t=[this.params.day,...this._copyTo],e=xt(this._blocks);try{if(this._isBoost){let s=z(this.data.boost);for(let o of t)s.week[o]=fe(e);await A(this,this.hass,{type:`${w}/boost/save`,boost:s})}else{let s=z(this.data.zones.find(o=>o.id===this.params.zoneId));delete s.status;for(let o of t)s.week[o]=e;await A(this,this.hass,{type:`${w}/zone/save`,zone:s})}}catch{return}O(this,$(this.hass).t.saved),f(this,"closed")}};g(at,"properties",{hass:{attribute:!1},data:{attribute:!1},params:{attribute:!1},_blocks:{state:!0},_selected:{state:!0},_dragging:{state:!0},_copyTo:{state:!0}}),g(at,"styles",[y,P,Wt,b`
    .editor-bar {
      position: relative; height: 64px; border-radius: 10px; background: var(--secondary-background-color);
      margin: 4px 0 30px; touch-action: none; user-select: none;
    }
    .editor-bar .seg { cursor: pointer; display: flex; align-items: center; justify-content: center; overflow: hidden; }
    .editor-bar .seg:first-child { border-radius: 10px 0 0 10px; }
    .editor-bar .seg.selected { box-shadow: inset 0 0 0 3px var(--primary-text-color); z-index: 1; }
    .seg-label { display: flex; flex-direction: column; align-items: center; font-size: 13px; font-weight: 500; line-height: 1.2; pointer-events: none; }
    .seg-label small { font-weight: 400; font-size: 11px; }
    .handle {
      position: absolute; top: -6px; bottom: -6px; width: 24px; margin-left: -12px; z-index: 2; cursor: ew-resize;
      display: flex; justify-content: center; touch-action: none; outline: none;
    }
    .handle::before { content: ""; width: 4px; border-radius: 2px; background: var(--primary-text-color); }
    .handle.active::before, .handle:hover::before, .handle:focus-visible::before { background: var(--primary-color); width: 6px; }
    .handle-time {
      position: absolute; bottom: -22px; font-size: 11px; white-space: nowrap; background: var(--card-background-color, white);
      padding: 0 3px; border-radius: 4px; font-variant-numeric: tabular-nums;
    }
    .block-form { display: flex; flex-wrap: wrap; align-items: flex-end; gap: 12px 16px; }
    .preset-choice { display: flex; flex-wrap: wrap; gap: 6px; }
    .choice { border: 2px solid transparent; border-radius: 18px; padding: 0 14px; height: 36px; font-weight: 500; }
    .choice.on { border-color: var(--primary-text-color); }
    .block-buttons { display: flex; gap: 4px; }
    .copy { margin-top: 16px; }
    .day-chips { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; margin-top: 8px; }
    .chip-toggle {
      border: 1px solid var(--divider-color); background: none; border-radius: 16px; height: 32px; min-width: 44px;
      padding: 0 10px; font-size: 13px;
    }
    .chip-toggle.on { background: var(--primary-color); color: var(--text-primary-color, white); border-color: var(--primary-color); }
    @media (max-width: 600px) { .seg-label small { display: none; } }
  `]);k("preset-schedule-day-editor",at);var $e={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},xe=i=>(...t)=>({_$litDirective$:i,values:t}),wt=class{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,e,s){this._$Ct=t,this._$AM=e,this._$Ci=s}_$AS(t,e){return this.update(t,e)}update(t,e){return this.render(...e)}};var{I:Re}=ce,ve=i=>i;var ye=()=>document.createComment(""),q=(i,t,e)=>{let s=i._$AA.parentNode,o=t===void 0?i._$AB:t._$AA;if(e===void 0){let r=s.insertBefore(ye(),o),a=s.insertBefore(ye(),o);e=new Re(r,a,i,i.options)}else{let r=e._$AB.nextSibling,a=e._$AM,n=a!==i;if(n){let c;e._$AQ?.(i),e._$AM=i,e._$AP!==void 0&&(c=i._$AU)!==a._$AU&&e._$AP(c)}if(r!==o||n){let c=e._$AA;for(;c!==r;){let p=ve(c).nextSibling;ve(s).insertBefore(c,o),c=p}}}return e},B=(i,t,e=i)=>(i._$AI(t,e),i),Ie={},we=(i,t=Ie)=>i._$AH=t,ke=i=>i._$AH,kt=i=>{i._$AR(),i._$AA.remove()};var Ae=(i,t,e)=>{let s=new Map;for(let o=t;o<=e;o++)s.set(i[o],o);return s},ze=xe(class extends wt{constructor(i){if(super(i),i.type!==$e.CHILD)throw Error("repeat() can only be used in text expressions")}dt(i,t,e){let s;e===void 0?e=t:t!==void 0&&(s=t);let o=[],r=[],a=0;for(let n of i)o[a]=s?s(n,a):a,r[a]=e(n,a),a++;return{values:r,keys:o}}render(i,t,e){return this.dt(i,t,e).values}update(i,[t,e,s]){let o=ke(i),{values:r,keys:a}=this.dt(t,e,s);if(!Array.isArray(o))return this.ut=a,r;let n=this.ut??=[],c=[],p,u,l=0,h=o.length-1,m=0,x=r.length-1;for(;l<=h&&m<=x;)if(o[l]===null)l++;else if(o[h]===null)h--;else if(n[l]===a[m])c[m]=B(o[l],r[m]),l++,m++;else if(n[h]===a[x])c[x]=B(o[h],r[x]),h--,x--;else if(n[l]===a[x])c[x]=B(o[l],r[x]),q(i,c[x+1],o[l]),l++,x--;else if(n[h]===a[m])c[m]=B(o[h],r[m]),q(i,o[l],o[h]),h--,m++;else if(p===void 0&&(p=Ae(a,m,x),u=Ae(n,l,h)),p.has(n[l]))if(p.has(n[h])){let T=u.get(a[m]),zt=T!==void 0?o[T]:null;if(zt===null){let Zt=q(i,o[l]);B(Zt,r[m]),c[m]=Zt}else c[m]=B(zt,r[m]),q(i,o[l],zt),o[T]=null;m++}else kt(o[h]),h--;else kt(o[l]),l++;for(;m<=x;){let T=q(i,c[x+1]);B(T,r[m]),c[m++]=T}for(;l<=h;){let T=o[l++];T!==null&&kt(T)}return this.ut=a,we(i,c),N}});var At=({values:i,fallback:t={},preset:e,unit:s,onChange:o})=>d`
  <div class="form-grid temperatures">
    ${V.map(r=>d`<label>${e(r)} (${s})
      <input type="number" min="0" max="100" step="0.5" .value=${i[r]==null?"":String(i[r])}
        placeholder=${t[r]??""} @change=${a=>{let n={...i};a.target.value===""?delete n[r]:n[r]=Number(a.target.value),o(n)}}></label>`)}
  </div>`;var rt=class extends _{constructor(){super(),this._zone=null,this._search=""}willUpdate(){if(this._zone||!this.params||!this.data)return;let t=this.params.zoneId?this.data.zones.find(s=>s.id===this.params.zoneId):null,e=t?z(t):{};delete e.status,this._zone={icon:"mdi:home-thermometer",boost:!0,thermostats:[],enabled:!0,temperatures:{},...e,name:e.name||""}}render(){if(!this._zone)return"";let{hass:t}=this,{t:e,fmt:s,preset:o}=$(t),r=this._zone,a={};for(let l of this.data.zones)for(let h of l.thermostats)a[h]=l;let n=this._search.trim().toLowerCase(),c=Object.keys(t.states).filter(l=>l.startsWith("climate.")),p=new Set(c.flatMap(l=>Ht(t.states[l]))),u=c.filter(l=>r.thermostats.includes(l)||!p.has(l)&&((t.states[l].attributes.preset_modes||[]).length||Rt(t.states[l]))).map(l=>({id:l,name:G(t,l),virtual:Ut(t.states[l])})).filter(l=>!n||l.id.includes(n)||l.name.toLowerCase().includes(n)).sort((l,h)=>Number(r.thermostats.includes(h.id))-Number(r.thermostats.includes(l.id))||l.name.localeCompare(h.name));return d`
      <preset-schedule-dialog .heading=${r.id?e.edit_zone:e.add_zone} .closeLabel=${e.close}
        @closed=${()=>f(this,"closed")}>
        <div class="form-grid">
          <label>${e.name}<input type="text" autofocus .value=${r.name}
            @input=${l=>this._set({name:l.target.value})}></label>
          <label>${e.icon}
            <span class="with-icon"><ha-icon .icon=${r.icon}></ha-icon>
              <input type="text" .value=${r.icon} @input=${l=>this._set({icon:l.target.value})}></span></label>
        </div>
        ${W({checked:r.boost,label:e.boost_part,onChange:l=>this._set({boost:l})})}
        <h3>${e.thermostats}</h3>
        <input type="search" placeholder=${e.search} aria-label=${e.search} .value=${this._search}
          @input=${l=>{this._search=l.target.value}}>
        <div class="pick-list">
          ${ze(u,l=>l.id,l=>{let h=a[l.id]&&a[l.id].id!==r.id?a[l.id]:null;return d`<label class="pick ${h?"taken":""}">
              <input type="checkbox" .checked=${r.thermostats.includes(l.id)} ?disabled=${!!h}
                @change=${m=>this._pick(l.id,m.target.checked)}>
              <span>${l.name}</span><small>${l.id}${l.virtual?` \xB7 ${e.virtual}`:""}${h?` \xB7 ${s("in_zone",{zone:h.name})}`:""}</small></label>`})}
        </div>
        ${r.thermostats.some(l=>Ut(t.states[l]))?d`
          <h3>${e.temperatures}</h3>
          <p class="muted">${e.temperatures_zone_hint}</p>
          ${At({values:r.temperatures,fallback:this.data.settings.temperatures,preset:o,unit:t.config.unit_system.temperature,onChange:l=>this._set({temperatures:l})})}`:""}
        ${r.id?d`<button slot="footer" class="text danger" @click=${this._delete}>${e.delete_zone}</button>`:""}
        <span slot="footer" class="spacer"></span>
        <button slot="footer" class="text" @click=${()=>f(this,"closed")}>${e.cancel}</button>
        <button slot="footer" class="primary" ?disabled=${!r.name.trim()} @click=${this._save}>${e.save}</button>
      </preset-schedule-dialog>`}_set(t){this._zone={...this._zone,...t}}_pick(t,e){let s=this._zone.thermostats.filter(o=>o!==t);this._set({thermostats:e?[...s,t]:s})}async _save(){let t={...this._zone,name:this._zone.name.trim(),icon:this._zone.icon.trim()||"mdi:home-thermometer"};try{await A(this,this.hass,{type:`${w}/zone/save`,zone:t})}catch{return}O(this,$(this.hass).t.saved),f(this,"closed")}async _delete(){if(confirm($(this.hass).fmt("confirm_delete",{name:this._zone.name}))){try{await A(this,this.hass,{type:`${w}/zone/delete`,zone_id:this._zone.id})}catch{return}f(this,"closed")}}};g(rt,"properties",{hass:{attribute:!1},data:{attribute:!1},params:{attribute:!1},_zone:{state:!0},_search:{state:!0}}),g(rt,"styles",[y,P,b`
    .with-icon { display: flex; align-items: center; gap: 8px; }
    .with-icon input { flex: 1; }
  `]);k("preset-schedule-zone-editor",rt);var nt=class extends _{constructor(){super(),this._settings=null}willUpdate(){!this._settings&&this.data&&(this._settings=z(this.data.settings))}render(){if(!this._settings)return"";let{hass:t}=this,{t:e,preset:s}=$(t),o=this._settings,r=Object.keys(t.states).filter(n=>n.startsWith("person.")),a=(n,c,p)=>d`
      <label>${c}<input type="number" min=${p.min} max=${p.max} step=${p.step||1} .value=${String(o[n])}
        @change=${u=>this._set({[n]:Number(u.target.value)})}></label>`;return d`
      <preset-schedule-dialog .heading=${e.settings} .closeLabel=${e.close} @closed=${()=>f(this,"closed")}>
        <h3>${e.persons}</h3>
        <p class="muted">${e.persons_hint}</p>
        <div class="pick-list short">
          ${r.map(n=>d`<label class="pick">
            <input type="checkbox" .checked=${o.persons.includes(n)} @change=${c=>this._person(n,c.target.checked)}>
            <span>${t.states[n].attributes.friendly_name||n}</span>
            <small>${t.formatEntityState?.(t.states[n])??t.states[n].state}</small></label>`)}
        </div>
        <div class="form-grid">
          ${a("manual_minutes",e.manual_minutes,{min:5,max:1440,step:5})}
          <label>${e.away_preset}
            <select @change=${n=>this._set({away_preset:n.target.value})}>
              ${["eco","frost"].map(n=>d`<option value=${n} ?selected=${o.away_preset===n}>${s(n)}</option>`)}
            </select></label>
          ${a("away_delay_minutes",e.away_delay,{min:0,max:1440})}
          ${a("start_delay_seconds",e.start_delay,{min:0,max:3600,step:10})}
        </div>
        <h3>${e.temperatures}</h3>
        <p class="muted">${e.temperatures_hint}</p>
        ${At({values:o.temperatures,fallback:this.data.settings.temperatures,preset:s,unit:t.config.unit_system.temperature,onChange:n=>this._set({temperatures:n})})}
        <label class="inline check"><input type="checkbox" .checked=${o.repair}
          @change=${n=>this._set({repair:n.target.checked})}><span>${e.repair}</span></label>
        <p class="muted">${e.repair_hint}</p>
        <button slot="footer" class="text" @click=${()=>f(this,"closed")}>${e.cancel}</button>
        <button slot="footer" class="primary" autofocus @click=${this._save}>${e.save}</button>
      </preset-schedule-dialog>`}_set(t){this._settings={...this._settings,...t}}_person(t,e){let s=this._settings.persons.filter(o=>o!==t);this._set({persons:e?[...s,t]:s})}async _save(){try{await A(this,this.hass,{type:`${w}/settings/save`,settings:this._settings})}catch{return}O(this,$(this.hass).t.saved),f(this,"closed")}};g(nt,"properties",{hass:{attribute:!1},data:{attribute:!1},_settings:{state:!0}}),g(nt,"styles",[y,P,b`.check { color: var(--primary-text-color); font-size: 14px; gap: 10px; min-height: 40px; }`]);k("preset-schedule-settings-editor",nt);var lt=class extends _{constructor(){super(),this._rows=null,this._boostSchedule=""}willUpdate(){if(this._rows||!this.hass)return;let t=this.hass.states,e=Object.keys(t).filter(s=>s.startsWith("schedule.")).sort().map(s=>{let o=t[s].attributes.friendly_name||s;return{schedule:s,label:o,name:o.replace(/^(Heizplan|Heating schedule|Heating plan)\s+/i,""),pick:!1,boost:!0}});this._boostSchedule=e.find(s=>/boost/i.test(s.schedule))?.schedule||"";for(let s of e)s.pick=/heiz|heat/i.test(s.schedule)&&s.schedule!==this._boostSchedule;this._rows=e}render(){if(!this._rows)return"";let{t}=$(this.hass),e=this._picked();return d`
      <preset-schedule-dialog .heading=${t.import} .closeLabel=${t.close} @closed=${()=>f(this,"closed")}>
        <p class="muted">${t.import_intro}</p>
        <div class="import-list">
          ${this._rows.map((s,o)=>{let r=s.schedule===this._boostSchedule,a=s.pick&&!r;return d`
              <div class="import-row ${a?"":"off"}">
                <input type="checkbox" aria-label=${s.label} .checked=${a} ?disabled=${r}
                  @change=${n=>this._row(o,{pick:n.target.checked})}>
                <span class="source">${s.label}<small>${s.schedule}</small></span>
                <label>${t.zone_name}<input type="text" .value=${s.name} ?disabled=${!a}
                  @input=${n=>this._row(o,{name:n.target.value})}></label>
                <label class="inline"><input type="checkbox" .checked=${s.boost} ?disabled=${!a}
                  @change=${n=>this._row(o,{boost:n.target.checked})}>${t.preset.boost}</label>
              </div>`})}
        </div>
        <label>${t.boost_from}
          <select @change=${s=>{this._boostSchedule=s.target.value}}>
            <option value="" ?selected=${!this._boostSchedule}>${t.none}</option>
            ${this._rows.map(s=>d`
              <option value=${s.schedule} ?selected=${s.schedule===this._boostSchedule}>${s.label}</option>`)}
          </select></label>
        <button slot="footer" class="text" @click=${()=>f(this,"closed")}>${t.cancel}</button>
        <button slot="footer" class="primary" ?disabled=${!e.length&&!this._boostSchedule} @click=${this._save}>
          ${t.take_over}</button>
      </preset-schedule-dialog>`}_picked(){return this._rows.filter(t=>t.pick&&t.schedule!==this._boostSchedule)}_row(t,e){this._rows=this._rows.map((s,o)=>o===t?{...s,...e}:s)}async _save(){let t=this._picked().map(s=>({schedule:s.schedule,name:s.name.trim()||s.label,boost:s.boost})),e={type:`${w}/import`,zones:t};this._boostSchedule&&(e.boost_schedule=this._boostSchedule);try{await A(this,this.hass,e)}catch{return}O(this,$(this.hass).t.saved),f(this,"closed")}};g(lt,"properties",{hass:{attribute:!1},_rows:{state:!0},_boostSchedule:{state:!0}}),g(lt,"styles",[y,P,b`
    .import-list { display: flex; flex-direction: column; gap: 8px; margin-bottom: 16px; }
    .import-row {
      display: grid; grid-template-columns: 24px minmax(140px, 1fr) minmax(160px, 1fr) auto; align-items: center;
      gap: 12px; padding: 8px 12px; border-radius: 10px; background: var(--secondary-background-color);
    }
    .import-row.off .source { opacity: .6; }
    .source { display: flex; flex-direction: column; font-size: 14px; }
    .source small { color: var(--secondary-text-color); font-size: 12px; }
    @media (max-width: 600px) {
      .import-row { grid-template-columns: 24px 1fr; }
      .import-row label { grid-column: 2; }
    }
  `]);k("preset-schedule-import-editor",lt);var ct=class extends _{constructor(){super(),this._data=null,this._error=null,this._dialog=null,this._now=null,this._signature=""}connectedCallback(){super.connectedCallback(),this._subscribe(),this._clock=setInterval(()=>this._tick(),3e4)}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this._clock),this._unsubscribe()}_subscribe(){this._unsub||!this.hass||!this.isConnected||(this._unsub=this.hass.connection.subscribeMessage(t=>{this._data=t,this._error=null},{type:`${w}/subscribe`}),this._unsub.catch(t=>{this._unsub=null,this._error=t.message||String(t)}))}_unsubscribe(){this._unsub&&(this._unsub.then(t=>t()).catch(()=>{}),this._unsub=null)}_tick(){let t=ge(this.hass?.config?.time_zone);(t.day!==this._now?.day||t.minute!==this._now?.minute)&&(this._now=t)}shouldUpdate(t){if(!t.has("hass")||t.size>1||!this._data)return!0;let e=this._stateSignature();return e===this._signature?!1:(this._signature=e,!0)}_stateSignature(){let t=[...Object.keys(this._data.thermostats||{}),...this._data.settings?.persons||[]],e=Object.keys(this.hass.states).filter(s=>s.startsWith("climate.")||s.startsWith("schedule."));return[this.hass.language,this.hass.user?.is_admin,e.length,...t.map(s=>this.hass.states[s]?.last_updated||"")].join("|")}willUpdate(t){t.has("hass")&&(this._subscribe(),this._now||this._tick())}render(){let{hass:t}=this;if(!t)return"";let{t:e}=$(t);return d`
      <div class="toolbar">
        <ha-menu-button .hass=${t} .narrow=${this.narrow}></ha-menu-button>
        <div class="title">${e.title}</div>
      </div>
      <div class="content">${this._content()}</div>
      ${this._dialogTemplate()}`}_content(){let{hass:t,_data:e}=this,{t:s,preset:o}=$(t);if(this._error&&!e)return d`<div class="banner error">${this._error}</div>`;if(!e)return d`<div class="loading"></div>`;let r=!!t.user?.is_admin,a=e.presence;return d`
      ${e.active?"":d`<div class="banner">${s.dry_run}</div>`}
      ${e.active&&!e.ready?d`<div class="banner">${s.not_ready}</div>`:""}
      <section class="card">
        <div class="row">
          <div class="group">
            <span class="label">${s.presence}</span>
            <div class="segmented" role="radiogroup" aria-label=${s.presence}>
              ${["auto","home","away"].map(n=>d`
                <button role="radio" aria-checked=${a.mode===n} class=${a.mode===n?"on":""}
                  @click=${()=>this._ws({type:`${w}/presence/set`,mode:n})}>${s[n]}</button>`)}
            </div>
            <span class="chip ${a.away?"away":"home"}">
              <ha-icon icon=${a.away?"mdi:home-export-outline":"mdi:home-account"}></ha-icon>
              ${a.away?s.now_away:s.now_home}</span>
          </div>
          <div class="group">
            ${W({checked:e.boost.enabled,label:s.boost_window,onChange:(n,c)=>this._ws({type:`${w}/boost/enabled`,enabled:n},c)})}
            ${r?W({checked:e.active,label:s.control,onChange:(n,c)=>this._ws({type:`${w}/active/set`,active:n},c)}):""}
          </div>
        </div>
        ${r?d`
          <div class="actions">
            <button class="text" @click=${()=>this._open({kind:"zone"})}><ha-icon icon="mdi:plus"></ha-icon>${s.add_zone}</button>
            <button class="text" @click=${()=>this._open({kind:"import"})}><ha-icon icon="mdi:import"></ha-icon>${s.import}</button>
            <button class="text" @click=${()=>this._open({kind:"settings"})}><ha-icon icon="mdi:cog"></ha-icon>${s.settings}</button>
          </div>`:""}
      </section>
      <div class="legend">
        ${V.map(n=>d`<span><i class="swatch p-${n}"></i>${o(n)}</span>`)}
        <span><i class="swatch boost-stripe"></i>${s.boost_window}</span>
      </div>
      ${e.zones.length?e.zones.map(n=>d`
          <preset-schedule-zone-card .hass=${t} .zone=${n} .data=${e} .now=${this._now}
            @open-dialog=${c=>this._open(c.detail)}></preset-schedule-zone-card>`):d`<div class="card empty">${s.no_zones}</div>`}
      <section class="card ${e.boost.enabled?"":"disabled"}">
        <div class="head">
          <ha-icon class="icon-zone" icon="mdi:rocket-launch"></ha-icon>
          <div class="title-block"><h2>${s.boost_window}</h2><div class="sub">${s.boost_hint}</div></div>
        </div>
        <preset-schedule-week .hass=${t} .now=${this._now} ?editable=${r}
          .week=${Object.fromEntries(E.map(n=>[n,vt(e.boost.week[n]||[])]))}
          @edit-day=${n=>this._open({kind:"day",...n.detail})}></preset-schedule-week>
      </section>
      ${e.events?.length?d`
        <section class="card">
          <div class="head">
            <ha-icon class="icon-zone" icon="mdi:radiator-off"></ha-icon>
            <div class="title-block"><h2>${s.log}</h2><div class="sub">${s.log_hint}</div></div>
          </div>
          <preset-schedule-fault-log .hass=${t} .events=${e.events}></preset-schedule-fault-log>
        </section>`:""}`}_dialogTemplate(){let t=this._dialog;if(!t||!this._data)return"";let e=()=>{this._dialog=null};switch(t.kind){case"day":return d`<preset-schedule-day-editor .hass=${this.hass} .data=${this._data} .params=${t}
          @closed=${e}></preset-schedule-day-editor>`;case"zone":return d`<preset-schedule-zone-editor .hass=${this.hass} .data=${this._data} .params=${t}
          @closed=${e}></preset-schedule-zone-editor>`;case"settings":return d`<preset-schedule-settings-editor .hass=${this.hass} .data=${this._data}
          @closed=${e}></preset-schedule-settings-editor>`;case"import":return d`<preset-schedule-import-editor .hass=${this.hass} @closed=${e}></preset-schedule-import-editor>`;default:return""}}_open(t){this._dialog={...t}}async _ws(t,e){try{await A(this,this.hass,t)}catch{e&&(e.checked=!e.checked)}}};g(ct,"properties",{hass:{attribute:!1},narrow:{type:Boolean,reflect:!0},panel:{attribute:!1},_data:{state:!0},_error:{state:!0},_dialog:{state:!0},_now:{state:!0}}),g(ct,"styles",[he,y,b`
    :host {
      display: block; min-height: 100vh; background: var(--primary-background-color); color: var(--primary-text-color);
      font-family: var(--ha-font-family-body, Roboto, sans-serif);
    }
    .toolbar {
      display: flex; align-items: center; gap: 4px; height: var(--header-height, 56px); padding: 0 12px;
      background: var(--app-header-background-color, var(--primary-color)); color: var(--app-header-text-color, white);
      position: sticky; top: 0; z-index: 2;
    }
    .toolbar .title { font-size: 20px; margin-left: 4px; }
    :host(:not([narrow])) ha-menu-button { display: none; }
    .content { max-width: 1100px; margin: 0 auto; padding: 16px; display: flex; flex-direction: column; gap: 16px; }
    .card {
      background: var(--ha-card-background, var(--card-background-color, white));
      border-radius: var(--ps-radius); box-shadow: var(--ha-card-box-shadow, none);
      border: 1px solid var(--divider-color, rgba(0,0,0,.12)); padding: 16px;
    }
    .card.empty { color: var(--secondary-text-color); text-align: center; padding: 32px 16px; }
    .card.disabled preset-schedule-week { opacity: .5; }
    .banner {
      border-radius: var(--ps-radius); padding: 12px 16px;
      background: color-mix(in srgb, var(--warning-color, #ffa600) 16%, transparent);
      border: 1px solid color-mix(in srgb, var(--warning-color, #ffa600) 45%, transparent);
    }
    .banner.error { background: color-mix(in srgb, var(--error-color, #db4437) 14%, transparent); border-color: var(--error-color, #db4437); }
    .loading { height: 200px; }
    .row { display: flex; align-items: center; gap: 16px; justify-content: space-between; flex-wrap: wrap; }
    .actions {
      display: flex; flex-wrap: wrap; gap: 4px; margin-top: 12px; padding-top: 8px; border-top: 1px solid var(--divider-color);
    }
    .group { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; }
    .segmented { display: inline-flex; border: 1px solid var(--divider-color); border-radius: 20px; overflow: hidden; }
    .segmented button { border: 0; background: none; padding: 0 14px; height: 36px; font-size: 14px; }
    .segmented button + button { border-left: 1px solid var(--divider-color); }
    .segmented button.on {
      background: color-mix(in srgb, var(--primary-color) 18%, transparent); color: var(--primary-color); font-weight: 500;
    }
    .chip {
      display: inline-flex; align-items: center; gap: 6px; font-size: 13px; padding: 4px 10px; border-radius: 16px;
      background: var(--secondary-background-color); --mdc-icon-size: 16px;
    }
    .chip.away { background: color-mix(in srgb, var(--ps-eco) 30%, transparent); }
    .legend { display: flex; flex-wrap: wrap; gap: 16px; font-size: 13px; color: var(--secondary-text-color); padding: 0 4px; }
    .legend span { display: inline-flex; align-items: center; gap: 6px; }
    .swatch { display: inline-block; width: 14px; height: 14px; border-radius: 4px; }
    .head { display: flex; align-items: center; gap: 12px; margin-bottom: 12px; }
    .icon-zone { color: var(--state-icon-color, var(--secondary-text-color)); --mdc-icon-size: 28px; flex: none; }
    .title-block { flex: 1; min-width: 0; }
    h2 { margin: 0; font-size: 18px; font-weight: 500; }
    .sub { margin-top: 4px; font-size: 13px; color: var(--secondary-text-color); }
    @media (max-width: 600px) {
      .content { padding: 8px; gap: 12px; }
      .card { padding: 12px; }
    }
  `]);k("preset-schedule-panel",ct);
