var ae=Object.defineProperty;var re=(i,t,e)=>t in i?ae(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var g=(i,t,e)=>re(i,typeof t!="symbol"?t+"":t,e);var rt=globalThis,nt=rt.ShadowRoot&&(rt.ShadyCSS===void 0||rt.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,mt=Symbol(),Nt=new WeakMap,Z=class{constructor(t,e,s){if(this._$cssResult$=!0,s!==mt)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o,e=this.t;if(nt&&t===void 0){let s=e!==void 0&&e.length===1;s&&(t=Nt.get(e)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),s&&Nt.set(e,t))}return t}toString(){return this.cssText}},Ot=i=>new Z(typeof i=="string"?i:i+"",void 0,mt),b=(i,...t)=>{let e=i.length===1?i[0]:t.reduce((s,o,r)=>s+(a=>{if(a._$cssResult$===!0)return a.cssText;if(typeof a=="number")return a;throw Error("Value passed to 'css' function must be a 'css' function result: "+a+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(o)+i[r+1],i[0]);return new Z(e,i,mt)},Dt=(i,t)=>{if(nt)i.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of t){let s=document.createElement("style"),o=rt.litNonce;o!==void 0&&s.setAttribute("nonce",o),s.textContent=e.cssText,i.appendChild(s)}},gt=nt?i=>i:i=>i instanceof CSSStyleSheet?(t=>{let e="";for(let s of t.cssRules)e+=s.cssText;return Ot(e)})(i):i;var{is:ne,defineProperty:le,getOwnPropertyDescriptor:ce,getOwnPropertyNames:de,getOwnPropertySymbols:he,getPrototypeOf:pe}=Object,lt=globalThis,Lt=lt.trustedTypes,ue=Lt?Lt.emptyScript:"",me=lt.reactiveElementPolyfillSupport,F=(i,t)=>i,bt={toAttribute(i,t){switch(t){case Boolean:i=i?ue:null;break;case Object:case Array:i=i==null?i:JSON.stringify(i)}return i},fromAttribute(i,t){let e=i;switch(t){case Boolean:e=i!==null;break;case Number:e=i===null?null:Number(i);break;case Object:case Array:try{e=JSON.parse(i)}catch{e=null}}return e}},Ut=(i,t)=>!ne(i,t),Ht={attribute:!0,type:String,converter:bt,reflect:!1,useDefault:!1,hasChanged:Ut};Symbol.metadata??=Symbol("metadata"),lt.litPropertyMetadata??=new WeakMap;var E=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=Ht){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){let s=Symbol(),o=this.getPropertyDescriptor(t,s,e);o!==void 0&&le(this.prototype,t,o)}}static getPropertyDescriptor(t,e,s){let{get:o,set:r}=ce(this.prototype,t)??{get(){return this[e]},set(a){this[e]=a}};return{get:o,set(a){let l=o?.call(this);r?.call(this,a),this.requestUpdate(t,l,s)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??Ht}static _$Ei(){if(this.hasOwnProperty(F("elementProperties")))return;let t=pe(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(F("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(F("properties"))){let e=this.properties,s=[...de(e),...he(e)];for(let o of s)this.createProperty(o,e[o])}let t=this[Symbol.metadata];if(t!==null){let e=litPropertyMetadata.get(t);if(e!==void 0)for(let[s,o]of e)this.elementProperties.set(s,o)}this._$Eh=new Map;for(let[e,s]of this.elementProperties){let o=this._$Eu(e,s);o!==void 0&&this._$Eh.set(o,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){let e=[];if(Array.isArray(t)){let s=new Set(t.flat(1/0).reverse());for(let o of s)e.unshift(gt(o))}else t!==void 0&&e.push(gt(t));return e}static _$Eu(t,e){let s=e.attribute;return s===!1?void 0:typeof s=="string"?s:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){let t=new Map,e=this.constructor.elementProperties;for(let s of e.keys())this.hasOwnProperty(s)&&(t.set(s,this[s]),delete this[s]);t.size>0&&(this._$Ep=t)}createRenderRoot(){let t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Dt(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,s){this._$AK(t,s)}_$ET(t,e){let s=this.constructor.elementProperties.get(t),o=this.constructor._$Eu(t,s);if(o!==void 0&&s.reflect===!0){let r=(s.converter?.toAttribute!==void 0?s.converter:bt).toAttribute(e,s.type);this._$Em=t,r==null?this.removeAttribute(o):this.setAttribute(o,r),this._$Em=null}}_$AK(t,e){let s=this.constructor,o=s._$Eh.get(t);if(o!==void 0&&this._$Em!==o){let r=s.getPropertyOptions(o),a=typeof r.converter=="function"?{fromAttribute:r.converter}:r.converter?.fromAttribute!==void 0?r.converter:bt;this._$Em=o;let l=a.fromAttribute(e,r.type);this[o]=l??this._$Ej?.get(o)??l,this._$Em=null}}requestUpdate(t,e,s,o=!1,r){if(t!==void 0){let a=this.constructor;if(o===!1&&(r=this[t]),s??=a.getPropertyOptions(t),!((s.hasChanged??Ut)(r,e)||s.useDefault&&s.reflect&&r===this._$Ej?.get(t)&&!this.hasAttribute(a._$Eu(t,s))))return;this.C(t,e,s)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,e,{useDefault:s,reflect:o,wrapped:r},a){s&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,a??e??this[t]),r!==!0||a!==void 0)||(this._$AL.has(t)||(this.hasUpdated||s||(e=void 0),this._$AL.set(t,e)),o===!0&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[o,r]of this._$Ep)this[o]=r;this._$Ep=void 0}let s=this.constructor.elementProperties;if(s.size>0)for(let[o,r]of s){let{wrapped:a}=r,l=this[o];a!==!0||this._$AL.has(o)||l===void 0||this.C(o,void 0,r,l)}}let t=!1,e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(s=>s.hostUpdate?.()),this.update(e)):this._$EM()}catch(s){throw t=!1,this._$EM(),s}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(t){}firstUpdated(t){}};E.elementStyles=[],E.shadowRootOptions={mode:"open"},E[F("elementProperties")]=new Map,E[F("finalized")]=new Map,me?.({ReactiveElement:E}),(lt.reactiveElementVersions??=[]).push("2.1.2");var wt=globalThis,It=i=>i,ct=wt.trustedTypes,Pt=ct?ct.createPolicy("lit-html",{createHTML:i=>i}):void 0,Ft="$lit$",N=`lit$${Math.random().toFixed(9).slice(2)}$`,qt="?"+N,ge=`<${qt}>`,U=document,V=()=>U.createComment(""),G=i=>i===null||typeof i!="object"&&typeof i!="function",kt=Array.isArray,be=i=>kt(i)||typeof i?.[Symbol.iterator]=="function",ft=`[ 	
\f\r]`,q=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Rt=/-->/g,Bt=/>/g,L=RegExp(`>|${ft}(?:([^\\s"'>=/]+)(${ft}*=${ft}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),jt=/'/g,Wt=/"/g,Vt=/^(?:script|style|textarea|title)$/i,At=i=>(t,...e)=>({_$litType$:i,strings:t,values:e}),c=At(1),Ae=At(2),ze=At(3),I=Symbol.for("lit-noChange"),x=Symbol.for("lit-nothing"),Zt=new WeakMap,H=U.createTreeWalker(U,129);function Gt(i,t){if(!kt(i)||!i.hasOwnProperty("raw"))throw Error("invalid template strings array");return Pt!==void 0?Pt.createHTML(t):t}var fe=(i,t)=>{let e=i.length-1,s=[],o,r=t===2?"<svg>":t===3?"<math>":"",a=q;for(let l=0;l<e;l++){let n=i[l],d,h,u=-1,p=0;for(;p<n.length&&(a.lastIndex=p,h=a.exec(n),h!==null);)p=a.lastIndex,a===q?h[1]==="!--"?a=Rt:h[1]!==void 0?a=Bt:h[2]!==void 0?(Vt.test(h[2])&&(o=RegExp("</"+h[2],"g")),a=L):h[3]!==void 0&&(a=L):a===L?h[0]===">"?(a=o??q,u=-1):h[1]===void 0?u=-2:(u=a.lastIndex-h[2].length,d=h[1],a=h[3]===void 0?L:h[3]==='"'?Wt:jt):a===Wt||a===jt?a=L:a===Rt||a===Bt?a=q:(a=L,o=void 0);let w=a===L&&i[l+1].startsWith("/>")?" ":"";r+=a===q?n+ge:u>=0?(s.push(d),n.slice(0,u)+Ft+n.slice(u)+N+w):n+N+(u===-2?l:w)}return[Gt(i,r+(i[e]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),s]},K=class i{constructor({strings:t,_$litType$:e},s){let o;this.parts=[];let r=0,a=0,l=t.length-1,n=this.parts,[d,h]=fe(t,e);if(this.el=i.createElement(d,s),H.currentNode=this.el.content,e===2||e===3){let u=this.el.content.firstChild;u.replaceWith(...u.childNodes)}for(;(o=H.nextNode())!==null&&n.length<l;){if(o.nodeType===1){if(o.hasAttributes())for(let u of o.getAttributeNames())if(u.endsWith(Ft)){let p=h[a++],w=o.getAttribute(u).split(N),M=/([.?@])?(.*)/.exec(p);n.push({type:1,index:r,name:M[2],strings:w,ctor:M[1]==="."?xt:M[1]==="?"?$t:M[1]==="@"?vt:j}),o.removeAttribute(u)}else u.startsWith(N)&&(n.push({type:6,index:r}),o.removeAttribute(u));if(Vt.test(o.tagName)){let u=o.textContent.split(N),p=u.length-1;if(p>0){o.textContent=ct?ct.emptyScript:"";for(let w=0;w<p;w++)o.append(u[w],V()),H.nextNode(),n.push({type:2,index:++r});o.append(u[p],V())}}}else if(o.nodeType===8)if(o.data===qt)n.push({type:2,index:r});else{let u=-1;for(;(u=o.data.indexOf(N,u+1))!==-1;)n.push({type:7,index:r}),u+=N.length-1}r++}}static createElement(t,e){let s=U.createElement("template");return s.innerHTML=t,s}};function B(i,t,e=i,s){if(t===I)return t;let o=s!==void 0?e._$Co?.[s]:e._$Cl,r=G(t)?void 0:t._$litDirective$;return o?.constructor!==r&&(o?._$AO?.(!1),r===void 0?o=void 0:(o=new r(i),o._$AT(i,e,s)),s!==void 0?(e._$Co??=[])[s]=o:e._$Cl=o),o!==void 0&&(t=B(i,o._$AS(i,t.values),o,s)),t}var _t=class{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){let{el:{content:e},parts:s}=this._$AD,o=(t?.creationScope??U).importNode(e,!0);H.currentNode=o;let r=H.nextNode(),a=0,l=0,n=s[0];for(;n!==void 0;){if(a===n.index){let d;n.type===2?d=new Y(r,r.nextSibling,this,t):n.type===1?d=new n.ctor(r,n.name,n.strings,this,t):n.type===6&&(d=new yt(r,this,t)),this._$AV.push(d),n=s[++l]}a!==n?.index&&(r=H.nextNode(),a++)}return H.currentNode=U,o}p(t){let e=0;for(let s of this._$AV)s!==void 0&&(s.strings!==void 0?(s._$AI(t,s,e),e+=s.strings.length-2):s._$AI(t[e])),e++}},Y=class i{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,s,o){this.type=2,this._$AH=x,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=s,this.options=o,this._$Cv=o?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,e=this._$AM;return e!==void 0&&t?.nodeType===11&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=B(this,t,e),G(t)?t===x||t==null||t===""?(this._$AH!==x&&this._$AR(),this._$AH=x):t!==this._$AH&&t!==I&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):be(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==x&&G(this._$AH)?this._$AA.nextSibling.data=t:this.T(U.createTextNode(t)),this._$AH=t}$(t){let{values:e,_$litType$:s}=t,o=typeof s=="number"?this._$AC(t):(s.el===void 0&&(s.el=K.createElement(Gt(s.h,s.h[0]),this.options)),s);if(this._$AH?._$AD===o)this._$AH.p(e);else{let r=new _t(o,this),a=r.u(this.options);r.p(e),this.T(a),this._$AH=r}}_$AC(t){let e=Zt.get(t.strings);return e===void 0&&Zt.set(t.strings,e=new K(t)),e}k(t){kt(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,s,o=0;for(let r of t)o===e.length?e.push(s=new i(this.O(V()),this.O(V()),this,this.options)):s=e[o],s._$AI(r),o++;o<e.length&&(this._$AR(s&&s._$AB.nextSibling,o),e.length=o)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){let s=It(t).nextSibling;It(t).remove(),t=s}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}},j=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,s,o,r){this.type=1,this._$AH=x,this._$AN=void 0,this.element=t,this.name=e,this._$AM=o,this.options=r,s.length>2||s[0]!==""||s[1]!==""?(this._$AH=Array(s.length-1).fill(new String),this.strings=s):this._$AH=x}_$AI(t,e=this,s,o){let r=this.strings,a=!1;if(r===void 0)t=B(this,t,e,0),a=!G(t)||t!==this._$AH&&t!==I,a&&(this._$AH=t);else{let l=t,n,d;for(t=r[0],n=0;n<r.length-1;n++)d=B(this,l[s+n],e,n),d===I&&(d=this._$AH[n]),a||=!G(d)||d!==this._$AH[n],d===x?t=x:t!==x&&(t+=(d??"")+r[n+1]),this._$AH[n]=d}a&&!o&&this.j(t)}j(t){t===x?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},xt=class extends j{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===x?void 0:t}},$t=class extends j{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==x)}},vt=class extends j{constructor(t,e,s,o,r){super(t,e,s,o,r),this.type=5}_$AI(t,e=this){if((t=B(this,t,e,0)??x)===I)return;let s=this._$AH,o=t===x&&s!==x||t.capture!==s.capture||t.once!==s.once||t.passive!==s.passive,r=t!==x&&(s===x||o);o&&this.element.removeEventListener(this.name,this,s),r&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},yt=class{constructor(t,e,s){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=s}get _$AU(){return this._$AM._$AU}_$AI(t){B(this,t)}};var _e=wt.litHtmlPolyfillSupport;_e?.(K,Y),(wt.litHtmlVersions??=[]).push("3.3.3");var Kt=(i,t,e)=>{let s=e?.renderBefore??t,o=s._$litPart$;if(o===void 0){let r=e?.renderBefore??null;s._$litPart$=o=new Y(t.insertBefore(V(),r),r,void 0,e??{})}return o._$AI(i),o};var zt=globalThis,f=class extends E{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=Kt(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return I}};f._$litElement$=!0,f.finalized=!0,zt.litElementHydrateSupport?.({LitElement:f});var xe=zt.litElementPolyfillSupport;xe?.({LitElement:f});(zt.litElementVersions??=[]).push("4.2.2");var Yt=b`
  :host {
    --ps-frost: var(--preset-schedule-frost-color, #7cb4e3);
    --ps-eco: var(--preset-schedule-eco-color, #7cc47f);
    --ps-comfort: var(--preset-schedule-comfort-color, #f6ad55);
    --ps-boost: var(--preset-schedule-boost-color, #ef6b6b);
    --ps-off: var(--secondary-background-color, #e8e8e8);
    --ps-on-color: #1d1d1d;
    --ps-radius: var(--ha-card-border-radius, 12px);
  }
`,$=b`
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
`,O=b`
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
`,P=({checked:i,label:t="",ariaLabel:e="",onChange:s})=>c`
  <label class="toggle">
    <input type="checkbox" .checked=${!!i} aria-label=${e||t}
      @change=${o=>s(o.target.checked,o.target)}>
    <span class="track"><span class="thumb"></span></span>
    ${t?c`<span>${t}</span>`:""}
  </label>
`;var Xt={en:{title:"HArmony Heating",presence:"Presence",auto:"Automatic",home:"Home",away:"Away",now_home:"Now: home",now_away:"Now: away",boost_window:"Boost window",boost_hint:"Zones that take part run on boost at these times (eco and comfort blocks).",control:"Control thermostats",dry_run:"Dry run: nothing is set. The panel shows what would be set.",not_ready:"Waiting for the thermostats after start\u2026",settings:"Settings",add_zone:"Add zone",import:"Import schedule helpers",preset:{frost:"Frost",eco:"Eco",comfort:"Comfort",boost:"Boost",off:"Off",none:"Manual"},next:"from {time}: {preset}",resume:"Back to schedule",edit_zone:"Edit zone",manual_until:"manual until {time}",kept:"kept until back to schedule",unavailable:"unavailable",would_set:"would set {preset}",no_zones:"No zones yet. Add a zone or import the plans from schedule helpers.",no_thermostats:"No thermostats in this zone yet.",days:["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],days_long:["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],split:"Split",remove:"Remove",start:"Start",end:"End",copy_to:"Also apply to",weekdays:"Mon\u2013Fri",weekend:"Sat\u2013Sun",all:"All",save:"Save",cancel:"Cancel",close:"Close",delete_zone:"Delete zone",confirm_delete:"Delete zone {name}?",name:"Name",icon:"Icon",thermostats:"Thermostats",search:"Search",in_zone:"in {zone}",boost_part:"Takes part in the boost window",persons:"Persons for away",persons_hint:"Away when all selected persons are gone. Persons without location (unknown) do not count.",manual_minutes:"A manual change lasts (minutes)",away_preset:"Preset when away",away_delay:"Away only after (minutes)",start_delay:"Wait after Home Assistant starts (seconds)",import_intro:"Blocks become comfort, the time between them eco. If a zone with the same name exists, its plan is replaced. Thermostats are added in the zone afterwards.",boost_from:"Boost window from",none:"none",take_over:"Import",zone_name:"Zone name",editor_hint:"Drag the borders, double-click splits a block. Arrow keys move a selected border by 15 minutes.",day_hint:"Click a day to edit it",saved:"Saved",repair:"Repair heating faults",repair_hint:"Switches thermostats on again that a restart switched off, and off and on when the device does not heat for 5 minutes. When off, faults are only reported.",fault:{lost:"switched off by a restart",device_off:"device is off",setpoint:"device is set to {got}\xB0 instead of {want}\xB0",not_heating:"device does not heat, valve should be {want} % open"},log:"Heating faults",log_hint:"What was found and repaired.",log_more:"Show all",log_less:"Show less",event:{restored:"was off after a restart, switched on again",repaired:"{fault} \u2013 repaired",cleared:"{fault} \u2013 heats again by itself",failed:"{fault} \u2013 switching off and on did not help"}},de:{title:"HArmony Heating",presence:"Anwesenheit",auto:"Automatisch",home:"Zuhause",away:"Abwesend",now_home:"Gerade: zuhause",now_away:"Gerade: abwesend",boost_window:"Boost-Fenster",boost_hint:"Zonen mit Boost-Teilnahme laufen in diesen Zeiten auf Boost (Eco- und Komfort-Bl\xF6cke).",control:"Thermostate steuern",dry_run:"Probebetrieb: Es wird nichts gesetzt. Das Panel zeigt, was gesetzt w\xFCrde.",not_ready:"Warte nach dem Start auf die Thermostate \u2026",settings:"Einstellungen",add_zone:"Zone hinzuf\xFCgen",import:"Zeitplan-Helfer \xFCbernehmen",preset:{frost:"Frost",eco:"Eco",comfort:"Komfort",boost:"Boost",off:"Aus",none:"Manuell"},next:"ab {time}: {preset}",resume:"Zum Plan zur\xFCck",edit_zone:"Zone bearbeiten",manual_until:"manuell bis {time}",kept:"bleibt bis \u201EZum Plan zur\xFCck\u201C",unavailable:"nicht erreichbar",would_set:"w\xFCrde {preset} setzen",no_zones:"Noch keine Zonen. Lege eine Zone an oder \xFCbernimm die Pl\xE4ne aus Zeitplan-Helfern.",no_thermostats:"Diese Zone hat noch keine Thermostate.",days:["Mo","Di","Mi","Do","Fr","Sa","So"],days_long:["Montag","Dienstag","Mittwoch","Donnerstag","Freitag","Samstag","Sonntag"],split:"Teilen",remove:"Entfernen",start:"Beginn",end:"Ende",copy_to:"Auch \xFCbernehmen f\xFCr",weekdays:"Mo\u2013Fr",weekend:"Sa\u2013So",all:"Alle",save:"Speichern",cancel:"Abbrechen",close:"Schlie\xDFen",delete_zone:"Zone l\xF6schen",confirm_delete:"Zone {name} l\xF6schen?",name:"Name",icon:"Icon",thermostats:"Thermostate",search:"Suchen",in_zone:"in {zone}",boost_part:"Nimmt am Boost-Fenster teil",persons:"Personen f\xFCr die Abwesenheit",persons_hint:"Abwesend, wenn alle ausgew\xE4hlten Personen weg sind. Personen ohne Ortung (unbekannt) z\xE4hlen nicht.",manual_minutes:"Manuelle \xC4nderung gilt (Minuten)",away_preset:"Preset bei Abwesenheit",away_delay:"Abwesend erst nach (Minuten)",start_delay:"Nach dem HA-Start warten (Sekunden)",import_intro:"Bl\xF6cke werden zu Komfort, die Zeit dazwischen zu Eco. Gibt es schon eine Zone mit dem Namen, wird ihr Plan ersetzt. Thermostate tr\xE4gst du danach in der Zone ein.",boost_from:"Boost-Fenster aus",none:"keins",take_over:"\xDCbernehmen",zone_name:"Zonenname",editor_hint:"Grenzen ziehen, Doppelklick teilt einen Block. Pfeiltasten verschieben eine gew\xE4hlte Grenze um 15 Minuten.",day_hint:"Tag anklicken zum Bearbeiten",saved:"Gespeichert",repair:"Heizst\xF6rungen beheben",repair_hint:"Schaltet Thermostate wieder ein, die ein Neustart ausgeschaltet hat, und schaltet sie aus und wieder ein, wenn das Ger\xE4t 5 Minuten lang nicht heizt. Ohne Haken werden St\xF6rungen nur gemeldet.",fault:{lost:"nach einem Neustart aus",device_off:"Ger\xE4t ist aus",setpoint:"Ger\xE4t steht auf {got}\xB0 statt {want}\xB0",not_heating:"Ger\xE4t heizt nicht, Ventil soll {want} % offen sein"},log:"Heizst\xF6rungen",log_hint:"Was erkannt und behoben wurde.",log_more:"Alle anzeigen",log_less:"Weniger anzeigen",event:{restored:"war nach einem Neustart aus, wieder eingeschaltet",repaired:"{fault} \u2013 behoben",cleared:"{fault} \u2013 heizt von selbst wieder",failed:"{fault} \u2013 Aus- und Einschalten hat nicht geholfen"}}},_=i=>{let t=(i?.locale?.language||i?.language||"en").split("-")[0],e=Xt[t]||Xt.en,s=(a,l={})=>String(a).replace(/\{(\w+)\}/g,(n,d)=>l[d]??""),o=a=>a==null?"":Number(a).toLocaleString(t,{maximumFractionDigits:1}),r=a=>s(e.fault[a.reason]??a.reason,{want:o(a.want),got:o(a.got)});return{t:e,fmt:(a,l={})=>s(e[a]??a,l),fault:r,event:a=>s(e.event[a.kind]??a.kind,{fault:a.reason?r(a):""}),preset:a=>e.preset[a]||a||"\u2013"}};var v="preset_schedule",S=["mon","tue","wed","thu","fri","sat","sun"],dt=["frost","eco","comfort","boost"];var Jt=[0,3,6,9,12,15,18,21,24],z=i=>`${String(Math.floor(i/60)).padStart(2,"0")}:${String(i%60).padStart(2,"0")}`,Qt=i=>{let[t,e]=String(i).split(":").map(Number);return Number.isFinite(t)&&Number.isFinite(e)?t*60+e:null},ht=i=>Math.round(i/15)*15,A=i=>JSON.parse(JSON.stringify(i)),D=i=>`${i/1440*100}%`,R=(i,t)=>t+1<i.length?i[t+1].start:1440,pt=i=>{let t=new Map;for(let o of i)t.set(o.start,{...o});let e=[...t.values()].sort((o,r)=>o.start-r.start),s=[];for(let o of e)s.length&&s[s.length-1].preset===o.preset||s.push(o);return(!s.length||s[0].start!==0)&&s.unshift({start:0,preset:s[0]?.preset??"eco"}),s},ut=i=>{let t=[{start:0,preset:"off"}];for(let e of i)t.push({start:e.start,preset:"boost"}),e.end<1440&&t.push({start:e.end,preset:"off"});return pt(t)},te=i=>{let t=[];return i.forEach((e,s)=>{e.preset==="boost"&&t.push({start:e.start,end:R(i,s)})}),t},ee=i=>{let t=new Intl.DateTimeFormat("en-GB",{timeZone:i,weekday:"short",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(new Date),e=s=>t.find(o=>o.type===s)?.value;return{day:["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].indexOf(e("weekday")),minute:Number(e("hour"))*60+Number(e("minute"))}},St=(i,t)=>{if(!t)return"";let e=new Date(t),s=i?.config?.time_zone,o=i?.language||"en",r=e.toLocaleTimeString(o,{timeZone:s,hour:"2-digit",minute:"2-digit"}),a=l=>l.toLocaleDateString("en-CA",{timeZone:s});return a(e)===a(new Date)?r:`${e.toLocaleDateString(o,{timeZone:s,weekday:"short"})} ${r}`},se=(i,t)=>{let e=new Date(t),s=i?.config?.time_zone,o=i?.language||"en",r=e.toLocaleTimeString(o,{timeZone:s,hour:"2-digit",minute:"2-digit"}),a=l=>l.toLocaleDateString("en-CA",{timeZone:s});return a(e)===a(new Date)?r:`${e.toLocaleDateString(o,{timeZone:s,day:"2-digit",month:"2-digit"})} ${r}`},W=(i,t)=>{let e=i.entities?.[t],s=e?.device_id?i.devices?.[e.device_id]:null,o=e?.area_id||s?.area_id;return o&&i.areas?.[o]?i.areas[o].name:s?s.name_by_user||s.name:i.states[t]?.attributes.friendly_name||t},m=(i,t,e={})=>i.dispatchEvent(new CustomEvent(t,{detail:e,bubbles:!0,composed:!0})),C=(i,t)=>m(i,"hass-notification",{message:t}),k=async(i,t,e)=>{try{return await t.callWS(e)}catch(s){throw C(i,s.message||String(s)),s}},y=(i,t)=>{customElements.get(i)||customElements.define(i,t)};var Et=(i,t,{selected:e=-1,labels:s=!1,onPick:o=null,onSplit:r=null}={})=>i.map((a,l)=>{let n=R(i,l),d=t(a.preset),h=(n-a.start)/14.4>7;return c`<span class="seg p-${a.preset} ${l===e?"selected":""}" data-seg=${l}
      style="left:${D(a.start)};width:${D(n-a.start)}" title="${d} ${z(a.start)}–${z(n)}"
      @click=${o?()=>o(l):null}
      @dblclick=${r?u=>r(l,u):null}>${s&&h?c`<span class="seg-label">${d}<small>${z(a.start)}–${z(n)}</small></span>`:""}</span>`}),Ct=()=>c`${Jt.map(i=>c`<span style="left:${i/24*100}%">${i}</span>`)}`,Tt=b`
  .seg { position: absolute; top: 0; bottom: 0; border-right: 1px solid color-mix(in srgb, var(--card-background-color, white) 70%, transparent); }
  .scale { position: relative; height: 14px; font-size: 11px; color: var(--secondary-text-color); }
  .scale span { position: absolute; transform: translateX(-50%); }
  .scale span:first-child { transform: none; }
  .scale span:last-child { transform: translateX(-100%); }
`,X=class extends f{render(){let{t,preset:e}=_(this.hass),s=this.now||{day:-1,minute:0};return c`
      <div class="week" title=${this.editable?t.day_hint:""}>
        <div class="row"><span></span><div class="scale">${Ct()}</div></div>
        ${S.map((o,r)=>c`
          <div class="row">
            <span class="day ${r===s.day?"today":""}">${t.days[r]}</span>
            <button class="bar" ?disabled=${!this.editable} aria-label=${t.days_long[r]}
              @click=${a=>this._edit(o,a)}>
              ${Et(this.week?.[o]||[],e)}
              ${(this.boost?.[o]||[]).map(a=>c`
                <span class="boost-overlay boost-stripe" style="left:${D(a.start)};width:${D(a.end-a.start)}"></span>`)}
              ${r===s.day?c`<span class="now" style="left:${D(s.minute)}"></span>`:""}
            </button>
          </div>`)}
      </div>`}_edit(t,e){let s=e.composedPath().find(o=>o.dataset?.seg!==void 0);m(this,"edit-day",{day:t,segment:s?Number(s.dataset.seg):0})}};g(X,"properties",{hass:{attribute:!1},week:{attribute:!1},boost:{attribute:!1},now:{attribute:!1},editable:{type:Boolean}}),g(X,"styles",[$,Tt,b`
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
  `]);y("preset-schedule-week",X);var oe=i=>i.hold==="manual"||i.hold==="kept",J=class extends f{render(){let{hass:t,zone:e,data:s}=this,{t:o,fmt:r,preset:a}=_(t),l=!!t.user?.is_admin,n=e.status,d=e.thermostats.map(h=>s.thermostats[h]).filter(Boolean);return c`
      <section class="card ${e.enabled?"":"disabled"}">
        <div class="head">
          <ha-icon class="icon-zone" .icon=${e.icon}></ha-icon>
          <div class="title">
            <h2>${e.name}</h2>
            <div class="sub">
              <span class="badge p-${n.desired}">${a(n.desired)}</span>
              ${n.next_change?c`<span>${r("next",{time:St(t,n.next_change),preset:a(n.next_preset)})}</span>`:""}
            </div>
          </div>
          <div class="actions">
            ${d.some(oe)?c`
              <button class="text" @click=${()=>this._resume({zone_id:e.id})}>
                <ha-icon icon="mdi:calendar-sync"></ha-icon>${o.resume}</button>`:""}
            ${l?c`
              <button class="icon" title=${o.edit_zone} aria-label=${o.edit_zone}
                @click=${()=>m(this,"open-dialog",{kind:"zone",zoneId:e.id})}>
                <ha-icon icon="mdi:pencil"></ha-icon></button>`:""}
            ${P({checked:e.enabled,ariaLabel:e.name,onChange:(h,u)=>this._ws({type:`${v}/zone/enabled`,zone_id:e.id,enabled:h},u)})}
          </div>
        </div>
        <preset-schedule-week .hass=${t} .week=${e.week} .now=${this.now} ?editable=${l}
          .boost=${e.boost&&s.boost.enabled?s.boost.week:null}
          @edit-day=${h=>m(this,"open-dialog",{kind:"day",zoneId:e.id,...h.detail})}>
        </preset-schedule-week>
        <div class="thermostats">
          ${d.length?d.map(h=>this._thermostat(h)):c`<div class="muted">${o.no_thermostats}</div>`}
        </div>
      </section>`}_thermostat(t){let{hass:e}=this,{t:s,fmt:o,preset:r,fault:a}=_(e),l=e.states[t.entity_id]?.attributes||{},n=[];return t.available?t.hold==="manual"?n.push(t.until?o("manual_until",{time:St(e,t.until)}):s.preset.none):t.hold==="kept"&&n.push(s.kept):n.push(s.unavailable),t.would_set&&n.push(o("would_set",{preset:r(t.would_set)})),c`
      <div class="thermostat ${t.available?"":"unavailable"}">
        <button class="name" @click=${()=>m(this,"hass-more-info",{entityId:t.entity_id})}>
          ${W(e,t.entity_id)}</button>
        <span class="temp">${l.current_temperature!=null?`${l.current_temperature}\xB0`:""}${l.temperature!=null?c` <small>→ ${l.temperature}°</small>`:""}</span>
        <span class="badge p-${t.preset}">${r(t.preset)}</span>
        ${oe(t)?c`
          <button class="icon small" title=${s.resume} aria-label=${s.resume}
            @click=${()=>this._resume({entity_id:t.entity_id})}><ha-icon icon="mdi:calendar-sync"></ha-icon></button>`:""}
        ${t.fault?c`<span class="note fault"><ha-icon icon="mdi:alert"></ha-icon>${a(t.fault)}</span>`:""}
        ${n.length?c`<span class="note">${n.join(" \xB7 ")}</span>`:""}
      </div>`}_resume(t){this._ws({type:`${v}/resume`,...t})}async _ws(t,e){try{await k(this,this.hass,t)}catch{e&&(e.checked=!e.checked)}}};g(J,"properties",{hass:{attribute:!1},zone:{attribute:!1},data:{attribute:!1},now:{attribute:!1}}),g(J,"styles",[$,b`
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
  `]);y("preset-schedule-zone-card",J);var ie=5,Q=class extends f{constructor(){super(),this._all=!1}render(){let{hass:t,events:e}=this;if(!e?.length)return"";let{t:s,event:o}=_(t),r=this._all?e:e.slice(0,ie);return c`
      <ul>
        ${r.map(a=>c`
          <li class=${a.kind}>
            <ha-icon icon=${a.kind==="failed"?"mdi:alert":"mdi:check"}></ha-icon>
            <time datetime=${a.time}>${se(t,a.time)}</time>
            <button class="name" @click=${()=>m(this,"hass-more-info",{entityId:a.entity_id})}>
              ${W(t,a.entity_id)}</button>
            <span>${o(a)}</span>
          </li>`)}
      </ul>
      ${e.length>ie?c`
        <button class="text" aria-expanded=${this._all} @click=${()=>{this._all=!this._all}}>
          ${this._all?s.log_less:s.log_more}</button>`:""}`}};g(Q,"properties",{hass:{attribute:!1},events:{attribute:!1},_all:{state:!0}}),g(Q,"styles",[$,b`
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
  `]);y("preset-schedule-fault-log",Q);var tt=class extends f{firstUpdated(){this.renderRoot.querySelector("dialog").showModal();let e=this.querySelector("[autofocus]");e&&requestAnimationFrame(()=>e.focus())}disconnectedCallback(){super.disconnectedCallback(),this.renderRoot.querySelector("dialog")?.close()}render(){return c`
      <dialog aria-labelledby="title"
        @cancel=${t=>{t.preventDefault(),m(this,"closed")}}
        @pointerdown=${t=>{this._downOnBackdrop=t.target===t.currentTarget}}
        @click=${t=>this._downOnBackdrop&&t.target===t.currentTarget&&m(this,"closed")}>
        <div class="frame">
          <header>
            <h2 id="title">${this.heading}</h2>
            <button class="icon" aria-label=${this.closeLabel||"Close"} @click=${()=>m(this,"closed")}>
              <ha-icon icon="mdi:close"></ha-icon></button>
          </header>
          <div class="body"><slot></slot></div>
          <footer><slot name="footer"></slot></footer>
        </div>
      </dialog>`}};g(tt,"properties",{heading:{},closeLabel:{attribute:!1}}),g(tt,"styles",[$,b`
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
  `]);y("preset-schedule-dialog",tt);var et=class extends f{constructor(){super(),this._blocks=null,this._selected=0,this._dragging=null,this._copyTo=[]}willUpdate(){if(this._blocks||!this.params||!this.data)return;let{day:t,zoneId:e,segment:s=0}=this.params;this._blocks=e?A(this.data.zones.find(o=>o.id===e).week[t]):ut(this.data.boost.week[t]||[]),this._selected=Math.min(s,this._blocks.length-1)}get _isBoost(){return!this.params.zoneId}render(){if(!this._blocks)return"";let{t,preset:e}=_(this.hass),{day:s,zoneId:o}=this.params,r=S.indexOf(s),a=o?this.data.zones.find(p=>p.id===o)?.name:t.boost_window,l=this._blocks,n=l[this._selected]?this._selected:0,d=l[n],h=R(l,n),u=this._isBoost?["off","boost"]:dt;return c`
      <preset-schedule-dialog .heading=${`${a} \xB7 ${t.days_long[r]}`} .closeLabel=${t.close}
        @closed=${()=>m(this,"closed")}>
        <p class="muted">${t.editor_hint}</p>
        <div class="scale">${Ct()}</div>
        <div class="editor-bar">
          ${Et(l,e,{selected:n,labels:!0,onPick:p=>{this._selected=p},onSplit:(p,w)=>this._splitAt(p,this._minuteAt(w.clientX))})}
          ${l.slice(1).map((p,w)=>c`
            <span class="handle ${this._dragging===w+1?"active":""}" role="slider" tabindex="0"
              aria-label="${t.start} ${e(p.preset)}" aria-valuemin="0" aria-valuemax=${1440}
              aria-valuenow=${p.start} aria-valuetext=${z(p.start)} style="left:${D(p.start)}"
              @pointerdown=${M=>this._drag(M,w+1)} @keydown=${M=>this._key(M,w+1)}>
              <span class="handle-time">${z(p.start)}</span></span>`)}
        </div>
        <div class="block-form">
          <label>${t.start}
            <input type="time" step="900" .value=${z(d.start)} ?disabled=${n===0}
              @change=${p=>this._setStart(n,p.target)}></label>
          <label>${t.end}<input type="time" .value=${z(h===1440?0:h)} disabled></label>
          <div class="preset-choice" role="radiogroup">
            ${u.map(p=>c`
              <button role="radio" aria-checked=${d.preset===p} class="choice p-${p} ${d.preset===p?"on":""}"
                @click=${()=>this._setPreset(n,p)}>${e(p)}</button>`)}
          </div>
          <div class="block-buttons">
            <button class="text" ?disabled=${h-d.start<30} @click=${()=>this._splitAt(n)}>
              <ha-icon icon="mdi:call-split"></ha-icon>${t.split}</button>
            <button class="text" ?disabled=${l.length<2} @click=${()=>this._remove(n)}>
              <ha-icon icon="mdi:delete-outline"></ha-icon>${t.remove}</button>
          </div>
        </div>
        <div class="copy">
          <span class="label">${t.copy_to}</span>
          <div class="day-chips">
            ${S.map((p,w)=>c`
              <button class="chip-toggle ${this._copyTo.includes(p)?"on":""}" aria-pressed=${this._copyTo.includes(p)}
                ?disabled=${p===s} @click=${()=>this._toggleCopy([p])}>${t.days[w]}</button>`)}
            <button class="text" @click=${()=>this._toggleCopy(S.slice(0,5))}>${t.weekdays}</button>
            <button class="text" @click=${()=>this._toggleCopy(S.slice(5))}>${t.weekend}</button>
            <button class="text" @click=${()=>this._toggleCopy(S)}>${t.all}</button>
          </div>
        </div>
        <button slot="footer" class="text" @click=${()=>m(this,"closed")}>${t.cancel}</button>
        <button slot="footer" class="primary" autofocus @click=${this._save}>${t.save}</button>
      </preset-schedule-dialog>`}_minuteAt(t){let e=this.renderRoot.querySelector(".editor-bar").getBoundingClientRect();return(t-e.left)/e.width*1440}_commit(t,e){this._blocks=pt(t);let s=this._blocks.findIndex(o=>o.start===e);this._selected=s>=0?s:Math.min(this._selected,this._blocks.length-1)}_clamp(t,e){let s=this._blocks[t-1];return Math.max(s.start+15,Math.min(R(this._blocks,t)-15,e))}_move(t,e){let s=A(this._blocks);s[t].start=this._clamp(t,e),this._blocks=s,this._selected=t}_setStart(t,e){let s=Qt(e.value);s===null||t===0||(this._move(t,ht(s)),this._commit(this._blocks,this._blocks[t].start),e.value=z(this._blocks[this._selected].start))}_setPreset(t,e){let s=A(this._blocks);s[t].preset=e,this._commit(s,s[t].start)}_splitAt(t,e){let s=this._blocks[t],o=R(this._blocks,t),r=Math.max(s.start+15,Math.min(o-15,ht(e??(s.start+o)/2)));if(r<=s.start||r>=o)return;let a=this._isBoost?s.preset==="boost"?"off":"boost":s.preset==="comfort"?"eco":"comfort",l=A(this._blocks);l.splice(t+1,0,{start:r,preset:a}),this._commit(l,r)}_remove(t){let e=A(this._blocks);e.splice(t,1),e.length&&(e[0].start=0),this._commit(e,t>0?e[t-1].start:0)}_drag(t,e){t.preventDefault();let s=t.currentTarget;s.setPointerCapture(t.pointerId),s.focus(),this._dragging=e,this._selected=e;let o=a=>{let l=this._clamp(e,ht(this._minuteAt(a.clientX)));l!==this._blocks[e].start&&this._move(e,l)},r=()=>{s.removeEventListener("pointermove",o),s.removeEventListener("pointerup",r),s.removeEventListener("pointercancel",r),this._dragging=null,this._commit(this._blocks,this._blocks[e].start)};s.addEventListener("pointermove",o),s.addEventListener("pointerup",r),s.addEventListener("pointercancel",r)}_key(t,e){let s={ArrowLeft:-15,ArrowDown:-15,ArrowRight:15,ArrowUp:15,PageDown:-60,PageUp:60}[t.key];s&&(t.preventDefault(),this._move(e,this._blocks[e].start+s))}_toggleCopy(t){let e=t.filter(o=>o!==this.params.day),s=e.every(o=>this._copyTo.includes(o));this._copyTo=s?this._copyTo.filter(o=>!e.includes(o)):[...new Set([...this._copyTo,...e])]}async _save(){let t=[this.params.day,...this._copyTo],e=pt(this._blocks);try{if(this._isBoost){let s=A(this.data.boost);for(let o of t)s.week[o]=te(e);await k(this,this.hass,{type:`${v}/boost/save`,boost:s})}else{let s=A(this.data.zones.find(o=>o.id===this.params.zoneId));delete s.status;for(let o of t)s.week[o]=e;await k(this,this.hass,{type:`${v}/zone/save`,zone:s})}}catch{return}C(this,_(this.hass).t.saved),m(this,"closed")}};g(et,"properties",{hass:{attribute:!1},data:{attribute:!1},params:{attribute:!1},_blocks:{state:!0},_selected:{state:!0},_dragging:{state:!0},_copyTo:{state:!0}}),g(et,"styles",[$,O,Tt,b`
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
  `]);y("preset-schedule-day-editor",et);var st=class extends f{constructor(){super(),this._zone=null,this._search=""}willUpdate(){if(this._zone||!this.params||!this.data)return;let t=this.params.zoneId?this.data.zones.find(s=>s.id===this.params.zoneId):null,e=t?A(t):{};delete e.status,this._zone={icon:"mdi:home-thermometer",boost:!0,thermostats:[],enabled:!0,...e,name:e.name||""}}render(){if(!this._zone)return"";let{hass:t}=this,{t:e,fmt:s}=_(t),o=this._zone,r={};for(let n of this.data.zones)for(let d of n.thermostats)r[d]=n;let a=this._search.trim().toLowerCase(),l=Object.keys(t.states).filter(n=>n.startsWith("climate.")&&(t.states[n].attributes.preset_modes||[]).length).map(n=>({id:n,name:W(t,n)})).filter(n=>!a||n.id.includes(a)||n.name.toLowerCase().includes(a)).sort((n,d)=>Number(o.thermostats.includes(d.id))-Number(o.thermostats.includes(n.id))||n.name.localeCompare(d.name));return c`
      <preset-schedule-dialog .heading=${o.id?e.edit_zone:e.add_zone} .closeLabel=${e.close}
        @closed=${()=>m(this,"closed")}>
        <div class="form-grid">
          <label>${e.name}<input type="text" autofocus .value=${o.name}
            @input=${n=>this._set({name:n.target.value})}></label>
          <label>${e.icon}
            <span class="with-icon"><ha-icon .icon=${o.icon}></ha-icon>
              <input type="text" .value=${o.icon} @input=${n=>this._set({icon:n.target.value})}></span></label>
        </div>
        ${P({checked:o.boost,label:e.boost_part,onChange:n=>this._set({boost:n})})}
        <h3>${e.thermostats}</h3>
        <input type="search" placeholder=${e.search} aria-label=${e.search} .value=${this._search}
          @input=${n=>{this._search=n.target.value}}>
        <div class="pick-list">
          ${l.map(n=>{let d=r[n.id]&&r[n.id].id!==o.id?r[n.id]:null;return c`<label class="pick ${d?"taken":""}">
              <input type="checkbox" .checked=${o.thermostats.includes(n.id)} ?disabled=${!!d}
                @change=${h=>this._pick(n.id,h.target.checked)}>
              <span>${n.name}</span><small>${n.id}${d?` \xB7 ${s("in_zone",{zone:d.name})}`:""}</small></label>`})}
        </div>
        ${o.id?c`<button slot="footer" class="text danger" @click=${this._delete}>${e.delete_zone}</button>`:""}
        <span slot="footer" class="spacer"></span>
        <button slot="footer" class="text" @click=${()=>m(this,"closed")}>${e.cancel}</button>
        <button slot="footer" class="primary" ?disabled=${!o.name.trim()} @click=${this._save}>${e.save}</button>
      </preset-schedule-dialog>`}_set(t){this._zone={...this._zone,...t}}_pick(t,e){let s=this._zone.thermostats.filter(o=>o!==t);this._set({thermostats:e?[...s,t]:s})}async _save(){let t={...this._zone,name:this._zone.name.trim(),icon:this._zone.icon.trim()||"mdi:home-thermometer"};try{await k(this,this.hass,{type:`${v}/zone/save`,zone:t})}catch{return}C(this,_(this.hass).t.saved),m(this,"closed")}async _delete(){if(confirm(_(this.hass).fmt("confirm_delete",{name:this._zone.name}))){try{await k(this,this.hass,{type:`${v}/zone/delete`,zone_id:this._zone.id})}catch{return}m(this,"closed")}}};g(st,"properties",{hass:{attribute:!1},data:{attribute:!1},params:{attribute:!1},_zone:{state:!0},_search:{state:!0}}),g(st,"styles",[$,O,b`
    .with-icon { display: flex; align-items: center; gap: 8px; }
    .with-icon input { flex: 1; }
  `]);y("preset-schedule-zone-editor",st);var ot=class extends f{constructor(){super(),this._settings=null}willUpdate(){!this._settings&&this.data&&(this._settings=A(this.data.settings))}render(){if(!this._settings)return"";let{hass:t}=this,{t:e,preset:s}=_(t),o=this._settings,r=Object.keys(t.states).filter(l=>l.startsWith("person.")),a=(l,n,d)=>c`
      <label>${n}<input type="number" min=${d.min} max=${d.max} step=${d.step||1} .value=${String(o[l])}
        @change=${h=>this._set({[l]:Number(h.target.value)})}></label>`;return c`
      <preset-schedule-dialog .heading=${e.settings} .closeLabel=${e.close} @closed=${()=>m(this,"closed")}>
        <h3>${e.persons}</h3>
        <p class="muted">${e.persons_hint}</p>
        <div class="pick-list short">
          ${r.map(l=>c`<label class="pick">
            <input type="checkbox" .checked=${o.persons.includes(l)} @change=${n=>this._person(l,n.target.checked)}>
            <span>${t.states[l].attributes.friendly_name||l}</span>
            <small>${t.formatEntityState?.(t.states[l])??t.states[l].state}</small></label>`)}
        </div>
        <div class="form-grid">
          ${a("manual_minutes",e.manual_minutes,{min:5,max:1440,step:5})}
          <label>${e.away_preset}
            <select @change=${l=>this._set({away_preset:l.target.value})}>
              ${["eco","frost"].map(l=>c`<option value=${l} ?selected=${o.away_preset===l}>${s(l)}</option>`)}
            </select></label>
          ${a("away_delay_minutes",e.away_delay,{min:0,max:1440})}
          ${a("start_delay_seconds",e.start_delay,{min:0,max:3600,step:10})}
        </div>
        <label class="inline check"><input type="checkbox" .checked=${o.repair}
          @change=${l=>this._set({repair:l.target.checked})}><span>${e.repair}</span></label>
        <p class="muted">${e.repair_hint}</p>
        <button slot="footer" class="text" @click=${()=>m(this,"closed")}>${e.cancel}</button>
        <button slot="footer" class="primary" autofocus @click=${this._save}>${e.save}</button>
      </preset-schedule-dialog>`}_set(t){this._settings={...this._settings,...t}}_person(t,e){let s=this._settings.persons.filter(o=>o!==t);this._set({persons:e?[...s,t]:s})}async _save(){try{await k(this,this.hass,{type:`${v}/settings/save`,settings:this._settings})}catch{return}C(this,_(this.hass).t.saved),m(this,"closed")}};g(ot,"properties",{hass:{attribute:!1},data:{attribute:!1},_settings:{state:!0}}),g(ot,"styles",[$,O,b`.check { color: var(--primary-text-color); font-size: 14px; gap: 10px; min-height: 40px; }`]);y("preset-schedule-settings-editor",ot);var it=class extends f{constructor(){super(),this._rows=null,this._boostSchedule=""}willUpdate(){if(this._rows||!this.hass)return;let t=this.hass.states,e=Object.keys(t).filter(s=>s.startsWith("schedule.")).sort().map(s=>{let o=t[s].attributes.friendly_name||s;return{schedule:s,label:o,name:o.replace(/^(Heizplan|Heating schedule|Heating plan)\s+/i,""),pick:!1,boost:!0}});this._boostSchedule=e.find(s=>/boost/i.test(s.schedule))?.schedule||"";for(let s of e)s.pick=/heiz|heat/i.test(s.schedule)&&s.schedule!==this._boostSchedule;this._rows=e}render(){if(!this._rows)return"";let{t}=_(this.hass),e=this._picked();return c`
      <preset-schedule-dialog .heading=${t.import} .closeLabel=${t.close} @closed=${()=>m(this,"closed")}>
        <p class="muted">${t.import_intro}</p>
        <div class="import-list">
          ${this._rows.map((s,o)=>{let r=s.schedule===this._boostSchedule,a=s.pick&&!r;return c`
              <div class="import-row ${a?"":"off"}">
                <input type="checkbox" aria-label=${s.label} .checked=${a} ?disabled=${r}
                  @change=${l=>this._row(o,{pick:l.target.checked})}>
                <span class="source">${s.label}<small>${s.schedule}</small></span>
                <label>${t.zone_name}<input type="text" .value=${s.name} ?disabled=${!a}
                  @input=${l=>this._row(o,{name:l.target.value})}></label>
                <label class="inline"><input type="checkbox" .checked=${s.boost} ?disabled=${!a}
                  @change=${l=>this._row(o,{boost:l.target.checked})}>${t.preset.boost}</label>
              </div>`})}
        </div>
        <label>${t.boost_from}
          <select @change=${s=>{this._boostSchedule=s.target.value}}>
            <option value="" ?selected=${!this._boostSchedule}>${t.none}</option>
            ${this._rows.map(s=>c`
              <option value=${s.schedule} ?selected=${s.schedule===this._boostSchedule}>${s.label}</option>`)}
          </select></label>
        <button slot="footer" class="text" @click=${()=>m(this,"closed")}>${t.cancel}</button>
        <button slot="footer" class="primary" ?disabled=${!e.length&&!this._boostSchedule} @click=${this._save}>
          ${t.take_over}</button>
      </preset-schedule-dialog>`}_picked(){return this._rows.filter(t=>t.pick&&t.schedule!==this._boostSchedule)}_row(t,e){this._rows=this._rows.map((s,o)=>o===t?{...s,...e}:s)}async _save(){let t=this._picked().map(s=>({schedule:s.schedule,name:s.name.trim()||s.label,boost:s.boost})),e={type:`${v}/import`,zones:t};this._boostSchedule&&(e.boost_schedule=this._boostSchedule);try{await k(this,this.hass,e)}catch{return}C(this,_(this.hass).t.saved),m(this,"closed")}};g(it,"properties",{hass:{attribute:!1},_rows:{state:!0},_boostSchedule:{state:!0}}),g(it,"styles",[$,O,b`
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
  `]);y("preset-schedule-import-editor",it);var at=class extends f{constructor(){super(),this._data=null,this._error=null,this._dialog=null,this._now=null,this._signature=""}connectedCallback(){super.connectedCallback(),this._subscribe(),this._clock=setInterval(()=>this._tick(),3e4)}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this._clock),this._unsubscribe()}_subscribe(){this._unsub||!this.hass||!this.isConnected||(this._unsub=this.hass.connection.subscribeMessage(t=>{this._data=t,this._error=null},{type:`${v}/subscribe`}),this._unsub.catch(t=>{this._unsub=null,this._error=t.message||String(t)}))}_unsubscribe(){this._unsub&&(this._unsub.then(t=>t()).catch(()=>{}),this._unsub=null)}_tick(){let t=ee(this.hass?.config?.time_zone);(t.day!==this._now?.day||t.minute!==this._now?.minute)&&(this._now=t)}shouldUpdate(t){if(!t.has("hass")||t.size>1||!this._data)return!0;let e=this._stateSignature();return e===this._signature?!1:(this._signature=e,!0)}_stateSignature(){let t=[...Object.keys(this._data.thermostats||{}),...this._data.settings?.persons||[]],e=Object.keys(this.hass.states).filter(s=>s.startsWith("climate.")||s.startsWith("schedule."));return[this.hass.language,this.hass.user?.is_admin,e.length,...t.map(s=>this.hass.states[s]?.last_updated||"")].join("|")}willUpdate(t){t.has("hass")&&(this._subscribe(),this._now||this._tick())}render(){let{hass:t}=this;if(!t)return"";let{t:e}=_(t);return c`
      <div class="toolbar">
        <ha-menu-button .hass=${t} .narrow=${this.narrow}></ha-menu-button>
        <div class="title">${e.title}</div>
      </div>
      <div class="content">${this._content()}</div>
      ${this._dialogTemplate()}`}_content(){let{hass:t,_data:e}=this,{t:s,preset:o}=_(t);if(this._error&&!e)return c`<div class="banner error">${this._error}</div>`;if(!e)return c`<div class="loading"></div>`;let r=!!t.user?.is_admin,a=e.presence;return c`
      ${e.active?"":c`<div class="banner">${s.dry_run}</div>`}
      ${e.active&&!e.ready?c`<div class="banner">${s.not_ready}</div>`:""}
      <section class="card">
        <div class="row">
          <div class="group">
            <span class="label">${s.presence}</span>
            <div class="segmented" role="radiogroup" aria-label=${s.presence}>
              ${["auto","home","away"].map(l=>c`
                <button role="radio" aria-checked=${a.mode===l} class=${a.mode===l?"on":""}
                  @click=${()=>this._ws({type:`${v}/presence/set`,mode:l})}>${s[l]}</button>`)}
            </div>
            <span class="chip ${a.away?"away":"home"}">
              <ha-icon icon=${a.away?"mdi:home-export-outline":"mdi:home-account"}></ha-icon>
              ${a.away?s.now_away:s.now_home}</span>
          </div>
          <div class="group">
            ${P({checked:e.boost.enabled,label:s.boost_window,onChange:(l,n)=>this._ws({type:`${v}/boost/enabled`,enabled:l},n)})}
            ${r?P({checked:e.active,label:s.control,onChange:(l,n)=>this._ws({type:`${v}/active/set`,active:l},n)}):""}
          </div>
        </div>
        ${r?c`
          <div class="actions">
            <button class="text" @click=${()=>this._open({kind:"zone"})}><ha-icon icon="mdi:plus"></ha-icon>${s.add_zone}</button>
            <button class="text" @click=${()=>this._open({kind:"import"})}><ha-icon icon="mdi:import"></ha-icon>${s.import}</button>
            <button class="text" @click=${()=>this._open({kind:"settings"})}><ha-icon icon="mdi:cog"></ha-icon>${s.settings}</button>
          </div>`:""}
      </section>
      <div class="legend">
        ${dt.map(l=>c`<span><i class="swatch p-${l}"></i>${o(l)}</span>`)}
        <span><i class="swatch boost-stripe"></i>${s.boost_window}</span>
      </div>
      ${e.zones.length?e.zones.map(l=>c`
          <preset-schedule-zone-card .hass=${t} .zone=${l} .data=${e} .now=${this._now}
            @open-dialog=${n=>this._open(n.detail)}></preset-schedule-zone-card>`):c`<div class="card empty">${s.no_zones}</div>`}
      <section class="card ${e.boost.enabled?"":"disabled"}">
        <div class="head">
          <ha-icon class="icon-zone" icon="mdi:rocket-launch"></ha-icon>
          <div class="title-block"><h2>${s.boost_window}</h2><div class="sub">${s.boost_hint}</div></div>
        </div>
        <preset-schedule-week .hass=${t} .now=${this._now} ?editable=${r}
          .week=${Object.fromEntries(S.map(l=>[l,ut(e.boost.week[l]||[])]))}
          @edit-day=${l=>this._open({kind:"day",...l.detail})}></preset-schedule-week>
      </section>
      ${e.events?.length?c`
        <section class="card">
          <div class="head">
            <ha-icon class="icon-zone" icon="mdi:radiator-off"></ha-icon>
            <div class="title-block"><h2>${s.log}</h2><div class="sub">${s.log_hint}</div></div>
          </div>
          <preset-schedule-fault-log .hass=${t} .events=${e.events}></preset-schedule-fault-log>
        </section>`:""}`}_dialogTemplate(){let t=this._dialog;if(!t||!this._data)return"";let e=()=>{this._dialog=null};switch(t.kind){case"day":return c`<preset-schedule-day-editor .hass=${this.hass} .data=${this._data} .params=${t}
          @closed=${e}></preset-schedule-day-editor>`;case"zone":return c`<preset-schedule-zone-editor .hass=${this.hass} .data=${this._data} .params=${t}
          @closed=${e}></preset-schedule-zone-editor>`;case"settings":return c`<preset-schedule-settings-editor .hass=${this.hass} .data=${this._data}
          @closed=${e}></preset-schedule-settings-editor>`;case"import":return c`<preset-schedule-import-editor .hass=${this.hass} @closed=${e}></preset-schedule-import-editor>`;default:return""}}_open(t){this._dialog={...t}}async _ws(t,e){try{await k(this,this.hass,t)}catch{e&&(e.checked=!e.checked)}}};g(at,"properties",{hass:{attribute:!1},narrow:{type:Boolean,reflect:!0},panel:{attribute:!1},_data:{state:!0},_error:{state:!0},_dialog:{state:!0},_now:{state:!0}}),g(at,"styles",[Yt,$,b`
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
  `]);y("preset-schedule-panel",at);
