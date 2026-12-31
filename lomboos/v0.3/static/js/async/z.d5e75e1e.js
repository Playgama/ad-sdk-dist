"use strict";(self.rspackChunkplaygama_ads=self.rspackChunkplaygama_ads||[]).push([["z"],{q2(e,t,i){var r=i("Hn"),s=i("DD");i.d(t,{},{X:function(e){let t,{adContainerId:i,adRootElementId:n}=e,o=(0,s.x)(["container","closeButton","indicator"]),a=document.createElement("div"),d=a.attachShadow({mode:"open"}),l=document.createElement("style");l.textContent=`
        :host {
            position: absolute;
            inset: 0;
            display: flex;
            align-items: center;
            justify-content: center;
            background: rgba(0, 0, 0, 0.9);
            opacity: 0;
            pointer-events: none;
            height: 100%;
        }

        .${o.container} {
            position: relative;
            display: flex;
            flex-direction: column;
            gap: 8px;
            max-width: 100%;
            max-height: 100%;
        }

        .${o.closeButton} {
            display: flex;
            align-self: flex-end;
            height: 40px;
            min-width: 100px;
            max-width: 180px;
            justify-content: center;
            align-items: center;
            border-radius: 24px;
            background: rgba(41, 41, 46, 0.88);
            backdrop-filter: blur(8px);
            cursor: not-allowed;
            padding: 6px 6px 6px 12px;
            gap: 6px;
            color: rgba(255, 255, 255, 0.6);
            font-size: 14px;
            font-weight: 500;
            border: none;
            transition: background 0.2s, color 0.2s;
            white-space: nowrap;
            font-family: inherit;
            box-sizing: border-box;
        }

        .${o.closeButton}.active {
            background: #fff;
            color: #000;
            cursor: pointer;
            padding: 6px 12px;
        }

        .${o.closeButton}.active:hover {
            background: #c8ff00;
        }

        .${o.indicator} {
            display: flex;
            align-items: center;
            justify-content: center;
            min-width: 24px;
            height: 24px;
            border-radius: 1000px;
            background: rgba(255, 255, 255, 0.15);
            color: rgba(255, 255, 255, 0.7);
            font-size: 12px;
            font-weight: 600;
            line-height: 1;
        }

        .${o.closeButton}.active .${o.indicator} {
            min-width: auto;
            background: transparent;
            font-size: 24px;
            line-height: 22px;
            display: block;
            color: #000;
        }
    `;let h=document.createElement("div");h.className=o.container;let c=document.createElement("button");c.className=o.closeButton,c.disabled=!0;let g=document.createElement("span");g.textContent="Close Ad";let u=document.createElement("span");u.className=o.indicator,c.appendChild(g),c.appendChild(u);let p=document.createElement("div");p.id=i,h.appendChild(p),h.appendChild(c),d.appendChild(l),d.appendChild(h),(0,r.C)(n).appendChild(a);let m=5;function v(){m>0?u.textContent=String(m):(u.textContent="×",c.disabled=!1,c.classList.add("active"))}function b(){window.clearInterval(t)}return{wrapper:a,adSlot:p,stopCountdown:b,setOnClose:function(e){c.addEventListener("click",e)},show:function(e){a.style.opacity="1",a.style.pointerEvents="auto",v(),e(m),t=window.setInterval(()=>{m--,v(),e(m),m<=0&&b()},1e3)}}}})},xG(e,t,i){i.r(t),i.d(t,{HouseAdsProvider:()=>p}),i("RK"),i("nR"),i("nj"),i("h0"),i("vJ"),i("Ei"),i("lD"),i("SI"),i("eu"),i("NH"),i("vJQ"),i("Wf"),i("hF"),i("CY"),i("X7"),i("UD"),i("y"),i("j9"),i("Fl"),i("vm"),i("cx"),i("nA"),i("qc"),i("Kc"),i("ik"),i("Jj"),i("l0N"),i("pm"),i("x1"),i("YP"),i("f"),i("FH"),i("if"),i("Ok"),i("MC"),i("r3"),i("ZY"),i("BX"),i("C"),i("s"),i("CW"),i("VI");var r=i("i2"),s=i("cfP"),n=i("q2"),o=i("xl"),a=i("VBg"),d=i("XF"),l=i("Yl"),h=i("cR");function c(e,t,i){return new Promise((r,s)=>{let n=e instanceof HTMLVideoElement,o=()=>n?e.readyState>=2:e.complete&&e.naturalWidth>0;if(i.aborted)return void s(new DOMException("Cancelled","AbortError"));if(o())return void r();let a=n?"loadeddata":"load",d=window.setTimeout(()=>l(Error("house_media_timeout")),t);function l(t){window.clearTimeout(d),e.removeEventListener(a,h),e.removeEventListener("canplay",h),e.removeEventListener("error",c),i.removeEventListener("abort",g),t?s(t):r()}function h(){o()&&l()}function c(){l(Error("house_media_error"))}function g(){l(new DOMException("Cancelled","AbortError"))}e.addEventListener(a,h),e.addEventListener("canplay",h),e.addEventListener("error",c),i.addEventListener("abort",g,{once:!0})})}function g(e,t,i){let r;if(i.aborted)return;let s=!1,n=()=>{window.clearTimeout(r),r=void 0},o=()=>{n(),s&&"visible"===document.visibilityState&&(r=window.setTimeout(()=>{t(),d()},1e3))},a=new IntersectionObserver(e=>{s=e.some(e=>e.isIntersecting&&e.intersectionRatio>=.5),o()},{threshold:.5}),d=()=>{n(),a.disconnect(),document.removeEventListener("visibilitychange",o),i.removeEventListener("abort",d)};a.observe(e),document.addEventListener("visibilitychange",o),i.addEventListener("abort",d,{once:!0})}i("wn");class u{options;events=new AbortController;desiredPlayback=!1;completed=!1;started=!1;stallTimer;constructor(e){this.options=e;let{video:t}=e,{signal:i}=this.events;t.addEventListener("playing",()=>{this.clearStall(),this.started||(this.started=!0,e.onPlaying())},{signal:i}),t.addEventListener("ended",()=>{!this.completed&&this.started&&(this.completed=!0,this.clearStall(),e.onProgress(),e.onEnded())},{signal:i}),t.addEventListener("timeupdate",e.onProgress,{signal:i}),t.addEventListener("error",()=>e.onError("house_video_error"),{signal:i}),t.addEventListener("waiting",()=>{this.armStall()},{signal:i}),document.addEventListener("visibilitychange",()=>{document.hidden?(this.clearStall(),t.pause()):this.desiredPlayback&&this.play()},{signal:i})}armStall(){this.clearStall(),this.desiredPlayback&&!document.hidden&&(this.stallTimer=window.setTimeout(()=>this.options.onError("house_video_stalled"),this.options.timeout))}clearStall(){window.clearTimeout(this.stallTimer),this.stallTimer=void 0}async play(){if(this.desiredPlayback=!0,!this.completed&&!this.events.signal.aborted&&!document.hidden&&this.options.video.paused){this.armStall();try{await this.options.video.play(),(this.events.signal.aborted||!this.desiredPlayback||document.hidden)&&this.options.video.pause()}catch{this.clearStall(),!this.desiredPlayback||this.events.signal.aborted||document.hidden||this.options.onError("house_video_play_rejected")}}}setPlaybackState(e){this.desiredPlayback!==e&&(this.desiredPlayback=e,e?this.play():(this.clearStall(),this.options.video.pause()))}destroy(){this.completed=!0,this.desiredPlayback=!1,this.events.abort(),this.clearStall(),this.options.video.pause()}}class p{type=s.Is.HOUSE;serviceStatus=Promise.resolve("online");timeout;initErrorMessage;creatives;videos=new Map;active=new Set;disposed=!1;constructor({creatives:e,timeout:t}){for(let i of(this.timeout=t,this.creatives=new Map(e.map(e=>[e.placement,e])),e))if("video"===i.media_type){let e=document.createElement("video");e.preload="auto",e.playsInline=!0,e.muted=!0,e.style.objectFit="contain",e.src=i.asset_url,e.load(),this.videos.set(i.placement,{video:e,inUse:!1})}}updateTargeting(){}getAdUnitByType(e){return this.creatives.has(e)?r.Q7.ok(`house:${e}`):r.Q7.err(`House ad not configured for placement: ${e}`)}prepareOutOfPageAd(e,t){let i=new l.d({provider:this.type,placement:e,timeout:this.timeout}),r=this.creatives.get(e),s=r&&["interstitial","interstitial_preroll","rewarded"].includes(r.placement_type);return this.prepare(i,s?r:void 0,t.adRootElementId),i}requestPageAd(e){let t=new h.i({provider:this.type,placement:e.placement,timeout:this.timeout}),i=this.creatives.get(e.placement),r=i&&e.sizes.some(e=>"fluid"!==e&&e[0]>=i.width&&e[1]>=i.height);return this.prepare(t,i?.placement_type==="banner"&&r?i:void 0,e.el),t}requestVideoPageAd(e){let t=new h.i({provider:this.type,placement:e.placement,timeout:this.timeout}),i=this.creatives.get(e.placement);return this.prepare(t,i?.placement_type==="player"&&"video"===i.media_type?i:void 0,e.el),t}prepare(e,t,i){let r,s,h,p,m=new AbortController,v=!1,b=()=>{v||(v=!0,m.abort(),h?.destroy(),r?.(),s?.(),this.active.delete(b))},w=t=>{if(!m.signal.aborted){if(e instanceof l.d&&"ready"===e.state){p??=t,h?.destroy();return}"showing"===e.state||"showing"===e.state?e instanceof l.d?e.triggerClosed(t):e.triggerClosed():e.triggerFailure({kind:"error",reason:t})}};e.destroy=b,this.active.add(b),Promise.resolve().then(async()=>{if(m.signal.aborted)return;let v=this.getAdUnitByType(e.placement);if(v.isErr())return void e.triggerFailure({kind:"error",reason:v.error});if(!t||this.disposed)return void e.triggerFailure({kind:"empty"});e.triggerRequest();let b=e instanceof l.d,y=()=>{t.click_url&&(window.open(t.click_url,"_blank","noopener,noreferrer"),e.triggerClicked())};if("video"===t.media_type){let n=this.videos.get(t.placement);if(!n||n.inUse)throw Error("house_video_unavailable");let{video:o}=n;if(n.inUse=!0,r=()=>{o.pause(),o.remove(),n.inUse=!1},o.muted=!0,0!==o.currentTime&&(o.currentTime=0),!i||!document.getElementById(i))throw Error("house_no_container");let a=(0,d.w)(i,o);if(s=a.remove,await c(o,this.timeout,m.signal),m.signal.aborted)return;a.toggleMuteButton(!0),a.onMuteToggle(e=>{o.muted=e}),o.addEventListener("click",y,{signal:m.signal}),b&&(e.instreamDuration=Number.isFinite(o.duration)?o.duration:void 0),h=new u({video:o,timeout:this.timeout,onPlaying:()=>{b||e.triggerShowing(),g(o,()=>e.triggerViewable(),m.signal)},onProgress:()=>{b&&(e.watchedDuration=o.currentTime,Number.isFinite(o.duration)&&e.triggerTimer(Math.ceil(Math.max(0,o.duration-o.currentTime))))},onEnded:()=>{b&&"rewarded"===e.placement&&e.triggerRewarded({}),e.triggerClosed()},onError:w});let l=()=>{p?w(p):(a.toggleVisibility(!0),h?.play())};b?e.triggerReady(l,e=>h?.setPlaybackState(e)):l()}else{let r=new Image;if(r.width=t.width,r.height=t.height,r.style.cssText="display:block;max-width:100%;object-fit:contain",r.src=t.asset_url,await c(r,this.timeout,m.signal),m.signal.aborted)return;if(r.naturalWidth!==t.width||r.naturalHeight!==t.height)throw Error("house_image_dimensions_mismatch");if(r.addEventListener("click",y,{signal:m.signal}),t.click_url&&(r.style.cursor="pointer"),b){let t=(0,n.X)({adContainerId:(0,o.Q)(),adRootElementId:i});t.adSlot.appendChild(r),s=()=>{t.stopCountdown(),t.wrapper.remove()},t.setOnClose(()=>{m.signal.aborted||("rewarded"===e.placement&&e.triggerRewarded({}),e.triggerClosed())}),e.triggerReady(()=>{(0,a.N)(e=>t.show(e),e),g(r,()=>e.triggerViewable(),m.signal)})}else{let t=i&&document.getElementById(i);if(!t)throw Error("house_no_container");t.appendChild(r),s=()=>r.remove(),e.triggerShowing(),g(r,()=>e.triggerViewable(),m.signal)}}}).catch(e=>w(e instanceof Error?e.message:"house_media_error"))}dispose(){if(!this.disposed){for(let e of(this.disposed=!0,[...this.active]))e();for(let{video:e}of this.videos.values())e.removeAttribute("src"),e.load();this.videos.clear()}}}},Cx(e,t,i){i("y"),i("j9"),i("Fl"),i("vm"),i("cx"),i("nA"),i("qc"),i("Kc"),i("ik"),i("Jj"),i("l0N"),i("pm"),i("x1"),i("YP"),i("f"),i("FH"),i("if"),i("Ok"),i("MC"),i("r3"),i("ZY"),i("BX"),i("C"),i.d(t,{},{L:{slot_missing:"Our slot is no longer registered in GPT. It may have been removed by external code; the caller is unknown.",container_removed:"Our banner container was removed from the document.",unexpected_request:"Our slot requested an ad outside the expected SDK request cycle.",unexpected_response:"Our slot received a response without an observed pending request.",unexpected_render:"Our slot rendered without an observed pending request."},e:function(e,t,i,r){let s=!1,n=e.getSlots().includes(t),o=r?.isConnected??!1,a=!1,d=0,l=0,h=new Set,c=e=>{s||h.has(e)||(h.add(e),i(e))},g=e=>{!s&&e.slot===t&&(a||c("unexpected_request"),a=!1,d++,l++)},u=e=>{!s&&e.slot===t&&(0===d?c("unexpected_response"):d--)},p=e=>{!s&&e.slot===t&&(0===l?c("unexpected_render"):l--)};e.addEventListener("slotRequested",g),e.addEventListener("slotResponseReceived",u),e.addEventListener("slotRenderEnded",p);let m=()=>{if(!s&&(n&&!e.getSlots().includes(t)&&c("slot_missing"),r?.isConnected?o=!0:o&&c("container_removed")),n&&!e.getSlots().includes(t))throw c("slot_missing"),Error("GPT slot was removed during the SDK request; it will not be recreated")};return{assertPresent:m,beforeRequest(){s||(n=!0,m(),a=!0)},stop(){s=!0,e.removeEventListener("slotRequested",g),e.removeEventListener("slotResponseReceived",u),e.removeEventListener("slotRenderEnded",p)}}}})},XF(e,t,i){i.d(t,{w:()=>a});var r=i("Hn"),s=i("DD"),n='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg">\n  <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>\n  <line x1="23" y1="9" x2="17" y2="15"/>\n  <line x1="17" y1="9" x2="23" y2="15"/>\n</svg>\n',o=i("FpF");function a(e,t){var i;let a,d,l,h,c,g,u,p,m,v,b=t??document.createElement("video");if(!t){let e=document.createElement("source");e.src=String(o),b.appendChild(e)}let w=(i=b,a=false,d=(0,s.x)(["container","banner","player","unmuteBtn","visible"]),h=(l=document.createElement("div")).attachShadow({mode:"closed"}),(c=document.createElement("style")).textContent=`
        :host {
            visibility: ${a?"visible":"hidden"};
            display: block;
            position: relative;
            width: 100%;
            height: 100%;
        }

        .${d.banner} {
            position: relative;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
        }

        .${d.container} {
            height: 100%;
        }

        .${d.player} {
            height: 100%;
            width: 100%;
            position: absolute;
            left: 0;
            top: 0;
            background-color: #000;
        }

        .${d.unmuteBtn} {
            position: absolute;
            top: 3px;
            ${a?"right":"left"}: 5px;
            z-index: 1;
            display: none;
            align-items: center;
            justify-content: center;
            background: rgba(0, 0, 0, 0.62);
            border: none;
            border-radius: 50%;
            padding: 7px;
            color: #fff;
            cursor: pointer;
            user-select: none;
            transition: background 0.15s;
        }

        .${d.unmuteBtn}:hover {
            background: rgba(0, 0, 0, 0.85);
        }

        .${d.unmuteBtn}.${d.visible} {
            display: flex;
        }
  `,(g=document.createElement("div")).className=d.banner,i.setAttribute("playsinline",""),i.className=d.player,a&&(i.muted=!0,i.style.cssText="object-fit:contain;pointer-events:none;background:transparent"),(u=document.createElement("div")).className=d.container,a&&(u.style.cssText="position:absolute;inset:0"),(p=document.createElement("button")).className=d.unmuteBtn,p.innerHTML=n,m=!0,v=null,p.addEventListener("click",()=>{p.innerHTML=(m=!m)?n:'<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg">\n  <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>\n  <path d="M15.54 8.46a5 5 0 0 1 0 7.07"/>\n</svg>\n',v?.(m)}),g.appendChild(i),g.appendChild(u),g.appendChild(p),h.appendChild(c),h.appendChild(g),{host:l,shadow:h,container:u,player:i,toggleVisibility:e=>{l.style.visibility=e?"visible":"hidden"},toggleClickSuppression:e=>{u.style.pointerEvents=e?"none":"auto"},toggleMuteButton:e=>{p.classList.toggle(d.visible,e)},onMuteToggle:e=>{v=e},remove:()=>{l.remove()}});return(0,r.C)(e).appendChild(w.host),w}},Yl(e,t,i){var r,s=i("D3"),n=i("Cx"),o=((r={}).initial="initial",r.loading="loading",r.failed="failed",r.ready="ready",r.showing="showing",r.closed="closed",r);class a extends EventTarget{type="OUT_OF_PAGE";get destroy(){return this.runTeardown}set destroy(e){this.providerCleanup=e}providerCleanup;runTeardown=()=>{let e=this.providerCleanup;if(e){this.providerCleanup=void 0,this.removeVisibilityHandler();try{e.call(this)}finally{this.dispatch("teardown")}}};provider;adUnit;placement;state="initial";requestViewportSize=null;clickCounter=0;instreamDuration;watchedDuration;headerBiddingAuctionResult;makeVisible;setPlayback;adConsoleLogger;visibilityHandler;constructor(e){super(),this.destroy=e.destroy||(()=>{}),this.provider=e.provider,this.adUnit=e.adUnit,this.placement=e.placement,this.adConsoleLogger=new s.dC("internal-banner",`${e.provider}:${e.placement}`),this.adConsoleLogger.debug("created",{adUnit:e.adUnit,timeout:e.timeout}),e.timeout&&window.setTimeout(()=>{("initial"===this.state||"loading"===this.state)&&this.triggerFailure({kind:"timeout",reason:`provider_timeout_${this.state}`})},e.timeout),e.triggerInteractionSuspectedOnTabHidden&&(this.visibilityHandler=()=>{"hidden"===document.visibilityState&&"showing"===this.state&&this.triggerInteractionSuspected("tab_left")},document.addEventListener("visibilitychange",this.visibilityHandler))}removeVisibilityHandler(){this.visibilityHandler&&(document.removeEventListener("visibilitychange",this.visibilityHandler),this.visibilityHandler=void 0)}dispatch(e,t){this.dispatchEvent(new CustomEvent(e,{detail:t}))}addEventListener(){for(var e=arguments.length,t=Array(e),i=0;i<e;i++)t[i]=arguments[i];super.addEventListener(...t)}removeEventListener(){for(var e=arguments.length,t=Array(e),i=0;i<e;i++)t[i]=arguments[i];super.removeEventListener(...t)}triggerGptDiagnostic(e){this.adConsoleLogger.error("gpt_diagnostic",e,n.L[e]),this.dispatch("gpt_diagnostic",{reason:e})}triggerUnexpectedBehavior(e){this.adConsoleLogger.error("unexpected_behavior",e),this.dispatch("unexpected_behavior",{reason:`[ProviderOutOfPageAd]: ${e}`})}triggerAutoplayCheck(e){this.adConsoleLogger.debug("autoplay_check",e),this.dispatch("autoplay_check",{reason:e})}triggerFailure(e){if("closed"===this.state)return;let t="error"===e.kind?`with reason ${e.reason}`:"";"failed"!==this.state?(this.adConsoleLogger.debug(`${this.state} → ${e.kind} ${t}`),this.state="failed",this.dispatch("failed",e),this.destroy()):this.triggerUnexpectedBehavior(`${e.kind} called ${t}, but state is already failed`)}triggerRequest(){this.state="loading",this.requestViewportSize={width:window.innerWidth,height:window.innerHeight},this.adConsoleLogger.debug("request sent"),this.dispatch("request")}triggerViewable(e){this.adConsoleLogger.debug("viewable",e),this.dispatch("viewable",{gamResponse:e})}triggerShowing(){"showing"!==this.state?(this.adConsoleLogger.debug(`${this.state} → showing`),this.state="showing",this.dispatch("showing")):this.triggerUnexpectedBehavior("showing called, but state is already showing")}triggerClicked(){this.clickCounter++,this.adConsoleLogger.debug("clicked",{clickCounter:this.clickCounter}),this.dispatch("clicked")}triggerClosed(e){"closed"!==this.state?(this.adConsoleLogger.debug(`${this.state} → closed`,{reason:e}),this.state="closed",this.dispatch("closed",{reason:e}),this.destroy()):this.triggerUnexpectedBehavior("closed called, but state is already closed")}triggerRewarded(e){this.adConsoleLogger.debug("rewarded"),this.dispatch("rewarded",e)}triggerInteractionSuspected(e){this.adConsoleLogger.debug("interaction_suspected",{reason:e}),this.dispatch("interaction_suspected",{reason:e})}triggerTimer(e){"showing"===this.state?this.dispatch("timer",{secondsLeft:e}):this.triggerUnexpectedBehavior(`timer called, but state is ${this.state}`)}triggerPodCounter(e,t){"showing"===this.state?(this.adConsoleLogger.debug("pod_counter",{adPosition:e,totalAds:t}),this.dispatch("pod_counter",{adPosition:e,totalAds:t})):this.triggerUnexpectedBehavior(`timer called, but state is ${this.state}`)}triggerReady(e,t){"ready"!==this.state&&e?(this.makeVisible=e,this.adConsoleLogger.debug(`${this.state} → ready`,{instreamDuration:this.instreamDuration}),this.state="ready",this.setPlayback=t,this.dispatch("ready")):this.triggerUnexpectedBehavior(`ready called, but state is ${this.state}`)}show(){if(this.makeVisible&&"ready"===this.state){this.triggerShowing();try{Promise.resolve(this.makeVisible()).catch(e=>this.handleShowError(e))}catch(e){this.handleShowError(e)}}else this.triggerUnexpectedBehavior(`show called, but state is ${this.state}`)}handleShowError(e){let t=e instanceof Error?e.message:String(e);this.triggerFailure({kind:"error",reason:t})}setPlaybackState(e){this.setPlayback?.(e)}}i.d(t,{},{W:o,d:a})},cR(e,t,i){var r,s=i("D3"),n=i("Cx"),o=((r={}).loading="loading",r.failed="failed",r.showing="showing",r);class a extends EventTarget{type="IN_PAGE";get destroy(){return this.destroyImpl}set destroy(e){this.destroyed?e():this.cleanup=e}updatePosition;provider;adUnit;placement;state="loading";headerBiddingAuctionResult;destroyed=!1;viewableTriggered=!1;cleanup=()=>{};timeoutId;destroyImpl=()=>{this.destroyed||(this.destroyed=!0,window.clearTimeout(this.timeoutId),this.cleanup())};adConsoleLogger;constructor(e){super(),this.destroy=e.destroy||(()=>{}),this.updatePosition=e.updatePosition||(()=>{}),this.provider=e.provider,this.adUnit=e.adUnit,this.placement=e.placement,this.adConsoleLogger=new s.dC("internal-banner",`${e.provider}:${e.placement}`),this.adConsoleLogger.debug("created",{adUnit:e.adUnit,timeout:e.timeout}),e.timeout&&(this.timeoutId=window.setTimeout(()=>{"loading"===this.state&&this.triggerFailure({kind:"timeout",reason:`provider_timeout_${this.state}`})},e.timeout))}dispatch(e,t){this.dispatchEvent(new CustomEvent(e,{detail:t}))}addEventListener(){for(var e=arguments.length,t=Array(e),i=0;i<e;i++)t[i]=arguments[i];super.addEventListener(...t)}removeEventListener(){for(var e=arguments.length,t=Array(e),i=0;i<e;i++)t[i]=arguments[i];super.removeEventListener(...t)}triggerGptDiagnostic(e){this.adConsoleLogger.error("gpt_diagnostic",e,n.L[e]),this.dispatch("gpt_diagnostic",{reason:e})}triggerUnexpectedBehavior(e){this.adConsoleLogger.error("unexpected_behavior",e),this.dispatch("unexpected_behavior",{reason:`[ProviderPageAd]: ${e}`})}triggerFailure(e){let t="error"===e.kind?`with reason ${e.reason}`:"";"failed"!==this.state?(this.adConsoleLogger.debug(`${this.state} → ${e.kind} ${t}`),this.state="failed",this.dispatch("failed",e),this.destroy()):this.triggerUnexpectedBehavior(`${e.kind} called ${t}, but state is already failed`)}triggerRequest(){this.adConsoleLogger.debug("request sent"),this.dispatch("request")}triggerNativeNoFill(){this.adConsoleLogger.debug("native no fill"),this.dispatch("native_no_fill")}startImpression(){this.viewableTriggered=!1}triggerViewable(e){this.destroyed||this.viewableTriggered||(this.viewableTriggered=!0,this.adConsoleLogger.debug("viewable",e),this.dispatch("viewable",{gamResponse:e}))}triggerClicked(){this.adConsoleLogger.debug("clicked"),this.dispatch("clicked")}triggerShowing(){"showing"!==this.state?(this.adConsoleLogger.debug(`${this.state} → showing`),this.state="showing",this.dispatch("showing")):this.triggerUnexpectedBehavior(`showing called, but state is ${this.state}`)}triggerClosed(){this.adConsoleLogger.debug(`${this.state} → closed`),this.dispatch("closed"),this.destroy()}}i.d(t,{},{i:a,n:o})},VBg(e,t,i){i.d(t,{},{N:function(e,t){let i,r=!1;t.addEventListener("closed",()=>{r=!0,window.clearTimeout(i),i=void 0}),e(e=>{t.triggerTimer(e),r||(window.clearTimeout(i),i=window.setTimeout(()=>{"rewarded"===t.placement&&t.triggerRewarded({}),t.triggerClosed("autoclose")},Math.max(1e3*e,1e4)))})}})}}]);