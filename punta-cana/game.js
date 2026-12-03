(()=>{var cM=Object.create;var qd=Object.defineProperty;var hM=Object.getOwnPropertyDescriptor;var uM=Object.getOwnPropertyNames;var fM=Object.getPrototypeOf,dM=Object.prototype.hasOwnProperty;var pM=n=>{throw TypeError(n)};var mM=(n,e)=>()=>{try{return e||n((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}},gh=(n,e)=>{for(var t in e)qd(n,t,{get:e[t],enumerable:!0})},gM=(n,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of uM(e))!dM.call(n,s)&&s!==t&&qd(n,s,{get:()=>e[s],enumerable:!(i=hM(e,s))||i.enumerable});return n};var gx=(n,e,t)=>(t=n!=null?cM(fM(n)):{},gM(e||!n||!n.__esModule?qd(t,"default",{value:n,enumerable:!0}):t,n));var Za=(n,e,t)=>e.has(n)?pM("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(n):e.set(n,t);var em=mM((qP,Q0)=>{"use strict";var le={};le.generateIdentifier=function(){return Math.random().toString(36).substring(2,12)};le.localCName=le.generateIdentifier();le.splitLines=function(n){return n.trim().split(`
`).map(e=>e.trim())};le.splitSections=function(n){return n.split(`
m=`).map((t,i)=>(i>0?"m="+t:t).trim()+`\r
`)};le.getDescription=function(n){let e=le.splitSections(n);return e&&e[0]};le.getMediaSections=function(n){let e=le.splitSections(n);return e.shift(),e};le.matchPrefix=function(n,e){return le.splitLines(n).filter(t=>t.indexOf(e)===0)};le.parseCandidate=function(n){let e;n.indexOf("a=candidate:")===0?e=n.substring(12).split(" "):e=n.substring(10).split(" ");let t={foundation:e[0],component:{1:"rtp",2:"rtcp"}[e[1]]||e[1],protocol:e[2].toLowerCase(),priority:parseInt(e[3],10),ip:e[4],address:e[4],port:parseInt(e[5],10),type:e[7]};for(let i=8;i<e.length;i+=2)switch(e[i]){case"raddr":t.relatedAddress=e[i+1];break;case"rport":t.relatedPort=parseInt(e[i+1],10);break;case"tcptype":t.tcpType=e[i+1];break;case"ufrag":t.ufrag=e[i+1],t.usernameFragment=e[i+1];break;default:t[e[i]]===void 0&&(t[e[i]]=e[i+1]);break}return t};le.writeCandidate=function(n){let e=[];e.push(n.foundation);let t=n.component;t==="rtp"?e.push(1):t==="rtcp"?e.push(2):e.push(t),e.push(n.protocol.toUpperCase()),e.push(n.priority),e.push(n.address||n.ip),e.push(n.port);let i=n.type;return e.push("typ"),e.push(i),i!=="host"&&n.relatedAddress&&n.relatedPort!==void 0&&(e.push("raddr"),e.push(n.relatedAddress),e.push("rport"),e.push(n.relatedPort)),n.tcpType&&n.protocol.toLowerCase()==="tcp"&&(e.push("tcptype"),e.push(n.tcpType)),(n.usernameFragment||n.ufrag)&&(e.push("ufrag"),e.push(n.usernameFragment||n.ufrag)),"candidate:"+e.join(" ")};le.parseIceOptions=function(n){return n.substring(14).split(" ")};le.parseRtpMap=function(n){let e=n.substring(9).split(" "),t={payloadType:parseInt(e.shift(),10)};return e=e[0].split("/"),t.name=e[0],t.clockRate=parseInt(e[1],10),t.channels=e.length===3?parseInt(e[2],10):1,t.numChannels=t.channels,t};le.writeRtpMap=function(n){let e=n.payloadType;n.preferredPayloadType!==void 0&&(e=n.preferredPayloadType);let t=n.channels||n.numChannels||1;return"a=rtpmap:"+e+" "+n.name+"/"+n.clockRate+(t!==1?"/"+t:"")+`\r
`};le.parseExtmap=function(n){let e=n.substring(9).split(" ");return{id:parseInt(e[0],10),direction:e[0].indexOf("/")>0?e[0].split("/")[1]:"sendrecv",uri:e[1],attributes:e.slice(2).join(" ")}};le.writeExtmap=function(n){return"a=extmap:"+(n.id||n.preferredId)+(n.direction&&n.direction!=="sendrecv"?"/"+n.direction:"")+" "+n.uri+(n.attributes?" "+n.attributes:"")+`\r
`};le.parseFmtp=function(n){let e={},t=n.substring(n.indexOf(" ")+1).split(";");for(let i=0;i<t.length;i++){let[s,...r]=t[i].trim().split("=");e[s.trim()]=r.length?r.join("="):void 0}return e};le.writeFmtp=function(n){let e="",t=n.payloadType;if(n.preferredPayloadType!==void 0&&(t=n.preferredPayloadType),n.parameters&&Object.keys(n.parameters).length){let i=[];Object.keys(n.parameters).forEach(s=>{n.parameters[s]!==void 0?i.push(s+"="+n.parameters[s]):i.push(s)}),e+="a=fmtp:"+t+" "+i.join(";")+`\r
`}return e};le.parseRtcpFb=function(n){let e=n.substring(n.indexOf(" ")+1).split(" ");return{type:e.shift(),parameter:e.join(" ")}};le.writeRtcpFb=function(n){let e="",t=n.payloadType;return n.preferredPayloadType!==void 0&&(t=n.preferredPayloadType),n.rtcpFeedback&&n.rtcpFeedback.length&&n.rtcpFeedback.forEach(i=>{e+="a=rtcp-fb:"+t+" "+i.type+(i.parameter&&i.parameter.length?" "+i.parameter:"")+`\r
`}),e};le.parseSsrcMedia=function(n){let e=n.indexOf(" "),t={ssrc:parseInt(n.substring(7,e),10)},i=n.indexOf(":",e);return i>-1?(t.attribute=n.substring(e+1,i),t.value=n.substring(i+1)):t.attribute=n.substring(e+1),t};le.parseSsrcGroup=function(n){let e=n.substring(13).split(" ");return{semantics:e.shift(),ssrcs:e.map(t=>parseInt(t,10))}};le.getMid=function(n){let e=le.matchPrefix(n,"a=mid:")[0];if(e)return e.substring(6)};le.parseFingerprint=function(n){let e=n.substring(14).split(" ");return{algorithm:e[0].toLowerCase(),value:e[1].toUpperCase()}};le.getDtlsParameters=function(n,e){return{role:"auto",fingerprints:le.matchPrefix(n+e,"a=fingerprint:").map(le.parseFingerprint)}};le.writeDtlsParameters=function(n,e){let t="a=setup:"+e+`\r
`;return n.fingerprints.forEach(i=>{t+="a=fingerprint:"+i.algorithm+" "+i.value+`\r
`}),t};le.parseCryptoLine=function(n){let e=n.substring(9).split(" ");return{tag:parseInt(e[0],10),cryptoSuite:e[1],keyParams:e[2],sessionParams:e.slice(3)}};le.writeCryptoLine=function(n){return"a=crypto:"+n.tag+" "+n.cryptoSuite+" "+(typeof n.keyParams=="object"?le.writeCryptoKeyParams(n.keyParams):n.keyParams)+(n.sessionParams?" "+n.sessionParams.join(" "):"")+`\r
`};le.parseCryptoKeyParams=function(n){if(n.indexOf("inline:")!==0)return null;let e=n.substring(7).split("|");return{keyMethod:"inline",keySalt:e[0],lifeTime:e[1],mkiValue:e[2]?e[2].split(":")[0]:void 0,mkiLength:e[2]?e[2].split(":")[1]:void 0}};le.writeCryptoKeyParams=function(n){return n.keyMethod+":"+n.keySalt+(n.lifeTime?"|"+n.lifeTime:"")+(n.mkiValue&&n.mkiLength?"|"+n.mkiValue+":"+n.mkiLength:"")};le.getCryptoParameters=function(n,e){return le.matchPrefix(n+e,"a=crypto:").map(le.parseCryptoLine)};le.getIceParameters=function(n,e){let t=le.matchPrefix(n+e,"a=ice-ufrag:")[0],i=le.matchPrefix(n+e,"a=ice-pwd:")[0];return t&&i?{usernameFragment:t.substring(12),password:i.substring(10)}:null};le.writeIceParameters=function(n){let e="a=ice-ufrag:"+n.usernameFragment+`\r
a=ice-pwd:`+n.password+`\r
`;return n.iceLite&&(e+=`a=ice-lite\r
`),e};le.parseRtpParameters=function(n){let e={codecs:[],headerExtensions:[],fecMechanisms:[],rtcp:[]},i=le.splitLines(n)[0].split(" ");e.profile=i[2];for(let r=3;r<i.length;r++){let o=i[r],a=le.matchPrefix(n,"a=rtpmap:"+o+" ")[0];if(a){let l=le.parseRtpMap(a),c=le.matchPrefix(n,"a=fmtp:"+o+" ");switch(l.parameters=c.length?le.parseFmtp(c[0]):{},l.rtcpFeedback=le.matchPrefix(n,"a=rtcp-fb:"+o+" ").map(le.parseRtcpFb),e.codecs.push(l),l.name.toUpperCase()){case"RED":case"ULPFEC":e.fecMechanisms.push(l.name.toUpperCase());break;default:break}}}le.matchPrefix(n,"a=extmap:").forEach(r=>{e.headerExtensions.push(le.parseExtmap(r))});let s=le.matchPrefix(n,"a=rtcp-fb:* ").map(le.parseRtcpFb);return e.codecs.forEach(r=>{s.forEach(o=>{r.rtcpFeedback.find(l=>l.type===o.type&&l.parameter===o.parameter)||r.rtcpFeedback.push(o)})}),e};le.writeRtpDescription=function(n,e){let t="";t+="m="+n+" ",t+=e.codecs.length>0?"9":"0",t+=" "+(e.profile||"UDP/TLS/RTP/SAVPF")+" ",t+=e.codecs.map(s=>s.preferredPayloadType!==void 0?s.preferredPayloadType:s.payloadType).join(" ")+`\r
`,t+=`c=IN IP4 0.0.0.0\r
`,t+=`a=rtcp:9 IN IP4 0.0.0.0\r
`,e.codecs.forEach(s=>{t+=le.writeRtpMap(s),t+=le.writeFmtp(s),t+=le.writeRtcpFb(s)});let i=0;return e.codecs.forEach(s=>{s.maxptime>i&&(i=s.maxptime)}),i>0&&(t+="a=maxptime:"+i+`\r
`),e.headerExtensions&&e.headerExtensions.forEach(s=>{t+=le.writeExtmap(s)}),t};le.parseRtpEncodingParameters=function(n){let e=[],t=le.parseRtpParameters(n),i=t.fecMechanisms.indexOf("RED")!==-1,s=t.fecMechanisms.indexOf("ULPFEC")!==-1,r=le.matchPrefix(n,"a=ssrc:").map(h=>le.parseSsrcMedia(h)).filter(h=>h.attribute==="cname"),o=r.length>0&&r[0].ssrc,a,l=le.matchPrefix(n,"a=ssrc-group:FID").map(h=>h.substring(17).split(" ").map(f=>parseInt(f,10)));l.length>0&&l[0].length>1&&l[0][0]===o&&(a=l[0][1]),t.codecs.forEach(h=>{if(h.name.toUpperCase()==="RTX"&&h.parameters.apt){let u={ssrc:o,codecPayloadType:parseInt(h.parameters.apt,10)};o&&a&&(u.rtx={ssrc:a}),e.push(u),i&&(u=JSON.parse(JSON.stringify(u)),u.fec={ssrc:o,mechanism:s?"red+ulpfec":"red"},e.push(u))}}),e.length===0&&o&&e.push({ssrc:o});let c=le.matchPrefix(n,"b=");return c.length&&(c[0].indexOf("b=TIAS:")===0?c=parseInt(c[0].substring(7),10):c[0].indexOf("b=AS:")===0?c=parseInt(c[0].substring(5),10)*1e3*.95-2e3*8:c=void 0,e.forEach(h=>{h.maxBitrate=c})),e};le.parseRtcpParameters=function(n){let e={},t=le.matchPrefix(n,"a=ssrc:").map(r=>le.parseSsrcMedia(r)).filter(r=>r.attribute==="cname")[0];t&&(e.cname=t.value,e.ssrc=t.ssrc);let i=le.matchPrefix(n,"a=rtcp-rsize");e.reducedSize=i.length>0,e.compound=i.length===0;let s=le.matchPrefix(n,"a=rtcp-mux");return e.mux=s.length>0,e};le.writeRtcpParameters=function(n){let e="";return n.reducedSize&&(e+=`a=rtcp-rsize\r
`),n.mux&&(e+=`a=rtcp-mux\r
`),n.ssrc!==void 0&&n.cname&&(e+="a=ssrc:"+n.ssrc+" cname:"+n.cname+`\r
`),e};le.parseMsid=function(n){let e,t=le.matchPrefix(n,"a=msid:");if(t.length===1)return e=t[0].substring(7).split(" "),{stream:e[0],track:e[1]};let i=le.matchPrefix(n,"a=ssrc:").map(s=>le.parseSsrcMedia(s)).filter(s=>s.attribute==="msid");if(i.length>0)return e=i[0].value.split(" "),{stream:e[0],track:e[1]}};le.parseSctpDescription=function(n){let e=le.parseMLine(n),t=le.matchPrefix(n,"a=max-message-size:"),i;t.length>0&&(i=parseInt(t[0].substring(19),10)),isNaN(i)&&(i=65536);let s=le.matchPrefix(n,"a=sctp-port:");if(s.length>0)return{port:parseInt(s[0].substring(12),10),protocol:e.fmt,maxMessageSize:i};let r=le.matchPrefix(n,"a=sctpmap:");if(r.length>0){let o=r[0].substring(10).split(" ");return{port:parseInt(o[0],10),protocol:o[1],maxMessageSize:i}}};le.writeSctpDescription=function(n,e){let t=[];return n.protocol!=="DTLS/SCTP"?t=["m="+n.kind+" 9 "+n.protocol+" "+e.protocol+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctp-port:"+e.port+`\r
`]:t=["m="+n.kind+" 9 "+n.protocol+" "+e.port+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctpmap:"+e.port+" "+e.protocol+` 65535\r
`],e.maxMessageSize!==void 0&&t.push("a=max-message-size:"+e.maxMessageSize+`\r
`),t.join("")};le.generateSessionId=function(){return Math.random().toString().substr(2,22)};le.writeSessionBoilerplate=function(n,e,t){let i,s=e!==void 0?e:2;return n?i=n:i=le.generateSessionId(),`v=0\r
o=`+(t||"thisisadapterortc")+" "+i+" "+s+` IN IP4 127.0.0.1\r
s=-\r
t=0 0\r
`};le.getDirection=function(n,e){let t=le.splitLines(n);for(let i=0;i<t.length;i++)switch(t[i]){case"a=sendrecv":case"a=sendonly":case"a=recvonly":case"a=inactive":return t[i].substring(2);default:}return e?le.getDirection(e):"sendrecv"};le.getKind=function(n){return le.splitLines(n)[0].split(" ")[0].substring(2)};le.isRejected=function(n){return n.split(" ",2)[1]==="0"};le.parseMLine=function(n){let t=le.splitLines(n)[0].substring(2).split(" ");return{kind:t[0],port:parseInt(t[1],10),protocol:t[2],fmt:t.slice(3).join(" ")}};le.parseOLine=function(n){let t=le.matchPrefix(n,"o=")[0].substring(2).split(" ");return{username:t[0],sessionId:t[1],sessionVersion:parseInt(t[2],10),netType:t[3],addressType:t[4],address:t[5]}};le.isValidSDP=function(n){if(typeof n!="string"||n.length===0)return!1;let e=le.splitLines(n);for(let t=0;t<e.length;t++)if(e[t].length<2||e[t].charAt(1)!=="=")return!1;return!0};typeof Q0=="object"&&(Q0.exports=le)});var ov=0,Dp=1,av=2;var to=1,lv=2,ua=3,mr=0,Vn=1,tn=2,zn=0,gr=1,Qn=2,Np=3,Up=4,Iu=5;var Yi=100,cv=101,hv=102,uv=103,fv=104,no=200,dv=201,pv=202,mv=203,zp=204,Op=205,ql=206,gv=207,Yl=208,xv=209,vv=210,yv=211,_v=212,Mv=213,Sv=214,Zh=0,jh=1,Jh=2,$o=3,Kh=4,Qh=5,eu=6,tu=7,Fp=0,bv=1,Ev=2,Es=0,$l=1,Zl=2,jl=3,io=4,Jl=5,Kl=6,Ql=7;var kp=300,so=301,fa=302,Lu=303,Du=304,Zn=1e3,ys=1001,nu=1002,xn=1003,Tv=1004;var ec=1005;var fi=1006,Nu=1007;var Xs=1008;var ei=1009,Bp=1010,Hp=1011,da=1012,Uu=1013,hs=1014,$i=1015,pn=1016,zu=1017,Ou=1018,qs=1020,Gp=35902,Vp=35899,Wp=1021,Xp=1022,Di=1023,Gs=1026,us=1027,Fu=1028,ku=1029,xr=1030,Bu=1031;var Hu=1033,tc=33776,nc=33777,ic=33778,sc=33779,Gu=35840,Vu=35841,Wu=35842,Xu=35843,qu=36196,Yu=37492,$u=37496,Zu=37488,ju=37489,rc=37490,Ju=37491,Ku=37808,Qu=37809,ef=37810,tf=37811,nf=37812,sf=37813,rf=37814,of=37815,af=37816,lf=37817,cf=37818,hf=37819,uf=37820,ff=37821,df=36492,pf=36494,mf=36495,gf=36283,xf=36284,oc=36285,vf=36286;var ul=2300,iu=2301,Yh=2302,vp=2303,yp=2400,_p=2401,Mp=2402;var wv=3200;var ac=0,Rv=1,Ys="",nn="srgb",fl="srgb-linear",dl="linear",Bt="srgb";var $h=7680;var Av=519,Cv=512,Pv=513,Iv=514,qp=515,Lv=516,Dv=517,Yp=518,$p=519,Zp=35044,lc=35048;var jp="300 es",Wi=2e3,Zo=2001;function xM(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function vM(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function pl(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Nv(){let n=pl("canvas");return n.style.display="block",n}var xx={},jo=null;function ml(...n){let e="THREE."+n.shift();jo?jo("log",e,...n):console.log(e,...n)}function Uv(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function st(...n){n=Uv(n);let e="THREE."+n.shift();if(jo)jo("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function lt(...n){n=Uv(n);let e="THREE."+n.shift();if(jo)jo("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Wr(...n){let e=n.join(" ");e in xx||(xx[e]=!0,st(...n))}function zv(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Ov={[Zh]:Zh,[Jh]:eu,[Kh]:Kh,[$o]:Qh,[jh]:jh,[eu]:Jh,[tu]:tu,[Qh]:$o},Ms=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],vx=1234567,al=Math.PI/180,Xr=180/Math.PI;function $s(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Yn[n&255]+Yn[n>>8&255]+Yn[n>>16&255]+Yn[n>>24&255]+"-"+Yn[e&255]+Yn[e>>8&255]+"-"+Yn[e>>16&15|64]+Yn[e>>24&255]+"-"+Yn[t&63|128]+Yn[t>>8&255]+"-"+Yn[t>>16&255]+Yn[t>>24&255]+Yn[i&255]+Yn[i>>8&255]+Yn[i>>16&255]+Yn[i>>24&255]).toLowerCase()}function Et(n,e,t){return Math.max(e,Math.min(t,n))}function Jp(n,e){return(n%e+e)%e}function yM(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function _M(n,e,t){return n!==e?(t-n)/(e-n):0}function ll(n,e,t){return(1-t)*n+t*e}function MM(n,e,t,i){return ll(n,e,1-Math.exp(-t*i))}function SM(n,e=1){return e-Math.abs(Jp(n,e*2)-e)}function bM(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function EM(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function TM(n,e){return n+Math.floor(Math.random()*(e-n+1))}function wM(n,e){return n+Math.random()*(e-n)}function RM(n){return n*(.5-Math.random())}function AM(n){n!==void 0&&(vx=n);let e=vx+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function CM(n){return n*al}function PM(n){return n*Xr}function IM(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function LM(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Kp(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function DM(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),h=o((e+i)/2),u=r((e-i)/2),f=o((e-i)/2),d=r((i-e)/2),m=o((i-e)/2);switch(s){case"XYX":n.set(a*h,l*u,l*f,a*c);break;case"YZY":n.set(l*f,a*h,l*u,a*c);break;case"ZXZ":n.set(l*u,l*f,a*h,a*c);break;case"XZX":n.set(a*h,l*m,l*d,a*c);break;case"YXY":n.set(l*d,a*h,l*m,a*c);break;case"ZYZ":n.set(l*m,l*d,a*h,a*c);break;default:st("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function yf(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Qp(n,e){if(e.constructor===Float32Array)return n;let t=yf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function e0(n,e){if(e.constructor===Float32Array)return n;let t=yf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var pa={DEG2RAD:al,RAD2DEG:Xr,generateUUID:$s,clamp:Et,euclideanModulo:Jp,mapLinear:yM,inverseLerp:_M,lerp:ll,damp:MM,pingpong:SM,smoothstep:bM,smootherstep:EM,randInt:TM,randFloat:wM,randFloatSpread:RM,seededRandom:AM,degToRad:CM,radToDeg:PM,isPowerOfTwo:IM,ceilPowerOfTwo:LM,floorPowerOfTwo:Kp,setQuaternionFromProperEuler:DM,normalize:e0,denormalize:Qp},o0=class o0{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};o0.prototype.isVector2=!0;var oe=o0,Mn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],f=r[o+0],d=r[o+1],m=r[o+2],_=r[o+3];if(u!==_||l!==f||c!==d||h!==m){let g=l*f+c*d+h*m+u*_;g<0&&(f=-f,d=-d,m=-m,_=-_,g=-g);let p=1-a;if(g<.9995){let v=Math.acos(g),b=Math.sin(v);p=Math.sin(p*v)/b,a=Math.sin(a*v)/b,l=l*p+f*a,c=c*p+d*a,h=h*p+m*a,u=u*p+_*a}else{l=l*p+f*a,c=c*p+d*a,h=h*p+m*a,u=u*p+_*a;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return e[t]=a*m+h*u+l*d-c*f,e[t+1]=l*m+h*f+c*u-a*d,e[t+2]=c*m+h*d+a*f-l*u,e[t+3]=h*m-a*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),f=l(i/2),d=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"YZX":this._x=f*h*u+c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u-f*d*m;break;case"XZY":this._x=f*h*u-c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u+f*d*m;break;default:st("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=i+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Et(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},a0=class a0{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(yx.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(yx.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),h=2*(a*t-r*s),u=2*(r*i-o*t);return this.x=t+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this.z=Et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this.z=Et(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Yd.copy(this).projectOnVector(e),this.sub(Yd)}reflect(e){return this.sub(Yd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};a0.prototype.isVector3=!0;var I=a0,Yd=new I,yx=new Mn,l0=class l0{constructor(e,t,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],m=i[8],_=s[0],g=s[3],p=s[6],v=s[1],b=s[4],y=s[7],S=s[2],E=s[5],M=s[8];return r[0]=o*_+a*v+l*S,r[3]=o*g+a*b+l*E,r[6]=o*p+a*y+l*M,r[1]=c*_+h*v+u*S,r[4]=c*g+h*b+u*E,r[7]=c*p+h*y+u*M,r[2]=f*_+d*v+m*S,r[5]=f*g+d*b+m*E,r[8]=f*p+d*y+m*M,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,m=t*u+i*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return e[0]=u*_,e[1]=(s*c-h*i)*_,e[2]=(a*i-s*o)*_,e[3]=f*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-a*t)*_,e[6]=d*_,e[7]=(i*l-c*t)*_,e[8]=(o*t-i*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Wr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply($d.makeScale(e,t)),this}rotate(e){return Wr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply($d.makeRotation(-e)),this}translate(e,t){return Wr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply($d.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};l0.prototype.isMatrix3=!0;var ht=l0,$d=new ht,_x=new ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Mx=new ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function NM(){let n={enabled:!0,workingColorSpace:fl,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Bt&&(s.r=Hs(s.r),s.g=Hs(s.g),s.b=Hs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Bt&&(s.r=Yo(s.r),s.g=Yo(s.g),s.b=Yo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ys?dl:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[fl]:{primaries:e,whitePoint:i,transfer:dl,toXYZ:_x,fromXYZ:Mx,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:nn},outputColorSpaceConfig:{drawingBufferColorSpace:nn}},[nn]:{primaries:e,whitePoint:i,transfer:Bt,toXYZ:_x,fromXYZ:Mx,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:nn}}}),n}var Ct=NM();function Hs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Yo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Co,su=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Co===void 0&&(Co=pl("canvas")),Co.width=e.width,Co.height=e.height;let s=Co.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Co}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=pl("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Hs(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Hs(t[i]/255)*255):t[i]=Hs(t[i]);return{data:t,width:e.width,height:e.height}}else return st("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},UM=0,Jo=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:UM++}),this.uuid=$s(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Zd(s[o].image)):r.push(Zd(s[o]))}else r=Zd(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Zd(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?su.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(st("Texture: Unable to serialize Texture."),{})}var zM=0,jd=new I,di=class n extends Ms{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=ys,s=ys,r=fi,o=Xs,a=Di,l=ei,c=n.DEFAULT_ANISOTROPY,h=Ys){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zM++}),this.uuid=$s(),this.name="",this.source=new Jo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new oe(0,0),this.repeat=new oe(1,1),this.center=new oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ht,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(jd).x}get height(){return this.source.getSize(jd).y}get depth(){return this.source.getSize(jd).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){st(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){st(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==kp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Zn:e.x=e.x-Math.floor(e.x);break;case ys:e.x=e.x<0?0:1;break;case nu:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Zn:e.y=e.y-Math.floor(e.y);break;case ys:e.y=e.y<0?0:1;break;case nu:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};di.DEFAULT_IMAGE=null;di.DEFAULT_MAPPING=kp;di.DEFAULT_ANISOTROPY=1;var c0=class c0{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],m=l[9],_=l[2],g=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,y=(d+1)/2,S=(p+1)/2,E=(h+f)/4,M=(u+_)/4,T=(m+g)/4;return b>y&&b>S?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=E/i,r=M/i):y>S?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=E/s,r=T/s):S<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),i=M/r,s=T/r),this.set(i,s,r,t),this}let v=Math.sqrt((g-m)*(g-m)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(u-_)/v,this.z=(f-h)/v,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this.z=Et(this.z,e.z,t.z),this.w=Et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this.z=Et(this.z,e,t),this.w=Et(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};c0.prototype.isVector4=!0;var sn=c0,ru=class extends Ms{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new sn(0,0,e,t),this.scissorTest=!1,this.viewport=new sn(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new di({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:fi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Jo(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},rn=class extends ru{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},gl=class extends di{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=ys,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ou=class extends di{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=ys,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Pu=class Pu{constructor(e,t,i,s,r,o,a,l,c,h,u,f,d,m,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,h,u,f,d,m,_,g)}set(e,t,i,s,r,o,a,l,c,h,u,f,d,m,_,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Pu().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Po.setFromMatrixColumn(e,0).length(),r=1/Po.setFromMatrixColumn(e,1).length(),o=1/Po.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,m=a*h,_=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+m*c,t[5]=f-_*c,t[9]=-a*l,t[2]=_-f*c,t[6]=m+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,m=c*h,_=c*u;t[0]=f+_*a,t[4]=m*a-d,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-m,t[6]=_+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,m=c*h,_=c*u;t[0]=f-_*a,t[4]=-o*u,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*h,t[9]=_-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,d=o*u,m=a*h,_=a*u;t[0]=l*h,t[4]=m*c-d,t[8]=f*c+_,t[1]=l*u,t[5]=_*c+f,t[9]=d*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,m=a*l,_=a*c;t[0]=l*h,t[4]=_-f*u,t[8]=m*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*u+m,t[10]=f-_*u}else if(e.order==="XZY"){let f=o*l,d=o*c,m=a*l,_=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+_,t[5]=o*h,t[9]=d*u-m,t[2]=m*u-d,t[6]=a*h,t[10]=_*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(OM,e,FM)}lookAt(e,t,i){let s=this.elements;return Ci.subVectors(e,t),Ci.lengthSq()===0&&(Ci.z=1),Ci.normalize(),or.crossVectors(i,Ci),or.lengthSq()===0&&(Math.abs(i.z)===1?Ci.x+=1e-4:Ci.z+=1e-4,Ci.normalize(),or.crossVectors(i,Ci)),or.normalize(),xh.crossVectors(Ci,or),s[0]=or.x,s[4]=xh.x,s[8]=Ci.x,s[1]=or.y,s[5]=xh.y,s[9]=Ci.y,s[2]=or.z,s[6]=xh.z,s[10]=Ci.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],m=i[2],_=i[6],g=i[10],p=i[14],v=i[3],b=i[7],y=i[11],S=i[15],E=s[0],M=s[4],T=s[8],C=s[12],A=s[1],L=s[5],N=s[9],F=s[13],D=s[2],B=s[6],W=s[10],k=s[14],j=s[3],H=s[7],$=s[11],te=s[15];return r[0]=o*E+a*A+l*D+c*j,r[4]=o*M+a*L+l*B+c*H,r[8]=o*T+a*N+l*W+c*$,r[12]=o*C+a*F+l*k+c*te,r[1]=h*E+u*A+f*D+d*j,r[5]=h*M+u*L+f*B+d*H,r[9]=h*T+u*N+f*W+d*$,r[13]=h*C+u*F+f*k+d*te,r[2]=m*E+_*A+g*D+p*j,r[6]=m*M+_*L+g*B+p*H,r[10]=m*T+_*N+g*W+p*$,r[14]=m*C+_*F+g*k+p*te,r[3]=v*E+b*A+y*D+S*j,r[7]=v*M+b*L+y*B+S*H,r[11]=v*T+b*N+y*W+S*$,r[15]=v*C+b*F+y*k+S*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],m=e[3],_=e[7],g=e[11],p=e[15],v=l*d-c*f,b=a*d-c*u,y=a*f-l*u,S=o*d-c*h,E=o*f-l*h,M=o*u-a*h;return t*(_*v-g*b+p*y)-i*(m*v-g*S+p*E)+s*(m*b-_*S+p*M)-r*(m*y-_*E+g*M)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],m=e[12],_=e[13],g=e[14],p=e[15],v=t*a-i*o,b=t*l-s*o,y=t*c-r*o,S=i*l-s*a,E=i*c-r*a,M=s*c-r*l,T=h*_-u*m,C=h*g-f*m,A=h*p-d*m,L=u*g-f*_,N=u*p-d*_,F=f*p-d*g,D=v*F-b*N+y*L+S*A-E*C+M*T;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/D;return e[0]=(a*F-l*N+c*L)*B,e[1]=(s*N-i*F-r*L)*B,e[2]=(_*M-g*E+p*S)*B,e[3]=(f*E-u*M-d*S)*B,e[4]=(l*A-o*F-c*C)*B,e[5]=(t*F-s*A+r*C)*B,e[6]=(g*y-m*M-p*b)*B,e[7]=(h*M-f*y+d*b)*B,e[8]=(o*N-a*A+c*T)*B,e[9]=(i*A-t*N-r*T)*B,e[10]=(m*E-_*y+p*v)*B,e[11]=(u*y-h*E-d*v)*B,e[12]=(a*C-o*L-l*T)*B,e[13]=(t*L-i*C+s*T)*B,e[14]=(_*b-m*S-g*v)*B,e[15]=(h*S-u*b+f*v)*B,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,m=r*u,_=o*h,g=o*u,p=a*u,v=l*c,b=l*h,y=l*u,S=i.x,E=i.y,M=i.z;return s[0]=(1-(_+p))*S,s[1]=(d+y)*S,s[2]=(m-b)*S,s[3]=0,s[4]=(d-y)*E,s[5]=(1-(f+p))*E,s[6]=(g+v)*E,s[7]=0,s[8]=(m+b)*M,s[9]=(g-v)*M,s[10]=(1-(f+_))*M,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=Po.set(s[0],s[1],s[2]).length(),a=Po.set(s[4],s[5],s[6]).length(),l=Po.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ns.copy(this);let c=1/o,h=1/a,u=1/l;return ns.elements[0]*=c,ns.elements[1]*=c,ns.elements[2]*=c,ns.elements[4]*=h,ns.elements[5]*=h,ns.elements[6]*=h,ns.elements[8]*=u,ns.elements[9]*=u,ns.elements[10]*=u,t.setFromRotationMatrix(ns),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,s,r,o,a=Wi,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(i-s),f=(t+e)/(t-e),d=(i+s)/(i-s),m,_;if(l)m=r/(o-r),_=o*r/(o-r);else if(a===Wi)m=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Zo)m=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Wi,l=!1){let c=this.elements,h=2/(t-e),u=2/(i-s),f=-(t+e)/(t-e),d=-(i+s)/(i-s),m,_;if(l)m=1/(o-r),_=o/(o-r);else if(a===Wi)m=-2/(o-r),_=-(o+r)/(o-r);else if(a===Zo)m=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Pu.prototype.isMatrix4=!0;var ct=Pu,Po=new I,ns=new ct,OM=new I(0,0,0),FM=new I(1,1,1),or=new I,xh=new I,Ci=new I,Sx=new ct,bx=new Mn,jn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Et(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Et(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Et(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Et(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:st("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Sx.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Sx,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return bx.setFromEuler(this),this.setFromQuaternion(bx,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};jn.DEFAULT_ORDER="XYZ";var Ko=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},kM=0,Ex=new I,Io=new Mn,Us=new ct,vh=new I,ja=new I,BM=new I,HM=new Mn,Tx=new I(1,0,0),wx=new I(0,1,0),Rx=new I(0,0,1),Ax={type:"added"},GM={type:"removed"},Lo={type:"childadded",child:null},Jd={type:"childremoved",child:null},vn=class n extends Ms{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:kM++}),this.uuid=$s(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new I,t=new jn,i=new Mn,s=new I(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ct},normalMatrix:{value:new ht}}),this.matrix=new ct,this.matrixWorld=new ct,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ko,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Io.setFromAxisAngle(e,t),this.quaternion.multiply(Io),this}rotateOnWorldAxis(e,t){return Io.setFromAxisAngle(e,t),this.quaternion.premultiply(Io),this}rotateX(e){return this.rotateOnAxis(Tx,e)}rotateY(e){return this.rotateOnAxis(wx,e)}rotateZ(e){return this.rotateOnAxis(Rx,e)}translateOnAxis(e,t){return Ex.copy(e).applyQuaternion(this.quaternion),this.position.add(Ex.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Tx,e)}translateY(e){return this.translateOnAxis(wx,e)}translateZ(e){return this.translateOnAxis(Rx,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Us.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?vh.copy(e):vh.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ja.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Us.lookAt(ja,vh,this.up):Us.lookAt(vh,ja,this.up),this.quaternion.setFromRotationMatrix(Us),s&&(Us.extractRotation(s.matrixWorld),Io.setFromRotationMatrix(Us),this.quaternion.premultiply(Io.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(lt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ax),Lo.child=e,this.dispatchEvent(Lo),Lo.child=null):lt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(GM),Jd.child=e,this.dispatchEvent(Jd),Jd.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Us.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Us.multiply(e.parent.matrixWorld)),e.applyMatrix4(Us),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ax),Lo.child=e,this.dispatchEvent(Lo),Lo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ja,e,BM),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ja,HM,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};vn.DEFAULT_UP=new I(0,1,0);vn.DEFAULT_MATRIX_AUTO_UPDATE=!0;vn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Tt=class extends vn{constructor(){super(),this.isGroup=!0,this.type="Group"}},VM={type:"move"},Qo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Tt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Tt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Tt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let g=t.getJointPose(_,i),p=this._getHandJoint(c,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(VM)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Tt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Fv={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ar={h:0,s:0,l:0},yh={h:0,s:0,l:0};function Kd(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Fe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=nn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ct.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Ct.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ct.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Ct.workingColorSpace){if(e=Jp(e,1),t=Et(t,0,1),i=Et(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Kd(o,r,e+1/3),this.g=Kd(o,r,e),this.b=Kd(o,r,e-1/3)}return Ct.colorSpaceToWorking(this,s),this}setStyle(e,t=nn){function i(r){r!==void 0&&parseFloat(r)<1&&st("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:st("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);st("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=nn){let i=Fv[e.toLowerCase()];return i!==void 0?this.setHex(i,t):st("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Hs(e.r),this.g=Hs(e.g),this.b=Hs(e.b),this}copyLinearToSRGB(e){return this.r=Yo(e.r),this.g=Yo(e.g),this.b=Yo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=nn){return Ct.workingToColorSpace($n.copy(this),e),Math.round(Et($n.r*255,0,255))*65536+Math.round(Et($n.g*255,0,255))*256+Math.round(Et($n.b*255,0,255))}getHexString(e=nn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ct.workingColorSpace){Ct.workingToColorSpace($n.copy(this),t);let i=$n.r,s=$n.g,r=$n.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ct.workingColorSpace){return Ct.workingToColorSpace($n.copy(this),t),e.r=$n.r,e.g=$n.g,e.b=$n.b,e}getStyle(e=nn){Ct.workingToColorSpace($n.copy(this),e);let t=$n.r,i=$n.g,s=$n.b;return e!==nn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(ar),this.setHSL(ar.h+e,ar.s+t,ar.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ar),e.getHSL(yh);let i=ll(ar.h,yh.h,t),s=ll(ar.s,yh.s,t),r=ll(ar.l,yh.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$n=new Fe;Fe.NAMES=Fv;var xl=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Fe(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},qr=class extends vn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new jn,this.environmentIntensity=1,this.environmentRotation=new jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},is=new I,zs=new I,Qd=new I,Os=new I,Do=new I,No=new I,Cx=new I,ep=new I,tp=new I,np=new I,ip=new sn,sp=new sn,rp=new sn,Bs=class n{constructor(e=new I,t=new I,i=new I){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),is.subVectors(e,t),s.cross(is);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){is.subVectors(s,t),zs.subVectors(i,t),Qd.subVectors(e,t);let o=is.dot(is),a=is.dot(zs),l=is.dot(Qd),c=zs.dot(zs),h=zs.dot(Qd),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,m=(o*h-a*l)*f;return r.set(1-d-m,m,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Os)===null?!1:Os.x>=0&&Os.y>=0&&Os.x+Os.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,Os)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Os.x),l.addScaledVector(o,Os.y),l.addScaledVector(a,Os.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return ip.setScalar(0),sp.setScalar(0),rp.setScalar(0),ip.fromBufferAttribute(e,t),sp.fromBufferAttribute(e,i),rp.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(ip,r.x),o.addScaledVector(sp,r.y),o.addScaledVector(rp,r.z),o}static isFrontFacing(e,t,i,s){return is.subVectors(i,t),zs.subVectors(e,t),is.cross(zs).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return is.subVectors(this.c,this.b),zs.subVectors(this.a,this.b),is.cross(zs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;Do.subVectors(s,i),No.subVectors(r,i),ep.subVectors(e,i);let l=Do.dot(ep),c=No.dot(ep);if(l<=0&&c<=0)return t.copy(i);tp.subVectors(e,s);let h=Do.dot(tp),u=No.dot(tp);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(i).addScaledVector(Do,o);np.subVectors(e,r);let d=Do.dot(np),m=No.dot(np);if(m>=0&&d<=m)return t.copy(r);let _=d*c-l*m;if(_<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(i).addScaledVector(No,a);let g=h*m-d*u;if(g<=0&&u-h>=0&&d-m>=0)return Cx.subVectors(r,s),a=(u-h)/(u-h+(d-m)),t.copy(s).addScaledVector(Cx,a);let p=1/(g+_+f);return o=_*p,a=f*p,t.copy(i).addScaledVector(Do,o).addScaledVector(No,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ss=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ss.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ss.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ss.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ss):ss.fromBufferAttribute(r,o),ss.applyMatrix4(e.matrixWorld),this.expandByPoint(ss);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),_h.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),_h.copy(i.boundingBox)),_h.applyMatrix4(e.matrixWorld),this.union(_h)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ss),ss.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ja),Mh.subVectors(this.max,Ja),Uo.subVectors(e.a,Ja),zo.subVectors(e.b,Ja),Oo.subVectors(e.c,Ja),lr.subVectors(zo,Uo),cr.subVectors(Oo,zo),Br.subVectors(Uo,Oo);let t=[0,-lr.z,lr.y,0,-cr.z,cr.y,0,-Br.z,Br.y,lr.z,0,-lr.x,cr.z,0,-cr.x,Br.z,0,-Br.x,-lr.y,lr.x,0,-cr.y,cr.x,0,-Br.y,Br.x,0];return!op(t,Uo,zo,Oo,Mh)||(t=[1,0,0,0,1,0,0,0,1],!op(t,Uo,zo,Oo,Mh))?!1:(Sh.crossVectors(lr,cr),t=[Sh.x,Sh.y,Sh.z],op(t,Uo,zo,Oo,Mh))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ss).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ss).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Fs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Fs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Fs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Fs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Fs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Fs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Fs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Fs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Fs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Fs=[new I,new I,new I,new I,new I,new I,new I,new I],ss=new I,_h=new Ss,Uo=new I,zo=new I,Oo=new I,lr=new I,cr=new I,Br=new I,Ja=new I,Mh=new I,Sh=new I,Hr=new I;function op(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Hr.fromArray(n,r);let a=s.x*Math.abs(Hr.x)+s.y*Math.abs(Hr.y)+s.z*Math.abs(Hr.z),l=e.dot(Hr),c=t.dot(Hr),h=i.dot(Hr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var _n=new I,bh=new oe,WM=0,hn=class extends Ms{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:WM++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Zp,this.updateRanges=[],this.gpuType=$i,this.version=0,this._normalizationScale=e!==void 0?yf(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)bh.fromBufferAttribute(this,t),bh.applyMatrix3(e),this.setXY(t,bh.x,bh.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)_n.fromBufferAttribute(this,t),_n.applyMatrix3(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)_n.fromBufferAttribute(this,t),_n.applyMatrix4(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)_n.fromBufferAttribute(this,t),_n.applyNormalMatrix(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)_n.fromBufferAttribute(this,t),_n.transformDirection(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Qp(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):e0(e,this.array)}};var vl=class extends hn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var yl=class extends hn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var je=class extends hn{constructor(e,t,i){super(new Float32Array(e),t,i)}},XM=new Ss,Ka=new I,ap=new I,bs=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):XM.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ka.subVectors(e,this.center);let t=Ka.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Ka,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ap.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ka.copy(e.center).add(ap)),this.expandByPoint(Ka.copy(e.center).sub(ap))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},qM=0,Vi=new ct,lp=new vn,Fo=new I,Pi=new Ss,Qa=new Ss,Un=new I,Ot=class n extends Ms{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qM++}),this.uuid=$s(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(xM(e)?yl:vl)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ht().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Vi.makeRotationFromQuaternion(e),this.applyMatrix4(Vi),this}rotateX(e){return Vi.makeRotationX(e),this.applyMatrix4(Vi),this}rotateY(e){return Vi.makeRotationY(e),this.applyMatrix4(Vi),this}rotateZ(e){return Vi.makeRotationZ(e),this.applyMatrix4(Vi),this}translate(e,t,i){return Vi.makeTranslation(e,t,i),this.applyMatrix4(Vi),this}scale(e,t,i){return Vi.makeScale(e,t,i),this.applyMatrix4(Vi),this}lookAt(e){return lp.lookAt(e),lp.updateMatrix(),this.applyMatrix4(lp.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fo).negate(),this.translate(Fo.x,Fo.y,Fo.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new je(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&st("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ss);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){lt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Pi.setFromBufferAttribute(r),this.morphTargetsRelative?(Un.addVectors(this.boundingBox.min,Pi.min),this.boundingBox.expandByPoint(Un),Un.addVectors(this.boundingBox.max,Pi.max),this.boundingBox.expandByPoint(Un)):(this.boundingBox.expandByPoint(Pi.min),this.boundingBox.expandByPoint(Pi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&lt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){lt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){let i=this.boundingSphere.center;if(Pi.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Qa.setFromBufferAttribute(a),this.morphTargetsRelative?(Un.addVectors(Pi.min,Qa.min),Pi.expandByPoint(Un),Un.addVectors(Pi.max,Qa.max),Pi.expandByPoint(Un)):(Pi.expandByPoint(Qa.min),Pi.expandByPoint(Qa.max))}Pi.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Un.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Un));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Un.fromBufferAttribute(a,c),l&&(Fo.fromBufferAttribute(e,c),Un.add(Fo)),s=Math.max(s,i.distanceToSquared(Un))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&lt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){lt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new hn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let C=0;C<i.count;C++)a[C]=new I,l[C]=new I;let h=new I,u=new I,f=new I,d=new oe,m=new oe,_=new oe,g=new I,p=new I;function v(C,A,L){c[C]=c[A]=c[L]=1,h.fromBufferAttribute(i,C),u.fromBufferAttribute(i,A),f.fromBufferAttribute(i,L),d.fromBufferAttribute(r,C),m.fromBufferAttribute(r,A),_.fromBufferAttribute(r,L),u.sub(h),f.sub(h),m.sub(d),_.sub(d);let N=1/(m.x*_.y-_.x*m.y);isFinite(N)&&(g.copy(u).multiplyScalar(_.y).addScaledVector(f,-m.y).multiplyScalar(N),p.copy(f).multiplyScalar(m.x).addScaledVector(u,-_.x).multiplyScalar(N),a[C].add(g),a[A].add(g),a[L].add(g),l[C].add(p),l[A].add(p),l[L].add(p))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let C=0,A=b.length;C<A;++C){let L=b[C],N=L.start,F=L.count;for(let D=N,B=N+F;D<B;D+=3)v(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let y=new I,S=new I,E=new I,M=new I;function T(C){E.fromBufferAttribute(s,C),M.copy(E);let A=a[C];y.copy(A),y.sub(E.multiplyScalar(E.dot(A))).normalize(),S.crossVectors(M,A);let N=S.dot(l[C])<0?-1:1;o.setXYZW(C,y.x,y.y,y.z,N)}for(let C=0,A=i.count;C<A;++C)c[C]&&T(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new hn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new I,r=new I,o=new I,a=new I,l=new I,c=new I,h=new I,u=new I;if(e)for(let f=0,d=e.count;f<d;f+=3){let m=e.getX(f+0),_=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,g),a.add(h),l.add(h),c.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Un.fromBufferAttribute(e,t),Un.normalize(),e.setXYZ(t,Un.x,Un.y,Un.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,m=0;for(let _=0,g=l.length;_<g;_++){a.isInterleavedBufferAttribute?d=l[_]*a.data.stride+a.offset:d=l[_]*h;for(let p=0;p<h;p++)f[m++]=c[d++]}return new hn(f,h,u)}if(this.index===null)return st("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,i);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},_l=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Zp,this.updateRanges=[],this.version=0,this.uuid=$s()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Px(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Px(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Px(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=$s()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var ui=new I,ea=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?yf(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)ui.fromBufferAttribute(this,t),ui.applyMatrix4(e),this.setXYZ(t,ui.x,ui.y,ui.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)ui.fromBufferAttribute(this,t),ui.applyNormalMatrix(e),this.setXYZ(t,ui.x,ui.y,ui.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)ui.fromBufferAttribute(this,t),ui.transformDirection(e),this.setXYZ(t,ui.x,ui.y,ui.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){ml("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new hn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ml("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Qp(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):e0(e,this.data.array)}},cp=new I,YM=new I,$M=new ht,rs=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=cp.subVectors(i,t).cross(YM.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(cp),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||$M.getNormalMatrix(e),s=this.coplanarPoint(cp).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ZM=0,Xi=class extends Ms{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ZM++}),this.uuid=$s(),this.name="",this.type="Material",this.blending=gr,this.side=mr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zp,this.blendDst=Op,this.blendEquation=Yi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Fe(0,0,0),this.blendAlpha=0,this.depthFunc=$o,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Av,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$h,this.stencilZFail=$h,this.stencilZPass=$h,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){st(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){st(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Fe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new rs().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new oe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new oe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ta=class extends Xi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Fe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ko,el=new I,Bo=new I,Ho=new I,Go=new oe,tl=new oe,kv=new ct,Eh=new I,nl=new I,Th=new I,Ix=new oe,hp=new oe,Lx=new oe,Ml=class extends vn{constructor(e=new ta){if(super(),this.isSprite=!0,this.type="Sprite",ko===void 0){ko=new Ot;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new _l(t,5);ko.setIndex([0,1,2,0,2,3]),ko.setAttribute("position",new ea(i,3,0,!1)),ko.setAttribute("uv",new ea(i,2,3,!1))}this.geometry=ko,this.material=e,this.center=new oe(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&lt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Bo.setFromMatrixScale(this.matrixWorld),kv.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ho.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Bo.multiplyScalar(-Ho.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;wh(Eh.set(-.5,-.5,0),Ho,o,Bo,s,r),wh(nl.set(.5,-.5,0),Ho,o,Bo,s,r),wh(Th.set(.5,.5,0),Ho,o,Bo,s,r),Ix.set(0,0),hp.set(1,0),Lx.set(1,1);let a=e.ray.intersectTriangle(Eh,nl,Th,!1,el);if(a===null&&(wh(nl.set(-.5,.5,0),Ho,o,Bo,s,r),hp.set(0,1),a=e.ray.intersectTriangle(Eh,Th,nl,!1,el),a===null))return;let l=e.ray.origin.distanceTo(el);l<e.near||l>e.far||t.push({distance:l,point:el.clone(),uv:Bs.getInterpolation(el,Eh,nl,Th,Ix,hp,Lx,new oe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function wh(n,e,t,i,s,r){Go.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(tl.x=r*Go.x-s*Go.y,tl.y=s*Go.x+r*Go.y):tl.copy(Go),n.copy(e),n.x+=tl.x,n.y+=tl.y,n.applyMatrix4(kv)}var ks=new I,up=new I,Rh=new I,Ah=new I,Yr=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ks)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ks.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ks.copy(this.origin).addScaledVector(this.direction,t),ks.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){up.copy(e).add(t).multiplyScalar(.5),Rh.copy(t).sub(e).normalize(),Ah.copy(this.origin).sub(up);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Rh),a=Ah.dot(this.direction),l=-Ah.dot(Rh),c=Ah.lengthSq(),h=Math.abs(1-o*o),u,f,d,m;if(h>0)if(u=o*l-a,f=o*a-l,m=r*h,u>=0)if(f>=-m)if(f<=m){let _=1/h;u*=_,f*=_,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(up).addScaledVector(Rh,f),d}intersectSphere(e,t){if(e.radius<0)return null;ks.subVectors(e.center,this.origin);let i=ks.dot(this.direction),s=ks.dot(ks)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,ks)!==null}intersectTriangle(e,t,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=e.x-o.x,f=e.y-o.y,d=e.z-o.z,m=t.x-o.x,_=t.y-o.y,g=t.z-o.z,p=i.x-o.x,v=i.y-o.y,b=i.z-o.z,y=Math.abs(l),S=Math.abs(c),E=Math.abs(h),M,T,C,A,L,N,F,D,B,W,k,j;if(y>=S&&y>=E?(C=l,N=u,B=m,j=p,l>=0?(M=c,T=h,A=f,L=d,F=_,D=g,W=v,k=b):(M=h,T=c,A=d,L=f,F=g,D=_,W=b,k=v)):S>=E?(C=c,N=f,B=_,j=v,c>=0?(M=h,T=l,A=d,L=u,F=g,D=m,W=b,k=p):(M=l,T=h,A=u,L=d,F=m,D=g,W=p,k=b)):(C=h,N=d,B=g,j=b,h>=0?(M=l,T=c,A=u,L=f,F=m,D=_,W=p,k=v):(M=c,T=l,A=f,L=u,F=_,D=m,W=v,k=p)),C===0)return null;let H=M/C,$=T/C,te=1/C,be=A-H*N,ze=L-$*N,Z=F-H*B,me=D-$*B,Ce=W-H*j,Ne=k-$*j,xe=Ce*me-Ne*Z,Oe=be*Ne-ze*Ce,Dt=Z*ze-me*be;if(s){if(xe<0||Oe<0||Dt<0)return null}else if((xe<0||Oe<0||Dt<0)&&(xe>0||Oe>0||Dt>0))return null;let Qe=xe+Oe+Dt;if(Qe===0)return null;let ft=te*(xe*N+Oe*B+Dt*j);return(Qe>0?ft<0:ft>0)?null:this.at(ft/Qe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},un=class extends Xi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=Fp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Dx=new ct,Gr=new Yr,Ch=new bs,Nx=new I,Ph=new I,Ih=new I,Lh=new I,fp=new I,Dh=new I,Ux=new I,Nh=new I,q=class extends vn{constructor(e=new Ot,t=new un){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Dh.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(fp.fromBufferAttribute(u,e),o?Dh.addScaledVector(fp,h):Dh.addScaledVector(fp.sub(t),h))}t.add(Dh)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ch.copy(i.boundingSphere),Ch.applyMatrix4(r),Gr.copy(e.ray).recast(e.near),!(Ch.containsPoint(Gr.origin)===!1&&(Gr.intersectSphere(Ch,Nx)===null||Gr.origin.distanceToSquared(Nx)>(e.far-e.near)**2))&&(Dx.copy(r).invert(),Gr.copy(e.ray).applyMatrix4(Dx),!(i.boundingBox!==null&&Gr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Gr)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=f.length;m<_;m++){let g=f[m],p=o[g.materialIndex],v=Math.max(g.start,d.start),b=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let y=v,S=b;y<S;y+=3){let E=a.getX(y),M=a.getX(y+1),T=a.getX(y+2);s=Uh(this,p,e,i,c,h,u,E,M,T),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let g=m,p=_;g<p;g+=3){let v=a.getX(g),b=a.getX(g+1),y=a.getX(g+2);s=Uh(this,o,e,i,c,h,u,v,b,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,_=f.length;m<_;m++){let g=f[m],p=o[g.materialIndex],v=Math.max(g.start,d.start),b=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let y=v,S=b;y<S;y+=3){let E=y,M=y+1,T=y+2;s=Uh(this,p,e,i,c,h,u,E,M,T),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let g=m,p=_;g<p;g+=3){let v=g,b=g+1,y=g+2;s=Uh(this,o,e,i,c,h,u,v,b,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function jM(n,e,t,i,s,r,o,a){let l;if(e.side===Vn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===mr,a),l===null)return null;Nh.copy(a),Nh.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Nh);return c<t.near||c>t.far?null:{distance:c,point:Nh.clone(),object:n}}function Uh(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,Ph),n.getVertexPosition(l,Ih),n.getVertexPosition(c,Lh);let h=jM(n,e,t,i,Ph,Ih,Lh,Ux);if(h){let u=new I;Bs.getBarycoord(Ux,Ph,Ih,Lh,u),s&&(h.uv=Bs.getInterpolatedAttribute(s,a,l,c,u,new oe)),r&&(h.uv1=Bs.getInterpolatedAttribute(r,a,l,c,u,new oe)),o&&(h.normal=Bs.getInterpolatedAttribute(o,a,l,c,u,new I),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new I,materialIndex:0};Bs.getNormal(Ph,Ih,Lh,f.normal),h.face=f,h.barycoord=u}return h}var Vs=class extends di{constructor(e=null,t=1,i=1,s,r,o,a,l,c=xn,h=xn,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var na=class extends hn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Vo=new ct,zx=new ct,zh=[],Ox=new Ss,JM=new ct,il=new q,sl=new bs,Jn=class extends q{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new na(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,JM)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ss),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Vo),Ox.copy(e.boundingBox).applyMatrix4(Vo),this.boundingBox.union(Ox)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new bs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Vo),sl.copy(e.boundingSphere).applyMatrix4(Vo),this.boundingSphere.union(sl)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(il.geometry=this.geometry,il.material=this.material,il.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),sl.copy(this.boundingSphere),sl.applyMatrix4(i),e.ray.intersectsSphere(sl)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Vo),zx.multiplyMatrices(i,Vo),il.matrixWorld=zx,il.raycast(e,zh);for(let o=0,a=zh.length;o<a;o++){let l=zh[o];l.instanceId=r,l.object=this,t.push(l)}zh.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new na(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Vs(new Float32Array(s*this.count),s,this.count,Fu,$i));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Vr=new bs,KM=new oe(.5,.5),Oh=new I,ur=class{constructor(e=new rs,t=new rs,i=new rs,s=new rs,r=new rs,o=new rs){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Wi,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],m=r[8],_=r[9],g=r[10],p=r[11],v=r[12],b=r[13],y=r[14],S=r[15];if(s[0].setComponents(c-o,d-h,p-m,S-v).normalize(),s[1].setComponents(c+o,d+h,p+m,S+v).normalize(),s[2].setComponents(c+a,d+u,p+_,S+b).normalize(),s[3].setComponents(c-a,d-u,p-_,S-b).normalize(),i)s[4].setComponents(l,f,g,y).normalize(),s[5].setComponents(c-l,d-f,p-g,S-y).normalize();else if(s[4].setComponents(c-l,d-f,p-g,S-y).normalize(),t===Wi)s[5].setComponents(c+l,d+f,p+g,S+y).normalize();else if(t===Zo)s[5].setComponents(l,f,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Vr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Vr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Vr)}intersectsSprite(e){Vr.center.set(0,0,0);let t=KM.distanceTo(e.center);return Vr.radius=.7071067811865476+t,Vr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Vr)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Oh.x=s.normal.x>0?e.max.x:e.min.x,Oh.y=s.normal.y>0?e.max.y:e.min.y,Oh.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Oh)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Fx=new ct,au=class n{constructor(){this.coordinateSystem=Wi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Fx.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new ur),i[s].setFromProjectionMatrix(Fx,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ur),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var ia=class extends Xi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Fe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},lu=new I,cu=new I,kx=new ct,rl=new Yr,Fh=new bs,dp=new I,Bx=new I,hu=class extends vn{constructor(e=new Ot,t=new ia){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)lu.fromBufferAttribute(t,s-1),cu.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=lu.distanceTo(cu);e.setAttribute("lineDistance",new je(i,1))}else st("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Fh.copy(i.boundingSphere),Fh.applyMatrix4(s),Fh.radius+=r,e.ray.intersectsSphere(Fh)===!1)return;kx.copy(s).invert(),rl.copy(e.ray).applyMatrix4(kx);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let _=d,g=m-1;_<g;_+=c){let p=h.getX(_),v=h.getX(_+1),b=kh(this,e,rl,l,p,v,_);b&&t.push(b)}if(this.isLineLoop){let _=h.getX(m-1),g=h.getX(d),p=kh(this,e,rl,l,_,g,m-1);p&&t.push(p)}}else{let d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let _=d,g=m-1;_<g;_+=c){let p=kh(this,e,rl,l,_,_+1,_);p&&t.push(p)}if(this.isLineLoop){let _=kh(this,e,rl,l,m-1,d,m-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function kh(n,e,t,i,s,r,o){let a=n.geometry.attributes.position;if(lu.fromBufferAttribute(a,s),cu.fromBufferAttribute(a,r),t.distanceSqToSegment(lu,cu,dp,Bx)>i)return;dp.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(dp);if(!(c<e.near||c>e.far))return{distance:c,point:Bx.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var Hx=new I,Gx=new I,Sl=class extends hu{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Hx.fromBufferAttribute(t,s),Gx.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Hx.distanceTo(Gx);e.setAttribute("lineDistance",new je(i,1))}else st("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var sa=class extends Xi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Fe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Vx=new ct,Sp=new Yr,Bh=new bs,Hh=new I,$r=class extends vn{constructor(e=new Ot,t=new sa){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Bh.copy(i.boundingSphere),Bh.applyMatrix4(s),Bh.radius+=r,e.ray.intersectsSphere(Bh)===!1)return;Vx.copy(s).invert(),Sp.copy(e.ray).applyMatrix4(Vx);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let m=f,_=d;m<_;m++){let g=c.getX(m);Hh.fromBufferAttribute(u,g),Wx(Hh,g,l,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let m=f,_=d;m<_;m++)Hh.fromBufferAttribute(u,m),Wx(Hh,m,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Wx(n,e,t,i,s,r,o){let a=Sp.distanceSqToPoint(n);if(a<t){let l=new I;Sp.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var bl=class extends di{constructor(e=[],t=so,i,s,r,o,a,l,c,h){super(e,t,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},qi=class extends di{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var os=class extends di{constructor(e,t,i=hs,s,r,o,a=xn,l=xn,c,h=Gs,u=1){if(h!==Gs&&h!==us)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Jo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},El=class extends os{constructor(e,t=hs,i=so,s,r,o=xn,a=xn,l,c=Gs){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,i,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Tl=class extends di{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ae=class n extends Ot{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,i,t,e,o,r,0),m("z","y","x",1,-1,i,t,-e,o,r,1),m("x","z","y",1,1,e,i,t,s,o,2),m("x","z","y",1,-1,e,i,-t,s,o,3),m("x","y","z",1,-1,e,t,i,s,r,4),m("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new je(c,3)),this.setAttribute("normal",new je(h,3)),this.setAttribute("uv",new je(u,2));function m(_,g,p,v,b,y,S,E,M,T,C){let A=y/M,L=S/T,N=y/2,F=S/2,D=E/2,B=M+1,W=T+1,k=0,j=0,H=new I;for(let $=0;$<W;$++){let te=$*L-F;for(let be=0;be<B;be++){let ze=be*A-N;H[_]=ze*v,H[g]=te*b,H[p]=D,c.push(H.x,H.y,H.z),H[_]=0,H[g]=0,H[p]=E>0?1:-1,h.push(H.x,H.y,H.z),u.push(be/M),u.push(1-$/T),k+=1}}for(let $=0;$<T;$++)for(let te=0;te<M;te++){let be=f+te+B*$,ze=f+te+B*($+1),Z=f+(te+1)+B*($+1),me=f+(te+1)+B*$;l.push(be,ze,me),l.push(ze,Z,me),j+=6}a.addGroup(d,j,C),d+=j,f+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},as=class n extends Ot{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=t/2,u=Math.PI/2*e,f=t,d=2*u+f,m=i*2+r,_=s+1,g=new I,p=new I;for(let v=0;v<=m;v++){let b=0,y=0,S=0,E=0;if(v<=i){let C=v/i,A=C*Math.PI/2;y=-h-e*Math.cos(A),S=e*Math.sin(A),E=-e*Math.cos(A),b=C*u}else if(v<=i+r){let C=(v-i)/r;y=-h+C*t,S=e,E=0,b=u+C*f}else{let C=(v-i-r)/i,A=C*Math.PI/2;y=h+e*Math.sin(A),S=e*Math.cos(A),E=e*Math.sin(A),b=u+f+C*u}let M=Math.max(0,Math.min(1,b/d)),T=0;v===0?T=.5/s:v===m&&(T=-.5/s);for(let C=0;C<=s;C++){let A=C/s,L=A*Math.PI*2,N=Math.sin(L),F=Math.cos(L);p.x=-S*F,p.y=y,p.z=S*N,a.push(p.x,p.y,p.z),g.set(-S*F,E,S*N),g.normalize(),l.push(g.x,g.y,g.z),c.push(A+T,M)}if(v>0){let C=(v-1)*_;for(let A=0;A<s;A++){let L=C+A,N=C+A+1,F=v*_+A,D=v*_+A+1;o.push(L,N,F),o.push(N,D,F)}}}this.setIndex(o),this.setAttribute("position",new je(a,3)),this.setAttribute("normal",new je(l,3)),this.setAttribute("uv",new je(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Ws=class n extends Ot{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new I,h=new oe;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=i+u/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new je(o,3)),this.setAttribute("normal",new je(a,3)),this.setAttribute("uv",new je(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ot=class n extends Ot{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],m=0,_=[],g=i/2,p=0;v(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new je(u,3)),this.setAttribute("normal",new je(f,3)),this.setAttribute("uv",new je(d,2));function v(){let y=new I,S=new I,E=0,M=(t-e)/i;for(let T=0;T<=r;T++){let C=[],A=T/r,L=A*(t-e)+e;for(let N=0;N<=s;N++){let F=N/s,D=F*l+a,B=Math.sin(D),W=Math.cos(D);S.x=L*B,S.y=-A*i+g,S.z=L*W,u.push(S.x,S.y,S.z),y.set(B,M,W).normalize(),f.push(y.x,y.y,y.z),d.push(F,1-A),C.push(m++)}_.push(C)}for(let T=0;T<s;T++)for(let C=0;C<r;C++){let A=_[C][T],L=_[C+1][T],N=_[C+1][T+1],F=_[C][T+1];(e>0||C!==0)&&(h.push(A,L,F),E+=3),(t>0||C!==r-1)&&(h.push(L,N,F),E+=3)}c.addGroup(p,E,0),p+=E}function b(y){let S=m,E=new oe,M=new I,T=0,C=y===!0?e:t,A=y===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,g*A,0),f.push(0,A,0),d.push(.5,.5),m++;let L=m;for(let N=0;N<=s;N++){let D=N/s*l+a,B=Math.cos(D),W=Math.sin(D);M.x=C*W,M.y=g*A,M.z=C*B,u.push(M.x,M.y,M.z),f.push(0,A,0),E.x=B*.5+.5,E.y=W*.5*A+.5,d.push(E.x,E.y),m++}for(let N=0;N<s;N++){let F=S+N,D=L+N;y===!0?h.push(D,D+1,F):h.push(D+1,D,F),T+=3}c.addGroup(p,T,y===!0?1:2),p+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ls=class n extends ot{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},wl=class n extends Ot{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new je(r,3)),this.setAttribute("normal",new je(r.slice(),3)),this.setAttribute("uv",new je(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let b=new I,y=new I,S=new I;for(let E=0;E<t.length;E+=3)d(t[E+0],b),d(t[E+1],y),d(t[E+2],S),l(b,y,S,v)}function l(v,b,y,S){let E=S+1,M=[];for(let T=0;T<=E;T++){M[T]=[];let C=v.clone().lerp(y,T/E),A=b.clone().lerp(y,T/E),L=E-T;for(let N=0;N<=L;N++)N===0&&T===E?M[T][N]=C:M[T][N]=C.clone().lerp(A,N/L)}for(let T=0;T<E;T++)for(let C=0;C<2*(E-T)-1;C++){let A=Math.floor(C/2);C%2===0?(f(M[T][A+1]),f(M[T+1][A]),f(M[T][A])):(f(M[T][A+1]),f(M[T+1][A+1]),f(M[T+1][A]))}}function c(v){let b=new I;for(let y=0;y<r.length;y+=3)b.x=r[y+0],b.y=r[y+1],b.z=r[y+2],b.normalize().multiplyScalar(v),r[y+0]=b.x,r[y+1]=b.y,r[y+2]=b.z}function h(){let v=new I;for(let b=0;b<r.length;b+=3){v.x=r[b+0],v.y=r[b+1],v.z=r[b+2];let y=g(v)/2/Math.PI+.5,S=p(v)/Math.PI+.5;o.push(y,1-S)}m(),u()}function u(){for(let v=0;v<o.length;v+=6){let b=o[v+0],y=o[v+2],S=o[v+4],E=Math.max(b,y,S),M=Math.min(b,y,S);E>.9&&M<.1&&(b<.2&&(o[v+0]+=1),y<.2&&(o[v+2]+=1),S<.2&&(o[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,b){let y=v*3;b.x=e[y+0],b.y=e[y+1],b.z=e[y+2]}function m(){let v=new I,b=new I,y=new I,S=new I,E=new oe,M=new oe,T=new oe;for(let C=0,A=0;C<r.length;C+=9,A+=6){v.set(r[C+0],r[C+1],r[C+2]),b.set(r[C+3],r[C+4],r[C+5]),y.set(r[C+6],r[C+7],r[C+8]),E.set(o[A+0],o[A+1]),M.set(o[A+2],o[A+3]),T.set(o[A+4],o[A+5]),S.copy(v).add(b).add(y).divideScalar(3);let L=g(S);_(E,A+0,v,L),_(M,A+2,b,L),_(T,A+4,y,L)}}function _(v,b,y,S){S<0&&v.x===1&&(o[b]=v.x-1),y.x===0&&y.z===0&&(o[b]=S/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var Ii=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){st("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],f=i[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new oe:new I);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new I,s=[],r=[],o=[],a=new I,l=new ct;for(let d=0;d<=e;d++){let m=d/e;s[d]=this.getTangentAt(m,new I)}r[0]=new I,o[0]=new I;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Et(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(Et(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ra=class extends Ii{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new oe){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},uu=class extends ra{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function t0(){let n=0,e=0,t=0,i=0;function s(r,o,a,l){n=r,e=a,t=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var Xx=new I,qx=new I,pp=new t0,mp=new t0,gp=new t0,fu=class extends Ii{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new I){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(qx.subVectors(s[0],s[1]).add(s[0]),c=qx);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Xx.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Xx),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);_<1e-4&&(_=1),m<1e-4&&(m=_),g<1e-4&&(g=_),pp.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,m,_,g),mp.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,m,_,g),gp.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,m,_,g)}else this.curveType==="catmullrom"&&(pp.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),mp.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),gp.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(pp.calc(l),mp.calc(l),gp.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new I().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Yx(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,l=n*a;return(2*t-2*i+r+o)*l+(-3*t+3*i-2*r-o)*a+r*n+t}function QM(n,e){let t=1-n;return t*t*e}function eS(n,e){return 2*(1-n)*n*e}function tS(n,e){return n*n*e}function cl(n,e,t,i){return QM(n,e)+eS(n,t)+tS(n,i)}function nS(n,e){let t=1-n;return t*t*t*e}function iS(n,e){let t=1-n;return 3*t*t*n*e}function sS(n,e){return 3*(1-n)*n*n*e}function rS(n,e){return n*n*n*e}function hl(n,e,t,i,s){return nS(n,e)+iS(n,t)+sS(n,i)+rS(n,s)}var Rl=class extends Ii{constructor(e=new oe,t=new oe,i=new oe,s=new oe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new oe){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(hl(e,s.x,r.x,o.x,a.x),hl(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},du=class extends Ii{constructor(e=new I,t=new I,i=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new I){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(hl(e,s.x,r.x,o.x,a.x),hl(e,s.y,r.y,o.y,a.y),hl(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Al=class extends Ii{constructor(e=new oe,t=new oe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new oe){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new oe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},pu=class extends Ii{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Cl=class extends Ii{constructor(e=new oe,t=new oe,i=new oe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new oe){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(cl(e,s.x,r.x,o.x),cl(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},mu=class extends Ii{constructor(e=new I,t=new I,i=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new I){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(cl(e,s.x,r.x,o.x),cl(e,s.y,r.y,o.y),cl(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Pl=class extends Ii{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new oe){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(Yx(a,l.x,c.x,h.x,u.x),Yx(a,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new oe().fromArray(s))}return this}},bp=Object.freeze({__proto__:null,ArcCurve:uu,CatmullRomCurve3:fu,CubicBezierCurve:Rl,CubicBezierCurve3:du,EllipseCurve:ra,LineCurve:Al,LineCurve3:pu,QuadraticBezierCurve:Cl,QuadraticBezierCurve3:mu,SplineCurve:Pl}),gu=class extends Ii{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new bp[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new bp[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Il=class extends gu{constructor(e){super(),this.type="Path",this.currentPoint=new oe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Al(this.currentPoint.clone(),new oe(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new Cl(this.currentPoint.clone(),new oe(e,t),new oe(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let a=new Rl(this.currentPoint.clone(),new oe(e,t),new oe(i,s),new oe(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Pl(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,r,o,a,l),this}absellipse(e,t,i,s,r,o,a,l){let c=new ra(e,t,i,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Kn=class extends Il{constructor(e){super(e),this.uuid=$s(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Il().fromJSON(s))}return this}};function oS(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=Bv(n,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=uS(n,e,r,t)),n.length>80*t){a=n[0],l=n[1];let h=a,u=l;for(let f=t;f<s;f+=t){let d=n[f],m=n[f+1];d<a&&(a=d),m<l&&(l=m),d>h&&(h=d),m>u&&(u=m)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Ll(r,o,t,a,l,c,0),o}function Bv(n,e,t,i,s){let r;if(s===SS(n,e,t,i)>0)for(let o=e;o<t;o+=i)r=$x(o/i|0,n[o],n[o+1],r);else for(let o=t-i;o>=e;o-=i)r=$x(o/i|0,n[o],n[o+1],r);return r&&oa(r,r.next)&&(Nl(r),r=r.next),r}function Zr(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(oa(t,t.next)||cn(t.prev,t,t.next)===0)){if(Nl(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Ll(n,e,t,i,s,r,o){if(!n)return;!o&&r&&gS(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?lS(n,i,s,r):aS(n)){e.push(l.i,n.i,c.i),Nl(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=cS(Zr(n),e),Ll(n,e,t,i,s,r,2)):o===2&&hS(n,e,t,i,s,r):Ll(Zr(n),e,t,i,s,r,1);break}}}function aS(n){let e=n.prev,t=n,i=n.next;if(cn(e,t,i)>=0)return!1;let s=e.x,r=t.x,o=i.x,a=e.y,l=t.y,c=i.y,h=Math.min(s,r,o),u=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c),m=i.next;for(;m!==e;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&ol(s,a,r,l,o,c,m.x,m.y)&&cn(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function lS(n,e,t,i){let s=n.prev,r=n,o=n.next;if(cn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,l,c),m=Math.min(h,u,f),_=Math.max(a,l,c),g=Math.max(h,u,f),p=Ep(d,m,e,t,i),v=Ep(_,g,e,t,i),b=n.prevZ,y=n.nextZ;for(;b&&b.z>=p&&y&&y.z<=v;){if(b.x>=d&&b.x<=_&&b.y>=m&&b.y<=g&&b!==s&&b!==o&&ol(a,h,l,u,c,f,b.x,b.y)&&cn(b.prev,b,b.next)>=0||(b=b.prevZ,y.x>=d&&y.x<=_&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&ol(a,h,l,u,c,f,y.x,y.y)&&cn(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;b&&b.z>=p;){if(b.x>=d&&b.x<=_&&b.y>=m&&b.y<=g&&b!==s&&b!==o&&ol(a,h,l,u,c,f,b.x,b.y)&&cn(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;y&&y.z<=v;){if(y.x>=d&&y.x<=_&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&ol(a,h,l,u,c,f,y.x,y.y)&&cn(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function cS(n,e){let t=n;do{let i=t.prev,s=t.next.next;!oa(i,s)&&Gv(i,t,t.next,s)&&Dl(i,s)&&Dl(s,i)&&(e.push(i.i,t.i,s.i),Nl(t),Nl(t.next),t=n=s),t=t.next}while(t!==n);return Zr(t)}function hS(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&yS(o,a)){let l=Vv(o,a);o=Zr(o,o.next),l=Zr(l,l.next),Ll(o,e,t,i,s,r,0),Ll(l,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function uS(n,e,t,i){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*i,l=r<o-1?e[r+1]*i:n.length,c=Bv(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(vS(c))}s.sort(fS);for(let r=0;r<s.length;r++)t=dS(s[r],t);return t}function fS(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function dS(n,e){let t=pS(n,e);if(!t)return e;let i=Vv(t,n);return Zr(i,i.next),Zr(t,t.next)}function pS(n,e){let t=e,i=n.x,s=n.y,r=-1/0,o;if(oa(n,t))return t;do{if(oa(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=i&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&Hv(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){let u=Math.abs(s-t.y)/(i-t.x);Dl(t,n)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&mS(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function mS(n,e){return cn(n.prev,n,e.prev)<0&&cn(e.next,n,n.next)<0}function gS(n,e,t,i){let s=n;do s.z===0&&(s.z=Ep(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,xS(s)}function xS(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let o=i,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,t*=2}while(e>1);return n}function Ep(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function vS(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Hv(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function ol(n,e,t,i,s,r,o,a){return!(n===o&&e===a)&&Hv(n,e,t,i,s,r,o,a)}function yS(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!_S(n,e)&&(Dl(n,e)&&Dl(e,n)&&MS(n,e)&&(cn(n.prev,n,e.prev)||cn(n,e.prev,e))||oa(n,e)&&cn(n.prev,n,n.next)>0&&cn(e.prev,e,e.next)>0)}function cn(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function oa(n,e){return n.x===e.x&&n.y===e.y}function Gv(n,e,t,i){let s=Vh(cn(n,e,t)),r=Vh(cn(n,e,i)),o=Vh(cn(t,i,n)),a=Vh(cn(t,i,e));return!!(s!==r&&o!==a||s===0&&Gh(n,t,e)||r===0&&Gh(n,i,e)||o===0&&Gh(t,n,i)||a===0&&Gh(t,e,i))}function Gh(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Vh(n){return n>0?1:n<0?-1:0}function _S(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Gv(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Dl(n,e){return cn(n.prev,n,n.next)<0?cn(n,e,n.next)>=0&&cn(n,n.prev,e)>=0:cn(n,e,n.prev)<0||cn(n,n.next,e)<0}function MS(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Vv(n,e){let t=Tp(n.i,n.x,n.y),i=Tp(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function $x(n,e,t,i){let s=Tp(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Nl(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Tp(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function SS(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var wp=class{static triangulate(e,t,i=2){return oS(e,t,i)}},_s=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];Zx(e),jx(i,e);let o=e.length;t.forEach(Zx);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,jx(i,t[l]);let a=wp.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Zx(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function jx(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var cs=class n extends Ot{constructor(e=new Kn([new oe(.5,.5),new oe(-.5,.5),new oe(-.5,-.5),new oe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new je(s,3)),this.setAttribute("uv",new je(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:bS,b,y=!1,S,E,M,T;if(p){b=p.getSpacedPoints(h),y=!0,f=!1;let ie=p.isCatmullRomCurve3?p.closed:!1;S=p.computeFrenetFrames(h,ie),E=new I,M=new I,T=new I}f||(g=0,d=0,m=0,_=0);let C=a.extractPoints(c),A=C.shape,L=C.holes;if(!_s.isClockWise(A)){A=A.reverse();for(let ie=0,de=L.length;ie<de;ie++){let pe=L[ie];_s.isClockWise(pe)&&(L[ie]=pe.reverse())}}function F(ie){let pe=10000000000000001e-36,Le=ie[0];for(let Me=1;Me<=ie.length;Me++){let at=Me%ie.length,Be=ie[at],pt=Be.x-Le.x,ae=Be.y-Le.y,Ue=pt*pt+ae*ae,U=Math.max(Math.abs(Be.x),Math.abs(Be.y),Math.abs(Le.x),Math.abs(Le.y)),mt=pe*U*U;if(Ue<=mt){ie.splice(at,1),Me--;continue}Le=Be}}F(A),L.forEach(F);let D=L.length,B=A;for(let ie=0;ie<D;ie++){let de=L[ie];A=A.concat(de)}function W(ie,de,pe){return de||lt("ExtrudeGeometry: vec does not exist"),ie.clone().addScaledVector(de,pe)}let k=A.length;function j(ie,de,pe){let Le,Me,at,Be=ie.x-de.x,pt=ie.y-de.y,ae=pe.x-ie.x,Ue=pe.y-ie.y,U=Be*Be+pt*pt,mt=Be*Ue-pt*ae;if(Math.abs(mt)>Number.EPSILON){let $e=Math.sqrt(U),Mt=Math.sqrt(ae*ae+Ue*Ue),ue=de.x-pt/$e,Ft=de.y+Be/$e,qe=pe.x-Ue/Mt,it=pe.y+ae/Mt,P=((qe-ue)*Ue-(it-Ft)*ae)/(Be*Ue-pt*ae);Le=ue+Be*P-ie.x,Me=Ft+pt*P-ie.y;let w=Le*Le+Me*Me;if(w<=2)return new oe(Le,Me);at=Math.sqrt(w/2)}else{let $e=!1;Be>Number.EPSILON?ae>Number.EPSILON&&($e=!0):Be<-Number.EPSILON?ae<-Number.EPSILON&&($e=!0):Math.sign(pt)===Math.sign(Ue)&&($e=!0),$e?(Le=-pt,Me=Be,at=Math.sqrt(U)):(Le=Be,Me=pt,at=Math.sqrt(U/2))}return new oe(Le/at,Me/at)}let H=[];for(let ie=0,de=B.length,pe=de-1,Le=ie+1;ie<de;ie++,pe++,Le++)pe===de&&(pe=0),Le===de&&(Le=0),H[ie]=j(B[ie],B[pe],B[Le]);let $=[],te,be=H.concat();for(let ie=0,de=D;ie<de;ie++){let pe=L[ie];te=[];for(let Le=0,Me=pe.length,at=Me-1,Be=Le+1;Le<Me;Le++,at++,Be++)at===Me&&(at=0),Be===Me&&(Be=0),te[Le]=j(pe[Le],pe[at],pe[Be]);$.push(te),be=be.concat(te)}let ze;if(g===0)ze=_s.triangulateShape(B,L);else{let ie=[],de=[];for(let pe=0;pe<g;pe++){let Le=pe/g,Me=d*Math.cos(Le*Math.PI/2),at=m*Math.sin(Le*Math.PI/2)+_;for(let Be=0,pt=B.length;Be<pt;Be++){let ae=W(B[Be],H[Be],at);Oe(ae.x,ae.y,-Me),Le===0&&ie.push(ae)}for(let Be=0,pt=D;Be<pt;Be++){let ae=L[Be];te=$[Be];let Ue=[];for(let U=0,mt=ae.length;U<mt;U++){let $e=W(ae[U],te[U],at);Oe($e.x,$e.y,-Me),Le===0&&Ue.push($e)}Le===0&&de.push(Ue)}}ze=_s.triangulateShape(ie,de)}let Z=ze.length,me=m+_;for(let ie=0;ie<k;ie++){let de=f?W(A[ie],be[ie],me):A[ie];y?(M.copy(S.normals[0]).multiplyScalar(de.x),E.copy(S.binormals[0]).multiplyScalar(de.y),T.copy(b[0]).add(M).add(E),Oe(T.x,T.y,T.z)):Oe(de.x,de.y,0)}for(let ie=1;ie<=h;ie++)for(let de=0;de<k;de++){let pe=f?W(A[de],be[de],me):A[de];y?(M.copy(S.normals[ie]).multiplyScalar(pe.x),E.copy(S.binormals[ie]).multiplyScalar(pe.y),T.copy(b[ie]).add(M).add(E),Oe(T.x,T.y,T.z)):Oe(pe.x,pe.y,u/h*ie)}for(let ie=g-1;ie>=0;ie--){let de=ie/g,pe=d*Math.cos(de*Math.PI/2),Le=m*Math.sin(de*Math.PI/2)+_;for(let Me=0,at=B.length;Me<at;Me++){let Be=W(B[Me],H[Me],Le);Oe(Be.x,Be.y,u+pe)}for(let Me=0,at=L.length;Me<at;Me++){let Be=L[Me];te=$[Me];for(let pt=0,ae=Be.length;pt<ae;pt++){let Ue=W(Be[pt],te[pt],Le);y?Oe(Ue.x,Ue.y+b[h-1].y,b[h-1].x+pe):Oe(Ue.x,Ue.y,u+pe)}}}Ce(),Ne();function Ce(){let ie=s.length/3;if(f){let de=0,pe=k*de;for(let Le=0;Le<Z;Le++){let Me=ze[Le];Dt(Me[2]+pe,Me[1]+pe,Me[0]+pe)}de=h+g*2,pe=k*de;for(let Le=0;Le<Z;Le++){let Me=ze[Le];Dt(Me[0]+pe,Me[1]+pe,Me[2]+pe)}}else{for(let de=0;de<Z;de++){let pe=ze[de];Dt(pe[2],pe[1],pe[0])}for(let de=0;de<Z;de++){let pe=ze[de];Dt(pe[0]+k*h,pe[1]+k*h,pe[2]+k*h)}}i.addGroup(ie,s.length/3-ie,0)}function Ne(){let ie=s.length/3,de=0;xe(B,de),de+=B.length;for(let pe=0,Le=L.length;pe<Le;pe++){let Me=L[pe];xe(Me,de),de+=Me.length}i.addGroup(ie,s.length/3-ie,1)}function xe(ie,de){let pe=ie.length;for(;--pe>=0;){let Le=pe,Me=pe-1;Me<0&&(Me=ie.length-1);for(let at=0,Be=h+g*2;at<Be;at++){let pt=k*at,ae=k*(at+1),Ue=de+Le+pt,U=de+Me+pt,mt=de+Me+ae,$e=de+Le+ae;Qe(Ue,U,mt,$e)}}}function Oe(ie,de,pe){l.push(ie),l.push(de),l.push(pe)}function Dt(ie,de,pe){ft(ie),ft(de),ft(pe);let Le=s.length/3,Me=v.generateTopUV(i,s,Le-3,Le-2,Le-1);dt(Me[0]),dt(Me[1]),dt(Me[2])}function Qe(ie,de,pe,Le){ft(ie),ft(de),ft(Le),ft(de),ft(pe),ft(Le);let Me=s.length/3,at=v.generateSideWallUV(i,s,Me-6,Me-3,Me-2,Me-1);dt(at[0]),dt(at[1]),dt(at[3]),dt(at[1]),dt(at[2]),dt(at[3])}function ft(ie){s.push(l[ie*3+0]),s.push(l[ie*3+1]),s.push(l[ie*3+2])}function dt(ie){r.push(ie.x),r.push(ie.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return ES(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];i.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new bp[s.type]().fromJSON(s)),new n(i,e.options)}},bS={generateTopUV:function(n,e,t,i,s){let r=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],c=e[s*3],h=e[s*3+1];return[new oe(r,o),new oe(a,l),new oe(c,h)]},generateSideWallUV:function(n,e,t,i,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[i*3],h=e[i*3+1],u=e[i*3+2],f=e[s*3],d=e[s*3+1],m=e[s*3+2],_=e[r*3],g=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new oe(o,1-l),new oe(c,1-u),new oe(f,1-m),new oe(_,1-p)]:[new oe(a,1-l),new oe(h,1-u),new oe(d,1-m),new oe(g,1-p)]}};function ES(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var jr=class n extends wl{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Ul=class n extends Ot{constructor(e=[new oe(0,-.5),new oe(.5,0),new oe(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=Et(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,u=new I,f=new oe,d=new I,m=new I,_=new I,g=0,p=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:g=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,d.x=p*1,d.y=-g,d.z=p*0,_.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:g=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),l.push(d.x,d.y,d.z),_.copy(m)}for(let v=0;v<=t;v++){let b=i+v*h*s,y=Math.sin(b),S=Math.cos(b);for(let E=0;E<=e.length-1;E++){u.x=e[E].x*y,u.y=e[E].y,u.z=e[E].x*S,o.push(u.x,u.y,u.z),f.x=v/t,f.y=E/(e.length-1),a.push(f.x,f.y);let M=l[3*E+0]*y,T=l[3*E+1],C=l[3*E+0]*S;c.push(M,T,C)}}for(let v=0;v<t;v++)for(let b=0;b<e.length-1;b++){let y=b+v*e.length,S=y,E=y+e.length,M=y+e.length+1,T=y+1;r.push(S,E,T),r.push(M,T,E)}this.setIndex(r),this.setAttribute("position",new je(o,3)),this.setAttribute("uv",new je(a,2)),this.setAttribute("normal",new je(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},zl=class n extends wl{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Gn=class n extends Ot{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=e/a,f=t/l,d=[],m=[],_=[],g=[];for(let p=0;p<h;p++){let v=p*f-o;for(let b=0;b<c;b++){let y=b*u-r;m.push(y,-v,0),_.push(0,0,1),g.push(b/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<a;v++){let b=v+c*p,y=v+c*(p+1),S=v+1+c*(p+1),E=v+1+c*p;d.push(b,y,E),d.push(y,S,E)}this.setIndex(d),this.setAttribute("position",new je(m,3)),this.setAttribute("normal",new je(_,3)),this.setAttribute("uv",new je(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Ol=class n extends Ot{constructor(e=.5,t=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=e,f=(t-e)/s,d=new I,m=new oe;for(let _=0;_<=s;_++){for(let g=0;g<=i;g++){let p=r+g/i*o;d.x=u*Math.cos(p),d.y=u*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),m.x=(d.x/t+1)/2,m.y=(d.y/t+1)/2,h.push(m.x,m.y)}u+=f}for(let _=0;_<s;_++){let g=_*(i+1);for(let p=0;p<i;p++){let v=p+g,b=v,y=v+i+1,S=v+i+2,E=v+1;a.push(b,y,E),a.push(y,S,E)}}this.setIndex(a),this.setAttribute("position",new je(l,3)),this.setAttribute("normal",new je(c,3)),this.setAttribute("uv",new je(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Jr=class n extends Ot{constructor(e=new Kn([new oe(0,.5),new oe(-.5,-.5),new oe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new je(s,3)),this.setAttribute("normal",new je(r,3)),this.setAttribute("uv",new je(o,2));function c(h){let u=s.length/3,f=h.extractPoints(t),d=f.shape,m=f.holes;_s.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,p=m.length;g<p;g++){let v=m[g];_s.isClockWise(v)===!0&&(m[g]=v.reverse())}let _=_s.triangulateShape(d,m);for(let g=0,p=m.length;g<p;g++){let v=m[g];d=d.concat(v)}for(let g=0,p=d.length;g<p;g++){let v=d[g];s.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let g=0,p=_.length;g<p;g++){let v=_[g],b=v[0]+u,y=v[1]+u,S=v[2]+u;i.push(b,y,S),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return TS(t,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];i.push(o)}return new n(i,e.curveSegments)}};function TS(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}var _i=class n extends Ot{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new I,f=new I,d=[],m=[],_=[],g=[];for(let p=0;p<=i;p++){let v=[],b=p/i,y=o+b*a,S=e*Math.cos(y),E=Math.sqrt(e*e-S*S),M=0;p===0&&o===0?M=.5/t:p===i&&l===Math.PI&&(M=-.5/t);for(let T=0;T<=t;T++){let C=T/t,A=s+C*r;u.x=-E*Math.cos(A),u.y=S,u.z=E*Math.sin(A),m.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),g.push(C+M,1-b),v.push(c++)}h.push(v)}for(let p=0;p<i;p++)for(let v=0;v<t;v++){let b=h[p][v+1],y=h[p][v],S=h[p+1][v],E=h[p+1][v+1];(p!==0||o>0)&&d.push(b,y,E),(p!==i-1||l<Math.PI)&&d.push(y,S,E)}this.setIndex(d),this.setAttribute("position",new je(m,3)),this.setAttribute("normal",new je(_,3)),this.setAttribute("uv",new je(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Mi=class n extends Ot{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],u=[],f=new I,d=new I,m=new I;for(let _=0;_<=i;_++){let g=o+_/i*a;for(let p=0;p<=s;p++){let v=p/s*r;d.x=(e+t*Math.cos(g))*Math.cos(v),d.y=(e+t*Math.cos(g))*Math.sin(v),d.z=t*Math.sin(g),c.push(d.x,d.y,d.z),f.x=e*Math.cos(v),f.y=e*Math.sin(v),m.subVectors(d,f).normalize(),h.push(m.x,m.y,m.z),u.push(p/s),u.push(_/i)}}for(let _=1;_<=i;_++)for(let g=1;g<=s;g++){let p=(s+1)*_+g-1,v=(s+1)*(_-1)+g-1,b=(s+1)*(_-1)+g,y=(s+1)*_+g;l.push(p,v,y),l.push(v,b,y)}this.setIndex(l),this.setAttribute("position",new je(c,3)),this.setAttribute("normal",new je(h,3)),this.setAttribute("uv",new je(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function ro(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Jx(s))s.isRenderTargetTexture?(st("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Jx(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function ti(n){let e={};for(let t=0;t<n.length;t++){let i=ro(n[t]);for(let s in i)e[s]=i[s]}return e}function Jx(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function wS(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function n0(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ct.workingColorSpace}var Wn={clone:ro,merge:ti},RS=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,AS=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,qt=class extends Xi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=RS,this.fragmentShader=AS,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ro(e.uniforms),this.uniformsGroups=wS(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Fe().setHex(s.value);break;case"v2":this.uniforms[i].value=new oe().fromArray(s.value);break;case"v3":this.uniforms[i].value=new I().fromArray(s.value);break;case"v4":this.uniforms[i].value=new sn().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ht().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ct().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},aa=class extends qt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Te=class extends Xi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Fe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ac,this.normalScale=new oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},la=class extends Te{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new oe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Et(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Fe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Fe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Fe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Wr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Wr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Fl=class extends Xi{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ac,this.normalScale=new oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}};var xu=class extends Xi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=wv,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},vu=class extends Xi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Wo(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Wh(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var fr=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},yu=class extends fr{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:yp,endingEnd:yp}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case _p:r=e,a=2*t-i;break;case Mp:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case _p:o=e,l=2*i-t;break;case Mp:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(i-t)/(s-t),_=m*m,g=_*m,p=-f*g+2*f*_-f*m,v=(1+f)*g+(-1.5-2*f)*_+(-.5+f)*m+1,b=(-1-d)*g+(1.5+d)*_+.5*m,y=d*g-d*_;for(let S=0;S!==a;++S)r[S]=p*o[h+S]+v*o[c+S]+b*o[l+S]+y*o[u+S];return r}},_u=class extends fr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(i-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},Mu=class extends fr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Su=class extends fr{interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(i-t)/(s-t),_=1-m;for(let g=0;g!==a;++g)r[g]=o[c+g]*_+o[l+g]*m;return r}let f=a*2,d=e-1;for(let m=0;m!==a;++m){let _=o[c+m],g=o[l+m],p=d*f+m*2,v=u[p],b=u[p+1],y=e*f+m*2,S=h[y],E=h[y+1],M=PS(i,t,v,S,s);r[m]=Wv(M,_,b,E,g)}return r}};function Wv(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function CS(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function PS(n,e,t,i,s){let r=(n-e)/(s-e);for(let o=0;o<8;o++){let a=Wv(r,e,t,i,s)-n;if(Math.abs(a)<1e-10)break;let l=CS(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Li=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Wo(t,this.TimeBufferType),this.values=Wo(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Wo(e.times,Array),values:Wo(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Wh(e.settings)&&(i.settings={inTangents:Wo(e.settings.inTangents,Array),outTangents:Wo(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Mu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new _u(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new yu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Su(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ul:t=this.InterpolantFactoryMethodDiscrete;break;case iu:t=this.InterpolantFactoryMethodLinear;break;case Yh:t=this.InterpolantFactoryMethodSmooth;break;case vp:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return st("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ul;case this.InterpolantFactoryMethodLinear:return iu;case this.InterpolantFactoryMethodSmooth:return Yh;case this.InterpolantFactoryMethodBezier:return vp}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Wh(this.settings)&&(Kx(this.settings.inTangents,e),Kx(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Wh(this.settings)&&(Qx(this.settings.inTangents,e),Qx(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(lt("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(lt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){lt("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){lt("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&vM(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){lt("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Yh,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*i,f=u-i,d=u+i;for(let m=0;m!==i;++m){let _=t[u+m];if(_!==t[f+m]||_!==t[d+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*i,f=o*i;for(let d=0;d!==i;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Wh(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Kx(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Qx(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Li.prototype.ValueTypeName="";Li.prototype.TimeBufferType=Float32Array;Li.prototype.ValueBufferType=Float32Array;Li.prototype.DefaultInterpolation=iu;var dr=class extends Li{constructor(e,t,i){super(e,t,i)}};dr.prototype.ValueTypeName="bool";dr.prototype.ValueBufferType=Array;dr.prototype.DefaultInterpolation=ul;dr.prototype.InterpolantFactoryMethodLinear=void 0;dr.prototype.InterpolantFactoryMethodSmooth=void 0;var bu=class extends Li{constructor(e,t,i,s){super(e,t,i,s)}};bu.prototype.ValueTypeName="color";var Eu=class extends Li{constructor(e,t,i,s){super(e,t,i,s)}};Eu.prototype.ValueTypeName="number";var Tu=class extends fr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Mn.slerpFlat(r,0,o,c-a,o,c,l);return r}},kl=class extends Li{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Tu(this.times,this.values,this.getValueSize(),e)}};kl.prototype.ValueTypeName="quaternion";kl.prototype.InterpolantFactoryMethodSmooth=void 0;var pr=class extends Li{constructor(e,t,i){super(e,t,i)}};pr.prototype.ValueTypeName="string";pr.prototype.ValueBufferType=Array;pr.prototype.DefaultInterpolation=ul;pr.prototype.InterpolantFactoryMethodLinear=void 0;pr.prototype.InterpolantFactoryMethodSmooth=void 0;var wu=class extends Li{constructor(e,t,i,s){super(e,t,i,s)}};wu.prototype.ValueTypeName="vector";var Ru=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],m=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Xv=new Ru,Au=class{constructor(e){this.manager=e!==void 0?e:Xv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Au.DEFAULT_MATERIAL_NAME="__DEFAULT";var Kr=class extends vn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Fe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Bl=class extends Kr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(vn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Fe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},xp=new ct,ev=new I,tv=new I,ca=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new oe(512,512),this.mapType=ei,this.map=null,this.mapPass=null,this.matrix=new ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ur,this._frameExtents=new oe(1,1),this._viewportCount=1,this._viewports=[new sn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;ev.setFromMatrixPosition(e.matrixWorld),t.position.copy(ev),tv.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(tv),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){xp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(xp,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Zo||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(xp)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Xh=new I,qh=new Mn,vs=new I,Hl=class extends vn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ct,this.projectionMatrix=new ct,this.projectionMatrixInverse=new ct,this.coordinateSystem=Wi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Xh,qh,vs),vs.x===1&&vs.y===1&&vs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xh,qh,vs.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Xh,qh,vs),vs.x===1&&vs.y===1&&vs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xh,qh,vs.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},hr=new I,nv=new oe,iv=new oe,Hn=class extends Hl{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Xr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(al*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Xr*2*Math.atan(Math.tan(al*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){hr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(hr.x,hr.y).multiplyScalar(-e/hr.z),hr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(hr.x,hr.y).multiplyScalar(-e/hr.z)}getViewSize(e,t){return this.getViewBounds(e,nv,iv),t.subVectors(iv,nv)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(al*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Rp=class extends ca{constructor(){super(new Hn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=Xr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Gl=class extends Kr{constructor(e,t,i=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(vn.DEFAULT_UP),this.updateMatrix(),this.target=new vn,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Rp}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Ap=class extends ca{constructor(){super(new Hn(90,1,.5,500)),this.isPointLightShadow=!0}},Vl=class extends Kr{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Ap}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Qr=class extends Hl{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Cp=class extends ca{constructor(){super(new Qr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Wl=class extends Kr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(vn.DEFAULT_UP),this.updateMatrix(),this.target=new vn,this.shadow=new Cp}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Xo=-90,qo=1,ha=class extends vn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Hn(Xo,qo,e,t);s.layers=this.layers,this.add(s);let r=new Hn(Xo,qo,e,t);r.layers=this.layers,this.add(r);let o=new Hn(Xo,qo,e,t);o.layers=this.layers,this.add(o);let a=new Hn(Xo,qo,e,t);a.layers=this.layers,this.add(a);let l=new Hn(Xo,qo,e,t);l.layers=this.layers,this.add(l);let c=new Hn(Xo,qo,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Wi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Zo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=_,e.setRenderTarget(i,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Cu=class extends Hn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},eo=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=IS.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function IS(){this._document.hidden===!1&&this.reset()}var i0="\\[\\]\\.:\\/",LS=new RegExp("["+i0+"]","g"),s0="[^"+i0+"]",DS="[^"+i0.replace("\\.","")+"]",NS=/((?:WC+[\/:])*)/.source.replace("WC",s0),US=/(WCOD+)?/.source.replace("WCOD",DS),zS=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",s0),OS=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",s0),FS=new RegExp("^"+NS+US+zS+OS+"$"),kS=["material","materials","bones","map"],Pp=class{constructor(e,t,i){let s=i||en.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},en=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(LS,"")}static parseTrackName(e){let t=FS.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);kS.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){st("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){lt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){lt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){lt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){lt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){lt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){lt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){lt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;lt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){lt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){lt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};en.Composite=Pp;en.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};en.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};en.prototype.GetterByBindingType=[en.prototype._getValue_direct,en.prototype._getValue_array,en.prototype._getValue_arrayElement,en.prototype._getValue_toArray];en.prototype.SetterByBindingTypeAndVersioning=[[en.prototype._setValue_direct,en.prototype._setValue_direct_setNeedsUpdate,en.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[en.prototype._setValue_array,en.prototype._setValue_array_setNeedsUpdate,en.prototype._setValue_array_setMatrixWorldNeedsUpdate],[en.prototype._setValue_arrayElement,en.prototype._setValue_arrayElement_setNeedsUpdate,en.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[en.prototype._setValue_fromArray,en.prototype._setValue_fromArray_setNeedsUpdate,en.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var KA=new Float32Array(1);var sv=new ct,Xl=class{constructor(e,t,i=0,s=1/0){this.ray=new Yr(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Ko,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):lt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return sv.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(sv),this}intersectObject(e,t=!0,i=[]){return Ip(e,this,i,t),i.sort(rv),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Ip(e[s],this,i,t);return i.sort(rv),i}};function rv(n,e){return n.distance-e.distance}function Ip(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Ip(r[o],e,t,!0)}}var h0=class h0{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};h0.prototype.isMatrix2=!0;var Lp=h0;function r0(n,e,t,i){let s=BS(i);switch(t){case Wp:return n*e;case Fu:return n*e/s.components*s.byteLength;case ku:return n*e/s.components*s.byteLength;case xr:return n*e*2/s.components*s.byteLength;case Bu:return n*e*2/s.components*s.byteLength;case Xp:return n*e*3/s.components*s.byteLength;case Di:return n*e*4/s.components*s.byteLength;case Hu:return n*e*4/s.components*s.byteLength;case tc:case nc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ic:case sc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Vu:case Xu:return Math.max(n,16)*Math.max(e,8)/4;case Gu:case Wu:return Math.max(n,8)*Math.max(e,8)/2;case qu:case Yu:case Zu:case ju:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case $u:case rc:case Ju:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ku:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Qu:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case ef:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case tf:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case nf:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case sf:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case rf:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case of:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case af:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case lf:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case cf:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case hf:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case uf:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case ff:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case df:case pf:case mf:return Math.ceil(n/4)*Math.ceil(e/4)*16;case gf:case xf:return Math.ceil(n/4)*Math.ceil(e/4)*8;case oc:case vf:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function BS(n){switch(n){case ei:case Bp:return{byteLength:1,components:1};case da:case Hp:case pn:return{byteLength:2,components:1};case zu:case Ou:return{byteLength:2,components:4};case hs:case Uu:case $i:return{byteLength:4,components:1};case Gp:case Vp:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?st("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function dy(){let n=null,e=!1,t=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function XS(n){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){let m=u[f],_=u[d];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++f,u[f]=_)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){let _=u[d];n.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var qS=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,YS=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,$S=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ZS=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jS=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,JS=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,KS=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,QS=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,eb=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,tb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,nb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ib=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,sb=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,rb=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,ob=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,ab=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,lb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ub=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,fb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,db=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,pb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,mb=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,gb=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,xb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,yb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_b=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Mb="gl_FragColor = linearToOutputTexel( gl_FragColor );",Sb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,bb=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Eb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Tb=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,wb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Rb=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Ab=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Cb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Pb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ib=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Lb=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Db=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Nb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ub=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,zb=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,Ob=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Fb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,kb=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Bb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Hb=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Gb=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Vb=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Wb=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Xb=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,qb=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Yb=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,$b=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Zb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Kb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Qb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,eE=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,tE=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,nE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,iE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sE=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,rE=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,oE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,aE=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,lE=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cE=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,hE=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,uE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dE=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,pE=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,mE=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gE=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xE=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vE=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,yE=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_E=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,ME=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,SE=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bE=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,EE=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,TE=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,wE=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,RE=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,AE=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,CE=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,PE=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,IE=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,LE=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,DE=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,NE=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,UE=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,zE=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,OE=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,FE=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,kE=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,BE=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,HE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,GE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,VE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,WE=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,XE=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,qE=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,YE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$E=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ZE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jE=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,JE=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,KE=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,QE=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,eT=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,tT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,nT=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,iT=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sT=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,rT=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,oT=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,aT=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,lT=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,cT=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,hT=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,uT=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,fT=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,dT=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,pT=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,mT=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,gT=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,xT=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,vT=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,yT=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,_T=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,MT=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ST=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,bT=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,ET=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,wt={alphahash_fragment:qS,alphahash_pars_fragment:YS,alphamap_fragment:$S,alphamap_pars_fragment:ZS,alphatest_fragment:jS,alphatest_pars_fragment:JS,aomap_fragment:KS,aomap_pars_fragment:QS,batching_pars_vertex:eb,batching_vertex:tb,begin_vertex:nb,beginnormal_vertex:ib,bsdfs:sb,iridescence_fragment:rb,bumpmap_pars_fragment:ob,clipping_planes_fragment:ab,clipping_planes_pars_fragment:lb,clipping_planes_pars_vertex:cb,clipping_planes_vertex:hb,color_fragment:ub,color_pars_fragment:fb,color_pars_vertex:db,color_vertex:pb,common:mb,defaultnormal_vertex:gb,displacementmap_pars_vertex:xb,displacementmap_vertex:vb,emissivemap_fragment:yb,emissivemap_pars_fragment:_b,colorspace_fragment:Mb,colorspace_pars_fragment:Sb,envmap_fragment:bb,envmap_common_pars_fragment:Eb,envmap_pars_fragment:Tb,envmap_pars_vertex:wb,envmap_physical_pars_fragment:Ob,envmap_vertex:Rb,fog_vertex:Ab,fog_pars_vertex:Cb,fog_fragment:Pb,fog_pars_fragment:Ib,gradientmap_pars_fragment:Lb,lightmap_pars_fragment:Db,lights_lambert_fragment:Nb,lights_lambert_pars_fragment:Ub,lights_pars_begin:zb,lights_toon_fragment:Fb,lights_toon_pars_fragment:kb,lights_phong_fragment:Bb,lights_phong_pars_fragment:Hb,lights_physical_fragment:Gb,lights_physical_pars_fragment:Vb,lights_fragment_begin:Wb,lights_fragment_maps:Xb,lights_fragment_end:qb,lightprobes_pars_fragment:Yb,logdepthbuf_fragment:$b,logdepthbuf_pars_fragment:Zb,logdepthbuf_pars_vertex:jb,logdepthbuf_vertex:Jb,map_fragment:Kb,map_pars_fragment:Qb,map_particle_fragment:eE,map_particle_pars_fragment:tE,metalnessmap_fragment:nE,metalnessmap_pars_fragment:iE,morphinstance_vertex:sE,morphcolor_vertex:rE,morphnormal_vertex:oE,morphtarget_pars_vertex:aE,morphtarget_vertex:lE,normal_fragment_begin:cE,normal_fragment_maps:hE,normal_pars_fragment:uE,normal_pars_vertex:fE,normal_vertex:dE,normalmap_pars_fragment:pE,clearcoat_normal_fragment_begin:mE,clearcoat_normal_fragment_maps:gE,clearcoat_pars_fragment:xE,iridescence_pars_fragment:vE,opaque_fragment:yE,packing:_E,premultiplied_alpha_fragment:ME,project_vertex:SE,dithering_fragment:bE,dithering_pars_fragment:EE,roughnessmap_fragment:TE,roughnessmap_pars_fragment:wE,shadowmap_pars_fragment:RE,shadowmap_pars_vertex:AE,shadowmap_vertex:CE,shadowmask_pars_fragment:PE,skinbase_vertex:IE,skinning_pars_vertex:LE,skinning_vertex:DE,skinnormal_vertex:NE,specularmap_fragment:UE,specularmap_pars_fragment:zE,tonemapping_fragment:OE,tonemapping_pars_fragment:FE,transmission_fragment:kE,transmission_pars_fragment:BE,uv_pars_fragment:HE,uv_pars_vertex:GE,uv_vertex:VE,worldpos_vertex:WE,background_vert:XE,background_frag:qE,backgroundCube_vert:YE,backgroundCube_frag:$E,cube_vert:ZE,cube_frag:jE,depth_vert:JE,depth_frag:KE,distance_vert:QE,distance_frag:eT,equirect_vert:tT,equirect_frag:nT,linedashed_vert:iT,linedashed_frag:sT,meshbasic_vert:rT,meshbasic_frag:oT,meshlambert_vert:aT,meshlambert_frag:lT,meshmatcap_vert:cT,meshmatcap_frag:hT,meshnormal_vert:uT,meshnormal_frag:fT,meshphong_vert:dT,meshphong_frag:pT,meshphysical_vert:mT,meshphysical_frag:gT,meshtoon_vert:xT,meshtoon_frag:vT,points_vert:yT,points_frag:_T,shadow_vert:MT,shadow_frag:ST,sprite_vert:bT,sprite_frag:ET},Ie={common:{diffuse:{value:new Fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ht}},envmap:{envMap:{value:null},envMapRotation:{value:new ht},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ht},normalScale:{value:new oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Fe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0},uvTransform:{value:new ht}},sprite:{diffuse:{value:new Fe(16777215)},opacity:{value:1},center:{value:new oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}}},ws={basic:{uniforms:ti([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:wt.meshbasic_vert,fragmentShader:wt.meshbasic_frag},lambert:{uniforms:ti([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new Fe(0)},envMapIntensity:{value:1}}]),vertexShader:wt.meshlambert_vert,fragmentShader:wt.meshlambert_frag},phong:{uniforms:ti([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new Fe(0)},specular:{value:new Fe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:wt.meshphong_vert,fragmentShader:wt.meshphong_frag},standard:{uniforms:ti([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new Fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:wt.meshphysical_vert,fragmentShader:wt.meshphysical_frag},toon:{uniforms:ti([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new Fe(0)}}]),vertexShader:wt.meshtoon_vert,fragmentShader:wt.meshtoon_frag},matcap:{uniforms:ti([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:wt.meshmatcap_vert,fragmentShader:wt.meshmatcap_frag},points:{uniforms:ti([Ie.points,Ie.fog]),vertexShader:wt.points_vert,fragmentShader:wt.points_frag},dashed:{uniforms:ti([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:wt.linedashed_vert,fragmentShader:wt.linedashed_frag},depth:{uniforms:ti([Ie.common,Ie.displacementmap]),vertexShader:wt.depth_vert,fragmentShader:wt.depth_frag},normal:{uniforms:ti([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:wt.meshnormal_vert,fragmentShader:wt.meshnormal_frag},sprite:{uniforms:ti([Ie.sprite,Ie.fog]),vertexShader:wt.sprite_vert,fragmentShader:wt.sprite_frag},background:{uniforms:{uvTransform:{value:new ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:wt.background_vert,fragmentShader:wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ht}},vertexShader:wt.backgroundCube_vert,fragmentShader:wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:wt.cube_vert,fragmentShader:wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:wt.equirect_vert,fragmentShader:wt.equirect_frag},distance:{uniforms:ti([Ie.common,Ie.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:wt.distance_vert,fragmentShader:wt.distance_frag},shadow:{uniforms:ti([Ie.lights,Ie.fog,{color:{value:new Fe(0)},opacity:{value:1}}]),vertexShader:wt.shadow_vert,fragmentShader:wt.shadow_frag}};ws.physical={uniforms:ti([ws.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ht},clearcoatNormalScale:{value:new oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ht},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ht},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ht},sheen:{value:0},sheenColor:{value:new Fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ht},transmissionSamplerSize:{value:new oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ht},attenuationDistance:{value:0},attenuationColor:{value:new Fe(0)},specularColor:{value:new Fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ht},anisotropyVector:{value:new oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ht}}]),vertexShader:wt.meshphysical_vert,fragmentShader:wt.meshphysical_frag};var _f={r:0,b:0,g:0},TT=new ct,py=new ht;py.set(-1,0,0,0,1,0,0,0,1);function wT(n,e,t,i,s,r){let o=new Fe(0),a=s===!0?0:1,l,c,h=null,u=0,f=null;function d(v){let b=v.isScene===!0?v.background:null;if(b&&b.isTexture){let y=v.backgroundBlurriness>0;b=e.get(b,y)}return b}function m(v){let b=!1,y=d(v);y===null?g(o,a):y&&y.isColor&&(g(y,1),b=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(v,b){let y=d(b);y&&y.isCubeTexture?(c===void 0&&(c=new q(new Ae(1,1,1),new qt({name:"BackgroundCubeMaterial",uniforms:ro(ws.backgroundCube.uniforms),vertexShader:ws.backgroundCube.vertexShader,fragmentShader:ws.backgroundCube.fragmentShader,side:Vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,E,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(TT.makeRotationFromEuler(b.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(py),c.material.toneMapped=Ct.getTransfer(y.colorSpace)!==Bt,(h!==y||u!==y.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=y,u=y.version,f=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new q(new Gn(2,2),new qt({name:"BackgroundMaterial",uniforms:ro(ws.background.uniforms),vertexShader:ws.background.vertexShader,fragmentShader:ws.background.fragmentShader,side:mr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Ct.getTransfer(y.colorSpace)!==Bt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||u!==y.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=y,u=y.version,f=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function g(v,b){v.getRGB(_f,n0(n)),t.buffers.color.setClear(_f.r,_f.g,_f.b,b,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,b=1){o.set(v),a=b,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,g(o,a)},render:m,addToRenderList:_,dispose:p}}function RT(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(L,N,F,D,B){let W=!1,k=u(L,D,F,N);r!==k&&(r=k,c(r.object)),W=d(L,D,F,B),W&&m(L,D,F,B),B!==null&&e.update(B,n.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,y(L,N,F,D),B!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function l(){return n.createVertexArray()}function c(L){return n.bindVertexArray(L)}function h(L){return n.deleteVertexArray(L)}function u(L,N,F,D){let B=D.wireframe===!0,W=i[N.id];W===void 0&&(W={},i[N.id]=W);let k=L.isInstancedMesh===!0?L.id:0,j=W[k];j===void 0&&(j={},W[k]=j);let H=j[F.id];H===void 0&&(H={},j[F.id]=H);let $=H[B];return $===void 0&&($=f(l()),H[B]=$),$}function f(L){let N=[],F=[],D=[];for(let B=0;B<t;B++)N[B]=0,F[B]=0,D[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:F,attributeDivisors:D,object:L,attributes:{},index:null}}function d(L,N,F,D){let B=r.attributes,W=N.attributes,k=0,j=F.getAttributes();for(let H in j)if(j[H].location>=0){let te=B[H],be=W[H];if(be===void 0&&(H==="instanceMatrix"&&L.instanceMatrix&&(be=L.instanceMatrix),H==="instanceColor"&&L.instanceColor&&(be=L.instanceColor)),te===void 0||te.attribute!==be||be&&te.data!==be.data)return!0;k++}return r.attributesNum!==k||r.index!==D}function m(L,N,F,D){let B={},W=N.attributes,k=0,j=F.getAttributes();for(let H in j)if(j[H].location>=0){let te=W[H];te===void 0&&(H==="instanceMatrix"&&L.instanceMatrix&&(te=L.instanceMatrix),H==="instanceColor"&&L.instanceColor&&(te=L.instanceColor));let be={};be.attribute=te,te&&te.data&&(be.data=te.data),B[H]=be,k++}r.attributes=B,r.attributesNum=k,r.index=D}function _(){let L=r.newAttributes;for(let N=0,F=L.length;N<F;N++)L[N]=0}function g(L){p(L,0)}function p(L,N){let F=r.newAttributes,D=r.enabledAttributes,B=r.attributeDivisors;F[L]=1,D[L]===0&&(n.enableVertexAttribArray(L),D[L]=1),B[L]!==N&&(n.vertexAttribDivisor(L,N),B[L]=N)}function v(){let L=r.newAttributes,N=r.enabledAttributes;for(let F=0,D=N.length;F<D;F++)N[F]!==L[F]&&(n.disableVertexAttribArray(F),N[F]=0)}function b(L,N,F,D,B,W,k){k===!0?n.vertexAttribIPointer(L,N,F,B,W):n.vertexAttribPointer(L,N,F,D,B,W)}function y(L,N,F,D){_();let B=D.attributes,W=F.getAttributes(),k=N.defaultAttributeValues;for(let j in W){let H=W[j];if(H.location>=0){let $=B[j];if($===void 0&&(j==="instanceMatrix"&&L.instanceMatrix&&($=L.instanceMatrix),j==="instanceColor"&&L.instanceColor&&($=L.instanceColor)),$!==void 0){let te=$.normalized,be=$.itemSize,ze=e.get($);if(ze===void 0)continue;let Z=ze.buffer,me=ze.type,Ce=ze.bytesPerElement,Ne=me===n.INT||me===n.UNSIGNED_INT||$.gpuType===Uu;if($.isInterleavedBufferAttribute){let xe=$.data,Oe=xe.isInterleavedBuffer===!0?xe.stride:xe.itemSize,Dt=$.offset;if(xe.isInstancedInterleavedBuffer||xe.isInstancedBufferAttribute){for(let Qe=0;Qe<H.locationSize;Qe++)p(H.location+Qe,xe.meshPerAttribute);L.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=xe.meshPerAttribute*xe.count)}else for(let Qe=0;Qe<H.locationSize;Qe++)g(H.location+Qe);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let Qe=0;Qe<H.locationSize;Qe++)b(H.location+Qe,be/H.locationSize,me,te,Oe*Ce,(Dt+be/H.locationSize*Qe)*Ce,Ne)}else{if($.isInstancedBufferAttribute){for(let xe=0;xe<H.locationSize;xe++)p(H.location+xe,$.meshPerAttribute);L.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let xe=0;xe<H.locationSize;xe++)g(H.location+xe);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let xe=0;xe<H.locationSize;xe++)b(H.location+xe,be/H.locationSize,me,te,be*Ce,be/H.locationSize*xe*Ce,Ne)}}else if(k!==void 0){let te=k[j];if(te!==void 0)switch(te.length){case 2:n.vertexAttrib2fv(H.location,te);break;case 3:n.vertexAttrib3fv(H.location,te);break;case 4:n.vertexAttrib4fv(H.location,te);break;default:n.vertexAttrib1fv(H.location,te)}}}}v()}function S(){C();for(let L in i){let N=i[L];for(let F in N){let D=N[F];for(let B in D){let W=D[B];for(let k in W)h(W[k].object),delete W[k];delete D[B]}}delete i[L]}}function E(L){if(i[L.id]===void 0)return;let N=i[L.id];for(let F in N){let D=N[F];for(let B in D){let W=D[B];for(let k in W)h(W[k].object),delete W[k];delete D[B]}}delete i[L.id]}function M(L){for(let N in i){let F=i[N];for(let D in F){let B=F[D];if(B[L.id]===void 0)continue;let W=B[L.id];for(let k in W)h(W[k].object),delete W[k];delete B[L.id]}}}function T(L){for(let N in i){let F=i[N],D=L.isInstancedMesh===!0?L.id:0,B=F[D];if(B!==void 0){for(let W in B){let k=B[W];for(let j in k)h(k[j].object),delete k[j];delete B[W]}delete F[D],Object.keys(F).length===0&&delete i[N]}}}function C(){A(),o=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:A,dispose:S,releaseStatesOfGeometry:E,releaseStatesOfObject:T,releaseStatesOfProgram:M,initAttributes:_,enableAttribute:g,disableUnusedAttributes:v}}function AT(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];t.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function CT(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let M=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(M){return!(M!==Di&&i.convert(M)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(M){let T=M===pn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(M!==ei&&M!==$i&&!T&&i.convert(M)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(M){if(M==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(st("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&st("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&st("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:y,maxSamples:S,samples:E}}function PT(n){let e=this,t=null,i=0,s=!1,r=!1,o=new rs,a=new ht,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,p=n.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let v=r?0:i,b=v*4,y=p.clippingState||null;l.value=y,y=h(m,f,b,d);for(let S=0;S!==b;++S)y[S]=t[S];p.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,f,d,m){let _=u!==null?u.length:0,g=null;if(_!==0){if(g=l.value,m!==!0||g===null){let p=d+_*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<p)&&(g=new Float32Array(p));for(let b=0,y=d;b!==_;++b,y+=4)o.copy(u[b]).applyMatrix4(v,a),o.normal.toArray(g,y),g[y+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}var uc=class extends rn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new bl(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Ae(5,5,5),r=new qt({name:"CubemapFromEquirect",uniforms:ro(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Vn,blending:zn});r.uniforms.tEquirect.value=t;let o=new q(s,r),a=t.minFilter;return t.minFilter===Xs&&(t.minFilter=fi),new ha(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},qv=256,IT=3,LT=20,my=256,gy=16,DT=3,NT=new I,UT=new Fe,ga=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ha(1,10,null),this._boxMesh=new q(new Ae(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=NT}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,m=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(UT));let g=new ha(i,s,h);return g.position.copy(a),g.update(l,e),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=m,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zv(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$v(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(qv,Kp(e))}_fromTexture(e,t){e.mapping===so||e.mapping===fa?this._setSize(e.image.length===0?qv:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Yv(e,!1,!1),i=Math.log2(e)-IT;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Yv(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===so||e.mapping===fa?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zv()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=$v()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=zT(),this._integrationMaterial=OT());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/gy);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-DT)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(my*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=FT());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}};function Yv(n,e,t){return new uc(n,{minFilter:Xs,generateMipmaps:e,type:pn,colorSpace:fl,depthBuffer:t})}function fc(n,e,t){return new qt({name:n,uniforms:e,vertexShader:wt.cube_vert,fragmentShader:t,side:Vn,blending:zn,depthTest:!1,depthWrite:!1})}function zT(){return fc("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${my}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function OT(){return fc("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:gy}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function FT(){return fc("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${LT}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function $v(){return fc("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Zv(){return fc("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function kT(n){let e=new WeakMap,t=new WeakMap,i=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Lu||d===Du)if(e.has(f)){let m=e.get(f).texture;return a(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let _=new uc(m.height);return _.fromEquirectangularTexture(n,f),e.set(f,_),f.addEventListener("dispose",c),a(_.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,m=d===Lu||d===Du,_=d===so||d===fa;if(m||_){let g=t.get(f),p=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==p)return i===null&&(i=new ga(n)),g=m?i.fromEquirectangular(f,g):i.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),g.texture;if(g!==void 0)return g.texture;{let v=f.image;return m&&v&&v.height>0||_&&v&&l(v)?(i===null&&(i=new ga(n)),g=m?i.fromEquirectangular(f):i.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),f.addEventListener("dispose",h),g.texture):null}}}return f}function a(f,d){return d===Lu?f.mapping=so:d===Du&&(f.mapping=fa),f}function l(f){let d=0,m=6;for(let _=0;_<m;_++)f[_]!==void 0&&d++;return d===m}function c(f){let d=f.target;d.removeEventListener("dispose",c);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function BT(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Wr("WebGLRenderer: "+i+" extension not supported."),s}}}function HT(n,e,t,i){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let _=r.get(m);_&&(e.remove(_),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),t.memory.geometries++),_}function h(m){let _=m.attributes;for(let g in _)e.update(_[g],n.ARRAY_BUFFER)}function u(m){let _=m.index,g=m.attributes.position,p=0;if(g===void 0)return;let v=_!==null?_.array.length:g.array.length/3-1,b=g.count>=65535?yl:vl,y=new b(Math.ceil(v/3)*6,1),S=y.array;if(_!==null){let M=_.array;p=_.version;for(let T=0,C=0;T<v;T+=3){let A=M[T+0],L=M[T+1],N=M[T+2];S[C++]=A,S[C++]=L,S[C++]=L,S[C++]=N,S[C++]=N,S[C++]=A}}else{p=g.version;for(let M=0,T=0;M<v;M+=3){let C=M+0,A=M+1,L=M+2;S[T++]=C,S[T++]=A,S[T++]=A,S[T++]=L,S[T++]=L,S[T++]=C}}y.version=p;let E=r.get(m);E&&e.remove(E),r.set(m,y)}function f(m){let _=r.get(m);if(_){let g=m.index;g!==null&&_.version<g.version&&u(m)}else u(m);return r.get(m)}function d(){for(let m in s){let _=s[m].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function GT(n,e,t){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){n.drawElements(i,f,r,u*o),t.update(f,i,1)}function c(u,f,d){d!==0&&(n.drawElementsInstanced(i,f,r,u*o,d),t.update(f,i,d))}function h(u,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,u,0,d);let _=0;for(let g=0;g<d;g++)_+=f[g];t.update(_,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function VT(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:lt("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function WT(n,e,t){let i=new WeakMap,s=new sn;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let C=function(){M.dispose(),i.delete(a),a.removeEventListener("dispose",C)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],b=0;d===!0&&(b=1),m===!0&&(b=2),_===!0&&(b=3);let y=a.attributes.position.count*b,S=1;y>e.maxTextureSize&&(S=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let E=new Float32Array(y*S*4*u),M=new gl(E,y,S,u);M.type=$i,M.needsUpdate=!0;let T=b*4;for(let A=0;A<u;A++){let L=g[A],N=p[A],F=v[A],D=y*S*4*A;for(let B=0;B<L.count;B++){let W=B*T;d===!0&&(s.fromBufferAttribute(L,B),E[D+W+0]=s.x,E[D+W+1]=s.y,E[D+W+2]=s.z,E[D+W+3]=0),m===!0&&(s.fromBufferAttribute(N,B),E[D+W+4]=s.x,E[D+W+5]=s.y,E[D+W+6]=s.z,E[D+W+7]=0),_===!0&&(s.fromBufferAttribute(F,B),E[D+W+8]=s.x,E[D+W+9]=s.y,E[D+W+10]=s.z,E[D+W+11]=F.itemSize===4?s.w:1)}}f={count:u,texture:M,size:new oe(y,S)},i.set(a,f),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let m=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function XT(n,e,t,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,f=e.get(c,u);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var qT={[$l]:"LINEAR_TONE_MAPPING",[Zl]:"REINHARD_TONE_MAPPING",[jl]:"CINEON_TONE_MAPPING",[io]:"ACES_FILMIC_TONE_MAPPING",[Kl]:"AGX_TONE_MAPPING",[Ql]:"NEUTRAL_TONE_MAPPING",[Jl]:"CUSTOM_TONE_MAPPING"};function YT(n,e,t,i,s,r){let o=new rn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Ot;h.setAttribute("position",new je([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new je([0,2,0,0,2,0],2));let u=new aa({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new q(h,u),d=new Qr(-1,1,1,-1,0,1),m=null,_=null,g=!1,p,v=null,b=[],y=!1;this.setSize=function(S,E){o.setSize(S,E),a!==null&&a.setSize(S,E),l!==null&&l.setSize(S,E);for(let M=0;M<b.length;M++){let T=b[M];T.setSize&&T.setSize(S,E)}},this.setEffects=function(S){b=S,y=b.length>0&&b[0].isRenderPass===!0;let E=o.width,M=o.height;b.length>0&&a===null&&(a=new rn(E,M,{type:pn,depthBuffer:!1,stencilBuffer:!1}),l=new rn(E,M,{type:pn,depthBuffer:!1,stencilBuffer:!1}));let T=s===!0&&b.some(C=>C.needsDepthTexture===!0);T!==(o.depthTexture!==null)&&(T===!0&&c===null&&(c=new os(E,M),r===!0&&(c.format=us,c.type=qs)),o.dispose(),o.depthTexture=T?c:null,o.resolveDepthBuffer=T,o.storeMultisampledDepthBuffer=T);for(let C=0;C<b.length;C++){let A=b[C];A.setSize&&A.setSize(E,M),T&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(S,E){if(g||S.toneMapping===Es&&b.length===0)return!1;if(v=E,E!==null){let M=E.width,T=E.height;(o.width!==M||o.height!==T)&&this.setSize(M,T)}return y===!1&&S.setRenderTarget(o),p=S.toneMapping,S.toneMapping=Es,!0},this.hasRenderPass=function(){return y},this.end=function(S,E){S.toneMapping=p,g=!0;let M=o,T=a;for(let C=0;C<b.length;C++){let A=b[C];A.enabled!==!1&&(A.render(S,T,M,E),A.needsSwap!==!1&&(M=T,T=T===a?l:a))}if(m!==S.outputColorSpace||_!==S.toneMapping){m=S.outputColorSpace,_=S.toneMapping,u.defines={},Ct.getTransfer(m)===Bt&&(u.defines.SRGB_TRANSFER="");let C=qT[_];C&&(u.defines[C]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=M.texture,S.setRenderTarget(v),S.render(f,d),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var xy=new di,vy=new os(1,1),yy=new El(1),_y=new gl,My=new ou,Sy=new bl,jv=[],Jv=[],Kv=new Float32Array(16),Qv=new Float32Array(9),ey=new Float32Array(4);function xa(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=jv[s];if(r===void 0&&(r=new Float32Array(s),jv[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function An(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Cn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function bf(n,e){let t=Jv[e];t===void 0&&(t=new Int32Array(e),Jv[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function $T(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function ZT(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(An(t,e))return;n.uniform2fv(this.addr,e),Cn(t,e)}}function jT(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(An(t,e))return;n.uniform3fv(this.addr,e),Cn(t,e)}}function JT(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(An(t,e))return;n.uniform4fv(this.addr,e),Cn(t,e)}}function KT(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(An(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Cn(t,e)}else{if(An(t,i))return;ey.set(i),n.uniformMatrix2fv(this.addr,!1,ey),Cn(t,i)}}function QT(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(An(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Cn(t,e)}else{if(An(t,i))return;Qv.set(i),n.uniformMatrix3fv(this.addr,!1,Qv),Cn(t,i)}}function e2(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(An(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Cn(t,e)}else{if(An(t,i))return;Kv.set(i),n.uniformMatrix4fv(this.addr,!1,Kv),Cn(t,i)}}function t2(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function n2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(An(t,e))return;n.uniform2iv(this.addr,e),Cn(t,e)}}function i2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(An(t,e))return;n.uniform3iv(this.addr,e),Cn(t,e)}}function s2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(An(t,e))return;n.uniform4iv(this.addr,e),Cn(t,e)}}function r2(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function o2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(An(t,e))return;n.uniform2uiv(this.addr,e),Cn(t,e)}}function a2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(An(t,e))return;n.uniform3uiv(this.addr,e),Cn(t,e)}}function l2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(An(t,e))return;n.uniform4uiv(this.addr,e),Cn(t,e)}}function Ef(n){return n.version===0&&(n.compareFunction=$p,n.needsUpdate=!0),n}function c2(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Ef(vy):r=xy,t.setTexture2D(e||r,s)}function h2(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||My,s)}function u2(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Ef(yy):r=Sy,t.setTextureCube(e||r,s)}function f2(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||_y,s)}function d2(n){switch(n){case 5126:return $T;case 35664:return ZT;case 35665:return jT;case 35666:return JT;case 35674:return KT;case 35675:return QT;case 35676:return e2;case 5124:case 35670:return t2;case 35667:case 35671:return n2;case 35668:case 35672:return i2;case 35669:case 35673:return s2;case 5125:return r2;case 36294:return o2;case 36295:return a2;case 36296:return l2;case 35678:case 36198:case 36298:case 36306:case 35682:return c2;case 35679:case 36299:case 36307:return h2;case 35680:case 36300:case 36308:case 36293:return u2;case 36289:case 36303:case 36311:case 36292:return f2}}function p2(n,e){n.uniform1fv(this.addr,e)}function m2(n,e){let t=xa(e,this.size,2);n.uniform2fv(this.addr,t)}function g2(n,e){let t=xa(e,this.size,3);n.uniform3fv(this.addr,t)}function x2(n,e){let t=xa(e,this.size,4);n.uniform4fv(this.addr,t)}function v2(n,e){let t=xa(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function y2(n,e){let t=xa(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function _2(n,e){let t=xa(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function M2(n,e){n.uniform1iv(this.addr,e)}function S2(n,e){n.uniform2iv(this.addr,e)}function b2(n,e){n.uniform3iv(this.addr,e)}function E2(n,e){n.uniform4iv(this.addr,e)}function T2(n,e){n.uniform1uiv(this.addr,e)}function w2(n,e){n.uniform2uiv(this.addr,e)}function R2(n,e){n.uniform3uiv(this.addr,e)}function A2(n,e){n.uniform4uiv(this.addr,e)}function C2(n,e,t){let i=this.cache,s=e.length,r=bf(t,s);An(i,r)||(n.uniform1iv(this.addr,r),Cn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=Ef(vy):o=xy;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function P2(n,e,t){let i=this.cache,s=e.length,r=bf(t,s);An(i,r)||(n.uniform1iv(this.addr,r),Cn(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||My,r[o])}function I2(n,e,t){let i=this.cache,s=e.length,r=bf(t,s);An(i,r)||(n.uniform1iv(this.addr,r),Cn(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Ef(yy):o=Sy;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function L2(n,e,t){let i=this.cache,s=e.length,r=bf(t,s);An(i,r)||(n.uniform1iv(this.addr,r),Cn(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||_y,r[o])}function D2(n){switch(n){case 5126:return p2;case 35664:return m2;case 35665:return g2;case 35666:return x2;case 35674:return v2;case 35675:return y2;case 35676:return _2;case 5124:case 35670:return M2;case 35667:case 35671:return S2;case 35668:case 35672:return b2;case 35669:case 35673:return E2;case 5125:return T2;case 36294:return w2;case 36295:return R2;case 36296:return A2;case 35678:case 36198:case 36298:case 36306:case 35682:return C2;case 35679:case 36299:case 36307:return P2;case 35680:case 36300:case 36308:case 36293:return I2;case 36289:case 36303:case 36311:case 36292:return L2}}var d0=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=d2(t.type)}},p0=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=D2(t.type)}},m0=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},u0=/(\w+)(\])?(\[|\.)?/g;function ty(n,e){n.seq.push(e),n.map[e.id]=e}function N2(n,e,t){let i=n.name,s=i.length;for(u0.lastIndex=0;;){let r=u0.exec(i),o=u0.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){ty(t,c===void 0?new d0(a,n,e):new p0(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new m0(a),ty(t,u)),t=u}}}var ma=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);N2(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function ny(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var U2=37297,z2=0;function O2(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var iy=new ht;function F2(n){Ct._getMatrix(iy,Ct.workingColorSpace,n);let e=`mat3( ${iy.elements.map(t=>t.toFixed(4))} )`;switch(Ct.getTransfer(n)){case dl:return[e,"LinearTransferOETF"];case Bt:return[e,"sRGBTransferOETF"];default:return st("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function sy(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+O2(n.getShaderSource(e),a)}else return r}function k2(n,e){let t=F2(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var B2={[$l]:"Linear",[Zl]:"Reinhard",[jl]:"Cineon",[io]:"ACESFilmic",[Kl]:"AgX",[Ql]:"Neutral",[Jl]:"Custom"};function H2(n,e){let t=B2[e];return t===void 0?(st("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Mf=new I;function G2(){Ct.getLuminanceCoefficients(Mf);let n=Mf.x.toFixed(4),e=Mf.y.toFixed(4),t=Mf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function V2(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(hc).join(`
`)}function W2(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function X2(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function hc(n){return n!==""}function ry(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function oy(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var q2=/^[ \t]*#include +<([\w\d./]+)>/gm;function g0(n){return n.replace(q2,Y2)}function Y2(n,e){let t=wt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return g0(t)}var $2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ay(n){return n.replace($2,Z2)}function Z2(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ly(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var j2={[to]:"SHADOWMAP_TYPE_PCF",[ua]:"SHADOWMAP_TYPE_VSM"};function J2(n){return j2[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var K2={[fa]:"ENVMAP_MODE_REFRACTION"};function Q2(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":K2[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ew={[Fp]:"ENVMAP_BLENDING_MULTIPLY",[bv]:"ENVMAP_BLENDING_MIX",[Ev]:"ENVMAP_BLENDING_ADD"};function tw(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":ew[n.combine]||"ENVMAP_BLENDING_NONE"}function nw(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=J2(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Q2(t),u=tw(t),f=V2(t),d=W2(r),m=s.createProgram(),_,g,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(hc).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(hc).join(`
`),g.length>0&&(g+=`
`)):(_=[ly(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(hc).join(`
`),g=[ly(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Es?"#define TONE_MAPPING":"",t.toneMapping!==Es?wt.tonemapping_pars_fragment:"",t.toneMapping!==Es?H2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",wt.colorspace_pars_fragment,k2("linearToOutputTexel",t.outputColorSpace),G2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(hc).join(`
`)),o=g0(o),o=ry(o,t),o=oy(o,t),a=g0(a),a=ry(a,t),a=oy(a,t),o=ay(o),a=ay(a),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",t.glslVersion===jp?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===jp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=p+_+o,b=p+g+a,y=ny(s,s.VERTEX_SHADER,v),S=ny(s,s.FRAGMENT_SHADER,b);s.attachShader(m,y),s.attachShader(m,S),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function E(A){if(n.debug.checkShaderErrors){let L=s.getProgramInfoLog(m)||"",N=s.getShaderInfoLog(y)||"",F=s.getShaderInfoLog(S)||"",D=L.trim(),B=N.trim(),W=F.trim(),k=!0,j=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,y,S);else{let H=sy(s,y,"vertex"),$=sy(s,S,"fragment");lt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+D+`
`+H+`
`+$)}else D!==""?st("WebGLProgram: Program Info Log:",D):(B===""||W==="")&&(j=!1);j&&(A.diagnostics={runnable:k,programLog:D,vertexShader:{log:B,prefix:_},fragmentShader:{log:W,prefix:g}})}s.deleteShader(y),s.deleteShader(S),M=new ma(s,m),T=X2(s,m)}let M;this.getUniforms=function(){return M===void 0&&E(this),M};let T;this.getAttributes=function(){return T===void 0&&E(this),T};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(m,U2)),C},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=z2++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=y,this.fragmentShader=S,this}var iw=0,x0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new v0(e),t.set(e,i)),i}},v0=class{constructor(e){this.id=iw++,this.code=e,this.usedTimes=0}};function sw(n){return n===xr||n===rc||n===oc}function rw(n,e,t,i,s,r){let o=new Ko,a=new x0,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(M){return l.add(M),M===0?"uv":`uv${M}`}function m(M,T,C,A,L,N){let F=A.fog,D=L.geometry,B=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?A.environment:null,W=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,k=e.get(M.envMap||B,W),j=f[M.type],H=i.precision;M.precision!==null&&(H=i.getMaxPrecision(M.precision),H!==M.precision&&st("WebGLProgram.getParameters:",M.precision,"not supported, using",H,"instead."));let $=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,te=$!==void 0?$.length:0,be=0;D.morphAttributes.position!==void 0&&(be=1),D.morphAttributes.normal!==void 0&&(be=2),D.morphAttributes.color!==void 0&&(be=3);let ze,Z,me,Ce;if(j){let Pe=ws[j];ze=Pe.vertexShader,Z=Pe.fragmentShader}else{ze=M.vertexShader,Z=M.fragmentShader;let Pe=a.getVertexShaderStage(M),Vt=a.getFragmentShaderStage(M);a.update(M,Pe,Vt),me=Pe.id,Ce=Vt.id}let Ne=n.getRenderTarget(),xe=n.state.buffers.depth.getReversed(),Oe=L.isInstancedMesh===!0,Dt=L.isBatchedMesh===!0,Qe=!!M.map,ft=!!M.matcap,dt=!!k,ie=dt&&k.isPMREMTexture===!0,de=!!M.aoMap,pe=!!M.lightMap,Le=!!M.bumpMap&&M.wireframe===!1,Me=!!M.normalMap,at=!!M.displacementMap,Be=!!M.emissiveMap,pt=!!M.metalnessMap,ae=!!M.roughnessMap,Ue=M.anisotropy>0,U=M.clearcoat>0,mt=M.diffuseRoughness>0,$e=M.dispersion>0,Mt=M.retroreflectivity>0,ue=M.iridescence>0,Ft=M.sheen>0,qe=M.transmission>0,it=Ue&&!!M.anisotropyMap,P=U&&!!M.clearcoatMap,w=U&&!!M.clearcoatNormalMap,G=U&&!!M.clearcoatRoughnessMap,ce=mt&&!!M.diffuseRoughnessMap,re=ue&&!!M.iridescenceMap,ge=ue&&!!M.iridescenceThicknessMap,_e=Ft&&!!M.sheenColorMap,J=Ft&&!!M.sheenRoughnessMap,ee=!!M.specularMap,ve=!!M.specularColorMap,z=!!M.specularIntensityMap,se=qe&&!!M.transmissionMap,K=qe&&!!M.thicknessMap,Ee=!!M.gradientMap,ye=!!M.alphaMap,Se=M.alphaTest>0,Ke=!!M.alphaHash,bt=!!M.extensions,fe=Es;M.toneMapped&&(Ne===null||Ne.isXRRenderTarget===!0)&&(fe=n.toneMapping);let tt=ie?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,St={shaderID:j,shaderType:M.type,shaderName:M.name,vertexShader:ze,fragmentShader:Z,defines:M.defines,customVertexShaderID:me,customFragmentShaderID:Ce,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:H,batching:Dt,batchingColor:Dt&&L._colorsTexture!==null,instancing:Oe,instancingColor:Oe&&L.instanceColor!==null,instancingMorph:Oe&&L.morphTexture!==null,outputColorSpace:Ne===null?n.outputColorSpace:Ne.isXRRenderTarget===!0?Ne.texture.colorSpace:Ct.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:Qe,matcap:ft,envMap:dt,envMapMode:dt&&k.mapping,envMapPMREM:ie,envMapMaxLod:ie?tt.length-1:null,envMapSize:ie?tt[0].width:null,aoMap:de,lightMap:pe,bumpMap:Le,normalMap:Me,displacementMap:at,emissiveMap:Be,normalMapObjectSpace:Me&&M.normalMapType===Rv,normalMapTangentSpace:Me&&M.normalMapType===ac,packedNormalMap:Me&&M.normalMapType===ac&&sw(M.normalMap.format),metalnessMap:pt,roughnessMap:ae,anisotropy:Ue,anisotropyMap:it,clearcoat:U,clearcoatMap:P,clearcoatNormalMap:w,clearcoatRoughnessMap:G,diffuseRoughness:mt,diffuseRoughnessMap:ce,dispersion:$e,retroreflection:Mt,iridescence:ue,iridescenceMap:re,iridescenceThicknessMap:ge,sheen:Ft,sheenColorMap:_e,sheenRoughnessMap:J,specularMap:ee,specularColorMap:ve,specularIntensityMap:z,transmission:qe,transmissionMap:se,thicknessMap:K,gradientMap:Ee,opaque:M.transparent===!1&&M.blending===gr&&M.alphaToCoverage===!1,alphaMap:ye,alphaTest:Se,alphaHash:Ke,combine:M.combine,mapUv:Qe&&d(M.map.channel),aoMapUv:de&&d(M.aoMap.channel),lightMapUv:pe&&d(M.lightMap.channel),bumpMapUv:Le&&d(M.bumpMap.channel),normalMapUv:Me&&d(M.normalMap.channel),displacementMapUv:at&&d(M.displacementMap.channel),emissiveMapUv:Be&&d(M.emissiveMap.channel),metalnessMapUv:pt&&d(M.metalnessMap.channel),roughnessMapUv:ae&&d(M.roughnessMap.channel),anisotropyMapUv:it&&d(M.anisotropyMap.channel),clearcoatMapUv:P&&d(M.clearcoatMap.channel),clearcoatNormalMapUv:w&&d(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&d(M.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ce&&d(M.diffuseRoughnessMap.channel),iridescenceMapUv:re&&d(M.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&d(M.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&d(M.sheenColorMap.channel),sheenRoughnessMapUv:J&&d(M.sheenRoughnessMap.channel),specularMapUv:ee&&d(M.specularMap.channel),specularColorMapUv:ve&&d(M.specularColorMap.channel),specularIntensityMapUv:z&&d(M.specularIntensityMap.channel),transmissionMapUv:se&&d(M.transmissionMap.channel),thicknessMapUv:K&&d(M.thicknessMap.channel),alphaMapUv:ye&&d(M.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Me||Ue),vertexNormals:!!D.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!D.attributes.uv&&(Qe||ye),fog:!!F,useFog:M.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||D.attributes.normal===void 0&&Me===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:xe,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:be,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:N.filter(Pe=>Pe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:fe,decodeVideoTexture:Qe&&M.map.isVideoTexture===!0&&Ct.getTransfer(M.map.colorSpace)===Bt,decodeVideoTextureEmissive:Be&&M.emissiveMap.isVideoTexture===!0&&Ct.getTransfer(M.emissiveMap.colorSpace)===Bt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===tn,flipSided:M.side===Vn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:bt&&M.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(bt&&M.extensions.multiDraw===!0||Dt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return St.vertexUv1s=l.has(1),St.vertexUv2s=l.has(2),St.vertexUv3s=l.has(3),l.clear(),St}function _(M){let T=[];if(M.shaderID?T.push(M.shaderID):(T.push(M.customVertexShaderID),T.push(M.customFragmentShaderID)),M.defines!==void 0)for(let C in M.defines)T.push(C),T.push(M.defines[C]);return M.isRawShaderMaterial===!1&&(g(T,M),p(T,M),T.push(n.outputColorSpace)),T.push(M.customProgramCacheKey),T.join()}function g(M,T){M.push(T.precision),M.push(T.outputColorSpace),M.push(T.envMapMode),M.push(T.envMapPMREM),M.push(T.envMapMaxLod),M.push(T.envMapSize),M.push(T.mapUv),M.push(T.alphaMapUv),M.push(T.lightMapUv),M.push(T.aoMapUv),M.push(T.bumpMapUv),M.push(T.normalMapUv),M.push(T.displacementMapUv),M.push(T.emissiveMapUv),M.push(T.metalnessMapUv),M.push(T.roughnessMapUv),M.push(T.anisotropyMapUv),M.push(T.clearcoatMapUv),M.push(T.clearcoatNormalMapUv),M.push(T.clearcoatRoughnessMapUv),M.push(T.diffuseRoughnessMapUv),M.push(T.iridescenceMapUv),M.push(T.iridescenceThicknessMapUv),M.push(T.sheenColorMapUv),M.push(T.sheenRoughnessMapUv),M.push(T.specularMapUv),M.push(T.specularColorMapUv),M.push(T.specularIntensityMapUv),M.push(T.transmissionMapUv),M.push(T.thicknessMapUv),M.push(T.combine),M.push(T.fogExp2),M.push(T.sizeAttenuation),M.push(T.morphTargetsCount),M.push(T.numSunLights),M.push(T.numDirLights),M.push(T.numPointLights),M.push(T.numSpotLights),M.push(T.numSpotLightMaps),M.push(T.numHemiLights),M.push(T.numRectAreaLights),M.push(T.numSunLightShadows),M.push(T.numDirLightShadows),M.push(T.numPointLightShadows),M.push(T.numSpotLightShadows),M.push(T.numSpotLightShadowsWithMaps),M.push(T.numLightProbes),M.push(T.numLightProbeGrids),M.push(T.shadowMapType),M.push(T.toneMapping),M.push(T.numClippingPlanes),M.push(T.numClipIntersection),M.push(T.depthPacking)}function p(M,T){o.disableAll(),T.instancing&&o.enable(0),T.instancingColor&&o.enable(1),T.instancingMorph&&o.enable(2),T.matcap&&o.enable(3),T.envMap&&o.enable(4),T.normalMapObjectSpace&&o.enable(5),T.normalMapTangentSpace&&o.enable(6),T.clearcoat&&o.enable(7),T.iridescence&&o.enable(8),T.alphaTest&&o.enable(9),T.vertexColors&&o.enable(10),T.vertexAlphas&&o.enable(11),T.vertexUv1s&&o.enable(12),T.vertexUv2s&&o.enable(13),T.vertexUv3s&&o.enable(14),T.vertexTangents&&o.enable(15),T.anisotropy&&o.enable(16),T.alphaHash&&o.enable(17),T.batching&&o.enable(18),T.dispersion&&o.enable(19),T.retroreflection&&o.enable(24),T.diffuseRoughness&&o.enable(25),T.batchingColor&&o.enable(20),T.gradientMap&&o.enable(21),T.packedNormalMap&&o.enable(22),T.vertexNormals&&o.enable(23),M.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),T.numLightProbeGrids>0&&o.enable(22),T.hasPositionAttribute&&o.enable(23),M.push(o.mask)}function v(M){let T=f[M.type],C;if(T){let A=ws[T];C=Wn.clone(A.uniforms)}else C=M.uniforms;return C}function b(M,T){let C=h.get(T);return C!==void 0?++C.usedTimes:(C=new nw(n,T,M,s),c.push(C),h.set(T,C)),C}function y(M){if(--M.usedTimes===0){let T=c.indexOf(M);c[T]=c[c.length-1],c.pop(),h.delete(M.cacheKey),M.destroy()}}function S(M){a.remove(M)}function E(){a.dispose()}return{getParameters:m,getProgramCacheKey:_,getUniforms:v,acquireProgram:b,releaseProgram:y,releaseShaderCache:S,programs:c,dispose:E}}function ow(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function aw(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function cy(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function hy(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,m,_,g,p){let v=n[e];return v===void 0?(v={id:f.id,object:f,geometry:d,material:m,materialVariant:o(f),groupOrder:_,renderOrder:f.renderOrder,z:g,group:p},n[e]=v):(v.id=f.id,v.object=f,v.geometry=d,v.material=m,v.materialVariant=o(f),v.groupOrder=_,v.renderOrder=f.renderOrder,v.z=g,v.group=p),e++,v}function l(f,d,m,_,g,p,v){v.reversedDepth===!0&&(g=-g);let b=a(f,d,m,_,g,p);m.transmission>0?i.push(b):m.transparent===!0?s.push(b):t.push(b)}function c(f,d,m,_,g,p){let v=a(f,d,m,_,g,p);m.transmission>0?i.unshift(v):m.transparent===!0?s.unshift(v):t.unshift(v)}function h(f,d){t.length>1&&t.sort(f||aw),i.length>1&&i.sort(d||cy),s.length>1&&s.sort(d||cy)}function u(){for(let f=e,d=n.length;f<d;f++){let m=n[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function lw(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new hy,n.set(i,[o])):s>=r.length?(o=new hy,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function cw(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new I,color:new Fe};break;case"SpotLight":t={position:new I,direction:new I,color:new Fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new Fe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new Fe,groundColor:new Fe};break;case"RectAreaLight":t={color:new Fe,position:new I,halfWidth:new I,halfHeight:new I};break}return n[e.id]=t,t}}}function hw(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var uw=0;function fw(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function dw(n){let e=new cw,t=hw(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new I);let s=new I,r=new ct,o=new ct;function a(c){let h=0,u=0,f=0;for(let N=0;N<9;N++)i.probe[N].set(0,0,0);let d=0,m=0,_=0,g=0,p=0,v=0,b=0,y=0,S=0,E=0,M=0,T=0,C=0,A=0;c.sort(fw);for(let N=0,F=c.length;N<F;N++){let D=c[N],B=D.color,W=D.intensity,k=D.distance,j=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===xr?j=D.shadow.map.texture:j=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=B.r*W,u+=B.g*W,f+=B.b*W;else if(D.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(D.sh.coefficients[H],W);A++}else if(D.isSunLight){let H=e.get(D);if(H.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let $=D.shadow,te=t.get(D);te.shadowIntensity=$.intensity,te.shadowBias=$.bias,te.shadowNormalBias=$.normalBias,te.shadowRadius=$.radius,te.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),i.sunShadow[m]=te,i.sunShadowMap[m]=j;let be=$.getViewportCount();for(let ze=0;ze<be;ze++)i.sunShadowMatrix[_+ze]=$.getMatrix(ze),i.sunShadowCascade[_+ze]=$._cascadeData[ze];_+=be,m++}i.sun[d]=H,d++}else if(D.isDirectionalLight){let H=e.get(D);if(H.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let $=D.shadow,te=t.get(D);te.shadowIntensity=$.intensity,te.shadowBias=$.bias,te.shadowNormalBias=$.normalBias,te.shadowRadius=$.radius,te.shadowMapSize=$.mapSize,i.directionalShadow[g]=te,i.directionalShadowMap[g]=j,i.directionalShadowMatrix[g]=D.shadow.matrix,S++}i.directional[g]=H,g++}else if(D.isSpotLight){let H=e.get(D);H.position.setFromMatrixPosition(D.matrixWorld),H.color.copy(B).multiplyScalar(W),H.distance=k,H.coneCos=Math.cos(D.angle),H.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),H.decay=D.decay,i.spot[v]=H;let $=D.shadow;if(D.map&&(i.spotLightMap[T]=D.map,T++,$.updateMatrices(D),D.castShadow&&C++),i.spotLightMatrix[v]=$.matrix,D.castShadow){let te=t.get(D);te.shadowIntensity=$.intensity,te.shadowBias=$.bias,te.shadowNormalBias=$.normalBias,te.shadowRadius=$.radius,te.shadowMapSize=$.mapSize,i.spotShadow[v]=te,i.spotShadowMap[v]=j,M++}v++}else if(D.isRectAreaLight){let H=e.get(D);H.color.copy(B).multiplyScalar(W),H.halfWidth.set(D.width*.5,0,0),H.halfHeight.set(0,D.height*.5,0),i.rectArea[b]=H,b++}else if(D.isPointLight){let H=e.get(D);if(H.color.copy(D.color).multiplyScalar(D.intensity),H.distance=D.distance,H.decay=D.decay,D.castShadow){let $=D.shadow,te=t.get(D);te.shadowIntensity=$.intensity,te.shadowBias=$.bias,te.shadowNormalBias=$.normalBias,te.shadowRadius=$.radius,te.shadowMapSize=$.mapSize,te.shadowCameraNear=$.camera.near,te.shadowCameraFar=$.camera.far,i.pointShadow[p]=te,i.pointShadowMap[p]=j,i.pointShadowMatrix[p]=D.shadow.matrix,E++}i.point[p]=H,p++}else if(D.isHemisphereLight){let H=e.get(D);H.skyColor.copy(D.color).multiplyScalar(W),H.groundColor.copy(D.groundColor).multiplyScalar(W),i.hemi[y]=H,y++}}b>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ie.LTC_FLOAT_1,i.rectAreaLTC2=Ie.LTC_FLOAT_2):(i.rectAreaLTC1=Ie.LTC_HALF_1,i.rectAreaLTC2=Ie.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let L=i.hash;(L.sunLength!==d||L.directionalLength!==g||L.pointLength!==p||L.spotLength!==v||L.rectAreaLength!==b||L.hemiLength!==y||L.numSunShadows!==m||L.numDirectionalShadows!==S||L.numPointShadows!==E||L.numSpotShadows!==M||L.numSpotMaps!==T||L.numLightProbes!==A)&&(i.sun.length=d,i.directional.length=g,i.spot.length=v,i.rectArea.length=b,i.point.length=p,i.hemi.length=y,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.directionalShadowMatrix.length=S,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=M,i.spotShadowMap.length=M,i.spotLightMatrix.length=M+T-C,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=A,L.sunLength=d,L.directionalLength=g,L.pointLength=p,L.spotLength=v,L.rectAreaLength=b,L.hemiLength=y,L.numSunShadows=m,L.numDirectionalShadows=S,L.numPointShadows=E,L.numSpotShadows=M,L.numSpotMaps=T,L.numLightProbes=A,i.version=uw++)}function l(c,h){let u=0,f=0,d=0,m=0,_=0,g=0,p=h.matrixWorldInverse;for(let v=0,b=c.length;v<b;v++){let y=c[v];if(y.isSunLight){let S=i.sun[u];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(p),u++}else if(y.isDirectionalLight){let S=i.directional[f];S.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(p),f++}else if(y.isSpotLight){let S=i.spot[m];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(p),S.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(p),m++}else if(y.isRectAreaLight){let S=i.rectArea[_];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(p),o.identity(),r.copy(y.matrixWorld),r.premultiply(p),o.extractRotation(r),S.halfWidth.set(y.width*.5,0,0),S.halfHeight.set(0,y.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),_++}else if(y.isPointLight){let S=i.point[d];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(p),d++}else if(y.isHemisphereLight){let S=i.hemi[g];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(p),g++}}}return{setup:a,setupView:l,state:i}}function uy(n){let e=new dw(n),t=[],i=[],s=[];function r(u){h.camera=u,t.length=0,i.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):t.push(u)}function a(u){i.push(u)}function l(){e.setup(t),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function pw(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new uy(n),e.set(s,[a])):r>=o.length?(a=new uy(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var mw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,gw=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,xw=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],vw=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],fy=new ct,cc=new I,f0=new I;function yw(n,e,t){let i=new ur,s=new oe,r=new oe,o=new sn,a=new xu,l=new vu,c={},h=t.maxTextureSize,u={[mr]:Vn,[Vn]:mr,[tn]:tn},f=new qt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new oe},radius:{value:4}},vertexShader:mw,fragmentShader:gw}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new Ot;m.setAttribute("position",new hn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new q(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=to;let p=this.type;this.render=function(E,M,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;this.type===lv&&(st("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=to);let C=n.getRenderTarget(),A=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),N=n.state;N.setBlending(zn),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let F=p!==this.type;F&&M.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(B=>B.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,B=E.length;D<B;D++){let W=E[D],k=W.shadow;if(k===void 0){st("WebGLShadowMap:",W,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let j=k.getFrameExtents();s.multiply(j),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/j.x),s.x=r.x*j.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/j.y),s.y=r.y*j.y,k.mapSize.y=r.y));let H=n.state.buffers.depth.getReversed();if(k.camera._reversedDepth=H,k.map===null||F===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===ua){if(W.isPointLight){st("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new rn(s.x,s.y,{format:xr,type:pn,minFilter:fi,magFilter:fi,generateMipmaps:!1}),k.map.texture.name=W.name+".shadowMap",k.map.depthTexture=new os(s.x,s.y,$i),k.map.depthTexture.name=W.name+".shadowMapDepth",k.map.depthTexture.format=Gs,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=xn,k.map.depthTexture.magFilter=xn}else W.isPointLight?(k.map=new uc(s.x),k.map.depthTexture=new El(s.x,hs)):(k.map=new rn(s.x,s.y),k.map.depthTexture=new os(s.x,s.y,hs)),k.map.depthTexture.name=W.name+".shadowMap",k.map.depthTexture.format=Gs,this.type===to?(k.map.depthTexture.compareFunction=H?Yp:qp,k.map.depthTexture.minFilter=fi,k.map.depthTexture.magFilter=fi):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=xn,k.map.depthTexture.magFilter=xn);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let $=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();W.isPointLight!==!0&&k.updateMatrices(W,T);let te=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:T.layers;for(let be=0;be<$;be++){let ze=k.getCamera(be);if(W.isPointLight){let Z=k.camera,me=k.matrix,Ce=W.distance||Z.far;Ce!==Z.far&&(Z.far=Ce,Z.updateProjectionMatrix()),cc.setFromMatrixPosition(W.matrixWorld),Z.position.copy(cc),f0.copy(Z.position),f0.add(xw[be]),Z.up.copy(vw[be]),Z.lookAt(f0),Z.updateMatrixWorld(),me.makeTranslation(-cc.x,-cc.y,-cc.z),fy.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),k._frustum.setFromProjectionMatrix(fy,Z.coordinateSystem,Z.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)n.setRenderTarget(k.map,be),n.clear();else{be===0&&(n.setRenderTarget(k.map),n.clear());let Z=k.getViewport(be);o.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),N.viewport(o)}i=k.getFrustum(be),y(M,T,ze,W,te,this.type)}k.isPointLightShadow!==!0&&this.type===ua&&v(k,T),k.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(C,A,L)};function v(E,M){let T=e.update(_);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null?E.mapPass=new rn(s.x,s.y,{format:xr,type:pn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),f.uniforms.shadow_pass.value=E.map.depthTexture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(M,null,T,f,_,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(M,null,T,d,_,null)}function b(E,M,T,C){let A=null,L=T.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(L!==void 0)A=L;else if(A=T.isPointLight===!0?l:a,n.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){let N=A.uuid,F=M.uuid,D=c[N];D===void 0&&(D={},c[N]=D);let B=D[F];B===void 0&&(B=A.clone(),D[F]=B,M.addEventListener("dispose",S)),A=B}if(A.visible=M.visible,A.wireframe=M.wireframe,C===ua?A.side=M.shadowSide!==null?M.shadowSide:M.side:A.side=M.shadowSide!==null?M.shadowSide:u[M.side],A.alphaMap=M.alphaMap,A.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,A.map=M.map,A.clipShadows=M.clipShadows,A.clippingPlanes=M.clippingPlanes,A.clipIntersection=M.clipIntersection,A.displacementMap=M.displacementMap,A.displacementScale=M.displacementScale,A.displacementBias=M.displacementBias,A.wireframeLinewidth=M.wireframeLinewidth,A.linewidth=M.linewidth,T.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let N=n.properties.get(A);N.light=T}return A}function y(E,M,T,C,A,L){if(E.visible===!1)return;if(E.layers.test(A)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&L===ua)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,E.matrixWorld);let D=e.update(E),B=E.material;if(Array.isArray(B)){let W=D.groups;for(let k=0,j=W.length;k<j;k++){let H=W[k],$=B[H.materialIndex];if($&&$.visible){let te=b(E,$,C,L);E.onBeforeShadow(n,E,M,T,D,te,H),n.renderBufferDirect(T,null,D,te,E,H),E.onAfterShadow(n,E,M,T,D,te,H)}}}else if(B.visible){let W=b(E,B,C,L);E.onBeforeShadow(n,E,M,T,D,W,null),n.renderBufferDirect(T,null,D,W,E,null),E.onAfterShadow(n,E,M,T,D,W,null)}}let F=E.children;for(let D=0,B=F.length;D<B;D++)y(F[D],M,T,C,A,L)}function S(E){E.target.removeEventListener("dispose",S);for(let T in c){let C=c[T],A=E.target.uuid;A in C&&(C[A].dispose(),delete C[A])}}}function _w(n,e){function t(){let z=!1,se=new sn,K=null,Ee=new sn(0,0,0,0);return{setMask:function(ye){K!==ye&&!z&&(n.colorMask(ye,ye,ye,ye),K=ye)},setLocked:function(ye){z=ye},setClear:function(ye,Se,Ke,bt,fe){fe===!0&&(ye*=bt,Se*=bt,Ke*=bt),se.set(ye,Se,Ke,bt),Ee.equals(se)===!1&&(n.clearColor(ye,Se,Ke,bt),Ee.copy(se))},reset:function(){z=!1,K=null,Ee.set(-1,0,0,0)}}}function i(){let z=!1,se=!1,K=null,Ee=null,ye=null;return{setReversed:function(Se){if(se!==Se){let Ke=e.get("EXT_clip_control");Se?Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.ZERO_TO_ONE_EXT):Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.NEGATIVE_ONE_TO_ONE_EXT),se=Se;let bt=ye;ye=null,this.setClear(bt)}},getReversed:function(){return se},setTest:function(Se){Se?xe(n.DEPTH_TEST):Oe(n.DEPTH_TEST)},setMask:function(Se){K!==Se&&!z&&(n.depthMask(Se),K=Se)},setFunc:function(Se){if(se&&(Se=Ov[Se]),Ee!==Se){switch(Se){case Zh:n.depthFunc(n.NEVER);break;case jh:n.depthFunc(n.ALWAYS);break;case Jh:n.depthFunc(n.LESS);break;case $o:n.depthFunc(n.LEQUAL);break;case Kh:n.depthFunc(n.EQUAL);break;case Qh:n.depthFunc(n.GEQUAL);break;case eu:n.depthFunc(n.GREATER);break;case tu:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ee=Se}},setLocked:function(Se){z=Se},setClear:function(Se){ye!==Se&&(ye=Se,se&&(Se=1-Se),n.clearDepth(Se))},reset:function(){z=!1,K=null,Ee=null,ye=null,se=!1}}}function s(){let z=!1,se=null,K=null,Ee=null,ye=null,Se=null,Ke=null,bt=null,fe=null;return{setTest:function(tt){z||(tt?xe(n.STENCIL_TEST):Oe(n.STENCIL_TEST))},setMask:function(tt){se!==tt&&!z&&(n.stencilMask(tt),se=tt)},setFunc:function(tt,St,Pe){(K!==tt||Ee!==St||ye!==Pe)&&(n.stencilFunc(tt,St,Pe),K=tt,Ee=St,ye=Pe)},setOp:function(tt,St,Pe){(Se!==tt||Ke!==St||bt!==Pe)&&(n.stencilOp(tt,St,Pe),Se=tt,Ke=St,bt=Pe)},setLocked:function(tt){z=tt},setClear:function(tt){fe!==tt&&(n.clearStencil(tt),fe=tt)},reset:function(){z=!1,se=null,K=null,Ee=null,ye=null,Se=null,Ke=null,bt=null,fe=null}}}let r=new t,o=new i,a=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,m=[],_=null,g=!1,p=null,v=null,b=null,y=null,S=null,E=null,M=null,T=new Fe(0,0,0),C=0,A=!1,L=null,N=null,F=null,D=null,B=null,W=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,j=0,H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(H)[1]),k=j>=1):H.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),k=j>=2);let $=null,te={},be=n.getParameter(n.SCISSOR_BOX),ze=n.getParameter(n.VIEWPORT),Z=new sn().fromArray(be),me=new sn().fromArray(ze);function Ce(z,se,K,Ee){let ye=new Uint8Array(4),Se=n.createTexture();n.bindTexture(z,Se),n.texParameteri(z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ke=0;Ke<K;Ke++)z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY?n.texImage3D(se,0,n.RGBA,1,1,Ee,0,n.RGBA,n.UNSIGNED_BYTE,ye):n.texImage2D(se+Ke,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ye);return Se}let Ne={};Ne[n.TEXTURE_2D]=Ce(n.TEXTURE_2D,n.TEXTURE_2D,1),Ne[n.TEXTURE_CUBE_MAP]=Ce(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ne[n.TEXTURE_2D_ARRAY]=Ce(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ne[n.TEXTURE_3D]=Ce(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),xe(n.DEPTH_TEST),o.setFunc($o),Le(!1),Me(Dp),xe(n.CULL_FACE),de(zn);function xe(z){h[z]!==!0&&(n.enable(z),h[z]=!0)}function Oe(z){h[z]!==!1&&(n.disable(z),h[z]=!1)}function Dt(z,se){return f[z]!==se?(n.bindFramebuffer(z,se),f[z]=se,z===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=se),z===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=se),!0):!1}function Qe(z,se){let K=m,Ee=!1;if(z){K=d.get(se),K===void 0&&(K=[],d.set(se,K));let ye=z.textures;if(K.length!==ye.length||K[0]!==n.COLOR_ATTACHMENT0){for(let Se=0,Ke=ye.length;Se<Ke;Se++)K[Se]=n.COLOR_ATTACHMENT0+Se;K.length=ye.length,Ee=!0}}else K[0]!==n.BACK&&(K[0]=n.BACK,Ee=!0);Ee&&n.drawBuffers(K)}function ft(z){return _!==z?(n.useProgram(z),_=z,!0):!1}let dt={[Yi]:n.FUNC_ADD,[cv]:n.FUNC_SUBTRACT,[hv]:n.FUNC_REVERSE_SUBTRACT};dt[uv]=n.MIN,dt[fv]=n.MAX;let ie={[no]:n.ZERO,[dv]:n.ONE,[pv]:n.SRC_COLOR,[zp]:n.SRC_ALPHA,[vv]:n.SRC_ALPHA_SATURATE,[Yl]:n.DST_COLOR,[ql]:n.DST_ALPHA,[mv]:n.ONE_MINUS_SRC_COLOR,[Op]:n.ONE_MINUS_SRC_ALPHA,[xv]:n.ONE_MINUS_DST_COLOR,[gv]:n.ONE_MINUS_DST_ALPHA,[yv]:n.CONSTANT_COLOR,[_v]:n.ONE_MINUS_CONSTANT_COLOR,[Mv]:n.CONSTANT_ALPHA,[Sv]:n.ONE_MINUS_CONSTANT_ALPHA};function de(z,se,K,Ee,ye,Se,Ke,bt,fe,tt){if(z===zn){g===!0&&(Oe(n.BLEND),g=!1);return}if(g===!1&&(xe(n.BLEND),g=!0),z!==Iu){if(z!==p||tt!==A){if((v!==Yi||S!==Yi)&&(n.blendEquation(n.FUNC_ADD),v=Yi,S=Yi),tt)switch(z){case gr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Qn:n.blendFunc(n.ONE,n.ONE);break;case Np:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Up:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:lt("WebGLState: Invalid blending: ",z);break}else switch(z){case gr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Qn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Np:lt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Up:lt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:lt("WebGLState: Invalid blending: ",z);break}b=null,y=null,E=null,M=null,T.set(0,0,0),C=0,p=z,A=tt}return}ye=ye||se,Se=Se||K,Ke=Ke||Ee,(se!==v||ye!==S)&&(n.blendEquationSeparate(dt[se],dt[ye]),v=se,S=ye),(K!==b||Ee!==y||Se!==E||Ke!==M)&&(n.blendFuncSeparate(ie[K],ie[Ee],ie[Se],ie[Ke]),b=K,y=Ee,E=Se,M=Ke),(bt.equals(T)===!1||fe!==C)&&(n.blendColor(bt.r,bt.g,bt.b,fe),T.copy(bt),C=fe),p=z,A=!1}function pe(z,se){z.side===tn?Oe(n.CULL_FACE):xe(n.CULL_FACE);let K=z.side===Vn;se&&(K=!K),Le(K),z.blending===gr&&z.transparent===!1?de(zn):de(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);let Ee=z.stencilWrite;a.setTest(Ee),Ee&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Be(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?xe(n.SAMPLE_ALPHA_TO_COVERAGE):Oe(n.SAMPLE_ALPHA_TO_COVERAGE)}function Le(z){L!==z&&(z?n.frontFace(n.CW):n.frontFace(n.CCW),L=z)}function Me(z){z!==ov?(xe(n.CULL_FACE),z!==N&&(z===Dp?n.cullFace(n.BACK):z===av?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Oe(n.CULL_FACE),N=z}function at(z){z!==F&&(k&&n.lineWidth(z),F=z)}function Be(z,se,K){z?(xe(n.POLYGON_OFFSET_FILL),(D!==se||B!==K)&&(D=se,B=K,o.getReversed()&&(se=-se,K=-K),n.polygonOffset(se,K))):Oe(n.POLYGON_OFFSET_FILL)}function pt(z){z?xe(n.SCISSOR_TEST):Oe(n.SCISSOR_TEST)}function ae(z){z===void 0&&(z=n.TEXTURE0+W-1),$!==z&&(n.activeTexture(z),$=z)}function Ue(z,se,K){K===void 0&&($===null?K=n.TEXTURE0+W-1:K=$);let Ee=te[K];Ee===void 0&&(Ee={type:void 0,texture:void 0},te[K]=Ee),(Ee.type!==z||Ee.texture!==se)&&($!==K&&(n.activeTexture(K),$=K),n.bindTexture(z,se||Ne[z]),Ee.type=z,Ee.texture=se)}function U(){let z=te[$];z!==void 0&&z.type!==void 0&&(n.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function mt(){try{n.compressedTexImage2D(...arguments)}catch(z){lt("WebGLState:",z)}}function $e(){try{n.compressedTexImage3D(...arguments)}catch(z){lt("WebGLState:",z)}}function Mt(){try{n.texSubImage2D(...arguments)}catch(z){lt("WebGLState:",z)}}function ue(){try{n.texSubImage3D(...arguments)}catch(z){lt("WebGLState:",z)}}function Ft(){try{n.compressedTexSubImage2D(...arguments)}catch(z){lt("WebGLState:",z)}}function qe(){try{n.compressedTexSubImage3D(...arguments)}catch(z){lt("WebGLState:",z)}}function it(){try{n.texStorage2D(...arguments)}catch(z){lt("WebGLState:",z)}}function P(){try{n.texStorage3D(...arguments)}catch(z){lt("WebGLState:",z)}}function w(){try{n.texImage2D(...arguments)}catch(z){lt("WebGLState:",z)}}function G(){try{n.texImage3D(...arguments)}catch(z){lt("WebGLState:",z)}}function ce(z){return u[z]!==void 0?u[z]:n.getParameter(z)}function re(z,se){u[z]!==se&&(n.pixelStorei(z,se),u[z]=se)}function ge(z){Z.equals(z)===!1&&(n.scissor(z.x,z.y,z.z,z.w),Z.copy(z))}function _e(z){me.equals(z)===!1&&(n.viewport(z.x,z.y,z.z,z.w),me.copy(z))}function J(z,se){let K=c.get(se);K===void 0&&(K=new WeakMap,c.set(se,K));let Ee=K.get(z);Ee===void 0&&(Ee=n.getUniformBlockIndex(se,z.name),n.uniformBlockBinding(se,Ee,Ee),K.set(z,Ee))}function ee(z,se,K){let ye=c.get(se).get(z);l[ye]!==K&&(n.bindBufferBase(n.UNIFORM_BUFFER,ye,K),l[ye]=K)}function ve(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},$=null,te={},f={},l={},d=new WeakMap,m=[],_=null,g=!1,p=null,v=null,b=null,y=null,S=null,E=null,M=null,T=new Fe(0,0,0),C=0,A=!1,L=null,N=null,F=null,D=null,B=null,Z.set(0,0,n.canvas.width,n.canvas.height),me.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:xe,disable:Oe,bindFramebuffer:Dt,drawBuffers:Qe,useProgram:ft,setBlending:de,setMaterial:pe,setFlipSided:Le,setCullFace:Me,setLineWidth:at,setPolygonOffset:Be,setScissorTest:pt,activeTexture:ae,bindTexture:Ue,unbindTexture:U,compressedTexImage2D:mt,compressedTexImage3D:$e,texImage2D:w,texImage3D:G,pixelStorei:re,getParameter:ce,updateUBOMapping:J,uniformBlockBinding:ee,texStorage2D:it,texStorage3D:P,texSubImage2D:Mt,texSubImage3D:ue,compressedTexSubImage2D:Ft,compressedTexSubImage3D:qe,scissor:ge,viewport:_e,reset:ve}}function Mw(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new oe,h=new WeakMap,u=new Set,f,d=new WeakMap,m=new Set,_=new FinalizationRegistry(P=>m.delete(P)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(P,w){return g?new OffscreenCanvas(P,w):pl("canvas")}function v(P,w,G){let ce=1,re=it(P);if((re.width>G||re.height>G)&&(ce=G/Math.max(re.width,re.height)),ce<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let ge=Math.floor(ce*re.width),_e=Math.floor(ce*re.height);f===void 0&&(f=p(ge,_e));let J=w?p(ge,_e):f;return J.width=ge,J.height=_e,J.getContext("2d").drawImage(P,0,0,ge,_e),st("WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+ge+"x"+_e+")."),J}else return"data"in P&&st("WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),P;return P}function b(P){return P.generateMipmaps}function y(P){n.generateMipmap(P)}function S(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(P,w,G,ce,re,ge=!1){if(P!==null){if(n[P]!==void 0)return n[P];st("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let _e;ce&&(_e=e.get("EXT_texture_norm16"),_e||st("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=w;if(w===n.RED&&(G===n.FLOAT&&(J=n.R32F),G===n.HALF_FLOAT&&(J=n.R16F),G===n.UNSIGNED_BYTE&&(J=n.R8),G===n.UNSIGNED_SHORT&&_e&&(J=_e.R16_EXT),G===n.SHORT&&_e&&(J=_e.R16_SNORM_EXT)),w===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(J=n.R8UI),G===n.UNSIGNED_SHORT&&(J=n.R16UI),G===n.UNSIGNED_INT&&(J=n.R32UI),G===n.BYTE&&(J=n.R8I),G===n.SHORT&&(J=n.R16I),G===n.INT&&(J=n.R32I)),w===n.RG&&(G===n.FLOAT&&(J=n.RG32F),G===n.HALF_FLOAT&&(J=n.RG16F),G===n.UNSIGNED_BYTE&&(J=n.RG8),G===n.UNSIGNED_SHORT&&_e&&(J=_e.RG16_EXT),G===n.SHORT&&_e&&(J=_e.RG16_SNORM_EXT)),w===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(J=n.RG8UI),G===n.UNSIGNED_SHORT&&(J=n.RG16UI),G===n.UNSIGNED_INT&&(J=n.RG32UI),G===n.BYTE&&(J=n.RG8I),G===n.SHORT&&(J=n.RG16I),G===n.INT&&(J=n.RG32I)),w===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(J=n.RGB8UI),G===n.UNSIGNED_SHORT&&(J=n.RGB16UI),G===n.UNSIGNED_INT&&(J=n.RGB32UI),G===n.BYTE&&(J=n.RGB8I),G===n.SHORT&&(J=n.RGB16I),G===n.INT&&(J=n.RGB32I)),w===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),G===n.UNSIGNED_INT&&(J=n.RGBA32UI),G===n.BYTE&&(J=n.RGBA8I),G===n.SHORT&&(J=n.RGBA16I),G===n.INT&&(J=n.RGBA32I)),w===n.RGB&&(G===n.UNSIGNED_SHORT&&_e&&(J=_e.RGB16_EXT),G===n.SHORT&&_e&&(J=_e.RGB16_SNORM_EXT),G===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(J=n.R11F_G11F_B10F)),w===n.RGBA){let ee=ge?dl:Ct.getTransfer(re);G===n.FLOAT&&(J=n.RGBA32F),G===n.HALF_FLOAT&&(J=n.RGBA16F),G===n.UNSIGNED_BYTE&&(J=ee===Bt?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT&&_e&&(J=_e.RGBA16_EXT),G===n.SHORT&&_e&&(J=_e.RGBA16_SNORM_EXT),G===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function M(P,w){let G;return P?w===null||w===hs||w===qs?G=n.DEPTH24_STENCIL8:w===$i?G=n.DEPTH32F_STENCIL8:w===da&&(G=n.DEPTH24_STENCIL8,st("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===hs||w===qs?G=n.DEPTH_COMPONENT24:w===$i?G=n.DEPTH_COMPONENT32F:w===da&&(G=n.DEPTH_COMPONENT16),G}function T(P,w){return b(P)===!0||P.isFramebufferTexture&&P.minFilter!==xn&&P.minFilter!==fi?Math.log2(Math.max(w.width,w.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?w.mipmaps.length:1}function C(P){let w=new WeakRef(P);i.get(P).__ref=w,m.add(w),_.register(P,w,w)}function A(P){let w=i.get(P).__ref;w!==void 0&&(m.delete(w),_.unregister(w))}function L(P){F(P.target)}function N(P){D(P.target)}function F(P){P.removeEventListener("dispose",L),A(P),W(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&u.delete(P)}function D(P){P.removeEventListener("dispose",N),A(P),j(P)}function B(){for(let P of m){let w=P.deref();w!==void 0&&(w.isRenderTarget===!0?D(w):F(w))}m.clear(),u.clear()}function W(P){let w=i.get(P);if(w.__webglInit===void 0)return;let G=P.source,ce=d.get(G);if(ce){let re=ce[w.__cacheKey];re.usedTimes--,re.usedTimes===0&&k(P),Object.keys(ce).length===0&&d.delete(G)}i.remove(P)}function k(P){let w=i.get(P);n.deleteTexture(w.__webglTexture);let G=P.source,ce=d.get(G);delete ce[w.__cacheKey],o.memory.textures--}function j(P){let w=i.get(P);w.__depthDisposeCallback&&w.__depthDisposeCallback();let G=P.depthTexture;if(G&&G.renderTarget===P&&F(G),P.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(w.__webglFramebuffer[re]))for(let ge=0;ge<w.__webglFramebuffer[re].length;ge++)n.deleteFramebuffer(w.__webglFramebuffer[re][ge]);else n.deleteFramebuffer(w.__webglFramebuffer[re]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[re])}else{if(Array.isArray(w.__webglFramebuffer))for(let re=0;re<w.__webglFramebuffer.length;re++)n.deleteFramebuffer(w.__webglFramebuffer[re]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let re=0;re<w.__webglColorRenderbuffer.length;re++)w.__webglColorRenderbuffer[re]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[re]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let ce=P.textures;for(let re=0,ge=ce.length;re<ge;re++){let _e=i.get(ce[re]);_e.__webglTexture&&(n.deleteTexture(_e.__webglTexture),o.memory.textures--),i.remove(ce[re])}i.remove(P)}let H=0;function $(){H=0}function te(){return H}function be(P){H=P}function ze(){let P=H;return P>=s.maxTextures&&st("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,P}function Z(P){let w=[];return w.push(P.wrapS),w.push(P.wrapT),w.push(P.wrapR||0),w.push(P.magFilter),w.push(P.minFilter),w.push(P.anisotropy),w.push(P.internalFormat),w.push(P.format),w.push(P.type),w.push(P.generateMipmaps),w.push(P.mipmapsAutoUpdate),w.push(P.premultiplyAlpha),w.push(P.flipY),w.push(P.unpackAlignment),w.push(P.colorSpace),w.join()}function me(P,w){let G=i.get(P);if(P.isVideoTexture&&Ft(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&G.__version!==P.version){let ce=P.image;if(ce===null)st("WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)st("WebGLRenderer: Texture marked for update but image is incomplete");else{pe(G,P,w);return}}else P.isExternalTexture&&(G.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+w)}function Ce(P,w){let G=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){pe(G,P,w);return}else P.isExternalTexture&&(G.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+w)}function Ne(P,w){let G=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){pe(G,P,w);return}t.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+w)}function xe(P,w){let G=i.get(P);if(P.version>0&&G.__version!==P.version){Le(G,P,w);return}t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+w)}let Oe={[Zn]:n.REPEAT,[ys]:n.CLAMP_TO_EDGE,[nu]:n.MIRRORED_REPEAT},Dt={[xn]:n.NEAREST,[Tv]:n.NEAREST_MIPMAP_NEAREST,[ec]:n.NEAREST_MIPMAP_LINEAR,[fi]:n.LINEAR,[Nu]:n.LINEAR_MIPMAP_NEAREST,[Xs]:n.LINEAR_MIPMAP_LINEAR},Qe={[Cv]:n.NEVER,[$p]:n.ALWAYS,[Pv]:n.LESS,[qp]:n.LEQUAL,[Iv]:n.EQUAL,[Yp]:n.GEQUAL,[Lv]:n.GREATER,[Dv]:n.NOTEQUAL};function ft(P,w){if(w.type===$i&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===fi||w.magFilter===Nu||w.magFilter===ec||w.magFilter===Xs||w.minFilter===fi||w.minFilter===Nu||w.minFilter===ec||w.minFilter===Xs)&&st("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,Oe[w.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,Oe[w.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,Oe[w.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,Dt[w.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,Dt[w.minFilter]),w.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,Qe[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===xn||w.minFilter!==ec&&w.minFilter!==Xs||w.type===$i&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");n.texParameterf(P,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function dt(P,w){let G=!1;P.__webglInit===void 0&&(P.__webglInit=!0,w.addEventListener("dispose",L),C(w));let ce=w.source,re=d.get(ce);re===void 0&&(re={},d.set(ce,re));let ge=Z(w);if(ge!==P.__cacheKey){re[ge]===void 0&&(re[ge]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,G=!0),re[ge].usedTimes++;let _e=re[P.__cacheKey];_e!==void 0&&(re[P.__cacheKey].usedTimes--,_e.usedTimes===0&&k(w)),P.__cacheKey=ge,P.__webglTexture=re[ge].texture}return G}function ie(P,w,G){return Math.floor(Math.floor(P/G)/w)}function de(P,w,G,ce){let ge=P.updateRanges;if(ge.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,w.width,w.height,G,ce,w.data);else{ge.sort((z,se)=>z.start-se.start);let _e=0;for(let z=1;z<ge.length;z++){let se=ge[_e],K=ge[z],Ee=se.start+se.count,ye=ie(K.start,w.width,4),Se=ie(se.start,w.width,4);K.start<=Ee+1&&ye===Se&&ie(K.start+K.count-1,w.width,4)===ye?se.count=Math.max(se.count,K.start+K.count-se.start):(++_e,ge[_e]=K)}ge.length=_e+1;let J=t.getParameter(n.UNPACK_ROW_LENGTH),ee=t.getParameter(n.UNPACK_SKIP_PIXELS),ve=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,w.width);for(let z=0,se=ge.length;z<se;z++){let K=ge[z],Ee=Math.floor(K.start/4),ye=Math.ceil(K.count/4),Se=Ee%w.width,Ke=Math.floor(Ee/w.width),bt=ye,fe=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Se),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ke),t.texSubImage2D(n.TEXTURE_2D,0,Se,Ke,bt,fe,G,ce,w.data)}P.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,J),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(n.UNPACK_SKIP_ROWS,ve)}}function pe(P,w,G){let ce=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ce=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ce=n.TEXTURE_3D);let re=dt(P,w),ge=w.source;t.bindTexture(ce,P.__webglTexture,n.TEXTURE0+G);let _e=i.get(ge);if(ge.version!==_e.__version||re===!0){if(t.activeTexture(n.TEXTURE0+G),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let fe=Ct.getPrimaries(Ct.workingColorSpace),tt=w.colorSpace===Ys?null:Ct.getPrimaries(w.colorSpace),St=w.colorSpace===Ys||fe===tt?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,St)}t.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment);let ee=v(w.image,!1,s.maxTextureSize);ee=qe(w,ee);let ve=r.convert(w.format,w.colorSpace),z=r.convert(w.type),se=E(w.internalFormat,ve,z,w.normalized,w.colorSpace,w.isVideoTexture);ft(ce,w);let K,Ee=w.mipmaps,ye=w.isVideoTexture!==!0,Se=_e.__version===void 0||re===!0,Ke=ge.dataReady,bt=T(w,ee);if(w.isDepthTexture)se=M(w.format===us,w.type),Se&&(ye?t.texStorage2D(n.TEXTURE_2D,1,se,ee.width,ee.height):t.texImage2D(n.TEXTURE_2D,0,se,ee.width,ee.height,0,ve,z,null));else if(w.isDataTexture)if(Ee.length>0){ye&&Se&&t.texStorage2D(n.TEXTURE_2D,bt,se,Ee[0].width,Ee[0].height);for(let fe=0,tt=Ee.length;fe<tt;fe++)K=Ee[fe],ye?Ke&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,K.width,K.height,ve,z,K.data):t.texImage2D(n.TEXTURE_2D,fe,se,K.width,K.height,0,ve,z,K.data);w.generateMipmaps=!1}else ye?(Se&&t.texStorage2D(n.TEXTURE_2D,bt,se,ee.width,ee.height),Ke&&de(w,ee,ve,z)):t.texImage2D(n.TEXTURE_2D,0,se,ee.width,ee.height,0,ve,z,ee.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){ye&&Se&&t.texStorage3D(n.TEXTURE_2D_ARRAY,bt,se,Ee[0].width,Ee[0].height,ee.depth);for(let fe=0,tt=Ee.length;fe<tt;fe++)if(K=Ee[fe],w.format!==Di)if(ve!==null)if(ye){if(Ke)if(w.layerUpdates.size>0){let St=r0(K.width,K.height,w.format,w.type);for(let Pe of w.layerUpdates){let Vt=K.data.subarray(Pe*St/K.data.BYTES_PER_ELEMENT,(Pe+1)*St/K.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,Pe,K.width,K.height,1,ve,Vt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,0,K.width,K.height,ee.depth,ve,K.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,fe,se,K.width,K.height,ee.depth,0,K.data,0,0);else st("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ye?Ke&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,0,K.width,K.height,ee.depth,ve,z,K.data):t.texImage3D(n.TEXTURE_2D_ARRAY,fe,se,K.width,K.height,ee.depth,0,ve,z,K.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{ye&&Se&&t.texStorage2D(n.TEXTURE_2D,bt,se,Ee[0].width,Ee[0].height);for(let fe=0,tt=Ee.length;fe<tt;fe++)K=Ee[fe],w.format!==Di?ve!==null?ye?Ke&&t.compressedTexSubImage2D(n.TEXTURE_2D,fe,0,0,K.width,K.height,ve,K.data):t.compressedTexImage2D(n.TEXTURE_2D,fe,se,K.width,K.height,0,K.data):st("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ye?Ke&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,K.width,K.height,ve,z,K.data):t.texImage2D(n.TEXTURE_2D,fe,se,K.width,K.height,0,ve,z,K.data)}else if(w.isDataArrayTexture)if(ye){if(Se&&t.texStorage3D(n.TEXTURE_2D_ARRAY,bt,se,ee.width,ee.height,ee.depth),Ke)if(w.layerUpdates.size>0){let fe=r0(ee.width,ee.height,w.format,w.type);for(let tt of w.layerUpdates){let St=ee.data.subarray(tt*fe/ee.data.BYTES_PER_ELEMENT,(tt+1)*fe/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,tt,ee.width,ee.height,1,ve,z,St)}w.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,ve,z,ee.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,se,ee.width,ee.height,ee.depth,0,ve,z,ee.data);else if(w.isData3DTexture)ye?(Se&&t.texStorage3D(n.TEXTURE_3D,bt,se,ee.width,ee.height,ee.depth),Ke&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,ve,z,ee.data)):t.texImage3D(n.TEXTURE_3D,0,se,ee.width,ee.height,ee.depth,0,ve,z,ee.data);else if(w.isFramebufferTexture){if(Se)if(ye)t.texStorage2D(n.TEXTURE_2D,bt,se,ee.width,ee.height);else{let fe=ee.width,tt=ee.height;for(let St=0;St<bt;St++)t.texImage2D(n.TEXTURE_2D,St,se,fe,tt,0,ve,z,null),fe>>=1,tt>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in n){let fe=n.canvas;if(fe.hasAttribute("layoutsubtree")||fe.setAttribute("layoutsubtree","true"),ee.parentNode!==fe){fe.appendChild(ee),u.add(w),fe.onpaint=tt=>{let St=tt.changedElements;for(let Pe of u)St.includes(Pe.image)&&(Pe.needsUpdate=!0)},fe.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,ee);else{let St=n.RGBA,Pe=n.RGBA,Vt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,St,Pe,Vt,ee)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Ee.length>0){if(ye&&Se){let fe=it(Ee[0]);t.texStorage2D(n.TEXTURE_2D,bt,se,fe.width,fe.height)}for(let fe=0,tt=Ee.length;fe<tt;fe++)K=Ee[fe],ye?Ke&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,ve,z,K):t.texImage2D(n.TEXTURE_2D,fe,se,ve,z,K);w.generateMipmaps=!1}else if(ye){if(Se){let fe=it(ee);t.texStorage2D(n.TEXTURE_2D,bt,se,fe.width,fe.height)}Ke&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ve,z,ee)}else t.texImage2D(n.TEXTURE_2D,0,se,ve,z,ee);b(w)&&w.mipmapsAutoUpdate===!0&&y(ce),_e.__version=ge.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function Le(P,w,G){if(w.image.length!==6)return;let ce=dt(P,w),re=w.source;t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+G);let ge=i.get(re);if(re.version!==ge.__version||ce===!0){t.activeTexture(n.TEXTURE0+G);let _e=Ct.getPrimaries(Ct.workingColorSpace),J=w.colorSpace===Ys?null:Ct.getPrimaries(w.colorSpace),ee=w.colorSpace===Ys||_e===J?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let ve=w.isCompressedTexture||w.image[0].isCompressedTexture,z=w.image[0]&&w.image[0].isDataTexture,se=[];for(let Pe=0;Pe<6;Pe++)!ve&&!z?se[Pe]=v(w.image[Pe],!0,s.maxCubemapSize):se[Pe]=z?w.image[Pe].image:w.image[Pe],se[Pe]=qe(w,se[Pe]);let K=se[0],Ee=r.convert(w.format,w.colorSpace),ye=r.convert(w.type),Se=E(w.internalFormat,Ee,ye,w.normalized,w.colorSpace),Ke=w.isVideoTexture!==!0,bt=ge.__version===void 0||ce===!0,fe=re.dataReady,tt=T(w,K);ft(n.TEXTURE_CUBE_MAP,w);let St;if(w.isDepthTexture){if(Se=M(w.format===us,w.type),bt)if(Ke)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Se,K.width,K.height);else for(let Pe=0;Pe<6;Pe++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,Se,K.width,K.height,0,Ee,ye,null)}else if(ve){Ke&&bt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,tt,Se,K.width,K.height);for(let Pe=0;Pe<6;Pe++){St=se[Pe].mipmaps;for(let Vt=0;Vt<St.length;Vt++){let Dn=St[Vt];w.format!==Di?Ee!==null?Ke?fe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Vt,0,0,Dn.width,Dn.height,Ee,Dn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Vt,Se,Dn.width,Dn.height,0,Dn.data):st("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ke?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Vt,0,0,Dn.width,Dn.height,Ee,ye,Dn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Vt,Se,Dn.width,Dn.height,0,Ee,ye,Dn.data)}}}else{if(St=w.mipmaps,Ke&&bt){St.length>0&&tt++;let Pe=it(se[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,tt,Se,Pe.width,Pe.height)}for(let Pe=0;Pe<6;Pe++)if(z){Ke?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,0,0,se[Pe].width,se[Pe].height,Ee,ye,se[Pe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,Se,se[Pe].width,se[Pe].height,0,Ee,ye,se[Pe].data);for(let Vt=0;Vt<St.length;Vt++){let sr=St[Vt].image[Pe].image;Ke?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Vt+1,0,0,sr.width,sr.height,Ee,ye,sr.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Vt+1,Se,sr.width,sr.height,0,Ee,ye,sr.data)}}else{Ke?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,0,0,Ee,ye,se[Pe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,Se,Ee,ye,se[Pe]);for(let Vt=0;Vt<St.length;Vt++){let Dn=St[Vt];Ke?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Vt+1,0,0,Ee,ye,Dn.image[Pe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Vt+1,Se,Ee,ye,Dn.image[Pe])}}}b(w)&&w.mipmapsAutoUpdate===!0&&y(n.TEXTURE_CUBE_MAP),ge.__version=re.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function Me(P,w,G,ce,re,ge){let _e=r.convert(G.format,G.colorSpace),J=r.convert(G.type),ee=E(G.internalFormat,_e,J,G.normalized,G.colorSpace),ve=i.get(w),z=i.get(G);if(z.__renderTarget=w,!ve.__hasExternalTextures){let se=Math.max(1,w.width>>ge),K=Math.max(1,w.height>>ge);re===n.TEXTURE_3D||re===n.TEXTURE_2D_ARRAY?t.texImage3D(re,ge,ee,se,K,w.depth,0,_e,J,null):t.texImage2D(re,ge,ee,se,K,0,_e,J,null)}t.bindFramebuffer(n.FRAMEBUFFER,P),ue(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ce,re,z.__webglTexture,0,Mt(w)):(re===n.TEXTURE_2D||re>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ce,re,z.__webglTexture,ge),t.bindFramebuffer(n.FRAMEBUFFER,null)}function at(P,w,G){if(n.bindRenderbuffer(n.RENDERBUFFER,P),w.depthBuffer){let ce=w.depthTexture,re=ce&&ce.isDepthTexture?ce.type:null,ge=M(w.stencilBuffer,re),_e=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ue(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Mt(w),ge,w.width,w.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,Mt(w),ge,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,ge,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,_e,n.RENDERBUFFER,P)}else{let ce=w.textures;for(let re=0;re<ce.length;re++){let ge=ce[re],_e=r.convert(ge.format,ge.colorSpace),J=r.convert(ge.type),ee=E(ge.internalFormat,_e,J,ge.normalized,ge.colorSpace);ue(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Mt(w),ee,w.width,w.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,Mt(w),ee,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,ee,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Be(P,w,G){let ce=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,P),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let re=i.get(w.depthTexture);re.__renderTarget=w;let ge=ce?w.depthTexture.image[0]:w.depthTexture.image;(!re.__webglTexture||ge.width!==w.width||ge.height!==w.height)&&(ge.width=w.width,ge.height=w.height,w.depthTexture.needsUpdate=!0),ce?xe(w.depthTexture,0):me(w.depthTexture,0);let _e=re.__webglTexture,J=Mt(w),ee=ce?n.TEXTURE_CUBE_MAP_POSITIVE_X+G:n.TEXTURE_2D,ve=w.depthTexture.format===us?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(w.depthTexture.format===Gs)ue(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ve,ee,_e,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,ve,ee,_e,0);else if(w.depthTexture.format===us)ue(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ve,ee,_e,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,ve,ee,_e,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function pt(P){let w=i.get(P),G=P.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==P.depthTexture){let ce=P.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ce){let re=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ce.removeEventListener("dispose",re)};ce.addEventListener("dispose",re),w.__depthDisposeCallback=re}w.__boundDepthTexture=ce}if(P.depthTexture&&!w.__autoAllocateDepthBuffer)if(G)for(let ce=0;ce<6;ce++)Be(w.__webglFramebuffer[ce],P,ce);else P.texture.mipmaps.length>0?Be(w.__webglFramebuffer[0],P,0):Be(w.__webglFramebuffer,P,0);else if(G){w.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[ce]),w.__webglDepthbuffer[ce]===void 0)w.__webglDepthbuffer[ce]=n.createRenderbuffer(),at(w.__webglDepthbuffer[ce],P,!1);else{let re=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ge=w.__webglDepthbuffer[ce];n.bindRenderbuffer(n.RENDERBUFFER,ge),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,ge)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),at(w.__webglDepthbuffer,P,!1);else{let re=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ge=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ge),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,ge)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ae(P,w,G){let ce=i.get(P);w!==void 0&&Me(ce.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&pt(P)}function Ue(P){let w=P.texture,G=i.get(P),ce=i.get(w);P.addEventListener("dispose",N),C(P);let re=P.textures,ge=P.isWebGLCubeRenderTarget===!0,_e=re.length>1;if(_e||(ce.__webglTexture===void 0&&(ce.__webglTexture=n.createTexture()),ce.__version=w.version,o.memory.textures++),ge){G.__webglFramebuffer=[];for(let J=0;J<6;J++)if(w.mipmaps.length>0){G.__webglFramebuffer[J]=[];for(let ee=0;ee<w.mipmaps.length;ee++)G.__webglFramebuffer[J][ee]=n.createFramebuffer()}else G.__webglFramebuffer[J]=n.createFramebuffer()}else{if(w.mipmaps.length>0){G.__webglFramebuffer=[];for(let J=0;J<w.mipmaps.length;J++)G.__webglFramebuffer[J]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(_e)for(let J=0,ee=re.length;J<ee;J++){let ve=i.get(re[J]);ve.__webglTexture===void 0&&(ve.__webglTexture=n.createTexture(),o.memory.textures++)}if(P.samples>0&&ue(P)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let J=0;J<re.length;J++){let ee=re[J];G.__webglColorRenderbuffer[J]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[J]);let ve=r.convert(ee.format,ee.colorSpace),z=r.convert(ee.type),se=E(ee.internalFormat,ve,z,ee.normalized,ee.colorSpace,P.isXRRenderTarget===!0),K=Mt(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,K,se,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+J,n.RENDERBUFFER,G.__webglColorRenderbuffer[J])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),at(G.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ge){t.bindTexture(n.TEXTURE_CUBE_MAP,ce.__webglTexture),ft(n.TEXTURE_CUBE_MAP,w);for(let J=0;J<6;J++)if(w.mipmaps.length>0)for(let ee=0;ee<w.mipmaps.length;ee++)Me(G.__webglFramebuffer[J][ee],P,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,ee);else Me(G.__webglFramebuffer[J],P,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);b(w)?y(n.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(_e){for(let J=0,ee=re.length;J<ee;J++){let ve=re[J],z=i.get(ve),se=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(se=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(se,z.__webglTexture),ft(se,ve),Me(G.__webglFramebuffer,P,ve,n.COLOR_ATTACHMENT0+J,se,0),b(ve)&&y(se)}t.unbindTexture()}else{let J=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(J=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(J,ce.__webglTexture),ft(J,w),w.mipmaps.length>0)for(let ee=0;ee<w.mipmaps.length;ee++)Me(G.__webglFramebuffer[ee],P,w,n.COLOR_ATTACHMENT0,J,ee);else Me(G.__webglFramebuffer,P,w,n.COLOR_ATTACHMENT0,J,0);b(w)?y(J):w.mipmaps.length>0&&n.texParameteri(J,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&pt(P)}function U(P){let w=P.textures;for(let G=0,ce=w.length;G<ce;G++){let re=w[G];if(b(re)&&re.mipmapsAutoUpdate===!0){let ge=S(P),_e=i.get(re).__webglTexture;t.bindTexture(ge,_e),y(ge),t.unbindTexture()}}}let mt=[];function $e(P){if(P.samples>0){if(ue(P)===!1){let w=P.textures,G=P.width,ce=P.height,re=n.COLOR_BUFFER_BIT,ge=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_e=i.get(P),J=w.length>1;if(J)for(let ve=0;ve<w.length;ve++)t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let ve=0;ve<w.length;ve++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(re|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(re|=n.STENCIL_BUFFER_BIT)),J){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,_e.__webglColorRenderbuffer[ve]);let z=i.get(w[ve]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,z,0)}n.blitFramebuffer(0,0,G,ce,0,0,G,ce,re,n.NEAREST),l===!0&&(mt.length=0,mt.push(n.COLOR_ATTACHMENT0+ve),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&mt.push(ge),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,mt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),J)for(let ve=0;ve<w.length;ve++){t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.RENDERBUFFER,_e.__webglColorRenderbuffer[ve]);let z=i.get(w[ve]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.TEXTURE_2D,z,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let w=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function Mt(P){return Math.min(s.maxSamples,P.samples)}function ue(P){let w=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Ft(P){let w=o.render.frame;h.get(P)!==w&&(h.set(P,w),P.update())}function qe(P,w){let G=P.colorSpace,ce=P.format,re=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||G!==fl&&G!==Ys&&(Ct.getTransfer(G)===Bt?(ce!==Di||re!==ei)&&st("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):lt("WebGLTextures: Unsupported texture color space:",G)),w}function it(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=ze,this.resetTextureUnits=$,this.getTextureUnits=te,this.setTextureUnits=be,this.setTexture2D=me,this.setTexture2DArray=Ce,this.setTexture3D=Ne,this.setTextureCube=xe,this.rebindTextures=ae,this.setupRenderTarget=Ue,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=$e,this.setupDepthRenderbuffer=pt,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=ue,this.dispose=B}function Sw(n,e){function t(i,s=Ys){let r,o=Ct.getTransfer(s);if(i===ei)return n.UNSIGNED_BYTE;if(i===zu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ou)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Gp)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Vp)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Bp)return n.BYTE;if(i===Hp)return n.SHORT;if(i===da)return n.UNSIGNED_SHORT;if(i===Uu)return n.INT;if(i===hs)return n.UNSIGNED_INT;if(i===$i)return n.FLOAT;if(i===pn)return n.HALF_FLOAT;if(i===Wp)return n.ALPHA;if(i===Xp)return n.RGB;if(i===Di)return n.RGBA;if(i===Gs)return n.DEPTH_COMPONENT;if(i===us)return n.DEPTH_STENCIL;if(i===Fu)return n.RED;if(i===ku)return n.RED_INTEGER;if(i===xr)return n.RG;if(i===Bu)return n.RG_INTEGER;if(i===Hu)return n.RGBA_INTEGER;if(i===tc||i===nc||i===ic||i===sc)if(o===Bt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===tc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===nc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ic)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===sc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===tc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===nc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ic)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===sc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Gu||i===Vu||i===Wu||i===Xu)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Gu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Vu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Wu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Xu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===qu||i===Yu||i===$u||i===Zu||i===ju||i===rc||i===Ju)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===qu||i===Yu)return o===Bt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===$u)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Zu)return r.COMPRESSED_R11_EAC;if(i===ju)return r.COMPRESSED_SIGNED_R11_EAC;if(i===rc)return r.COMPRESSED_RG11_EAC;if(i===Ju)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ku||i===Qu||i===ef||i===tf||i===nf||i===sf||i===rf||i===of||i===af||i===lf||i===cf||i===hf||i===uf||i===ff)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ku)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Qu)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ef)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===tf)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===nf)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===sf)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===rf)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===of)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===af)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===lf)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===cf)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===hf)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===uf)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ff)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===df||i===pf||i===mf)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===df)return o===Bt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===pf)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===mf)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===gf||i===xf||i===oc||i===vf)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===gf)return r.COMPRESSED_RED_RGTC1_EXT;if(i===xf)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===oc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===vf)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===qs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var bw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ew=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,y0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Tl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new qt({vertexShader:bw,fragmentShader:Ew,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new q(new Gn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},_0=class extends Ms{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,m=null,_=typeof XRWebGLBinding<"u",g=new y0,p={},v=t.getContextAttributes(),b=null,y=null,S=[],E=[],M=new oe,T=null,C=null,A=new Hn;A.viewport=new sn;let L=new Hn;L.viewport=new sn;let N=[A,L],F=new Cu,D=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let me=S[Z];return me===void 0&&(me=new Qo,S[Z]=me),me.getTargetRaySpace()},this.getControllerGrip=function(Z){let me=S[Z];return me===void 0&&(me=new Qo,S[Z]=me),me.getGripSpace()},this.getHand=function(Z){let me=S[Z];return me===void 0&&(me=new Qo,S[Z]=me),me.getHandSpace()};function W(Z){let me=E.indexOf(Z.inputSource);if(me===-1)return;let Ce=S[me];Ce!==void 0&&(Ce.update(Z.inputSource,Z.frame,c||o),Ce.dispatchEvent({type:Z.type,data:Z.inputSource}))}function k(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",j);for(let Z=0;Z<S.length;Z++){let me=E[Z];me!==null&&(E[Z]=null,S[Z].disconnect(me))}D=null,B=null,g.reset();for(let Z in p)delete p[Z];if(e.setRenderTarget(b),d=null,f=null,u=null,s=null,y=null,ze.stop(),i.isPresenting=!1,e.setPixelRatio(T),e.setSize(M.width,M.height,!1),C!==null){let Z=C.camera;Z.fov=C.fov,Z.zoom=C.zoom,Z.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&st("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,i.isPresenting===!0&&st("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",k),s.addEventListener("inputsourceschange",j),v.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(M),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ce=null,Ne=null,xe=null;v.depth&&(xe=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ce=v.stencil?us:Gs,Ne=v.stencil?qs:hs);let Oe={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Oe),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new rn(f.textureWidth,f.textureHeight,{format:Di,type:ei,depthTexture:new os(f.textureWidth,f.textureHeight,Ne,void 0,void 0,void 0,void 0,void 0,void 0,Ce),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Ce={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Ce),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new rn(d.framebufferWidth,d.framebufferHeight,{format:Di,type:ei,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ze.setContext(s),ze.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function j(Z){for(let me=0;me<Z.removed.length;me++){let Ce=Z.removed[me],Ne=E.indexOf(Ce);Ne>=0&&(E[Ne]=null,S[Ne].disconnect(Ce))}for(let me=0;me<Z.added.length;me++){let Ce=Z.added[me],Ne=E.indexOf(Ce);if(Ne===-1){for(let Oe=0;Oe<S.length;Oe++)if(Oe>=E.length){E.push(Ce),Ne=Oe;break}else if(E[Oe]===null){E[Oe]=Ce,Ne=Oe;break}if(Ne===-1)break}let xe=S[Ne];xe&&xe.connect(Ce)}}function H(Z,me){me===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(me.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let me=Z.near,Ce=Z.far;g.texture!==null&&(g.depthNear>0&&(me=g.depthNear),g.depthFar>0&&(Ce=g.depthFar)),F.near=L.near=A.near=me,F.far=L.far=A.far=Ce,(D!==F.near||B!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),D=F.near,B=F.far),F.layers.mask=Z.layers.mask|6,A.layers.mask=F.layers.mask&-5,L.layers.mask=F.layers.mask&-3;let Ne=Z.parent,xe=F.cameras;H(F,Ne);for(let Oe=0;Oe<xe.length;Oe++)H(xe[Oe],Ne);F.projectionMatrix.copy(A.projectionMatrix),F.projectionMatrixInverse.copy(A.projectionMatrixInverse),C===null&&Z.isPerspectiveCamera&&(C={camera:Z,fov:Z.fov,zoom:Z.zoom}),$(Z,F,Ne)};function $(Z,me,Ce){Ce===null?Z.matrix.copy(me.matrixWorld):(Z.matrix.copy(Ce.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(me.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(me.projectionMatrix),Z.projectionMatrixInverse.copy(me.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Xr*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Z){l=Z,f!==null&&(f.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(F)},this.getCameraTexture=function(Z){return p[Z]};let te=null;function be(Z,me){if(h=me.getViewerPose(c||o),m=me,h!==null){let Ce=h.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let Ne=!1;Ce.length!==F.cameras.length&&(F.cameras.length=0,Ne=!0);for(let Qe=0;Qe<Ce.length;Qe++){let ft=Ce[Qe],dt=null;if(d!==null)dt=d.getViewport(ft);else{let de=u.getViewSubImage(f,ft);dt=de.viewport,Qe===0&&(e.setRenderTargetTextures(y,de.colorTexture,de.depthStencilTexture),e.setRenderTarget(y))}let ie=N[Qe];ie===void 0&&(ie=new Hn,ie.layers.enable(Qe),ie.viewport=new sn,N[Qe]=ie),ie.matrix.fromArray(ft.transform.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.projectionMatrix.fromArray(ft.projectionMatrix),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert(),ie.viewport.set(dt.x,dt.y,dt.width,dt.height),Qe===0&&(F.matrix.copy(ie.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Ne===!0&&F.cameras.push(ie)}let xe=s.enabledFeatures;if(xe&&xe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=i.getBinding();let Qe=u.getDepthInformation(Ce[0]);Qe&&Qe.isValid&&Qe.texture&&g.init(Qe,s.renderState)}if(xe&&xe.includes("camera-access")&&_){e.state.unbindTexture(),u=i.getBinding();for(let Qe=0;Qe<Ce.length;Qe++){let ft=Ce[Qe].camera;if(ft){let dt=p[ft];dt||(dt=new Tl,p[ft]=dt);let ie=u.getCameraImage(ft);dt.sourceTexture=ie}}}}for(let Ce=0;Ce<S.length;Ce++){let Ne=E[Ce],xe=S[Ce];Ne!==null&&xe!==void 0&&xe.update(Ne,me,c||o)}te&&te(Z,me),me.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:me}),m=null}let ze=new dy;ze.setAnimationLoop(be),this.setAnimationLoop=function(Z){te=Z},this.dispose=function(){}}},Tw=new ct,by=new ht;by.set(-1,0,0,0,1,0,0,0,1);function ww(n,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,n0(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,v,b,y){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,y)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),_(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,v,b):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Vn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Vn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let v=e.get(p),b=v.envMap,y=v.envMapRotation;b&&(g.envMap.value=b,g.envMapRotation.value.setFromMatrix4(Tw.makeRotationFromEuler(y)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(by),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,v,b){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*v,g.scale.value=b*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,v){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Vn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){let v=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Rw(n,e,t,i){let s={},r={};function o(v,b){let y=b.program;i.uniformBlockBinding(v,y,s[v.id])}function a(v,b){let y=s[v.id];y===void 0&&(m(v),y=l(v),s[v.id]=y,v.addEventListener("dispose",g));let S=b.program;i.updateUBOMapping(v,S);let E=e.render.frame;r[v.id]!==E&&(c(v),r[v.id]=E)}function l(v){let b=n.createBuffer(),y=v.__size,S=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,y,S),n.bindBuffer(n.UNIFORM_BUFFER,null),b}function c(v){let b=s[v.id],y=v.uniforms,S=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let E=0,M=y.length;E<M;E++){let T=y[E];if(Array.isArray(T))for(let C=0,A=T.length;C<A;C++)h(T[C],E,C,S);else h(T,E,0,S)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(v,b,y,S){if(f(v,b,y,S)===!0){let E=v.__offset,M=v.value;if(Array.isArray(M)){let T=0;for(let C=0;C<M.length;C++){let A=M[C],L=_(A,!0);u(A,v.__data,T),T+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else u(M,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,E,v.__data)}}function u(v,b,y){typeof v=="number"||typeof v=="boolean"?b[y]=v:v.isMatrix3?(b[y]=v.elements[0],b[y+1]=v.elements[1],b[y+2]=v.elements[2],b[y+3]=0,b[y+4]=v.elements[3],b[y+5]=v.elements[4],b[y+6]=v.elements[5],b[y+7]=0,b[y+8]=v.elements[6],b[y+9]=v.elements[7],b[y+10]=v.elements[8],b[y+11]=0):ArrayBuffer.isView(v)?b.set(v.subarray(0,b.length-y),y):v.toArray(b,y)}function f(v,b,y,S){let E=v.value,M=b+"_"+y;if(Array.isArray(E)){S[M]===void 0&&(S[M]=[]);let T=S[M],C=!1;for(let A=0;A<E.length;A++)d(E[A],T,A)===!0&&(C=!0);return C}return d(E,S,M)}function d(v,b,y){if(b[y]===void 0)return typeof v=="number"||typeof v=="boolean"?b[y]=v:ArrayBuffer.isView(v)?b[y]=v.slice():b[y]=v.clone(),!0;{let S=b[y];if(typeof v=="number"||typeof v=="boolean"){if(S!==v)return b[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(S.equals(v)===!1)return S.copy(v),!0}}return!1}function m(v){let b=v.uniforms,y=0,S=16;for(let M=0,T=b.length;M<T;M++){let C=Array.isArray(b[M])?b[M]:[b[M]];for(let A=0,L=C.length;A<L;A++){let N=C[A],F=Array.isArray(N.value)?N.value:[N.value],D=Array.isArray(b[M])||Array.isArray(N.value),B=y;for(let k=0,j=F.length;k<j;k++){let H=F[k],$=_(H,D),te=y%S,be=te%$.boundary,ze=te+be;y+=be,ze!==0&&S-ze<$.storage&&(y+=S-ze),k===0&&(B=y),y+=$.storage}let W=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new W((y-B)/Float32Array.BYTES_PER_ELEMENT),N.__offset=B}}let E=y%S;return E>0&&(y+=S-E),v.__size=y,v.__cache={},this}function _(v,b){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?st("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):st("WebGLRenderer: Unsupported uniform value type.",v),b===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(v){let b=v.target;b.removeEventListener("dispose",g),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:p}}var Aw=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ts=null;function Cw(){return Ts===null&&(Ts=new Vs(Aw,16,16,xr,pn),Ts.name="DFG_LUT",Ts.minFilter=fi,Ts.magFilter=fi,Ts.wrapS=ys,Ts.wrapT=ys,Ts.generateMipmaps=!1,Ts.needsUpdate=!0),Ts}var Sf=class{constructor(e={}){let{canvas:t=Nv(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=ei}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;let _=d,g=new Set([Hu,Bu,ku]),p=new Set([ei,hs,da,qs,zu,Ou]),v=new Uint32Array(4),b=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},S=null,E=null,M=[],T=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Es,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,L=!1,N=null,F=null,D=null,B=null;this._outputColorSpace=nn;let W=0,k=0,j=null,H=-1,$=null,te=new sn,be=new sn,ze=null,Z=new Fe(0),me=0,Ce=t.width,Ne=t.height,xe=1,Oe=null,Dt=null,Qe=new sn(0,0,Ce,Ne),ft=new sn(0,0,Ce,Ne),dt=!1,ie=new ur,de=new au,pe=!1,Le=!1,Me=new ct,at=new I,Be=new sn,pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ae=!1;function Ue(){return j===null?xe:1}let U=i;function mt(R,O){return t.getContext(R,O)}let $e,Mt,ue,Ft,qe,it,P,w,G,ce,re,ge,_e,J,ee,ve,z,se,K,Ee,ye,Se,Ke;try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",tt,!1),t.addEventListener("webglcontextrestored",St,!1),t.addEventListener("webglcontextcreationerror",Pe,!1),U===null){let O="webgl2";if(U=mt(O,R),U===null)throw mt(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}bt()}catch(R){throw t.removeEventListener("webglcontextlost",tt,!1),t.removeEventListener("webglcontextrestored",St,!1),t.removeEventListener("webglcontextcreationerror",Pe,!1),lt("WebGLRenderer: "+R.message),R}function bt(){$e=new BT(U),$e.init(),ye=new Sw(U,$e),Mt=new CT(U,$e,e,ye),ue=new _w(U,$e),Mt.reversedDepthBuffer&&f&&ue.buffers.depth.setReversed(!0),F=U.createFramebuffer(),D=U.createFramebuffer(),B=U.createFramebuffer(),Ft=new VT(U),qe=new ow,it=new Mw(U,$e,ue,qe,Mt,ye,Ft),P=new kT(A),w=new XS(U),Se=new RT(U,w),G=new HT(U,w,Ft,Se),ce=new XT(U,G,w,Se,Ft),se=new WT(U,Mt,it),ee=new PT(qe),re=new rw(A,P,$e,Mt,Se,ee),ge=new ww(A,qe),_e=new lw,J=new pw($e),z=new wT(A,P,ue,ce,m,l),ve=new yw(A,ce,Mt),Ke=new Rw(U,Ft,Mt,ue),K=new AT(U,$e,Ft),Ee=new GT(U,$e,Ft),Ft.programs=re.programs,A.capabilities=Mt,A.extensions=$e,A.properties=qe,A.renderLists=_e,A.shadowMap=ve,A.state=ue,A.info=Ft}_!==ei&&(C=new YT(_,t.width,t.height,a,s,r));let fe=new _0(A,U);this.xr=fe,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let R=$e.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=$e.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return xe},this.setPixelRatio=function(R){R!==void 0&&(xe=R,this.setSize(Ce,Ne,!1))},this.getSize=function(R){return R.set(Ce,Ne)},this.setSize=function(R,O,Y=!0){if(fe.isPresenting){st("WebGLRenderer: Can't change size while VR device is presenting.");return}Ce=R,Ne=O,t.width=Math.floor(R*xe),t.height=Math.floor(O*xe),Y===!0&&(t.style.width=R+"px",t.style.height=O+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,R,O)},this.getDrawingBufferSize=function(R){return R.set(Ce*xe,Ne*xe).floor()},this.setDrawingBufferSize=function(R,O,Y){Ce=R,Ne=O,xe=Y,t.width=Math.floor(R*Y),t.height=Math.floor(O*Y),this.setViewport(0,0,R,O)},this.setEffects=function(R){if(_===ei){lt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let O=0;O<R.length;O++)if(R[O].isOutputPass===!0){st("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(te)},this.getViewport=function(R){return R.copy(Qe)},this.setViewport=function(R,O,Y,V){R.isVector4?Qe.set(R.x,R.y,R.z,R.w):Qe.set(R,O,Y,V),ue.viewport(te.copy(Qe).multiplyScalar(Ue()).round())},this.getScissor=function(R){return R.copy(ft)},this.setScissor=function(R,O,Y,V){R.isVector4?ft.set(R.x,R.y,R.z,R.w):ft.set(R,O,Y,V),ue.scissor(be.copy(ft).multiplyScalar(Ue()).round())},this.getScissorTest=function(){return dt},this.setScissorTest=function(R){ue.setScissorTest(dt=R)},this.setOpaqueSort=function(R){Oe=R},this.setTransparentSort=function(R){Dt=R},this.getClearColor=function(R){return R.copy(z.getClearColor())},this.setClearColor=function(){z.setClearColor(...arguments)},this.getClearAlpha=function(){return z.getClearAlpha()},this.setClearAlpha=function(){z.setClearAlpha(...arguments)},this.clear=function(R=!0,O=!0,Y=!0){let V=0;if(R){let X=!1;if(j!==null){let Re=j.texture.format;X=g.has(Re)}if(X){let Re=j.texture.type,He=p.has(Re),we=z.getClearColor(),De=z.getClearAlpha(),Ze=we.r,gt=we.g,Nt=we.b;He?(v[0]=Ze,v[1]=gt,v[2]=Nt,v[3]=De,U.clearBufferuiv(U.COLOR,0,v)):(b[0]=Ze,b[1]=gt,b[2]=Nt,b[3]=De,U.clearBufferiv(U.COLOR,0,b))}else V|=U.COLOR_BUFFER_BIT}O&&(V|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(V|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&U.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),N=R},this.dispose=function(){t.removeEventListener("webglcontextlost",tt,!1),t.removeEventListener("webglcontextrestored",St,!1),t.removeEventListener("webglcontextcreationerror",Pe,!1),z.dispose(),_e.dispose(),J.dispose(),it.dispose(),qe.dispose(),P.dispose(),ce.dispose(),G.dispose(),Se.dispose(),Ke.dispose(),re.dispose(),fe.dispose(),fe.removeEventListener("sessionstart",ox),fe.removeEventListener("sessionend",ax),Or.stop()};function tt(R){R.preventDefault(),ml("WebGLRenderer: Context Lost."),L=!0}function St(){ml("WebGLRenderer: Context Restored."),L=!1;let R=Ft.autoReset,O=ve.enabled,Y=ve.autoUpdate,V=ve.needsUpdate,X=ve.type;bt(),Ft.autoReset=R,ve.enabled=O,ve.autoUpdate=Y,ve.needsUpdate=V,ve.type=X}function Pe(R){lt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Vt(R){let O=R.target;O.removeEventListener("dispose",Vt),Dn(O)}function Dn(R){sr(R),qe.remove(R)}function sr(R){let O=qe.get(R).programs;O!==void 0&&(O.forEach(function(Y){re.releaseProgram(Y)}),R.isShaderMaterial&&re.releaseShaderCache(R))}this.renderBufferDirect=function(R,O,Y,V,X,Re){O===null&&(O=pt);let He=X.isMesh&&X.matrixWorld.determinantAffine()<0,we=oM(R,O,Y,V,X);ue.setMaterial(V,He);let De=Y.index,Ze=1;if(V.wireframe===!0){if(De=G.getWireframeAttribute(Y),De===void 0)return;Ze=2}let gt=Y.drawRange,Nt=Y.attributes.position,Ge=gt.start*Ze,Ut=(gt.start+gt.count)*Ze;Re!==null&&(Ge=Math.max(Ge,Re.start*Ze),Ut=Math.min(Ut,(Re.start+Re.count)*Ze)),De!==null?(Ge=Math.max(Ge,0),Ut=Math.min(Ut,De.count)):Nt!=null&&(Ge=Math.max(Ge,0),Ut=Math.min(Ut,Nt.count));let yn=Ut-Ge;if(yn<0||yn===1/0)return;Se.setup(X,V,we,Y,De);let jt,Zt=K;if(De!==null&&(jt=w.get(De),Zt=Ee,Zt.setIndex(jt)),X.isMesh)V.wireframe===!0?(ue.setLineWidth(V.wireframeLinewidth*Ue()),Zt.setMode(U.LINES)):Zt.setMode(U.TRIANGLES);else if(X.isLine){let Xn=V.linewidth;Xn===void 0&&(Xn=1),ue.setLineWidth(Xn*Ue()),X.isLineSegments?Zt.setMode(U.LINES):X.isLineLoop?Zt.setMode(U.LINE_LOOP):Zt.setMode(U.LINE_STRIP)}else X.isPoints?Zt.setMode(U.POINTS):X.isSprite&&Zt.setMode(U.TRIANGLES);if(X.isBatchedMesh)if($e.get("WEBGL_multi_draw"))Zt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Xn=X._multiDrawStarts,Ve=X._multiDrawCounts,hi=X._multiDrawCount,Ht=De?w.get(De).bytesPerElement:1,Fr=qe.get(V).currentProgram.getUniforms();for(let qn=0;qn<hi;qn++)Fr.setValue(U,"_gl_DrawID",qn),Zt.render(Xn[qn]/Ht,Ve[qn])}else if(X.isInstancedMesh)Zt.renderInstances(Ge,yn,X.count);else if(Y.isInstancedBufferGeometry){let Xn=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Ve=Math.min(Y.instanceCount,Xn);Zt.renderInstances(Ge,yn,Ve)}else Zt.render(Ge,yn)};function rx(R,O,Y,V){N!==null&&R.isNodeMaterial&&N.setObject(V,R),pe===!0&&ee.setState(R,Y,!1),R.transparent===!0&&R.side===tn&&R.forceSinglePass===!1?(R.side=Vn,R.needsUpdate=!0,$a(R,O,V),R.side=mr,R.needsUpdate=!0,$a(R,O,V),R.side=tn):$a(R,O,V)}this.compile=function(R,O,Y=null){Y===null&&(Y=R),N!==null&&N.renderStart(R,O,Y),E=J.get(Y),E.init(O),T.push(E),Y.traverseVisible(function(X){X.isLight&&X.layers.test(O.layers)&&(E.pushLight(X),X.castShadow&&E.pushShadow(X))}),R!==Y&&R.traverseVisible(function(X){X.isLight&&X.layers.test(O.layers)&&(E.pushLight(X),X.castShadow&&E.pushShadow(X))}),E.setupLights(),N!==null&&N.updateLights(E.state.lightsArray),Le=this.localClippingEnabled,pe=ee.init(this.clippingPlanes,Le),pe===!0&&ee.setGlobalState(this.clippingPlanes,O),N!==null&&ve.render(E.state.shadowsArray,Y,O);let V=new Set;return R.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let Re=X.material;if(Re)if(Array.isArray(Re))for(let He=0;He<Re.length;He++){let we=Re[He];rx(we,Y,O,X),V.add(we)}else rx(Re,Y,O,X),V.add(Re)}),E=T.pop(),N!==null&&N.renderEnd(),V},this.compileAsync=function(R,O,Y=null){let V=this.compile(R,O,Y);return new Promise(X=>{function Re(){if(V.forEach(function(He){let De=qe.get(He).currentProgram;(De===void 0||De.isReady())&&V.delete(He)}),V.size===0){X(R);return}setTimeout(Re,10)}$e.get("KHR_parallel_shader_compile")!==null?Re():setTimeout(Re,10)})};let Wd=null;function sM(R){Wd&&Wd(R)}function ox(){Or.stop()}function ax(){Or.start()}let Or=new dy;Or.setAnimationLoop(sM),typeof self<"u"&&Or.setContext(self),this.setAnimationLoop=function(R){Wd=R,fe.setAnimationLoop(R),R===null?Or.stop():Or.start()},fe.addEventListener("sessionstart",ox),fe.addEventListener("sessionend",ax),this.render=function(R,O){if(O!==void 0&&O.isCamera!==!0){lt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;N!==null&&N.renderStart(R,O);let Y=fe.enabled===!0&&fe.isPresenting===!0,V=C!==null&&(j===null||Y)&&C.begin(A,j);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),fe.enabled===!0&&fe.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(fe.cameraAutoUpdate===!0&&fe.updateCamera(O),O=fe.getCamera()),R.isScene===!0&&R.onBeforeRender(A,R,O,j),E=J.get(R,T.length),E.init(O),E.state.textureUnits=it.getTextureUnits(),T.push(E),Me.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?de.setFromArrayCamera(O):ie.setFromProjectionMatrix(Me,Wi,O.reversedDepth),Le=this.localClippingEnabled,pe=ee.init(this.clippingPlanes,Le),S=_e.get(R,M.length),S.init(),M.push(S),this.info.render.frame++,fe.enabled===!0&&fe.isPresenting===!0){let He=A.xr.getDepthSensingMesh();He!==null&&Xd(He,O,-1/0,A.sortObjects)}Xd(R,O,0,A.sortObjects),S.finish(),N!==null&&N.updateLights(E.state.lightsArray),A.sortObjects===!0&&S.sort(Oe,Dt),ae=fe.enabled===!1||fe.isPresenting===!1||fe.hasDepthSensing()===!1,ae&&z.addToRenderList(S,R),this.info.autoReset===!0&&this.info.reset(),pe===!0&&ee.beginShadows();let X=E.state.shadowsArray;if(ve.render(X,R,O),pe===!0&&ee.endShadows(),(V&&C.hasRenderPass())===!1){let He=S.opaque,we=S.transmissive;if(E.setupLights(),O.isArrayCamera){let De=O.cameras;if(we.length>0)for(let Ze=0,gt=De.length;Ze<gt;Ze++){let Nt=De[Ze];cx(He,we,R,Nt)}ae&&z.render(R);for(let Ze=0,gt=De.length;Ze<gt;Ze++){let Nt=De[Ze];lx(S,R,Nt,Nt.viewport)}}else we.length>0&&cx(He,we,R,O),ae&&z.render(R),lx(S,R,O)}j!==null&&k===0&&(it.updateMultisampleRenderTarget(j),it.updateRenderTargetMipmap(j)),V&&C.end(A),R.isScene===!0&&R.onAfterRender(A,R,O),Se.resetDefaultState(),H=-1,$=null,T.pop(),T.length>0?(E=T[T.length-1],it.setTextureUnits(E.state.textureUnits),pe===!0&&ee.setGlobalState(A.clippingPlanes,E.state.camera)):E=null,M.pop(),M.length>0?S=M[M.length-1]:S=null,N!==null&&N.renderEnd()};function Xd(R,O,Y,V){if(R.visible===!1)return;if(R.layers.test(O.layers)){if(R.isGroup)Y=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(O);else if(R.isLight)E.pushLight(R),R.castShadow&&E.pushShadow(R);else if(R.isSprite){let He=O.isArrayCamera?de:ie;if(!R.frustumCulled||R.intersectsFrustum(He)){V&&Be.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Me);let we=ce.update(R),De=R.material;De.visible&&S.push(R,we,De,Y,Be.z,null,O)}}else if(R.isMesh||R.isLine||R.isPoints){let He=O.isArrayCamera?de:ie;if(!R.frustumCulled||R.intersectsFrustum(He)){let we=ce.update(R),De=R.material;if(V&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Be.copy(R.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),Be.copy(we.boundingSphere.center)),Be.applyMatrix4(R.matrixWorld).applyMatrix4(Me)),Array.isArray(De)){let Ze=we.groups;for(let gt=0,Nt=Ze.length;gt<Nt;gt++){let Ge=Ze[gt],Ut=De[Ge.materialIndex];Ut&&Ut.visible&&S.push(R,we,Ut,Y,Be.z,Ge,O)}}else De.visible&&S.push(R,we,De,Y,Be.z,null,O)}}}let Re=R.children;for(let He=0,we=Re.length;He<we;He++)Xd(Re[He],O,Y,V)}function lx(R,O,Y,V){let{opaque:X,transmissive:Re,transparent:He}=R;E.setupLightsView(Y),pe===!0&&ee.setGlobalState(A.clippingPlanes,Y),V&&ue.viewport(te.copy(V)),X.length>0&&ph(X,O,Y),Re.length>0&&ph(Re,O,Y),He.length>0&&ph(He,O,Y),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function cx(R,O,Y,V){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[V.id]===void 0){let Ge=$e.has("EXT_color_buffer_half_float")||$e.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[V.id]=new rn(1,1,{generateMipmaps:!0,type:Ge?pn:ei,minFilter:Xs,samples:Math.max(4,Mt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ct.workingColorSpace})}let Re=E.state.transmissionRenderTarget[V.id],He=V.viewport||te;Re.setSize(He.z*A.transmissionResolutionScale,He.w*A.transmissionResolutionScale);let we=A.getRenderTarget(),De=A.getActiveCubeFace(),Ze=A.getActiveMipmapLevel();A.setRenderTarget(Re),A.getClearColor(Z),me=A.getClearAlpha(),me<1&&A.setClearColor(16777215,.5),A.clear(),ae&&z.render(Y);let gt=A.toneMapping;A.toneMapping=Es;let Nt=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),E.setupLightsView(V),pe===!0&&ee.setGlobalState(A.clippingPlanes,V),ph(R,Y,V),it.updateMultisampleRenderTarget(Re),it.updateRenderTargetMipmap(Re),$e.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let Ut=0,yn=O.length;Ut<yn;Ut++){let jt=O[Ut],{object:Zt,geometry:Xn,material:Ve,group:hi}=jt;if(Ve.side===tn&&Zt.layers.test(V.layers)){let Ht=Ve.side;Ve.side=Vn,Ve.needsUpdate=!0,hx(Zt,Y,V,Xn,Ve,hi),Ve.side=Ht,Ve.needsUpdate=!0,Ge=!0}}Ge===!0&&(it.updateMultisampleRenderTarget(Re),it.updateRenderTargetMipmap(Re))}A.setRenderTarget(we,De,Ze),A.setClearColor(Z,me),Nt!==void 0&&(V.viewport=Nt),A.toneMapping=gt}function ph(R,O,Y){let V=O.isScene===!0?O.overrideMaterial:null;for(let X=0,Re=R.length;X<Re;X++){let He=R[X],{object:we,geometry:De,group:Ze}=He,gt=He.material;gt.allowOverride===!0&&V!==null&&(gt=V),we.layers.test(Y.layers)&&hx(we,O,Y,De,gt,Ze)}}function hx(R,O,Y,V,X,Re){N!==null&&X.isNodeMaterial&&N.setObject(R,X),R.onBeforeRender(A,O,Y,V,X,Re),R.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),X.onBeforeRender(A,O,Y,V,R,Re),X.transparent===!0&&X.side===tn&&X.forceSinglePass===!1?(X.side=Vn,X.needsUpdate=!0,A.renderBufferDirect(Y,O,V,X,R,Re),X.side=mr,X.needsUpdate=!0,A.renderBufferDirect(Y,O,V,X,R,Re),X.side=tn):A.renderBufferDirect(Y,O,V,X,R,Re),R.onAfterRender(A,O,Y,V,X,Re)}function ux(R){let O=0;for(let Y of R)Y.texture!==null&&O++;return O}function $a(R,O,Y){O.isScene!==!0&&(O=pt);let V=qe.get(R),X=E.state.lights,Re=E.state.shadowsArray,He=X.state.version,we=re.getParameters(R,X.state,Re,O,Y,E.state.lightProbeGridArray),De=re.getProgramCacheKey(we),Ze=V.programs;V.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?O.environment:null,V.fog=O.fog;let gt=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;V.envMap=P.get(R.envMap||V.environment,gt),V.envMapRotation=V.environment!==null&&R.envMap===null?O.environmentRotation:R.envMapRotation,Ze===void 0&&(R.addEventListener("dispose",Vt),Ze=new Map,V.programs=Ze,V.programVariants=new Map);let Nt=Ze.get(De);if(Nt!==void 0){if(V.currentProgram===Nt&&V.lightsStateVersion===He)return dx(R,we),Nt}else we.uniforms=re.getUniforms(R),N!==null&&R.isNodeMaterial&&N.build(R,Y,we),R.onBeforeCompile(we,A),Nt=re.acquireProgram(we,De),Ze.set(De,Nt),V.uniforms=we.uniforms;let Ge=V.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ge.clippingPlanes=ee.uniform),dx(R,we),V.needsLights=lM(R),V.lightsStateVersion=He,V.needsLights&&(Ge.ambientLightColor.value=X.state.ambient,Ge.lightProbe.value=X.state.probe,Ge.sunLights.value=X.state.sun,Ge.sunLightShadows.value=X.state.sunShadow,Ge.directionalLights.value=X.state.directional,Ge.directionalLightShadows.value=X.state.directionalShadow,Ge.spotLights.value=X.state.spot,Ge.spotLightShadows.value=X.state.spotShadow,Ge.rectAreaLights.value=X.state.rectArea,Ge.ltc_1.value=X.state.rectAreaLTC1,Ge.ltc_2.value=X.state.rectAreaLTC2,Ge.pointLights.value=X.state.point,Ge.pointLightShadows.value=X.state.pointShadow,Ge.hemisphereLights.value=X.state.hemi,Ge.sunShadowMatrix.value=X.state.sunShadowMatrix,Ge.sunShadowCascade.value=X.state.sunShadowCascade,Ge.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ge.spotLightMatrix.value=X.state.spotLightMatrix,Ge.spotLightMap.value=X.state.spotLightMap,Ge.pointShadowMatrix.value=X.state.pointShadowMatrix),V.numLightProbeGrids=ux(E.state.lightProbeGridArray),V.currentProgram=Nt,V.uniformsList=null,Nt}function rM(R,O,Y,V,X){let Re=qe.get(R),He=Re.currentProgram.id+","+V+","+X,we=Re.programVariants.get(He);return we===void 0?(we=$a(R,O,Y),Re.programVariants.set(He,we)):(Re.currentProgram=we,Re.uniformsList=null,Re.outputColorSpace=V,Re.toneMapping=X),we}function fx(R){if(R.uniformsList===null){let O=R.currentProgram.getUniforms();R.uniformsList=ma.seqWithValue(O.seq,R.uniforms)}return R.uniformsList}function dx(R,O){let Y=qe.get(R);Y.outputColorSpace=O.outputColorSpace,Y.batching=O.batching,Y.batchingColor=O.batchingColor,Y.instancing=O.instancing,Y.instancingColor=O.instancingColor,Y.instancingMorph=O.instancingMorph,Y.skinning=O.skinning,Y.morphTargets=O.morphTargets,Y.morphNormals=O.morphNormals,Y.morphColors=O.morphColors,Y.morphTargetsCount=O.morphTargetsCount,Y.numClippingPlanes=O.numClippingPlanes,Y.numIntersection=O.numClipIntersection,Y.vertexAlphas=O.vertexAlphas,Y.vertexTangents=O.vertexTangents,Y.toneMapping=O.toneMapping}function oM(R,O,Y,V,X){O.isScene!==!0&&(O=pt),it.resetTextureUnits();let Re=O.fog,He=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?O.environment:null,we=j===null?A.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Ct.workingColorSpace,De=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Ze=P.get(V.envMap||He,De),gt=V.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Nt=!!Y.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Ge=!!Y.morphAttributes.position,Ut=!!Y.morphAttributes.normal,yn=!!Y.morphAttributes.color,jt=Es;V.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(jt=A.toneMapping);let Zt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Xn=Zt!==void 0?Zt.length:0,Ve=qe.get(V),hi=E.state.lights;if(pe===!0&&(Le===!0||R!==$)){let ln=R===$&&V.id===H;ee.setState(V,R,ln)}let Ht=!1,Fr=!1;V.version===Ve.__version?Ve.needsLights&&Ve.lightsStateVersion!==hi.state.version||X.isBatchedMesh&&Ve.batching===!1||!X.isBatchedMesh&&Ve.batching===!0||X.isBatchedMesh&&Ve.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Ve.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Ve.instancing===!1||!X.isInstancedMesh&&Ve.instancing===!0||X.isSkinnedMesh&&Ve.skinning===!1||!X.isSkinnedMesh&&Ve.skinning===!0||X.isInstancedMesh&&Ve.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ve.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ve.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ve.instancingMorph===!1&&X.morphTexture!==null||Ve.envMap!==Ze||V.fog===!0&&Ve.fog!==Re||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==ee.numPlanes||Ve.numIntersection!==ee.numIntersection)||Ve.vertexAlphas!==gt||Ve.vertexTangents!==Nt||Ve.morphTargets!==Ge||Ve.morphNormals!==Ut||Ve.morphColors!==yn||Ve.morphTargetsCount!==Xn||Ve.numLightProbeGrids!==ux(E.state.lightProbeGridArray)?Ht=!0:(Ve.outputColorSpace!==we||Ve.toneMapping!==jt)&&(Fr=!0):(Ht=!0,Ve.__version=V.version);let qn=Ve.currentProgram;(Ht===!0||Fr===!0)&&(qn=Fr===!0?rM(V,O,X,we,jt):$a(V,O,X),N&&V.isNodeMaterial&&N.onUpdateProgram(V,qn,Ve));let mh=!1,rr=!1,kr=!1,kt=qn.getUniforms(),Bn=Ve.uniforms;if(ue.useProgram(qn.program)&&(mh=!0,rr=!0,kr=!0),V.id!==H&&(H=V.id,rr=!0),mh||$!==R){ue.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),kt.setValue(U,"projectionMatrix",R.projectionMatrix),kt.setValue(U,"viewMatrix",R.matrixWorldInverse);let Nn=kt.map.cameraPosition;Nn!==void 0&&Nn.setValue(U,at.setFromMatrixPosition(R.matrixWorld)),Mt.logarithmicDepthBuffer&&kt.setValue(U,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&kt.setValue(U,"isOrthographic",R.isOrthographicCamera===!0),$!==R&&($=R,rr=!0,kr=!0)}if(Ve.needsLights&&(hi.state.sunShadowMap.length>0&&kt.setValue(U,"sunShadowMap",hi.state.sunShadowMap,it),hi.state.directionalShadowMap.length>0&&kt.setValue(U,"directionalShadowMap",hi.state.directionalShadowMap,it),hi.state.spotShadowMap.length>0&&kt.setValue(U,"spotShadowMap",hi.state.spotShadowMap,it),hi.state.pointShadowMap.length>0&&kt.setValue(U,"pointShadowMap",hi.state.pointShadowMap,it)),X.isSkinnedMesh){kt.setOptional(U,X,"bindMatrix"),kt.setOptional(U,X,"bindMatrixInverse");let ln=X.skeleton;ln&&(ln.boneTexture===null&&ln.computeBoneTexture(),kt.setValue(U,"boneTexture",ln.boneTexture,it))}X.isBatchedMesh&&(kt.setOptional(U,X,"batchingTexture"),kt.setValue(U,"batchingTexture",X._matricesTexture,it),kt.setOptional(U,X,"batchingIdTexture"),kt.setValue(U,"batchingIdTexture",X._indirectTexture,it),kt.setOptional(U,X,"batchingColorTexture"),X._colorsTexture!==null&&kt.setValue(U,"batchingColorTexture",X._colorsTexture,it));let ts=Y.morphAttributes;if((ts.position!==void 0||ts.normal!==void 0||ts.color!==void 0)&&se.update(X,Y,qn),(rr||Ve.receiveShadow!==X.receiveShadow)&&(Ve.receiveShadow=X.receiveShadow,kt.setValue(U,"receiveShadow",X.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&O.environment!==null&&(Bn.envMapIntensity.value=O.environmentIntensity),Bn.dfgLUT!==void 0&&(Bn.dfgLUT.value=Cw()),rr){if(kt.setValue(U,"toneMappingExposure",A.toneMappingExposure),Ve.needsLights&&aM(Bn,kr),Re&&V.fog===!0&&ge.refreshFogUniforms(Bn,Re),ge.refreshMaterialUniforms(Bn,V,xe,Ne,E.state.transmissionRenderTarget[R.id]),Ve.needsLights&&Ve.numLightProbeGrids>0){let ln=y,Nn=0;for(let Ns of E.state.lightProbeGridArray)Ns.texture!==null&&(ln.textures[Nn]=Ns.texture,ln.min[Nn]=Ns.boundingBox.min,ln.max[Nn]=Ns.boundingBox.max,ln.resolution[Nn]=Ns.resolution,Nn++);for(let Ns in ln)ln[Ns].length=Nn;Bn.probesSH.value=ln.textures,Bn.probesMin.value=ln.min,Bn.probesMax.value=ln.max,Bn.probesResolution.value=ln.resolution}ma.upload(U,fx(Ve),Bn,it)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(ma.upload(U,fx(Ve),Bn,it),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&kt.setValue(U,"center",X.center),kt.setValue(U,"modelViewMatrix",X.modelViewMatrix),kt.setValue(U,"normalMatrix",X.normalMatrix),kt.setValue(U,"modelMatrix",X.matrixWorld),V.uniformsGroups!==void 0){let ln=V.uniformsGroups;for(let Nn=0,Ns=ln.length;Nn<Ns;Nn++){let mx=ln[Nn];Ke.update(mx,qn),Ke.bind(mx,qn)}}return qn}function aM(R,O){R.ambientLightColor.needsUpdate=O,R.lightProbe.needsUpdate=O,R.sunLights.needsUpdate=O,R.sunLightShadows.needsUpdate=O,R.directionalLights.needsUpdate=O,R.directionalLightShadows.needsUpdate=O,R.pointLights.needsUpdate=O,R.pointLightShadows.needsUpdate=O,R.spotLights.needsUpdate=O,R.spotLightShadows.needsUpdate=O,R.rectAreaLights.needsUpdate=O,R.hemisphereLights.needsUpdate=O}function lM(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(R,O,Y){let V=qe.get(R);V.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),qe.get(R.texture).__webglTexture=O,qe.get(R.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:Y,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,O){let Y=qe.get(R);Y.__webglFramebuffer=O,Y.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(R,O=0,Y=0){j=R,W=O,k=Y;let V=null,X=!1,Re=!1;if(R){let we=qe.get(R);if(we.__useDefaultFramebuffer!==void 0){ue.bindFramebuffer(U.FRAMEBUFFER,we.__webglFramebuffer),te.copy(R.viewport),be.copy(R.scissor),ze=R.scissorTest,ue.viewport(te),ue.scissor(be),ue.setScissorTest(ze),H=-1;return}else if(we.__webglFramebuffer===void 0)it.setupRenderTarget(R);else if(we.__hasExternalTextures)it.rebindTextures(R,qe.get(R.texture).__webglTexture,qe.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let gt=R.depthTexture;if(we.__boundDepthTexture!==gt){if(gt!==null&&qe.has(gt)&&(R.width!==gt.image.width||R.height!==gt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");it.setupDepthRenderbuffer(R)}}let De=R.texture;(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)&&(Re=!0);let Ze=qe.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Ze[O])?V=Ze[O][Y]:V=Ze[O],X=!0):R.samples>0&&it.useMultisampledRTT(R)===!1?V=qe.get(R).__webglMultisampledFramebuffer:Array.isArray(Ze)?V=Ze[Y]:V=Ze,te.copy(R.viewport),be.copy(R.scissor),ze=R.scissorTest}else te.copy(Qe).multiplyScalar(xe).floor(),be.copy(ft).multiplyScalar(xe).floor(),ze=dt;if(Y!==0&&(V=F),ue.bindFramebuffer(U.FRAMEBUFFER,V)&&ue.drawBuffers(R,V),ue.viewport(te),ue.scissor(be),ue.setScissorTest(ze),X){let we=qe.get(R.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+O,we.__webglTexture,Y)}else if(Re){let we=O;for(let De=0;De<R.textures.length;De++){let Ze=qe.get(R.textures[De]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+De,Ze.__webglTexture,Y,we)}}else if(R!==null&&Y!==0){let we=qe.get(R.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,we.__webglTexture,Y)}H=-1};function px(R){let O=qe.get(R);return(O.__readFormat!==R.format||O.__readType!==R.type)&&(O.__readFormat=R.format,O.__readType=R.type,O.__formatReadable=Mt.textureFormatReadable(R.format),O.__typeReadable=Mt.textureTypeReadable(R.type)),O}this.readRenderTargetPixels=function(R,O,Y,V,X,Re,He,we=0){if(!(R&&R.isWebGLRenderTarget)){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=qe.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&He!==void 0&&(De=De[He],Array.isArray(De)&&(De=De[0])),De){ue.bindFramebuffer(U.FRAMEBUFFER,De);try{let Ze=R.textures[we],gt=Ze.format,Nt=Ze.type;R.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+we);let Ge=px(Ze);if(Ge.__formatReadable===!1){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ge.__typeReadable===!1){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=R.width-V&&Y>=0&&Y<=R.height-X&&U.readPixels(O,Y,V,X,ye.convert(gt),ye.convert(Nt),Re)}finally{let Ze=j!==null?qe.get(j).__webglFramebuffer:null;ue.bindFramebuffer(U.FRAMEBUFFER,Ze)}}},this.readRenderTargetPixelsAsync=async function(R,O,Y,V,X,Re,He,we=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=qe.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&He!==void 0&&(De=De[He],Array.isArray(De)&&(De=De[0])),De)if(O>=0&&O<=R.width-V&&Y>=0&&Y<=R.height-X){ue.bindFramebuffer(U.FRAMEBUFFER,De);let Ze=R.textures[we],gt=Ze.format,Nt=Ze.type;R.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+we);let Ge=px(Ze);if(Ge.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ge.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ut=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Ut),U.bufferData(U.PIXEL_PACK_BUFFER,Re.byteLength,U.STREAM_READ),U.readPixels(O,Y,V,X,ye.convert(gt),ye.convert(Nt),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);let yn=j!==null?qe.get(j).__webglFramebuffer:null;ue.bindFramebuffer(U.FRAMEBUFFER,yn);let jt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await zv(U,jt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Ut),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Re),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(Ut),U.deleteSync(jt),Re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,O=null,Y=0){let V=Math.pow(2,-Y),X=Math.floor(R.image.width*V),Re=Math.floor(R.image.height*V),He=O!==null?O.x:0,we=O!==null?O.y:0;it.setTexture2D(R,0),U.copyTexSubImage2D(U.TEXTURE_2D,Y,0,0,He,we,X,Re),ue.unbindTexture()},this.copyTextureToTexture=function(R,O,Y=null,V=null,X=0,Re=0){let He,we,De,Ze,gt,Nt,Ge,Ut,yn,jt=R.isCompressedTexture?R.mipmaps[Re]:R.image;if(Y!==null)He=Y.max.x-Y.min.x,we=Y.max.y-Y.min.y,De=Y.isBox3?Y.max.z-Y.min.z:1,Ze=Y.min.x,gt=Y.min.y,Nt=Y.isBox3?Y.min.z:0;else{let kt=Math.pow(2,-X);He=Math.floor(jt.width*kt),we=Math.floor(jt.height*kt),R.isDataArrayTexture?De=jt.depth:R.isData3DTexture?De=Math.floor(jt.depth*kt):De=1,Ze=0,gt=0,Nt=0}V!==null?(Ge=V.x,Ut=V.y,yn=V.z):(Ge=0,Ut=0,yn=0);let Zt=ye.convert(O.format),Xn=ye.convert(O.type),Ve;O.isData3DTexture?(it.setTexture3D(O,0),Ve=U.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(it.setTexture2DArray(O,0),Ve=U.TEXTURE_2D_ARRAY):(it.setTexture2D(O,0),Ve=U.TEXTURE_2D),ue.activeTexture(U.TEXTURE0),ue.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,O.flipY),ue.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),ue.pixelStorei(U.UNPACK_ALIGNMENT,O.unpackAlignment);let hi=ue.getParameter(U.UNPACK_ROW_LENGTH),Ht=ue.getParameter(U.UNPACK_IMAGE_HEIGHT),Fr=ue.getParameter(U.UNPACK_SKIP_PIXELS),qn=ue.getParameter(U.UNPACK_SKIP_ROWS),mh=ue.getParameter(U.UNPACK_SKIP_IMAGES);ue.pixelStorei(U.UNPACK_ROW_LENGTH,jt.width),ue.pixelStorei(U.UNPACK_IMAGE_HEIGHT,jt.height),ue.pixelStorei(U.UNPACK_SKIP_PIXELS,Ze),ue.pixelStorei(U.UNPACK_SKIP_ROWS,gt),ue.pixelStorei(U.UNPACK_SKIP_IMAGES,Nt);let rr=R.isDataArrayTexture||R.isData3DTexture,kr=O.isDataArrayTexture||O.isData3DTexture;if(R.isDepthTexture){let kt=qe.get(R),Bn=qe.get(O),ts=qe.get(kt.__renderTarget),ln=qe.get(Bn.__renderTarget);ue.bindFramebuffer(U.READ_FRAMEBUFFER,ts.__webglFramebuffer),ue.bindFramebuffer(U.DRAW_FRAMEBUFFER,ln.__webglFramebuffer);for(let Nn=0;Nn<De;Nn++)rr&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,qe.get(R).__webglTexture,X,Nt+Nn),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,qe.get(O).__webglTexture,Re,yn+Nn)),U.blitFramebuffer(Ze,gt,Ze+He,gt+we,Ge,Ut,Ge+He,Ut+we,U.DEPTH_BUFFER_BIT,U.NEAREST);ue.bindFramebuffer(U.READ_FRAMEBUFFER,null),ue.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(X!==0||R.isRenderTargetTexture||qe.has(R)){let kt=qe.get(R),Bn=qe.get(O);ue.bindFramebuffer(U.READ_FRAMEBUFFER,D),ue.bindFramebuffer(U.DRAW_FRAMEBUFFER,B);for(let ts=0;ts<De;ts++)rr?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,kt.__webglTexture,X,Nt+ts):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,kt.__webglTexture,X),kr?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Bn.__webglTexture,Re,yn+ts):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Bn.__webglTexture,Re),X!==0?U.blitFramebuffer(Ze,gt,Ze+He,gt+we,Ge,Ut,Ge+He,Ut+we,U.COLOR_BUFFER_BIT,U.NEAREST):kr?U.copyTexSubImage3D(Ve,Re,Ge,Ut,yn+ts,Ze,gt,He,we):U.copyTexSubImage2D(Ve,Re,Ge,Ut,Ze,gt,He,we);ue.bindFramebuffer(U.READ_FRAMEBUFFER,null),ue.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else kr?R.isDataTexture||R.isData3DTexture?U.texSubImage3D(Ve,Re,Ge,Ut,yn,He,we,De,Zt,Xn,jt.data):O.isCompressedArrayTexture?U.compressedTexSubImage3D(Ve,Re,Ge,Ut,yn,He,we,De,Zt,jt.data):U.texSubImage3D(Ve,Re,Ge,Ut,yn,He,we,De,Zt,Xn,jt):R.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Re,Ge,Ut,He,we,Zt,Xn,jt.data):R.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Re,Ge,Ut,jt.width,jt.height,Zt,jt.data):U.texSubImage2D(U.TEXTURE_2D,Re,Ge,Ut,He,we,Zt,Xn,jt);ue.pixelStorei(U.UNPACK_ROW_LENGTH,hi),ue.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ht),ue.pixelStorei(U.UNPACK_SKIP_PIXELS,Fr),ue.pixelStorei(U.UNPACK_SKIP_ROWS,qn),ue.pixelStorei(U.UNPACK_SKIP_IMAGES,mh),Re===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&U.generateMipmap(Ve),ue.unbindTexture()},this.initRenderTarget=function(R){qe.get(R).__webglFramebuffer===void 0&&it.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?it.setTextureCube(R,0):R.isData3DTexture?it.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?it.setTexture2DArray(R,0):it.setTexture2D(R,0),ue.unbindTexture()},this.resetState=function(){W=0,k=0,j=null,ue.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ct._getUnpackColorSpace()}};var M0=class{constructor(){this.encoder=new TextEncoder,this._pieces=[],this._parts=[]}append_buffer(e){this.flush(),this._parts.push(e)}append(e){this._pieces.push(e)}flush(){if(this._pieces.length>0){let e=new Uint8Array(this._pieces);this._parts.push(e),this._pieces=[]}}toArrayBuffer(){let e=[];for(let t of this._parts)e.push(t);return Pw(e).buffer}};function Pw(n){let e=0;for(let s of n)e+=s.byteLength;let t=new Uint8Array(e),i=0;for(let s of n){let r=new Uint8Array(s.buffer,s.byteOffset,s.byteLength);t.set(r,i),i+=s.byteLength}return t}function E0(n){return new S0(n).unpack()}function T0(n){let e=new b0,t=e.pack(n);return t instanceof Promise?t.then(()=>e.getBuffer()):e.getBuffer()}var S0=class{constructor(e){this.index=0,this.dataBuffer=e,this.dataView=new Uint8Array(this.dataBuffer),this.length=this.dataBuffer.byteLength}unpack(){let e=this.unpack_uint8();if(e<128)return e;if((e^224)<32)return(e^224)-32;let t;if((t=e^160)<=15)return this.unpack_raw(t);if((t=e^176)<=15)return this.unpack_string(t);if((t=e^144)<=15)return this.unpack_array(t);if((t=e^128)<=15)return this.unpack_map(t);switch(e){case 192:return null;case 193:return;case 194:return!1;case 195:return!0;case 202:return this.unpack_float();case 203:return this.unpack_double();case 204:return this.unpack_uint8();case 205:return this.unpack_uint16();case 206:return this.unpack_uint32();case 207:return this.unpack_uint64();case 208:return this.unpack_int8();case 209:return this.unpack_int16();case 210:return this.unpack_int32();case 211:return this.unpack_int64();case 212:return;case 213:return;case 214:return;case 215:return;case 216:return t=this.unpack_uint16(),this.unpack_string(t);case 217:return t=this.unpack_uint32(),this.unpack_string(t);case 218:return t=this.unpack_uint16(),this.unpack_raw(t);case 219:return t=this.unpack_uint32(),this.unpack_raw(t);case 220:return t=this.unpack_uint16(),this.unpack_array(t);case 221:return t=this.unpack_uint32(),this.unpack_array(t);case 222:return t=this.unpack_uint16(),this.unpack_map(t);case 223:return t=this.unpack_uint32(),this.unpack_map(t)}}unpack_uint8(){let e=this.dataView[this.index]&255;return this.index++,e}unpack_uint16(){let e=this.read(2),t=(e[0]&255)*256+(e[1]&255);return this.index+=2,t}unpack_uint32(){let e=this.read(4),t=((e[0]*256+e[1])*256+e[2])*256+e[3];return this.index+=4,t}unpack_uint64(){let e=this.read(8),t=((((((e[0]*256+e[1])*256+e[2])*256+e[3])*256+e[4])*256+e[5])*256+e[6])*256+e[7];return this.index+=8,t}unpack_int8(){let e=this.unpack_uint8();return e<128?e:e-256}unpack_int16(){let e=this.unpack_uint16();return e<32768?e:e-65536}unpack_int32(){let e=this.unpack_uint32();return e<2**31?e:e-2**32}unpack_int64(){let e=this.unpack_uint64();return e<2**63?e:e-2**64}unpack_raw(e){if(this.length<this.index+e)throw new Error(`BinaryPackFailure: index is out of range ${this.index} ${e} ${this.length}`);let t=this.dataBuffer.slice(this.index,this.index+e);return this.index+=e,t}unpack_string(e){let t=this.read(e),i=0,s="",r,o;for(;i<e;)r=t[i],r<160?(o=r,i++):(r^192)<32?(o=(r&31)<<6|t[i+1]&63,i+=2):(r^224)<16?(o=(r&15)<<12|(t[i+1]&63)<<6|t[i+2]&63,i+=3):(o=(r&7)<<18|(t[i+1]&63)<<12|(t[i+2]&63)<<6|t[i+3]&63,i+=4),s+=String.fromCodePoint(o);return this.index+=e,s}unpack_array(e){let t=new Array(e);for(let i=0;i<e;i++)t[i]=this.unpack();return t}unpack_map(e){let t={};for(let i=0;i<e;i++){let s=this.unpack();t[s]=this.unpack()}return t}unpack_float(){let e=this.unpack_uint32(),t=e>>31,i=(e>>23&255)-127,s=e&8388607|8388608;return(t===0?1:-1)*s*2**(i-23)}unpack_double(){let e=this.unpack_uint32(),t=this.unpack_uint32(),i=e>>31,s=(e>>20&2047)-1023,o=(e&1048575|1048576)*2**(s-20)+t*2**(s-52);return(i===0?1:-1)*o}read(e){let t=this.index;if(t+e<=this.length)return this.dataView.subarray(t,t+e);throw new Error("BinaryPackFailure: read index out of range")}},b0=class{getBuffer(){return this._bufferBuilder.toArrayBuffer()}pack(e){if(typeof e=="string")this.pack_string(e);else if(typeof e=="number")Math.floor(e)===e?this.pack_integer(e):this.pack_double(e);else if(typeof e=="boolean")e===!0?this._bufferBuilder.append(195):e===!1&&this._bufferBuilder.append(194);else if(e===void 0)this._bufferBuilder.append(192);else if(typeof e=="object")if(e===null)this._bufferBuilder.append(192);else{let t=e.constructor;if(e instanceof Array){let i=this.pack_array(e);if(i instanceof Promise)return i.then(()=>this._bufferBuilder.flush())}else if(e instanceof ArrayBuffer)this.pack_bin(new Uint8Array(e));else if("BYTES_PER_ELEMENT"in e){let i=e;this.pack_bin(new Uint8Array(i.buffer,i.byteOffset,i.byteLength))}else if(e instanceof Date)this.pack_string(e.toString());else{if(e instanceof Blob)return e.arrayBuffer().then(i=>{this.pack_bin(new Uint8Array(i)),this._bufferBuilder.flush()});if(t==Object||t.toString().startsWith("class")){let i=this.pack_object(e);if(i instanceof Promise)return i.then(()=>this._bufferBuilder.flush())}else throw new Error(`Type "${t.toString()}" not yet supported`)}}else throw new Error(`Type "${typeof e}" not yet supported`);this._bufferBuilder.flush()}pack_bin(e){let t=e.length;if(t<=15)this.pack_uint8(160+t);else if(t<=65535)this._bufferBuilder.append(218),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(219),this.pack_uint32(t);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(e)}pack_string(e){let t=this._textEncoder.encode(e),i=t.length;if(i<=15)this.pack_uint8(176+i);else if(i<=65535)this._bufferBuilder.append(216),this.pack_uint16(i);else if(i<=4294967295)this._bufferBuilder.append(217),this.pack_uint32(i);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(t)}pack_array(e){let t=e.length;if(t<=15)this.pack_uint8(144+t);else if(t<=65535)this._bufferBuilder.append(220),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(221),this.pack_uint32(t);else throw new Error("Invalid length");let i=s=>{if(s<t){let r=this.pack(e[s]);return r instanceof Promise?r.then(()=>i(s+1)):i(s+1)}};return i(0)}pack_integer(e){if(e>=-32&&e<=127)this._bufferBuilder.append(e&255);else if(e>=0&&e<=255)this._bufferBuilder.append(204),this.pack_uint8(e);else if(e>=-128&&e<=127)this._bufferBuilder.append(208),this.pack_int8(e);else if(e>=0&&e<=65535)this._bufferBuilder.append(205),this.pack_uint16(e);else if(e>=-32768&&e<=32767)this._bufferBuilder.append(209),this.pack_int16(e);else if(e>=0&&e<=4294967295)this._bufferBuilder.append(206),this.pack_uint32(e);else if(e>=-2147483648&&e<=2147483647)this._bufferBuilder.append(210),this.pack_int32(e);else if(e>=-9223372036854776e3&&e<=9223372036854776e3)this._bufferBuilder.append(211),this.pack_int64(e);else if(e>=0&&e<=18446744073709552e3)this._bufferBuilder.append(207),this.pack_uint64(e);else throw new Error("Invalid integer")}pack_double(e){let t=0;e<0&&(t=1,e=-e);let i=Math.floor(Math.log(e)/Math.LN2),s=e/2**i-1,r=Math.floor(s*2**52),o=2**32,a=t<<31|i+1023<<20|r/o&1048575,l=r%o;this._bufferBuilder.append(203),this.pack_int32(a),this.pack_int32(l)}pack_object(e){let t=Object.keys(e),i=t.length;if(i<=15)this.pack_uint8(128+i);else if(i<=65535)this._bufferBuilder.append(222),this.pack_uint16(i);else if(i<=4294967295)this._bufferBuilder.append(223),this.pack_uint32(i);else throw new Error("Invalid length");let s=r=>{if(r<t.length){let o=t[r];if(e.hasOwnProperty(o)){this.pack(o);let a=this.pack(e[o]);if(a instanceof Promise)return a.then(()=>s(r+1))}return s(r+1)}};return s(0)}pack_uint8(e){this._bufferBuilder.append(e)}pack_uint16(e){this._bufferBuilder.append(e>>8),this._bufferBuilder.append(e&255)}pack_uint32(e){let t=e&4294967295;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255)}pack_uint64(e){let t=e/4294967296,i=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((i&4278190080)>>>24),this._bufferBuilder.append((i&16711680)>>>16),this._bufferBuilder.append((i&65280)>>>8),this._bufferBuilder.append(i&255)}pack_int8(e){this._bufferBuilder.append(e&255)}pack_int16(e){this._bufferBuilder.append((e&65280)>>8),this._bufferBuilder.append(e&255)}pack_int32(e){this._bufferBuilder.append(e>>>24&255),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255)}pack_int64(e){let t=Math.floor(e/4294967296),i=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((i&4278190080)>>>24),this._bufferBuilder.append((i&16711680)>>>16),this._bufferBuilder.append((i&65280)>>>8),this._bufferBuilder.append(i&255)}constructor(){this._bufferBuilder=new M0,this._textEncoder=new TextEncoder}};var Ty=!0,wy=!0;function va(n,e,t){let i=n.match(e);return i&&i.length>=t&&parseFloat(i[t],10)}function Rs(n,e,t){if(!n.RTCPeerConnection)return;if(!Object.getOwnPropertyDescriptor(EventTarget.prototype,"addEventListener").writable){dc("Unable to polyfill events");return}let s=n.RTCPeerConnection.prototype,r=s.addEventListener;s.addEventListener=function(a,l){if(a!==e)return r.apply(this,arguments);let c=h=>{let u=t(h);u&&(l.handleEvent?l.handleEvent(u):l(u))};return this._eventMap=this._eventMap||{},this._eventMap[e]||(this._eventMap[e]=new Map),this._eventMap[e].set(l,c),r.apply(this,[a,c])};let o=s.removeEventListener;s.removeEventListener=function(a,l){if(a!==e||!this._eventMap||!this._eventMap[e])return o.apply(this,arguments);if(!this._eventMap[e].has(l))return o.apply(this,arguments);let c=this._eventMap[e].get(l);return this._eventMap[e].delete(l),this._eventMap[e].size===0&&delete this._eventMap[e],Object.keys(this._eventMap).length===0&&delete this._eventMap,o.apply(this,[a,c])},Object.defineProperty(s,"on"+e,{get(){return this["_on"+e]},set(a){this["_on"+e]&&(this.removeEventListener(e,this["_on"+e]),delete this["_on"+e]),a&&this.addEventListener(e,this["_on"+e]=a)},enumerable:!0,configurable:!0})}function Ry(n){return typeof n!="boolean"?new Error("Argument type: "+typeof n+". Please use a boolean."):(Ty=n,n?"adapter.js logging disabled":"adapter.js logging enabled")}function Ay(n){return typeof n!="boolean"?new Error("Argument type: "+typeof n+". Please use a boolean."):(wy=!n,"adapter.js deprecation warnings "+(n?"disabled":"enabled"))}function dc(){if(typeof window=="object"){if(Ty)return;typeof console<"u"&&typeof console.log=="function"&&console.log.apply(console,arguments)}}function ya(n,e){wy&&console.warn(n+" is deprecated, please use "+e+" instead.")}function Cy(n){let e={browser:null,version:null};if(typeof n>"u"||!n.navigator||!n.navigator.userAgent)return e.browser="Not a browser.",e;let{navigator:t}=n;if(t.userAgentData&&t.userAgentData.brands){let i=t.userAgentData.brands.find(s=>s.brand==="Chromium");if(i){let s=parseInt(i.version,10);if(s>=90)return{browser:"chrome",version:s}}}if(t.mozGetUserMedia)e.browser="firefox",e.version=parseInt(va(t.userAgent,/Firefox\/(\d+)\./,1));else if(t.webkitGetUserMedia||n.isSecureContext===!1&&n.webkitRTCPeerConnection)e.browser="chrome",e.version=parseInt(va(t.userAgent,/Chrom(e|ium)\/(\d+)\./,2))||null;else if(n.RTCPeerConnection&&t.userAgent.match(/AppleWebKit\/(\d+)\./))e.browser="safari",e.version=parseInt(va(t.userAgent,/AppleWebKit\/(\d+)\./,1)),e.supportsUnifiedPlan=n.RTCRtpTransceiver&&"currentDirection"in n.RTCRtpTransceiver.prototype,e._safariVersion=va(t.userAgent,/Version\/(\d+(\.?\d+))/,1);else return e.browser="Not a supported browser.",e;return e}function Ey(n){return Object.prototype.toString.call(n)==="[object Object]"}function R0(n){return Ey(n)?Object.keys(n).reduce(function(e,t){let i=Ey(n[t]),s=i?R0(n[t]):n[t],r=i&&!Object.keys(s).length;return s===void 0||r?e:Object.assign(e,{[t]:s})},{}):n}function w0(n,e,t){!e||t.has(e.id)||(t.set(e.id,e),Object.keys(e).forEach(i=>{i.endsWith("Id")?w0(n,n.get(e[i]),t):i.endsWith("Ids")&&e[i].forEach(s=>{w0(n,n.get(s),t)})}))}function A0(n,e,t){let i=t?"outbound-rtp":"inbound-rtp",s=new Map;if(e===null)return s;let r=[];return n.forEach(o=>{o.type==="track"&&o.trackIdentifier===e.id&&r.push(o)}),r.forEach(o=>{n.forEach(a=>{a.type===i&&a.trackId===o.id&&w0(n,a,s)})}),s}var Rf={};gh(Rf,{fixNegotiationNeeded:()=>N0,shimAddTrackRemoveTrack:()=>D0,shimAddTrackRemoveTrackWithNative:()=>Iy,shimGetSendersWithDtmf:()=>I0,shimGetUserMedia:()=>Tf,shimMediaStream:()=>C0,shimOnTrack:()=>P0,shimPeerConnection:()=>wf,shimSenderReceiverGetStats:()=>L0});var Py=dc;function Tf(n,e){if(e.version>=64)return;let t=n&&n.navigator;if(!t.mediaDevices)return;let i=function(a){if(typeof a!="object"||a.mandatory||a.optional)return a;let l={};return Object.keys(a).forEach(c=>{if(c==="require"||c==="advanced"||c==="mediaSource")return;let h=typeof a[c]=="object"?a[c]:{ideal:a[c]};h.exact!==void 0&&typeof h.exact=="number"&&(h.min=h.max=h.exact);let u=function(f,d){return f?f+d.charAt(0).toUpperCase()+d.slice(1):d==="deviceId"?"sourceId":d};if(h.ideal!==void 0){l.optional=l.optional||[];let f={};typeof h.ideal=="number"?(f[u("min",c)]=h.ideal,l.optional.push(f),f={},f[u("max",c)]=h.ideal,l.optional.push(f)):(f[u("",c)]=h.ideal,l.optional.push(f))}h.exact!==void 0&&typeof h.exact!="number"?(l.mandatory=l.mandatory||{},l.mandatory[u("",c)]=h.exact):["min","max"].forEach(f=>{h[f]!==void 0&&(l.mandatory=l.mandatory||{},l.mandatory[u(f,c)]=h[f])})}),a.advanced&&(l.optional=(l.optional||[]).concat(a.advanced)),l},s=function(a,l){if(e.version>=61)return l(a);if(a=JSON.parse(JSON.stringify(a)),a&&typeof a.audio=="object"){let c=function(h,u,f){u in h&&!(f in h)&&(h[f]=h[u],delete h[u])};a=JSON.parse(JSON.stringify(a)),c(a.audio,"autoGainControl","googAutoGainControl"),c(a.audio,"noiseSuppression","googNoiseSuppression"),a.audio=i(a.audio)}if(a&&typeof a.video=="object"){let c=a.video.facingMode;c=c&&(typeof c=="object"?c:{ideal:c});let h=e.version<66;if(c&&(c.exact==="user"||c.exact==="environment"||c.ideal==="user"||c.ideal==="environment")&&!(t.mediaDevices.getSupportedConstraints&&t.mediaDevices.getSupportedConstraints().facingMode&&!h)){delete a.video.facingMode;let u;if(c.exact==="environment"||c.ideal==="environment"?u=["back","rear"]:(c.exact==="user"||c.ideal==="user")&&(u=["front"]),u)return t.mediaDevices.enumerateDevices().then(f=>{f=f.filter(m=>m.kind==="videoinput");let d=f.find(m=>u.some(_=>m.label.toLowerCase().includes(_)));return!d&&f.length&&u.includes("back")&&(d=f[f.length-1]),d&&(a.video.deviceId=c.exact?{exact:d.deviceId}:{ideal:d.deviceId}),a.video=i(a.video),Py("chrome: "+JSON.stringify(a)),l(a)})}a.video=i(a.video)}return Py("chrome: "+JSON.stringify(a)),l(a)},r=function(a){return e.version>=64?a:{name:{PermissionDeniedError:"NotAllowedError",PermissionDismissedError:"NotAllowedError",InvalidStateError:"NotAllowedError",DevicesNotFoundError:"NotFoundError",ConstraintNotSatisfiedError:"OverconstrainedError",TrackStartError:"NotReadableError",MediaDeviceFailedDueToShutdown:"NotAllowedError",MediaDeviceKillSwitchOn:"NotAllowedError",TabCaptureError:"AbortError",ScreenCaptureError:"AbortError",DeviceCaptureError:"AbortError"}[a.name]||a.name,message:a.message,constraint:a.constraint||a.constraintName,toString(){return this.name+(this.message&&": ")+this.message}}},o=function(a,l,c){s(a,h=>{t.webkitGetUserMedia(h,l,u=>{c&&c(r(u))})})};if(t.getUserMedia=o.bind(t),t.mediaDevices.getUserMedia){let a=t.mediaDevices.getUserMedia.bind(t.mediaDevices);t.mediaDevices.getUserMedia=function(l){return s(l,c=>a(c).then(h=>{if(c.audio&&!h.getAudioTracks().length||c.video&&!h.getVideoTracks().length)throw h.getTracks().forEach(u=>{u.stop()}),new DOMException("","NotFoundError");return h},h=>Promise.reject(r(h))))}}}function C0(n){n.MediaStream=n.MediaStream||n.webkitMediaStream}function P0(n,e){if(!(e.version>102))if(typeof n=="object"&&n.RTCPeerConnection&&!("ontrack"in n.RTCPeerConnection.prototype)){Object.defineProperty(n.RTCPeerConnection.prototype,"ontrack",{get(){return this._ontrack},set(i){this._ontrack&&this.removeEventListener("track",this._ontrack),this.addEventListener("track",this._ontrack=i)},enumerable:!0,configurable:!0});let t=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){return this._ontrackpoly||(this._ontrackpoly=s=>{s.stream.addEventListener("addtrack",r=>{let o;n.RTCPeerConnection.prototype.getReceivers?o=this.getReceivers().find(l=>l.track&&l.track.id===r.track.id):o={track:r.track};let a=new Event("track");a.track=r.track,a.receiver=o,a.transceiver={receiver:o},a.streams=[s.stream],this.dispatchEvent(a)}),s.stream.getTracks().forEach(r=>{let o;n.RTCPeerConnection.prototype.getReceivers?o=this.getReceivers().find(l=>l.track&&l.track.id===r.id):o={track:r};let a=new Event("track");a.track=r,a.receiver=o,a.transceiver={receiver:o},a.streams=[s.stream],this.dispatchEvent(a)})},this.addEventListener("addstream",this._ontrackpoly)),t.apply(this,arguments)}}else Rs(n,"track",t=>(t.transceiver||Object.defineProperty(t,"transceiver",{value:{receiver:t.receiver}}),t))}function I0(n){if(typeof n=="object"&&n.RTCPeerConnection&&!("getSenders"in n.RTCPeerConnection.prototype)&&"createDTMFSender"in n.RTCPeerConnection.prototype){let e=function(s,r){return{track:r,get dtmf(){return this._dtmf===void 0&&(r.kind==="audio"?this._dtmf=s.createDTMFSender(r):this._dtmf=null),this._dtmf},_pc:s}};if(!n.RTCPeerConnection.prototype.getSenders){n.RTCPeerConnection.prototype.getSenders=function(){return this._senders=this._senders||[],this._senders.slice()};let s=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addTrack=function(a,l){let c=s.apply(this,arguments);return c||(c=e(this,a),this._senders.push(c)),c};let r=n.RTCPeerConnection.prototype.removeTrack;n.RTCPeerConnection.prototype.removeTrack=function(a){r.apply(this,arguments);let l=this._senders.indexOf(a);l!==-1&&this._senders.splice(l,1)}}let t=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(r){this._senders=this._senders||[],t.apply(this,[r]),r.getTracks().forEach(o=>{this._senders.push(e(this,o))})};let i=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(r){this._senders=this._senders||[],i.apply(this,[r]),r.getTracks().forEach(o=>{let a=this._senders.find(l=>l.track===o);a&&this._senders.splice(this._senders.indexOf(a),1)})}}else if(typeof n=="object"&&n.RTCPeerConnection&&"getSenders"in n.RTCPeerConnection.prototype&&"createDTMFSender"in n.RTCPeerConnection.prototype&&n.RTCRtpSender&&!("dtmf"in n.RTCRtpSender.prototype)){let e=n.RTCPeerConnection.prototype.getSenders;n.RTCPeerConnection.prototype.getSenders=function(){let i=e.apply(this,[]);return i.forEach(s=>s._pc=this),i},Object.defineProperty(n.RTCRtpSender.prototype,"dtmf",{get(){return this._dtmf===void 0&&(this.track.kind==="audio"?this._dtmf=this._pc.createDTMFSender(this.track):this._dtmf=null),this._dtmf}})}}function L0(n,e){if(e.version>=67||!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender&&n.RTCRtpReceiver))return;if(!("getStats"in n.RTCRtpSender.prototype)){let i=n.RTCPeerConnection.prototype.getSenders;i&&(n.RTCPeerConnection.prototype.getSenders=function(){let o=i.apply(this,[]);return o.forEach(a=>a._pc=this),o});let s=n.RTCPeerConnection.prototype.addTrack;s&&(n.RTCPeerConnection.prototype.addTrack=function(){let o=s.apply(this,arguments);return o._pc=this,o}),n.RTCRtpSender.prototype.getStats=function(){let o=this;return this._pc.getStats().then(a=>A0(a,o.track,!0))}}if(!("getStats"in n.RTCRtpReceiver.prototype)){let i=n.RTCPeerConnection.prototype.getReceivers;i&&(n.RTCPeerConnection.prototype.getReceivers=function(){let r=i.apply(this,[]);return r.forEach(o=>o._pc=this),r}),Rs(n,"track",s=>(s.receiver._pc=s.srcElement,s)),n.RTCRtpReceiver.prototype.getStats=function(){let r=this;return this._pc.getStats().then(o=>A0(o,r.track,!1))}}if(!("getStats"in n.RTCRtpSender.prototype&&"getStats"in n.RTCRtpReceiver.prototype))return;let t=n.RTCPeerConnection.prototype.getStats;n.RTCPeerConnection.prototype.getStats=function(){if(arguments.length>0&&arguments[0]instanceof n.MediaStreamTrack){let s=arguments[0],r,o,a;return this.getSenders().forEach(l=>{l.track===s&&(r?a=!0:r=l)}),this.getReceivers().forEach(l=>(l.track===s&&(o?a=!0:o=l),l.track===s)),a||r&&o?Promise.reject(new DOMException("There are more than one sender or receiver for the track.","InvalidAccessError")):r?r.getStats():o?o.getStats():Promise.reject(new DOMException("There is no sender or receiver for the track.","InvalidAccessError"))}return t.apply(this,arguments)}}function Iy(n){n.RTCPeerConnection.prototype.getLocalStreams=function(){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},Object.keys(this._shimmedLocalStreams).map(o=>this._shimmedLocalStreams[o][0])};let e=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addTrack=function(o,a){if(!a)return e.apply(this,arguments);this._shimmedLocalStreams=this._shimmedLocalStreams||{};let l=e.apply(this,arguments);return this._shimmedLocalStreams[a.id]?this._shimmedLocalStreams[a.id].indexOf(l)===-1&&this._shimmedLocalStreams[a.id].push(l):this._shimmedLocalStreams[a.id]=[a,l],l};let t=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(o){this._shimmedLocalStreams=this._shimmedLocalStreams||{},o.getTracks().forEach(c=>{if(this.getSenders().find(u=>u.track===c))throw new DOMException("Track already exists.","InvalidAccessError")});let a=this.getSenders();t.apply(this,arguments);let l=this.getSenders().filter(c=>a.indexOf(c)===-1);this._shimmedLocalStreams[o.id]=[o].concat(l)};let i=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(o){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},delete this._shimmedLocalStreams[o.id],i.apply(this,arguments)};let s=n.RTCPeerConnection.prototype.removeTrack;n.RTCPeerConnection.prototype.removeTrack=function(o){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},o&&Object.keys(this._shimmedLocalStreams).forEach(a=>{let l=this._shimmedLocalStreams[a].indexOf(o);l!==-1&&this._shimmedLocalStreams[a].splice(l,1),this._shimmedLocalStreams[a].length===1&&delete this._shimmedLocalStreams[a]}),s.apply(this,arguments)}}function D0(n,e){if(!n.RTCPeerConnection)return;if(n.RTCPeerConnection.prototype.addTrack&&e.version>=65)return Iy(n);let t=n.RTCPeerConnection.prototype.getLocalStreams;n.RTCPeerConnection.prototype.getLocalStreams=function(){let h=t.apply(this);return this._reverseStreams=this._reverseStreams||{},h.map(u=>this._reverseStreams[u.id])};let i=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(h){if(this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},h.getTracks().forEach(u=>{if(this.getSenders().find(d=>d.track===u))throw new DOMException("Track already exists.","InvalidAccessError")}),!this._reverseStreams[h.id]){let u=new n.MediaStream(h.getTracks());this._streams[h.id]=u,this._reverseStreams[u.id]=h,h=u}i.apply(this,[h])};let s=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(h){this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},s.apply(this,[this._streams[h.id]||h]),delete this._reverseStreams[this._streams[h.id]?this._streams[h.id].id:h.id],delete this._streams[h.id]},n.RTCPeerConnection.prototype.addTrack=function(h,u){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");let f=[].slice.call(arguments,1);if(f.length!==1||!f[0].getTracks().find(_=>_===h))throw new DOMException("The adapter.js addTrack polyfill only supports a single  stream which is associated with the specified track.","NotSupportedError");if(this.getSenders().find(_=>_.track===h))throw new DOMException("Track already exists.","InvalidAccessError");this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{};let m=this._streams[u.id];if(m)m.addTrack(h),Promise.resolve().then(()=>{this.dispatchEvent(new Event("negotiationneeded"))});else{let _=new n.MediaStream([h]);this._streams[u.id]=_,this._reverseStreams[_.id]=u,this.addStream(_)}return this.getSenders().find(_=>_.track===h)};function r(c,h){let u=h.sdp;return Object.keys(c._reverseStreams||[]).forEach(f=>{let d=c._reverseStreams[f],m=c._streams[d.id];u=u.replace(new RegExp(m.id,"g"),d.id)}),new RTCSessionDescription({type:h.type,sdp:u})}function o(c,h){let u=h.sdp;return Object.keys(c._reverseStreams||[]).forEach(f=>{let d=c._reverseStreams[f],m=c._streams[d.id];u=u.replace(new RegExp(d.id,"g"),m.id)}),new RTCSessionDescription({type:h.type,sdp:u})}["createOffer","createAnswer"].forEach(function(c){let h=n.RTCPeerConnection.prototype[c],u={[c](){let f=arguments;return arguments.length&&typeof arguments[0]=="function"?h.apply(this,[m=>{let _=r(this,m);f[0].apply(null,[_])},m=>{f[1]&&f[1].apply(null,m)},arguments[2]]):h.apply(this,arguments).then(m=>r(this,m))}};n.RTCPeerConnection.prototype[c]=u[c]});let a=n.RTCPeerConnection.prototype.setLocalDescription;n.RTCPeerConnection.prototype.setLocalDescription=function(){return!arguments.length||!arguments[0].type?a.apply(this,arguments):(arguments[0]=o(this,arguments[0]),a.apply(this,arguments))};let l=Object.getOwnPropertyDescriptor(n.RTCPeerConnection.prototype,"localDescription");Object.defineProperty(n.RTCPeerConnection.prototype,"localDescription",{get(){let c=l.get.apply(this);return c.type===""?c:r(this,c)}}),n.RTCPeerConnection.prototype.removeTrack=function(h){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");if(!h._pc)throw new DOMException("Argument 1 of RTCPeerConnection.removeTrack does not implement interface RTCRtpSender.","TypeError");if(!(h._pc===this))throw new DOMException("Sender was not created by this connection.","InvalidAccessError");this._streams=this._streams||{};let f;Object.keys(this._streams).forEach(d=>{this._streams[d].getTracks().find(_=>h.track===_)&&(f=this._streams[d])}),f&&(f.getTracks().length===1?this.removeStream(this._reverseStreams[f.id]):f.removeTrack(h.track),this.dispatchEvent(new Event("negotiationneeded")))}}function wf(n,e){!n.RTCPeerConnection&&n.webkitRTCPeerConnection&&(n.RTCPeerConnection=n.webkitRTCPeerConnection),n.RTCPeerConnection&&e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){let i=n.RTCPeerConnection.prototype[t],s={[t](){return arguments[0]=new(t==="addIceCandidate"?n.RTCIceCandidate:n.RTCSessionDescription)(arguments[0]),i.apply(this,arguments)}};n.RTCPeerConnection.prototype[t]=s[t]})}function N0(n,e){e.version>102||Rs(n,"negotiationneeded",t=>{let i=t.target;if(!((e.version<72||i.getConfiguration&&i.getConfiguration().sdpSemantics==="plan-b")&&i.signalingState!=="stable"))return t})}var Pf={};gh(Pf,{shimAddTransceiver:()=>H0,shimCreateAnswer:()=>W0,shimCreateOffer:()=>V0,shimGetDisplayMedia:()=>Ly,shimGetParameters:()=>G0,shimGetStats:()=>z0,shimGetUserMedia:()=>Af,shimOnTrack:()=>U0,shimPeerConnection:()=>Cf,shimRTCDataChannel:()=>B0,shimReceiverGetStats:()=>F0,shimRemoveStream:()=>k0,shimSenderGetStats:()=>O0});function Af(n,e){let t=n&&n.navigator;if(!t.mediaDevices)return;let i=n&&n.MediaStreamTrack;if(t.getUserMedia=function(s,r,o){ya("navigator.getUserMedia","navigator.mediaDevices.getUserMedia"),t.mediaDevices.getUserMedia(s).then(r,o)},!(e.version>55&&"autoGainControl"in t.mediaDevices.getSupportedConstraints())){let s=function(o,a,l){a in o&&!(l in o)&&(o[l]=o[a],delete o[a])},r=t.mediaDevices.getUserMedia.bind(t.mediaDevices);if(t.mediaDevices.getUserMedia=function(o){return typeof o=="object"&&typeof o.audio=="object"&&(o=JSON.parse(JSON.stringify(o)),s(o.audio,"autoGainControl","mozAutoGainControl"),s(o.audio,"noiseSuppression","mozNoiseSuppression")),r(o)},i&&i.prototype.getSettings){let o=i.prototype.getSettings;i.prototype.getSettings=function(){let a=o.apply(this,arguments);return s(a,"mozAutoGainControl","autoGainControl"),s(a,"mozNoiseSuppression","noiseSuppression"),a}}if(i&&i.prototype.applyConstraints){let o=i.prototype.applyConstraints;i.prototype.applyConstraints=function(a){return this.kind==="audio"&&typeof a=="object"&&(a=JSON.parse(JSON.stringify(a)),s(a,"autoGainControl","mozAutoGainControl"),s(a,"noiseSuppression","mozNoiseSuppression")),o.apply(this,[a])}}}}function Ly(n,e){n.navigator.mediaDevices&&(n.navigator.mediaDevices&&"getDisplayMedia"in n.navigator.mediaDevices||(n.navigator.mediaDevices.getDisplayMedia=function(i){if(!(i&&i.video)){let s=new DOMException("getDisplayMedia without video constraints is undefined");return s.name="NotFoundError",s.code=8,Promise.reject(s)}return i.video===!0?i.video={mediaSource:e}:i.video.mediaSource=e,n.navigator.mediaDevices.getUserMedia(i)}))}function U0(n){typeof n=="object"&&n.RTCTrackEvent&&"receiver"in n.RTCTrackEvent.prototype&&!("transceiver"in n.RTCTrackEvent.prototype)&&Object.defineProperty(n.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function Cf(n,e){typeof n!="object"||!(n.RTCPeerConnection||n.mozRTCPeerConnection)||(!n.RTCPeerConnection&&n.mozRTCPeerConnection&&(n.RTCPeerConnection=n.mozRTCPeerConnection),e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){let i=n.RTCPeerConnection.prototype[t],s={[t](){return arguments[0]=new(t==="addIceCandidate"?n.RTCIceCandidate:n.RTCSessionDescription)(arguments[0]),i.apply(this,arguments)}};n.RTCPeerConnection.prototype[t]=s[t]}))}function z0(n,e){if(typeof n!="object"||!(n.RTCPeerConnection||n.mozRTCPeerConnection)||e.version>=151)return;let t={inboundrtp:"inbound-rtp",outboundrtp:"outbound-rtp",candidatepair:"candidate-pair",localcandidate:"local-candidate",remotecandidate:"remote-candidate"},i=n.RTCPeerConnection.prototype.getStats;n.RTCPeerConnection.prototype.getStats=function(){let[r,o,a]=arguments;return this.signalingState==="closed"?Promise.resolve(new Map):i.apply(this,[r||null]).then(l=>{if(e.version<53&&!o)try{l.forEach(c=>{c.type=t[c.type]||c.type})}catch(c){if(c.name!=="TypeError")throw c;l.forEach((h,u)=>{l.set(u,Object.assign({},h,{type:t[h.type]||h.type}))})}return l}).then(o,a)}}function O0(n){if(!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender)||n.RTCRtpSender&&"getStats"in n.RTCRtpSender.prototype)return;let e=n.RTCPeerConnection.prototype.getSenders;e&&(n.RTCPeerConnection.prototype.getSenders=function(){let s=e.apply(this,[]);return s.forEach(r=>r._pc=this),s});let t=n.RTCPeerConnection.prototype.addTrack;t&&(n.RTCPeerConnection.prototype.addTrack=function(){let s=t.apply(this,arguments);return s._pc=this,s}),n.RTCRtpSender.prototype.getStats=function(){return this.track?this._pc.getStats(this.track):Promise.resolve(new Map)}}function F0(n){if(!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender)||n.RTCRtpSender&&"getStats"in n.RTCRtpReceiver.prototype)return;let e=n.RTCPeerConnection.prototype.getReceivers;e&&(n.RTCPeerConnection.prototype.getReceivers=function(){let i=e.apply(this,[]);return i.forEach(s=>s._pc=this),i}),Rs(n,"track",t=>(t.receiver._pc=t.srcElement,t)),n.RTCRtpReceiver.prototype.getStats=function(){return this._pc.getStats(this.track)}}function k0(n){!n.RTCPeerConnection||"removeStream"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.removeStream=function(t){ya("removeStream","removeTrack"),this.getSenders().forEach(i=>{i.track&&t.getTracks().includes(i.track)&&this.removeTrack(i)})})}function B0(n){n.DataChannel&&!n.RTCDataChannel&&(n.RTCDataChannel=n.DataChannel)}function H0(n,e){if(!(typeof n=="object"&&n.RTCPeerConnection)||e.version>=110)return;let t=n.RTCPeerConnection.prototype.addTransceiver;t&&(n.RTCPeerConnection.prototype.addTransceiver=function(){this.setParametersPromises=[];let s=arguments[1]&&arguments[1].sendEncodings;s===void 0&&(s=[]),s=[...s];let r=s.length>0;r&&s.forEach(a=>{if("rid"in a&&!/^[a-z0-9]{0,16}$/i.test(a.rid))throw new TypeError("Invalid RID value provided.");if("scaleResolutionDownBy"in a&&!(parseFloat(a.scaleResolutionDownBy)>=1))throw new RangeError("scale_resolution_down_by must be >= 1.0");if("maxFramerate"in a&&!(parseFloat(a.maxFramerate)>=0))throw new RangeError("max_framerate must be >= 0.0")});let o=t.apply(this,arguments);if(r){let{sender:a}=o,l=a.getParameters();(!("encodings"in l)||l.encodings.length===1&&Object.keys(l.encodings[0]).length===0)&&(l.encodings=s,a.sendEncodings=s,this.setParametersPromises.push(a.setParameters(l).then(()=>{delete a.sendEncodings}).catch(()=>{delete a.sendEncodings})))}return o})}function G0(n,e){if(!(typeof n=="object"&&n.RTCRtpSender)||e.version>=110)return;let t=n.RTCRtpSender.prototype.getParameters;t&&(n.RTCRtpSender.prototype.getParameters=function(){let s=t.apply(this,arguments);return"encodings"in s||(s.encodings=[].concat(this.sendEncodings||[{}])),s})}function V0(n,e){if(!(typeof n=="object"&&n.RTCPeerConnection)||e.version>=110)return;let t=n.RTCPeerConnection.prototype.createOffer;n.RTCPeerConnection.prototype.createOffer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}function W0(n,e){if(!(typeof n=="object"&&n.RTCPeerConnection)||e.version>=110)return;let t=n.RTCPeerConnection.prototype.createAnswer;n.RTCPeerConnection.prototype.createAnswer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}var If={};gh(If,{shimAudioContext:()=>K0,shimCallbacksAPI:()=>Y0,shimConstraints:()=>Dy,shimCreateOfferLegacy:()=>J0,shimGetUserMedia:()=>$0,shimLocalStreamsAPI:()=>X0,shimRTCIceServerUrls:()=>Z0,shimRemoteStreamsAPI:()=>q0,shimTrackEventTransceiver:()=>j0});function X0(n){if(!(typeof n!="object"||!n.RTCPeerConnection)){if("getLocalStreams"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.getLocalStreams=function(){return this._localStreams||(this._localStreams=[]),this._localStreams}),!("addStream"in n.RTCPeerConnection.prototype)){let e=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addStream=function(i){this._localStreams||(this._localStreams=[]),this._localStreams.includes(i)||this._localStreams.push(i),i.getAudioTracks().forEach(s=>e.call(this,s,i)),i.getVideoTracks().forEach(s=>e.call(this,s,i))},n.RTCPeerConnection.prototype.addTrack=function(i,...s){return s&&s.forEach(r=>{this._localStreams?this._localStreams.includes(r)||this._localStreams.push(r):this._localStreams=[r]}),e.apply(this,arguments)}}"removeStream"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.removeStream=function(t){this._localStreams||(this._localStreams=[]);let i=this._localStreams.indexOf(t);if(i===-1)return;this._localStreams.splice(i,1);let s=t.getTracks();this.getSenders().forEach(r=>{s.includes(r.track)&&this.removeTrack(r)})})}}function q0(n){if(!(typeof n!="object"||!n.RTCPeerConnection)&&("getRemoteStreams"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.getRemoteStreams=function(){return this._remoteStreams?this._remoteStreams:[]}),!("onaddstream"in n.RTCPeerConnection.prototype))){Object.defineProperty(n.RTCPeerConnection.prototype,"onaddstream",{get(){return this._onaddstream},set(t){this._onaddstream&&(this.removeEventListener("addstream",this._onaddstream),this.removeEventListener("track",this._onaddstreampoly)),this.addEventListener("addstream",this._onaddstream=t),this.addEventListener("track",this._onaddstreampoly=i=>{i.streams.forEach(s=>{if(this._remoteStreams||(this._remoteStreams=[]),this._remoteStreams.includes(s))return;this._remoteStreams.push(s);let r=new Event("addstream");r.stream=s,this.dispatchEvent(r)})})}});let e=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){let i=this;return this._onaddstreampoly||this.addEventListener("track",this._onaddstreampoly=function(s){s.streams.forEach(r=>{if(i._remoteStreams||(i._remoteStreams=[]),i._remoteStreams.indexOf(r)>=0)return;i._remoteStreams.push(r);let o=new Event("addstream");o.stream=r,i.dispatchEvent(o)})}),e.apply(i,arguments)}}}function Y0(n){if(typeof n!="object"||!n.RTCPeerConnection)return;let e=n.RTCPeerConnection.prototype,t=e.createOffer,i=e.createAnswer,s=e.setLocalDescription,r=e.setRemoteDescription,o=e.addIceCandidate;e.createOffer=function(c,h){let u=arguments.length>=2?arguments[2]:arguments[0],f=t.apply(this,[u]);return h?(f.then(c,h),Promise.resolve()):f},e.createAnswer=function(c,h){let u=arguments.length>=2?arguments[2]:arguments[0],f=i.apply(this,[u]);return h?(f.then(c,h),Promise.resolve()):f};let a=function(l,c,h){let u=s.apply(this,[l]);return h?(u.then(c,h),Promise.resolve()):u};e.setLocalDescription=a,a=function(l,c,h){let u=r.apply(this,[l]);return h?(u.then(c,h),Promise.resolve()):u},e.setRemoteDescription=a,a=function(l,c,h){let u=o.apply(this,[l]);return h?(u.then(c,h),Promise.resolve()):u},e.addIceCandidate=a}function $0(n){let e=n&&n.navigator;if(e.mediaDevices&&e.mediaDevices.getUserMedia){let t=e.mediaDevices,i=t.getUserMedia.bind(t);e.mediaDevices.getUserMedia=s=>i(Dy(s))}!e.getUserMedia&&e.mediaDevices&&e.mediaDevices.getUserMedia&&(e.getUserMedia=function(i,s,r){e.mediaDevices.getUserMedia(i).then(s,r)}.bind(e))}function Dy(n){return n&&n.video!==void 0?Object.assign({},n,{video:R0(n.video)}):n}function Z0(n){if(!n.RTCPeerConnection)return;let e=n.RTCPeerConnection;n.RTCPeerConnection=function(i,s){if(i&&i.iceServers){let r=[];for(let o=0;o<i.iceServers.length;o++){let a=i.iceServers[o];a.urls===void 0&&a.url?(ya("RTCIceServer.url","RTCIceServer.urls"),a=JSON.parse(JSON.stringify(a)),a.urls=a.url,delete a.url,r.push(a)):r.push(i.iceServers[o])}i.iceServers=r}return new e(i,s)},n.RTCPeerConnection.prototype=e.prototype,"generateCertificate"in e&&Object.defineProperty(n.RTCPeerConnection,"generateCertificate",{get(){return e.generateCertificate}})}function j0(n){typeof n=="object"&&n.RTCTrackEvent&&"receiver"in n.RTCTrackEvent.prototype&&!("transceiver"in n.RTCTrackEvent.prototype)&&Object.defineProperty(n.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function J0(n){let e=n.RTCPeerConnection.prototype.createOffer;n.RTCPeerConnection.prototype.createOffer=function(i){if(i){typeof i.offerToReceiveAudio<"u"&&(i.offerToReceiveAudio=!!i.offerToReceiveAudio);let s=this.getTransceivers().find(o=>o.receiver.track.kind==="audio");i.offerToReceiveAudio===!1&&s?s.direction==="sendrecv"?s.setDirection?s.setDirection("sendonly"):s.direction="sendonly":s.direction==="recvonly"&&(s.setDirection?s.setDirection("inactive"):s.direction="inactive"):i.offerToReceiveAudio===!0&&!s&&this.addTransceiver("audio",{direction:"recvonly"}),typeof i.offerToReceiveVideo<"u"&&(i.offerToReceiveVideo=!!i.offerToReceiveVideo);let r=this.getTransceivers().find(o=>o.receiver.track.kind==="video");i.offerToReceiveVideo===!1&&r?r.direction==="sendrecv"?r.setDirection?r.setDirection("sendonly"):r.direction="sendonly":r.direction==="recvonly"&&(r.setDirection?r.setDirection("inactive"):r.direction="inactive"):i.offerToReceiveVideo===!0&&!r&&this.addTransceiver("video",{direction:"recvonly"})}return e.apply(this,arguments)}}function K0(n){typeof n!="object"||n.AudioContext||(n.AudioContext=n.webkitAudioContext)}var tm={};gh(tm,{removeExtmapAllowMixed:()=>Nf,shimAddIceCandidateNullOrEmpty:()=>xc,shimConnectionState:()=>Df,shimMaxMessageSize:()=>mc,shimParameterlessSetLocalDescription:()=>vc,shimRTCIceCandidate:()=>pc,shimRTCIceCandidateRelayProtocol:()=>Lf,shimSendThrowTypeError:()=>gc});var _a=gx(em());function pc(n){if(!n.RTCIceCandidate||n.RTCIceCandidate&&"foundation"in n.RTCIceCandidate.prototype)return;let e=n.RTCIceCandidate;n.RTCIceCandidate=function(i){if(typeof i=="object"&&i.candidate&&i.candidate.indexOf("a=")===0&&(i=JSON.parse(JSON.stringify(i)),i.candidate=i.candidate.substring(2)),i.candidate&&i.candidate.length){let s=new e(i),r=_a.default.parseCandidate(i.candidate);for(let o in r)o in s||Object.defineProperty(s,o,{value:r[o]});return s.toJSON=function(){return{candidate:s.candidate,sdpMid:s.sdpMid,sdpMLineIndex:s.sdpMLineIndex,usernameFragment:s.usernameFragment}},s}return new e(i)},n.RTCIceCandidate.prototype=e.prototype,Rs(n,"icecandidate",t=>(t.candidate&&Object.defineProperty(t,"candidate",{value:new n.RTCIceCandidate(t.candidate),writable:"false"}),t))}function Lf(n){!n.RTCIceCandidate||n.RTCIceCandidate&&"relayProtocol"in n.RTCIceCandidate.prototype||Rs(n,"icecandidate",e=>{if(e.candidate){let t=_a.default.parseCandidate(e.candidate.candidate);t.type==="relay"&&(e.candidate.relayProtocol={0:"tls",1:"tcp",2:"udp"}[t.priority>>24])}return e})}function mc(n,e){if(!n.RTCPeerConnection||e.browser==="chrome"&&e.version>102||e.browser==="firefox"&&e.version>=113)return;"sctp"in n.RTCPeerConnection.prototype||Object.defineProperty(n.RTCPeerConnection.prototype,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp}});let t=function(a){if(!a||!a.sdp)return!1;let l=_a.default.splitSections(a.sdp);return l.shift(),l.some(c=>{let h=_a.default.parseMLine(c);return h&&h.kind==="application"&&h.protocol.indexOf("SCTP")!==-1})},i=function(a){let l=a.sdp.match(/mozilla...THIS_IS_SDPARTA-(\d+)/);if(l===null||l.length<2)return-1;let c=parseInt(l[1],10);return c!==c?-1:c},s=function(a){let l=65536;return e.browser==="firefox"&&(e.version<57?a===-1?l=16384:l=2147483637:e.version<60?l=e.version===57?65535:65536:l=2147483637),l},r=function(a,l){let c=65536;e.browser==="firefox"&&e.version===57&&(c=65535);let h=_a.default.matchPrefix(a.sdp,"a=max-message-size:");return h.length>0?c=parseInt(h[0].substring(19),10):e.browser==="firefox"&&l!==-1&&(c=2147483637),c},o=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){if(this._sctp=null,e.browser==="chrome"&&e.version>=76){let{sdpSemantics:l}=this.getConfiguration();l==="plan-b"&&Object.defineProperty(this,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp},enumerable:!0,configurable:!0})}if(t(arguments[0])){let l=i(arguments[0]),c=s(l),h=r(arguments[0],l),u;c===0&&h===0?u=Number.POSITIVE_INFINITY:c===0||h===0?u=Math.max(c,h):u=Math.min(c,h);let f={};Object.defineProperty(f,"maxMessageSize",{get(){return u}}),this._sctp=f}return o.apply(this,arguments)}}function gc(n,e){if(!(n.RTCPeerConnection&&"createDataChannel"in n.RTCPeerConnection.prototype)||e.browser==="chrome"&&e.version>=149||e.browser==="firefox"&&e.version>60)return;function t(s,r){let o=s.send;s.send=function(){let l=arguments[0],c=l.length||l.size||l.byteLength;if(s.readyState==="open"&&r.sctp&&c>r.sctp.maxMessageSize)throw new TypeError("Message too large (can send a maximum of "+r.sctp.maxMessageSize+" bytes)");return o.apply(s,arguments)}}let i=n.RTCPeerConnection.prototype.createDataChannel;n.RTCPeerConnection.prototype.createDataChannel=function(){let r=i.apply(this,arguments);return t(r,this),r},Rs(n,"datachannel",s=>(t(s.channel,s.target),s))}function Df(n){if(!n.RTCPeerConnection||"connectionState"in n.RTCPeerConnection.prototype)return;let e=n.RTCPeerConnection.prototype;Object.defineProperty(e,"connectionState",{get(){return{completed:"connected",checking:"connecting"}[this.iceConnectionState]||this.iceConnectionState},enumerable:!0,configurable:!0}),Object.defineProperty(e,"onconnectionstatechange",{get(){return this._onconnectionstatechange||null},set(t){this._onconnectionstatechange&&(this.removeEventListener("connectionstatechange",this._onconnectionstatechange),delete this._onconnectionstatechange),t&&this.addEventListener("connectionstatechange",this._onconnectionstatechange=t)},enumerable:!0,configurable:!0}),["setLocalDescription","setRemoteDescription"].forEach(t=>{let i=e[t];e[t]=function(){return this._connectionstatechangepoly||(this._connectionstatechangepoly=s=>{let r=s.target;if(r._lastConnectionState!==r.connectionState){r._lastConnectionState=r.connectionState;let o=new Event("connectionstatechange",s);r.dispatchEvent(o)}return s},this.addEventListener("iceconnectionstatechange",this._connectionstatechangepoly)),i.apply(this,arguments)}})}function Nf(n,e){if(!n.RTCPeerConnection||e.browser==="chrome"&&e.version>=71||e.browser==="safari"&&e._safariVersion>=13.1)return;let t=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(s){if(s&&s.sdp&&s.sdp.indexOf(`
a=extmap-allow-mixed`)!==-1){let r=s.sdp.split(`
`).filter(o=>o.trim()!=="a=extmap-allow-mixed").join(`
`);n.RTCSessionDescription&&s instanceof n.RTCSessionDescription?arguments[0]=new n.RTCSessionDescription({type:s.type,sdp:r}):s.sdp=r}return t.apply(this,arguments)}}function xc(n,e){if(!(n.RTCPeerConnection&&n.RTCPeerConnection.prototype))return;let t=n.RTCPeerConnection.prototype.addIceCandidate;!t||t.length===0||(n.RTCPeerConnection.prototype.addIceCandidate=function(){return arguments[0]?(e.browser==="chrome"&&e.version<78||e.browser==="firefox"&&e.version<68||e.browser==="safari")&&arguments[0]&&arguments[0].candidate===""?Promise.resolve():t.apply(this,arguments):(arguments[1]&&arguments[1].apply(null),Promise.resolve())})}function vc(n,e){if(!(n.RTCPeerConnection&&n.RTCPeerConnection.prototype))return;let t=n.RTCPeerConnection.prototype.setLocalDescription;!t||t.length===0||(n.RTCPeerConnection.prototype.setLocalDescription=function(){let s=arguments[0]||{};if(typeof s!="object"||s.type&&s.sdp)return t.apply(this,arguments);if(s={type:s.type,sdp:s.sdp},!s.type)switch(this.signalingState){case"stable":case"have-local-offer":case"have-remote-pranswer":s.type="offer";break;default:s.type="answer";break}return s.sdp||s.type!=="offer"&&s.type!=="answer"?t.apply(this,[s]):(s.type==="offer"?this.createOffer:this.createAnswer).apply(this).then(o=>t.apply(this,[o]))})}var Iw=gx(em());function Ny({window:n}={},e={shimChrome:!0,shimFirefox:!0,shimSafari:!0}){let t=dc,i=Cy(n),s={browserDetails:i,commonShim:tm,extractVersion:va,disableLog:Ry,disableWarnings:Ay,sdp:Iw};switch(i.browser){case"chrome":if(!Rf||!wf||!e.shimChrome)return t("Chrome shim is not included in this adapter release."),s;if(i.version===null)return t("Chrome shim can not determine version, not shimming."),s;t("adapter.js shimming chrome."),s.browserShim=Rf,xc(n,i),vc(n,i),Tf(n,i),C0(n,i),wf(n,i),P0(n,i),D0(n,i),I0(n,i),L0(n,i),N0(n,i),pc(n,i),Lf(n,i),Df(n,i),mc(n,i),gc(n,i),Nf(n,i);break;case"firefox":if(!Pf||!Cf||!e.shimFirefox)return t("Firefox shim is not included in this adapter release."),s;t("adapter.js shimming firefox."),s.browserShim=Pf,xc(n,i),vc(n,i),Af(n,i),Cf(n,i),z0(n,i),U0(n,i),k0(n,i),O0(n,i),F0(n,i),B0(n,i),H0(n,i),G0(n,i),V0(n,i),W0(n,i),pc(n,i),Df(n,i),mc(n,i),gc(n,i);break;case"safari":if(!If||!e.shimSafari)return t("Safari shim is not included in this adapter release."),s;t("adapter.js shimming safari."),s.browserShim=If,xc(n,i),vc(n,i),Z0(n,i),J0(n,i),Y0(n,i),X0(n,i),q0(n,i),j0(n,i),$0(n,i),K0(n,i),pc(n,i),Lf(n,i),mc(n,i),gc(n,i),Nf(n,i);break;default:t("Unsupported browser!");break}return s}var Lw=Ny({window:typeof window>"u"?void 0:window}),nm=Lw;function lo(n,e,t,i){Object.defineProperty(n,e,{get:t,set:i,enumerable:!0,configurable:!0})}var zf=class{constructor(){this.chunkedMTU=16300,this._dataCount=1,this.chunk=e=>{let t=[],i=e.byteLength,s=Math.ceil(i/this.chunkedMTU),r=0,o=0;for(;o<i;){let a=Math.min(i,o+this.chunkedMTU),l=e.slice(o,a),c={__peerData:this._dataCount,n:r,data:l,total:s};t.push(c),o=a,r++}return this._dataCount++,t}}};function Dw(n){let e=0;for(let s of n)e+=s.byteLength;let t=new Uint8Array(e),i=0;for(let s of n)t.set(s,i),i+=s.byteLength;return t}var im=nm.default||nm,yc=new class{isWebRTCSupported(){return typeof RTCPeerConnection<"u"}isBrowserSupported(){let n=this.getBrowser(),e=this.getVersion();return this.supportedBrowsers.includes(n)?n==="chrome"?e>=this.minChromeVersion:n==="firefox"?e>=this.minFirefoxVersion:n==="safari"?!this.isIOS&&e>=this.minSafariVersion:!1:!1}getBrowser(){return im.browserDetails.browser}getVersion(){return im.browserDetails.version||0}isUnifiedPlanSupported(){let n=this.getBrowser(),e=im.browserDetails.version||0;if(n==="chrome"&&e<this.minChromeVersion)return!1;if(n==="firefox"&&e>=this.minFirefoxVersion)return!0;if(!window.RTCRtpTransceiver||!("currentDirection"in RTCRtpTransceiver.prototype))return!1;let t,i=!1;try{t=new RTCPeerConnection,t.addTransceiver("audio"),i=!0}catch{}finally{t&&t.close()}return i}toString(){return`Supports:
    browser:${this.getBrowser()}
    version:${this.getVersion()}
    isIOS:${this.isIOS}
    isWebRTCSupported:${this.isWebRTCSupported()}
    isBrowserSupported:${this.isBrowserSupported()}
    isUnifiedPlanSupported:${this.isUnifiedPlanSupported()}`}constructor(){this.isIOS=typeof navigator<"u"?["iPad","iPhone","iPod"].includes(navigator.platform):!1,this.supportedBrowsers=["firefox","chrome","safari"],this.minFirefoxVersion=59,this.minChromeVersion=72,this.minSafariVersion=605}},Nw=n=>!n||/^[A-Za-z0-9]+(?:[ _-][A-Za-z0-9]+)*$/.test(n),zy=()=>Math.random().toString(36).slice(2),Uy={iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:["turn:eu-0.turn.peerjs.com:3478","turn:us-0.turn.peerjs.com:3478"],username:"peerjs",credential:"peerjsp"}],sdpSemantics:"unified-plan"},sm=class extends zf{noop(){}blobToArrayBuffer(e,t){let i=new FileReader;return i.onload=function(s){s.target&&t(s.target.result)},i.readAsArrayBuffer(e),i}binaryStringToArrayBuffer(e){let t=new Uint8Array(e.length);for(let i=0;i<e.length;i++)t[i]=e.charCodeAt(i)&255;return t.buffer}isSecure(){return location.protocol==="https:"}constructor(...e){super(...e),this.CLOUD_HOST="0.peerjs.com",this.CLOUD_PORT=443,this.chunkedBrowsers={Chrome:1,chrome:1},this.defaultConfig=Uy,this.browser=yc.getBrowser(),this.browserVersion=yc.getVersion(),this.pack=T0,this.unpack=E0,this.supports=(function(){let t={browser:yc.isBrowserSupported(),webRTC:yc.isWebRTCSupported(),audioVideo:!1,data:!1,binaryBlob:!1,reliable:!1};if(!t.webRTC)return t;let i;try{i=new RTCPeerConnection(Uy),t.audioVideo=!0;let s;try{s=i.createDataChannel("_PEERJSTEST",{ordered:!0}),t.data=!0,t.reliable=!!s.ordered;try{s.binaryType="blob",t.binaryBlob=!yc.isIOS}catch{}}catch{}finally{s&&s.close()}}catch{}finally{i&&i.close()}return t})(),this.validateId=Nw,this.randomToken=zy}},Si=new sm,Uw="PeerJS: ";var rm=class{get logLevel(){return this._logLevel}set logLevel(e){this._logLevel=e}log(...e){this._logLevel>=3&&this._print(3,...e)}warn(...e){this._logLevel>=2&&this._print(2,...e)}error(...e){this._logLevel>=1&&this._print(1,...e)}setLogFunction(e){this._print=e}_print(e,...t){let i=[Uw,...t];for(let s in i)i[s]instanceof Error&&(i[s]="("+i[s].name+") "+i[s].message);e>=3?console.log(...i):e>=2?console.warn("WARNING",...i):e>=1&&console.error("ERROR",...i)}constructor(){this._logLevel=0}},We=new rm,gm={},zw=Object.prototype.hasOwnProperty,pi="~";function bc(){}Object.create&&(bc.prototype=Object.create(null),new bc().__proto__||(pi=!1));function Ow(n,e,t){this.fn=n,this.context=e,this.once=t||!1}function Oy(n,e,t,i,s){if(typeof t!="function")throw new TypeError("The listener must be a function");var r=new Ow(t,i||n,s),o=pi?pi+e:e;return n._events[o]?n._events[o].fn?n._events[o]=[n._events[o],r]:n._events[o].push(r):(n._events[o]=r,n._eventsCount++),n}function Uf(n,e){--n._eventsCount===0?n._events=new bc:delete n._events[e]}function ii(){this._events=new bc,this._eventsCount=0}ii.prototype.eventNames=function(){var e=[],t,i;if(this._eventsCount===0)return e;for(i in t=this._events)zw.call(t,i)&&e.push(pi?i.slice(1):i);return Object.getOwnPropertySymbols?e.concat(Object.getOwnPropertySymbols(t)):e};ii.prototype.listeners=function(e){var t=pi?pi+e:e,i=this._events[t];if(!i)return[];if(i.fn)return[i.fn];for(var s=0,r=i.length,o=new Array(r);s<r;s++)o[s]=i[s].fn;return o};ii.prototype.listenerCount=function(e){var t=pi?pi+e:e,i=this._events[t];return i?i.fn?1:i.length:0};ii.prototype.emit=function(e,t,i,s,r,o){var a=pi?pi+e:e;if(!this._events[a])return!1;var l=this._events[a],c=arguments.length,h,u;if(l.fn){switch(l.once&&this.removeListener(e,l.fn,void 0,!0),c){case 1:return l.fn.call(l.context),!0;case 2:return l.fn.call(l.context,t),!0;case 3:return l.fn.call(l.context,t,i),!0;case 4:return l.fn.call(l.context,t,i,s),!0;case 5:return l.fn.call(l.context,t,i,s,r),!0;case 6:return l.fn.call(l.context,t,i,s,r,o),!0}for(u=1,h=new Array(c-1);u<c;u++)h[u-1]=arguments[u];l.fn.apply(l.context,h)}else{var f=l.length,d;for(u=0;u<f;u++)switch(l[u].once&&this.removeListener(e,l[u].fn,void 0,!0),c){case 1:l[u].fn.call(l[u].context);break;case 2:l[u].fn.call(l[u].context,t);break;case 3:l[u].fn.call(l[u].context,t,i);break;case 4:l[u].fn.call(l[u].context,t,i,s);break;default:if(!h)for(d=1,h=new Array(c-1);d<c;d++)h[d-1]=arguments[d];l[u].fn.apply(l[u].context,h)}}return!0};ii.prototype.on=function(e,t,i){return Oy(this,e,t,i,!1)};ii.prototype.once=function(e,t,i){return Oy(this,e,t,i,!0)};ii.prototype.removeListener=function(e,t,i,s){var r=pi?pi+e:e;if(!this._events[r])return this;if(!t)return Uf(this,r),this;var o=this._events[r];if(o.fn)o.fn===t&&(!s||o.once)&&(!i||o.context===i)&&Uf(this,r);else{for(var a=0,l=[],c=o.length;a<c;a++)(o[a].fn!==t||s&&!o[a].once||i&&o[a].context!==i)&&l.push(o[a]);l.length?this._events[r]=l.length===1?l[0]:l:Uf(this,r)}return this};ii.prototype.removeAllListeners=function(e){var t;return e?(t=pi?pi+e:e,this._events[t]&&Uf(this,t)):(this._events=new bc,this._eventsCount=0),this};ii.prototype.off=ii.prototype.removeListener;ii.prototype.addListener=ii.prototype.on;ii.prefixed=pi;ii.EventEmitter=ii;gm=ii;var co={};lo(co,"ConnectionType",()=>yr);lo(co,"PeerErrorType",()=>Sn);lo(co,"BaseConnectionErrorType",()=>om);lo(co,"DataConnectionErrorType",()=>xm);lo(co,"SerializationType",()=>Gf);lo(co,"SocketEventType",()=>vr);lo(co,"ServerMessageType",()=>ni);var yr=(function(n){return n.Data="data",n.Media="media",n})({}),Sn=(function(n){return n.BrowserIncompatible="browser-incompatible",n.Disconnected="disconnected",n.InvalidID="invalid-id",n.InvalidKey="invalid-key",n.Network="network",n.PeerUnavailable="peer-unavailable",n.SslUnavailable="ssl-unavailable",n.ServerError="server-error",n.SocketError="socket-error",n.SocketClosed="socket-closed",n.UnavailableID="unavailable-id",n.WebRTC="webrtc",n})({}),om=(function(n){return n.NegotiationFailed="negotiation-failed",n.ConnectionClosed="connection-closed",n})({}),xm=(function(n){return n.NotOpenYet="not-open-yet",n.MessageToBig="message-too-big",n})({}),Gf=(function(n){return n.Binary="binary",n.BinaryUTF8="binary-utf8",n.JSON="json",n.None="raw",n})({}),vr=(function(n){return n.Message="message",n.Disconnected="disconnected",n.Error="error",n.Close="close",n})({}),ni=(function(n){return n.Heartbeat="HEARTBEAT",n.Candidate="CANDIDATE",n.Offer="OFFER",n.Answer="ANSWER",n.Open="OPEN",n.Error="ERROR",n.IdTaken="ID-TAKEN",n.InvalidKey="INVALID-KEY",n.Leave="LEAVE",n.Expire="EXPIRE",n})({}),Fy="1.5.5",am=class extends gm.EventEmitter{constructor(e,t,i,s,r,o=5e3){super(),this.pingInterval=o,this._disconnected=!0,this._messagesQueue=[];let a=e?"wss://":"ws://";this._baseUrl=a+t+":"+i+s+"peerjs?key="+r}start(e,t){this._id=e;let i=`${this._baseUrl}&id=${e}&token=${t}`;this._socket||!this._disconnected||(this._socket=new WebSocket(i+"&version="+Fy),this._disconnected=!1,this._socket.onmessage=s=>{let r;try{r=JSON.parse(s.data),We.log("Server message received:",r)}catch{We.log("Invalid server message",s.data);return}this.emit(vr.Message,r)},this._socket.onclose=s=>{this._disconnected||(We.log("Socket closed.",s),this._cleanup(),this._disconnected=!0,this.emit(vr.Disconnected))},this._socket.onopen=()=>{this._disconnected||(this._sendQueuedMessages(),We.log("Socket open"),this._scheduleHeartbeat())})}_scheduleHeartbeat(){this._wsPingTimer=setTimeout(()=>{this._sendHeartbeat()},this.pingInterval)}_sendHeartbeat(){if(!this._wsOpen()){We.log("Cannot send heartbeat, because socket closed");return}let e=JSON.stringify({type:ni.Heartbeat});this._socket.send(e),this._scheduleHeartbeat()}_wsOpen(){return!!this._socket&&this._socket.readyState===1}_sendQueuedMessages(){let e=[...this._messagesQueue];this._messagesQueue=[];for(let t of e)this.send(t)}send(e){if(this._disconnected)return;if(!this._id){this._messagesQueue.push(e);return}if(!e.type){this.emit(vr.Error,"Invalid message");return}if(!this._wsOpen())return;let t=JSON.stringify(e);this._socket.send(t)}close(){this._disconnected||(this._cleanup(),this._disconnected=!0)}_cleanup(){this._socket&&(this._socket.onopen=this._socket.onmessage=this._socket.onclose=null,this._socket.close(),this._socket=void 0),clearTimeout(this._wsPingTimer)}},Of=class{constructor(e){this.connection=e}startConnection(e){let t=this._startPeerConnection();if(this.connection.peerConnection=t,this.connection.type===yr.Media&&e._stream&&this._addTracksToConnection(e._stream,t),e.originator){let i=this.connection,s={ordered:!!e.reliable},r=t.createDataChannel(i.label,s);i._initializeDataChannel(r),this._makeOffer()}else this.handleSDP("OFFER",e.sdp)}_startPeerConnection(){We.log("Creating RTCPeerConnection.");let e=new RTCPeerConnection(this.connection.provider.options.config);return this._setupListeners(e),e}_setupListeners(e){let t=this.connection.peer,i=this.connection.connectionId,s=this.connection.type,r=this.connection.provider;We.log("Listening for ICE candidates."),e.onicecandidate=o=>{!o.candidate||!o.candidate.candidate||(We.log(`Received ICE candidates for ${t}:`,o.candidate),r.socket.send({type:ni.Candidate,payload:{candidate:o.candidate,type:s,connectionId:i},dst:t}))},e.oniceconnectionstatechange=()=>{switch(e.iceConnectionState){case"failed":We.log("iceConnectionState is failed, closing connections to "+t),this.connection.emitError(om.NegotiationFailed,"Negotiation of connection to "+t+" failed."),this.connection.close();break;case"closed":We.log("iceConnectionState is closed, closing connections to "+t),this.connection.emitError(om.ConnectionClosed,"Connection to "+t+" closed."),this.connection.close();break;case"disconnected":We.log("iceConnectionState changed to disconnected on the connection with "+t);break;case"completed":e.onicecandidate=()=>{};break}this.connection.emit("iceStateChanged",e.iceConnectionState)},We.log("Listening for data channel"),e.ondatachannel=o=>{We.log("Received data channel");let a=o.channel;r.getConnection(t,i)._initializeDataChannel(a)},We.log("Listening for remote stream"),e.ontrack=o=>{We.log("Received remote stream");let a=o.streams[0],l=r.getConnection(t,i);if(l.type===yr.Media){let c=l;this._addStreamToMediaConnection(a,c)}}}cleanup(){We.log("Cleaning up PeerConnection to "+this.connection.peer);let e=this.connection.peerConnection;if(!e)return;this.connection.peerConnection=null,e.onicecandidate=e.oniceconnectionstatechange=e.ondatachannel=e.ontrack=()=>{};let t=e.signalingState!=="closed",i=!1,s=this.connection.dataChannel;s&&(i=!!s.readyState&&s.readyState!=="closed"),(t||i)&&e.close()}async _makeOffer(){let e=this.connection.peerConnection,t=this.connection.provider;try{let i=await e.createOffer(this.connection.options.constraints);We.log("Created offer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(i.sdp=this.connection.options.sdpTransform(i.sdp)||i.sdp);try{await e.setLocalDescription(i),We.log("Set localDescription:",i,`for:${this.connection.peer}`);let s={sdp:i,type:this.connection.type,connectionId:this.connection.connectionId,metadata:this.connection.metadata};if(this.connection.type===yr.Data){let r=this.connection;s={...s,label:r.label,reliable:r.reliable,serialization:r.serialization}}t.socket.send({type:ni.Offer,payload:s,dst:this.connection.peer})}catch(s){s!="OperationError: Failed to set local offer sdp: Called in wrong state: kHaveRemoteOffer"&&(t.emitError(Sn.WebRTC,s),We.log("Failed to setLocalDescription, ",s))}}catch(i){t.emitError(Sn.WebRTC,i),We.log("Failed to createOffer, ",i)}}async _makeAnswer(){let e=this.connection.peerConnection,t=this.connection.provider;try{let i=await e.createAnswer();We.log("Created answer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(i.sdp=this.connection.options.sdpTransform(i.sdp)||i.sdp);try{await e.setLocalDescription(i),We.log("Set localDescription:",i,`for:${this.connection.peer}`),t.socket.send({type:ni.Answer,payload:{sdp:i,type:this.connection.type,connectionId:this.connection.connectionId},dst:this.connection.peer})}catch(s){t.emitError(Sn.WebRTC,s),We.log("Failed to setLocalDescription, ",s)}}catch(i){t.emitError(Sn.WebRTC,i),We.log("Failed to create answer, ",i)}}async handleSDP(e,t){t=new RTCSessionDescription(t);let i=this.connection.peerConnection,s=this.connection.provider;We.log("Setting remote description",t);let r=this;try{await i.setRemoteDescription(t),We.log(`Set remoteDescription:${e} for:${this.connection.peer}`),e==="OFFER"&&await r._makeAnswer()}catch(o){s.emitError(Sn.WebRTC,o),We.log("Failed to setRemoteDescription, ",o)}}async handleCandidate(e){We.log("handleCandidate:",e);try{await this.connection.peerConnection.addIceCandidate(e),We.log(`Added ICE candidate for:${this.connection.peer}`)}catch(t){this.connection.provider.emitError(Sn.WebRTC,t),We.log("Failed to handleCandidate, ",t)}}_addTracksToConnection(e,t){if(We.log(`add tracks from stream ${e.id} to peer connection`),!t.addTrack)return We.error("Your browser does't support RTCPeerConnection#addTrack. Ignored.");e.getTracks().forEach(i=>{t.addTrack(i,e)})}_addStreamToMediaConnection(e,t){We.log(`add stream ${e.id} to media connection ${t.connectionId}`),t.addStream(e)}},Ff=class extends gm.EventEmitter{emitError(e,t){We.error("Error:",t),this.emit("error",new lm(`${e}`,t))}},lm=class extends Error{constructor(e,t){typeof t=="string"?super(t):(super(),Object.assign(this,t)),this.type=e}},kf=class extends Ff{get open(){return this._open}constructor(e,t,i){super(),this.peer=e,this.provider=t,this.options=i,this._open=!1,this.metadata=i.metadata}},fm,Mc=class Mc extends kf{get type(){return yr.Media}get localStream(){return this._localStream}get remoteStream(){return this._remoteStream}constructor(e,t,i){super(e,t,i),this._localStream=this.options._stream,this.connectionId=this.options.connectionId||Mc.ID_PREFIX+Si.randomToken(),this._negotiator=new Of(this),this._localStream&&this._negotiator.startConnection({_stream:this._localStream,originator:!0})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{We.log(`DC#${this.connectionId} dc connection success`),this.emit("willCloseOnRemote")},this.dataChannel.onclose=()=>{We.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}addStream(e){We.log("Receiving stream",e),this._remoteStream=e,super.emit("stream",e)}handleMessage(e){let t=e.type,i=e.payload;switch(e.type){case ni.Answer:this._negotiator.handleSDP(t,i.sdp),this._open=!0;break;case ni.Candidate:this._negotiator.handleCandidate(i.candidate);break;default:We.warn(`Unrecognized message type:${t} from peer:${this.peer}`);break}}answer(e,t={}){if(this._localStream){We.warn("Local stream already exists on this MediaConnection. Are you answering a call twice?");return}this._localStream=e,t&&t.sdpTransform&&(this.options.sdpTransform=t.sdpTransform),this._negotiator.startConnection({...this.options._payload,_stream:e});let i=this.provider._getMessages(this.connectionId);for(let s of i)this.handleMessage(s);this._open=!0}close(){this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this._localStream=null,this._remoteStream=null,this.provider&&(this.provider._removeConnection(this),this.provider=null),this.options&&this.options._stream&&(this.options._stream=null),this.open&&(this._open=!1,super.emit("close"))}};fm=new WeakMap,Za(Mc,fm,Mc.ID_PREFIX="mc_");var Bf=Mc,cm=class{constructor(e){this._options=e}_buildRequest(e){let t=this._options.secure?"https":"http",{host:i,port:s,path:r,key:o}=this._options,a=new URL(`${t}://${i}:${s}${r}${o}/${e}`);return a.searchParams.set("ts",`${Date.now()}${Math.random()}`),a.searchParams.set("version",Fy),fetch(a.href,{referrerPolicy:this._options.referrerPolicy})}async retrieveId(){try{let e=await this._buildRequest("id");if(e.status!==200)throw new Error(`Error. Status:${e.status}`);return e.text()}catch(e){We.error("Error retrieving ID",e);let t="";throw this._options.path==="/"&&this._options.host!==Si.CLOUD_HOST&&(t=" If you passed in a `path` to your self-hosted PeerServer, you'll also need to pass in that same path when creating a new Peer."),new Error("Could not get an ID from the server."+t)}}async listAllPeers(){try{let e=await this._buildRequest("peers");if(e.status!==200){if(e.status===401){let t="";throw this._options.host===Si.CLOUD_HOST?t="It looks like you're using the cloud server. You can email team@peerjs.com to enable peer listing for your API key.":t="You need to enable `allow_discovery` on your self-hosted PeerServer to use this feature.",new Error("It doesn't look like you have permission to list peers IDs. "+t)}throw new Error(`Error. Status:${e.status}`)}return e.json()}catch(e){throw We.error("Error retrieving list peers",e),new Error("Could not get list peers from the server."+e)}}},dm,pm,ao=class ao extends kf{get type(){return yr.Data}constructor(e,t,i){super(e,t,i),this.connectionId=this.options.connectionId||ao.ID_PREFIX+zy(),this.label=this.options.label||this.connectionId,this.reliable=!!this.options.reliable,this._negotiator=new Of(this),this._negotiator.startConnection(this.options._payload||{originator:!0,reliable:this.reliable})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{We.log(`DC#${this.connectionId} dc connection success`),this._open=!0,this.emit("open")},this.dataChannel.onmessage=t=>{We.log(`DC#${this.connectionId} dc onmessage:`,t.data)},this.dataChannel.onclose=()=>{We.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}close(e){if(e?.flush){this.send({__peerData:{type:"close"}});return}this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this.provider&&(this.provider._removeConnection(this),this.provider=null),this.dataChannel&&(this.dataChannel.onopen=null,this.dataChannel.onmessage=null,this.dataChannel.onclose=null,this.dataChannel=null),this.open&&(this._open=!1,super.emit("close"))}send(e,t=!1){if(!this.open){this.emitError(xm.NotOpenYet,"Connection is not open. You should listen for the `open` event before sending messages.");return}return this._send(e,t)}async handleMessage(e){let t=e.payload;switch(e.type){case ni.Answer:await this._negotiator.handleSDP(e.type,t.sdp);break;case ni.Candidate:await this._negotiator.handleCandidate(t.candidate);break;default:We.warn("Unrecognized message type:",e.type,"from peer:",this.peer);break}}};dm=new WeakMap,pm=new WeakMap,Za(ao,dm,ao.ID_PREFIX="dc_"),Za(ao,pm,ao.MAX_BUFFERED_AMOUNT=8388608);var Hf=ao,Ec=class extends Hf{get bufferSize(){return this._bufferSize}_initializeDataChannel(e){super._initializeDataChannel(e),this.dataChannel.binaryType="arraybuffer",this.dataChannel.addEventListener("message",t=>this._handleDataMessage(t))}_bufferedSend(e){(this._buffering||!this._trySend(e))&&(this._buffer.push(e),this._bufferSize=this._buffer.length)}_trySend(e){if(!this.open)return!1;if(this.dataChannel.bufferedAmount>Hf.MAX_BUFFERED_AMOUNT)return this._buffering=!0,setTimeout(()=>{this._buffering=!1,this._tryBuffer()},50),!1;try{this.dataChannel.send(e)}catch(t){return We.error(`DC#:${this.connectionId} Error when sending:`,t),this._buffering=!0,this.close(),!1}return!0}_tryBuffer(){if(!this.open||this._buffer.length===0)return;let e=this._buffer[0];this._trySend(e)&&(this._buffer.shift(),this._bufferSize=this._buffer.length,this._tryBuffer())}close(e){if(e?.flush){this.send({__peerData:{type:"close"}});return}this._buffer=[],this._bufferSize=0,super.close()}constructor(...e){super(...e),this._buffer=[],this._bufferSize=0,this._buffering=!1}},_c=class extends Ec{close(e){super.close(e),this._chunkedData={}}constructor(e,t,i){super(e,t,i),this.chunker=new zf,this.serialization=Gf.Binary,this._chunkedData={}}_handleDataMessage({data:e}){let t=E0(e),i=t.__peerData;if(i){if(i.type==="close"){this.close();return}this._handleChunk(t);return}this.emit("data",t)}_handleChunk(e){let t=e.__peerData,i=this._chunkedData[t]||{data:[],count:0,total:e.total};if(i.data[e.n]=new Uint8Array(e.data),i.count++,this._chunkedData[t]=i,i.total===i.count){delete this._chunkedData[t];let s=Dw(i.data);this._handleDataMessage({data:s})}}_send(e,t){let i=T0(e);if(i instanceof Promise)return this._send_blob(i);if(!t&&i.byteLength>this.chunker.chunkedMTU){this._sendChunks(i);return}this._bufferedSend(i)}async _send_blob(e){let t=await e;if(t.byteLength>this.chunker.chunkedMTU){this._sendChunks(t);return}this._bufferedSend(t)}_sendChunks(e){let t=this.chunker.chunk(e);We.log(`DC#${this.connectionId} Try to send ${t.length} chunks...`);for(let i of t)this.send(i,!0)}},hm=class extends Ec{_handleDataMessage({data:e}){super.emit("data",e)}_send(e,t){this._bufferedSend(e)}constructor(...e){super(...e),this.serialization=Gf.None}},um=class extends Ec{_handleDataMessage({data:e}){let t=this.parse(this.decoder.decode(e)),i=t.__peerData;if(i&&i.type==="close"){this.close();return}this.emit("data",t)}_send(e,t){let i=this.encoder.encode(this.stringify(e));if(i.byteLength>=Si.chunkedMTU){this.emitError(xm.MessageToBig,"Message too big for JSON channel");return}this._bufferedSend(i)}constructor(...e){super(...e),this.serialization=Gf.JSON,this.encoder=new TextEncoder,this.decoder=new TextDecoder,this.stringify=JSON.stringify,this.parse=JSON.parse}};var mm,Sc=class Sc extends Ff{get id(){return this._id}get options(){return this._options}get open(){return this._open}get socket(){return this._socket}get connections(){let e=Object.create(null);for(let[t,i]of this._connections)e[t]=i;return e}get destroyed(){return this._destroyed}get disconnected(){return this._disconnected}constructor(e,t){super(),this._serializers={raw:hm,json:um,binary:_c,"binary-utf8":_c,default:_c},this._id=null,this._lastServerId=null,this._destroyed=!1,this._disconnected=!1,this._open=!1,this._connections=new Map,this._lostMessages=new Map;let i;if(e&&e.constructor==Object?t=e:e&&(i=e.toString()),t={debug:0,host:Si.CLOUD_HOST,port:Si.CLOUD_PORT,path:"/",key:Sc.DEFAULT_KEY,token:Si.randomToken(),config:Si.defaultConfig,referrerPolicy:"strict-origin-when-cross-origin",serializers:{},...t},this._options=t,this._serializers={...this._serializers,...this.options.serializers},this._options.host==="/"&&(this._options.host=window.location.hostname),this._options.path&&(this._options.path[0]!=="/"&&(this._options.path="/"+this._options.path),this._options.path[this._options.path.length-1]!=="/"&&(this._options.path+="/")),this._options.secure===void 0&&this._options.host!==Si.CLOUD_HOST?this._options.secure=Si.isSecure():this._options.host==Si.CLOUD_HOST&&(this._options.secure=!0),this._options.logFunction&&We.setLogFunction(this._options.logFunction),We.logLevel=this._options.debug||0,this._api=new cm(t),this._socket=this._createServerConnection(),!Si.supports.audioVideo&&!Si.supports.data){this._delayedAbort(Sn.BrowserIncompatible,"The current browser does not support WebRTC");return}if(i&&!Si.validateId(i)){this._delayedAbort(Sn.InvalidID,`ID "${i}" is invalid`);return}i?this._initialize(i):this._api.retrieveId().then(s=>this._initialize(s)).catch(s=>this._abort(Sn.ServerError,s))}_createServerConnection(){let e=new am(this._options.secure,this._options.host,this._options.port,this._options.path,this._options.key,this._options.pingInterval);return e.on(vr.Message,t=>{this._handleMessage(t)}),e.on(vr.Error,t=>{this._abort(Sn.SocketError,t)}),e.on(vr.Disconnected,()=>{this.disconnected||(this.emitError(Sn.Network,"Lost connection to server."),this.disconnect())}),e.on(vr.Close,()=>{this.disconnected||this._abort(Sn.SocketClosed,"Underlying socket is already closed.")}),e}_initialize(e){this._id=e,this.socket.start(e,this._options.token)}_handleMessage(e){let t=e.type,i=e.payload,s=e.src;switch(t){case ni.Open:this._lastServerId=this.id,this._open=!0,this.emit("open",this.id);break;case ni.Error:this._abort(Sn.ServerError,i.msg);break;case ni.IdTaken:this._abort(Sn.UnavailableID,`ID "${this.id}" is taken`);break;case ni.InvalidKey:this._abort(Sn.InvalidKey,`API KEY "${this._options.key}" is invalid`);break;case ni.Leave:We.log(`Received leave message from ${s}`),this._cleanupPeer(s),this._connections.delete(s);break;case ni.Expire:this.emitError(Sn.PeerUnavailable,`Could not connect to peer ${s}`);break;case ni.Offer:{let r=i.connectionId,o=this.getConnection(s,r);if(o&&(o.close(),We.warn(`Offer received for existing Connection ID:${r}`)),i.type===yr.Media){let l=new Bf(s,this,{connectionId:r,_payload:i,metadata:i.metadata});o=l,this._addConnection(s,o),this.emit("call",l)}else if(i.type===yr.Data){let l=new this._serializers[i.serialization](s,this,{connectionId:r,_payload:i,metadata:i.metadata,label:i.label,serialization:i.serialization,reliable:i.reliable});o=l,this._addConnection(s,o),this.emit("connection",l)}else{We.warn(`Received malformed connection type:${i.type}`);return}let a=this._getMessages(r);for(let l of a)o.handleMessage(l);break}default:{if(!i){We.warn(`You received a malformed message from ${s} of type ${t}`);return}let r=i.connectionId,o=this.getConnection(s,r);o&&o.peerConnection?o.handleMessage(e):r?this._storeMessage(r,e):We.warn("You received an unrecognized message:",e);break}}}_storeMessage(e,t){this._lostMessages.has(e)||this._lostMessages.set(e,[]),this._lostMessages.get(e).push(t)}_getMessages(e){let t=this._lostMessages.get(e);return t?(this._lostMessages.delete(e),t):[]}connect(e,t={}){if(t={serialization:"default",...t},this.disconnected){We.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect, or call reconnect on this peer if you believe its ID to still be available."),this.emitError(Sn.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}let i=new this._serializers[t.serialization](e,this,t);return this._addConnection(e,i),i}call(e,t,i={}){if(this.disconnected){We.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect."),this.emitError(Sn.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}if(!t){We.error("To call a peer, you must provide a stream from your browser's `getUserMedia`.");return}let s=new Bf(e,this,{...i,_stream:t});return this._addConnection(e,s),s}_addConnection(e,t){We.log(`add connection ${t.type}:${t.connectionId} to peerId:${e}`),this._connections.has(e)||this._connections.set(e,[]),this._connections.get(e).push(t)}_removeConnection(e){let t=this._connections.get(e.peer);if(t){let i=t.indexOf(e);i!==-1&&t.splice(i,1)}this._lostMessages.delete(e.connectionId)}getConnection(e,t){let i=this._connections.get(e);if(!i)return null;for(let s of i)if(s.connectionId===t)return s;return null}_delayedAbort(e,t){setTimeout(()=>{this._abort(e,t)},0)}_abort(e,t){We.error("Aborting!"),this.emitError(e,t),this._lastServerId?this.disconnect():this.destroy()}destroy(){this.destroyed||(We.log(`Destroy peer with ID:${this.id}`),this.disconnect(),this._cleanup(),this._destroyed=!0,this.emit("close"))}_cleanup(){for(let e of this._connections.keys())this._cleanupPeer(e),this._connections.delete(e);this.socket.removeAllListeners()}_cleanupPeer(e){let t=this._connections.get(e);if(t)for(let i of t)i.close()}disconnect(){if(this.disconnected)return;let e=this.id;We.log(`Disconnect peer with ID:${e}`),this._disconnected=!0,this._open=!1,this.socket.close(),this._lastServerId=e,this._id=null,this.emit("disconnected",e)}reconnect(){if(this.disconnected&&!this.destroyed)We.log(`Attempting reconnection to server with ID ${this._lastServerId}`),this._disconnected=!1,this._initialize(this._lastServerId);else{if(this.destroyed)throw new Error("This peer cannot reconnect to the server. It has already been destroyed.");if(!this.disconnected&&!this.open)We.error("In a hurry? We're still trying to make the initial connection!");else throw new Error(`Peer ${this.id} cannot reconnect because it is not disconnected from the server!`)}}listAllPeers(e=t=>{}){this._api.listAllPeers().then(t=>e(t)).catch(t=>this._abort(Sn.ServerError,t))}};mm=new WeakMap,Za(Sc,mm,Sc.DEFAULT_KEY="peerjs");var Tc=Sc;var x={scene:null,camera:null,renderer:null,time:0,hour:10,night:0,player:null,vehicles:[],peds:[],buildingMeshes:[],money:0,crime:0,wanted:0,lostTimer:0,progress:0,mission:null,noises:[],shake:0,started:!1,paused:!1,uiOpen:!1,pointScale:{value:600},plane:null,quality:"alta",helis:[],lastSeen:null,nearRob:null};function Gt(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new Ot;l.morphTargetsRelative=a;let c=0;for(let h=0;h<n.length;++h){let u=n[h],f=0,d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in u.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(u.attributes[m]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in u.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[m].length!==n[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(u.morphAttributes[m]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=u.index.count;else if(u.attributes.position!==void 0)m=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(t){let h=0,u=[];for(let f=0;f<n.length;++f){let d=n[f].index;for(let m=0;m<d.count;++m)u.push(d.getX(m)+h);h+=n[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=ky(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let _=0;_<o[h].length;++_)d.push(o[h][_][f]);let m=ky(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}}return l}function ky(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new hn(o,t,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let f=0,d=h.count;f<d;f++)for(let m=0;m<t;m++){let _=h.getComponent(f,m);a.setComponent(f+u,m,_)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}function By(n,e=Math.PI/3){let t=n.index?n.toNonIndexed():n,i=t.attributes.position,s=i.count,r;if(i.isBufferAttribute===!0&&i.itemSize===3&&i.normalized===!1)r=i.array;else{r=new Float64Array(s*3);for(let y=0;y<s;y++)r[3*y+0]=i.getX(y),r[3*y+1]=i.getY(y),r[3*y+2]=i.getZ(y)}let o=Math.cos(e),a=(1+1e-10)*100,l=s/3,c=new Float64Array(l*3);for(let y=0;y<l;y++){let S=9*y,E=r[S+0],M=r[S+1],T=r[S+2],C=r[S+3],A=r[S+4],L=r[S+5],N=r[S+6],F=r[S+7],D=r[S+8],B=N-C,W=F-A,k=D-L,j=E-C,H=M-A,$=T-L,te=W*$-k*H,be=k*j-B*$,ze=B*H-W*j,Z=1/(Math.sqrt(te*te+be*be+ze*ze)||1);c[3*y+0]=te*Z,c[3*y+1]=be*Z,c[3*y+2]=ze*Z}let h=new Int32Array(s),u=new Float64Array(s*3),f=1;for(;f<s*2;)f<<=1;let d=f-1,m=new Int32Array(f),_=0;for(let y=0;y<s;y++){let S=3*y,E=Math.trunc(r[S+0]*a),M=Math.trunc(r[S+1]*a),T=Math.trunc(r[S+2]*a),C=(Math.imul(E,73856093)^Math.imul(M,19349663)^Math.imul(T,83492791))&d;for(;;){let A=m[C];if(A===0){let N=3*_;u[N+0]=E,u[N+1]=M,u[N+2]=T,m[C]=_+1,h[y]=_++;break}let L=3*(A-1);if(u[L+0]===E&&u[L+1]===M&&u[L+2]===T){h[y]=A-1;break}C=C+1&d}}let g=new Int32Array(_+1);for(let y=0;y<s;y++)g[h[y]+1]++;for(let y=0;y<_;y++)g[y+1]+=g[y];let p=new Int32Array(s),v=g.slice(0,_);for(let y=0;y<l;y++){let S=3*y;p[v[h[S+0]]++]=y,p[v[h[S+1]]++]=y,p[v[h[S+2]]++]=y}let b=new Float32Array(s*3);for(let y=0;y<l;y++){let S=3*y,E=c[S+0],M=c[S+1],T=c[S+2];for(let C=0;C<3;C++){let A=S+C,L=h[A],N=0,F=0,D=0;for(let W=g[L],k=g[L+1];W<k;W++){let j=3*p[W],H=c[j+0],$=c[j+1],te=c[j+2];E*H+M*$+T*te>o&&(N+=H,F+=$,D+=te)}let B=1/(Math.sqrt(N*N+F*F+D*D)||1);b[3*A+0]=N*B,b[3*A+1]=F*B,b[3*A+2]=D*B}}return t.setAttribute("normal",new hn(b,3,!1)),t}var nt=(n,e,t)=>n<e?e:n>t?t:n,ho=(n,e,t)=>n+(e-n)*t,he=(n,e)=>n+Math.random()*(e-n);var si=n=>n[Math.floor(Math.random()*n.length)];function on(n){return isFinite(n)?(n=(n+Math.PI)%(Math.PI*2),n<0&&(n+=Math.PI*2),n-Math.PI):0}function Hy(n){return function(){n|=0,n=n+1831565813|0;let e=Math.imul(n^n>>>15,1|n);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function vm(n,e,t){let i=nt((t-n)/(e-n),0,1);return i*i*(3-2*i)}var mn=n=>"$"+Math.floor(n).toLocaleString("en-US");var Gy=new Map;function Rt(n,e={}){let t=n+"|"+JSON.stringify(e),i=Gy.get(t);return i||(i=new Te({color:n,roughness:.75,...e}),Gy.set(t,i)),i}var Mm=new Map,qf={tex:null,k:1};function Em(n){let e=Mm.get(n);return e||(e=new la({color:n,metalness:.4,roughness:.32,clearcoat:1,clearcoatRoughness:.04,envMap:qf.tex,envMapIntensity:qf.k}),Mm.set(n,e)),e}function Wy(n,e){qf.tex=n,qf.k=e;for(let t of Mm.values())t.envMap=n,t.envMapIntensity=e;Mr.envMap=n,Mr.envMapIntensity=e*1.4}var Xy=new Te({color:1710618,roughness:1}),Mr=new la({color:791580,metalness:.6,roughness:.05,transparent:!0,opacity:.62}),qy=new Te({color:1776671,roughness:.85}),aI=new Te({color:328965,roughness:.6}),Sm=new Te({color:14278114,metalness:1,roughness:.18}),Fw=new Te({color:16777215,emissive:15267071,emissiveIntensity:2.2}),Yf=new Te({color:1381653,roughness:.95}),bm=new Te({color:13159632,metalness:1,roughness:.25}),Ma=new Te({color:16777215,emissive:16774877,emissiveIntensity:.6}),Sa=new Te({color:5570560,emissive:16715792,emissiveIntensity:.8}),Yy=new Te({color:8912896,emissive:16719904,emissiveIntensity:3}),kw=new Te({color:13637656,roughness:.4,metalness:.3}),Bw=new Te({color:5593180,roughness:.35,metalness:.9}),Hw=(()=>{let n=document.createElement("canvas");n.width=256,n.height=64;let e=n.getContext("2d");e.fillStyle="#f4f4f0",e.fillRect(0,0,256,64),e.fillStyle="#1d4fa0",e.fillRect(0,0,256,14),e.fillStyle="#fff",e.font="bold 11px Arial",e.textAlign="center",e.fillText("PUNTA CANA \xB7 R.D.",128,11),e.fillStyle="#111",e.font="bold 40px Arial",e.fillText("A"+(1e5+Math.floor(Math.random()*899999)),128,56),e.strokeStyle="#333",e.lineWidth=4,e.strokeRect(2,2,252,60);let t=new qi(n);return t.colorSpace=nn,t.anisotropy=4,new Te({map:t,roughness:.45})})(),Rc=new Te({color:855311,roughness:.55,metalness:.2}),$f=new Te({color:3342336,emissive:16711680,emissiveIntensity:0}),Zf=new Te({color:51,emissive:17663,emissiveIntensity:0}),Vy=new Te({color:2236962,roughness:.9}),Gw=new ot(.07,.07,.18,10).rotateX(Math.PI/2),Vw=new Ae(.16,.1,.2),Tm={super:{pts:[[-2.3,.32],[-2.35,.72],[-2.12,.92],[-1.1,1],[-.45,1.17],[.3,1.15],[1.25,.8],[2.15,.6],[2.35,.44],[2.28,.32]],win:[[-.95,.88],[.95,.87],[.3,1.12],[-.45,1.14]],wind:[[.32,1.14],[1.23,.81]],rear:[[-1.08,1],[-.47,1.16]],wheelR:.36,wf:1.45,wr:-1.45,head:[2.25,.55],tail:[-2.33,.75]},wedge:{pts:[[-2.3,.32],[-2.35,.8],[-2,.95],[-.9,1.02],[-.3,1.12],[.2,1.1],[1.4,.72],[2.35,.5],[2.4,.35],[2.3,.3]],win:[[-.8,.84],[1.05,.8],[.2,1.07],[-.3,1.09]],wind:[[.22,1.11],[1.38,.73]],rear:[[-.88,1.02],[-.32,1.12]],wheelR:.37,wf:1.5,wr:-1.42,head:[2.3,.45],tail:[-2.33,.82]},gt:{pts:[[-2.35,.34],[-2.4,.75],[-2.2,.95],[-1.3,1.02],[-.6,1.22],[.25,1.22],[.95,.92],[2.25,.72],[2.42,.5],[2.35,.34]],win:[[-1.15,.9],[.8,.9],[.22,1.18],[-.58,1.19]],wind:[[.27,1.22],[.93,.93]],rear:[[-1.28,1.03],[-.62,1.22]],wheelR:.37,wf:1.5,wr:-1.5,head:[2.33,.62],tail:[-2.38,.8]},sedan:{pts:[[-2.25,.38],[-2.3,.85],[-2.1,1],[-1.35,1.05],[-.9,1.48],[.45,1.5],[1.15,1.05],[2.2,.95],[2.32,.6],[2.25,.38]],win:[[-1.25,1.08],[1.05,1.08],[.42,1.45],[-.85,1.45]],wind:[[.47,1.5],[1.13,1.06]],rear:[[-1.33,1.07],[-.92,1.48]],wheelR:.36,wf:1.4,wr:-1.4,head:[2.27,.82],tail:[-2.27,.9]},hyper:{pts:[[-2.3,.3],[-2.38,.7],[-2.2,.88],[-1.2,.98],[-.5,1.15],[.35,1.13],[1.3,.78],[2.2,.55],[2.42,.42],[2.35,.3]],win:[[-.9,.9],[1,.86],[.35,1.1],[-.5,1.12]],wind:[[.37,1.12],[1.28,.79]],rear:[[-1.18,.98],[-.52,1.14]],wheelR:.38,wf:1.5,wr:-1.5,head:[2.32,.52],tail:[-2.36,.72]},coupe:{pts:[[-2.15,.36],[-2.22,.7],[-2,.9],[-1.2,1.12],[-.35,1.3],[.3,1.28],[1,.95],[2.05,.78],[2.2,.52],[2.12,.36]],win:[[-1.05,.98],[.95,.96],[.28,1.24],[-.35,1.26]],wind:[[.32,1.28],[.98,.96]],rear:[[-1.2,1.1],[-.38,1.28]],wheelR:.36,wf:1.3,wr:-1.3,head:[2.12,.74],tail:[-2.18,.8]},muscle:{pts:[[-2.4,.38],[-2.45,.85],[-2.25,1],[-1.3,1.06],[-.55,1.36],[.25,1.36],[.95,1.02],[2.3,.95],[2.45,.62],[2.38,.38]],win:[[-1.15,1.04],[.85,1],[.22,1.32],[-.52,1.32]],wind:[[.27,1.36],[.93,1.03]],rear:[[-1.28,1.07],[-.57,1.36]],wheelR:.38,wf:1.5,wr:-1.5,head:[2.4,.84],tail:[-2.42,.9]},suv:{pts:[[-2.35,.5],[-2.4,1.15],[-2.3,1.85],[-1.9,1.92],[.4,1.94],[.95,1.4],[2.2,1.28],[2.4,.95],[2.35,.5]],win:[[-2,1.3],[.9,1.3],[.38,1.86],[-1.95,1.86]],wind:[[.42,1.92],[.95,1.42]],rear:[[-2.36,1.32],[-2.3,1.82]],wheelR:.46,wf:1.55,wr:-1.55,head:[2.37,1.12],tail:[-2.38,1.35]},fastback:{pts:[[-2.4,.36],[-2.45,.78],[-2.3,.98],[-1.6,1.06],[-.5,1.42],[.45,1.44],[1.25,.98],[2.3,.82],[2.45,.55],[2.38,.36]],win:[[-1.45,1.06],[1.15,1.02],[.42,1.39],[-.5,1.37]],wind:[[.47,1.43],[1.23,1]],rear:[[-1.58,1.07],[-.52,1.41]],wheelR:.37,wf:1.5,wr:-1.5,head:[2.38,.74],tail:[-2.42,.85]},mid:{pts:[[-2.25,.3],[-2.32,.78],[-2.1,.94],[-1,1],[-.35,1.16],[.45,1.12],[1.45,.66],[2.3,.46],[2.38,.34],[2.3,.28]],win:[[-.75,.9],[1.15,.78],[.45,1.08],[-.35,1.12]],wind:[[.47,1.1],[1.43,.67]],rear:[[-.98,1],[-.37,1.14]],wheelR:.37,wf:1.5,wr:-1.45,head:[2.28,.47],tail:[-2.3,.8]},jeep:{pts:[[-2.15,.55],[-2.2,1.25],[-2.1,1.38],[-.9,1.38],[-.75,1.95],[.35,1.97],[.55,1.42],[2.05,1.32],[2.2,1],[2.15,.55]],win:[[-.7,1.45],[.5,1.45],[.33,1.9],[-.7,1.9]],wind:[[.37,1.96],[.56,1.44]],rear:null,wheelR:.48,wf:1.4,wr:-1.4,head:[2.15,1.15],tail:[-2.17,1.1]},pickup:{pts:[[-2.7,.55],[-2.75,1.2],[-.75,1.2],[-.7,1.9],[.55,1.92],[1.15,1.35],[2.6,1.25],[2.72,.9],[2.65,.55]],win:[[-.6,1.38],[1,1.38],[.52,1.86],[-.62,1.86]],wind:[[.57,1.93],[1.13,1.37]],rear:null,wheelR:.45,wf:1.75,wr:-1.75,head:[2.67,1.05],tail:[-2.73,1]}},uo={ferrino:{name:"Ferrino Rosso F8",profile:"super",color:13111342,maxSpeed:82,accel:21,brake:32,grip:9,steer:.5,hp:900,W:2},lambora:{name:"Lambora Toro V12",profile:"wedge",color:16106496,maxSpeed:88,accel:22,brake:34,grip:9.5,steer:.48,hp:900,W:2.05},aston:{name:"Aston Marlin DBX-11",profile:"gt",color:1006148,maxSpeed:78,accel:19,brake:30,grip:8.5,steer:.5,hp:1e3,W:1.95},tacona:{name:"Tacona 4x4",profile:"pickup",color:14278114,maxSpeed:54,accel:12,brake:24,grip:7,steer:.55,hp:1500,W:2},sedan:{name:"Sed\xE1n Caribe",profile:"sedan",color:null,maxSpeed:50,accel:11,brake:24,grip:7.5,steer:.55,hp:800,W:1.85},taxi:{name:"Taxi Tur\xEDstico",profile:"sedan",color:15909376,maxSpeed:50,accel:11,brake:24,grip:7.5,steer:.55,hp:800,W:1.85,taxi:!0},police:{name:"Patrulla",profile:"sedan",color:16054008,maxSpeed:86,accel:21,brake:34,grip:9.5,steer:.55,hp:1200,W:1.9,police:!0},policeSuv:{name:"Patrulla SWAT",profile:"suv",color:1382429,maxSpeed:78,accel:20,brake:32,grip:9,steer:.55,hp:2200,W:2.05,police:!0},veloce:{name:"Bugatta Veloce",profile:"hyper",color:1323115,maxSpeed:105,accel:26,brake:40,grip:10.5,steer:.46,hp:950,W:2.08},porsa:{name:"Porsa Carrera 9T",profile:"coupe",color:12567495,maxSpeed:87,accel:24,brake:38,grip:10.5,steer:.53,hp:900,W:1.9},mustango:{name:"Mustango GT500",profile:"muscle",color:2060241,maxSpeed:81,accel:21,brake:30,grip:7.6,steer:.5,hp:1150,W:1.98},rango:{name:"Rango Royal",profile:"suv",color:2237480,maxSpeed:62,accel:15,brake:26,grip:7.5,steer:.52,hp:1700,W:2.05},volta:{name:"Volta Model E (el\xE9ctrico)",profile:"fastback",color:15659250,maxSpeed:74,accel:28,brake:34,grip:9,steer:.52,hp:950,W:1.98,ev:!0},mclara:{name:"McLara 720X",profile:"mid",color:16742912,maxSpeed:96,accel:25,brake:40,grip:10.5,steer:.48,hp:900,W:2.02},moto:{name:"Moto Yamaja R6",bike:!0,color:1720255,maxSpeed:80,accel:26,brake:30,grip:8.5,steer:.62,hp:450,W:.9,L:2.1,wheelR:.32},jeep:{name:"Jeep Militar Coyote",profile:"jeep",color:4936480,maxSpeed:64,accel:16,brake:28,grip:8.2,steer:.55,hp:2600,W:2.1,military:!0},tanque:{name:"Tanque Rinoceronte",tank:!0,color:4936480,maxSpeed:24,accel:8,brake:22,grip:16,steer:.9,hp:9e3,W:3.6,L:7.4,wheelR:.42},plane:{name:"Avioneta Cessa 172",plane:!0,hp:700,thrust:9.5,stall:20,maxSpeed:60},lancha:{name:"Lancha Caribe 32",boat:!0,color:16777215,maxSpeed:38,accel:9,brake:10,grip:2.2,steer:.9,hp:900,L:7.2,W:2.6,draft:.25},jetski:{name:"Moto Acu\xE1tica",boat:!0,color:16726832,maxSpeed:31,accel:13,brake:12,grip:3.2,steer:1.35,hp:400,L:3.2,W:1.2,draft:.12}};for(let n in uo){let e=uo[n];if(e.plane||e.boat||e.tank||e.bike)continue;let t=Tm[e.profile],i=t.pts.map(s=>s[0]);e.L=Math.max(...i)-Math.min(...i),e.wheelR=t.wheelR}var Ww=[2832981,9051164,14606046,1907997,5991283,3104058,10254908,3829413],ym=new Map;function Xw(n,e){let t=n+e;if(ym.has(t))return ym.get(t);let i=Tm[n],s=new Kn;s.moveTo(i.pts[0][0],i.pts[0][1]),s.splineThru(i.pts.slice(1).map(ae=>new oe(ae[0],ae[1])));let r=i.pts[i.pts.length-1][1],o=i.wheelR+.2;s.lineTo(i.wf+o,r),s.absarc(i.wf,r,o,0,Math.PI,!1),s.lineTo(i.wr+o,r),s.absarc(i.wr,r,o,0,Math.PI,!1),s.closePath();let a=.13,l=e-a*2,c=new cs(s,{depth:l,bevelEnabled:!0,bevelThickness:a,bevelSize:.09,bevelSegments:4,curveSegments:8});c.translate(0,0,-l/2),c.rotateY(-Math.PI/2);let h=i.pts.map(ae=>ae[0]),u=Math.max(...h),f=Math.min(...h),d=Math.min(...i.win.map(ae=>ae[1]))-.05,m=(ae,Ue)=>{let U=1;ae>d&&(U-=Math.min(.2,(ae-d)*.38));let mt=Ue>0?Ue-(u-.75):f+.75-Ue;return mt>0&&(U-=Math.pow(Math.min(1,mt/.75),2)*.14),ae<.55&&(U-=(.55-ae)*.06),U},_=ae=>{let Ue=ae.attributes.position;for(let U=0;U<Ue.count;U++)Ue.setX(U,Ue.getX(U)*m(Ue.getY(U),Ue.getZ(U)));return ae};_(c),c.deleteAttribute("normal"),c=By(c,.6);let g=new Kn;g.moveTo(i.win[0][0],i.win[0][1]);for(let ae=1;ae<i.win.length;ae++)g.lineTo(i.win[ae][0],i.win[ae][1]);g.closePath();let p=new cs(g,{depth:e+.02,bevelEnabled:!1});p.translate(0,0,-(e+.02)/2),p.rotateY(-Math.PI/2),_(p);let v=[p],b=(ae,Ue)=>{let U=Ue[0]-ae[0],mt=Ue[1]-ae[1],$e=Math.hypot(U,mt),Mt=new Ae(e-.28,.03,$e).toNonIndexed(),ue=new ct().makeRotationX(-Math.atan2(mt,U)),Ft=U/$e,qe=-mt/$e;return ue.setPosition(0,(ae[1]+Ue[1])/2+Ft*.1,(ae[0]+Ue[0])/2+qe*.1),Mt.applyMatrix4(ue),_(Mt)};v.push(b(i.wind[0],i.wind[1])),i.rear&&v.push(b(i.rear[0],i.rear[1]));let y=Gt(v.map(ae=>ae.index?ae.toNonIndexed():ae));y.computeVertexNormals();let S=(ae,Ue,U=.42)=>{let mt=m(Ue,ae),$e=(e/2-.36)*mt,Mt=ae>0?1:-1,ue=new Ae(U,.11,.14).toNonIndexed();ue.rotateY(-Mt*.35),ue.translate($e,Ue,ae-Mt*.02);let Ft=new Ae(U,.11,.14).toNonIndexed();return Ft.rotateY(Mt*.35),Ft.translate(-$e,Ue,ae-Mt*.02),Gt([ue,Ft])},E=S(i.head[0],i.head[1]),M=S(i.tail[0],i.tail[1]),T=i.wheelR,C=new Ul([[T*.66,-.15],[T*.93,-.16],[T*.99,-.13],[T,-.08],[T,.08],[T*.99,.13],[T*.93,.16],[T*.66,.15]].map(([ae,Ue])=>new oe(ae,Ue)),26).rotateZ(Math.PI/2),A=new ot(T*.66,T*.66,.28,20,1,!0).rotateZ(Math.PI/2),L=[];for(let ae of[-1,1]){let Ue=new Mi(T*.64,.025,6,22).rotateY(Math.PI/2);Ue.translate(ae*.135,0,0),L.push(Ue);let U=new ot(T*.14,T*.16,.06,10).rotateZ(Math.PI/2);U.translate(ae*.12,0,0),L.push(U);for(let mt=0;mt<5;mt++){let $e=new Ae(.05,T*.56,.075);$e.translate(0,T*.36,0),$e.rotateX(mt*Math.PI*2/5),$e.translate(ae*.12,0,0),L.push($e)}}let N=Gt([C.toNonIndexed(),A.toNonIndexed()]),F=Gt(L.map(ae=>ae.toNonIndexed())),D=Gt([N,F],!0),B=new ot(T*.52,T*.52,.04,18).rotateZ(Math.PI/2),W=new Ae(.1,T*.42,T*.3);W.translate(0,T*.36,T*.2);let k=["super","wedge","gt","hyper","coupe","muscle"].includes(n),j=(ae,Ue,U,mt,$e,Mt)=>new Ae(ae,Ue,U).translate(mt,$e,Mt).toNonIndexed(),H=i.pts[0][1],$=[j(e*(k?.62:.5),k?.16:.24,.1,0,r+(k?.12:.3),u-.02),j(e*.82,.16,.18,0,H+.08,f+.04)];k&&$.push(j(e*.8,.04,.3,0,r-.02,u-.12),j(e*.7,.08,.35,0,r,f+.2)),(n==="wedge"||n==="super"||n==="hyper")&&$.push(j(e-.2,.05,.35,0,1.02,-2.1)),n==="muscle"&&$.push(j(e-.3,.04,.22,0,1.1,f+.2));let te=i.wf-i.wr-o*2-.1;for(let ae of[-1,1])$.push(j(.05,.12,te,ae*(e/2*m(r+.06,0)+.005),r+.06,(i.wf+i.wr)/2));let be=Gt($),ze=Gt([j(.46,.12,.02,0,r+.3,u+.03),j(.46,.12,.02,0,r+.38,f-.03)]),Z=Math.max(...i.win.map(ae=>ae[1])),me=r+.08,Ce=e*.22,Ne=[],xe=(i.win[0][0]+i.win[2][0])/2-.1;for(let ae of[-1,1])Ne.push(j(.5,.18,.55,ae*Ce,me+.2,xe),j(.5,.62,.14,ae*Ce,me+.5,xe-.3));!k&&i.win[0][0]<-1&&Ne.push(j(e*.72,.5,.14,0,me+.45,i.win[0][0]+.45),j(e*.72,.16,.5,0,me+.2,i.win[0][0]+.7));let Oe=i.wind[1][0]-.25;Ne.push(j(e*.8,.22,.45,0,d-.12,Oe));let Dt=new Mi(.17,.025,6,16).rotateX(-.45).translate(Ce,d-.05,Oe-.32).toNonIndexed(),Qe=Gt(Ne.concat([Dt])),ft=[],dt=i.wf-o-.15,ie=i.wr+o+.15,de=k?[dt,(dt+ie)/2-.35]:[dt,(dt+ie)/2,ie+.1];for(let ae of de)for(let Ue of[-1,1])for(let U=r+.12;U<d-.02;U+=.12)ft.push(j(.012,.125,.018,Ue*(e/2*m(U+.06,ae)+.004),U+.06,ae));let pe=[];for(let ae=0;ae<de.length-1;ae++)for(let Ue of[-1,1]){let U=de[ae]-.28,mt=d-.14;pe.push(j(.025,.035,.18,Ue*(e/2*m(mt,U)+.012),mt,U))}let Le=Gt(ft),Me=Gt(pe),at=[];for(let ae of[-1,1]){let Ue=i.head[0]-.03,U=i.head[1]+.085,mt=m(U,Ue),$e=new Ae(.46,.022,.05).toNonIndexed();$e.rotateY(-ae*.35),$e.translate(ae*(e/2-.38)*mt,U,Ue),at.push($e)}let Be=Gt(at),pt={body:c,glass:y,heads:E,tails:M,wheel:D,disc:B,caliper:W,shapeF:m,front:u,rear:f,by:r,ar:o,trim:be,plates:ze,sporty:k,interior:Qe,seams:Le,handleG:Me,drl:Be,belt:d,winTop:Z,sx:Ce,zSeat:xe};return ym.set(t,pt),pt}var Ui={},$y=n=>n.index?n.toNonIndexed():n,Vf=n=>Gt(n.map($y));function qw(n,e){let t=e??n.color,i=new Tt,s=new Tt;if(i.add(s),!Ui.hull){let _=new Kn;_.moveTo(-3.6,.55),_.lineTo(-3.75,1.15),_.lineTo(-3.3,1.6),_.lineTo(2.6,1.62),_.lineTo(3.75,1.05),_.lineTo(3.3,.55),_.closePath();let g=new cs(_,{depth:2.5,bevelEnabled:!0,bevelThickness:.06,bevelSize:.05,bevelSegments:1});g.translate(0,0,-1.25),g.rotateY(-Math.PI/2);let p=new Ae(3.6,.08,7.3).translate(0,1.32,0),v=new Kn;v.moveTo(-1.9,-1.2),v.lineTo(1,-1.35),v.lineTo(2,-.6),v.lineTo(2,.6),v.lineTo(1,1.35),v.lineTo(-1.9,1.2),v.closePath();let b=new cs(v,{depth:.85,bevelEnabled:!0,bevelThickness:.08,bevelSize:.08,bevelSegments:1});b.rotateX(-Math.PI/2),b.rotateY(-Math.PI/2);let y=new ot(.42,.45,.22,14).translate(-.4,1,-.5),S=new ot(.05,.05,1.1,6).rotateX(Math.PI/2).translate(-.4,1.3,.1),E=new Ae(2,.4,.9).translate(0,.45,-2.2),M=Vf([b,y,E]),T=Vf([new ot(.11,.13,4.8,12).rotateX(Math.PI/2).translate(0,0,2.4),new ot(.2,.2,.7,12).rotateX(Math.PI/2).translate(0,0,2.9),new ot(.16,.14,.4,12).rotateX(Math.PI/2).translate(0,0,4.85),new Ae(.7,.55,.6).translate(0,0,.1)]),C=new Kn;C.moveTo(-3.2,.12),C.lineTo(3.2,.12),C.absarc(3.2,.62,.5,-Math.PI/2,Math.PI/2,!1),C.lineTo(-3.2,1.12),C.absarc(-3.2,.62,.5,Math.PI/2,Math.PI*1.5,!1);let A=new cs(C,{depth:.62,bevelEnabled:!1,curveSegments:8});A.translate(0,0,-.31),A.rotateY(-Math.PI/2);let L=[];for(let N=0;N<7;N++)L.push(new ot(.36,.36,.66,12).rotateZ(Math.PI/2).translate(0,.5,-2.7+N*.9));Ui.hull=Vf([g,p]),Ui.turret=M,Ui.barrel=T,Ui.track=$y(A),Ui.mg=S,Ui.wheels=Vf(L)}let r=new Te({color:t,roughness:.82,metalness:.25,map:Yw()}),o=new q(Ui.hull,r);o.castShadow=o.receiveShadow=!0,s.add(o);let a=Rt(1842202,{roughness:.95}),l=Rt(2830117,{roughness:.8,metalness:.3});for(let _ of[-1,1]){let g=new q(Ui.track,a);g.position.x=_*1.48,g.castShadow=!0,s.add(g);let p=new q(Ui.wheels,l);p.position.x=_*1.5,s.add(p)}let c=new Tt;c.position.set(0,1.62,-.3),s.add(c);let h=new q(Ui.turret,r);h.castShadow=!0,c.add(h),c.add(new q(Ui.mg,Rc));let u=new Tt;u.position.set(0,.45,1.6),c.add(u);let f=new q(Ui.barrel,r);f.castShadow=!0,u.add(f);let d=new q(new Ae(.3,.14,.08),Ma);d.position.set(1.2,1.25,3.62),s.add(d);let m=d.clone();return m.position.x=-1.2,s.add(m),{root:i,body:s,bodyMesh:o,wheels:[],color:t,tails:null,turret:c,barrel:u}}var _r=null;function Yw(){if(_r)return _r;let n=document.createElement("canvas");n.width=n.height=256;let e=n.getContext("2d");e.fillStyle="#ffffff",e.fillRect(0,0,256,256);let t=["#c9c5a8","#8f8a6a","#6d6a52","#e0dcc2"];for(let i=0;i<70;i++){e.fillStyle=t[i%4],e.beginPath();let s=Math.random()*256,r=Math.random()*256,o=10+Math.random()*26;for(let a=0;a<7;a++){let l=a/7*Math.PI*2,c=o*(.6+Math.random()*.6);e.lineTo(s+Math.cos(l)*c,r+Math.sin(l)*c)}e.fill()}return _r=new qi(n),_r.wrapS=_r.wrapT=Zn,_r.colorSpace=nn,_r.repeat.set(.25,.25),_r}function jf(n,e){if(n.tank)return qw(n,e);if(n.bike)return $w(n,e);let t=Tm[n.profile],i=n.W,s=Xw(n.profile,i),r=e??n.color??si(Ww),o=new Tt,a=new Tt;o.add(a);let l=new q(s.body,n.military?Rt(r,{roughness:.85,metalness:.1}):Em(r));l.castShadow=!0,l.receiveShadow=!0,a.add(l);let c=new q(s.glass,Mr);a.add(c),a.add(new q(s.heads,Ma));let h=new q(s.tails,Sa);a.add(h);let u=s.sporty;a.add(new q(s.trim,Rc),new q(s.plates,Hw)),a.add(new q(s.interior,qy),new q(s.handleG,Sm),new q(s.drl,Fw));let f=new q(wm(n.police?1784427:si(Ky),si(Jy)),Qy);f.position.set(s.sx,s.by+.32,s.zSeat-.05),f.visible=!1,a.add(f);let d=Math.max(...t.pts.map(v=>v[1]));if(n.police){let v=new Tt,b=new q(new Ae(.55,.14,.3),$f);b.position.x=.3;let y=new q(new Ae(.55,.14,.3),Zf);y.position.x=-.3,v.add(b,y),v.position.set(0,d+.08,-.2),a.add(v);let S=n.profile==="suv",E=new q(new Ae(i+.02,.18,3),Rt(S?15921906:736657));E.position.set(0,S?1.05:.72,0),a.add(E)}if(n.taxi){let v=new q(new Ae(.7,.22,.3),Rt(16777215,{emissive:16771488,emissiveIntensity:.4}));v.position.set(0,d+.12,-.2),a.add(v);let b=new q(new Ae(i+.02,.12,3.6),Rt(1118481));b.position.set(0,.8,0),a.add(b)}if(n.military){let v=Rt(3884067,{roughness:.9}),b=new q(new Ae(i-.2,.62,1.25),v);b.position.set(0,1.72,-1.45),b.castShadow=!0,a.add(b);let y=new q(new ot(.42,.42,.24,18).rotateX(Math.PI/2),Yf);y.position.set(0,1.1,s.rear-.15),a.add(y);let S=new q(new Ae(i+.1,.2,.22),Rc);S.position.set(0,.62,s.front+.05),a.add(S);let E=new q(new Ws(.28,5),Rt(15921906));E.position.set(i/2+.01,1,.3),E.rotation.y=Math.PI/2,a.add(E);let M=E.clone();M.position.x=-i/2-.01,M.rotation.y=-Math.PI/2,a.add(M)}if(n.profile==="pickup"){let v=new q(new Ae(i-.25,.02,1.8),Vy);v.position.set(0,1.215,-1.75),a.add(v);let b=new q(new Ae(i-.1,.08,.08),Vy);b.position.set(0,1.55,-.85),a.add(b)}let m=s.rear,_=t.pts[0][1];for(let v of[-1,1]){let b=new q(Gw,bm);b.position.set(v*(i/2-.55),_+.12,m-.06),a.add(b);let y=t.wind[1][1]+.08,S=t.wind[1][0]-.15,E=new q(Vw,l.material);E.position.set(v*(i/2*s.shapeF(y,S)+.08),y,S),a.add(E)}let g=[],p=i/2-.12;for(let[v,b,y]of[[p,t.wf,!0],[-p,t.wf,!0],[p,t.wr,!1],[-p,t.wr,!1]]){let S=new Tt;S.position.set(v,t.wheelR,b);let E=new q(s.wheel,[Yf,bm]);if(E.castShadow=!0,S.add(E),o.add(S),u||n.police){let M=new q(s.disc,Bw);M.position.x=-Math.sign(v)*.02,S.add(M);let T=new q(s.caliper,u?kw:Rc);T.position.x=Math.sign(v)*.03,y||(T.rotation.x=Math.PI),S.add(T)}g.push({pivot:S,spin:E,front:y})}return{root:o,body:a,bodyMesh:l,wheels:g,color:r,tails:h,driver:f}}var _m=new Map;function wm(n,e,t=null){let i=n+"_"+e+"_"+t;if(_m.has(i))return _m.get(i);let s=[At(It.cyl(.19,.16,.5),n,0,.25,0,1,1,.7),At(It.sph(.2),n,0,.5,0,1.1,.4,.62),At(It.sph(.12),e,0,.72,.01,.95,1.12,1),At(It.hair(.128),1710618,0,.74,-.005,1,1.05,1.03),At(It.cap(.05,.32),n,.2,.4,.18,1,1,1,-1.1),At(It.cap(.05,.32),n,-.2,.4,.18,1,1,1,-1.1)];t&&s.push(At(It.cyl(.135,.135,.07),t,0,.83,0),At(It.box(),t,0,.81,.12,.2,.025,.13));let r=Gt(s);return _m.set(i,r),r}function $w(n,e){let t=e??n.color,i=new Tt,s=new Tt;i.add(s);let r=Em(t),o=n.wheelR,a=new Kn;a.moveTo(-.95,.62),a.lineTo(-.55,.78),a.lineTo(-.05,.82),a.lineTo(.35,.98),a.lineTo(.72,1.08),a.lineTo(.92,.92),a.lineTo(.88,.55),a.lineTo(.45,.38),a.lineTo(-.2,.36),a.lineTo(-.7,.5),a.closePath();let l=new cs(a,{depth:.36,bevelEnabled:!0,bevelThickness:.06,bevelSize:.05,bevelSegments:3});l.translate(0,0,-.18),l.rotateY(-Math.PI/2);let c=new q(l,r);c.castShadow=!0,s.add(c);let h=new q(new Ae(.28,.08,.6),qy);h.position.set(0,.84,-.45),s.add(h);let u=new q(new Ae(.2,.06,.08),Sa);u.position.set(0,.8,-1),s.add(u);let f=new q(new Ae(.18,.1,.06),Ma);f.position.set(0,.92,.95),s.add(f);let d=new q(new Ae(.3,.2,.02),Mr);d.position.set(0,1.12,.74),d.rotation.x=-.7,s.add(d);let m=new q(new ot(.02,.02,.62,6).rotateZ(Math.PI/2),Rc);m.position.set(0,1,.6),s.add(m);let _=new q(new ot(.03,.03,.75,6),Sm);_.position.set(0,.62,.83),_.rotation.x=.4,s.add(_);let g=new q(new Ae(.3,.3,.45),Rt(2763306,{metalness:.7,roughness:.4}));g.position.set(0,.42,.05),s.add(g);let p=new q(new ot(.05,.06,.5,8).rotateX(Math.PI/2-.3),Sm);p.position.set(.15,.55,-.8),s.add(p);let v=new Mi(o*.78,o*.22,8,20).rotateY(Math.PI/2),b=new ot(o*.6,o*.6,.06,14).rotateZ(Math.PI/2),y=[];for(let[E,M]of[[.78,!0],[-.72,!1]]){let T=new Tt;T.position.set(0,o,E);let C=new Tt,A=new q(v,Yf);A.castShadow=!0,C.add(A),C.add(new q(b,bm)),T.add(C),s.add(T),y.push({pivot:T,spin:C,front:M})}let S=Sr({shirt:2072201,pants:15326400,skin:9262372,hair:1118481,cap:16777215,female:!1,shorts:!1,shades:!0,chain:!0,shoe:16777215});return S.torso.rotation.x=.6,S.legL.rotation.x=S.legR.rotation.x=-1.2,S.kneeL.rotation.x=S.kneeR.rotation.x=1.7,S.armL.rotation.x=S.armR.rotation.x=-1.2,S.foreL.rotation.x=S.foreR.rotation.x=-.2,S.root.position.set(0,-.12,-.42),S.root.visible=!1,s.add(S.root),{root:i,body:s,bodyMesh:c,wheels:y,color:t,tails:u,rider:S.root,bike:!0}}function Jf(){let n=new Tt,e=new Tt;e.position.y=1.25,n.add(e);let t=Rt(16053492,{roughness:.4,metalness:.2}),i=Rt(13111342,{roughness:.4}),s=new q(new ot(.7,.3,7,14).rotateX(Math.PI/2),t);s.castShadow=!0,e.add(s);let r=new q(new ls(.35,.6,12).rotateX(Math.PI/2),Rt(3355443));r.position.z=3.75,e.add(r);let o=new q(new ot(.72,.5,3.5,14,1,!0).rotateX(Math.PI/2),i);o.position.set(0,-.05,.6),o.scale.set(1,.6,1),e.add(o);let a=new q(new _i(.62,14,10),Mr);a.scale.set(1,.75,1.7),a.position.set(0,.45,1.3),e.add(a);let l=new q(new Ae(11,.14,1.6),t);l.position.set(0,.85,.9),l.castShadow=!0,e.add(l);for(let _ of[-1,1]){let g=new q(new Ae(.6,.15,1.6),i);g.position.set(_*5.3,.85,.9),e.add(g);let p=new q(new Ae(.06,1.4,.12),t);p.position.set(_*1.6,.2,.9),p.rotation.z=_*.9,e.add(p)}let c=new q(new Ae(3.6,.1,1),t);c.position.set(0,.1,-3.2),e.add(c);let h=new q(new Ae(.1,1.5,1.1),i);h.position.set(0,.75,-3.25),h.rotation.x=-.3,e.add(h);let u=new Tt;u.position.z=4.05,e.add(u);let f=new q(new Ae(.14,2.2,.04),Rt(2236962));u.add(f);let d=new q(new Ws(1.1,20),new un({color:8947848,transparent:!0,opacity:.12,side:tn,depthWrite:!1}));u.add(d);let m=new ot(.25,.25,.15,12).rotateZ(Math.PI/2);for(let[_,g]of[[0,2.4],[1.1,-.2],[-1.1,-.2]]){let p=new q(m,Yf);p.position.set(_,-1,g),e.add(p);let v=new q(new Ae(.06,.6,.06),Rt(6710886));v.position.set(_*.8,-.7,g),e.add(v)}return{root:n,body:e,prop:u,bodyMesh:s}}function Zy(n=16777215){let e=new Tt,t=new Kn;t.moveTo(-5,.6),t.lineTo(-5,2),t.lineTo(4,2),t.lineTo(6.5,2.3),t.lineTo(5,.6),t.lineTo(-4.5,0),t.closePath();let i=new q(new cs(t,{depth:3,bevelEnabled:!1}).translate(0,0,-1.5).rotateY(-Math.PI/2),Rt(n,{roughness:.3}));i.castShadow=!0,e.add(i);let s=new q(new Ae(2.4,1.4,4),Rt(16777215,{roughness:.3}));s.position.set(0,2.7,-.5),e.add(s);let r=new q(new Ae(2.45,.5,3.6),Mr);r.position.set(0,2.9,-.4),e.add(r);let o=new q(new Ae(3.05,.2,9),Rt(745381));return o.position.set(0,1.6,.5),e.add(o),e}function Kf(){let n=new Tt,e=new Tt;n.add(e);let t=Rt(858922,{roughness:.4,metalness:.3}),i=Rt(15921906,{roughness:.4}),s=new q(new as(1.1,2.2,6,14).rotateX(Math.PI/2),t);s.scale.set(1,.95,1),s.castShadow=!0,e.add(s);let r=new q(new as(1.12,1.4,4,14).rotateX(Math.PI/2),i);r.scale.set(1,.35,1),r.position.set(0,-.15,-.2),e.add(r);let o=new q(new _i(1,14,10),Mr);o.scale.set(.95,.75,1),o.position.set(0,.2,1.3),e.add(o);let a=new q(new ot(.18,.4,4.6,10).rotateX(Math.PI/2),t);a.position.set(0,.35,-3.6),e.add(a);let l=new q(new Ae(.1,1.2,.8),t);l.position.set(0,.9,-5.7),e.add(l);let c=new q(new Ae(.05,1.4,.12),Rt(2236962));c.position.set(.18,.9,-5.7),e.add(c);for(let g of[-1,1]){let p=new q(new ot(.06,.06,3.4).rotateX(Math.PI/2),Rt(3355443));p.position.set(g*.9,-1.35,0),e.add(p);for(let v of[-.8,.8]){let b=new q(new Ae(.06,.5,.06),Rt(3355443));b.position.set(g*.85,-1.1,v),e.add(b)}}let h=new q(new ot(.12,.12,.5),Rt(2236962));h.position.y=1.2,e.add(h);let u=new Tt;u.position.y=1.45,e.add(u);for(let g=0;g<4;g++){let p=new q(new Ae(.3,.05,5.2),Rt(1710618));p.position.z=2.6;let v=new Tt;v.rotation.y=g*Math.PI/2,v.add(p),u.add(v)}let f=new q(new Ws(5.3,28).rotateX(-Math.PI/2),new un({color:2236962,transparent:!0,opacity:.12,depthWrite:!1}));u.add(f);let d=new q(new Ae(.25,.1,.25),$f);d.position.set(.5,-1,1.2),e.add(d);let m=new q(new Ae(.25,.1,.25),Zf);m.position.set(-.5,-1,1.2),e.add(m);let _=new q(new ls(6,40,20,1,!0).translate(0,-20,0),new un({color:16774864,transparent:!0,opacity:0,depthWrite:!1,blending:Qn,side:tn}));return _.position.set(0,-1.2,1.5),n.add(_),_.raycast=()=>{},f.raycast=()=>{},{root:n,body:e,rotor:u,bodyMesh:s,beam:_}}function Zw(n,e,t,i){let r=[],o=[];for(let h=0;h<=14;h++){let u=h/14,f=-n/2+u*n,d=e/2*(u<.55?1:Math.sqrt(Math.max(0,1-((u-.55)/.45)**2))),m=t+Math.max(0,u-.6)*.5,_=-i*(.75+.25*u)+Math.max(0,u-.8)*i*2.6;r.push(-d,m,f,-d*.82,_*.25,f,0,_,f,d*.82,_*.25,f,d,m,f)}for(let h=0;h<14;h++)for(let u=0;u<4;u++){let f=h*5+u,d=f+1,m=f+5,_=m+1;o.push(f,d,m,d,_,m)}o.push(0,2,1,0,4,2,2,4,3);let l=new Ot;l.setAttribute("position",new je(r,3)),l.setIndex(o);let c=l.toNonIndexed();return c.computeVertexNormals(),c}function jw(n,e,t){let i=new Kn,s=12,r=[];for(let a=0;a<=s;a++){let l=a/s,c=-n/2+l*n,h=e/2*(l<.55?1:Math.sqrt(Math.max(0,1-((l-.55)/.45)**2)));r.push([h,c])}i.moveTo(-r[0][0],r[0][1]);for(let[a,l]of r)i.lineTo(-a*.96,l);for(let a=r.length-1;a>=0;a--)i.lineTo(r[a][0]*.96,r[a][1]);let o=new Jr(i).rotateX(Math.PI/2);return o.translate(0,t-.02,0),o}var Wf={};function Qf(n,e){let t=new Tt,i=new Tt;t.add(i);let s=n.L+"_"+n.W,r=n.L<4,o=r?.45:.9,a=r?.35:.7;Wf[s]||(Wf[s]={hull:Zw(n.L,n.W,o,a),deck:jw(n.L,n.W,o)});let l=Em(e??n.color),c=new q(Wf[s].hull,l);c.castShadow=!0,i.add(c);let h=r?Rt(1777444,{roughness:.6}):Rt(14205856,{roughness:.8}),u=new q(Wf[s].deck,h);i.add(u);let f=Rt(r?1118481:745381,{roughness:.4}),d=Rt(1382428,{roughness:.5,metalness:.3}),m=Rt(16053492,{roughness:.35});if(r){let g=new q(new as(.42,1.2,4,10).rotateX(Math.PI/2),l);g.scale.set(1,.55,1),g.position.set(0,.55,.3),g.castShadow=!0,i.add(g);let p=new q(new as(.22,.9,4,8).rotateX(Math.PI/2),d);p.position.set(0,.82,-.45),i.add(p);let v=new q(new ot(.05,.07,.5),d);v.position.set(0,.95,.45),v.rotation.x=-.5,i.add(v);let b=new q(new ot(.03,.03,.8).rotateZ(Math.PI/2),d);b.position.set(0,1.18,.58),i.add(b);let y=new q(new ot(.12,.14,.3).rotateX(Math.PI/2),d);y.position.set(0,.15,-n.L/2),i.add(y);let S=new q(new Ae(n.W*.98,.08,n.L*.6),f);S.position.set(0,.32,.1),i.add(S)}else{let g=new q(new Ae(n.W*1.005,.14,n.L*.62),f);g.position.set(0,.55,-.6),i.add(g);let p=new q(new Ae(1.1,.9,.9),m);p.position.set(0,o+.45,.4),p.castShadow=!0,i.add(p);let v=new q(new Ae(1.6,.5,.05),Mr);v.position.set(0,o+1.1,.75),v.rotation.x=-.45,i.add(v);let b=new q(new Mi(.17,.025,6,16),d);b.position.set(.35,o+1,-.08),b.rotation.x=-.6,i.add(b);for(let T of[-.5,.5]){let C=new q(new Ae(.55,.5,.55),Rt(15658734,{roughness:.8}));C.position.set(T,o+.25,-.5),i.add(C)}let y=new q(new Ae(n.W*.85,.45,.8),Rt(2792847,{roughness:.8}));y.position.set(0,o+.22,-n.L/2+.9),i.add(y);let S=new q(new Ae(.5,.9,.55),d);S.position.set(0,o+.1,-n.L/2-.25),S.castShadow=!0,i.add(S);let E=new q(new Ae(.56,.3,.62),m);E.position.set(0,o+.6,-n.L/2-.25),i.add(E);let M=Rt(13620956,{metalness:.9,roughness:.25});for(let T of[-1,1]){let C=new q(new ot(.025,.025,n.L*.32).rotateX(Math.PI/2),M);C.position.set(T*n.W*.4,o+.35,n.L*.22),i.add(C)}}let _=Sr({shirt:2072201,pants:15326400,skin:9262372,hair:1118481,cap:16777215,female:!1,shorts:!1});return _.legL.rotation.x=_.legR.rotation.x=r?-1.3:-1.45,_.kneeL.rotation.x=_.kneeR.rotation.x=r?1.5:1.45,_.armL.rotation.x=_.armR.rotation.x=-.9,_.foreL.rotation.x=_.foreR.rotation.x=-.5,r?_.root.position.set(0,.05,-.35):_.root.position.set(.4,o-.45,-.55),_.root.visible=!1,i.add(_.root),{root:t,body:i,bodyMesh:c,wheels:[],rider:_.root,color:e}}var jy=new Ae(1,1,1),Jy=[9262372,13010498,14724201,6044193,15843965,4006416,10512186],Ky=[16777215,2792847,15167313,16032353,2508371,15320170,3835647,16711790,8599788,448160,16760331,14034984],Jw=[1914199,4014171,12759680,2236962,7041116,15858414,2837630],Kw=[1118481,2824975,4860951,9071162,2236962],Qw=[16711790,3835647,16760331,448160,15087942,8599788,16777215,1118481,16744209,46296],eR=[1118481,16777215,7031339,14034984,1914199],Qy=new Te({vertexColors:!0,roughness:.65}),Xf=new Fe;function At(n,e,t=0,i=0,s=0,r=1,o=1,a=1,l=0){let c=n.index?n.toNonIndexed():n.clone();c.deleteAttribute("uv");let h=new ct().compose(new I(t,i,s),new Mn().setFromEuler(new jn(l,0,0)),new I(r,o,a));c.applyMatrix4(h),Xf.setHex(e);let u=c.attributes.position.count,f=new Float32Array(u*3);for(let d=0;d<u;d++)f[d*3]=Xf.r,f[d*3+1]=Xf.g,f[d*3+2]=Xf.b;return c.setAttribute("color",new hn(f,3)),c}var It={cap:(n,e)=>new as(n,e,3,8),sph:n=>new _i(n,12,9),hair:n=>new _i(n,12,8,0,Math.PI*2,0,Math.PI*.55),cyl:(n,e,t)=>new ot(n,e,t,10),box:()=>jy};function wc(n,e,t,i,s){let r=new Tt;r.position.set(t,i,s),e.add(r);let o=new q(Gt(n),Qy);return o.castShadow=!0,r.add(o),r.userData.mesh=o,r}function Sr(n={}){let e=n.skin??si(Jy),t=n.hair??si(Kw),i=n.female??Math.random()<.45,s=n.swim,r=n.swimCol??si(Qw),o=s?e:n.shirt??si(Ky),a=s==="m"?r:s?e:n.pants??si(Jw),l=s?e:n.shoe??si(eR),c=s?!0:n.shorts??Math.random()<.4,h=!!s||!i&&Math.random()<.2,u=s==="f"?r:a,f=s==="f"?r:o,d=new Tt,m=i?.94:1,_=[At(It.box(),u,0,.04,0,.34,.2,.22),At(It.cyl(i?.18:.21,i?.15:.17,.56),o,0,.38,0,1,1,.66),At(It.sph(.2),o,0,.6,0,1.12,.4,.62),At(It.cyl(.055,.06,.12),e,0,.7,0),At(It.sph(.125),e,0,.85,.005,.95,1.12,1),At(It.sph(.018),1118481,.045,.875,.112),At(It.sph(.018),1118481,-.045,.875,.112),At(It.box(),e,0,.845,.125,.03,.05,.04),At(It.hair(.133),t,0,.865,-.005,1,1.05,1.03)];i&&(_.push(At(It.box(),t,0,.76,-.08,.22,.3,.08)),_.push(At(It.sph(.11),f,.07,.5,.1,.8,.8,.6),At(It.sph(.11),f,-.07,.5,.1,.8,.8,.6)),s==="f"&&_.push(At(It.box(),r,0,.52,.02,.36,.035,.24))),n.shades&&_.push(At(It.box(),1118481,0,.878,.122,.21,.045,.025),At(It.box(),1118481,0,.885,.06,.25,.015,.13)),n.chain&&_.push(At(new Mi(.105,.013,6,18),13934615,0,.635,.035,1,1,1,Math.PI/2-.35)),n.helmet&&_.push(At(It.hair(.155),n.helmet,0,.88,0,1.04,.95,1.08),At(It.cyl(.165,.17,.025),n.helmet,0,.885,0)),n.cap&&_.push(At(It.cyl(.14,.14,.07),n.cap,0,.95,0),At(It.box(),n.cap,0,.925,.13,.22,.025,.14));let g=wc(_,d,0,.95,0);g.scale.setScalar(m);let p=C=>{let A=[At(It.cap(.052,.2),e,0,-.14,0),At(It.sph(.075),h?e:o,0,-.02,0,1,1.1,1)];h||A.push(At(It.cyl(.068,.062,.14),o,0,-.08,0));let L=wc(A,g,C*(i?.21:.245),.58,0),N=wc([At(It.cap(.045,.19),e,0,-.12,0),At(It.sph(.05),e,0,-.27,.01,.9,1.1,.8)],L,0,-.29,0);return{u:L,f:N}},v=p(1),b=p(-1),y=C=>{let A=wc([At(It.cap(.078,.3),a,0,-.22,0)],d,C*.1,.95,0),L=c?e:a,N=[At(It.cap(.062,.32),L,0,-.2,0),At(It.box(),l,0,-.44,.045,.12,.08,.26)];c&&N.push(At(It.cyl(.082,.08,.06),a,0,-.01,0));let F=wc(N,A,0,-.45,0);return{t:A,k:F}},S=y(1),E=y(-1),M=new q(jy,Rt(1118481,{metalness:.6,roughness:.4}));M.scale.set(.07,.3,.12),M.position.set(0,-.3,.05),M.castShadow=!0,M.visible=!1,b.f.add(M);let T=[];return d.traverse(C=>{C.isMesh&&C!==M&&T.push(C)}),{root:d,torso:g,gun:M,legL:S.t,legR:E.t,kneeL:S.k,kneeR:E.k,armL:v.u,armR:b.u,foreL:v.f,foreR:b.f,dispose(){for(let C of T)C.geometry.dispose()}}}function Zs(n,e,t,i){let s=Math.sin(e)*t;n.legL.rotation.x=s,n.legR.rotation.x=-s,n.kneeL.rotation.x=Math.max(0,-Math.cos(e))*t*1.3,n.kneeR.rotation.x=Math.max(0,Math.cos(e))*t*1.3,n.armL.rotation.x=-s*.8,n.foreL.rotation.x=-.25-t*.4,i?(n.armR.rotation.x=-Math.PI/2,n.foreR.rotation.x=0):(n.armR.rotation.x=s*.8,n.foreR.rotation.x=-.25-t*.4),n.torso.rotation.y=s*.12,n.torso.position.y=.95+Math.abs(Math.cos(e))*t*.04}var tR=new Te({vertexColors:!0,roughness:.42,metalness:.55});function e_(){let s=(l,c,h,u,f,d,m=0)=>At(It.box(),l,0,f,d,c,h,u,m),r=(l,c,h,u,f)=>At(new ot(c,c,h,8),l,0,u,f),o={pistol:{muzzle:.47,parts:[s(2895411,.034,.21,.048,-.35,.045),s(1776671,.03,.17,.03,-.34,.012),s(1776671,.03,.05,.11,-.275,-.02,-.25),s(9080729,.012,.02,.012,-.44,.075)]},smg:{muzzle:.62,parts:[s(2895411,.045,.3,.07,-.37,.045),r(1776671,.012,.12,-.57,.05),s(1776671,.032,.05,.16,-.38,-.06,.12),s(1776671,.03,.05,.1,-.27,-.02,-.25),s(1776671,.02,.14,.02,-.17,.05),s(1776671,.03,.03,.07,-.11,.03),s(9080729,.02,.06,.02,-.36,.09)]},shotgun:{muzzle:.86,parts:[r(1776671,.019,.62,-.52,.06),r(1776671,.015,.5,-.5,.025),s(7225378,.044,.15,.05,-.55,.02),s(2895411,.048,.16,.07,-.25,.045),s(7225378,.04,.05,.1,-.22,-.02,-.3),s(7225378,.046,.26,.075,-.06,.02,.12)]},rifle:{muzzle:.82,parts:[s(2895411,.05,.36,.08,-.36,.045),s(1776671,.046,.18,.062,-.6,.045),r(1776671,.012,.14,-.75,.05),s(1776671,.035,.06,.17,-.42,-.07,.3),s(1776671,.032,.05,.1,-.27,-.02,-.25),s(2895411,.04,.24,.07,-.06,.03),s(1776671,.04,.05,.12,.05,-0),s(9080729,.028,.1,.035,-.36,.105),s(1776671,.008,.008,.04,-.66,.09)]}},a={};for(let l in o){let c=new q(Gt(o[l].parts),tR);c.castShadow=!0,c.visible=!1,c.raycast=()=>{},a[l]={mesh:c,muzzle:o[l].muzzle}}return a}var nR=`
attribute float size; attribute vec4 pcolor; varying vec4 vC; uniform float uScale;
void main(){ vC = pcolor; vec4 mv = modelViewMatrix * vec4(position,1.0);
  gl_PointSize = size * uScale / max(0.1, -mv.z); gl_Position = projectionMatrix * mv; }`,iR=`
varying vec4 vC;
void main(){ vec2 c = gl_PointCoord - 0.5; float d = length(c); if(d > 0.5) discard;
  float a = vC.a * (1.0 - smoothstep(0.15, 0.5, d)); gl_FragColor = vec4(vC.rgb, a); }`,ed=class{constructor(e,t){this.max=e,this.next=0,this.pos=new Float32Array(e*3),this.col=new Float32Array(e*4),this.size=new Float32Array(e),this.vel=new Float32Array(e*3),this.life=new Float32Array(e),this.maxLife=new Float32Array(e),this.grow=new Float32Array(e),this.grav=new Float32Array(e),this.alpha=new Float32Array(e),this.drag=new Float32Array(e),this.geo=new Ot,this.aPos=new hn(this.pos,3),this.aPos.setUsage(lc),this.aCol=new hn(this.col,4),this.aCol.setUsage(lc),this.aSize=new hn(this.size,1),this.aSize.setUsage(lc),this.geo.setAttribute("position",this.aPos),this.geo.setAttribute("pcolor",this.aCol),this.geo.setAttribute("size",this.aSize),this.mat=new qt({uniforms:{uScale:x.pointScale},vertexShader:nR,fragmentShader:iR,transparent:!0,depthWrite:!1,blending:t?Qn:gr}),this.points=new $r(this.geo,this.mat),this.points.frustumCulled=!1,this.points.renderOrder=5,x.scene.add(this.points),this.active=0}emit(e,t,i,s,r,o,a,l,c,h,u,f,d=0,m=0,_=0){let g=this.next;this.next=(this.next+1)%this.max;let p=g*3,v=g*4;this.pos[p]=e,this.pos[p+1]=t,this.pos[p+2]=i,this.vel[p]=s,this.vel[p+1]=r,this.vel[p+2]=o,this.col[v]=c,this.col[v+1]=h,this.col[v+2]=u,this.col[v+3]=f,this.alpha[g]=f,this.life[g]=a,this.maxLife[g]=a,this.size[g]=l,this.grow[g]=d,this.grav[g]=m,this.drag[g]=_,this.active=1.5}update(e){if(this.active<=0)return;let t=!1;for(let i=0;i<this.max;i++){if(this.life[i]<=0)continue;if(this.life[i]-=e,this.life[i]<=0){this.size[i]=0;continue}t=!0;let s=i*3,r=1-this.drag[i]*e;this.vel[s]*=r,this.vel[s+2]*=r,this.vel[s+1]=this.vel[s+1]*r-this.grav[i]*e,this.pos[s]+=this.vel[s]*e,this.pos[s+1]+=this.vel[s+1]*e,this.pos[s+2]+=this.vel[s+2]*e,this.pos[s+1]<-1&&(this.pos[s+1]=-1),this.size[i]+=this.grow[i]*e,this.col[i*4+3]=this.alpha[i]*Math.min(1,this.life[i]/this.maxLife[i]*1.5)}t||(this.active-=e),this.aPos.needsUpdate=!0,this.aCol.needsUpdate=!0,this.aSize.needsUpdate=!0}},wa,Er,Rm,br,Pm=[],Am=0,js=null,Ac=0,Im=600,t_=new ct,n_=new Mn,sR=new I(1,1,1),i_=new I,rR=new I(0,1,0);function s_(n,e,t,i){js&&(n_.setFromAxisAngle(rR,i),i_.set(n,e+.11,t),t_.compose(i_,n_,sR),js.setMatrixAt(Ac,t_),Ac=(Ac+1)%Im,js.count=Math.max(js.count,Ac===0?Im:Ac),js.instanceMatrix.needsUpdate=!0)}var Cc=64,Lm,td,ba,Ea,Cm=0;function r_(){wa=new ed(1400,!0),Er=new ed(1400,!1),Lm=new Float32Array(Cc*6),td=new Float32Array(Cc*6),ba=new Float32Array(Cc),Ea=new Ot,Ea.setAttribute("position",new hn(Lm,3)),Ea.setAttribute("color",new hn(td,3)),Rm=new Sl(Ea,new ia({vertexColors:!0,transparent:!0,blending:Qn,depthWrite:!1})),Rm.frustumCulled=!1,x.scene.add(Rm),br=new Vl(16755285,0,40,2),x.scene.add(br),js=new Jn(new Gn(.26,.55).rotateX(-Math.PI/2),new un({color:657930,transparent:!0,opacity:.5,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3}),Im),js.count=0,js.frustumCulled=!1,x.scene.add(js);let n=new Ws(1,16).rotateX(-Math.PI/2);for(let e=0;e<40;e++){let t=new q(n,new un({color:0,transparent:!0,opacity:0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4}));t.visible=!1,x.scene.add(t),Pm.push(t)}}var Ta=0,nd=0;function id(n,e,t=.08,i=16755285){e<nd*(Ta>0?1:0)||(br.position.copy(n),br.color.setHex(i),nd=e,Ta=t,br.userData.dur=t)}function Tr(n,e){let t=Cm;Cm=(Cm+1)%Cc,Lm.set([n.x,n.y,n.z,e.x,e.y,e.z],t*6),ba[t]=.07}function sd(n,e,t,i,s,r=.85){let o=Pm[Am];Am=(Am+1)%Pm.length,o.position.set(n,e+.13,t),o.scale.setScalar(i),o.rotation.y=Math.random()*6,o.material.color.setHex(s),o.material.opacity=r,o.visible=!0}function fo(n){for(let e=0;e<3;e++)wa.emit(n.x,n.y,n.z,he(-1,1),he(-1,1),he(-1,1),.05,he(.3,.5),1,.8,.3,1);id(n,6,.05,16764006)}function As(n,e=8){for(let t=0;t<e;t++)wa.emit(n.x,n.y,n.z,he(-4,4),he(1,5),he(-4,4),he(.2,.45),he(.06,.12),1,.75,.3,1,0,12)}function Ra(n,e=5){for(let t=0;t<e;t++)Er.emit(n.x,n.y,n.z,he(-1,1),he(.5,2),he(-1,1),he(.5,1),he(.2,.4),.6,.57,.5,.6,.8)}function wr(n,e=10){for(let t=0;t<e;t++)Er.emit(n.x,n.y,n.z,he(-2,2),he(0,3),he(-2,2),he(.3,.6),he(.08,.18),.5,0,0,.95,0,9)}function Pc(n,e=.25,t=1){Er.emit(n.x+he(-.4,.4),n.y,n.z+he(-.4,.4),he(-.3,.3),he(1.5,3),he(-.3,.3),he(1.5,2.5),t*he(.6,1),e,e,e,.55,1.5*t,0,.3)}function Ic(n,e=1){wa.emit(n.x+he(-.5,.5)*e,n.y,n.z+he(-.5,.5)*e,he(-.3,.3),he(2,4),he(-.3,.3),he(.3,.6),e*he(.6,1.1),1,he(.35,.6),.1,.9,-.5)}function Dm(n,e=10,t=0,i=0){Er.emit(n.x+he(-.3,.3),n.y,n.z+he(-.3,.3),t+he(-.6,.6),he(.4,1)+e*.02,i+he(-.6,.6),he(.5,1),he(.25,.45)+e*.008,.95,.97,1,.5,.9,3,.4)}function o_(n){Er.emit(n.x,n.y,n.z,he(-.3,.3),he(.2,.6),he(-.3,.3),.6,.25,.8,.8,.8,.25,1.2)}function a_(n,e=1){for(let t=0;t<70;t++){let i=Math.random()*Math.PI*2,s=Math.random()*Math.PI*.6,r=he(4,13)*e;wa.emit(n.x,n.y+.5,n.z,Math.cos(i)*Math.sin(s)*r,Math.cos(s)*r*.8,Math.sin(i)*Math.sin(s)*r,he(.5,1.1),he(1.5,3.2)*e,1,he(.4,.8),.1,1,2.5,-1,2.5)}for(let t=0;t<45;t++)Er.emit(n.x+he(-2,2),n.y+he(0,2),n.z+he(-2,2),he(-3,3),he(2,7),he(-3,3),he(2.5,4.5),he(2,3.5)*e,.12,.11,.1,.75,2.5,-.5,.8);As(n,30),id(new I(n.x,n.y+2,n.z),60,.35,16746547),sd(n.x,0,n.z,3.5*e,657930,.8)}function l_(n){wa.update(n),Er.update(n);let e=!1;for(let t=0;t<Cc;t++)if(ba[t]>0){ba[t]-=n,e=!0;let i=Math.max(0,ba[t]/.07);td.set([1*i,.85*i,.4*i,1*i,.85*i,.4*i],t*6),ba[t]<=0&&td.fill(0,t*6,t*6+6)}e&&(Ea.attributes.position.needsUpdate=!0,Ea.attributes.color.needsUpdate=!0),Ta>0&&(Ta-=n,br.intensity=Math.max(0,nd*(Ta/(br.userData.dur||.1))),Ta<=0&&(br.intensity=0,nd=0))}var rt=null,Oi=null,La=null,Da=null,Aa,Ca,Lc,po,Pa,Dc,Nc,Uc,Ia,Cs=!1;function Nm(){if(rt){rt.state==="suspended"&&rt.resume();return}let n=window.AudioContext||window.webkitAudioContext;if(n)try{rt=new n,Oi=rt.createGain(),Oi.gain.value=.45,Oi.connect(rt.destination),La=rt.createBuffer(1,rt.sampleRate*2,rt.sampleRate);let e=La.getChannelData(0);for(let l=0;l<e.length;l++)e[l]=Math.random()*2-1;po=rt.createBiquadFilter(),po.type="lowpass",po.frequency.value=700,Lc=rt.createGain(),Lc.gain.value=0,Aa=rt.createOscillator(),Aa.type="sawtooth",Aa.frequency.value=50,Ca=rt.createOscillator(),Ca.type="square",Ca.frequency.value=25;let t=rt.createGain();t.gain.value=.4,Aa.connect(po),Ca.connect(t),t.connect(po),po.connect(Lc),Lc.connect(Oi),Aa.start(),Ca.start(),Ia=rt.createOscillator(),Ia.type="sawtooth",Ia.frequency.value=30;let i=rt.createBiquadFilter();i.type="lowpass",i.frequency.value=400,Uc=rt.createGain(),Uc.gain.value=0,Ia.connect(i),i.connect(Uc),Uc.connect(Oi),Ia.start(),Pa=rt.createOscillator(),Pa.type="triangle",Pa.frequency.value=700,Dc=rt.createGain(),Dc.gain.value=0,Pa.connect(Dc),Dc.connect(Oi),Pa.start();let s=rt.createBufferSource();s.buffer=La,s.loop=!0;let r=rt.createBiquadFilter();r.type="bandpass",r.frequency.value=1900,r.Q.value=6,Da=rt.createGain(),Da.gain.value=0,s.connect(r),r.connect(Da),Da.connect(Oi),s.start();let o=rt.createBufferSource();o.buffer=La,o.loop=!0;let a=rt.createBiquadFilter();a.type="lowpass",a.frequency.value=350,Nc=rt.createGain(),Nc.gain.value=0,o.connect(a),a.connect(Nc),Nc.connect(Oi),o.start()}catch(e){console.warn("Audio no disponible",e),rt=null}}function zi(n,e,t,i="lowpass",s=1){let r=rt.currentTime,o=rt.createBufferSource();o.buffer=La;let a=rt.createBiquadFilter();a.type=i,a.frequency.value=e,a.Q.value=s;let l=rt.createGain();l.gain.setValueAtTime(t,r),l.gain.exponentialRampToValueAtTime(.001,r+n),o.connect(a),a.connect(l),l.connect(Oi),o.start(r,Math.random()*1,n+.05)}function fn(n,e,t,i="sine",s=0,r=0){let o=rt.currentTime+s,a=rt.createOscillator();a.type=i,a.frequency.setValueAtTime(n,o),r&&a.frequency.exponentialRampToValueAtTime(Math.max(20,n*r),o+e);let l=rt.createGain();l.gain.setValueAtTime(1e-4,o),l.gain.exponentialRampToValueAtTime(t,o+.02),l.gain.exponentialRampToValueAtTime(1e-4,o+e),a.connect(l),l.connect(Oi),a.start(o),a.stop(o+e+.05)}function ke(n,e=1){if(!(!rt||Cs||e<=.01))switch(e=Math.min(1,e),n){case"shot":zi(.18,1800,.9*e),fn(140,.08,.4*e,"square",0,.4);break;case"smg":zi(.1,2200,.6*e);break;case"rifle":zi(.16,1400,.9*e),fn(110,.1,.4*e,"square",0,.3);break;case"shotgun":zi(.4,900,1*e),fn(80,.2,.6*e,"square",0,.3);break;case"punch":zi(.08,500,.5*e);break;case"explosion":zi(1.6,300,1*e),fn(60,1,.8*e,"sine",0,.3);break;case"crash":zi(.35,700,.8*e,"bandpass",.8);break;case"hit":zi(.06,3e3,.3*e,"highpass");break;case"horn":fn(400,.4,.25*e,"square"),fn(500,.4,.2*e,"square");break;case"pickup":fn(880,.12,.3*e,"triangle"),fn(1320,.18,.3*e,"triangle",.08);break;case"kick":fn(110,.18,.55*e,"sine",0,.35);break;case"hat":zi(.04,7e3,.18*e,"highpass");break;case"bass":fn((e>0,55),.22,.3*e,"sawtooth",0,1);break;case"drill":zi(.14,2600,.35*e,"bandpass",4),fn(320,.14,.08*e,"sawtooth");break;case"glass":zi(.35,4500,.8*e,"highpass"),fn(2400,.12,.15*e,"triangle",0,.5);break;case"alarm":fn(880,.25,.22*e,"square"),fn(660,.25,.22*e,"square",.25);break;case"vault":zi(1.2,200,.9*e),fn(70,1.2,.5*e,"sawtooth",0,.6);break;case"click":fn(900,.03,.12*e,"triangle");break;case"empty":fn(1200,.04,.15*e,"square");break;case"reload":fn(600,.05,.2*e,"square"),fn(400,.05,.2*e,"square",.15);break;case"door":zi(.12,300,.4*e);break;case"mission":[523,659,784,1046].forEach((t,i)=>fn(t,.35,.25*e,"triangle",i*.13));break;case"fail":[392,330,262].forEach((t,i)=>fn(t,.45,.25*e,"sawtooth",i*.18));break;case"cash":fn(1568,.1,.2*e,"square"),fn(2093,.25,.2*e,"square",.08);break}}function mo(n,e,t=!1){if(!rt)return;let i=rt.currentTime,s=Cs?0:n&&!t?.12:0;Lc.gain.setTargetAtTime(s,i,.1),Aa.frequency.setTargetAtTime(45+e*160,i,.05),Ca.frequency.setTargetAtTime(22+e*80,i,.05),po.frequency.setTargetAtTime(400+e*1600,i,.05),Uc.gain.setTargetAtTime(Cs?0:n&&t?.18:0,i,.2),Ia.frequency.setTargetAtTime(25+e*60,i,.1)}function c_(n,e){if(!rt)return;let t=rt.currentTime;Dc.gain.setTargetAtTime(Cs?0:n*.06,t,.1),Pa.frequency.setTargetAtTime(Math.sin(e*3)>0?960:720,t,.05)}function h_(n){!rt||!Da||Da.gain.setTargetAtTime(Cs?0:n*.35,rt.currentTime,.06)}function u_(n){rt&&Nc.gain.setTargetAtTime(Cs?0:n*.25,rt.currentTime,.5)}function f_(){return Cs=!Cs,Oi&&(Oi.gain.value=Cs?0:.45),Cs}function d_(n=30){if(!rt)return()=>{};let e=rt.createGain();e.gain.value=.9,e.connect(Oi);let t=rt.createBiquadFilter();t.type="lowpass",t.frequency.value=1400,t.connect(e);let i=rt.currentTime+.05,s=60/96,r=(h,u,f,d,m,_=t,g=0)=>{let p=i+u,v=rt.createOscillator(),b=rt.createGain();v.type=m,v.frequency.setValueAtTime(h,p),g&&v.frequency.exponentialRampToValueAtTime(Math.max(20,h*g),p+f),b.gain.setValueAtTime(1e-4,p),b.gain.exponentialRampToValueAtTime(d,p+Math.min(.08,f*.3)),b.gain.exponentialRampToValueAtTime(1e-4,p+f),v.connect(b),b.connect(_),v.start(p),v.stop(p+f+.05)},o=(h,u,f,d)=>{let m=i+h,_=rt.createBufferSource();_.buffer=La;let g=rt.createBiquadFilter();g.type="highpass",g.frequency.value=f;let p=rt.createGain();p.gain.setValueAtTime(d,m),p.gain.exponentialRampToValueAtTime(1e-4,m+u),_.connect(g),g.connect(p),p.connect(e),_.start(m),_.stop(m+u+.05)},a=[[220,261.6,329.6],[174.6,220,261.6],[130.8,196,261.6],[196,246.9,293.7]],l=[55,43.65,65.4,49],c=Math.ceil(n/(s*4));for(let h=0;h<c;h++){let u=h*s*4,f=a[h%4];for(let d of f)r(d,u,s*4,.05,"sawtooth"),r(d*1.005,u,s*4,.03,"sawtooth");if(h>=1)for(let d=0;d<8;d++)r(l[h%4]*(d%2?2:1),u+d*s/2,s*.45,.22,"square");if(h>=2)for(let d=0;d<4;d++)r(120,u+d*s,.2,.6,"sine",e,.3),d%2&&o(u+d*s,.16,1800,.25),o(u+d*s+s/2,.04,7e3,.12);if(h>=4&&h<c-1){let d=[659.3,587.3,523.3,587.3,659.3,784,659.3,523.3];for(let m=0;m<4;m++)r(d[(h*4+m)%8],u+m*s,s*.9,.06,"triangle")}}return r(55,c*s*4,3,.4,"sawtooth",e,.5),()=>{let h=rt.currentTime;e.gain.setValueAtTime(e.gain.value,h),e.gain.linearRampToValueAtTime(1e-4,h+.4),setTimeout(()=>e.disconnect(),600)}}var zc=[0,1,3,6,10,16];function bi(n){x.crime+=n;let e=0;for(let t=0;t<zc.length;t++)x.crime>=zc[t]&&(e=t);e>x.wanted&&(x.wanted=e,x.lostTimer=0)}function On(n){x.wanted=Math.max(0,Math.min(5,n)),x.crime=zc[x.wanted],x.lostTimer=0}function Um(n,e,t){x.noises.push({x:n,z:e,r:t,t:x.time}),x.noises.length>30&&x.noises.shift()}function mi(n,e,t,i=160){let s=x.camera.position,r=Math.hypot(s.x-n,s.y-e,s.z-t);return Math.max(0,1-r/i)}function Na(n,e,t=1){a_(n,t),ke("explosion",mi(n.x,n.y,n.z,400));let i=x.camera.position.distanceTo(n);x.shake=Math.max(x.shake,1.4*Math.max(0,1-i/80)),Um(n.x,n.z,70);let s=9*t;for(let o of x.peds){if(o.dead)continue;let a=Math.hypot(o.pos.x-n.x,o.pos.z-n.z);a<s&&o.damage(220*(1-a/s),e,{x:(o.pos.x-n.x)/(a||1),z:(o.pos.z-n.z)/(a||1)},!0)}for(let o of x.vehicles){if(o.dead)continue;let a=Math.hypot(o.pos.x-n.x,o.pos.z-n.z);if(a<s&&a>.01){o.damage(900*(1-a/s),e),o.hp<=0&&(o.burn=Math.min(o.burn<0?99:o.burn,.4+Math.random()*1.2));let l=12*(1-a/s);o.vel.x+=(o.pos.x-n.x)/a*l,o.vel.z+=(o.pos.z-n.z)/a*l}}let r=x.player;if(r&&!r.dead){let o=r.getPos(),a=Math.hypot(o.x-n.x,o.z-n.z,(o.y-n.y)*.5);a<s&&r.damage(130*(1-a/s)+(a<.5?60:0),"explosion")}}var Rr=40,p_=1e3,Fm=new Map,km=[],zm=0,m_=(n,e)=>(n+p_)*4096+(e+p_);function g_(n,e,t,i,s){n.s=0,km.push(n);for(let r=Math.floor(e/Rr);r<=Math.floor(i/Rr);r++)for(let o=Math.floor(t/Rr);o<=Math.floor(s/Rr);o++){let a=m_(r,o),l=Fm.get(a);l||(l=[],Fm.set(a,l)),l.push(n)}return n}var ri=(n,e,t,i,s=200)=>g_({t:0,x0:n,z0:e,x1:t,z1:i,h:s},n,e,t,i),gi=(n,e,t,i=10)=>g_({t:1,x:n,z:e,r:t,h:i},n-t,e-t,n+t,e+t),Om=[];function Bm(n,e,t){zm++,Om.length=0;for(let i=Math.floor((n-t)/Rr);i<=Math.floor((n+t)/Rr);i++)for(let s=Math.floor((e-t)/Rr);s<=Math.floor((e+t)/Rr);s++){let r=Fm.get(m_(i,s));if(r)for(let o of r)o.s!==zm&&(o.s=zm,Om.push(o))}return Om}function fs(n,e,t=0,i=null){let s=!1,r=0,o=0,a=Bm(n.x,n.z,e+1);for(let l=0;l<a.length;l++){let c=a[l];if(!(t>c.h))if(c.t===0){let h=nt(n.x,c.x0,c.x1),u=nt(n.z,c.z0,c.z1),f=n.x-h,d=n.z-u,m=f*f+d*d;if(m<e*e){if(m>1e-8){let _=Math.sqrt(m),g=e-_;f/=_,d/=_,n.x+=f*g,n.z+=d*g,r+=f,o+=d}else{let _=n.x-c.x0,g=c.x1-n.x,p=n.z-c.z0,v=c.z1-n.z,b=Math.min(_,g,p,v);b===_?(n.x=c.x0-e,r-=1):b===g?(n.x=c.x1+e,r+=1):b===p?(n.z=c.z0-e,o-=1):(n.z=c.z1+e,o+=1)}s=!0}}else{let h=n.x-c.x,u=n.z-c.z,f=h*h+u*u,d=e+c.r;if(f<d*d&&f>1e-8){let m=Math.sqrt(f);h/=m,u/=m,n.x=c.x+h*d,n.z=c.z+u*d,r+=h,o+=u,s=!0}}}if(i){let l=Math.hypot(r,o)||1;i.hit=s,i.nx=r/l,i.nz=o/l}return s}function Zi(n,e,t=0){let i=Bm(n,e,.1);for(let s of i)if(!(t>s.h)){if(s.t===0){if(n>s.x0&&n<s.x1&&e>s.z0&&e<s.z1)return s}else if((n-s.x)**2+(e-s.z)**2<s.r*s.r)return s}return null}function rd(n,e,t,i,s=1.5){let r=t-n,o=i-e,a=Math.hypot(r,o),l=Bm((n+t)/2,(e+i)/2,a/2+1);for(let c=0;c<l.length;c++){let h=l[c];if(h.t!==0||s>h.h)continue;let u=.01,f=.99;if(Math.abs(r)<1e-9){if(n<=h.x0||n>=h.x1)continue}else{let d=(h.x0-n)/r,m=(h.x1-n)/r;if(d>m){let _=d;d=m,m=_}if(d>u&&(u=d),m<f&&(f=m),u>f)continue}if(Math.abs(o)<1e-9){if(e<=h.z0||e>=h.z1)continue}else{let d=(h.z0-e)/o,m=(h.z1-e)/o;if(d>m){let _=d;d=m,m=_}if(d>u&&(u=d),m<f&&(f=m),u>f)continue}return!1}return!0}var ld=[],od={},ad=null,dn={beams:[],ball:null,dance:null,danceCtx:null,danceT:0,beatT:0,beat:0,club:null};function Fn(n,e,t,i=!0){let s=document.createElement("canvas");s.width=n,s.height=e;let r=s.getContext("2d");t(r,n,e);let o=new qi(s);return i&&(o.wrapS=o.wrapT=Zn),o.colorSpace=nn,o.anisotropy=8,o.userData.canvas=s,o.userData.ctx=r,o}function Ar(n,e,t,i,s){for(let r=0;r<s;r++){let o=(Math.random()-.5)*i;n.fillStyle=o>0?`rgba(255,255,255,${o})`:`rgba(0,0,0,${-o})`,n.fillRect(Math.random()*e,Math.random()*t,1+Math.random()*2,1+Math.random()*2)}}function Fi(n,e=.3,t={}){return new Te({map:n,emissive:16777215,emissiveMap:n,emissiveIntensity:e,roughness:.75,...t})}function oR(){let n=Fn(256,256,(p,v,b)=>{for(let y=0;y<4;y++)for(let S=0;S<4;S++)p.fillStyle=(y+S)%2?"#d9dcdf":"#f2f2ef",p.fillRect(y*64,S*64,64,64);Ar(p,v,b,.08,2500),p.strokeStyle="rgba(0,0,0,.25)",p.lineWidth=2;for(let y=0;y<=4;y++)p.beginPath(),p.moveTo(y*64,0),p.lineTo(y*64,b),p.moveTo(0,y*64),p.lineTo(v,y*64),p.stroke()}),e=Fn(512,512,(p,v,b)=>{p.fillStyle="#ece8e1",p.fillRect(0,0,v,b);for(let y=0;y<26;y++){p.strokeStyle=`rgba(110,105,100,${.08+Math.random()*.18})`,p.lineWidth=.6+Math.random()*1.8,p.beginPath();let S=Math.random()*v,E=Math.random()*b;p.moveTo(S,E);for(let M=0;M<8;M++)S+=(Math.random()-.3)*70,E+=(Math.random()-.5)*70,p.lineTo(S,E);p.stroke()}Ar(p,v,b,.05,3e3),p.strokeStyle="rgba(80,70,60,.35)",p.lineWidth=2,p.strokeRect(1,1,v-2,b-2),p.beginPath(),p.moveTo(v/2,0),p.lineTo(v/2,b),p.moveTo(0,b/2),p.lineTo(v,b/2),p.stroke()}),t=(p,v)=>Fn(256,256,(b,y,S)=>{b.fillStyle=p,b.fillRect(0,0,y,S),Ar(b,y,S,.05,1800),b.fillStyle=v,b.fillRect(0,S*.76,y,S*.24),b.fillStyle="rgba(255,255,255,.35)",b.fillRect(0,S*.755,y,3),b.fillStyle="rgba(0,0,0,.18)";for(let E=0;E<8;E++)b.fillRect(E*32,S*.77,2,S*.23)}),i=Fn(256,256,(p,v,b)=>{p.fillStyle="#e6e6e2",p.fillRect(0,0,v,b),p.strokeStyle="rgba(0,0,0,.15)";for(let y=0;y<=4;y++)p.beginPath(),p.moveTo(y*64,0),p.lineTo(y*64,b),p.moveTo(0,y*64),p.lineTo(v,y*64),p.stroke()}),s=Fn(256,256,(p,v,b)=>{p.fillStyle="#333",p.fillRect(0,0,v,b),p.fillStyle="#fff",p.fillRect(70,100,116,56)}),r=Fn(256,256,(p,v,b)=>{p.fillStyle="#d8d8d8",p.fillRect(0,0,v,b);let y=["#e63946","#f1c40f","#2a9d8f","#3a86ff","#ff7f11","#8338ec","#06d6a0","#ffffff","#c1121f","#1d3557"];for(let S=0;S<4;S++){let E=S*64;p.fillStyle="#9aa0a6",p.fillRect(0,E+56,v,8);let M=2;for(;M<v-4;){let T=8+Math.random()*18,C=22+Math.random()*28;p.fillStyle=y[Math.floor(Math.random()*y.length)],p.fillRect(M,E+56-C,T,C),p.fillStyle="rgba(255,255,255,.35)",p.fillRect(M+2,E+56-C+4,T-4,4),M+=T+2}}}),o=p=>Fn(256,256,(v,b,y)=>{v.fillStyle=p,v.fillRect(0,0,b,y);for(let S=0;S<70;S++){v.strokeStyle=`rgba(0,0,0,${Math.random()*.18})`,v.beginPath();let E=Math.random()*y;v.moveTo(0,E),v.bezierCurveTo(b/3,E+6,b*.6,E-6,b,E),v.stroke()}v.fillStyle="rgba(0,0,0,.3)";for(let S=0;S<4;S++)v.fillRect(0,S*64,b,2)}),a=Fn(128,128,(p,v,b)=>{p.fillStyle="#5f8f4e",p.fillRect(0,0,v,b);for(let y=0;y<16;y++)p.fillStyle=y%2?"#7fae63":"#4d7a3e",p.fillRect(0,y*8,v,3);p.fillStyle="#e8f0d0",p.fillRect(v*.42,0,v*.16,b)}),l=Fn(256,256,(p,v,b)=>{p.fillStyle="#2c1a3e",p.fillRect(0,0,v,b),Ar(p,v,b,.06,1500),p.fillStyle="rgba(255,47,180,.18)";for(let y=0;y<4;y++)p.fillRect(y*64+20,0,3,b);p.fillStyle="#ff2fb4",p.fillRect(0,b*.42,v,4),p.fillStyle="#25e3ff",p.fillRect(0,b*.52,v,3)}),c=Fn(256,256,(p,v,b)=>{p.fillStyle="#2a1e36",p.fillRect(0,0,v,b),p.fillStyle="#ff2fb4",p.fillRect(0,b*.42,v,4),p.fillStyle="#25e3ff",p.fillRect(0,b*.52,v,3)}),h=Fn(256,256,(p,v,b)=>{p.fillStyle="#1b1210",p.fillRect(0,0,v,b);for(let y=0;y<3;y++){p.fillStyle="#5a3a22",p.fillRect(0,y*85+78,v,7);for(let S=4;S<v-8;S+=12){let E=34+Math.random()*26;p.fillStyle=["#2ecc71","#f39c12","#e74c3c","#ecf0f1","#9b59b6","#3498db"][Math.floor(Math.random()*6)],p.globalAlpha=.85,p.fillRect(S,y*85+78-E,8,E),p.fillRect(S+2.5,y*85+78-E-10,3,10),p.globalAlpha=1}}}),u=Fn(256,64,(p,v,b)=>{p.fillStyle="#111",p.fillRect(0,0,v,b);for(let y=0;y<24;y++)p.fillStyle=y%3?"#25e3ff":"#ff2fb4",p.fillRect(8+y*10,b-10-Math.random()*40,6,4);p.fillStyle="#ff2fb4",p.font="bold 26px Impact",p.fillText("DJ",112,30)},!1),f=Fn(256,256,(p,v,b)=>{p.fillStyle="#7a1526",p.fillRect(0,0,v,b),p.strokeStyle="#d4a017",p.lineWidth=8,p.strokeRect(14,14,v-28,b-28),p.lineWidth=2,p.strokeRect(30,30,v-60,b-60),Ar(p,v,b,.1,2e3)},!1),d=Fn(128,128,(p,v,b)=>{p.fillStyle="#8d939b",p.fillRect(0,0,v,b),Ar(p,v,b,.12,1500),p.strokeStyle="rgba(0,0,0,.25)",p.strokeRect(0,0,v,b)}),m=Fn(256,256,(p,v,b)=>{p.fillStyle="#3b2457",p.fillRect(0,0,v,b),Ar(p,v,b,.08,2e3),p.fillStyle="rgba(0,0,0,.25)";for(let y=0;y<8;y++)p.fillRect(y*32,0,2,b);p.fillStyle="#ff2fb4",p.fillRect(0,b*.12,v,6),p.fillStyle="#25e3ff",p.fillRect(0,b*.2,v,4)}),_=Fn(256,256,(p,v,b)=>{p.fillStyle="#1a0f26",p.fillRect(0,0,v,b),p.fillStyle="#ff2fb4",p.fillRect(0,b*.12,v,6),p.fillStyle="#25e3ff",p.fillRect(0,b*.2,v,4)}),g=Fn(128,128,()=>{},!0);dn.dance=g,dn.danceCtx=g.userData.ctx,x_(0),ad={iTile:Fi(n,.32,{roughness:.35}),iMarble:Fi(e,.3,{roughness:.18,metalness:.05}),iWall:Fi(t("#efe6d2","#8c6a4a"),.3),iWallBank:Fi(t("#e9e1cf","#5a3a22"),.32),iWallJewel:Fi(t("#1f3b4d","#d4a017"),.38),iWallGreen:Fi(t("#e8f3ea","#2d6a3e"),.3),iCeil:new Te({map:i,emissive:16774880,emissiveMap:s,emissiveIntensity:1.6,roughness:.9}),iShelf:Fi(r,.4),iCounter:Fi(o("#6b4428"),.25,{roughness:.5}),iWoodDark:Fi(o("#2a1a12"),.3,{roughness:.4}),iSteel:new Te({map:d,color:13620442,metalness:.85,roughness:.32,emissive:2237480}),iCash:Fi(a,.35),iGlass:new Te({color:13627391,transparent:!0,opacity:.22,roughness:.05,metalness:.3,depthWrite:!1}),iClubWall:new Te({map:l,emissive:16777215,emissiveMap:c,emissiveIntensity:1.4,roughness:.8}),iClubCeil:new Te({color:722704,roughness:1}),iBottles:Fi(h,.7),iDJ:new Te({map:u,emissive:16777215,emissiveMap:u,emissiveIntensity:1.3}),iDance:new Te({map:g,emissive:16777215,emissiveMap:g,emissiveIntensity:1.5,roughness:.3}),iRug:Fi(f,.3),iBlack:new Te({color:1118481,roughness:.6}),iSofa:Fi(Fn(64,64,p=>{p.fillStyle="#8a1538",p.fillRect(0,0,64,64),Ar(p,64,64,.15,300)}),.35),iClubExt:new Te({map:m,roughness:.8,emissive:16777215,emissiveMap:_,emissiveIntensity:1.2}),iCanopy:new Te({color:15921906,emissive:16777215,emissiveIntensity:.9,roughness:.6}),iRedPaint:new Te({color:13111342,roughness:.5,metalness:.2})}}function x_(n){let e=dn.danceCtx,t=8,i=128/t,s=["#ff2fb4","#25e3ff","#ffe600","#7c3aed","#00ff88","#ff6a00"];for(let r=0;r<t;r++)for(let o=0;o<t;o++){let a=(r*7+o*3+Math.floor(n*2))%9;e.fillStyle=a<6?s[(a+Math.floor(n))%s.length]:"#140c1e",e.fillRect(r*i+1,o*i+1,i-2,i-2)}e.fillStyle="#000";for(let r=0;r<=t;r++)e.fillRect(r*i-1,0,2,128),e.fillRect(0,r*i-1,128,2);dn.dance&&(dn.dance.needsUpdate=!0)}var Js=n=>ad&&ad[n]||Qs[n];function aR(n){return od[n]||(od[n]={pos:[],nor:[],uv:[]})}function Hm(n,e,t,i,s,r,o){let a=aR(n);for(let l of[0,1,2,0,2,3]){let c=[e,t,i,s][l];a.pos.push(c[0],c[1],c[2]),a.nor.push(r[0],r[1],r[2]),a.uv.push(o[l][0],o[l][1])}}function lR(n,e,t,i,s,r,o,a={}){let l=a.s||2,c=a.vs||l,h=[[[0,0,1],(e+i)/2,s,(f,d,m)=>[[e/f,d],[i/f,d],[i/f,m],[e/f,m]],[[e,r,s],[i,r,s],[i,o,s],[e,o,s]]],[[0,0,-1],(e+i)/2,t,(f,d,m)=>[[-i/f,d],[-e/f,d],[-e/f,m],[-i/f,m]],[[i,r,t],[e,r,t],[e,o,t],[i,o,t]]],[[1,0,0],i,(t+s)/2,(f,d,m)=>[[-s/f,d],[-t/f,d],[-t/f,m],[-s/f,m]],[[i,r,s],[i,r,t],[i,o,t],[i,o,s]]],[[-1,0,0],e,(t+s)/2,(f,d,m)=>[[t/f,d],[s/f,d],[s/f,m],[t/f,m]],[[e,r,t],[e,r,s],[e,o,s],[e,o,t]]]];for(let[f,d,m,_,g]of h){let p=a.inKey&&a.ic&&f[0]*(a.ic[0]-d)+f[2]*(a.ic[1]-m)>0,v=p?a.inKey:n,b=p?l:a.os||l,y=p?c:a.ovs||c;Hm(v,g[0],g[1],g[2],g[3],f,_(b,r/y,o/y))}let u=a.ts||l;return Hm(a.top||n,[e,o,s],[i,o,s],[i,o,t],[e,o,t],[0,1,0],[[e/u,-s/u],[i/u,-s/u],[i/u,-t/u],[e/u,-t/u]]),a.bottom!==!1&&Hm(a.bottom||n,[e,r,t],[i,r,t],[i,r,s],[e,r,s],[0,-1,0],[[e/u,t/u],[i/u,t/u],[i/u,s/u],[e/u,s/u]]),a.collide?ri(e,t,i,s,a.ch??o):null}var Oc=class{constructor(e,t,i,s){this.x=e,this.z=t,this.fx=i,this.fz=s,this.rx=-s,this.rz=i}p(e,t){return[this.x+this.fx*e+this.rx*t,this.z+this.fz*e+this.rz*t]}v(e,t){let[i,s]=this.p(e,t);return{x:i,z:s}}rect(e,t,i,s){let[r,o]=this.p(e,i),[a,l]=this.p(t,s);return[Math.min(r,a),Math.min(o,l),Math.max(r,a),Math.max(o,l)]}box(e,t,i,s,r,o,a,l){let[c,h,u,f]=this.rect(t,i,s,r);return lR(e,c,h,u,f,o,a,l)}yaw(){return Math.atan2(this.fx,this.fz)}yawR(){return Math.atan2(this.rx,this.rz)}};function Gm(n,e,t,i,s){let o=n.p(-t/2,0),a=s.door||2.4,l=s.doorH||3,c=s.ext,h=s.int,u=i+.35,f=!c.startsWith("i"),d=(b,y,S,E,M=0,T=u,C=!0)=>n.box(c,b,y,S,E,M,T,{inKey:h,ic:o,s:3,vs:s.vs||i,os:f?32:3,ovs:f?28:i,collide:C,top:"roof",bottom:!1});n.box(s.floor,-t,0,-e/2,e/2,0,.105,{top:s.floor,ts:s.fs||2,bottom:!1}),n.box(c,-t,0,-e/2,e/2,i,u,{top:"roof",bottom:s.ceil,ts:4,s:f?32:3,vs:f?28:i}),d(-t,-t+.3,-e/2,e/2),d(-t,0,-e/2,-e/2+.3),d(-t,0,e/2-.3,e/2),d(-.3,0,-e/2,-a/2),d(-.3,0,a/2,e/2),d(-.3,0,-a/2,a/2,l,u,!1),n.box("iBlack",-1.4,.6,-a/2,a/2,.02,.115,{bottom:!1});let[m,_,g,p]=n.rect(-t+.3,-.3,-e/2+.3,e/2-.3),v={id:s.id,x0:m,z0:_,x1:g,z1:p,ceil:i,F:n,door:{o:n.v(1.6,0),i:n.v(-1.6,0),d:n.v(0,0)},doorRect:n.rect(-.6,.2,-a/2-.1,a/2+.1)};return ld.push(v),v}var Vm=(n,e,t,i,s,r,o,a,l,c=.9)=>{let[h,u]=n.p(e,t);return Pn(o,h,i,u,s,r,n.yaw(),a,l,c)};function Cr(n,e={}){let t=new Oc(n.x,n.z,n.fx,n.fz),i=e.W||14,s=e.D||12,r=4.2,o=Gm(t,i,s,r,{id:n.id,ext:e.ext||"house2",int:e.int||"iWall",floor:e.floor||"iTile",ceil:"iCeil"}),a=-s+3.4;if(t.box("iCounter",a-.45,a+.45,-i/2+.3,2.6,0,1.05,{collide:!0,s:1.5}),t.box("iSteel",a-.3,a+.1,-1.9,-1.2,1.05,1.32,{}),e.glass&&t.box("iGlass",a-.05,a+.05,-i/2+.3,2.6,1.05,2.5,{collide:!0,ch:2.5}),e.noShelves?t.box("iWoodDark",-s+.3,-s+.85,-i/2+.4,i/2-.4,0,2,{s:2}):t.box("iShelf",-s+.3,-s+.85,-i/2+.4,i/2-.4,0,2.4,{s:2.2,vs:2.4,top:"iCounter"}),!e.noShelves){t.box("iShelf",a+1.2,-1.3,-i/2+.3,-i/2+.85,0,2.2,{collide:!0,s:2.2,vs:2.2,top:"iCounter"}),t.box("iShelf",a+1.2,-1.3,i/2-.85,i/2-.3,0,2.2,{collide:!0,s:2.2,vs:2.2,top:"iCounter"});for(let l of[-2.8,2.8])t.box("iShelf",a+1.6,-2.2,l-.4,l+.4,0,1.6,{collide:!0,s:2.2,vs:1.6,top:"iCounter"})}return n.clerkPos=t.p(a-1.1,-.6),n.clerkH=t.yaw(),n.robPos=t.p(a+1,-.6),n.interior=o,o.site=n,e.awn&&t.box(e.awn,0,2.2,-i/2,i/2,3.15,3.3,{s:3}),Vm(t,.06,0,3.75,Math.min(i-2,10),.95,e.sign||n.name.toUpperCase(),e.bg||"#c8102e",e.fg||"#fff",.9),{F:t,I:o,W:i,D:s,H:r}}function v_(n){let{F:e}=Cr(n,{W:12,D:10,ext:"house6",awn:"cRed",sign:"BOMBA ISLA \xB7 TIENDA",bg:"#c8102e"});e.box("iRedPaint",3,13,-8,8,4.6,5.1,{bottom:"iCanopy",s:4});for(let s of[4,12])for(let r of[-7,7]){e.box("iSteel",s-.2,s+.2,r-.2,r+.2,0,4.6);let[o,a]=e.p(s,r);gi(o,a,.3,4.6)}for(let s of[-3.2,3.2])e.box("roof",7,9,s-.6,s+.6,0,.25,{collide:!0}),e.box("iRedPaint",7.6,8.4,s-.35,s+.35,.25,1.75,{collide:!0}),e.box("iBlack",7.55,8.45,s-.2,s+.2,1.1,1.5,{});let[t,i]=e.p(13.5,8.5);Pn("BOMBA ISLA",t,6.2,i,5,1.4,e.yaw(),"#c8102e","#fff",1)}function y_(n){Cr(n,{ext:"house0",int:"iWallGreen",awn:"cGreen",sign:"\u271A FARMACIA LOS CORALES",bg:"#1b7a3a"})}function __(n){let{F:e,D:t}=Cr(n,{W:11,D:9,ext:"hotel",int:"iWallBank",floor:"iMarble",glass:!0,noShelves:!0,sign:"CASA DE CAMBIO CARIBE \xB7 US$ \u20AC",bg:"#0f3d2e",fg:"#ffd700"});n.guardPos=e.p(-2.2,4),n.guardH=e.yaw(),e.box("iSteel",-t+.9,-t+1.8,3.4,4.6,0,1.4,{collide:!0})}function M_(n){let e=new Oc(n.x,n.z,n.fx,n.fz),t=26,i=28,s=7.5,r=Gm(e,t,i,s,{id:n.id,ext:"hotel",int:"iWallBank",floor:"iMarble",fs:3,ceil:"iCeil",door:3.2,doorH:3.6,vs:7.5});n.interior=r,r.site=n,e.box("sidewalk",0,3.2,-9.5,9.5,0,.3,{s:4});for(let y of[-8,-4.5,4.5,8]){e.box("gold",1,1.7,y-.35,y+.35,.3,9,{});let[S,E]=e.p(1.35,y);gi(S,E,.45,9)}e.box("gold",0,2.2,-9.5,9.5,9,9.8,{s:4}),e.box("gold",-i,0,-t/2-.2,t/2+.2,s+.35,s+.95,{s:4}),Vm(e,.1,0,5.6,14,2.4,"BANCO DEL ESTE","#0f3d2e","#ffd700",1),e.box("iRug",-11,-.6,-2.2,2.2,.105,.12,{top:"iRug",ts:100,bottom:!1});for(let y of[-4,-8.5])for(let S of[-7.5,7.5]){e.box("gold",y-.4,y+.4,S-.4,S+.4,0,s,{s:1});let[E,M]=e.p(y,S);gi(E,M,.5,s)}for(let y of[-10.5,10.5])e.box("iWoodDark",-6.6,-4.4,y-.5,y+.5,0,.5,{collide:!0});let o=-12;e.box("iCounter",o-.5,o+.5,-t/2+.3,8.6,0,1.15,{collide:!0,ch:2.6,s:1.5}),e.box("iGlass",o-.06,o+.06,-t/2+.3,8.6,1.15,2.6,{});for(let y of[-8,-3,2])e.box("iSteel",o-.4,o-.05,y-.35,y+.35,1.15,1.4,{});n.tellers=[-8,-3,2].map(y=>({p:e.p(o-1.3,y),h:e.yaw()})),n.guards=[[-2.5,-5.5],[-2.5,5.5]].map(([y,S])=>({p:e.p(y,S),h:e.yaw()})),n.robPos=e.p(o+1.3,-3);for(let y of[-15.5,-18.5])e.box("iWoodDark",y-.6,y+.6,-11.5,-9.3,0,.8,{collide:!0}),e.box("iBlack",y-.15,y+.25,-10.8,-10,.8,1.25,{});let a=-20.4,l=6.5;e.box("iSteel",a-.6,a,-l,-1.9,0,s,{collide:!0,s:2}),e.box("iSteel",a-.6,a,1.9,l,0,s,{collide:!0,s:2}),e.box("iSteel",a-.6,a,-1.9,1.9,3.5,s,{s:2}),e.box("iSteel",-i+.3,a,-l,-l+.5,0,s,{collide:!0,s:2}),e.box("iSteel",-i+.3,a,l-.5,l,0,s,{collide:!0,s:2}),e.box("iSteel",-i+.3,a-.6,-l+.5,l-.5,.105,.13,{top:"iSteel",ts:2,bottom:!1});for(let y of[-5.6,5.6]){e.box("iSteel",-27.4,-21.6,y-.4,y+.4,0,2.6,{collide:!0});for(let S=0;S<3;S++)for(let E=-27;E<-22;E+=.62)e.box("gold",E,E+.5,y-.3,y+.3,.55+S*.75,.75+S*.75,{})}let c=new Tt,[h,u]=e.p(a+.32,1.95);c.position.set(h,0,u),c.rotation.y=e.yawR()+Math.PI/2;let f=new Tt,d=new q(new ot(1.75,1.75,.6,40),Js("iSteel"));d.rotation.x=Math.PI/2;let m=new q(new Mi(1.6,.09,8,40),Js("gold"));m.position.z=.32,f.add(d,m);for(let y=0;y<3;y++){let S=new q(new Ae(1.6,.1,.1),Js("gold"));S.position.z=.4,S.rotation.z=y*Math.PI/3,f.add(S)}let _=new q(new ot(.22,.22,.25,16),Js("gold"));_.rotation.x=Math.PI/2,_.position.z=.42,f.add(_);for(let y=0;y<10;y++){let S=new q(new ot(.08,.08,.3,8),Js("iSteel")),E=y/10*Math.PI*2;S.position.set(Math.cos(E)*1.75,Math.sin(E)*1.75,0),S.rotation.z=E+Math.PI/2,f.add(S)}f.position.set(-1.95,1.8,0),f.traverse(y=>{y.isMesh&&(y.castShadow=!0,y.receiveShadow=!0)}),c.add(f),x.scene.add(c),x.buildingMeshes.push(d);let[g,p,v,b]=e.rect(a-.6,a,-1.9,1.9);n.vault={pivot:c,base:c.rotation.y,open:0,target:0,col:ri(g,p,v,b,3.5),drillPos:e.p(a+1.1,0),sparkPos:e.p(a+.45,.2)},n.loot=[];for(let y of[-23.2,-25.8])for(let S of[-2.6,0,2.6]){let E=new Tt,M=new q(new Ae(1.1,.5,.7),Js("iSteel"));M.position.y=.4,E.add(M);for(let A=0;A<6;A++){let L=new q(new Ae(.32,.14,.2),Js("iCash"));L.position.set(-.35+A%3*.35,.72+Math.floor(A/3)*.15,A%2?.12:-.12),E.add(L)}let[T,C]=e.p(y,S);E.position.set(T,0,C),E.rotation.y=e.yaw(),E.traverse(A=>{A.isMesh&&(A.castShadow=!0)}),x.scene.add(E),n.loot.push({g:E,x:T,z:C,taken:!1})}}function S_(n){let t=Cr(n,{W:12,D:10,ext:"house1",int:"iWallJewel",floor:"iMarble",noShelves:!0,sign:"JOYER\xCDA CORAL \xB7 ORO Y DIAMANTES",bg:"#0b1f33",fg:"#ffd700"}).F;n.cases=[];let i=[16766720,14743551,16726891,5032432,8191851];for(let s of[-2.9,-5.1])for(let r of[-3.4,0,3.4]){t.box("iCounter",s-.4,s+.4,r-.75,r+.75,0,.92,{collide:!0,ch:1.4});let[o,a]=t.p(s,r),l=new q(new Ae(1.5,.48,.8),Js("iGlass"));l.position.set(o,1.16,a),l.rotation.y=t.yawR(),x.scene.add(l);let c=new Tt;for(let h=0;h<7;h++){let u=new q(h%3?new zl(.06):new Mi(.07,.022,6,14),new Te({color:i[h%i.length],metalness:.9,roughness:.15,emissive:i[h%i.length],emissiveIntensity:.25}));u.position.set(-.55+h*.18,.99,h%2?.12:-.12),h%3||(u.rotation.x=Math.PI/2),c.add(u)}c.position.set(o,0,a),c.rotation.y=t.yawR(),x.scene.add(c),n.cases.push({x:o,z:a,glass:l,loot:c,broken:!1})}n.robPos=null}function b_(n){let e=new Oc(n.x,n.z,n.fx,n.fz),t=26,i=22,s=6,r=Gm(e,t,i,s,{id:n.id,ext:"iClubExt",int:"iClubWall",floor:"iWoodDark",ceil:"iClubCeil",door:2.6,vs:6});n.interior=r,r.site=n,Vm(e,.08,0,4.4,12,2.2,"CLUB MEDUSA","#120018","#ff2fb4",1.6),e.box("gold",.8,1,-4.5,-1.6,0,1,{}),e.box("iRedPaint",.85,.95,-4.4,-1.7,.75,.85,{}),e.box("iDance",-14,-6,-5,5,.105,.14,{top:"iDance",ts:10,bottom:!1}),e.box("iDJ",-20.6,-19.2,-3,3,0,1.25,{collide:!0,s:6,vs:1.25,top:"iBlack"});for(let u of[-5,5])e.box("iBlack",-21.3,-20.1,u-.7,u+.7,0,2.8,{collide:!0});e.box("iCounter",-17,-5,-10.8,-10,0,1.1,{collide:!0,s:1.5}),e.box("iBottles",-17,-5,-12.7,-12.2,0,2.6,{s:3,vs:2.6,top:"iCounter"});for(let u of[-5,-9,-13])e.box("iSofa",u-1.3,u+1.3,11.2,12.6,0,.75,{collide:!0,s:1});e.box("iClubWall",-17.3,-17,7,8.4,0,s,{collide:!0,s:3,vs:6}),e.box("iClubWall",-17.3,-17,10.4,t/2-.3,0,s,{collide:!0,s:3,vs:6}),e.box("iClubWall",-17.3,-17,8.4,10.4,3,s,{s:3,vs:6}),e.box("iClubWall",-i+.3,-17,7,7.3,0,s,{collide:!0,s:3,vs:6}),e.box("iWoodDark",-20.4,-19.4,8.2,10.2,0,.8,{collide:!0}),e.box("iSteel",-21.6,-20.7,11,12.4,0,1.4,{collide:!0}),e.box("gold",-20.72,-20.66,11.5,11.9,.6,.9,{}),n.robPos=e.p(-19.8,11.6),n.bartender={p:e.p(-11,-11.4),h:e.yawR()},n.bouncers=[{p:e.p(1.6,2.4),h:e.yaw()},{p:e.p(-15.5,9.4),h:e.yaw()}],n.dancers=[];for(let u=0;u<9;u++)n.dancers.push({p:e.p(-7-Math.random()*6,-4+Math.random()*8),h:Math.random()*6.28});let o=u=>new un({color:u,transparent:!0,opacity:.16,blending:Qn,depthWrite:!1,side:tn}),a=new ls(1.6,5.6,20,1,!0).translate(0,-2.8,0);[[-7,-3,16723892],[-7,3,2483199],[-13,-3,2483199],[-13,3,16770560]].forEach(([u,f,d],m)=>{let _=new q(a,o(d)),[g,p]=e.p(u,f);_.position.set(g,s-.05,p),_.raycast=()=>{},x.scene.add(_),dn.beams.push({m:_,ph:m*1.7})});let l=new q(new jr(.45,1),new Te({color:14540253,metalness:1,roughness:.1,flatShading:!0,emissive:3355443})),[c,h]=e.p(-10,0);l.position.set(c,s-.8,h),x.scene.add(l),dn.ball=l,dn.club={x:e.p(-10,0)[0],z:e.p(-10,0)[1],I:r}}function E_(){for(let n in od){let e=od[n];if(!e.pos.length)continue;let t=new Ot;t.setAttribute("position",new je(e.pos,3)),t.setAttribute("normal",new je(e.nor,3)),t.setAttribute("uv",new je(e.uv,2)),t.computeBoundingSphere();let i=new q(t,Js(n)),s=i.material.transparent;i.castShadow=!s&&n!=="iDance"&&n!=="iRug",i.receiveShadow=!s,i.matrixAutoUpdate=!1,i.updateMatrix(),s&&(i.renderOrder=2),x.scene.add(i),s||x.buildingMeshes.push(i)}}function T_(){ad||oR()}function Ks(n,e){for(let t of ld)if(n>t.x0&&n<t.x1&&e>t.z0&&e<t.z1)return t;return null}function w_(n,e){let t=Ks(n.x,n.z),i=Ks(e.x,e.z);return t===i?null:t?Math.hypot(n.x-t.door.i.x,n.z-t.door.i.z)>1.3?t.door.i:t.door.o:Math.hypot(n.x-i.door.o.x,n.z-i.door.o.z)>1.3?i.door.o:i.door.i}function R_(n,e){for(let t of ld){let[i,s,r,o]=t.doorRect,a=Math.max(i,Math.min(n.x,r)),l=Math.max(s,Math.min(n.z,o)),c=n.x-a,h=n.z-l,u=c*c+h*h;if(u>=e*e)continue;if(u<1e-8){let d=t.F.fx,m=t.F.fz;return n.x=a+d*e,n.z=l+m*e,{nx:d,nz:m}}let f=Math.sqrt(u);return c/=f,h/=f,n.x=a+c*e,n.z=l+h*e,{nx:c,nz:h}}return null}function A_(n){let e=x.player,t=e.getPos();for(let r of ld){let o=r.site&&r.site.vault;o&&o.open!==o.target&&(o.open+=Math.sign(o.target-o.open)*Math.min(Math.abs(o.target-o.open),n*.55),o.pivot.rotation.y=o.base-o.open*1.75,o.col.h=o.open>.35?-1:3.5)}let i=dn.club;if(!i)return;let s=Math.hypot(t.x-i.x,t.z-i.z);if(!(s>140)){dn.danceT+=n,dn.danceT>.25&&(dn.danceT=0,x_(x.time));for(let r of dn.beams)r.m.rotation.x=Math.sin(x.time*.9+r.ph)*.55,r.m.rotation.z=Math.cos(x.time*.7+r.ph)*.55;if(dn.ball&&(dn.ball.rotation.y+=n*1.2),!i.quiet&&(dn.beatT-=n,dn.beatT<=0)){dn.beatT+=60/124/2;let o=Ks(t.x,t.z)===i.I?.9:Math.max(0,1-s/60)*.35;o>.02&&(dn.beat%2===0?ke("kick",o):ke("hat",o),dn.beat%4===2&&ke("bass",o*.6)),dn.beat++}}}function Wm(n){dn.club&&(dn.club.quiet=n)}var Ua=class n extends q{constructor(){let e=n.SkyShader,t=new qt({name:e.name,uniforms:Wn.clone(e.uniforms),vertexShader:e.vertexShader,fragmentShader:e.fragmentShader,side:Vn,depthWrite:!1});super(new Ae(1,1,1),t),this.isSky=!0}};Ua.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new I},cloudScale:{value:2e-4},cloudSpeed:{value:2e-5},cloudCoverage:{value:.4},cloudDensity:{value:.4},cloudElevation:{value:.5},showSunDisc:{value:1},time:{value:0}},vertexShader:`
		uniform vec3 sunPosition;
		uniform float rayleigh;
		uniform float turbidity;
		uniform float mieCoefficient;

		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying float vSunfade;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		// constants for atmospheric scattering
		const float e = 2.71828182845904523536028747135266249775724709369995957;
		const float pi = 3.141592653589793238462643383279502884197169;

		// wavelength of used primaries, according to preetham
		const vec3 lambda = vec3( 680E-9, 550E-9, 450E-9 );
		// this pre-calculation replaces older TotalRayleigh(vec3 lambda) function:
		// (8.0 * pow(pi, 3.0) * pow(pow(n, 2.0) - 1.0, 2.0) * (6.0 + 3.0 * pn)) / (3.0 * N * pow(lambda, vec3(4.0)) * (6.0 - 7.0 * pn))
		const vec3 totalRayleigh = vec3( 5.804542996261093E-6, 1.3562911419845635E-5, 3.0265902468824876E-5 );

		// mie stuff
		// K coefficient for the primaries
		const float v = 4.0;
		const vec3 K = vec3( 0.686, 0.678, 0.666 );
		// MieConst = pi * pow( ( 2.0 * pi ) / lambda, vec3( v - 2.0 ) ) * K
		const vec3 MieConst = vec3( 1.8399918514433978E14, 2.7798023919660528E14, 4.0790479543861094E14 );

		// earth shadow hack
		// cutoffAngle = pi / 1.95;
		const float cutoffAngle = 1.6110731556870734;
		const float steepness = 1.5;
		const float EE = 1000.0;

		float sunIntensity( float zenithAngleCos ) {
			zenithAngleCos = clamp( zenithAngleCos, -1.0, 1.0 );
			return EE * max( 0.0, 1.0 - pow( e, -( ( cutoffAngle - acos( zenithAngleCos ) ) / steepness ) ) );
		}

		vec3 totalMie( float T ) {
			float c = ( 0.2 * T ) * 10E-18;
			return 0.434 * c * MieConst;
		}

		void main() {

			vec4 worldPosition = modelMatrix * vec4( position, 1.0 );
			vWorldPosition = worldPosition.xyz;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			gl_Position.z = gl_Position.w; // set z to camera.far

			vSunDirection = normalize( sunPosition );

			vSunE = sunIntensity( vSunDirection.y );

			vSunfade = 1.0 - clamp( 1.0 - exp( ( sunPosition.y / 450000.0 ) ), 0.0, 1.0 );

			float rayleighCoefficient = rayleigh - ( 1.0 * ( 1.0 - vSunfade ) );

			// extinction (absorption + out scattering)
			// rayleigh coefficients
			vBetaR = totalRayleigh * rayleighCoefficient;

			// mie coefficients
			vBetaM = totalMie( turbidity ) * mieCoefficient;

		}`,fragmentShader:`
		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		uniform float mieDirectionalG;
		uniform float cloudScale;
		uniform float cloudSpeed;
		uniform float cloudCoverage;
		uniform float cloudDensity;
		uniform float cloudElevation;
		uniform float showSunDisc;
		uniform float time;

		// gradient at a lattice corner; sinless hash so every GPU produces the same clouds
		vec2 gradient( vec2 i ) {
			vec3 p = fract( i.xyx * vec3( 0.1031, 0.1030, 0.0973 ) );
			p += dot( p, p.yzx + 33.33 );
			return fract( ( p.xx + p.yz ) * p.zy ) * 2.0 - 1.0;
		}

		// 2D gradient noise: isotropic lobes like Perlin at value-noise cost
		float noise( vec2 p ) {
			vec2 i = floor( p );
			vec2 f = fract( p );
			vec2 u = f * f * f * ( f * ( f * 6.0 - 15.0 ) + 10.0 ); // quintic fade
			float a = dot( gradient( i ), f );
			float b = dot( gradient( i + vec2( 1.0, 0.0 ) ), f - vec2( 1.0, 0.0 ) );
			float c = dot( gradient( i + vec2( 0.0, 1.0 ) ), f - vec2( 0.0, 1.0 ) );
			float d = dot( gradient( i + vec2( 1.0, 1.0 ) ), f - vec2( 1.0, 1.0 ) );
			return mix( mix( a, b, u.x ), mix( c, d, u.x ), u.y ) * 1.6; // ~[-1,1]
		}

		// fbm; per-octave drift makes clouds billow instead of scrolling as a rigid stamp
		float fbm( vec2 p, float drift ) {
			float result = 0.0;
			float amplitude = 1.0;
			for ( int i = 0; i < 4; i ++ ) {
				result += amplitude * noise( p );
				amplitude *= 0.5;
				p = p * 2.0 + drift;
			}
			return result;
		}

		// constants for atmospheric scattering
		const float pi = 3.141592653589793238462643383279502884197169;

		const float n = 1.0003; // refractive index of air
		const float N = 2.545E25; // number of molecules per unit volume for air at 288.15K and 1013mb (sea level -45 celsius)

		// optical length at zenith for molecules
		const float rayleighZenithLength = 8.4E3;
		const float mieZenithLength = 1.25E3;
		// 66 arc seconds -> degrees, and the cosine of that
		const float sunAngularDiameterCos = 0.999956676946448443553574619906976478926848692873900859324;

		// 3.0 / ( 16.0 * pi )
		const float THREE_OVER_SIXTEENPI = 0.05968310365946075;
		// 1.0 / ( 4.0 * pi )
		const float ONE_OVER_FOURPI = 0.07957747154594767;

		float rayleighPhase( float cosTheta ) {
			return THREE_OVER_SIXTEENPI * ( 1.0 + pow( cosTheta, 2.0 ) );
		}

		float hgPhase( float cosTheta, float g ) {
			float g2 = pow( g, 2.0 );
			float inverse = 1.0 / pow( 1.0 - 2.0 * g * cosTheta + g2, 1.5 );
			return ONE_OVER_FOURPI * ( ( 1.0 - g2 ) * inverse );
		}

		void main() {

			vec3 direction = normalize( vWorldPosition - cameraPosition );

			// optical length
			// cutoff angle at 90 to avoid singularity in next formula.
			float zenithAngle = acos( max( 0.0, direction.y ) );
			float inverse = 1.0 / ( cos( zenithAngle ) + 0.15 * pow( 93.885 - ( ( zenithAngle * 180.0 ) / pi ), -1.253 ) );
			float sR = rayleighZenithLength * inverse;
			float sM = mieZenithLength * inverse;

			// combined extinction factor
			vec3 Fex = exp( -( vBetaR * sR + vBetaM * sM ) );

			// in scattering
			float cosTheta = dot( direction, vSunDirection );

			float rPhase = rayleighPhase( cosTheta * 0.5 + 0.5 );
			vec3 betaRTheta = vBetaR * rPhase;

			float mPhase = hgPhase( cosTheta, mieDirectionalG );
			vec3 betaMTheta = vBetaM * mPhase;

			vec3 Lin = pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * ( 1.0 - Fex ), vec3( 1.5 ) );
			Lin *= mix( vec3( 1.0 ), pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * Fex, vec3( 1.0 / 2.0 ) ), clamp( pow( 1.0 - vSunDirection.y, 5.0 ), 0.0, 1.0 ) );

			// nightsky
			float theta = acos( direction.y ); // elevation --> y-axis, [-pi/2, pi/2]
			float phi = atan( direction.z, direction.x ); // azimuth --> x-axis [-pi/2, pi/2]
			vec2 uv = vec2( phi, theta ) / vec2( 2.0 * pi, pi ) + vec2( 0.5, 0.0 );
			vec3 L0 = vec3( 0.1 ) * Fex;

			// composition + solar disc
			float sundisc = clamp( ( cosTheta - sunAngularDiameterCos ) * 50000.0, 0.0, 1.0 ) * showSunDisc;
			vec3 sundiscColor = ( 760.0 * sundisc ) * min( vSunE * Fex, 80.0 );

			vec3 texColor = ( Lin + L0 ) * 0.04 + sundiscColor + vec3( 0.0, 0.0003, 0.00075 );

			// Clouds
			if ( direction.y > 0.0 && cloudCoverage > 0.0 ) {

				// Project to cloud plane (higher elevation = clouds appear lower/closer)
				float elevation = mix( 1.0, 0.1, cloudElevation );
				vec2 cloudUV = direction.xz / ( direction.y * elevation );
				cloudUV *= cloudScale;
				cloudUV += time * cloudSpeed;

				// Cloud density field
				float evolve = time * cloudSpeed * 300.0;
				float cloudNoise = clamp( fbm( cloudUV * 1000.0, evolve ) * 0.7 + 0.5, 0.0, 1.0 );

				// Large-scale coverage variation: clear gaps next to dense banks
				float region = noise( cloudUV * 300.0 ) * 0.37 + 0.5;
				float cov = clamp( cloudCoverage + ( region - 0.5 ) * 0.6, 0.0, 1.0 );

				// Carve clouds where noise rises above the coverage level
				float threshold = 1.0 - cov;
				float cloudMask = smoothstep( threshold, threshold + 0.3, cloudNoise );

				// Fade clouds near horizon (adjusted by elevation)
				float horizonFade = smoothstep( 0.0, 0.03 + 0.06 * cloudElevation, direction.y );
				cloudMask *= horizonFade;

				// Cloud lighting from the sky's own radiance
				float dayFactor = smoothstep( -0.08, 0.3, vSunDirection.y );
				vec3 sunColor = vSunE * Fex * 0.22 * 0.04; // 0.22 ~ albedo/pi, 0.04 = exposure; the aerial composite adds the eye-leg extinction
				vec3 skyAmbient = Lin * 0.04 + vec3( 0.0, 0.0003, 0.00075 );

				// Beer-powder self-shadow from the sampled density
				float depth = max( 0.0, cloudNoise - threshold );
				float beer = exp( depth * -4.0 );
				float powder = 1.0 - beer * beer; // beer*beer == exp(-8*depth)
				float shade = mix( 0.45, 1.0, clamp( beer * powder * 2.6, 0.0, 1.0 ) ); // 2.6 = 1/0.385, normalizes beer*powder peak to 1

				// Henyey-Greenstein forward lobe ( g = 0.7 ): silver lining on rims toward the sun
				float silver = clamp( 0.51 / pow( 1.49 - cosTheta * 1.4, 1.5 ), 0.0, 3.0 ); // 0.51=1-g^2, 1.49=1+g^2, 1.4=2g
				float edge = cloudMask * ( 1.0 - cloudMask ) * 4.0;

				vec3 cloudColor = skyAmbient + sunColor * shade;
				cloudColor += sunColor * silver * edge * 0.6;
				cloudColor *= max( dayFactor, 0.03 );

				// Cloud opacity via Beer's law: density sets how solid the clouds get
				float alpha = ( 1.0 - exp( depth * cloudDensity * -12.0 ) ) * horizonFade;

				// Occlude the sun disc/glow behind opaque cloud
				texColor -= L0 * 0.04 * alpha;

				// Composite through the atmosphere so distant clouds dissolve into haze
				vec3 cloudAerial = mix( texColor, cloudColor, Fex );
				texColor = mix( texColor, cloudAerial, alpha );

			}

			gl_FragColor = vec4( texColor, 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var Wt=[-450,-250,-50,150,350],Pt=8,Ln=-450,ai=350,Oa=440,ds=-1,Zm=Wt.flatMap(n=>[n-10.5,n+10.5]).sort((n,e)=>n-e),Ye={x0:452,x1:600,z:520,hw:3.5},ps={minX:-690,maxX:505,minZ:-690,maxZ:690},Kt={x0:-640,x1:-100,z0:-620,z1:-580},vt={spawn:{x:188,z:96,h:-Math.PI/2},save:{x:194,z:96},hospital:{x:-68,z:-110},police:{x:-272,z:-300},shop:{x:-64,z:96},dealer:{x:125,z:-100},marina:{x:415,z:520},casino:{x:376,z:-196},gang:{x:-575,z:205},airport:{x:-380,z:-475},plane:{x:-600,z:-600,h:Math.PI/2}},ji=[],In=[{id:"colmado1",name:"Colmado La Esquina",type:"store",x:-200,z:164.5,fx:0,fz:-1,time:9,cash:[900,1800],stars:2},{id:"super1",name:"S\xFAper B\xE1varo",type:"store",x:200,z:-262.5,fx:0,fz:1,time:11,cash:[1500,2800],stars:2},{id:"colmado2",name:"Colmado Don Pepe",type:"store",x:-264.5,z:0,fx:1,fz:0,time:9,cash:[900,1800],stars:2},{id:"banco",name:"Banco del Este",type:"bank",x:-7,z:4,fx:-1,fz:0,time:20,cash:[18e3,3e4],stars:4},{id:"joyeria",name:"Joyer\xEDa Coral",type:"jewel",x:140.5,z:4,fx:1,fz:0,cash:[700,1500],stars:3},{id:"bomba",name:"Bomba Isla",type:"store",x:-222,z:4,fx:-1,fz:0,time:8,cash:[700,1500],stars:2},{id:"farmacia",name:"Farmacia Los Corales",type:"store",x:296,z:159.5,fx:0,fz:-1,time:10,cash:[1200,2200],stars:2},{id:"cambio",name:"Casa de Cambio Caribe",type:"store",x:296,z:-59.5,fx:0,fz:1,time:14,cash:[4e3,7e3],stars:3,guard:!0},{id:"club",name:"Club Medusa",type:"safe",x:340.5,z:96,fx:1,fz:0,time:16,cash:[8e3,14e3],stars:3}];function jm(n){let e=x.time%34;return n==="z"?e<14?"g":e<17?"y":"r":e>=17&&e<31?"g":e>=31?"y":"r"}var Xm={},I_=[],L_=[],D_=[],Xe=Hy(20261202),Lt=(n,e)=>n+Xe()*(e-n),qm=n=>n[Math.floor(Xe()*n.length)];function $t(n,e){return n>Ye.x0&&n<Ye.x1&&Math.abs(e-Ye.z)<Ye.hw?.8:n<=Oa?0:-(n-Oa)*(3/160)}function N_(n,e){return n>Ye.x0&&n<Ye.x1-2&&Math.abs(e-Ye.z)<=Ye.hw-.5}function cR(n,e,t=0){let i=Pt+t;for(let s of Wt)if(Math.abs(n-s)<i&&e>Ln-i&&e<ai+i||Math.abs(e-s)<i&&n>Ln-i&&n<ai+i)return!0;return Math.abs(n+250)<i&&e>-625&&e<Ln||n>Kt.x0-t&&n<Kt.x1+t&&e>Kt.z0-t&&e<Kt.z1+t}function Jt(n,e,t,i=!0){let s=document.createElement("canvas");s.width=n,s.height=e;let r=s.getContext("2d");t(r,n,e);let o=new qi(s);return i&&(o.wrapS=o.wrapT=Zn),o.colorSpace=nn,o.anisotropy=8,o}function bn(n,e,t,i,s,r){n.fillStyle=i,n.fillRect(0,0,e,t);for(let o=0;o<r;o++){let a=(Xe()-.5)*s;n.fillStyle=a>0?`rgba(255,255,255,${a})`:`rgba(0,0,0,${-a})`,n.fillRect(Xe()*e,Xe()*t,1+Xe()*2,1+Xe()*2)}}function za(n,e){return Jt(512,512,t=>{let i=s=>Xe()<.38?s?`rgb(255,${200+Xe()*40|0},${120+Xe()*60|0})`:`rgb(${200+Xe()*40|0},225,255)`:"#000";if(e)t.fillStyle="#000",t.fillRect(0,0,512,512);else if(n==="hotel")bn(t,512,512,"#efe7d6",.08,3e3);else if(n==="glass"){let s=t.createLinearGradient(0,0,512,512);s.addColorStop(0,"#1b3a5a"),s.addColorStop(.5,"#3d6d93"),s.addColorStop(1,"#16304b"),t.fillStyle=s,t.fillRect(0,0,512,512)}else bn(t,512,512,"#f6f3ec",.06,2500);for(let s=0;s<8;s++)for(let r=0;r<8;r++){let o=r*64,a=s*64;if(n==="hotel"){if(e){t.fillStyle=i(!0),t.fillRect(o+10,a+12,44,34);continue}let l=t.createLinearGradient(o,a+12,o,a+46);l.addColorStop(0,"#2c4a63"),l.addColorStop(1,"#7aa3c2"),t.fillStyle=l,t.fillRect(o+10,a+12,44,34),t.fillStyle="#ffffff",t.fillRect(o+4,a+50,56,6),t.strokeStyle="rgba(255,255,255,0.9)",t.lineWidth=1.5,t.beginPath(),t.moveTo(o+4,a+38),t.lineTo(o+60,a+38),t.stroke();for(let c=0;c<8;c++)t.beginPath(),t.moveTo(o+6+c*7.5,a+38),t.lineTo(o+6+c*7.5,a+50),t.stroke()}else if(n==="glass"){if(e){t.fillStyle=i(!1),t.fillRect(o+2,a+2,60,60);continue}t.strokeStyle="#9fb6c8",t.lineWidth=2,t.strokeRect(o+1,a+1,62,62),t.fillStyle="rgba(255,255,255,0.06)",t.fillRect(o+2,a+2,30,60)}else{if(e){t.fillStyle=i(!0),t.fillRect(o+20,a+16,24,30);continue}t.fillStyle="#34536b",t.fillRect(o+20,a+16,24,30),t.fillStyle="#ffffff",t.fillRect(o+31,a+16,2,30),t.fillRect(o+20,a+30,24,2),t.fillStyle="#7a5230",t.fillRect(o+11,a+16,8,30),t.fillRect(o+45,a+16,8,30),t.fillStyle="rgba(0,0,0,0.12)",t.fillRect(o+18,a+46,28,3)}}})}var yt=null;function hR(){yt={},yt.asphalt=Jt(256,256,(n,e,t)=>bn(n,e,t,"#3a3d42",.18,9e3)),yt.road=Jt(256,512,(n,e,t)=>{bn(n,e,t,"#3a3d42",.18,14e3),n.fillStyle="#e8e8e8",n.fillRect(8,0,4,t),n.fillRect(e-12,0,4,t),n.fillStyle="#e6b800",n.fillRect(e/2-6,0,4,t),n.fillRect(e/2+2,0,4,t)}),yt.inter=Jt(256,256,(n,e,t)=>{bn(n,e,t,"#3a3d42",.18,9e3),n.fillStyle="rgba(235,235,235,0.9)";for(let i=0;i<8;i++)n.fillRect(20+i*28,4,14,26),n.fillRect(20+i*28,t-30,14,26),n.fillRect(4,20+i*28,26,14),n.fillRect(e-30,20+i*28,26,14)},!1),yt.sidewalk=Jt(128,128,(n,e,t)=>{bn(n,e,t,"#b9b5ad",.12,2500),n.strokeStyle="rgba(0,0,0,0.18)",n.lineWidth=2,n.strokeRect(0,0,e,t),n.beginPath(),n.moveTo(e/2,0),n.lineTo(e/2,t),n.moveTo(0,t/2),n.lineTo(e,t/2),n.stroke()}),yt.grass=Jt(256,256,(n,e,t)=>{bn(n,e,t,"#4a7a34",.25,16e3);for(let i=0;i<26;i++)n.fillStyle=Xe()<.5?"rgba(120,110,50,0.09)":"rgba(20,50,15,0.1)",n.beginPath(),n.ellipse(Xe()*e,Xe()*t,12+Xe()*30,8+Xe()*20,Xe()*3,0,7),n.fill();for(let i=0;i<300;i++)n.fillStyle=`rgba(${90+Xe()*40|0},${140+Xe()*50|0},60,0.5)`,n.fillRect(Xe()*e,Xe()*t,1,4)}),yt.lawn=Jt(256,256,(n,e,t)=>{bn(n,e,t,"#568a3a",.22,14e3);for(let i=0;i<20;i++)n.fillStyle=Xe()<.5?"rgba(130,120,60,0.07)":"rgba(20,55,15,0.08)",n.beginPath(),n.ellipse(Xe()*e,Xe()*t,10+Xe()*26,8+Xe()*18,Xe()*3,0,7),n.fill();n.fillStyle="rgba(255,255,255,0.05)",n.fillRect(0,0,e/2,t)}),yt.sand=Jt(256,256,(n,e,t)=>bn(n,e,t,"#e9d8b0",.18,18e3)),yt.runway=Jt(512,256,(n,e,t)=>{bn(n,e,t,"#2f3134",.15,12e3),n.fillStyle="#f0f0f0",n.fillRect(0,10,e,5),n.fillRect(0,t-15,e,5),n.fillRect(40,t/2-3,180,6),n.fillRect(296,t/2-3,180,6)}),yt.parking=Jt(128,128,(n,e,t)=>{bn(n,e,t,"#45484d",.15,3e3),n.fillStyle="#eee",n.fillRect(0,0,3,t*.45),n.fillRect(0,t*.55,3,t*.45)}),yt.concrete=Jt(128,128,(n,e,t)=>bn(n,e,t,"#a7a39c",.15,2500)),yt.wood=Jt(128,128,(n,e,t)=>{bn(n,e,t,"#8a6440",.15,2e3),n.fillStyle="rgba(0,0,0,0.25)";for(let i=0;i<8;i++)n.fillRect(0,i*16,e,2)}),yt.thatch=Jt(128,128,(n,e,t)=>{bn(n,e,t,"#9b7a45",.25,3e3),n.strokeStyle="rgba(60,40,15,0.5)";for(let i=0;i<60;i++){n.beginPath();let s=Xe()*e;n.moveTo(s,Xe()*t),n.lineTo(s+Xe()*4-2,Xe()*t),n.stroke()}}),yt.pool=Jt(128,128,(n,e,t)=>{n.fillStyle="#29b6d6",n.fillRect(0,0,e,t),n.strokeStyle="rgba(255,255,255,0.35)",n.lineWidth=2;for(let i=0;i<12;i++)n.beginPath(),n.arc(Xe()*e,Xe()*t,6+Xe()*12,0,Math.PI*1.2),n.stroke()}),yt.hotel=za("hotel",!1),yt.hotelE=za("hotel",!0),yt.glass=za("glass",!1),yt.glassE=za("glass",!0),yt.house=za("house",!1),yt.houseE=za("house",!0)}var Qs=null;function uR(){let n=(t,i,s={})=>{let r=new Te({map:t,emissiveMap:i,emissive:16767400,emissiveIntensity:0,roughness:.8,...s});return I_.push(r),r};Qs={hotel:n(yt.hotel,yt.hotelE),glass:n(yt.glass,yt.glassE,{roughness:.12,metalness:.75}),roof:new Te({map:yt.concrete,roughness:.95}),tile:new Te({color:11817770,roughness:.85}),thatch:new Te({map:yt.thatch,roughness:1}),wood:new Te({map:yt.wood,roughness:.9}),road:new Te({map:yt.road,roughness:.92}),inter:new Te({map:yt.inter,roughness:.92}),asphalt:new Te({map:yt.asphalt,roughness:.92}),sidewalk:new Te({map:yt.sidewalk,roughness:.9}),lawn:new Te({map:yt.lawn,roughness:1}),parking:new Te({map:yt.parking,roughness:.9}),runway:new Te({map:yt.runway,roughness:.9}),pool:new Te({map:yt.pool,roughness:.45,metalness:.1,emissive:675174,emissiveIntensity:.25}),cRed:new Te({color:11022884,roughness:.7,metalness:.3}),cBlue:new Te({color:2051724,roughness:.7,metalness:.3}),cGreen:new Te({color:2976318,roughness:.7,metalness:.3}),gold:new Te({color:13934615,roughness:.3,metalness:1}),trim:new Te({color:15328474,roughness:.7})},["#ffd1dc","#bde0fe","#caffbf","#fff3b0","#ffc8a2","#e0c3fc","#ffffff"].forEach((t,i)=>{Qs["house"+i]=n(yt.house,yt.houseE,{color:new Fe(t)})})}function Ir(n,e){return n[e]||(n[e]={pos:[],nor:[],uv:[]})}function Ym(n,e,t,i,s,r,o){let a=n.pos,l=n.nor,c=n.uv,h=[[e,o[0]],[t,o[1]],[i,o[2]],[e,o[0]],[i,o[2]],[s,o[3]]];for(let[u,f]of h)a.push(u[0],u[1],u[2]),l.push(r[0],r[1],r[2]),c.push(f[0],f[1])}function Pr(n,e,t,i,s,r,o,a,l,c){Ym(n,e,t,i,s,r,[[o,a],[l,a],[l,c],[o,c]])}var Jm=[];function Ti(n,e,t,i,s,r,o,a=4){(e==="parking"||e==="asphalt"||e==="runway"||e==="pool")&&Jm.push([Math.min(t,s)-2,Math.min(i,r)-2,Math.max(t,s)+2,Math.max(i,r)+2]),Pr(Ir(n,e),[t,o,r],[s,o,r],[s,o,i],[t,o,i],[0,1,0],t/a,-r/a,s/a,-i/a)}function oi(n,e,t,i,s,r,o,a,l=0,c=32,h=28){let u=Ir(n,e),f=Ir(n,t),d=i-r/2,m=i+r/2,_=s-o/2,g=s+o/2,p=l+a,v=l/h,b=p/h;Pr(u,[d,l,g],[m,l,g],[m,p,g],[d,p,g],[0,0,1],0,v,r/c,b),Pr(u,[m,l,_],[d,l,_],[d,p,_],[m,p,_],[0,0,-1],0,v,r/c,b),Pr(u,[m,l,g],[m,l,_],[m,p,_],[m,p,g],[1,0,0],0,v,o/c,b),Pr(u,[d,l,_],[d,l,g],[d,p,g],[d,p,_],[-1,0,0],0,v,o/c,b),Pr(f,[d,p,g],[m,p,g],[m,p,_],[d,p,_],[0,1,0],d/8,g/8,m/8,_/8)}var cd=new I,hd=new I,C_=new ht;function fR(n,e,t,i){let s=t.index?t.toNonIndexed():t,r=Ir(n,e),o=s.attributes.position,a=s.attributes.normal,l=s.attributes.uv;C_.getNormalMatrix(i);for(let c=0;c<o.count;c++)cd.fromBufferAttribute(o,c).applyMatrix4(i),r.pos.push(cd.x,cd.y,cd.z),hd.fromBufferAttribute(a,c).applyMatrix3(C_).normalize(),r.nor.push(hd.x,hd.y,hd.z),r.uv.push(l?l.getX(c):0,l?l.getY(c):0)}function P_(n,e={shadow:!0,hit:!0}){for(let t in n){let i=n[t];if(!i.pos.length)continue;let s=new Ot;s.setAttribute("position",new je(i.pos,3)),s.setAttribute("normal",new je(i.nor,3)),s.setAttribute("uv",new je(i.uv,2)),s.computeBoundingSphere(),s.computeBoundingBox();let r=new q(s,Qs[t]);r.castShadow=!!e.shadow,r.receiveShadow=!0,r.matrixAutoUpdate=!1,r.updateMatrix(),x.scene.add(r),e.hit&&x.buildingMeshes.push(r)}}var $m=[],ud=[],Fc=[],Km=ud;function Yt(n,e,t=1){$m.push({x:n,z:e,s:t*Lt(.8,1.25),r:Xe()*6.28}),gi(n,e,.45,8)}function Ei(n,e,t,i,s,r,o,a="roof"){if(oi(n,e,a,t,i,s,r,o),ri(t-s/2,i-r/2,t+s/2,i+r/2,o),o>5&&(oi(n,"trim","roof",t,i,s+.7,r+.7,.6,o-.15,4,4),oi(n,"roof","roof",t,i,s-.6,r-.6,.9,o,8,8),oi(n,"trim","trim",t,i,s+.25,r+.25,.9,0,4,4),o>14&&e!=="glass"))for(let l=11.2;l<o-4;l+=11.2)oi(n,"trim","trim",t,i,s+.35,r+.35,.3,l,4,4);o>12&&Xe()<.75&&oi(n,"roof","roof",t+Lt(-s/5,s/5),i+Lt(-r/5,r/5),Lt(3,7),Lt(3,7),Lt(2,3.5),o)}var dR=new ls(1,1,4,1).rotateY(Math.PI/4);function U_(n,e,t,i,s,r,o,a){let l=new ct().compose(new I(t,o+a/2,i),new Mn,new I(s/Math.SQRT2*1.08,a,r/Math.SQRT2*1.08));fR(n,e,dR,l)}function z_(n,e,t,i,s){Ti(n,"sidewalk",e-2,t-2,i+2,s+2,.1,4),Ti(n,"pool",e,t,i,s,.12,8)}function pR(n,e,t,i,s,r){Ti(n,"parking",e,t,i,s,.1,5);let o=Math.floor((s-t)/14);for(let a=0;a<o;a++){let l=t+7+a*14;for(let c=e+4;c<i-3;c+=5)Xe()<.2&&ji.push({x:c,z:l,h:Xe()<.5?0:Math.PI,spec:qm(r)})}}function Pn(n,e,t,i,s,r,o,a="#111",l="#fff",c=.6){let h=Jt(512,128,(f,d,m)=>{f.fillStyle=a,f.fillRect(0,0,d,m),f.fillStyle=l,f.font="bold 64px Impact, Arial Black, sans-serif",f.textAlign="center",f.textBaseline="middle";let _=64;for(;f.measureText(n).width>d-30&&_>20;)_-=4,f.font=`bold ${_}px Impact, Arial Black, sans-serif`;f.fillText(n,d/2,m/2+4)},!1),u=new q(new Gn(s,r),new Te({map:h,emissiveMap:h,emissive:16777215,emissiveIntensity:c,roughness:.6}));return u.position.set(e,t,i),u.rotation.y=o,x.scene.add(u),u}var mR=[{x:-200,z:200,build(){Cr(In.find(n=>n.id==="colmado1"),{ext:"house2",awn:"cRed",bg:"#c8102e"}),Yt(-230,190),Yt(-170,230)}},{x:200,z:-300,build(){Cr(In.find(n=>n.id==="super1"),{ext:"house4",awn:"cBlue",bg:"#0b5fa5",W:16,D:14}),Yt(230,-300),Yt(170,-330)}},{x:-300,z:0,build(){Cr(In.find(n=>n.id==="colmado2"),{ext:"house3",awn:"cGreen",bg:"#1b7a3a",fg:"#fff3b0"}),Yt(-300,30)}},{x:0,z:0,build(){M_(In.find(n=>n.id==="banco"));for(let[n,e]of[[-20,-30],[-20,38],[40,-30],[40,38]])Yt(n,e)}},{x:100,z:0,build(){S_(In.find(n=>n.id==="joyeria")),Yt(120,-30),Yt(120,40)}},{x:-200,z:0,build(n){v_(In.find(e=>e.id==="bomba")),Ti(n,"asphalt",-241,-14,-222,22,.1,8),Yt(-190,30)}},{x:296,z:200,build(){y_(In.find(n=>n.id==="farmacia")),Yt(280,200),Yt(320,210)}},{x:296,z:-100,build(){__(In.find(n=>n.id==="cambio")),Yt(270,-90),Yt(320,-100)}},{x:296,z:100,build(){b_(In.find(n=>n.id==="club")),Yt(337,117),Yt(337,75)}},{x:210,z:100,build(n){Ei(n,"house6",215,96,26,22,8,"roof"),oi(n,"wood","wood",215,96,28,24,.6,8),z_(n,232,68,246,86);for(let[e,t]of[[200,70],[240,120],[230,60],[245,100],[205,125]])Yt(e,t);Pn("CASA",201.9,6,96,6,1.5,-Math.PI/2,"#0b3d91"),Ti(n,"parking",176,64,196,84,.1,5),ji.push({x:184,z:74,h:0,spec:"aston"},{x:190,z:72,h:0,spec:"moto"})}},{x:100,z:-110,build(n){Ei(n,"glass",85,-104,40,30,8),Ti(n,"parking",110,-150,141,-60,.1,5),Pn("SUPERCARROS PUNTA CANA",105.1,6,-104,26,4,Math.PI/2,"#c8102e");for(let[e,t]of[[60,-140],[60,-65],[100,-140]])Yt(e,t);[["veloce",-92],["porsa",-106],["mustango",-120],["ferrino",-134],["lambora",-148]].forEach(([e,t])=>ji.push({x:125,z:t,h:Math.PI/2,spec:e})),[["aston",-92],["volta",-106],["mclara",-120],["rango",-134],["moto",-146]].forEach(([e,t])=>ji.push({x:136,z:t,h:Math.PI/2,spec:e}))}},{x:-100,z:96,build(n){Ei(n,"roof",-80,96,18,14,5),Pn("ARMER\xCDA",-70.9,4,96,8,2,Math.PI/2,"#8b0000"),Yt(-120,70),Yt(-120,125)}},{x:-110,z:-110,build(n){Ei(n,"hotel",-100,-110,40,30,18),Pn("HOSPITAL \u271A",-79.9,14,-110,16,4,Math.PI/2,"#ffffff","#d00000"),Ti(n,"parking",-140,-150,-122,-70,.1,5)}},{x:-310,z:-300,build(n){Ei(n,"hotel",-310,-300,36,24,10),Pn("POLIC\xCDA NACIONAL",-291.9,8,-300,18,3,Math.PI/2,"#0b3d91"),Ti(n,"parking",-290,-345,-262,-255,.1,5),ji.push({x:-280,z:-335,h:Math.PI/2,spec:"police"},{x:-280,z:-265,h:Math.PI/2,spec:"police"})}},{x:400,z:-200,build(n){Ei(n,"glass",405,-196,44,60,16),oi(n,"gold","gold",405,-196,46,62,1.2,16),oi(n,"gold","gold",382.4,-196,1,12,7,0),Pn("CASINO CARIBE",382.8,12,-196,30,6,-Math.PI/2,"#3b0a57","#ffd700",1.2);for(let e of[-235,-157])for(let t of[370,390,410,430])Yt(t,e)}},{x:400,z:500,build(n){Ei(n,"house4",395,470,16,12,5),Pn("MARINA CAP CANA",395,4,476.1,10,2,0,"#0b5fa5");for(let[e,t]of[[375,500],[375,540],[430,480],[430,560]])Yt(e,t)}},{x:-560,z:230,build(n){Ei(n,"roof",-595,190,24,30,9),Ei(n,"roof",-560,235,30,16,9);let e=(t,i,s,r,o)=>{oi(n,t,t,i,s,r,o,2.6),ri(i-r/2,s-o/2,i+r/2,s+o/2,2.6)};e("cRed",-550,175,12,2.5),e("cBlue",-600,225,2.5,12),e("cGreen",-540,215,12,2.5),e("cBlue",-550,178,12,2.5),Ti(n,"asphalt",-612,159,-536,249,.1,8)}}];function gR(n,e,t,i,s,r){let a=e+7,l=t-7,c=i+7,h=s-7,u=l-a,f=h-c,d=(a+l)/2,m=(c+h)/2;if(u<12||f<12)return;let _=Xe(),g;if(r==="downtown"?g=_<.72?"tower":_<.86?"plaza":"parking":r==="resort"?g=_<.8?"hotel":"park":g=_<.55?"houses":_<.7?"park":_<.85?"parking":"midrise",g==="tower"){let p=Lt(22,Math.min(42,u)),v=Lt(22,Math.min(42,f)),b=Lt(40,115),y=d+Lt(-(u-p)/2,(u-p)/2),S=m+Lt(-(f-v)/2,(f-v)/2),E=Xe()<.6?"glass":"hotel";Ei(n,E,y,S,p,v,b),b>70&&Xe()<.6&&oi(n,E,"roof",y,S,p*.6,v*.6,14,b),u-p>10&&Yt(a+3,c+3)}else if(g==="hotel"){let p=Lt(22,Math.min(36,u)),v=Lt(34,Math.min(70,f)),b=Lt(15,34),y=a+p/2+1,S=m+Lt(-(f-v)/2,(f-v)/2);Ei(n,qm(["hotel","hotel","house6","house1"]),y,S,p,v,b);let E=y+p/2+4;l-E>12&&z_(n,E,m-10,Math.min(l-2,E+14),m+10);for(let M=0;M<4;M++)Yt(Lt(a,l),Xe()<.5?c+1:h-1)}else if(g==="midrise"){let p=Lt(18,Math.min(36,u)),v=Lt(18,Math.min(36,f)),b=Lt(10,22);Ei(n,qm(["hotel","house0","house1","house3"]),d,m,p,v,b),Yt(a+2,c+2),Yt(l-2,h-2)}else if(g==="houses"){let p=u/2,v=f/2;for(let b=0;b<2;b++)for(let y=0;y<2;y++){let S=a+p*(b+.5),E=c+v*(y+.5),M=Lt(10,Math.min(17,p-6)),T=Lt(10,Math.min(17,v-6)),C=Xe()<.6?4:7.5,A=S+Lt(-2,2),L=E+Lt(-2,2),N="house"+Math.floor(Xe()*7);Xe()<.55?(oi(n,N,"roof",A,L,M,T,C),ri(A-M/2,L-T/2,A+M/2,L+T/2,C),U_(n,"tile",A,L,M,T,C,Lt(2,3.5))):Ei(n,N,A,L,M,T,C),Yt(S+(p/2-2)*(Xe()<.5?1:-1),E+(v/2-2)*(Xe()<.5?1:-1))}}else if(g==="park"||g==="plaza"){g==="plaza"&&(Ti(n,"sidewalk",a,c,l,h,.1,4),Jm.push([a,c,l,h]));let p=6+Math.floor(Xe()*8);for(let v=0;v<p;v++)Yt(Lt(a,l),Lt(c,h));g==="plaza"&&(oi(n,"roof","pool",d,m,8,8,.8),ri(d-4,m-4,d+4,m+4,.8))}else g==="parking"&&pR(n,a,c,l,h,["sedan","sedan","taxi","tacona","sedan","rango","mustango","ferrino","aston","porsa","lambora","tacona","veloce","volta","mclara","moto","volta"])}function O_(){hR(),uR();let n=x.scene,e=new Te({map:yt.grass,roughness:1});yt.grass.repeat.set(1140/8,1390/8);let t=new Te({color:7168592,roughness:1}),i=new q(new Ae(1140,6,1390),[t,t,e,t,t,t]);i.position.set(-130,-3,0),i.receiveShadow=!0,n.add(i),x.buildingMeshes.push(i);let s=new Gn(200,1600,40,1).rotateX(-Math.PI/2);s.translate(540,0,0);let r=s.attributes.position,o=[];for(let S=0;S<r.count;S++){let E=r.getX(S);r.setY(S,$t(E,0));let M=vm(470,500,E);o.push(1-M*.35,1-M*.35,1-M*.3)}s.setAttribute("color",new je(o,3)),s.computeVertexNormals(),yt.sand.repeat.set(200/8,1600/8);let a=new q(s,new Te({map:yt.sand,vertexColors:!0,roughness:1}));a.receiveShadow=!0,n.add(a),x.buildingMeshes.push(a);let l={},c=(S,E,M)=>{let T=Ir(l,"road");Ym(T,[S-Pt,.05,M],[S+Pt,.05,M],[S+Pt,.05,E],[S-Pt,.05,E],[0,1,0],[[0,M/32],[1,M/32],[1,E/32],[0,E/32]])},h=(S,E,M)=>{let T=Ir(l,"road");Ym(T,[E,.05,S+Pt],[M,.05,S+Pt],[M,.05,S-Pt],[E,.05,S-Pt],[0,1,0],[[0,E/32],[0,M/32],[1,M/32],[1,E/32]])};for(let S of Wt)c(S,Ln-Pt,ai+Pt),h(S,Ln-Pt,ai+Pt);c(-250,-620,Ln-Pt),c(-450,ai+Pt,640);for(let S of Wt)for(let E of Wt)Pr(Ir(l,"inter"),[S-Pt,.08,E+Pt],[S+Pt,.08,E+Pt],[S+Pt,.08,E-Pt],[S-Pt,.08,E-Pt],[0,1,0],0,0,1,1);Pr(Ir(l,"runway"),[Kt.x0,.06,Kt.z1],[Kt.x1,.06,Kt.z1],[Kt.x1,.06,Kt.z0],[Kt.x0,.06,Kt.z0],[0,1,0],Kt.x0/64,0,Kt.x1/64,1),Ti(l,"sidewalk",-640,-580,-258,-540,.07,6),Ti(l,"sidewalk",-242,-580,-100,-560,.07,6),T_();let u=[-690,-450,-250,-50,150,350,440],f=[-690,-450,-250,-50,150,350,690],d=S=>Wt.includes(S),m={};for(let S=0;S<u.length-1;S++)for(let E=0;E<f.length-1;E++){let M=u[S],T=u[S+1],C=f[E],A=f[E+1],L=M+(d(M)?Pt:0),N=T-(d(T)?Pt:0),F=C+(d(C)?Pt:0),D=A-(d(A)?Pt:0);if(E===0&&T<=-50)continue;if(S===0&&E===f.length-2){x.buildBase&&x.buildBase();continue}Ti(l,"sidewalk",L,F,N,D,.06,4),Ti(l,"lawn",L+5,F+5,N-5,D-5,.09,8);let B=L>=358?"resort":M>=-250&&T<=150&&C>=-250&&A<=150?"downtown":"res",W=Math.max(1,Math.round((N-L)/90)),k=Math.max(1,Math.round((D-F)/90)),j=(N-L)/W,H=(D-F)/k;for(let $=0;$<W;$++)for(let te=0;te<k;te++){let be=L+$*j,ze=be+j,Z=F+te*H,me=Z+H,Ce=mR.find(Ne=>Ne.x>be&&Ne.x<ze&&Ne.z>Z&&Ne.z<me);if(Ce){Ce.built||(Ce.built=!0,Ce.build(m));continue}gR(m,be,ze,Z,me,B)}}for(let S=0;S<4;S++){let E=-440+S*40;oi(m,"glass","roof",E,-515,40,40,9),U_(m,"thatch",E,-515,40,42,9,13)}ri(-460,-535,-300,-495,22),Pn("AEROPUERTO INTERNACIONAL PUNTA CANA",-380,7,-494.6,40,3.5,0,"#5a3d1e","#fff3d6"),Ei(m,"roof",-570,-515,44,36,14),oi(m,"hotel","roof",-480,-520,12,12,26),oi(m,"glass","roof",-480,-520,16,16,6,26),ri(-488,-528,-472,-512,32);let _=new q(new Ae(Ye.x1-Ye.x0,.4,Ye.hw*2),Qs.wood);_.position.set((Ye.x0+Ye.x1)/2,.6,Ye.z),_.receiveShadow=!0,_.castShadow=!0,n.add(_),x.buildingMeshes.push(_);for(let S=Ye.x0+15;S<Ye.x1;S+=12)for(let E of[-1,1]){let M=new q(new ot(.2,.2,4),Qs.wood);M.position.set(S,-1,Ye.z+E*(Ye.hw-.2)),n.add(M)}x.boats=[];for(let[S,E,M,T]of[[592,507,0,16777215],[588,533,Math.PI,1120295]]){let C=Zy(T);C.position.set(S,ds-.4,E),C.rotation.y=M+Math.PI/2,n.add(C),x.boats.push(C),ri(S-6,E-2,S+6,E+2,3)}ji.push({x:530,z:513.8,h:Math.PI/2,spec:"lancha"},{x:548,z:514.8,h:Math.PI/2,spec:"jetski"},{x:534,z:526.2,h:Math.PI/2,spec:"lancha"},{x:556,z:525.2,h:Math.PI/2,spec:"jetski"},{x:512,z:-205,h:Math.PI/2,spec:"jetski"},{x:514,z:262,h:Math.PI/2,spec:"jetski"},{x:516,z:-430,h:Math.PI/2,spec:"lancha"}),P_(l,{shadow:!1,hit:!0}),P_(m,{shadow:!0,hit:!0}),E_();for(let S=-680;S<680;S+=Lt(9,16))Math.abs(S-Ye.z)<14||ud.push({x:Lt(452,482),z:S,r:Xe()*6});let g=(S,E)=>{Fc.push({x:S,z:E}),gi(S,E,.25,6)};for(let S of Wt)for(let E=Ln;E<=ai;E+=40){let M=!1;for(let T of Wt)Math.abs(E-T)<16&&(M=!0);M||(g(S-9.3,E),g(S+9.3,E),g(E,S-9.3),g(E,S+9.3))}for(let S=-690;S<690;S+=Lt(6,14)){let E=Lt(443,470);Math.abs(S-Ye.z)<8||Yt(E,S,1.1)}let p={z:[],x:[]};for(let S of Wt)for(let E of Wt){p.z.push([S+9.6,E+9.6],[S-9.6,E-9.6]),p.x.push([S-9.6,E+9.6],[S+9.6,E-9.6]);for(let[M,T]of[[S+9.6,E+9.6],[S-9.6,E-9.6],[S-9.6,E+9.6],[S+9.6,E-9.6]])gi(M,T,.2,5)}let v=[],b=[],y=(S,E)=>In.some(M=>Math.hypot(M.x-S,M.z-E)<10)||Math.hypot(S-vt.shop.x,E-vt.shop.z)<8;for(let S of Wt)for(let E=Ln+20;E<=ai;E+=40){let M=!1;for(let T of Wt)Math.abs(E-T)<18&&(M=!0);if(!M)for(let T of[-1,1]){let C=S+T*12.4;y(C,E)||(v.push([C,E,T>0?-Math.PI/2:Math.PI/2]),gi(C,E,.5,1)),y(E,C)||(v.push([E,C,T>0?Math.PI:0]),gi(E,C,.5,1)),Xe()<.5&&(b.push([S+T*8.7,E+6]),gi(S+T*8.7,E+6,.3,1))}}MR(p,v,b),xR(),vR(),_R(),yR(),SR()}function xR(){let n=new ot(.16,.3,8,7,6).translate(0,4,0),e=n.attributes.position;for(let d=0;d<e.count;d++){let m=e.getY(d);e.setX(d,e.getX(d)+.02*m*m)}n.computeVertexNormals();let t=[];for(let d=0;d<9;d++){let m=new Gn(1.3,4.6,2,6),_=m.attributes.position;for(let g=0;g<_.count;g++){let p=(_.getY(g)+2.3)/4.6,v=_.getX(g),b=Math.sin(p*Math.PI)*.9+.1;_.setXYZ(g,v*b,1.3*p-2.4*p*p-Math.abs(v*b)*.35,4.4*p)}m.rotateX(-.15*(d%2)),m.rotateY(d/9*Math.PI*2),m.translate(1.28,8,0),m.computeVertexNormals(),t.push(m)}let i=Gt(t),s=Gt([n.toNonIndexed(),i.index?i.toNonIndexed():i],!0),r=new Te({color:9139029,roughness:1}),o=new Te({color:4165423,roughness:.8,side:tn}),a=new Jn(s,[r,o],$m.length),l=new ct,c=new Mn,h=new I,u=new I,f=new jn;$m.forEach((d,m)=>{f.set(0,d.r,0),c.setFromEuler(f),h.setScalar(d.s),u.set(d.x,$t(d.x,d.z),d.z),l.compose(u,c,h),a.setMatrixAt(m,l)}),a.castShadow=!0,a.receiveShadow=!0,a.computeBoundingSphere(),x.scene.add(a)}function vR(){let n=new ot(.06,.06,2.6).translate(0,1.3,0).toNonIndexed(),e=new ls(1.8,.9,10,1,!0).translate(0,2.7,0).toNonIndexed(),t=new Ae(.7,.25,1.9).translate(1.4,.25,0).toNonIndexed(),i=new Ae(.7,.25,1.9).translate(-1.4,.25,0).toNonIndexed(),s=Gt([n,e,Gt([t,i])],!0),r=new Jn(s,[Rt(14540253),new Te({map:yt.thatch,side:tn,roughness:1}),Rt(16777215)],ud.length),o=new ct,a=new jn,l=new Mn;ud.forEach((c,h)=>{l.setFromEuler(a.set(0,c.r,0)),o.compose(new I(c.x,$t(c.x,c.z),c.z),l,new I(1,1,1)),r.setMatrixAt(h,o)}),r.castShadow=!0,r.computeBoundingSphere(),x.scene.add(r)}function yR(){let n=[],e=[],t=(M,T,C)=>!Zi(M,T,.5)&&!Zi(M+C,T,.5)&&!Zi(M-C,T,.5)&&!Zi(M,T+C,.5)&&!Zi(M,T-C,.5)&&!cR(M,T,3),i=(M,T)=>Jm.some(C=>M>C[0]&&M<C[2]&&T>C[1]&&T<C[3])||ji.some(C=>Math.abs(C.x-M)<5&&Math.abs(C.z-T)<5),s=(M,T)=>i(M,T)||M<-450&&T>350||T<-450&&M<-50||M>436||M<-688||Math.abs(T)>688,r=[-690,-450,-250,-50,150,350,440],o=[-690,-450,-250,-50,150,350,690];for(let M=0;M<r.length-1;M++)for(let T=0;T<o.length-1;T++){let C=r[M]+14,A=r[M+1]-14,L=o[T]+14,N=o[T+1]-14,F=Math.round((A-C)*(N-L)/520);for(let D=0;D<F;D++){let B=Lt(C,A),W=Lt(L,N);s(B,W)||!t(B,W,3.2)||(n.push({x:B,z:W,s:Lt(.8,1.35),r:Xe()*6.28}),gi(B,W,.4,6))}for(let D=C;D<A;D+=Lt(3,7))for(let B of[L-4.5,N+4.5])!s(D,B)&&t(D,B,1.2)&&Xe()<.55&&e.push({x:D,z:B,s:Lt(.6,1.2),f:Xe()<.35});for(let D=L;D<N;D+=Lt(3,7))for(let B of[C-4.5,A+4.5])!s(B,D)&&t(B,D,1.2)&&Xe()<.55&&e.push({x:B,z:D,s:Lt(.6,1.2),f:Xe()<.35})}let a=(M,T,C,A)=>{let L=new jr(M,1),N=L.attributes.position;for(let F=0;F<N.count;F++){let D=1+(Math.sin(N.getX(F)*7.1+N.getZ(F)*3.3)*.5+Math.sin(N.getY(F)*5.7)*.5)*.16;N.setXYZ(F,N.getX(F)*D,N.getY(F)*D*.85,N.getZ(F)*D)}return L.translate(T,C,A),L.computeVertexNormals(),L},l=Gt([a(2.4,0,5.4,0),a(1.8,1.4,4.7,.6),a(1.7,-1.2,4.9,-.8),a(1.5,.2,6.6,.4)].map(M=>M.index?M.toNonIndexed():M)),c=new ot(.22,.34,4.6,7).translate(0,2.3,0).toNonIndexed(),h=Gt([c,l],!0),u=new Te({color:4885050,roughness:.85,flatShading:!0}),f=new Te({color:7033664,roughness:1}),d=new Jn(h,[f,u],n.length),m=new ct,_=new Mn,g=new I,p=new I,v=new jn,b=new Fe;n.forEach((M,T)=>{_.setFromEuler(v.set(0,M.r,0)),g.setScalar(M.s),p.set(M.x,0,M.z),m.compose(p,_,g),d.setMatrixAt(T,m),b.setHSL(.22+Xe()*.09,.3+Xe()*.18,.36+Xe()*.14),d.setColorAt(T,b.multiplyScalar(1.45))}),d.castShadow=!0,d.receiveShadow=!0,d.computeBoundingSphere(),x.scene.add(d);let y=a(.9,0,.55,0),S=new Te({color:16777215,roughness:.9,flatShading:!0}),E=new Jn(y,S,e.length);e.forEach((M,T)=>{_.setFromEuler(v.set(0,Xe()*6,0)),g.set(M.s*1.3,M.s,M.s*1.3),p.set(M.x,0,M.z),m.compose(p,_,g),E.setMatrixAt(T,m),M.f?b.setHSL(.88+Xe()*.06,.75,.5+Xe()*.12):b.setHSL(.26+Xe()*.07,.5,.3+Xe()*.1),E.setColorAt(T,b)}),E.castShadow=!0,E.receiveShadow=!0,E.computeBoundingSphere(),x.scene.add(E)}function _R(){let n=new ot(.09,.12,6).translate(0,3,0).toNonIndexed(),e=new Ae(.5,.18,.9).translate(0,6,0).toNonIndexed(),t=Gt([n,e],!0),i=new Te({color:16774084,emissive:16765562,emissiveIntensity:0});L_.push(i);let s=new Jn(t,[Rt(5593953,{metalness:.6,roughness:.4}),i],Fc.length),r=new ct;Fc.forEach((h,u)=>{r.makeTranslation(h.x,0,h.z),s.setMatrixAt(u,r)}),s.computeBoundingSphere(),x.scene.add(s);let o=Jt(128,128,(h,u,f)=>{let d=h.createRadialGradient(64,64,0,64,64,64);d.addColorStop(0,"rgba(255,214,140,1)"),d.addColorStop(.45,"rgba(255,190,110,.45)"),d.addColorStop(1,"rgba(255,170,90,0)"),h.fillStyle=d,h.fillRect(0,0,u,f)},!1),a=new un({map:o,transparent:!0,opacity:0,blending:Qn,depthWrite:!1,fog:!0});D_.push(a);let l=new Gn(13,13).rotateX(-Math.PI/2),c=new Jn(l,a,Fc.length);Fc.forEach((h,u)=>{r.makeTranslation(h.x,.14,h.z),c.setMatrixAt(u,r)}),c.renderOrder=2,c.computeBoundingSphere(),x.scene.add(c)}function MR(n,e,t){let i=new ct,s=new Mn,r=new jn,o=new I(1,1,1),a=new I,l=Rt(2830131,{metalness:.6,roughness:.45}),c=Gt([new ot(.1,.13,5.2).translate(0,2.6,0).toNonIndexed(),new Ae(.42,1.25,.42).translate(0,5.6,0).toNonIndexed()]),h=n.z.concat(n.x),u=new Jn(c,l,h.length);h.forEach(([y,S],E)=>{i.makeTranslation(y,0,S),u.setMatrixAt(E,i)}),u.castShadow=!0,u.computeBoundingSphere(),x.scene.add(u);let f=new _i(.15,8,6),d={r:[16719904,6],y:[16756736,5.6],g:[2162528,5.2]};for(let y of["z","x"])for(let S of["r","y","g"]){let E=new Te({color:1118481,emissive:d[S][0],emissiveIntensity:.1});Xm[y+S]=E;let M=new Jn(f,E,n[y].length*4),T=0;n[y].forEach(([C,A])=>{for(let[L,N]of[[.22,0],[-.22,0],[0,.22],[0,-.22]])i.makeTranslation(C+L,d[S][1],A+N),M.setMatrixAt(T++,i)}),M.computeBoundingSphere(),x.scene.add(M)}let m=[new Ae(1.8,.08,.5).translate(0,.48,0),new Ae(1.8,.4,.07).translate(0,.78,-.24)],_=[-.75,.75].map(y=>new Ae(.07,.48,.45).translate(y,.24,0)),g=Gt([Gt(m.map(y=>y.toNonIndexed())),Gt(_.map(y=>y.toNonIndexed()))],!0),p=new Jn(g,[Rt(10119738,{roughness:.8}),l],e.length);e.forEach(([y,S,E],M)=>{s.setFromEuler(r.set(0,E,0)),i.compose(a.set(y,.06,S),s,o),p.setMatrixAt(M,i)}),p.castShadow=!0,p.computeBoundingSphere(),x.scene.add(p);let v=new ot(.28,.24,.9,10).translate(0,.5,0),b=new Jn(v,Rt(2976335,{roughness:.6}),Math.max(1,t.length));t.forEach(([y,S],E)=>{i.makeTranslation(y,.05,S),b.setMatrixAt(E,i)}),b.castShadow=!0,b.computeBoundingSphere(),x.scene.add(b)}function F_(){for(let n of["z","x"]){let e=jm(n);for(let t of["r","y","g"])Xm[n+t]&&(Xm[n+t].emissiveIntensity=e===t?3.2:.06)}}var fd={uTime:{value:0}},er,kc;function SR(){let n=new Gn(3200,3200,260,260).rotateX(-Math.PI/2),e=new Te({color:16777215,roughness:.18,metalness:0,transparent:!0,opacity:.9,envMapIntensity:.3});e.onBeforeCompile=i=>{i.uniforms.uTime=fd.uTime;let s=`uniform float uTime; varying vec3 vWPos;
      float wH(vec2 p){ return sin(p.x*0.045+uTime*1.1)*0.22 + sin(p.y*0.06-uTime*0.9)*0.16 + sin((p.x+p.y)*0.11+uTime*1.7)*0.07 + sin((p.x-p.y)*0.21+uTime*2.3)*0.03; }
    `;i.vertexShader=s+i.vertexShader.replace("#include <beginnormal_vertex>",`
        vec3 wpos0 = (modelMatrix * vec4(position,1.0)).xyz;
        float h0 = wH(wpos0.xz); float hx = wH(wpos0.xz+vec2(0.5,0.0)); float hz = wH(wpos0.xz+vec2(0.0,0.5));
        vec3 objectNormal = normalize(vec3(-(hx-h0)/0.5, 1.0, -(hz-h0)/0.5));`).replace("#include <begin_vertex>","vec3 transformed = vec3(position); transformed.y += h0;").replace("#include <fog_vertex>",`#include <fog_vertex>
 vWPos = wpos0;`),i.fragmentShader=`uniform float uTime; varying vec3 vWPos;
`+i.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        vec2 q = vWPos.xz - vec2(-130.0, 0.0);
        vec2 dd = max(abs(q) - vec2(570.0, 695.0), 0.0);
        float dist = length(dd);
        vec3 shallow = vec3(0.02, 0.72, 0.70); vec3 mid = vec3(0.0, 0.42, 0.66); vec3 deep = vec3(0.01, 0.17, 0.38);
        vec3 wc = mix(shallow, mid, smoothstep(55.0, 160.0, dist));
        wc = mix(wc, deep, smoothstep(160.0, 600.0, dist));
        float foam = smoothstep(0.82, 1.0, sin(vWPos.x*0.5 + vWPos.z*0.05 + uTime*1.8)*0.5+0.5) * (1.0 - smoothstep(52.0, 64.0, dist)) * step(40.0, dist);
        diffuseColor.rgb = wc + foam * 0.45;
        diffuseColor.a = mix(0.82, 0.98, smoothstep(50.0, 200.0, dist));`)},er=new q(n,e),er.position.y=ds,er.receiveShadow=!0,x.scene.add(er);let t=new Ol(1500,4e4,64,1).rotateX(-Math.PI/2);kc=new q(t,new Te({color:671590,roughness:.3,envMapIntensity:.5})),kc.position.y=ds-.25,x.scene.add(kc)}function k_(n){let e=x.scene,t=new Ua;t.scale.setScalar(3e3),e.add(t),t.material.uniforms.skyGain={value:.5},t.material.fragmentShader=`uniform float skyGain;
`+t.material.fragmentShader.replace("gl_FragColor = vec4( texColor, 1.0 );","gl_FragColor = vec4( min( texColor * skyGain, vec3( 1.9 ) ), 1.0 );");let i=t.material.uniforms;i.turbidity.value=1.6,i.rayleigh.value=3.2,i.mieCoefficient.value=.003,i.mieDirectionalG.value=.86,i.cloudCoverage&&(i.cloudCoverage.value=.28,i.cloudDensity.value=.4);let s=new Wl(16777215,3);s.castShadow=!0;let r=x.quality==="ultra"?4096:x.quality==="media"?1024:2048;s.shadow.mapSize.set(r,r);let o=x.quality==="ultra"?120:90,a=s.shadow.camera;a.left=-o,a.right=o,a.top=o,a.bottom=-o,a.near=1,a.far=700,s.shadow.bias=-4e-4,s.shadow.normalBias=.06,e.add(s,s.target);let l=new Bl(13625599,7035450,1);e.add(l);let c=new Ot,h=[];for(let N=0;N<1500;N++){let F=Math.random()*Math.PI*2,D=Math.random()*Math.PI*.48;h.push(Math.cos(F)*Math.sin(D)*1400,Math.cos(D)*1400,Math.sin(F)*Math.sin(D)*1400)}c.setAttribute("position",new je(h,3));let u=new sa({color:16777215,size:2,sizeAttenuation:!1,transparent:!0,opacity:0,fog:!1,depthWrite:!1}),f=new $r(c,u);f.frustumCulled=!1,e.add(f);let d=new ga(n),m=new qr,_=new Ua;_.material=t.material,_.scale.setScalar(1e3),m.add(_);let g=null,p=-99;e.fog=new xl(13623790,380,2600);let v=new I,b=new I,y=new Fe(12179182),S=new Fe(1055792),E=new Fe(15181690),M=new Fe(16761994),T=new Fe(16774890),C=new Fe(9414911),A=new Fe;function L(N,F,D){let B=Math.sin((N-6)/12*Math.PI)*72,W=N/24*Math.PI*2;v.setFromSphericalCoords(1,pa.degToRad(90-B),W),i.sunPosition.value.copy(v),i.time&&(i.time.value=D);let k=vm(-8,12,B),j=1-Math.min(1,Math.abs(B)/18);x.night=1-k,t.position.copy(F),f.position.copy(F);let H=B>-2?v:b.set(-v.x,Math.abs(v.y)+.3,-v.z).normalize();s.position.set(F.x+H.x*300,F.y+H.y*300,F.z+H.z*300),s.target.position.copy(F),s.intensity=k*1.75+(1-k)*.55,A.copy(T).lerp(M,j*k),k<.5&&A.lerp(C,1-k*2),s.color.copy(A),l.intensity=.75-k*.3+(1-k)*.55+j*.35,l.color.setHex(k>.5?13625599:8230604),l.groundColor.setHex(k>.5?7035450:2763322),n.toneMappingExposure=.8+(1-k)*.3,i.skyGain.value=.3+(1-k)*.6,u.opacity=nt((1-k)*1.6-.6,0,1),A.copy(S).lerp(y,k).lerp(E,j*.45*k+j*.2),e.fog.color.copy(A),e.environmentIntensity=.15+k*.2;for(let $ of I_)$.emissiveIntensity=x.night*1.1;for(let $ of L_)$.emissiveIntensity=x.night*3;for(let $ of D_)$.opacity=nt((x.night-.3)*1.4,0,.55);Ma.emissiveIntensity=.6+x.night*2.4,Sa.emissiveIntensity=.8+x.night*1.2,fd.uTime.value=D,er&&(er.position.x=Math.round(F.x/50)*50,er.position.z=Math.round(F.z/50)*50,kc.position.x=er.position.x,kc.position.z=er.position.z),Math.abs(N-p)>.25&&(g&&g.dispose(),g=d.fromScene(m,0,1,2e3),e.environment=g.texture,p=N,Wy(g.texture,.25+k*.5),Qs.glass.envMap=g.texture,Qs.glass.envMapIntensity=.35+k*.65)}return{update:L,sun:s}}var En=[{id:"fists",name:"Pu\xF1os",dmg:18,range:2.4,rate:.45,melee:!0},{id:"pistol",name:"Pistola 9mm",dmg:34,range:160,rate:.22,clip:12,spread:.008,sound:"shot",price:0,ammoPrice:300,ammoPack:48},{id:"smg",name:"Subfusil",dmg:17,range:120,rate:.075,clip:30,spread:.03,auto:!0,sound:"smg",price:2500,ammoPrice:500,ammoPack:120},{id:"shotgun",name:"Escopeta",dmg:15,pellets:8,range:50,rate:.85,clip:6,spread:.07,sound:"shotgun",price:4e3,ammoPrice:600,ammoPack:24},{id:"rifle",name:"Rifle de asalto",dmg:30,range:220,rate:.1,clip:30,spread:.014,auto:!0,sound:"rifle",price:9e3,ammoPrice:900,ammoPack:120}],dd=new Xl,tr=new I,Qm=new I,pd=new I,md=new I;function bR(n){for(;n;){if(n.userData&&n.userData.entity)return n.userData.entity;n=n.parent}return null}function eg(n){let e=En[n.weapon],t=x.camera;if(n.m.armR.updateMatrixWorld(!0),n.m.gun.getWorldPosition(pd),e.melee){ke("punch",.6);let o=Math.sin(n.heading),a=Math.cos(n.heading);for(let l of x.peds){if(l.dead)continue;let c=l.pos.x-n.pos.x,h=l.pos.z-n.pos.z,u=Math.hypot(c,h);if(u<e.range&&(c*o+h*a)/(u||1)>.4){l.damage(e.dmg,"player",{x:o,z:a}),wr({x:l.pos.x,y:l.pos.y+1.5,z:l.pos.z},5),ke("hit",.8);break}}return}ke(e.sound,.9),fo(pd),Um(n.pos.x,n.pos.z,45);let i=[];for(let o of x.peds)o.pos.distanceTo(n.pos)<e.range+10&&i.push(o.root);for(let o of x.vehicles)o.pos.distanceTo(n.pos)<e.range+10&&o!==n.vehicle&&i.push(o.root);for(let o of x.helis)!o.dead&&o.pos.distanceTo(n.pos)<e.range+60&&i.push(o.root);H_(i,n.pos,e.range);for(let o of i)o.updateMatrixWorld(!0);let s=t.position.distanceTo(n.pos)+.6,r=e.pellets||1;for(let o=0;o<r;o++){t.getWorldDirection(tr);let a=e.spread*(n.aiming?.6:1.3)+(n.moving?.01:0);tr.x+=he(-a,a),tr.y+=he(-a,a),tr.z+=he(-a,a),tr.normalize(),Qm.copy(t.position),dd.set(Qm,tr),dd.far=e.range+s,dd.near=s;let l=dd.intersectObjects(i.concat(x.buildingMeshes),!0),c=null;for(let u of l){let f=bR(u.object);if(f!==n&&!(f&&f.dead&&f.isPed)){c=u,c.entity=f;break}}if(c?md.copy(c.point):md.copy(Qm).addScaledVector(tr,e.range+s),o<3&&Tr(pd,md),o===0&&B_(pd,md,e.sound),!c)continue;let h=c.entity;if(h&&h.isRemote){let u=!h.ghost&&h.pos&&c.point.y>h.pos.y+1.55;h.netHit(e.dmg*(u?2.5:1)*(h.pos?1:.6))}else if(h&&h.isPed){let u=c.point.y>h.pos.y+1.55;h.damage(e.dmg*(u?3:1),"player",{x:tr.x,z:tr.z}),wr(c.point,u?16:8)}else h&&h.isVehicleEntity!==!1&&h.spec?(h.damage(e.dmg*.6,"player"),As(c.point,5),h.spec.police&&bi(.25)):(As(c.point,4),Ra(c.point,3))}}var _t={},ut={dx:0,dy:0,left:!1,right:!1,wheel:0,free:!1},go=new Set,ER=null;function G_(n){ER=n,addEventListener("keydown",e=>{e.target&&(e.target.tagName==="INPUT"||e.target.tagName==="TEXTAREA")||(_t[e.code]||go.add(e.code),_t[e.code]=!0,["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Tab"].includes(e.code)&&e.preventDefault())}),addEventListener("keyup",e=>{_t[e.code]=!1}),addEventListener("mousemove",e=>{(document.pointerLockElement===n||ut.free&&e.target===n)&&(ut.dx+=e.movementX||0,ut.dy+=e.movementY||0)}),n.addEventListener("mousedown",e=>{e.button===0&&(ut.left=!0,go.add("Mouse0")),e.button===2&&(ut.right=!0)}),addEventListener("mouseup",e=>{e.button===0&&(ut.left=!1),e.button===2&&(ut.right=!1)}),addEventListener("wheel",e=>{ut.wheel+=Math.sign(e.deltaY)},{passive:!0}),n.addEventListener("contextmenu",e=>e.preventDefault()),addEventListener("blur",()=>{for(let e in _t)_t[e]=!1;ut.left=ut.right=!1})}var Tn={x:0,y:0};function xo(n,e){e&&!_t[n]&&go.add(n),_t[n]=e}var gn=n=>go.has(n),V_=n=>go.delete(n);function tg(){go.clear(),ut.dx=0,ut.dy=0,ut.wheel=0}function Ps(){for(let n in _t)_t[n]=!1;ut.left=ut.right=!1,go.clear(),Tn.x=Tn.y=0}var TR={fists:'<path d="M30 12h34c6 0 9 4 9 9v4c0 6-4 9-9 9H38c-5 0-8-3-8-8z"/><path d="M36 12V8c0-3 2-4 4-4s4 1 4 4v4M46 12V7c0-3 2-4 4-4s4 1 4 4v5M56 12V8c0-3 2-4 4-4s4 1 4 4v5" stroke="currentColor" stroke-width="3" fill="none"/><path d="M22 18h9v12h-9c-3 0-4-2-4-6s1-6 4-6z"/>',pistol:'<path d="M22 10h56v9H48l-3 4h-6l-4 14H24l5-18h-7z"/><rect x="74" y="8" width="3" height="3"/><path d="M41 19h5l-2 5h-4z" fill="none" stroke="currentColor" stroke-width="2"/>',smg:'<path d="M10 14h12l4-3h46v4h12v4H72v4H52l-4 3h-8l2-3H32l-4 14h-8l4-14h-4l-4-4H10z"/><path d="M44 23h7l-3 15h-7z"/><rect x="34" y="7" width="10" height="4"/>',shotgun:'<path d="M4 18l22-5h14v-2h56v5H40v5h28v5H44v-2h-4l-6 4H24L6 26z"/><path d="M28 23l4 10h-7l-4-9z"/>',rifle:'<path d="M4 15l20-3h8v-1h38v4h18v2h10v3H88v2H70v3H54l-6 3h-4l-4 12h-8l4-12h-4l-6-3h-2L6 27z"/><path d="M52 26l9 1-6 12h-8z"/><rect x="40" y="6" width="16" height="4"/><rect x="46" y="10" width="4" height="2"/>'},gd=(n,e="")=>`<svg class="${e}" viewBox="0 0 100 40" fill="currentColor">${TR[n]}</svg>`,vo=En.length,Bc=Math.PI*2/vo,ki,X_=[],q_,Y_,$_,Z_,Hc=!1,wi=-1,Lr=0,Dr=0,j_=0,ng=-2;function J_(){ki=document.createElement("div"),ki.id="wheel";let n=150,e=62,t='<svg class="ring" viewBox="-200 -200 400 400">';for(let s=0;s<vo;s++){let r=s*Bc-Bc/2-Math.PI/2+.025,o=r+Bc-.05,a=(l,c)=>`${(Math.cos(c)*l).toFixed(1)} ${(Math.sin(c)*l).toFixed(1)}`;t+=`<path class="seg" data-i="${s}" d="M${a(n,r)} A${n} ${n} 0 0 1 ${a(n,o)} L${a(e,o)} A${e} ${e} 0 0 0 ${a(e,r)}Z"/>`}t+="</svg>",ki.innerHTML=`<div class="wbox">${t}<div class="wcenter"><div class="wcicon"></div><div class="wcname"></div><div class="wcinfo"></div></div><div class="wcursor"></div></div><div class="whelp"></div>`;let i=ki.querySelector(".wbox");for(let s=0;s<vo;s++){let r=s*Bc-Math.PI/2,o=106,a=document.createElement("div");a.className="wslot",a.style.left=`calc(50% + ${(Math.cos(r)*o).toFixed(1)}px)`,a.style.top=`calc(50% + ${(Math.sin(r)*o).toFixed(1)}px)`,a.innerHTML=`${gd(En[s].id,"wico")}<div class="wammo"></div>`,i.appendChild(a),X_.push({div:a,seg:ki.querySelector(`.seg[data-i="${s}"]`),ammo:a.querySelector(".wammo")})}document.body.appendChild(ki),q_=ki.querySelector(".wcursor"),Y_=ki.querySelector(".wcname"),$_=ki.querySelector(".wcinfo"),Z_=ki.querySelector(".wcicon"),x.wheel={touchHold:!1,tx:0,ty:0}}var W_=()=>x.started&&!x.paused&&!x.uiOpen&&x.player&&!x.player.dead&&!x.player.vehicle;function wR(){Hc=!0,x.wheelOpen=!0,Lr=Dr=0,wi=-1,j_=0,ng=-2,ki.classList.add("on"),document.body.classList.add("wheel-open"),ki.querySelector(".whelp").textContent=x.touch?"Arrastra hacia un arma y suelta":"Mueve el rat\xF3n hacia un arma y suelta Tab",ke("click",.5),K_()}function RR(n){Hc=!1,x.wheelOpen=!1,ki.classList.remove("on"),document.body.classList.remove("wheel-open");let e=x.player;n&&wi>=0&&e.owned[wi]&&wi!==e.weapon&&(e.selectWeapon(wi),ke("reload",.45))}function K_(){let n=x.player;for(let s=0;s<vo;s++){let r=En[s],o=X_[s],a=n.owned[s];o.div.classList.toggle("locked",!a),o.div.classList.toggle("cur",s===n.weapon),o.div.classList.toggle("sel",s===wi),o.seg.classList.toggle("sel",s===wi),o.seg.classList.toggle("cur",s===n.weapon),o.ammo.textContent=a?r.melee?"\u221E":`${n.clip[s]+n.ammo[s]}`:"\u{1F512}"}let e=wi>=0?wi:n.weapon;if(e===ng)return;ng=e;let t=En[e],i=n.owned[e];Z_.innerHTML=gd(t.id),Y_.textContent=t.name,$_.innerHTML=i?t.melee?"Cuerpo a cuerpo":`${n.clip[e]} / ${n.ammo[e]} balas<br>${AR(t)}`:`Bloqueada \xB7 c\xF3mprala en la armer\xEDa (${mn(t.price)})`}function AR(n){let e=Math.min(1,n.dmg*(n.pellets||1)/120),t=Math.min(1,.075/n.rate),i=Math.min(1,n.range/220),s=(r,o)=>`<span class="wbar"><i>${r}</i><b style="width:${Math.round(o*100)}%"></b></span>`;return s("Da\xF1o",e)+s("Cadencia",t)+s("Alcance",i)}function Q_(n){let e=W_()&&(_t.Tab||x.wheel.touchHold);if(e&&!Hc?wR():!e&&Hc&&RR(W_()),!Hc)return 1;j_+=n,x.wheel.touchHold?(Lr=x.wheel.tx,Dr=x.wheel.ty):(Lr+=ut.dx*.9,Dr+=ut.dy*.9);let t=Math.hypot(Lr,Dr),i=120;t>i&&(Lr*=i/t,Dr*=i/t),ut.dx=ut.dy=0,ut.wheel=0,ut.left=!1,V_("Mouse0");let s=wi;if(Math.hypot(Lr,Dr)>28){let r=Math.atan2(Dr,Lr)+Math.PI/2;wi=(Math.round(r/Bc)%vo+vo)%vo}else wi=-1;return wi!==s&&wi>=0&&ke("click",.25),q_.style.transform=`translate(calc(-50% + ${Lr.toFixed(0)}px), calc(-50% + ${Dr.toFixed(0)}px))`,K_(),.25}var ig=n=>document.getElementById(n),Fa=null,xt=null,Je={},xd=0,yo=0,sg=[],Gc=0;var Qt=700;function CR(){Fa=document.createElement("canvas"),Fa.width=1400,Fa.height=1400;let n=Fa.getContext("2d");n.fillStyle="#1a6f9a",n.fillRect(0,0,1400,1400),n.fillStyle="#2f9fb8",n.fillRect(Oa+40+Qt,0,120,1400),n.fillStyle="#e2cf9c",n.fillRect(Oa+Qt,0,55,1400),n.fillStyle="#3f6b39",n.fillRect(-700+Qt,-695+Qt,Oa+700,1390),n.fillStyle="#545a60";for(let e of Wt)n.fillRect(e-Pt+Qt,Ln-Pt+Qt,Pt*2,ai-Ln+Pt*2),n.fillRect(Ln-Pt+Qt,e-Pt+Qt,ai-Ln+Pt*2,Pt*2);n.fillRect(-250-Pt+Qt,-620+Qt,Pt*2,170),n.fillStyle="#3a3d42",n.fillRect(Kt.x0+Qt,Kt.z0+Qt,Kt.x1-Kt.x0,Kt.z1-Kt.z0),n.fillStyle="#8a6440",n.fillRect(Ye.x0+Qt,Ye.z-Ye.hw+Qt,Ye.x1-Ye.x0,Ye.hw*2),n.fillStyle="#9aa1a8";for(let e of km)e.t===0&&e.h>3&&n.fillRect(e.x0+Qt,e.z0+Qt,e.x1-e.x0,e.z1-e.z0)}var li=Wt.length,wn=null,vd=0,rg="";function e1(n){let e=null,t=1/0;for(let s=0;s<li;s++){let r=nt(n.z,Ln,ai),o=Math.hypot(n.x-Wt[s],n.z-r);o<t&&(t=o,e={x:Wt[s],z:r,vert:!0,line:s,t:r});let a=nt(n.x,Ln,ai),l=Math.hypot(n.x-a,n.z-Wt[s]);l<t&&(t=l,e={x:a,z:Wt[s],vert:!1,line:s,t:a})}let i=0;for(;i<li-2&&e.t>Wt[i+1];)i++;return e.seg=i,e.ends=e.vert?[e.line*li+i,e.line*li+i+1]:[i*li+e.line,(i+1)*li+e.line],e}var PR=n=>({x:Wt[Math.floor(n/li)],z:Wt[n%li]});function og(n,e){let t=e1(n),i=e1(e),s=li*li,r=s,o=s+1,a=_=>_===r?t:_===o?i:PR(_),l=Array.from({length:s+2},()=>[]),c=(_,g)=>{let p=a(_),v=a(g),b=Math.abs(p.x-v.x)+Math.abs(p.z-v.z);l[_].push([g,b]),l[g].push([_,b])};for(let _=0;_<li;_++)for(let g=0;g<li;g++){let p=_*li+g;_<li-1&&c(p,p+li),g<li-1&&c(p,p+1)}for(let _ of t.ends)c(r,_);for(let _ of i.ends)c(o,_);t.vert===i.vert&&t.line===i.line&&t.seg===i.seg&&c(r,o);let h=new Array(s+2).fill(1/0),u=new Array(s+2).fill(-1),f=new Array(s+2).fill(!1);for(h[r]=0;;){let _=-1;for(let g=0;g<s+2;g++)!f[g]&&h[g]<1/0&&(_<0||h[g]<h[_])&&(_=g);if(_<0||_===o)break;f[_]=!0;for(let[g,p]of l[_])h[_]+p<h[g]&&(h[g]=h[_]+p,u[g]=_)}let d=[];for(let _=o;_>=0;_=u[_])d.push(a(_));d.reverse();let m=[{x:n.x,z:n.z}];for(let _ of d.concat([{x:e.x,z:e.z}])){let g=m[m.length-1];Math.hypot(_.x-g.x,_.z-g.z)>.5&&m.push({x:_.x,z:_.z})}return Math.hypot(e.x-n.x,e.z-n.z)<45?[m[0],m[m.length-1]]:m}var ag=()=>x.waypoint||x.objectivePos||(x.mission?null:x.nextMissionPos);function IR(n){let e=ag(),t=x.player.getPos();if(!e){wn=null;return}if(x.waypoint&&Math.hypot(t.x-x.waypoint.x,t.z-x.waypoint.z)<14){x.waypoint=null,ke("pickup",.6),Q.hint("Llegaste a tu destino"),wn=null;return}vd-=n;let i=Math.round(e.x)+","+Math.round(e.z);if(vd>0&&i===rg&&wn){wn[0]={x:t.x,z:t.z};return}vd=.4,rg=i,wn=og(t,e)}function LR(){let n=0;for(let e=1;e<wn.length;e++)n+=Math.hypot(wn[e].x-wn[e-1].x,wn[e].z-wn[e-1].z);return n}function n1(n,e,t){if(!(!wn||wn.length<2)){n.lineJoin=n.lineCap="round";for(let[i,s]of[[t+6,"rgba(20,0,40,.75)"],[t,x.waypoint?"#d65cff":"#ffd34d"]])n.strokeStyle=s,n.lineWidth=i,n.beginPath(),wn.forEach((r,o)=>{let[a,l]=e(r.x,r.z);o?n.lineTo(a,l):n.moveTo(a,l)}),n.stroke()}}function DR(n){n.preventDefault();let e=Je.bigmapc.getBoundingClientRect(),t=(n.clientX-e.left)/e.width*1400-Qt,i=(n.clientY-e.top)/e.height*1400-Qt;x.waypoint&&Math.hypot(t-x.waypoint.x,i-x.waypoint.z)<30?(x.waypoint=null,ke("click",.6)):(x.waypoint={x:nt(t,-690,600),z:nt(i,-690,690)},ke("pickup",.5)),vd=0;let s=ag();wn=s?og(x.player.getPos(),s):null,rg="",Vc()}var Q={init(){for(let n of["mapClose","mapClear"])Je[n]=ig(n);for(let n of["hud","money","stars","wname","wammo","clock","hp","armor","speedo","spd","vname","vhp","alt","objective","timer","arrow","arrowDist","subtitle","big","hint","crosshair","progress","progressBar","hurt","bigmap","bigmapc","race"])Je[n]=ig(n);Je.bigmapc.addEventListener("pointerdown",DR),Je.mapClose.addEventListener("pointerdown",n=>{n.preventDefault(),x.closeMap&&x.closeMap()}),Je.mapClear.addEventListener("pointerdown",n=>{n.preventDefault(),x.waypoint=null;let e=ag();wn=e?og(x.player.getPos(),e):null,Vc()}),xt=ig("minimap").getContext("2d"),CR()},big(n,e="#ffd34d",t=3.5,i=""){Je.big.innerHTML=`<div style="color:${e}">${n}</div>${i?`<small>${i}</small>`:""}`,Je.big.style.opacity=1,xd=t},say(n,e=5){sg.push({text:n,dur:e}),yo<=0&&t1()},clearSay(){sg=[],yo=0,Je.subtitle.style.opacity=0},objective(n){Je.objective.innerHTML=n||"",Je.objective.style.display=n?"block":"none"},hint(n){Je.hint.textContent!==n&&(Je.hint.textContent=n||""),Je.hint.style.opacity=n?1:0},hurt(){Je.hurt.style.opacity=.7},timer(n){if(n==null){Je.timer.style.display="none";return}Je.timer.style.display="block";let e=Math.max(0,Math.ceil(n));Je.timer.textContent=`${Math.floor(e/60)}:${String(e%60).padStart(2,"0")}`,Je.timer.style.color=n<10?"#ff5252":"#fff"},progress(n){if(n==null){Je.progress.style.display="none";return}Je.progress.style.display="block",Je.progressBar.style.width=nt(n,0,1)*100+"%"},race(n){Je.race.textContent=n||"",Je.race.style.display=n?"block":"none"},update(n){let e=x.player;xd>0&&(xd-=n,xd<=0&&(Je.big.style.opacity=0)),yo>0&&(yo-=n,yo<=0&&t1()),Je.hurt.style.opacity=Math.max(0,parseFloat(Je.hurt.style.opacity||0)-n*1.5),Gc+=(x.money-Gc)*Math.min(1,n*6),Math.abs(x.money-Gc)<1&&(Gc=x.money),Je.money.textContent=mn(Gc);let t="";for(let h=1;h<=5;h++){let u=h<=x.wanted,f=u&&x.lostTimer>3&&Math.floor(x.time*4)%2;t+=`<span class="${u?f?"star blink":"star on":"star"}">\u2605</span>`}Je.stars.innerHTML=t;let i=En[e.weapon];Je.wname.textContent=i.name,Je.wiconId!==i.id&&(Je.wiconId=i.id,document.getElementById("wicon").innerHTML=gd(i.id)),x.weaponFlash>0&&(x.weaponFlash-=1/60,document.getElementById("weapon").classList.toggle("flash",x.weaponFlash>1.3)),Je.wammo.textContent=i.melee?"":e.reload>0?"Recargando\u2026":`${e.clip[e.weapon]} / ${e.ammo[e.weapon]}`;let s=Math.floor(x.hour),r=Math.floor(x.hour%1*60);Je.clock.textContent=`${String(s).padStart(2,"0")}:${String(r).padStart(2,"0")}`,Je.hp.style.width=e.hp+"%",Je.hp.style.background=e.hp<30?"#ff3b3b":"#47d16c",Je.armor.style.width=e.armor+"%",Je.armor.parentElement.style.display=e.armor>0?"block":"none";let o=e.vehicle;o?(Je.speedo.style.display="block",Je.spd.textContent=Math.round((o.isPlane?o.airSpeed:o.speed)*3.6),Je.vname.textContent=o.spec.name,Je.vhp.firstElementChild.style.width=o.hp/o.maxHp*100+"%",Je.alt.textContent=o.isPlane?`ALT ${Math.max(0,Math.round(o.pos.y))} m \xB7 MOTOR ${Math.round(o.throttle*100)}%`:""):Je.speedo.style.display="none",Je.crosshair.style.display=!o&&!i.melee?"block":"none",Je.crosshair.className=e.aiming?"aim":"",IR(n);let a=e.getPos(),l=x.objectivePos,c=l?Math.hypot(l.x-a.x,l.z-a.z):0;if(x.waypoint&&wn&&wn.length>1&&(l=wn.find((h,u)=>u>0&&Math.hypot(h.x-a.x,h.z-a.z)>12)||wn[wn.length-1],c=LR()),l){let h=Math.atan2(l.x-a.x,l.z-a.z)-e.camYaw;Je.arrow.style.display="block",Je.arrow.classList.toggle("gps",!!x.waypoint),Je.arrow.firstElementChild.style.transform=`rotate(${-h}rad)`,Je.arrowDist.textContent=c>=1e3?(c/1e3).toFixed(1)+" km":Math.round(c)+" m"}else Je.arrow.style.display="none";NR(),Je.bigmap.classList.contains("hidden")||Vc()},showMap(n){Je.bigmap.classList.toggle("hidden",!n),document.body.classList.toggle("map-open",n),n&&Vc()},drawBigMap(){Vc()}};function t1(){let n=sg.shift();if(!n){Je.subtitle.style.opacity=0,yo=0;return}Je.subtitle.innerHTML=n.text,Je.subtitle.style.opacity=1,yo=n.dur}function i1(){let n=[],e=x.player;x.objectivePos&&n.push({...x.objectivePos,c:"#ffd34d",s:7,edge:!0,label:""}),x.waypoint&&n.push({...x.waypoint,c:"#d65cff",s:8,edge:!0,label:"\u2605"}),!x.mission&&x.nextMissionPos&&n.push({...x.nextMissionPos,c:"#ffd34d",s:9,edge:!0,label:"M"}),n.push({...vt.shop,c:"#ff5050",s:7,label:"A",edge:!1});for(let t of In)x.time>=(t.cool||0)&&n.push({x:t.x,z:t.z,c:"#6cff6c",s:t.type==="bank"?8:6,label:{bank:"B",jewel:"J",safe:"\u266A"}[t.type]||"$",edge:!1});n.push({...vt.save,c:"#3fa9ff",s:7,label:"C",edge:!1}),n.push({...vt.hospital,c:"#ffffff",s:6,label:"H",edge:!1}),n.push({x:-572,z:527,c:"#9acd32",s:8,label:"\u272A",edge:!1});for(let t of x.vehicles)t.ai&&t.ai.mode==="police"&&!t.dead&&n.push({x:t.pos.x,z:t.pos.z,c:Math.floor(x.time*4)%2?"#ff2a2a":"#2a6bff",s:4});for(let t of x.peds)t.type==="gang"&&!t.dead&&t.mission&&n.push({x:t.pos.x,z:t.pos.z,c:"#ff3b3b",s:4});if(x.mission&&x.mission.blips)for(let t of x.mission.blips())n.push(t);return r1(n),n}function NR(){let n=x.player,e=n.getPos(),t=440,i=t/2;xt.clearRect(0,0,t,t),xt.save(),xt.beginPath(),xt.arc(i,i,i-4,0,Math.PI*2),xt.clip(),xt.fillStyle="#1a6f9a",xt.fillRect(0,0,t,t);let s=n.vehicle,r=s?s.isPlane?.5:1.1-Math.min(.5,s.speed/120):2.2,o=-Math.PI/2-Math.atan2(Math.cos(n.camYaw),Math.sin(n.camYaw));xt.translate(i,i),xt.rotate(o),xt.scale(r,r),xt.drawImage(Fa,-(e.x+Qt),-(e.z+Qt)),xt.restore();let a=Math.cos(o),l=Math.sin(o),c=(g,p)=>{let v=(g-e.x)*r,b=(p-e.z)*r;return[i+v*a-b*l,i+v*l+b*a]};xt.save(),xt.beginPath(),xt.arc(i,i,i-6,0,Math.PI*2),xt.clip(),n1(xt,c,9),xt.restore();for(let g of i1()){let[p,v]=c(g.x,g.z),b=p-i,y=v-i,S=Math.hypot(b,y);if(S>i-14){if(!g.edge)continue;p=i+b/S*(i-14),v=i+y/S*(i-14)}s1(xt,p,v,g)}let h=s?s.heading:n.heading,u=Math.atan2(Math.cos(h),Math.sin(h))+o;xt.save(),xt.translate(i,i),xt.rotate(u+Math.PI/2),xt.fillStyle="#fff",xt.strokeStyle="#000",xt.lineWidth=2,xt.beginPath(),xt.moveTo(0,-13),xt.lineTo(9,10),xt.lineTo(0,5),xt.lineTo(-9,10),xt.closePath(),xt.fill(),xt.stroke(),xt.restore(),xt.strokeStyle="rgba(0,0,0,0.7)",xt.lineWidth=8,xt.beginPath(),xt.arc(i,i,i-4,0,Math.PI*2),xt.stroke(),xt.fillStyle="#fff",xt.font="bold 22px sans-serif",xt.textAlign="center";let f=c(e.x,e.z-1e3),d=f[0]-i,m=f[1]-i,_=Math.hypot(d,m)||1;xt.fillText("N",i+d/_*(i-22),i+m/_*(i-22)+8)}function s1(n,e,t,i){n.fillStyle=i.c,n.strokeStyle="#000",n.lineWidth=2,n.beginPath(),n.arc(e,t,i.s*1.4,0,Math.PI*2),n.fill(),n.stroke(),i.label&&(n.fillStyle="#000",n.font=`bold ${i.s*2}px sans-serif`,n.textAlign="center",n.textBaseline="middle",n.fillText(i.label,e,t+1))}function Vc(){let n=Je.bigmapc.getContext("2d"),e=Je.bigmapc.width,t=e/1400;n.drawImage(Fa,0,0,e,e);let i=x.player,s=i.getPos(),r=i1().concat([{...vt.airport,c:"#ffffff",s:9,label:"\u2708"},{...vt.police,c:"#2a6bff",s:8,label:"P"},{...vt.casino,c:"#c77dff",s:8,label:"$"},{...vt.marina,c:"#3fa9ff",s:8,label:"\u2693"},{...vt.dealer,c:"#ff8800",s:8,label:"S"}]);n1(n,(a,l)=>[(a+Qt)*t,(l+Qt)*t],7);for(let a of r)s1(n,(a.x+Qt)*t,(a.z+Qt)*t,{...a,s:a.s*1.1});let o=i.vehicle?i.vehicle.heading:i.heading;n.save(),n.translate((s.x+Qt)*t,(s.z+Qt)*t),n.rotate(Math.atan2(Math.cos(o),Math.sin(o))+Math.PI/2),n.fillStyle="#fff",n.strokeStyle="#000",n.lineWidth=2,n.beginPath(),n.moveTo(0,-14),n.lineTo(10,11),n.lineTo(0,6),n.lineTo(-10,11),n.closePath(),n.fill(),n.stroke(),n.restore()}var UR="puntacana-cyp-v2-",o1=1/15,u1=8,zR=["PUB1","PUB2","PUB3","PUB4","PUB5","PUB6"],lg=[15087942,3835647,16760331,8599788,448160,16711790,16471559,46296],ne={on:!1,host:!1,id:"",code:"",name:"",color:3835647,status:"",remotes:new Map,conns:new Map,roster:[],isPublic:!1},ci=null,ir=null,cg=0,hg=0,a1=!1,Wc="",Bi=0,mg=0,Xc=new Map,l1=12e3;setInterval(()=>{if(!ne.on)return;let n=performance.now();if(gs({t:"hb"}),ne.host){for(let[e,t]of ne.conns)if(Xc.has(e)||Xc.set(e,n),n-Xc.get(e)>l1){Xc.delete(e);try{t.close()}catch{}dg(e,t)}}else if(ir&&n-mg>l1){let e=ir;try{e.close()}catch{}fg()}},1e3);function c1(){let n=new URLSearchParams(location.search),e={debug:0};return n.get("peerhost")&&(e.host=n.get("peerhost"),e.port=+(n.get("peerport")||9e3),e.path=n.get("peerpath")||"/",e.secure=n.get("peersecure")==="1"),e}function kn(n){ne.status=n,x.onNetStatus&&x.onNetStatus(n)}var OR=()=>Array.from({length:4},()=>"ABCDEFGHJKMNPQRSTUVWXYZ23456789"[Math.floor(Math.random()*31)]).join(""),h1=n=>new Promise(e=>setTimeout(e,n)),gg=n=>UR+n;function ug(n){return new Promise(e=>{let t=n?new Tc(n,c1()):new Tc(c1()),i=!1,s=o=>{i||(i=!0,clearTimeout(r),e(o))},r=setTimeout(()=>{try{t.destroy()}catch{}s({err:"timeout"})},12e3);t.on("open",()=>s({peer:t})),t.on("error",o=>{if(!i){try{t.destroy()}catch{}s({err:o.type||"error"})}})})}function FR(n){return new Promise(e=>{let t=!1,i=a=>{t||(t=!0,clearTimeout(o),ci.off("error",s),e(a))},s=a=>{a.type==="peer-unavailable"?i({err:"noroom"}):(a.type==="network"||a.type==="server-error"||a.type==="socket-error")&&i({err:"network"})};ci.on("error",s);let r=ci.connect(gg(n),{serialization:"json",metadata:{n:ne.name}}),o=setTimeout(()=>{try{r.close()}catch{}i({err:"timeout"})},9e3);r.on("data",a=>{if(a&&a.t==="full"){try{r.close()}catch{}i({err:"full"})}}),r.on("open",()=>{let a=l=>{l&&l.t==="welcome"&&(r.off("data",a),i({conn:r,welcome:l}))};r.on("data",a)})})}function f1(n,e){if(ci&&ci!==n)try{ci.destroy()}catch{}ci=n,ir=null,ne.on=!0,ne.host=!0,ne.id=n.id,ne.code=e,ne.color=lg[0],ne.roster=[{i:ne.id,n:ne.name}],n.on("connection",t=>{t.on("open",()=>{if(ne.conns.size>=u1-1){t.send({t:"full"}),setTimeout(()=>t.close(),300);return}let i=ne.conns.get(t.peer);if(ne.conns.set(t.peer,t),i&&i!==t)try{i.close()}catch{}let s=lg[ne.conns.size%lg.length];t.send({t:"welcome",id:t.peer,color:s,hour:x.hour,host:ne.id}),xg()}),t.on("data",i=>bg(i,t)),t.on("close",()=>dg(t.peer,t)),t.on("error",()=>dg(t.peer,t))}),n.on("disconnected",()=>{try{n.reconnect()}catch{}})}function xg(){ne.host&&(ne.roster=[{i:ne.id,n:ne.name}].concat([...ne.conns.keys()].map(n=>({i:n,n:(ne.remotes.get(n)||{}).name||""}))),gs({t:"roster",r:ne.roster}))}function kR(n,e){ir=n,ne.id=ci.id,mg=performance.now(),ne.on=!0,ne.host=!1,ne.color=e.color,x.hour=e.hour,n.on("data",t=>bg(t,n)),n.on("close",()=>fg()),n.on("error",()=>fg())}async function vg(n,{create:e=!0,rankDelay:t=0,deadline:i=3e4}={}){let s=Bi,r=performance.now();if(ne.code=n,!ci||ci.destroyed){let o=await ug(null);if(s!==Bi)return o.peer&&o.peer.destroy(),"cancel";if(o.err)return"network";ci=o.peer,ci.on("disconnected",()=>{try{ci.destroyed||ci.reconnect()}catch{}})}for(;performance.now()-r<i;){let o=await FR(n);if(s!==Bi)return o.conn&&o.conn.close(),"cancel";if(o.conn)return kR(o.conn,o.welcome),"client";if(o.err==="full")return"full";if(o.err==="network"){await h1(1500);continue}if(e&&performance.now()-r>=t){let a=await ug(gg(n));if(s!==Bi)return a.peer&&a.peer.destroy(),"cancel";if(a.peer)return f1(a.peer,n),"host"}await h1(1200+Math.random()*800)}return"timeout"}function qc(n){let e=ne.isPublic?"Partida p\xFAblica":"Sala "+ne.code;return n==="host"?`${e} lista \u2014 ${ne.isPublic?"cualquiera que entre a \xABJugar online\xBB te va a ver":"comparte el c\xF3digo"}`:`Conectado: ${e}`}async function yg(n){ms();let e=++Bi;ne.name=(n||"Jugador").slice(0,14),ne.isPublic=!1,kn("Creando sala\u2026");for(let t=0;t<4;t++){let i=OR(),s=await ug(gg(i));if(e!==Bi){s.peer&&s.peer.destroy();return}if(s.peer){f1(s.peer,i),kn(qc("host"));return}if(s.err!=="unavailable-id"){kn("No se pudo conectar al servidor ("+s.err+"). Revisa tu internet.");return}}kn("No se pudo crear la sala, intenta otra vez")}async function _g(n,e){ms();let t=++Bi;if(ne.name=(n||"Jugador").slice(0,14),ne.isPublic=!1,e=(e||"").trim().toUpperCase(),e.length<4){kn("Escribe el c\xF3digo de la sala");return}kn("Conectando\u2026");let i=await vg(e,{create:!1,deadline:14e3});t===Bi&&(i==="client"?(kn(qc(i)),Q.big("\xA1CONECTADO!","#7ee081",2.5,`Sala ${ne.code}`)):i==="full"?(kn(`La sala ${e} est\xE1 llena (m\xE1x. ${u1})`),ms()):i==="network"?(kn("No se pudo conectar al servidor. Revisa tu internet."),ms()):(kn("No se encontr\xF3 la sala "+e+". \xBFEl c\xF3digo est\xE1 bien?"),ms()))}async function Mg(n){ms();let e=++Bi;ne.name=(n||"Jugador").slice(0,14),ne.isPublic=!0;for(let t of zR){kn(`Buscando partida\u2026 (${t})`);let i=await vg(t,{create:!0,deadline:2e4});if(e!==Bi)return;if(i==="client"||i==="host"){kn(qc(i)),Q.big("\xA1EN L\xCDNEA!","#7ee081",2.5,i==="host"?"Eres el primero \xB7 los dem\xE1s van a aparecer aqu\xED":"Partida p\xFAblica");return}if(i==="network"){kn("No se pudo conectar al servidor. Revisa tu internet."),ms();return}}kn("Todas las partidas p\xFAblicas est\xE1n llenas, crea una sala privada"),ms()}async function fg(){if(!ne.on||ne.host)return;let n=Bi,e=ne.code,t=ne.roster.length?ne.roster[0].n:"El anfitri\xF3n";ir=null,ne.on=!1;for(let o of ne.remotes.values())o.remove();ne.remotes.clear();let i=ne.roster.slice(1).map(o=>o.i).sort(),s=Math.max(0,i.indexOf(ne.id));Q.say(`<b>${nr(t)}</b> sali\xF3 \xB7 reconectando la sala\u2026`,4),kn("Reconectando\u2026");let r=await vg(e,{create:!0,rankDelay:s*2500,deadline:45e3});n===Bi&&(r==="host"?(Q.say("Ahora t\xFA eres el anfitri\xF3n de la sala",4),kn(qc(r))):r==="client"?kn(qc(r)):(Q.big("SALA CERRADA","#ff4d4d",2.5,"No se pudo reconectar"),ms()))}function ms(){Bi++;let n=ci;if(n)try{gs({t:"bye",i:ne.id})}catch{}if(ci=null,ir=null,ne.on=!1,ne.host=!1,ne.conns.clear(),ne.roster=[],n)try{n.destroy()}catch{}for(let e of ne.remotes.values())e.remove();ne.remotes.clear(),kn("")}function dg(n,e){if(!ne.conns.has(n)||e&&ne.conns.get(n)!==e)return;ne.conns.delete(n);let t=ne.remotes.get(n);t&&(Q.say(`<b>${nr(t.name)}</b> sali\xF3 de la sala`,3),t.remove(),ne.remotes.delete(n)),ne.host&&(gs({t:"bye",i:n}),xg())}function gs(n,e){if(ne.host)for(let[t,i]of ne.conns)t!==e&&i.open&&i.send(n);else ir&&ir.open&&ir.send(n)}function Sg(n){if(n=String(n||"").trim().slice(0,120),!n||!ne.on)return;let e={t:"chat",n:ne.name,c:ne.color,x:n};gs(e),d1(e)}function d1(n){ne.chatLog=(ne.chatLog||[]).slice(-20).concat(n.n+": "+n.x);let e="#"+(n.c||16777215).toString(16).padStart(6,"0");Q.say(`<b style="color:${e}">${nr(n.n)}:</b> ${nr(n.x)}`,6)}var nr=n=>String(n).replace(/[<>&"]/g,e=>({"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;"})[e]);function bg(n,e){if(!(!n||typeof n!="object")&&(ne.host?Xc.set(e.peer,performance.now()):mg=performance.now(),n.t!=="hb"))switch(ne.host&&n.t!=="hit"&&gs(n,e.peer),n.t){case"roster":!ne.host&&Array.isArray(n.r)&&(ne.roster=n.r);break;case"chat":d1(n);break;case"st":{if(n.i===ne.id)return;let t=ne.remotes.get(n.i);t||(t=new pg(n.i,n),ne.remotes.set(n.i,t),Q.say(`<b>${nr(t.name)}</b> entr\xF3 a la sala`,3),ne.host&&xg()),t.apply(n);break}case"shot":{if(n.i===ne.id)return;let t=new I().fromArray(n.a),i=new I().fromArray(n.b);Tr(t,i),fo(t),ke(n.s||"shot",mi(t.x,t.y,t.z)*.8);break}case"hit":if(n.to===ne.id)BR(n);else if(ne.host){let t=ne.conns.get(n.to);t&&t.open&&t.send(n)}break;case"kill":Q.say(n.k?`\u{1F480} <b>${nr(n.k)}</b> tumb\xF3 a <b>${nr(n.v)}</b>`:`\u{1F480} <b>${nr(n.v)}</b> se muri\xF3`,4);break;case"hour":ne.host||(x.hour=n.h);break;case"bye":{let t=ne.remotes.get(n.i);t&&(Q.say(`<b>${nr(t.name)}</b> sali\xF3 de la sala`,3),t.remove(),ne.remotes.delete(n.i));break}}}function BR(n){let e=x.player;e.dead||(Wc=n.n||"",n.veh&&e.vehicle?e.vehicle.damage(n.d,"enemy"):(e.damage(n.d,"friend"),wr({x:e.pos.x,y:e.pos.y+1.3,z:e.pos.z},6)))}function HR(n,e){let t=document.createElement("canvas");t.width=256,t.height=64;let i=t.getContext("2d");i.font="bold 34px Inter, Arial, sans-serif",i.textAlign="center",i.textBaseline="middle",i.lineWidth=7,i.strokeStyle="rgba(0,0,0,.85)",i.strokeText(n,128,34),i.fillStyle="#"+e.toString(16).padStart(6,"0"),i.fillText(n,128,34);let s=new qi(t);s.colorSpace=nn;let r=new Ml(new ta({map:s,depthTest:!1,transparent:!0}));return r.scale.set(2.4,.6,1),r.renderOrder=10,r}var pg=class{constructor(e,t){this.id=e,this.name=String(t.n||"Amigo").slice(0,14),this.color=t.c||3835647,this.isRemote=!0,this.m=Sr({shirt:this.color,pants:2236962,cap:this.color,female:!1}),this.root=this.m.root,this.root.userData.entity=this,this.tag=HR(this.name,this.color),x.scene.add(this.tag),this.pos=new I().fromArray(t.p),this.tgt=this.pos.clone(),this.heading=t.h||0,this.phase=0,this.st=t,this.ghost=null,this.ghostKey="",this.vp=new I,x.scene.add(this.root)}get dead(){return!!this.st.d}apply(e){this.st=e,this.tgt.fromArray(e.p),e.v&&this.vp.fromArray(e.v.p)}netHit(e,t){gs({t:"hit",to:this.id,d:Math.round(e),n:ne.name,veh:!!t}),t||wr({x:this.pos.x,y:this.pos.y+1.3,z:this.pos.z},8),ke("hit",.6)}update(e){let t=this.st,i=Math.min(1,e*10),s=this.pos.clone();this.pos.distanceTo(this.tgt)>25?this.pos.copy(this.tgt):this.pos.lerp(this.tgt,i);let r=(t.h||0)-this.heading;r=Math.atan2(Math.sin(r),Math.cos(r)),this.heading+=r*i;let o=t.v;if(o&&uo[o.k]){this.ghostKey!==o.k+o.c&&this.makeGhost(o);let a=this.ghost;a.pos.distanceTo(this.vp)>30?a.pos.copy(this.vp):a.pos.lerp(this.vp,i);let l=o.h-a.heading;if(l=Math.atan2(Math.sin(l),Math.cos(l)),a.heading+=l*i,a.parts.root.position.copy(a.pos),a.plane?a.parts.root.rotation.set(-(o.pi||0),a.heading,o.ro||0,"YXZ"):(a.parts.root.rotation.set(0,a.heading,0),a.parts.body.rotation.set(o.ti||0,0,o.le||0)),a.parts.turret&&(a.parts.turret.rotation.y=o.ty||0),a.parts.wheels)for(let c of a.parts.wheels)c.spin.rotation.x+=(o.sp||0)*e*2.5,c.front&&(c.pivot.rotation.y=-(o.st||0));this.root.visible=!1,this.tag.position.set(a.pos.x,a.pos.y+3.2,a.pos.z)}else{if(this.ghost&&this.dropGhost(),this.root.visible=!0,this.root.position.set(this.pos.x,this.pos.y+.03,this.pos.z),t.d)this.root.rotation.set(-Math.PI/2,this.heading,0,"YXZ");else{this.root.rotation.set(0,this.heading,0);let a=Math.hypot(this.pos.x-s.x,this.pos.z-s.z);this.phase+=a*2.6,Zs(this.m,this.phase,a>.002?t.r?.9:.6:0,!!t.a),this.m.gun.visible=En[t.w]?!En[t.w].melee:!1}this.tag.position.set(this.pos.x,this.pos.y+2.35,this.pos.z)}}makeGhost(e){this.dropGhost();let t=uo[e.k],i=t.plane?Jf():t.boat?Qf(t,e.c):jf(t,e.c);i.root.userData.entity={isRemote:!0,netHit:s=>this.netHit(s,!0),dead:!1},x.scene.add(i.root),this.ghost={parts:i,pos:this.vp.clone(),heading:e.h,plane:!!t.plane},this.ghostKey=e.k+e.c}dropGhost(){this.ghost&&(x.scene.remove(this.ghost.parts.root),this.ghost=null,this.ghostKey="")}remove(){this.dropGhost(),x.scene.remove(this.root),x.scene.remove(this.tag),this.m.dispose&&this.m.dispose()}};function p1(n){if(!ne.on)return;for(let r of ne.remotes.values())r.update(n);let e=x.player;if(e.dead&&!a1&&(gs({t:"kill",v:ne.name,k:Wc}),bg({t:"kill",v:ne.name,k:Wc},{peer:ne.id})),e.dead||(Wc=e.hp<100?Wc:""),a1=e.dead,cg-=n,cg>0)return;cg=o1;let t=e.vehicle,i=r=>Math.round(r*100)/100,s={t:"st",i:ne.id,n:ne.name,c:ne.color,p:[i(e.pos.x),i(e.pos.y),i(e.pos.z)],h:i(e.heading),a:e.aiming?1:0,r:e.sprinting?1:0,w:e.weapon,d:e.dead?1:0,v:t?{k:t.key,c:t.parts.color,p:[i(t.pos.x),i(t.pos.y),i(t.pos.z)],h:i(t.heading),pi:i(t.pitch||0),ro:i(t.roll||0),ti:i(t.tilt||0),le:i(t.lean||0),st:i(t.steer||0),sp:i(t.fwdSpeed?t.fwdSpeed():0),ty:i(t.turretYaw||0)}:null};gs(s),ne.host&&(hg-=o1,hg<=0&&(hg=10,gs({t:"hour",h:x.hour})))}function B_(n,e,t){if(!ne.on)return;let i=s=>Math.round(s*100)/100;gs({t:"shot",i:ne.id,a:[i(n.x),i(n.y),i(n.z)],b:[i(e.x),i(e.y),i(e.z)],s:t})}function H_(n,e,t){if(ne.on)for(let i of ne.remotes.values())i.ghost?i.ghost.pos.distanceTo(e)<t+10&&n.push(i.ghost.parts.root):!i.dead&&i.pos.distanceTo(e)<t+10&&n.push(i.root)}function r1(n){if(ne.on)for(let e of ne.remotes.values()){let t=e.ghost?e.ghost.pos:e.pos;n.push({x:t.x,z:t.z,c:"#"+e.color.toString(16).padStart(6,"0"),s:6,edge:!0,label:e.name[0].toUpperCase()})}}function m1(n){let e=n?ne.remotes.get(n):ne.remotes.values().next().value;if(!e)return!1;let t=x.player;t.vehicle&&t.exitVehicle();let i=e.ghost?e.ghost.pos:e.pos;return t.pos.set(i.x+2.5,Math.max(0,i.y),i.z+2.5),!0}var Eg={hit:!1,nx:0,nz:0},Ji={x:0,z:0};function yd(n,e,t){return Math.sin(n*.045+t*1.1)*.22+Math.sin(e*.06-t*.9)*.16+Math.sin((n+e)*.11+t*1.7)*.07+Math.sin((n-e)*.21+t*2.3)*.03}var Nr=506,Hi=class{constructor(e,t,i,s,r={}){this.key=e,this.spec=uo[e],this.isPlane=!!this.spec.plane,this.isBoat=!!this.spec.boat,this.parts=this.isPlane?Jf():this.isBoat?Qf(this.spec,r.color):jf(this.spec,r.color),this.root=this.parts.root,this.root.userData.entity=this,this.pos=new I(t,this.isBoat?ds:$t(t,i),i),this.heading=s,this.vel=new I,this.steer=0,this.hp=this.spec.hp,this.maxHp=this.spec.hp,this.dead=!1,this.burn=-1,this.driver=null,this.ai=null,this.deadTime=0,this.pitch=0,this.roll=0,this.throttle=0,this.airSpeed=0,this.onGround=!0,this.wheelSpin=0,this.lean=0,this.tilt=0,this.lastVf=0,this.persistent=!!r.persistent,this.mission=!1,this.lastHitBy=null,this.smokeT=0,x.scene.add(this.root),x.vehicles.push(this),this.sync()}get speed(){return Math.hypot(this.vel.x,this.vel.z)}fwdSpeed(){return this.vel.x*Math.sin(this.heading)+this.vel.z*Math.cos(this.heading)}update(e,t){this.isPlane?this.updatePlane(e,t):this.isBoat?this.updateBoat(e,t):this.updateCar(e,t),this.updateDamage(e),this.sync()}updateCar(e,t){let i=this.spec,s=Math.sin(this.heading),r=Math.cos(this.heading),o=this.vel.x*s+this.vel.z*r,a=this.vel.x*-r+this.vel.z*s,l=this.dead||!t?0:t.throttle,c=!t||this.dead?!0:!!t.handbrake,h=!!(t&&t.nitro&&this.nitro>0&&l>0&&!this.dead);this.nitro===void 0&&(this.nitro=1),this.nitro=h?Math.max(0,this.nitro-e/4):Math.min(1,this.nitro+e/14),this.boosting=h;let u=i.maxSpeed*(h?1.22:1),f=i.accel*(h?1.9:1);if(l>0)o<-.5?o+=i.brake*l*e:o+=f*l*Math.max(0,1-Math.pow(Math.max(0,o)/u,1.6))*e;else if(l<0)o>.5?o+=i.brake*l*e:o>-i.maxSpeed*.3&&(o+=i.accel*.6*l*e);else{let S=2*e;o=Math.abs(o)<S?0:o-Math.sign(o)*S}if(o-=o*Math.abs(o)*45e-5*e,c){let S=(t?7:14)*e;o=Math.abs(o)<S?0:o-Math.sign(o)*S}let d=Math.abs(a),m=i.grip*(1+Math.min(.35,Math.abs(o)/90));d>4&&(m*=.55),c&&t&&(m=1.3),t&&l>.5&&Math.abs(t.steer)>.4&&Math.abs(o)>12&&i.grip<8.5&&(m*=.7),a*=Math.exp(-m*e);let g=(t&&!this.dead?t.steer:0)*i.steer/(1+Math.abs(o)/32);this.steer+=(g-this.steer)*Math.min(1,e*(Math.abs(g)>Math.abs(this.steer)?9:12));let p=o*Math.tan(this.steer)/2.7*(c&&t?1.55:1);d>2&&Math.abs(o)>5&&!c&&(p+=nt(a*.12,-.8,.8)*Math.sign(o)),c&&t&&Math.abs(o)>8&&(a+=p*o*.05*e*10),this.vel.x=s*o-r*a,this.vel.z=r*o+s*a,this.heading=on(this.heading-p*e),this.pos.x+=this.vel.x*e,this.pos.z+=this.vel.z*e,this.collideStatic(),this.pos.y=$t(this.pos.x,this.pos.z);let v=(o-this.lastVf)/Math.max(e,1e-4);this.lastVf=o,this.tilt=ho(this.tilt,nt(-v*.0045,-.07,.07),Math.min(1,e*6)),this.lean=ho(this.lean,nt(p*o*.0045+a*.004,-.1,.1),Math.min(1,e*6)),this.wheelSpin+=o*e/i.wheelR,i.bike&&(this.bikeLean=ho(this.bikeLean||0,nt(p*Math.abs(o)*.03,-.42,.42),Math.min(1,e*5)));let b=!this.dead&&(l<0&&o>.5||t&&c&&Math.abs(o)>1);this.parts.tails&&(this.parts.tails.material=b?Yy:Sa);let y=!this.dead&&(d>3.2||c&&t&&Math.abs(o)>6||b&&l<0&&o>22);if(this.skid=y?Math.min(1,Math.max(d/10,Math.abs(o)/30)):0,y&&this.pos.y>-.3&&(this.skidT=(this.skidT||0)-e,this.skidT<=0)){this.skidT=.025;let S=i.W/2-.15,E=i.L*.3;for(let M of[-1,1])s_(this.pos.x-s*E+r*M*S,this.pos.y,this.pos.z-r*E-s*M*S,this.heading);this.driver==="player"&&Math.random()<.5&&Ra({x:this.pos.x-s*E,y:this.pos.y+.3,z:this.pos.z-r*E},1)}if(this.pos.y<ds-.6&&!this.dead&&(this.hp=0,this.burn=.01),t&&l!==0&&Math.random()<.3&&this.driver==="player"&&o_({x:this.pos.x-s*i.L*.5,y:this.pos.y+.35,z:this.pos.z-r*i.L*.5}),h)for(let S of[-1,1])Ic({x:this.pos.x-s*(i.L*.5+.2)+r*S*(i.W/2-.55),y:this.pos.y+.4,z:this.pos.z-r*(i.L*.5+.2)-s*S*(i.W/2-.55)},.35)}updateBoat(e,t){let i=this.spec,s=Math.sin(this.heading),r=Math.cos(this.heading),o=this.vel.x*s+this.vel.z*r,a=this.vel.x*-r+this.vel.z*s,l=this.dead||!t?0:t.throttle;l>0?o+=i.accel*l*Math.max(0,1-o/i.maxSpeed)*e:l<0&&(o>.5?o+=i.brake*l*e:o>-6&&(o+=i.accel*.4*l*e)),o-=o*(.35+(t&&t.handbrake?1.6:0))*e,a*=Math.exp(-i.grip*e),this.pos.x<Nr+8&&(o*=Math.exp(-1.5*e));let h=t&&!this.dead?t.steer:0;this.steer+=(h-this.steer)*Math.min(1,e*5);let u=this.steer*i.steer*Math.min(1,Math.abs(o)/5)*Math.sign(o||1)*(1.15-.4*Math.min(1,Math.abs(o)/i.maxSpeed));a+=u*o*.08*e,this.heading=on(this.heading-u*e),this.vel.x=s*o-r*a,this.vel.z=r*o+s*a,this.pos.x+=this.vel.x*e,this.pos.z+=this.vel.z*e,this.collideStatic(),this.collidePier();let f=fd.uTime.value,d=i.L*.4,m=i.W*.45,_=yd(this.pos.x+s*d,this.pos.z+r*d,f),g=yd(this.pos.x-s*d,this.pos.z-r*d,f),p=yd(this.pos.x-r*m,this.pos.z+s*m,f),v=yd(this.pos.x+r*m,this.pos.z-s*m,f),b=Math.min(1,Math.max(0,o)/(i.maxSpeed*.5)),y=ds+(_+g+p+v)/4-i.draft+b*.12-(this.dead?Math.min(2.5,this.deadTime*.25):0);this.pos.y=ho(this.pos.y,y,Math.min(1,e*6));let S=-b*(1-b*.5)*.16;this.tilt=ho(this.tilt,Math.atan2(g-_,d*2)+S,Math.min(1,e*5)),this.lean=ho(this.lean,Math.atan2(p-v,m*2)*.8+nt(u*o*.012,-.3,.3),Math.min(1,e*5));let E=Math.abs(o);if(E>3&&!this.dead&&Math.random()<Math.min(.8,E/15)*(this.driver==="player"?1:.4)){let M=this.pos.x-s*i.L*.5,T=this.pos.z-r*i.L*.5;if(Dm({x:M,y:ds+.15,z:T},E,-s*E*.15,-r*E*.15),E>12&&Math.random()<.5)for(let C of[-1,1])Dm({x:this.pos.x+s*i.L*.3+r*C*i.W*.55,y:ds+.1,z:this.pos.z+r*i.L*.3-s*C*i.W*.55},E*.5,r*C*2,-s*C*2)}this.parts.rider&&(this.parts.rider.visible=this.driver==="player")}collidePier(){for(let e of _o(this)){let t=e.r;if(e.x<Ye.x0-t||e.x>Ye.x1+t||Math.abs(e.z-Ye.z)>Ye.hw+t)continue;let i=0,s=0;if(e.x>Ye.x1)i=Ye.x1+t-e.x;else{let c=e.z>Ye.z?1:-1;s=Ye.z+c*(Ye.hw+t)-e.z}this.pos.x+=i,this.pos.z+=s;let r=Math.hypot(i,s)||1,o=i/r,a=s/r,l=this.vel.x*o+this.vel.z*a;l<0&&(this.vel.x-=1.4*l*o,this.vel.z-=1.4*l*a,-l>7&&(this.damage((-l-7)*10,this.driver==="player"?"self":null),ke("crash",mi(this.pos.x,this.pos.y,this.pos.z)*.6)))}}collideStatic(){let e=Math.sin(this.heading),t=Math.cos(this.heading),i=this.spec.L*.27,s=this.spec.W*.55,r=!1,o=0,a=0;for(let u of[1,-1]){Ji.x=this.pos.x+e*i*u,Ji.z=this.pos.z+t*i*u;let f=Ji.x,d=Ji.z;if(fs(Ji,s,this.pos.y+.5,Eg)&&(this.pos.x+=Ji.x-f,this.pos.z+=Ji.z-d,r=!0,o+=Eg.nx,a+=Eg.nz),!this.isBoat&&!this.isPlane){let m=Ji.x,_=Ji.z,g=R_(Ji,s);g&&(this.pos.x+=Ji.x-m,this.pos.z+=Ji.z-_,r=!0,o+=g.nx,a+=g.nz)}}let l=this.pos.x>Ye.x0&&Math.abs(this.pos.z-Ye.z)<Ye.hw,c=this.isBoat?{minX:Nr,maxX:1500,minZ:-1500,maxZ:1500}:ps,h=this.isBoat?c.maxX:l?Ye.x1-3:ps.maxX;if(this.pos.x>h&&(this.pos.x=h,o-=1,r=!0),this.pos.x<c.minX&&(this.pos.x=c.minX,o+=1,r=!0),this.pos.z>c.maxZ&&(this.pos.z=c.maxZ,a-=1,r=!0),this.pos.z<c.minZ&&(this.pos.z=c.minZ,a+=1,r=!0),r){let u=Math.hypot(o,a)||1;o/=u,a/=u;let f=this.vel.x*o+this.vel.z*a;f<0&&(this.vel.x-=1.3*f*o,this.vel.z-=1.3*f*a,this.vel.x*=.9,this.vel.z*=.9,-f>(this.isBoat&&this.pos.x<Nr+1?99:7)&&(this.damage((-f-7)*14,this.driver==="player"?"self":null),ke("crash",mi(this.pos.x,this.pos.y,this.pos.z)*Math.min(1,-f/25)),As({x:this.pos.x-o*2,y:this.pos.y+.6,z:this.pos.z-a*2},10),this.driver==="player"&&(x.shake=Math.max(x.shake,Math.min(1,-f/30)))))}return r}updatePlane(e,t){let i=this.spec;t=t||{},this.dead?this.throttle=0:this.throttle=nt(this.throttle+(t.throttle||0)*.55*e,0,1);let s=nt((this.airSpeed-8)/22,0,1),r=$t(this.pos.x,this.pos.z),o=.0035*this.airSpeed*this.airSpeed+(this.onGround?t.brake?8:.5:0);this.airSpeed+=(this.throttle*i.thrust-o-Math.sin(this.pitch)*9.8)*e,this.airSpeed=Math.max(0,this.airSpeed),this.onGround?(this.heading=on(this.heading-(t.roll||0)*.7*e*Math.min(1,this.airSpeed/4)-(t.yaw||0)*.5*e*Math.min(1,this.airSpeed/4)),this.roll*=Math.max(0,1-6*e),this.pitch+=(t.pitch||0)*.8*s*e,this.pitch<0&&(this.pitch=0)):(this.pitch+=(t.pitch||0)*1*Math.max(.3,s)*e,this.roll+=(t.roll||0)*1.9*Math.max(.3,s)*e,t.roll||(this.roll-=this.roll*.9*e),this.heading=on(this.heading+(-(t.yaw||0)*.55-Math.sin(this.roll)*.95)*s*e)),this.roll=nt(this.roll,-1.35,1.35),this.pitch=nt(this.pitch,-1.1,1.1);let a=Math.cos(this.pitch),l=this.airSpeed<i.stall?(1-this.airSpeed/i.stall)*14:0;if(this.vel.set(Math.sin(this.heading)*a*this.airSpeed,Math.sin(this.pitch)*this.airSpeed-l,Math.cos(this.heading)*a*this.airSpeed),this.onGround&&this.vel.y<0&&(this.vel.y=0),this.pos.addScaledVector(this.vel,e),this.pos.y<=r){let _=this.vel.y;if(!this.onGround&&(_<-9||Math.abs(this.roll)>.55||this.pitch<-.3)){this.pos.y=r,this.crash();return}if(this.pos.y=r,!this.onGround&&r<ds-.2){this.crash();return}this.onGround=!0}else this.pos.y>r+.4&&(this.onGround=!1);if(this.onGround&&r<ds-.2&&this.airSpeed>3){this.crash();return}let c=Math.sin(this.heading),h=Math.cos(this.heading),u=-h*Math.cos(this.roll),f=c*Math.cos(this.roll),d=Math.sin(this.roll),m=(_,g,p)=>{let v=Zi(_,p,g);return v&&g<v.h};if(!this.dead&&(m(this.pos.x+c*3,this.pos.y+1,this.pos.z+h*3)||m(this.pos.x+u*5,this.pos.y+2-d*5,this.pos.z+f*5)||m(this.pos.x-u*5,this.pos.y+2+d*5,this.pos.z-f*5)))if(this.onGround&&this.airSpeed<8)this.pos.x-=this.vel.x*e*2,this.pos.z-=this.vel.z*e*2,this.airSpeed=0;else{this.crash();return}(Math.abs(this.pos.x)>1450||Math.abs(this.pos.z)>1450)&&(this.heading=on(this.heading+Math.PI*e*.5)),this.pos.y>700&&(this.pitch=Math.min(this.pitch,0)),this.parts.prop.rotation.z+=(5+this.throttle*60)*e}crash(){this.vel.set(0,0,0),this.airSpeed=0,this.hp=0,this.explode()}damage(e,t){this.dead||e<=0||(this.hp-=e,t&&(this.lastHitBy=t),t==="player"&&(this.ai&&this.ai.mode==="traffic"&&(this.ai.panic=12),this.spec.police&&Math.random()<.15&&bi(1)),this.hp<=0&&(this.hp=0,this.burn<0&&(this.burn=4.5)))}updateDamage(e){if(this.dead){this.deadTime+=e,this.deadTime<25&&Math.random()<.15&&Pc({x:this.pos.x,y:this.pos.y+1.2,z:this.pos.z},.1,1.4);return}let t=this.hp/this.maxHp;if(this.smokeT-=e,t<.4&&this.smokeT<=0){this.smokeT=t<.2?.05:.15;let i=Math.sin(this.heading),s=Math.cos(this.heading);Pc({x:this.pos.x+i*1.5,y:this.pos.y+1.1,z:this.pos.z+s*1.5},t<.2?.15:.5,.8)}if(this.burn>=0){this.burn-=e;let i=Math.sin(this.heading),s=Math.cos(this.heading);for(let r=0;r<3;r++)Ic({x:this.pos.x+i*1.4,y:this.pos.y+1,z:this.pos.z+s*1.4},1.2);this.burn<=0&&this.explode()}}explode(){if(this.dead)return;this.dead=!0,this.hp=0,this.burn=-1,this.deadTime=0,this.parts.bodyMesh&&(this.parts.bodyMesh.material=Xy),this.parts.rider&&(this.parts.rider.visible=!1),this.vel.x*=.3,this.vel.z*=.3,this.spec.police&&this.lastHitBy==="player"&&bi(2);let e=this.lastHitBy==="player"||this.driver==="player"?"player":null;Na(this.pos.clone().setY(this.pos.y+.8),e,this.isPlane?1.4:1),this.ai&&(this.ai.mode="dead")}sync(){if(this.root.position.copy(this.pos),this.isPlane){this.root.rotation.set(-this.pitch,this.heading,this.roll,"YXZ");return}this.root.rotation.set(0,this.heading,0),this.parts.body.rotation.set(this.tilt,0,this.parts.bike?this.bikeLean||0:this.lean),this.parts.bike&&(this.parts.rider.visible=this.driver==="player");let e=this.parts.driver;if(e&&(e.visible=!this.dead&&(this.driver==="player"||!!(this.ai&&this.ai.mode!=="dead")),this.driver==="player"&&!e.userData.hero&&(e.geometry=wm(2072201,9262372,16777215),e.userData.hero=!0)),this.parts.turret&&(this.parts.turret.rotation.y=this.turretYaw||0,this.parts.barrel.rotation.x=-(this.barrelPitch||0)),!this.isBoat)for(let t of this.parts.wheels)t.spin.rotation.x=this.wheelSpin,t.front&&(t.pivot.rotation.y=-this.steer)}remove(){x.scene.remove(this.root);let e=x.vehicles.indexOf(this);e>=0&&x.vehicles.splice(e,1),this.removed=!0}};function g1(n){let e=x.vehicles;for(let t=0;t<e.length;t++){let i=e[t];if(!(i.isPlane&&!i.onGround))for(let s=t+1;s<e.length;s++){let r=e[s];if(r.isPlane&&!r.onGround)continue;let o=r.pos.x-i.pos.x,a=r.pos.z-i.pos.z;if(Math.abs(o)>6||Math.abs(a)>6)continue;let l=null,c=_o(i),h=_o(r);for(let g of c)for(let p of h){let v=p.x-g.x,b=p.z-g.z,y=g.r+p.r,S=v*v+b*b;if(S<y*y){let E=Math.sqrt(S)||.01,M=y-E;(!l||M>l.pen)&&(l={nx:v/E,nz:b/E,pen:M})}}if(!l)continue;let u=i.isPlane?2:i.spec.hp/900,f=r.isPlane?2:r.spec.hp/900,d=f/(u+f),m=u/(u+f);i.pos.x-=l.nx*l.pen*d,i.pos.z-=l.nz*l.pen*d,r.pos.x+=l.nx*l.pen*m,r.pos.z+=l.nz*l.pen*m;let _=(r.vel.x-i.vel.x)*l.nx+(r.vel.z-i.vel.z)*l.nz;if(_<0){let g=-1.4*_;if(i.vel.x-=l.nx*g*d,i.vel.z-=l.nz*g*d,r.vel.x+=l.nx*g*m,r.vel.z+=l.nz*g*m,-_>6){let p=(-_-6)*12,v=r.driver==="player"?"player":null,b=i.driver==="player"?"player":null;i.damage(p*d*2,v),r.damage(p*m*2,b),ke("crash",mi(i.pos.x,i.pos.y,i.pos.z)*Math.min(1,-_/20)),As({x:(i.pos.x+r.pos.x)/2,y:i.pos.y+.7,z:(i.pos.z+r.pos.z)/2},12),(i.driver==="player"||r.driver==="player")&&(x.shake=Math.max(x.shake,Math.min(1,-_/25)))}}}}for(let t of e){let i=t.speed;if(!(t.isPlane&&!t.onGround))for(let s of x.peds){if(s.dead&&!s.fly)continue;let r=s.pos.x-t.pos.x,o=s.pos.z-t.pos.z;if(!(r*r+o*o>16)&&!(s.pos.y>t.pos.y+1.5))for(let a of _o(t)){let l=s.pos.x-a.x,c=s.pos.z-a.z,h=a.r+.35,u=l*l+c*c;if(u<h*h){let f=Math.sqrt(u)||.01;i>5&&!s.dead?s.hitByCar(t,i):(s.pos.x=a.x+l/f*h,s.pos.z=a.z+c/f*h);break}}}}}function _o(n){if(n.isPlane)return[{x:n.pos.x,z:n.pos.z,r:2.5}];let e=Math.sin(n.heading),t=Math.cos(n.heading),i=n.spec.L*.27,s=n.spec.W*.55;return[{x:n.pos.x+e*i,z:n.pos.z+t*i,r:s},{x:n.pos.x-e*i,z:n.pos.z-t*i,r:s}]}var _d=Ln-10.5,Md=ai+10.5,y1=34,_1=16,M1=new I,Ri=class{constructor(e,t,i={}){this.isPed=!0,this.type=i.type||"civ",this.beach=!!i.beach;let s=Math.random()<.55,r=this.type==="soldier"?{shirt:5597999,pants:4871472,helmet:3884067,shoe:2760728,female:!1}:this.beach?{swim:s?"f":"m",female:s}:this.type==="gang"?{shirt:9109504,pants:1118481,cap:1118481}:this.type==="cop"?{shirt:1784427,pants:858922,cap:858922}:{};this.m=Sr(r),this.root=this.m.root,this.root.userData.entity=this,this.pos=new I(e,$t(e,t),t),this.heading=0,this.vy=0,this.axis=i.axis||"z",this.dir=i.dir||1,this.line=i.line??e,this.speed=he(1.1,1.6),this.phase=Math.random()*6,this.mission=!!i.mission,x.scene.add(this.root),x.peds.push(this),this.reset(i)}reset(e={}){this.dead=!1,this.fly=null,this.deadTime=0,this.needRespawn=!1,this.alert=!1,this.hp=e.hp||(this.type==="gang"?90:this.type==="cop"?100:60),this.state=this.type==="soldier"?"guard":this.type==="gang"?"enemy":this.beach?e.sun?"sun":"stroll":"walk",this.timer=0,this.shootCD=he(.8,2),this.root.rotation.set(0,0,0),this.m.gun.visible=this.type!=="civ",this.root.visible=!0}damage(e,t,i,s){if(!this.dead){if(this.hp-=e,this.hp<=0){this.die(t,i,s);return}this.type==="civ"?t==="player"&&!this.clerk&&!this.beach&&Math.random()<.3?(this.type="gang",this.state="enemy",this.alert=!0,this.m.gun.visible=!0,this.armed=!0):this.startFlee(t==="player"?x.player.getPos():this.pos):this.alert=!0,this.type==="soldier"&&t==="player"&&(x.baseAlert=!0,this.state="enemy"),t==="player"&&this.type==="cop"&&bi(1)}}hitByCar(e,t){let i=e.driver==="player"?"player":null;this.hp=0,this.die(i,null,!1),this.fly={vx:e.vel.x*.7,vy:3+t*.18,vz:e.vel.z*.7,spin:he(-8,8)},ke("hit",mi(this.pos.x,this.pos.y,this.pos.z)),wr({x:this.pos.x,y:this.pos.y+1,z:this.pos.z},12),e.vel.multiplyScalar(.93)}die(e,t,i){this.dead=!0,this.state="dead",this.deadTime=0,this.m.gun.visible=!1,i?this.fly={vx:(t?t.x:0)*8,vy:7,vz:(t?t.z:0)*8,spin:he(-10,10)}:this.fly||(this.root.rotation.x=-Math.PI/2,sd(this.pos.x,this.pos.y,this.pos.z-Math.cos(this.heading)*.9,he(.7,1.1),4849664)),e==="player"&&(this.type==="civ"?bi(1):this.type==="cop"?bi(3):this.type==="soldier"&&bi(2),(Math.random()<.5||this.type==="gang")&&x.dropCash&&x.dropCash(this.pos,this.type==="gang"?80+Math.random()*120:10+Math.random()*50));for(let s of x.peds)!s.dead&&s.type==="civ"&&s.pos.distanceTo(this.pos)<25&&s.startFlee(this.pos)}watchCars(){if(this.carChk=(this.carChk||0)-1,!(this.carChk>0)){this.carChk=4;for(let e of x.vehicles){let t=e.speed;if(t<7||e.isPlane||e.isBoat)continue;let i=this.pos.x-e.pos.x,s=this.pos.z-e.pos.z;if(Math.abs(i)>30||Math.abs(s)>30)continue;let r=e.vel.x/t,o=e.vel.z/t,a=i*r+s*o;if(a<0||a>t*1.3)continue;let l=i*-o+s*r;if(Math.abs(l)>2.6)continue;let c=l>=0?1:-1;this.dodgeX=-o*c,this.dodgeZ=r*c,this.dodgeT=.45,this.heading=Math.atan2(this.dodgeX,this.dodgeZ),e.driver==="player"&&Math.random()<.6&&(this.dodgeT=.45,this.fleeAfter=!0);return}this.fleeAfter&&!(this.dodgeT>0)&&(this.fleeAfter=!1,this.startFlee(x.player.getPos()))}}startFlee(e){this.type!=="civ"||this.dead||(this.state="flee",this.timer=he(6,10),this.fleeFrom={x:e.x,z:e.z},this.root.rotation.set(0,this.heading,0))}update(e){if(this.dead){if(this.deadTime+=e,this.fly){this.fly.vy-=20*e,this.pos.x+=this.fly.vx*e,this.pos.y+=this.fly.vy*e,this.pos.z+=this.fly.vz*e,this.root.rotation.x+=this.fly.spin*e,fs(this.pos,.3,this.pos.y);let a=$t(this.pos.x,this.pos.z);this.pos.y<=a&&(this.pos.y=a,this.fly=null,this.root.rotation.set(-Math.PI/2,this.heading,0,"YXZ"),sd(this.pos.x,this.pos.y,this.pos.z,he(.7,1.1),4849664))}this.root.position.set(this.pos.x,this.pos.y+(this.fly?.4:.15),this.pos.z);return}let t=this.pos.x,i=this.pos.z,s=.55,r=!1;if(this.dodgeT>0)this.dodgeT-=e,this.pos.x+=this.dodgeX*7*e,this.pos.z+=this.dodgeZ*7*e,fs(this.pos,.35,.5),s=1.1;else if(this.state==="walk")this.walk(e);else if(this.state==="sun")if(this.heard())this.startFlee(this.heard());else{this.pos.y=$t(this.pos.x,this.pos.z),this.root.position.set(this.pos.x,this.pos.y+.16,this.pos.z),this.root.rotation.set(-Math.PI/2,this.heading,0,"YXZ"),Zs(this.m,0,0,!1),this.m.armL.rotation.x=this.m.armR.rotation.x=this.sunArms,this.m.foreL.rotation.x=this.m.foreR.rotation.x=this.sunArms?-1.2:0;return}else if(this.state==="stroll"){this.pos.x=this.line,this.pos.z+=this.dir*this.speed*.8*e,Math.abs(this.pos.z-this.z0)>70&&(this.dir=Math.sign(this.z0-this.pos.z)),this.heading=this.dir>0?0:Math.PI;let a=this.heard();a&&this.startFlee(a)}else if(this.state==="flee"){this.timer-=e;let a=this.pos.x-this.fleeFrom.x,l=this.pos.z-this.fleeFrom.z,c=Math.hypot(a,l)||1,h=5.5;this.heading=Math.atan2(a/c+Math.sin(this.phase*.1)*.3,l/c),this.pos.x+=Math.sin(this.heading)*h*e,this.pos.z+=Math.cos(this.heading)*h*e,fs(this.pos,.35,.5),s=1,this.timer<=0&&(this.needRespawn=!0)}else if(this.state==="guard"){let a=this.post,l=x.player.getPos();if(x.baseAlert&&Math.hypot(l.x-this.pos.x,l.z-this.pos.z)<170)this.state="enemy",this.alert=!0;else if(a){let c=a.x-this.pos.x,h=a.z-this.pos.z,u=Math.hypot(c,h);if(u>.8){this.heading=Math.atan2(c,h);let f=Math.min(u,1.6*e);this.pos.x+=c/u*f,this.pos.z+=h/u*f,fs(this.pos,.35,.5)}else this.heading=a.look+Math.sin(x.time*.3+this.phase)*.6}}else if(this.state==="enemy")r=this.enemy(e),this.type==="soldier"&&!x.baseAlert&&x.wanted===0&&(this.state="guard",this.alert=!1);else if(this.state==="idle"&&this.type==="civ"&&!this.clerk){for(let a of x.noises)if(x.time-a.t<.5&&Math.hypot(a.x-this.pos.x,a.z-this.pos.z)<a.r){this.startFlee(a);break}}this.type==="civ"&&!this.clerk&&!(this.dodgeT>0)&&this.watchCars();let o=Math.hypot(this.pos.x-t,this.pos.z-i);this.phase+=o*2.6,this.pos.y=$t(this.pos.x,this.pos.z),this.root.position.set(this.pos.x,this.pos.y+.03,this.pos.z),this.root.rotation.y=this.heading,Zs(this.m,this.phase,o>.001?s:0,r),this.dance&&this.state==="idle"&&GR(this,x.time*1.04+this.phase)}heard(){for(let e of x.noises)if(x.time-e.t<.5&&Math.hypot(e.x-this.pos.x,e.z-this.pos.z)<e.r)return e;return null}walk(e){let t=this.axis==="z"?this.pos.z:this.pos.x,i=this.dir*this.speed*e;this.axis==="z"?(this.pos.x=this.line,this.pos.z+=i):(this.pos.z=this.line,this.pos.x+=i);let s=this.axis==="z"?this.pos.z:this.pos.x;if(s<_d||s>Md)this.dir*=-1,this.axis==="z"?this.pos.z=nt(this.pos.z,_d,Md):this.pos.x=nt(this.pos.x,_d,Md);else for(let r of Zm)if((t-r)*(s-r)<0){Math.random()<.35&&(this.axis=this.axis==="z"?"x":"z",this.line=r,this.dir=Math.random()<.5?1:-1,this.axis==="z"?this.pos.x=r:this.pos.z=r);break}this.heading=this.axis==="z"?this.dir>0?0:Math.PI:this.dir>0?Math.PI/2:-Math.PI/2;for(let r of x.noises)if(x.time-r.t<.5&&Math.hypot(r.x-this.pos.x,r.z-this.pos.z)<r.r){this.startFlee(r);break}}enemy(e){let t=x.player;if(t.dead)return!1;let i=t.getPos(),s=i.x-this.pos.x,r=i.z-this.pos.z,o=Math.hypot(s,r),a=this.type==="cop";if(a&&x.wanted===0)return this.alert=!1,!1;!this.alert&&(o<45||a&&o<110)&&(this.alert=!0);let l=this.type==="soldier";if(!this.alert||o>(a||l?140:90))return!1;this.heading=Math.atan2(s,r);let c=rd(this.pos.x,this.pos.z,i.x,i.z),h=c?null:w_(this.pos,i),u=this.hp<(a?50:35),f=0;u&&c&&o<35?f=-3.5:o>22||!c?f=a?4.2:3.4:o<8&&(f=-2);let d=Math.sin(x.time*(u?1.6:.8)+this.phase)*(u?3:1.6),m=this.heading;h&&(m=Math.atan2(h.x-this.pos.x,h.z-this.pos.z),f=a?4.4:3.6,d=0,this.heading=m);let _=Math.sin(m),g=Math.cos(m);if(this.pos.x+=(_*f-g*d)*e,this.pos.z+=(g*f+_*d)*e,fs(this.pos,.35,.5),this.shootCD-=e,this.aimT=c?(this.aimT||0)+e:0,this.shootCD<=0&&c&&o<65){let p=a?x.wanted:2;this.shootCD=he(.6,1.2)*(a&&x.wanted>=4?.6:1),this.m.armR.updateMatrixWorld(!0);let v=this.m.gun.getWorldPosition(M1).clone();fo(v);let b=Math.min(1,this.aimT/2.5),y=nt(.5-o/120+b*.15+p*.03,.12,.65)*(t.vehicle?.75:1)*(t.moving?.8:1),S=Math.random()<y,E=new I(i.x+(S?0:he(-2,2)),i.y+1.2+(S?0:he(-1,1)),i.z+(S?0:he(-2,2)));Tr(v,E),ke(a&&x.wanted>=4||l?"rifle":"shot",mi(this.pos.x,this.pos.y,this.pos.z)*.8);let M=a?6+x.wanted*1.5:l?9:7;S&&(t.vehicle?t.vehicle.damage(M*5,"enemy"):t.damage(M,a?"police":"gang"))}return!0}remove(){x.scene.remove(this.root),this.removed=!0,this.towel&&x.scene.remove(this.towel),this.m.dispose&&this.m.dispose();let e=x.peds.indexOf(this);e>=0&&x.peds.splice(e,1)}};function GR(n,e){let t=n.m,i=Math.sin(e*8.1),s=Math.floor(n.phase*10)%3;t.armL.rotation.x=s===0?-2.6+i*.5:-.9-i*.8,t.armR.rotation.x=s===0?-2.6-i*.5:-.9+i*.8,t.armL.rotation.z=.35,t.armR.rotation.z=-.35,t.foreL.rotation.x=t.foreR.rotation.x=-.8,t.torso.rotation.y=Math.sin(e*4.05)*.35,t.legL.rotation.x=Math.max(0,i)*.35,t.legR.rotation.x=Math.max(0,-i)*.35,t.kneeL.rotation.x=Math.max(0,i)*.5,t.kneeR.rotation.x=Math.max(0,-i)*.5,n.root.position.y+=Math.abs(i)*.07,n.root.rotation.y=n.heading+Math.sin(e*2)*.4}function Pg(n,e,t,i){for(let s=0;s<20;s++){let r=Math.random()<.5?"x":"z",o=Zm.filter(f=>Math.abs(f-(r==="z"?n:e))<i);if(!o.length)continue;let a=si(o),l=nt((r==="z"?e:n)+he(-i,i),_d,Md),c=r==="z"?a:l,h=r==="z"?l:a,u=Math.hypot(c-n,h-e);if(!(u<t||u>i))return{x:c,z:h,axis:r,line:a,dir:Math.random()<.5?1:-1}}return null}function VR(n,e){let t=Math.sin(n.heading),i=Math.cos(n.heading),s=n.pos.x+i*(n.spec.W/2+1),r=n.pos.z-t*(n.spec.W/2+1),o=new Ri(s,r,{type:e?"cop":"civ"});e?(o.alert=!0,o.state="enemy",o.m.gun.visible=!0):o.startFlee(x.player.pos)}var bd=Wt.length,x1=n=>({x:Wt[n[0]],z:Wt[n[1]]});function S1(n){let[e,t]=n,i=[];return e>0&&i.push([e-1,t]),e<bd-1&&i.push([e+1,t]),t>0&&i.push([e,t-1]),t<bd-1&&i.push([e,t+1]),i}function Sd(n,e){let t=x1(n),i=x1(e),s=Math.sign(i.x-t.x),r=Math.sign(i.z-t.z);return{A:t,B:i,dx:s,dz:r,rx:-r,rz:s,len:Math.abs(i.x-t.x)+Math.abs(i.z-t.z)}}var WR=(n,e)=>n&&e&&n[0]===e[0]&&n[1]===e[1];function Yc(n,e,t,i,s,r="traffic"){for(let o=0;o<25;o++){let a=[Math.floor(Math.random()*bd),Math.floor(Math.random()*bd)],l=si(S1(a)),c=Sd(a,l),h=he(20,c.len-30),u=c.A.x+c.rx*3.5+c.dx*h,f=c.A.z+c.rz*3.5+c.dz*h,d=Math.hypot(u-n,f-e);if(d<t||d>i||x.vehicles.some(g=>Math.hypot(g.pos.x-u,g.pos.z-f)<12))continue;let m=new Hi(s,u,f,Math.atan2(c.dx,c.dz));m.ai={mode:r,a,b:l,next:null,panic:0,stuck:0,rev:0,shootCD:he(1,2),honk:0};let _=r==="police"?15:10;return m.vel.set(Math.sin(m.heading)*_,0,Math.cos(m.heading)*_),m}return null}function XR(n,e){let t=Math.sin(n.heading),i=Math.cos(n.heading),s=-i,r=t,o=e,a=(c,h,u)=>{let f=c-n.pos.x,d=h-n.pos.z,m=f*t+d*i;if(m<=1||m>e)return;Math.abs(f*s+d*r)<u&&(o=Math.min(o,m))};for(let c of x.vehicles)c!==n&&!(c.isPlane&&!c.onGround)&&a(c.pos.x,c.pos.z,2.6);for(let c of x.peds)!c.dead&&Math.abs(c.pos.x-n.pos.x)<e&&Math.abs(c.pos.z-n.pos.z)<e&&a(c.pos.x,c.pos.z,1.8);let l=x.player;return!l.vehicle&&!l.dead&&a(l.pos.x,l.pos.z,1.9),o<e?o:-1}function Lg(n,e,t,i,s=2.2){let r=on(Math.atan2(e-n.pos.x,t-n.pos.z)-n.heading),o=n.fwdSpeed();return{steer:nt(-r*s,-1,1),throttle:nt((i-o)*.3,-1,1),handbrake:!1,diff:r}}function b1(n,e){let t=n.ai,i=Sd(t.a,t.b),s=n.pos.x-(i.A.x+i.rx*3.5),r=n.pos.z-(i.A.z+i.rz*3.5),o=s*i.dx+r*i.dz;if(!t.next&&o>i.len-30){let d=S1(t.b).filter(m=>!WR(m,t.a));t.next=si(d)}let a,l,c=!1;if(t.next&&o>i.len-13){let d=Sd(t.b,t.next);a=d.A.x+d.rx*3.5+d.dx*10,l=d.A.z+d.rz*3.5+d.dz*10,c=d.dx!==i.dx||d.dz!==i.dz,(Math.hypot(a-n.pos.x,l-n.pos.z)<7||o>i.len+12)&&(t.a=t.b,t.b=t.next,t.next=null)}else{let d=Math.min(o+10,i.len-12);if(a=i.A.x+i.rx*3.5+i.dx*d,l=i.A.z+i.rz*3.5+i.dz*d,t.next&&o>i.len-25){let m=Sd(t.b,t.next);c=m.dx!==i.dx||m.dz!==i.dz}}t.panic=Math.max(0,t.panic-e);for(let d of x.noises)if(x.time-d.t<.4&&Math.hypot(d.x-n.pos.x,d.z-n.pos.z)<d.r){t.panic=Math.max(t.panic,8);break}let h=t.panic>0?24:c?7:13;if(t.panic<=0){let d=jm(i.dx!==0?"x":"z"),m=i.len-13.5-o;d!=="g"&&m>-1&&m<32&&!(d==="y"&&m<8)&&(h=Math.min(h,Math.max(0,m*.8)))}let u=XR(n,t.panic>0?9:15);if(u>0){h=u<7?0:Math.min(h,(u-6)*1.2),t.honk-=e;let d=x.player;u<9&&t.honk<=0&&!d.vehicle&&Math.hypot(d.pos.x-n.pos.x,d.pos.z-n.pos.z)<12&&(t.honk=4,ke("horn",mi(n.pos.x,n.pos.y,n.pos.z,80)))}let f=Lg(n,a,l,h);return h===0&&(f.handbrake=n.speed<.5),f}function qR(n,e){let t=n.ai,i=x.player;if(x.wanted===0||i.dead)return n.isBoat?{throttle:0,steer:0,handbrake:!0}:YR(n,e);if(t.mode==="roadblock")return{throttle:0,steer:0,handbrake:!0};let s=i.getPos(),r=i.vehicle?i.vehicle.vel:M1.set(0,0,0),o=x.lostTimer<3,a,l,c=Math.hypot(s.x-n.pos.x,s.z-n.pos.z);if(o||c<25){let d=nt(c/Math.max(18,n.speed),.3,1.6);if(a=s.x+r.x*d,l=s.z+r.z*d,i.vehicle&&c<22&&i.vehicle.speed>10){let m=i.vehicle.heading,_=t.pitSide=t.pitSide||(Math.random()<.5?1:-1);a=s.x-Math.sin(m)*1.8+Math.cos(m)*_*1.2+r.x*.25,l=s.z-Math.cos(m)*1.8-Math.sin(m)*_*1.2+r.z*.25}}else{let d=x.lastSeen||s,m=x.time*.25+(t.searchOff=t.searchOff??Math.random()*6);a=d.x+Math.cos(m)*45,l=d.z+Math.sin(m)*45}let h=Math.hypot(a-n.pos.x,l-n.pos.z),u=h>30?n.spec.maxSpeed*.95:h>12?Math.max(16,i.vehicle?i.vehicle.speed+7:14):i.vehicle&&i.vehicle.speed>6?i.vehicle.speed+6:0;if(!o&&c>25&&(u=Math.min(u,22)),!i.vehicle&&c<25&&(u=c>9?6:0),t.rev>0)return t.rev-=e,{throttle:-1,steer:t.revSteer,handbrake:!1};let f=Lg(n,a,l,u,2.8);return Math.abs(f.diff)>.9&&n.speed>18&&(f.throttle=Math.min(f.throttle,-.4)),u>3&&n.speed<1.2?(t.stuck+=e,t.stuck>1&&(t.rev=1.1,t.revSteer=-f.steer||1,t.stuck=0)):t.stuck=0,u===0&&(f.handbrake=!0),f}function YR(n,e){return n.ai.a?b1(n,e):{throttle:0,steer:0,handbrake:!0}}function $R(n,e){let t=n.ai,i=t.cps[Math.min(t.cp,t.cps.length-1)];if(Math.hypot(i.x-n.pos.x,i.z-n.pos.z)<14&&(t.cp++,t.cp>=t.cps.length&&(t.finished=!0,t.cp=t.cps.length)),x.freeze||t.finished)return{throttle:0,steer:0,handbrake:!0};let r=Lg(n,i.x,i.z,n.spec.maxSpeed*t.skill,2.4);return Math.abs(r.diff)>.5&&n.speed>22&&(r.throttle=-.6),n.speed<1&&!x.freeze&&(t.stuck=(t.stuck||0)+e,t.stuck>1.5&&(t.rev=1.2,t.stuck=0)),t.rev>0?(t.rev-=e,{throttle:-1,steer:-r.steer,handbrake:!1}):r}var Tg=0,wg=0,ka=0,ZR=14,jR=new Gn(.95,1.9),JR=[16735631,3835647,16766474,3065014,16777215,16752412,10182117],KR=JR.map(n=>new Te({color:n,roughness:.95}));function QR(n,e,t){let i=x.player.getPos();for(let s=0;s<12;s++){let r=n+he(-t,t);if(Math.abs(r-Ye.z)<12||Math.abs(r)>670)continue;let o=Math.random()<.55,a,l=0;if(o){let u=Km.filter(d=>Math.abs(d.z-r)<8),f=u.length?si(u):null;a=f?f.x+he(-1,1)*.6+(Math.random()<.5?2.2:-2.2):he(452,484),l=Math.random()<.5?Math.PI/2:-Math.PI/2}else a=he(474,488);let c=o&&Km.length?r+he(-1.5,1.5):r,h=Math.hypot(a-i.x,c-i.z);if(!(h<e||h>t))return E1(a,c,o,l)}return null}function E1(n,e,t,i){let s=new Ri(n,e,{beach:!0,sun:t,line:n});if(s.z0=e,s.heading=i,s.speed=he(.9,1.3),s.sunArms=Math.random()<.4?-2.9:0,t){let r=new q(jR,si(KR));r.rotation.set(-Math.PI/2,i,0,"YXZ"),r.position.set(n,$t(n,e)+.03,e),r.receiveShadow=!0,r.position.x-=Math.sin(i)*.85,x.scene.add(r),s.towel=r}return s}function T1([n,e]){for(let t of x.peds.filter(i=>i.beach&&i.pos.z>n-10&&i.pos.z<e+10))t.remove();for(let t=n;t<e;t+=he(5,8)){let i=Math.random()<.6,s=i?he(458,470):he(474,482);E1(s,t,i,Math.random()<.5?Math.PI/2:-Math.PI/2)}}var Rg=0;function eA(n,e){Rg-=n;let t=e.x>300,i=0;for(let s=x.peds.length-1;s>=0;s--){let r=x.peds[s];if(!r.beach)continue;let o=Math.hypot(r.pos.x-e.x,r.pos.z-e.z);if(o>210||r.needRespawn&&o>50||r.dead&&r.deadTime>40&&o>30){r.remove();continue}i++}t&&Rg<=0&&i<ZR&&(Rg=.25,QR(e.z,i<4?20:60,150))}function w1(){x.spawnFleeingDriver=VR;let n=x.player;for(let e=0;e<y1;e++){let t=Pg(n.pos.x,n.pos.z,15,200);t&&new Ri(t.x,t.z,t)}for(let e=0;e<_1;e++)Yc(n.pos.x,n.pos.z,40,300,R1());for(let e of ji)e.vehicle=null,Math.hypot(e.x-n.pos.x,e.z-n.pos.z)<130&&(e.vehicle=new Hi(e.spec,e.x,e.z,e.h,{persistent:!0}),e.vehicle.spot=e)}function R1(){let n=Math.random();return n<.42?"sedan":n<.58?"taxi":n<.72?"tacona":n<.8?"rango":n<.85?"mustango":n<.89?"ferrino":n<.915?"aston":n<.94?"volta":n<.955?"mclara":n<.97?"porsa":n<.985?"lambora":"veloce"}function $c(n){let e=x.player,t=e.getPos();for(let r=x.peds.length-1;r>=0;r--){let o=x.peds[r],a=Math.hypot(o.pos.x-t.x,o.pos.z-t.z);if(o.root.visible=a<170||!!o.mission,(a<260||o.mission)&&o.update(n),o.mission||o.beach||o.post)continue;if(a>250||o.needRespawn&&a>50||o.dead&&o.deadTime>40&&a>30||o.dead&&o.deadTime>90){if(o.type!=="civ"){o.remove();continue}let c=Pg(t.x,t.z,80,200);c&&(o.pos.set(c.x,0,c.z),o.axis=c.axis,o.line=c.line,o.dir=c.dir,o.type="civ",o.reset())}}Tg-=n,eA(n,t);let i=x.peds.filter(r=>r.type==="civ"&&!r.mission&&!r.beach).length;if(Tg<=0&&i<y1){Tg=.5;let r=Pg(t.x,t.z,80,200);r&&new Ri(r.x,r.z,r)}for(let r of ji){let o=Math.hypot(r.x-t.x,r.z-t.z);!r.vehicle&&o<130&&o>60?(r.vehicle=new Hi(r.spec,r.x,r.z,r.h,{persistent:!0}),r.vehicle.spot=r):r.vehicle&&o>180&&r.vehicle.driver!=="player"&&!r.vehicle.mission?(r.vehicle.remove(),r.vehicle=null):r.vehicle&&(r.vehicle.removed||Math.hypot(r.vehicle.pos.x-r.x,r.vehicle.pos.z-r.z)>20)&&(r.vehicle.spot=null,r.vehicle=null)}let s=0;for(let r=x.vehicles.length-1;r>=0;r--){let o=x.vehicles[r];if(o.driver==="player")continue;let a=Math.hypot(o.pos.x-t.x,o.pos.z-t.z),l=o.ai;l&&l.mode==="traffic"&&s++;let c=null;l&&!o.dead&&(l.mode==="traffic"?c=b1(o,n):l.mode==="police"||l.mode==="roadblock"?c=qR(o,n):l.mode==="race"&&(c=$R(o,n))),(a<400||o.mission||l&&l.mode==="race")&&o.update(n,c),(a>(o.dead?120:330)||l&&l.mode==="roadblock"&&a>260)&&!o.mission&&!o.spot&&o!==x.plane&&!(l&&l.mode==="race")?l&&l.mode==="police"&&x.wanted>0&&a<500||o.remove():o.dead&&o.deadTime>60&&a>60&&!o.mission&&o.remove()}wg-=n,wg<=0&&s<_1&&(wg=.7,Yc(t.x,t.z,120,300,R1())),iA(n)}var Mo=0,v1=0,Ag=0,Cg=0,tA=n=>n.ai&&(n.ai.mode==="police"||n.ai.mode==="roadblock")&&!n.dead,Ig=class{constructor(e,t){this.parts=Kf(),this.root=this.parts.root,this.root.userData.entity=this,this.pos=new I(e,70,t),this.vel=new I,this.heading=0,this.hp=700,this.dead=!1,this.shootCD=2,this.leave=0,this.spin=0,x.scene.add(this.root),x.helis.push(this)}damage(e,t){this.dead||(this.hp-=e,this.hp<=0&&(this.dead=!0,this.fallV=0,t==="player"&&bi(3),A1("\xA1Derribaste el helic\xF3ptero!")))}update(e){let t=x.player,i=t.getPos();if(this.parts.rotor.rotation.y+=e*28,this.dead){this.fallV+=18*e,this.pos.y-=this.fallV*e,this.spin+=e*4,this.root.rotation.y+=this.spin*e*3,Math.random()<.6&&C1(this.pos),this.pos.y<=$t(this.pos.x,this.pos.z)+1&&(Na(this.pos.clone(),"player",1.6),this.remove()),this.root.position.copy(this.pos);return}x.wanted<4||t.dead?this.leave+=e:this.leave=0;let s,r,o=34;if(this.leave>0){if(s=this.pos.x+300,r=this.pos.z+300,o=120,this.leave>25){this.remove();return}}else{let b=x.time*.35;s=i.x+Math.cos(b)*28,r=i.z+Math.sin(b)*28,o=Math.max(o,$t(i.x,i.z)+30)}let a=s-this.pos.x,l=o-this.pos.y,c=r-this.pos.z,h=42;this.vel.x+=nt(a*.8-this.vel.x,-14,14)*e,this.vel.z+=nt(c*.8-this.vel.z,-14,14)*e;let u=Math.hypot(this.vel.x,this.vel.z);u>h&&(this.vel.x*=h/u,this.vel.z*=h/u),this.vel.y=nt(l,-8,8),this.pos.addScaledVector(this.vel,e);let f=Math.atan2(i.x-this.pos.x,i.z-this.pos.z);this.heading=on(this.heading+on(f-this.heading)*Math.min(1,e*2)),this.root.position.copy(this.pos),this.root.rotation.set(0,this.heading,0);let d=Math.sin(this.heading),m=Math.cos(this.heading),_=this.vel.x*d+this.vel.z*m,g=this.vel.x*-m+this.vel.z*d;this.parts.body.rotation.set(nt(_*.012,-.35,.35),0,nt(-g*.012,-.35,.35));let p=this.parts.beam;p.material.opacity=x.night>.4?.1:0,p.material.opacity>0&&(p.lookAt(i.x,i.y,i.z),p.rotateX(Math.PI/2));let v=Math.hypot(i.x-this.pos.x,i.z-this.pos.z);if(this.shootCD-=e,this.leave===0&&v<95&&this.shootCD<=0&&!t.dead){this.shootCD=he(.35,.7);let b=new I(this.pos.x,this.pos.y-1,this.pos.z),y=t.vehicle&&t.vehicle.speed>25,S=Math.random()<(y?.1:.2);Tr(b,new I(i.x+(S?0:he(-3,3)),i.y+1,i.z+(S?0:he(-3,3)))),ke("smg",mi(b.x,b.y,b.z,220)*.8),S&&(t.vehicle?t.vehicle.damage(40,"police"):t.damage(9,"police"))}}remove(){x.scene.remove(this.root);let e=x.helis.indexOf(this);e>=0&&x.helis.splice(e,1),this.removed=!0}},A1=()=>{},C1=()=>{};function P1(n,e){A1=n,C1=e}function nA(n){let e=n.vehicle;if(!e||e.isBoat||e.isPlane||e.speed<10)return!1;let t=e.vel.x/e.speed,i=e.vel.z/e.speed,s=Math.abs(t)>Math.abs(i),r=Wt.reduce((h,u)=>Math.abs(u-(s?e.pos.z:e.pos.x))<Math.abs(h-(s?e.pos.z:e.pos.x))?u:h,Wt[0]);if(Math.abs(r-(s?e.pos.z:e.pos.x))>9)return!1;let o=150,a=s?e.pos.x+Math.sign(t)*o:r,l=s?r:e.pos.z+Math.sign(i)*o;for(let h of Wt)s&&Math.abs(a-h)<14&&(a+=Math.sign(t)*18),!s&&Math.abs(l-h)<14&&(l+=Math.sign(i)*18);if(a<Ln-5||a>ai+5||l<Ln-5||l>ai+5)return!1;let c=[];for(let h of[-3.6,3.6]){let u=s?a:r+h,f=s?r+h:l,d=new Hi(x.wanted>=4?"policeSuv":"police",u,f,s?h>0?0:Math.PI:h>0?Math.PI/2:-Math.PI/2);d.ai={mode:"roadblock",shootCD:he(.5,1.5),stuck:0,rev:0},c.push(d)}for(let h of[-1,1]){let u=s?a-Math.sign(t)*3:r+h*6.5,f=s?r+h*6.5:l-Math.sign(i)*3,d=new Ri(u,f,{type:"cop"});d.state="enemy",d.alert=!0,d.m.gun.visible=!0}return!0}function iA(n){let e=x.player,t=e.getPos(),i=x.vehicles.filter(tA);for(let f=x.helis.length-1;f>=0;f--)x.helis[f].update(n);v1+=n;let s=x.wanted>0,r=Math.floor(v1*6)%2;$f.emissiveIntensity=s?r?3:.1:0,Zf.emissiveIntensity=s?r?.1:3:0;let o=1e9;for(let f of i)o=Math.min(o,Math.hypot(f.pos.x-t.x,f.pos.z-t.z));for(let f of x.helis)f.dead||(o=Math.min(o,Math.hypot(f.pos.x-t.x,f.pos.z-t.z)*1.5));if(c_(s?nt(1-o/150,0,1):0,x.time),x.wanted<=0||e.dead){Mo=0;return}let a=!1;for(let f of i)if(Math.hypot(f.pos.x-t.x,f.pos.z-t.z)<110&&rd(f.pos.x,f.pos.z,t.x,t.z,2)){a=!0;break}for(let f of x.peds)f.type==="cop"&&!f.dead&&f.pos.distanceTo(t)<70&&(a=!0);for(let f of x.helis)!f.dead&&f.leave===0&&Math.hypot(f.pos.x-t.x,f.pos.z-t.z)<140&&(a=!0);a?(x.lostTimer=0,x.lastSeen={x:t.x,z:t.z}):x.lostTimer+=n,x.lostTimer>12+x.wanted*5&&(x.wanted--,x.crime=zc[x.wanted],x.lostTimer=0);let l=[0,2,3,5,7,9][x.wanted];ka-=n;let c=e.vehicle&&e.vehicle.isBoat;if(i.filter(f=>f.ai.mode==="police"&&!f.isBoat).length<l&&ka<=0&&!c&&(ka=2,Yc(t.x,t.z,100,220,x.wanted>=4&&Math.random()<.5?"policeSuv":"police","police")||(ka=.4)),c&&ka<=0&&i.filter(f=>f.isBoat).length<Math.min(3,x.wanted)){ka=4;let f=Math.random()*Math.PI*2,d=Math.max(Nr+20,t.x+Math.cos(f)*140),m=t.z+Math.sin(f)*140,_=new Hi("lancha",d,m,Math.atan2(t.x-d,t.z-m),{color:736657});_.ai={mode:"police",shootCD:he(1,2),stuck:0,rev:0}}if(Ag-=n,x.wanted>=3&&Ag<=0&&e.vehicle&&!c&&(Ag=nA(e)?28:3),Cg-=n,x.wanted>=4&&x.helis.filter(f=>!f.dead&&f.leave===0).length<(x.wanted>=5?2:1)&&Cg<=0){Cg=20;let f=Math.random()*Math.PI*2;new Ig(t.x+Math.cos(f)*250,t.z+Math.sin(f)*250)}if(!e.vehicle){for(let f of i)if(!(f.isBoat||f.ai.deployed||f.speed>2)&&!(Math.hypot(f.pos.x-t.x,f.pos.z-t.z)>40)&&(f.ai.deployed=!0,!(x.peds.filter(d=>d.type==="cop"&&!d.dead).length>10)))for(let d of[-1,1]){let m=Math.sin(f.heading),_=Math.cos(f.heading),g=new Ri(f.pos.x+_*d*2,f.pos.z-m*d*2,{type:"cop"});g.state="enemy",g.alert=!0,g.m.gun.visible=!0}}for(let f of i){let d=Math.hypot(f.pos.x-t.x,f.pos.z-t.z);if(f.ai.shootCD-=n,x.wanted>=2&&d<50&&f.ai.shootCD<=0&&rd(f.pos.x,f.pos.z,t.x,t.z,1.5)){f.ai.shootCD=he(.5,1)*(x.wanted>=4?.55:1);let m=new I(f.pos.x,f.pos.y+1.3,f.pos.z);fo(m);let _=e.vehicle&&e.vehicle.speed>22,g=Math.random()<(_?.14:.28)*(1+x.wanted*.08);Tr(m,new I(t.x+(g?0:he(-2,2)),t.y+1.2,t.z+(g?0:he(-2,2)))),ke(x.wanted>=4?"rifle":"shot",mi(m.x,m.y,m.z)*.7),g&&(e.vehicle?e.vehicle.damage(28+x.wanted*4,"police"):e.damage(5+x.wanted,"police"))}}let h=!1;if(e.vehicle)for(let f of i)!f.isBoat&&Math.hypot(f.pos.x-t.x,f.pos.z-t.z)<7&&f.speed<4&&(h=!0);for(let f of x.peds)f.type==="cop"&&!f.dead&&f.pos.distanceTo(t)<2.5&&(h=!0);let u=!e.vehicle||e.vehicle.speed<1.5;h&&u?Mo+=n:Mo=Math.max(0,Mo-n),Mo>2.2&&(Mo=0,x.busted=!0),x.bustProgress=Mo/2.2}var an={x0:-682,x1:-462,z0:372,z1:682,gateZ:468,cx:-572,cz:527},Ki=16,jc={},wd=null;function So(n,e){(jc[n]||(jc[n]=[])).push(e.index?e.toNonIndexed():e)}function zt(n,e,t,i,s,r,o,a=0,l=!0){let c=new Ae(s,r,o);a&&c.rotateY(a),c.translate(e,t+r/2,i);let h=c.attributes.uv,u=c.attributes.position,f=c.attributes.normal;for(let d=0;d<h.count;d++){let m=Math.abs(f.getX(d));Math.abs(f.getY(d))>.5?h.setXY(d,u.getX(d)/4,u.getZ(d)/4):m>.5?h.setXY(d,u.getZ(d)/4,u.getY(d)/4):h.setXY(d,u.getX(d)/4,u.getY(d)/4)}So(n,c),l&&ri(e-s/2,i-o/2,e+s/2,i+o/2,t+r)}function Ba(n,e,t,i,s,r,o,a=14,l=!0){let c=new ot(s,r,o,a);c.translate(e,t+o/2,i),So(n,c),l&&gi(e,i,Math.max(s,r),t+o)}function sA(){let n=Jt(256,256,(c,h,u)=>{bn(c,h,u,"#a9a69c",.12,4e3),c.strokeStyle="rgba(0,0,0,.18)",c.lineWidth=2;for(let f=0;f<u;f+=64)c.beginPath(),c.moveTo(0,f),c.lineTo(h,f),c.stroke();for(let f=0;f<h;f+=128)c.beginPath(),c.moveTo(f,0),c.lineTo(f,u),c.stroke()}),e=Jt(256,256,(c,h,u)=>{bn(c,h,u,"#5d6440",.1,3e3),c.fillStyle="rgba(0,0,0,.12)";for(let f=0;f<h;f+=32)c.fillRect(f,0,3,u)}),t=Jt(256,256,(c,h,u)=>bn(c,h,u,"#4a4c4f",.16,9e3)),i=Jt(256,256,(c,h,u)=>bn(c,h,u,"#9b8a67",.22,12e3)),s=Jt(256,256,(c,h,u)=>{c.fillStyle="#56603b",c.fillRect(0,0,h,u);let f=["#3d4429","#7a7350","#2d3220"];for(let d=0;d<60;d++)c.fillStyle=f[d%3],c.beginPath(),c.ellipse(Math.random()*h,Math.random()*u,10+Math.random()*24,6+Math.random()*14,Math.random()*3,0,7),c.fill()}),r=Jt(128,32,(c,h,u)=>{for(let f=0;f<h;f+=32)c.fillStyle="#d31f1f",c.fillRect(f,0,16,u),c.fillStyle="#f2f2f2",c.fillRect(f+16,0,16,u)}),o=Jt(256,256,(c,h,u)=>{c.fillStyle="#4a4c4f",c.fillRect(0,0,h,u),c.strokeStyle="#f2f2f2",c.lineWidth=10,c.beginPath(),c.arc(128,128,110,0,7),c.stroke(),c.fillStyle="#f2f2f2",c.fillRect(78,60,22,136),c.fillRect(156,60,22,136),c.fillRect(78,117,100,22)},!1),a=Jt(64,64,(c,h,u)=>{bn(c,h,u,"#b9a77c",.25,600),c.fillStyle="rgba(0,0,0,.25)",c.fillRect(0,30,h,3)}),l=c=>new Te({roughness:.9,...c});wd={concrete:l({map:n}),olive:l({map:e,roughness:.75,metalness:.2,side:tn}),tarmac:l({map:t}),dirt:l({map:i,roughness:1}),camo:l({map:s}),metal:l({color:9278102,roughness:.45,metalness:.8}),dark:l({color:2764079,roughness:.7,metalness:.4}),stripes:l({map:r,roughness:.6}),heli:l({map:o}),sand:l({map:a,roughness:1}),wire:l({color:5593694,roughness:.5,metalness:.9}),glass:new Te({color:1845811,roughness:.1,metalness:.8,emissive:3359795,emissiveIntensity:0}),red:l({color:11149858,emissive:16719904,emissiveIntensity:.9}),fuel:l({color:14211280,roughness:.5,metalness:.6})}}function rA(){for(let n in jc){let e=Gt(jc[n]),t=new q(e,wd[n]);t.castShadow=n!=="tarmac"&&n!=="dirt"&&n!=="heli",t.receiveShadow=!0,t.matrixAutoUpdate=!1,t.updateMatrix(),x.scene.add(t),x.buildingMeshes.push(t)}jc={}}function Zc(n,e,t,i){let s=Math.hypot(t-n,i-e),r=Math.abs(t-n)>Math.abs(i-e),o=(n+t)/2,a=(e+i)/2;r?zt("concrete",o,0,a,s,3.2,.6):zt("concrete",o,0,a,.6,3.2,s);for(let l=0;l<=s;l+=4){let c=r?Math.min(n,t)+l:n,h=r?e:Math.min(e,i)+l;zt("wire",c,3.2,h,.08,.7,.08,0,!1)}for(let l of[3.5,3.8])r?zt("wire",o,l,a,s,.03,.03,0,!1):zt("wire",o,l,a,.03,.03,s,0,!1)}function oA(n,e){for(let[t,i]of[[-1.6,-1.6],[1.6,-1.6],[-1.6,1.6],[1.6,1.6]])zt("dark",n+t,0,e+i,.3,8,.3,0,!1);ri(n-1.8,e-1.8,n+1.8,e+1.8,8),zt("olive",n,8,e,4.4,.3,4.4,0,!1);for(let[t,i,s,r]of[[0,-2.1,4.4,.15],[0,2.1,4.4,.15],[-2.1,0,.15,4.4],[2.1,0,.15,4.4]])zt("olive",n+t,8.3,e+i,s,1.1,r,0,!1);for(let[t,i]of[[-2,-2],[2,-2],[-2,2],[2,2]])zt("dark",n+t,8.3,e+i,.14,2.4,.14,0,!1);zt("olive",n,10.7,e,5.2,.25,5.2,0,!1),Ba("dark",n+1.9,10.9,e+1.9,.18,.22,.35,8,!1)}function I1(n,e,t,i){let s=t/2,r=new ot(s,s,i,24,1,!0,0,Math.PI);r.rotateZ(Math.PI/2),r.scale(1,.6,1),r.translate(n,5,e);let o=r.attributes.uv;for(let l=0;l<o.count;l++)o.setXY(l,o.getX(l)*t/3,o.getY(l)*i/4);So("olive",r);let a=new Jr((()=>{let l=new Kn;return l.moveTo(-s,0),l.lineTo(-s,5),l.absellipse(0,5,s,s*.6,Math.PI,0,!0),l.lineTo(s,0),l.closePath(),l})(),16);a.rotateY(-Math.PI/2),a.translate(n-i/2,0,e),So("olive",a),zt("olive",n,0,e-s+.2,i,5,.4),zt("olive",n,0,e+s-.2,i,5,.4),ri(n-i/2-.3,e-s,n-i/2+.3,e+s,12),zt("tarmac",n+4,.02,e,i+8,.06,t-2,0,!1),zt("red",n+i/2-.2,5+s*.6-.6,e,.2,.25,3,0,!1)}function aA(n,e,t,i){zt("olive",n,0,e,t,4.2,i);let s=new Ae(t+1,.5,i+1.4);s.translate(n,4.4,e),So("dark",s);for(let r=-t/2+3;r<t/2-2;r+=4.5)zt("glass",n+r,1.6,e+i/2+.02,1.6,1.1,.06,0,!1),zt("glass",n+r,1.6,e-i/2-.02,1.6,1.1,.06,0,!1);zt("dark",n-t/2+2,0,e+i/2+.03,1.4,2.4,.06,0,!1)}function Dg(n,e,t,i,s){for(let r=i;r<s;r+=.32/t)for(let o=0;o<3;o++){let a=new as(.22,.45,3,6);a.rotateZ(Math.PI/2),a.scale(1,.75,1),a.rotateY(-r+o%2*.12),a.translate(n+Math.cos(r)*t,.2+o*.3,e+Math.sin(r)*t),So("sand",a)}}function Ng(n,e){for(let i=0;i<3;i++)for(let s=0;s<2;s++)zt("camo",n+i*(1.3+.1),0,e+s*(1.3+.1),1.3,1.3,1.3);zt("camo",n+1.3*.6,1.3,e+.6,1.3,1.3,1.3)}function Ug(n,e,t){let i=Math.sin(t),s=Math.cos(t),r=(l,c,h,u,f,d="olive")=>zt(d,n+i*l,c,e+s*l,h,u,f,t,!1);r(2.6,.9,2.4,1.9,2),r(-1.2,1.1,2.5,.25,5.2,"dark"),r(-1.2,1.35,2.5,2.3,5.2,"camo");for(let l of[2.3,-.6,-2.6])for(let c of[-1,1]){let h=new ot(.55,.55,.4,14);h.rotateZ(Math.PI/2),h.translate(c*1.1,.55,l),h.rotateY(t),h.translate(n,0,e),So("dark",h)}let o=Math.abs(i)>.5?4.2:1.3,a=Math.abs(i)>.5?1.3:4.2;ri(n-o,e-a,n+o,e+a,3.6)}var Ur=[],Ha=null,Ga=null,lA=[];function L1(){sA();let{x0:n,x1:e,z0:t,z1:i,gateZ:s}=an;zt("dirt",(n+e)/2,.035,(t+i)/2,e-n,.06,i-t,0,!1),zt("tarmac",(n+e)/2+30,.06,s,e-n-60,.06,18,0,!1),zt("tarmac",-540,.06,527,18,.06,i-t-30,0,!1),zt("tarmac",-456,.06,s,14,.06,18,0,!1),Zc(n,t,e,t),Zc(n,i,e,i),Zc(n,t,n,i),Zc(e,t,e,s-Ki/2),Zc(e,s+Ki/2,e,i);for(let h of[-1,1])zt("concrete",e,0,s+h*(Ki/2+.6),1.6,4.2,1.2);zt("concrete",e-5,0,s-Ki/2-4,3.4,2.8,3.4),zt("glass",e-3.28,1.2,s-Ki/2-4,.06,1.1,2.6,0,!1),zt("dark",e-5,2.8,s-Ki/2-4,4.2,.25,4.2,0,!1),Ha=new Tt,Ha.position.set(e+.4,1,s-Ki/2+.4);let r=new q(new Ae(.18,.18,Ki-1),wd.stripes);r.position.z=(Ki-1)/2,r.castShadow=!0,Ha.add(r),x.scene.add(Ha),Pn("BASE MILITAR COSTA ESTE",e+.4,5.6,s,15,2.2,Math.PI/2,"#2f3a1e","#f2e8c8",.35),Pn("ZONA RESTRINGIDA \xB7 NO PASAR",e+.35,2.1,s+Ki/2+6,7,1.1,Math.PI/2,"#c8102e","#ffffff",.5),Pn("ZONA RESTRINGIDA \xB7 NO PASAR",e+.35,2.1,s-Ki/2-9,7,1.1,Math.PI/2,"#c8102e","#ffffff",.5),Dg(e-9,s+Ki/2+4,2.4,-1.2,1.6);for(let[h,u]of[[n+6,t+6],[e-6,t+6],[n+6,i-6],[e-6,i-6],[e-6,s+18]])oA(h,u),Ur.push({x:h+3.2,z:u+(u<500?3.2:-3.2),look:Math.atan2(an.cx-h,an.cz-u)+Math.PI});zt("concrete",-496,0,420,34,9,20),zt("dark",-496,9,420,35,.6,21,0,!1);for(let h=-14;h<=14;h+=4)for(let u of[1.5,5.2])zt("glass",-496+h,u,430.04,2.4,1.8,.06,0,!1);zt("glass",-496,0,430.05,3.2,2.6,.06,0,!1),Pn("CUARTEL GENERAL",-496,7.5,430.15,12,1.4,0,"#2f3a1e","#f2e8c8",.3),Ba("metal",-480,0,440,.12,.14,14,8);let o=new q(new Gn(3.6,2.2,8,1),new Te({map:Jt(128,80,h=>{h.fillStyle="#2f5d3a",h.fillRect(0,0,128,80),h.fillStyle="#f2e8c8",h.fillRect(0,34,128,12),h.fillStyle="#d4a017",h.beginPath();for(let u=0;u<10;u++){let f=u/10*Math.PI*2-Math.PI/2,d=u%2?9:20;h.lineTo(64+Math.cos(f)*d,40+Math.sin(f)*d)}h.fill()},!1),side:tn,roughness:.9}));o.position.set(-478.2,12.6,440),o.rotation.y=Math.PI/2,x.scene.add(o),an.flag=o,Ur.push({x:-490,z:434,look:0},{x:-502,z:434,look:0});for(let h of[395,412,452])aA(-570,h,46,11);Ur.push({x:-545,z:432,look:Math.PI/2}),I1(-622,500,30,44),I1(-622,580,30,44),Pn("HANGAR 1",-599.8,12,500,8,1.4,Math.PI/2,"#2f3a1e","#f2e8c8",.3),Pn("HANGAR 2",-599.8,12,580,8,1.4,Math.PI/2,"#2f3a1e","#f2e8c8",.3),ji.push({x:-612,z:494,h:Math.PI/2,spec:"tanque"},{x:-612,z:507,h:Math.PI/2,spec:"tanque"},{x:-612,z:574,h:Math.PI/2,spec:"tanque"},{x:-618,z:588,h:Math.PI/2,spec:"jeep"},{x:-478,z:404,h:Math.PI,spec:"jeep"},{x:-484,z:404,h:Math.PI,spec:"jeep"},{x:-520,z:470,h:Math.PI/2,spec:"jeep"}),Ur.push({x:-596,z:488,look:Math.PI/2},{x:-596,z:568,look:Math.PI/2},{x:-594,z:520,look:Math.PI/2}),Ug(-520,640,0),Ug(-505,640,0),Ug(-490,640,.2),zt("heli",-500,.08,560,22,.06,22,0,!1);for(let h=0;h<6.28;h+=.5){let u=new q(new _i(.15,6,4),wd.red);u.position.set(-500+Math.cos(h)*11.5,.2,560+Math.sin(h)*11.5),x.scene.add(u)}let a=Kf();a.root.traverse(h=>{h.isMesh&&h.material&&h.material.color&&h.material.color.getHex()!==1118481&&(h.material=h.material.clone(),h.material.color.setHex(4936480))}),a.root.position.set(-500,0,560),a.root.rotation.y=.6,x.scene.add(a.root),an.heli=a,gi(-500,560,3.2,4),Ur.push({x:-488,z:548,look:0},{x:-512,z:572,look:Math.PI}),Ba("concrete",-655,0,655,3,3.4,3),Ba("metal",-655,3,655,.35,.4,5,8),Ga=new Tt,Ga.position.set(-655,8.2,655);let l=new q(new _i(3.4,20,10,0,Math.PI*2,0,.9),new Te({color:14606046,roughness:.4,metalness:.5,side:tn}));l.rotation.x=-Math.PI/2+.5,l.position.z=.6,l.castShadow=!0,Ga.add(l),x.scene.add(Ga);for(let[h,u]of[[-660,395],[-660,412],[-646,395]])Ba("fuel",h,0,u,5,5,7,20),Ba("dark",h,7,u,5.1,5.1,.3,20,!1);Ng(-640,440),Ng(-470,600),Ng(-560,620),Dg(-500,560,14,2.4,3.6),Dg(-560,500,3,0,4.5),Ur.push({x:-560,z:500,look:Math.PI/2},{x:-540,z:620,look:Math.PI/2},{x:-640,z:620,look:0},{x:-540,z:400,look:0}),zt("concrete",-540,0,530,14,3.6,10),zt("dark",-533.02,0,530,.06,2.6,3,0,!1),Pn("ARSENAL",-532.9,3,530,4,.9,Math.PI/2,"#2f3a1e","#f2e8c8",.3),an.armory={x:-530.5,z:530,cool:0};for(let h=0;h<6;h++)lA.push(new I(n+20+h*38,4.5,t+1),new I(n+20+h*38,4.5,i-1));rA();let c=new q(new ot(.9,.9,1.4,20,1,!0),new un({color:7143276,transparent:!0,opacity:.35,side:tn,depthWrite:!1}));c.position.set(an.armory.x,.7,an.armory.z),x.scene.add(c),an.armory.mk=c}var cA=(n,e,t=0)=>n>an.x0-t&&n<an.x1+t&&e>an.z0-t&&e<an.z1+t,zg=0,Ed=0,Og=0,Fg=0;function hA(n,e){let t=Math.hypot(e.x-an.cx,e.z-an.cz)<240;Og-=n;for(let i of Ur){let s=i.ped;s&&!s.removed&&Math.hypot(e.x-s.pos.x,e.z-s.pos.z)>320&&(s.remove(),i.ped=null)}if(t&&Og<=0){Og=.4;for(let i of Ur){if(i.ped&&!i.ped.removed&&!(i.ped.dead&&i.ped.deadTime>90))continue;i.ped&&i.ped.dead&&!i.ped.removed&&i.ped.remove();let s=Math.hypot(e.x-i.x,e.z-i.z);if(s<35||s>300)continue;let r=new Ri(i.x,i.z,{type:"soldier",hp:140});r.post=i,r.heading=i.look,i.ped=r;break}}}function D1(n){let e=x.player,t=e.getPos(),i=cA(t.x,t.z,-1);hA(n,t),i&&!e.dead?(x.baseAlert||(x.baseAlert=!0,Ed=0,Q.big("ZONA RESTRINGIDA","#ff4d4d",2.5,"Los soldados te van a disparar"),ke("alarm",.8),x.wanted<3&&On(3)),Ed=0):x.baseAlert&&(Ed+=n,(Ed>25||e.dead)&&(x.baseAlert=!1)),zg-=n,!i&&zg<=0&&Math.abs(t.x-(an.x1+8))<10&&Math.abs(t.z-an.gateZ)<14&&(zg=8,Q.say('<b style="color:#ff4d4d">Base militar.</b> Si entras, el ej\xE9rcito te ataca. Adentro hay tanques, jeeps y un arsenal.',5));let s=x.vehicles.some(o=>Math.abs(o.pos.x-an.x1)<12&&Math.abs(o.pos.z-an.gateZ)<12)||e.vehicle&&Math.abs(t.x-an.x1)<14&&Math.abs(t.z-an.gateZ)<12;if(Fg+=((s||x.baseAlert?1:0)-Fg)*Math.min(1,n*3),Ha&&(Ha.rotation.x=-Fg*1.45),Ga&&(Ga.rotation.y+=n*.8),an.flag){let o=an.flag.geometry.attributes.position;for(let a=0;a<o.count;a++){let l=o.getX(a);o.setZ(a,Math.sin(x.time*4+l*1.7)*.18*(l+1.8))}o.needsUpdate=!0}let r=an.armory;if(r){let o=x.time>=r.cool;r.mk.visible=o,o&&!e.vehicle&&Math.hypot(t.x-r.x,t.z-r.z)<1.6&&(r.cool=x.time+180,e.give(4,240),e.give(2,300),e.give(3,40),e.armor=100,ke("pickup",1),Q.big("ARSENAL","#7ee081",2.5,"Rifle, subfusil, escopeta, munici\xF3n y chaleco"))}dA(n)}var Td=[],uA=new _i(.22,8,6),fA=new un({color:16765578});function N1(n){if((n.cannonCD||0)>x.time)return;n.cannonCD=x.time+1.6;let e=n.heading+(n.turretYaw||0),t=n.barrelPitch||0,i=new I(Math.sin(e)*Math.cos(t),Math.sin(t),Math.cos(e)*Math.cos(t)),s=new I(n.pos.x,n.pos.y+2.05,n.pos.z).addScaledVector(i,6.2),r=new q(uA,fA);r.position.copy(s),x.scene.add(r),Td.push({m:r,vel:i.multiplyScalar(150),owner:n,life:3}),id(s,6,.12);for(let o=0;o<4;o++)Pc(s.clone().addScaledVector(i,-.01*o),.5,1.6);Ra({x:n.pos.x,y:n.pos.y+.3,z:n.pos.z},10),ke("shotgun",1),ke("explosion",.35),x.shake=Math.max(x.shake||0,.6),n.vel.x-=Math.sin(e)*1.5,n.vel.z-=Math.cos(e)*1.5,x.noises.push({x:n.pos.x,z:n.pos.z,r:90,t:x.time})}function dA(n){for(let e=Td.length-1;e>=0;e--){let t=Td[e],i=t.m.position;t.vel.y-=6*n,t.life-=n;let s=4,r=t.vel.clone().multiplyScalar(n/s),o=t.life<=0;for(let a=0;a<s&&!o;a++){i.add(r),(i.y<=$t(i.x,i.z)+.05||Zi(i.x,i.z,i.y))&&(o=!0);for(let l of x.vehicles)l!==t.owner&&!l.dead&&Math.hypot(l.pos.x-i.x,l.pos.z-i.z)<2.6&&i.y<l.pos.y+3&&(o=!0);for(let l of x.helis||[])!l.dead&&l.pos.distanceTo(i)<4&&(o=!0,l.damage&&l.damage(800,"player"));for(let l of x.peds)!l.dead&&Math.hypot(l.pos.x-i.x,l.pos.z-i.z)<1.2&&i.y<l.pos.y+2&&(o=!0)}o&&(Na(i.clone(),"player",1.25),x.scene.remove(t.m),Td.splice(e,1))}}var Rn=(n,e,t)=>new I(n,e,t),pA=n=>n*n*(3-2*n),Va=[{d:5,hour:17.3,focus:[470,40],cam:[Rn(560,60,-120),Rn(600,32,60)],look:[Rn(430,10,0),Rn(420,8,120)],text:"Una isla donde el sol nunca se apaga\u2026"},{d:4.5,hour:16.4,focus:[468,150],beachStage:[130,180],cam:[Rn(486,1.6,120),Rn(486,1.4,150)],look:[Rn(462,1,140),Rn(462,1,175)],text:"\u2026y todo el mundo vino a gozar."},{d:4.5,hour:17.7,focus:[150,-60],car:!0,text:"Pero en la calle\u2026"},{d:4,hour:21.5,focus:[-20,4],cam:[Rn(-75,3,-30),Rn(-62,6,30)],look:[Rn(-10,6,4),Rn(-10,5,4)],text:"\u2026todo se juega por el dinero."},{d:4,hour:23.2,focus:[345,96],cam:[Rn(380,2,70),Rn(372,3,118)],look:[Rn(340,5,96),Rn(340,5,96)],text:"Bancos. Joyer\xEDas. Discotecas."},{d:5.5,hour:17.4,focus:[452,60],hero:!0,name:!0},{d:4.5,hour:19.2,focus:[150,50],cam:[Rn(320,140,260),Rn(260,120,200)],look:[Rn(100,0,0),Rn(90,0,-20)],title:!0}],kg=Va.reduce((n,e)=>n+e.d,0),Ai,Jc,Rd,Ad,bo,Xt=null;function mA(){let n=document.createElement("style");n.textContent=`
  #trailer{position:fixed;inset:0;z-index:30;pointer-events:auto;cursor:pointer;display:none}
  #trailer.on{display:block}
  #trailer .bar{position:absolute;left:0;right:0;height:11vh;background:#000}
  #trailer .bar.t{top:0}#trailer .bar.b{bottom:0}
  #trailer .cap{position:absolute;left:0;right:0;bottom:14vh;text-align:center;font:italic 700 clamp(18px,3.2vw,40px)/1.2 Georgia,serif;color:#fff;text-shadow:0 2px 12px #000;opacity:0;transition:opacity .6s}
  #trailer .name{position:absolute;left:7vw;bottom:16vh;color:#fff;opacity:0;transition:opacity .7s, transform .7s;transform:translateX(-30px)}
  #trailer .name b{display:block;font:900 clamp(30px,6vw,78px)/0.95 Impact,'Arial Black',sans-serif;letter-spacing:2px;text-shadow:3px 3px 0 #000}
  #trailer .name i{display:inline-block;margin-top:6px;padding:3px 12px;background:#ffd34d;color:#111;font:900 clamp(14px,2vw,24px) 'Arial Black',sans-serif;font-style:normal}
  #trailer .name.on{opacity:1;transform:none}
  #trailer .title{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;opacity:0;transition:opacity .8s;text-align:center}
  #trailer .title b{font:900 clamp(44px,10vw,130px)/0.9 Impact,'Arial Black',sans-serif;color:#ffd34d;-webkit-text-stroke:3px #000;text-shadow:5px 5px 0 #000}
  #trailer .title span{font:900 clamp(18px,3vw,38px) 'Arial Black',sans-serif;color:#3fe0d0;text-shadow:3px 3px 0 #000;letter-spacing:6px}
  #trailer .title small{margin-top:18px;font:700 clamp(13px,1.6vw,20px) sans-serif;color:#fff;text-shadow:0 2px 6px #000}
  #trailer .fade{position:absolute;inset:0;background:#000;opacity:1;transition:opacity .5s;pointer-events:none}
  #trailer .skip{position:absolute;right:18px;top:calc(11vh + 12px);color:#fff;font:700 14px sans-serif;background:#0008;padding:6px 12px;border-radius:14px;border:1px solid #fff5}`,document.head.appendChild(n),Ai=document.createElement("div"),Ai.id="trailer",Ai.innerHTML=`<div class="bar t"></div><div class="bar b"></div><div class="cap"></div>
    <div class="name"><b>MARCOS REYES</b><i>\xABEL TIGUERE\xBB</i></div>
    <div class="title"><b>PUNTA CANA</b><span>CALLE Y PLAYA</span><small>Juega solo o con tus amigos</small></div>
    <div class="fade"></div><div class="skip"></div>`,document.body.appendChild(Ai),Jc=Ai.querySelector(".cap"),Rd=Ai.querySelector(".name"),Ad=Ai.querySelector(".title"),bo=Ai.querySelector(".fade"),Ai.querySelector(".skip").textContent=x.touch?"Toca para saltar \u25B8":"Cualquier tecla para saltar \u25B8";let e=t=>{Xt&&Xt.t>.6&&(t.preventDefault(),U1())};Ai.addEventListener("pointerdown",e),addEventListener("keydown",t=>{Xt&&e(t)})}x.trailerStep=(n,e)=>{for(let t=0;t<e;t++)Hg(n)};function Bg(n){Ai||mA();let e=x.player;Xt={t:0,shot:-1,onDone:n,stopMusic:d_(kg+1),saved:{pos:e.pos.clone(),heading:e.heading,hour:x.hour,visible:e.root.visible}},Ai.classList.add("on"),bo.style.opacity=1,Ai.querySelector(".skip").textContent=x.touch?"Toca para saltar \u25B8":"Cualquier tecla para saltar \u25B8",x.inTrailer=!0}function U1(){if(!Xt)return;let n=Xt;Xt=null,n.stopMusic(),n.car&&n.car.remove();let e=x.player;e.pos.copy(n.saved.pos),e.heading=n.saved.heading,e.root.visible=n.saved.visible,x.hour=n.saved.hour,e.root.position.set(e.pos.x,e.pos.y+.03,e.pos.z),e.root.rotation.set(0,e.heading,0),x.camera.fov=62,x.camera.updateProjectionMatrix(),Ai.classList.remove("on"),Jc.style.opacity=0,Rd.classList.remove("on"),Ad.style.opacity=0,x.inTrailer=!1,e.updateCamera(.016),n.onDone&&n.onDone()}function gA(n){let e=Va[n],t=x.player;Xt.shot=n,Xt.st=0,x.hour=e.hour,t.pos.set(e.focus[0],0,e.focus[1]),t.root.visible=!!e.hero;for(let i=0;i<24;i++)$c(.15);Jc.style.opacity=0,Rd.classList.remove("on"),Ad.style.opacity=0,e.text&&setTimeout(()=>{Xt&&Xt.shot===n&&(Jc.textContent=e.text,Jc.style.opacity=1)},350),e.name&&setTimeout(()=>{Xt&&Xt.shot===n&&Rd.classList.add("on")},1200),e.title&&setTimeout(()=>{Xt&&Xt.shot===n&&(Ad.style.opacity=1)},500),Xt.car&&(Xt.car.remove(),Xt.car=null),e.beachStage&&T1(e.beachStage),e.car&&(Xt.car=new Hi("lambora",150+3.5,-180,0,{color:16765773}),Xt.car.driver="player"),x.camera.fov=e.hero?40:55,x.camera.updateProjectionMatrix(),bo.style.transition="none",bo.style.opacity=1,requestAnimationFrame(()=>{bo.style.transition="opacity .5s",bo.style.opacity=0})}function Hg(n){if(!Xt)return;Xt.t+=n;let e=0,t=0;for(;t<Va.length-1&&Xt.t>e+Va[t].d;)e+=Va[t].d,t++;if(Xt.t>=kg){U1();return}t!==Xt.shot&&gA(t);let i=Va[t],s=(Xt.t-e)/i.d,r=pA(s);x.time+=n,$c(n);let o=x.camera,a=x.player;if(i.car){let l=Xt.car;l.pos.z+=38*n,l.wheelSpin+=38*n/.34,l.vel.set(0,0,38),l.sync(),a.pos.set(l.pos.x,0,l.pos.z);let c=1-r;o.position.set(l.pos.x+4.5+c*3,.9+r*1.5,l.pos.z-9+r*13),o.lookAt(l.pos.x,l.pos.y+.7,l.pos.z+1)}else if(i.hero){let h=-Math.PI/2+.35;a.pos.set(452,0,60),a.heading=h,a.root.position.set(452,.03,60),a.root.rotation.set(0,h,0),Zs(a.m,0,0,!1),a.m.armL.rotation.x=-.15,a.m.armR.rotation.x=-.15,a.m.torso.rotation.y=Math.sin(Xt.t*1.4)*.05;let u=h-.6+r*.9,f=2.8-r*1.3;o.position.set(452+Math.sin(u)*f,1.45+r*.2,60+Math.cos(u)*f),o.lookAt(452,1.4+r*.25,60)}else{o.position.lerpVectors(i.cam[0],i.cam[1],r);let l=new I().lerpVectors(i.look[0],i.look[1],r);o.lookAt(l)}Xt.t>kg-.6&&(bo.style.opacity=1)}var xA=new ot(1,1,1,32,1,!0),Gi=class{constructor(e,t,i=1.6,s=16765773,r=3){this.x=e,this.z=t,this.r=i,this.mesh=new q(xA,new un({color:s,transparent:!0,opacity:.4,side:tn,depthWrite:!1,blending:Qn})),this.mesh.scale.set(i,r,i),this.mesh.position.set(e,$t(e,t)+r/2,t),x.scene.add(this.mesh)}inside(e,t=0){return Math.hypot(e.x-this.x,e.z-this.z)<this.r+t}update(e){this.mesh.material.opacity=.3+Math.sin(e*4)*.12,this.mesh.rotation.y=e}remove(){x.scene.remove(this.mesh),this.mesh.material.dispose()}},Gg=class{constructor(e,t,i,s,r=12){this.x=e,this.y=t,this.z=i,this.r=r,this.mesh=new q(new Mi(r,.7,10,40),new un({color:16765773,transparent:!0,opacity:.85})),this.mesh.position.set(e,t,i),this.mesh.rotation.y=s,x.scene.add(this.mesh)}setActive(e){this.mesh.material.color.setHex(e?16765773:4172287),this.mesh.material.opacity=e?.9:.35}remove(){x.scene.remove(this.mesh),this.mesh.geometry.dispose(),this.mesh.material.dispose()}},xs=()=>x.player,Kc=(n,e)=>Math.hypot(n.x-e.x,n.z-e.z);function Qc(n,e,t,i,s){let r=new Hi(n,e,t,i,{color:s});return r.mission=!0,r}var Eo=[{title:"Llegada a B\xE1varo",start:{x:175,z:115},reward:5e3,begin(n){Q.say("<b>T\xEDo Ram\xF3n:</b> \xA1Klk, sobrino! Bienvenido a Punta Cana. Aqu\xED se vive bien, pero hay que moverse.",5),Q.say("<b>T\xEDo Ram\xF3n:</b> Te dej\xE9 un Ferrino Rosso en el concesionario Supercarros. B\xFAscalo y ll\xE9valo a la Marina de Cap Cana.",6),n.car=Qc("ferrino",125,-76,Math.PI/2),n.step=0},update(n,e){let t=xs();if(n.car.dead)return{fail:"\xA1Destruiste el Ferrino!"};if(n.step===0)Q.objective("Ve al <b>concesionario</b> y s\xFAbete al <b>Ferrino Rosso</b>"),x.objectivePos={x:n.car.pos.x,z:n.car.pos.z},t.vehicle===n.car&&(n.step=1,n.time=150,n.mk=new Gi(vt.marina.x,vt.marina.z,6),Q.say("<b>T\xEDo Ram\xF3n:</b> \xA1Ese motor ruge! Tienes poco tiempo, el comprador est\xE1 esperando en la marina.",5));else{if(n.time-=e,Q.timer(n.time),n.mk.update(x.time),n.time<=0)return{fail:"Se acab\xF3 el tiempo"};if(t.vehicle!==n.car)Q.objective("Vuelve al <b>Ferrino</b>"),x.objectivePos={x:n.car.pos.x,z:n.car.pos.z};else if(Q.objective("Lleva el Ferrino a la <b>Marina de Cap Cana</b> sin romperlo"),x.objectivePos={x:vt.marina.x,z:vt.marina.z},n.mk.inside(n.car.pos,1)&&n.car.speed<8)return{ok:!0,extra:n.car.hp<n.car.maxHp*.5?"El carro lleg\xF3 golpeado\u2026":"\xA1Lleg\xF3 impecable!"}}},end(n){n.mk&&n.mk.remove(),n.car&&!n.ok&&(n.car.mission=!1),n.car&&(n.car.mission=!1)}},{title:"Los Cuervos",start:{x:-462,z:210},reward:8e3,begin(n){Q.say("<b>T\xEDo Ram\xF3n:</b> Una banda, Los Cuervos, le est\xE1 cobrando \u201Cpeaje\u201D a los turistas en los almacenes del oeste.",5),Q.say("<b>T\xEDo Ram\xF3n:</b> Toma este subfusil. S\xE1calos de ah\xED. Cuidado, que ellos tambi\xE9n disparan.",5),xs().give(2,150),xs().give(1,48),Q.big("SUBFUSIL","#7fd8ff",2.5,"Rueda del rat\xF3n o 1-5 para cambiar de arma"),n.gang=[[-570,195],[-565,212],[-580,216],[-552,200],[-575,172],[-545,228],[-590,240]].map(([e,t])=>new Ri(e,t,{type:"gang",mission:!0,hp:90}))},update(n){let e=n.gang.filter(i=>!i.dead).length;if(Q.objective(`Elimina a <b>Los Cuervos</b> (${e} restantes)`),e===0)return{ok:!0};let t=n.gang.find(i=>!i.dead);x.objectivePos=Kc(xs().getPos(),vt.gang)>80?{x:vt.gang.x,z:vt.gang.z}:t?{x:t.pos.x,z:t.pos.z}:null},end(n){for(let e of n.gang||[])e.mission=!1,e.dead||e.remove()}},{title:"Vuelo Panor\xE1mico",start:{x:-380,z:-475},reward:15e3,begin(n){Q.say("<b>Capitana Mena:</b> El aeropuerto quiere un video a\xE9reo de la costa. S\xFAbete a la avioneta y pasa por todos los aros.",6),Q.say("<b>Controles de vuelo:</b> W/S motor \xB7 \u2191/\u2193 subir/bajar la nariz \xB7 A/D inclinar \xB7 Q/E tim\xF3n \xB7 Espacio frenos",7),(!x.plane||x.plane.dead||x.plane.removed)&&Xg(),n.step=0;let e=[[-60,35,-600],[180,55,-560],[400,70,-420],[470,60,-120],[470,50,180],[420,45,450],[180,70,520],[-200,90,320],[-450,75,-60],[-560,45,-420]];n.rings=e.map((t,i)=>{let s=e[i+1]||[-370,0,-600],r=e[i-1]||[-640,0,-600],o=Math.atan2(s[0]-r[0],s[2]-r[2]);return new Gg(t[0],t[1],t[2],o)}),n.idx=0,n.rings.forEach((t,i)=>t.setActive(i===0))},update(n){let e=xs(),t=x.plane;if(!t||t.dead)return{fail:"La avioneta se estrell\xF3"};if(n.step===0)Q.objective("S\xFAbete a la <b>avioneta</b> en la pista"),x.objectivePos={x:t.pos.x,z:t.pos.z},e.vehicle===t&&(n.step=1,Q.say("<b>Capitana Mena:</b> Acelera con W por la pista y cuando pases de ~90 km/h sube la nariz con \u2191.",6));else if(n.step===1){if(e.vehicle!==t){Q.objective("Vuelve a la <b>avioneta</b>"),x.objectivePos={x:t.pos.x,z:t.pos.z};return}let i=n.rings[n.idx];Q.objective(`Pasa por los <b>aros</b> (${n.idx}/${n.rings.length})`),x.objectivePos={x:i.x,z:i.z},Math.hypot(t.pos.x-i.x,t.pos.y+1.2-i.y,t.pos.z-i.z)<i.r+2&&(ke("pickup"),i.remove(),n.idx++,n.idx>=n.rings.length?(n.step=2,Q.say("<b>Capitana Mena:</b> \xA1Tremendas tomas! Ahora aterriza en la pista con cuidado.",5)):n.rings[n.idx].setActive(!0))}else if(Q.objective("Aterriza en la <b>pista</b> y detente"),x.objectivePos={x:-370,z:-600},t.onGround&&t.airSpeed<5&&t.pos.x>Kt.x0&&t.pos.x<Kt.x1&&t.pos.z>Kt.z0-10&&t.pos.z<Kt.z1+10)return{ok:!0}},end(n){for(let e of n.rings||[])e.remove()},blips(n){return n.rings?n.rings.slice(n.idx,n.idx+1).map(e=>({x:e.x,z:e.z,c:"#ffd34d",s:6,edge:!0})):[]}},{title:"Carrera de la Costa",start:{x:366,z:300},reward:2e4,begin(n){Q.say("<b>Yeimy:</b> \xBFT\xFA eres el sobrino de Ram\xF3n? Dicen que manejas duro. Te presto mi Lambora. G\xE1nales a estos dos y es tuyo el premio.",6),n.car=Qc("lambora",353.5,290,Math.PI);let e=[[350,100],[350,-100],[350,-300],[350,-450],[150,-450],[-50,-450],[-50,-250],[-50,-50],[-50,150],[150,150],[350,150],[350,280]].map(([t,i])=>({x:t,z:i}));n.cps=e,n.cp=0,n.rivals=[["ferrino",346.5,292,16734751],["aston",346.5,306,1710618]].map(([t,i,s,r],o)=>{let a=Qc(t,i,s,Math.PI,r);return a.ai={mode:"race",cps:e,cp:0,skill:o===0?.78:.72,finished:!1},a}),n.step=0,n.place=1},update(n,e){let t=xs();if(n.car.dead)return{fail:"Destruiste el Lambora"};if(n.step===0){Q.objective("S\xFAbete al <b>Lambora Toro</b>"),x.objectivePos={x:n.car.pos.x,z:n.car.pos.z},x.freeze=!0,t.vehicle===n.car&&(n.step=1,n.count=3.99);return}if(n.step===1){n.count-=e,Q.big(n.count>1?String(Math.floor(n.count)):"\xA1YA!","#ffd34d",.6),n.count<=1&&(n.step=2,x.freeze=!1,n.mks=null,ke("pickup"));return}t.vehicle!==n.car&&(Q.objective("\xA1Vuelve al Lambora!"),x.objectivePos={x:n.car.pos.x,z:n.car.pos.z});let i=n.cps[n.cp];if((!n.mk||n.mk.idx!==n.cp)&&(n.mk&&n.mk.remove(),n.mk=new Gi(i.x,i.z,9,16765773,6),n.mk.idx=n.cp),n.mk.update(x.time),t.vehicle===n.car&&(Q.objective(`Carrera \xB7 punto de control <b>${n.cp+1}/${n.cps.length}</b>`),x.objectivePos={x:i.x,z:i.z},Kc(n.car.pos,i)<14&&(n.cp++,ke("pickup",.7),n.cp>=n.cps.length))){let r=n.rivals.filter(o=>o.ai.finished).length;return r===0?{ok:!0}:{fail:`Llegaste de ${r+1}\xBA lugar`}}let s=1;for(let r of n.rivals){if(r.ai.finished){s++;continue}let o=r.ai.cp,a=Kc(r.pos,n.cps[Math.min(o,n.cps.length-1)]),l=Kc(n.car.pos,i);(o>n.cp||o===n.cp&&a<l)&&s++}if(Q.race(`POSICI\xD3N ${s}/3`),n.rivals.every(r=>r.ai.finished))return{fail:"Llegaste de \xFAltimo"}},end(n){x.freeze=!1,Q.race(""),n.mk&&n.mk.remove();for(let e of n.rivals||[])e.mission=!1,e.ai=null;n.car&&(n.car.mission=!1)},blips(n){return n.rivals?n.rivals.filter(e=>!e.dead).map(e=>({x:e.pos.x,z:e.pos.z,c:"#ff8800",s:4})):[]}},{title:"El Golpe del Casino",start:{x:368,z:-175},reward:5e4,begin(n){Q.say("<b>T\xEDo Ram\xF3n:</b> Esta es la grande. El Casino Caribe guarda la plata de la temporada alta.",5),Q.say("<b>T\xEDo Ram\xF3n:</b> P\xE1rate en la puerta hasta que saquemos el dinero, despu\xE9s corre a la casa. La polic\xEDa va a llegar r\xE1pido.",6),n.mk=new Gi(vt.casino.x,vt.casino.z,2.2,7143276),n.step=0,n.t=0},update(n,e){let t=xs();if(n.step===0)n.mk.update(x.time),Q.objective("Qu\xE9date en la <b>puerta del casino</b> mientras sacan el dinero"),x.objectivePos={x:vt.casino.x,z:vt.casino.z},!t.vehicle&&n.mk.inside(t.pos)?(n.t+=e,Q.progress(n.t/10),Math.floor(n.t*2)!==Math.floor((n.t-e)*2)&&ke("cash",.5)):Q.progress(n.t/10),n.t>=10&&(Q.progress(null),n.mk.remove(),n.step=1,On(4),Q.big("\xA1ALARMA!","#ff4444",2.5),n.mk=new Gi(vt.save.x,vt.save.z,3,4172287),Q.say("<b>T\xEDo Ram\xF3n:</b> \xA1Tenemos el dinero! \xA1Corre a la casa, r\xE1pido!",4));else if(n.mk.update(x.time),Q.objective("Escapa a la <b>casa de seguridad</b>"),x.objectivePos={x:vt.save.x,z:vt.save.z},n.mk.inside(t.getPos(),2))return On(0),{ok:!0}},end(n){Q.progress(null),n.mk&&n.mk.remove()}},{title:"La B\xF3veda del Este",start:{x:-20,z:30},reward:6e4,allowRob:"banco",begin(n){Q.say("<b>T\xEDo Ram\xF3n:</b> El Banco del Este recibe hoy el dinero de todos los hoteles. Entra, llena la bolsa y no te dejes agarrar.",6),Q.say("<b>T\xEDo Ram\xF3n:</b> Despu\xE9s ve a la marina. Te dejo una lancha: por mar no te pueden seguir los carros.",6),n.step=0,n.t0=x.lastRob?x.lastRob.time:-1},update(n){let e=xs(),t=In.find(i=>i.id==="banco");if(n.step===0){let i=x.robbing&&x.robbing();Q.objective(i?"":`Entra al <b>Banco del Este</b>, asalta la ventanilla (${x.touch?"bot\xF3n ROBAR":"tecla G"}, con un arma) y vac\xEDa la b\xF3veda`),i||(x.objectivePos={x:t.x,z:t.z}),x.time<t.cool&&!(x.lastRob&&x.lastRob.id==="banco"&&x.lastRob.time>n.t0)&&(t.cool=0),x.lastRob&&x.lastRob.id==="banco"&&x.lastRob.time>n.t0&&(n.step=1,On(5),n.boat=Qc("lancha",522,540,Math.PI/2,1118481),Q.say("<b>T\xEDo Ram\xF3n:</b> \xA1Tienes la plata! Toda la polic\xEDa va para all\xE1. \xA1Corre a la lancha en la marina!",5))}else if(n.step===1){if(n.boat.dead)return{fail:"Destruyeron la lancha"};Q.objective("Llega a la <b>lancha</b> en la marina"),x.objectivePos={x:n.boat.pos.x,z:n.boat.pos.z},e.vehicle===n.boat&&(n.step=2,n.mk=new Gi(780,300,14,4172287,6),n.mk.mesh.position.y=1,Q.say("<b>T\xEDo Ram\xF3n:</b> Ahora mar adentro, al barco de pesca. All\xE1 nadie te va a buscar.",5))}else{if(n.boat.dead)return{fail:"Destruyeron la lancha"};if(n.mk.update(x.time),e.vehicle!==n.boat){Q.objective("Vuelve a la <b>lancha</b>"),x.objectivePos={x:n.boat.pos.x,z:n.boat.pos.z};return}if(Q.objective("Llega al <b>barco de pesca</b> mar adentro"),x.objectivePos={x:780,z:300},n.mk.inside(n.boat.pos,2))return On(0),{ok:!0,extra:"\xA1El bot\xEDn est\xE1 a salvo!"}}},end(n){n.mk&&n.mk.remove(),n.boat&&(n.boat.mission=!1)},blips(n){return n.step===2?[{x:780,z:300,c:"#3fa9ff",s:7,edge:!0}]:[]}},{title:"Cacer\xEDa del Cuervo",start:{x:160.5,z:40},reward:35e3,begin(n){Q.say("<b>Yeimy:</b> El jefe de Los Cuervos, \u201CEl Pinto\u201D, anda por la ciudad en un Mustango negro. Viene a vengarse.",6),Q.say("<b>Yeimy:</b> S\xE1calo de la calle: destruye su carro antes de que se escape. \xC9l y su gente disparan.",6);let e=xs().getPos();n.car=Yc(e.x,e.z,90,200,"mustango","traffic"),n.car||(n.car=Qc("mustango",153.5,-40,0,1118481)),n.car.mission=!0,n.car.ai&&(n.car.ai.panic=1e9),n.car.hp=n.car.maxHp=2400,n.time=200,n.shoot=2},update(n,e){let t=xs(),i=n.car;if(i.dead)return{ok:!0,extra:"El Pinto no va a molestar m\xE1s"};if(i.removed)return{fail:"El Pinto se escap\xF3"};if(n.time-=e,Q.timer(n.time),n.time<=0)return{fail:"El Pinto se escap\xF3"};let s=t.getPos(),r=Kc(s,i.pos);if(Q.objective(`Destruye el <b>Mustango de El Pinto</b> \xB7 ${Math.round(i.hp/i.maxHp*100)}%`),x.objectivePos={x:i.pos.x,z:i.pos.z},r>420)return{fail:"El Pinto se escap\xF3"};if(n.shoot-=e,r<40&&n.shoot<=0){n.shoot=.8;let o=Math.random()<(t.vehicle&&t.vehicle.speed>20?.15:.3);ke("smg",.6),o&&(t.vehicle?t.vehicle.damage(30,"enemy"):t.damage(7,"gang"))}},end(n){Q.timer(null),n.car&&(n.car.mission=!1,n.car.ai&&(n.car.ai.panic=5))},blips(n){return n.car&&!n.car.dead?[{x:n.car.pos.x,z:n.car.pos.z,c:"#ff3030",s:6,edge:!0}]:[]}},{title:"Prueba de Fuego",start:{x:360.5,z:-100},reward:1e5,begin(n){Q.say("<b>T\xEDo Ram\xF3n:</b> \xDAltima prueba, sobrino. Toda la polic\xEDa de Punta Cana te va a buscar: cinco estrellas.",6),Q.say("<b>T\xEDo Ram\xF3n:</b> Aguanta vivo 90 segundos y despu\xE9s pi\xE9rdelos. Si lo logras, la ciudad es tuya.",6),On(5),n.t=90,n.step=0},update(n,e){if(n.step===0)n.t-=e,Q.timer(n.t),x.wanted<5&&On(5),Q.objective("\xA1Sobrevive con <b>5 estrellas</b>!"),n.t<=0&&(n.step=1,Q.timer(null),Q.say("<b>T\xEDo Ram\xF3n:</b> \xA1Aguantaste! Ahora pi\xE9rdete de la polic\xEDa.",5));else if(Q.objective("Pierde a la <b>polic\xEDa</b>"),x.wanted===0)return{ok:!0,extra:"Eres una leyenda de Punta Cana"}},end(){Q.timer(null)}}];function Xg(){x.plane&&!x.plane.removed&&x.plane.remove(),x.plane=new Hi("plane",vt.plane.x,vt.plane.z,vt.plane.h)}var Qi=null,Vg=null,Wg=null,eh=0;function z1(){x.refreshStart=()=>Cd(),Vg=new Gi(vt.shop.x,vt.shop.z,1.4,16732240),Wg=new Gi(vt.save.x,vt.save.z,1.4,4172287),Xg(),Cd()}function Cd(){if(Qi&&(Qi.remove(),Qi=null),x.nextMissionPos=null,x.progress<Eo.length&&!x.mission){let n=Eo[x.progress].start;Qi=new Gi(n.x,n.z,1.8,16765773,4),x.nextMissionPos={x:n.x,z:n.z}}}function qg(n){let e=x.mission;e&&(e.def.end(e),x.mission=null,x.objectivePos=null,Q.objective(""),Q.timer(null),Q.clearSay(),Q.big("MISI\xD3N FALLIDA","#ff4d4d",4,n||""),ke("fail"),Cd())}function O1(n){let e=xs();if(Vg.update(x.time),Wg.update(x.time),Qi&&Qi.update(x.time),x.plane&&x.plane.dead&&x.plane.deadTime>15&&!(x.mission&&x.mission.def===Eo[2])){let s=e.getPos();Math.hypot(s.x-vt.plane.x,s.z-vt.plane.z)>150&&Xg()}if(eh-=n,!e.vehicle&&!e.dead&&(Vg.inside(e.pos)&&!x.uiOpen&&eh<=0&&(x.openShop(),eh=3),Wg.inside(e.pos)&&eh<=0&&!x.mission&&(eh=6,x.save(),e.hp=100,Q.big("PARTIDA GUARDADA","#3fa9ff",2,"Salud restaurada"))),!x.mission){if(x.objectivePos=null,Qi&&!e.dead&&Qi.inside(e.getPos(),e.vehicle?1.5:0)&&x.wanted===0){let s=Eo[x.progress];Qi.remove(),Qi=null,x.nextMissionPos=null;let r={def:s};x.mission=r,Q.big(s.title.toUpperCase(),"#ffd34d",3,`Misi\xF3n ${x.progress+1} de ${Eo.length}`),s.begin(r),r.blips=s.blips?()=>s.blips(r):null}else Qi&&Qi.inside(e.getPos(),2)&&x.wanted>0&&Q.hint("Pierde a la polic\xEDa antes de empezar una misi\xF3n");return}let t=x.mission,i=t.def.update(t,n);i&&i.fail?qg(i.fail):i&&i.ok&&(t.ok=!0,t.def.end(t),x.mission=null,x.objectivePos=null,Q.objective(""),Q.timer(null),x.money+=t.def.reward,Q.big("\xA1MISI\xD3N COMPLETADA!","#ffd34d",5,`+${mn(t.def.reward)}${i.extra?" \xB7 "+i.extra:""}`),ke("mission"),x.progress++,x.progress>=Eo.length&&setTimeout(()=>Q.big("\xA1HISTORIA COMPLETADA!","#7CFC00",6,"Punta Cana es tuya. Sigue explorando libremente."),5500),x.save(),Cd())}var Yg=Eo.length;var xi=null,vA=300,yA=110,_A=170;function F1(){for(let n of In)n.cool=0,n.peds=[],n.robPos&&(n.marker=new Gi(n.robPos[0],n.robPos[1],.9,7143276,1.1)),n.vault&&(n.vaultMk=new Gi(n.vault.drillPos[0],n.vault.drillPos[1],1.1,16739133,1.1),n.vaultMk.mesh.visible=!1);x.robbing=()=>xi,x.robSites=In}function To(n,e,t,i={}){let s=new Ri(n[0],n[1],{type:t,mission:!0,hp:t==="cop"?110:void 0});return s.state="idle",s.alert=!1,s.heading=e,s.root.position.set(n[0],.03,n[1]),s.root.rotation.y=e,s.m.gun.visible=t!=="civ",Object.assign(s,i),s}function MA(n){let e=[];if(n.clerkPos&&e.push(To(n.clerkPos,n.clerkH,"civ",{clerk:!0})),n.guardPos&&e.push(To(n.guardPos,n.guardH,"cop",{guard:!0})),n.tellers)for(let t of n.tellers)e.push(To(t.p,t.h,"civ",{clerk:!0}));if(n.guards)for(let t of n.guards)e.push(To(t.p,t.h,"cop",{guard:!0}));if(n.bartender&&e.push(To(n.bartender.p,n.bartender.h,"civ",{clerk:!0})),n.bouncers)for(let t of n.bouncers)e.push(To(t.p,t.h,"gang",{guard:!0}));if(n.dancers)for(let t of n.dancers)e.push(To(t.p,t.h,"civ",{dance:!0}));n.peds=e}function SA(n){for(let e of n.peds)e.removed||e.remove();n.peds=[]}function bA(n){if(SA(n),n.vault){let e=n.vault;e.open=e.target=0,e.pivot.rotation.y=e.base,e.col.h=3.5}if(n.loot)for(let e of n.loot)e.taken=!1,e.g.visible=!0;if(n.cases)for(let e of n.cases)e.broken=!1,e.glass.visible=!0,e.loot.visible=!0;n.type==="safe"&&Wm(!1),n.dirty=!1}function $g(n){for(let e of n.peds)!e.dead&&e.guard&&(e.state="enemy",e.alert=!0,e.m.gun.visible=!0)}function EA(n){for(let e of n.peds)!e.clerk||e.dead||e.state!=="idle"||(e.m.armL.rotation.x=e.m.armR.rotation.x=-2.9,e.m.foreL.rotation.x=e.m.foreR.rotation.x=-.3)}function k1(n){for(let e of n.peds)e.dance&&!e.dead&&e.startFlee(x.player.pos)}function Zg(){return!En[x.player.weapon].melee}function TA(n){if(!Zg()){Q.hint("Necesitas un arma de fuego para robar (compra una en la armer\xEDa)");return}xi={s:n,t:0,out:0,stage:0,cash:Math.round(he(n.cash[0],n.cash[1])/10)*10,got:0,alarmT:0,fx:0},n.dirty=!0,ke("reload",.8),$g(n),k1(n),n.type==="bank"?(On(Math.max(x.wanted,3)),xi.stage=1,xi.alarmT=8,Q.big("\xA1ATRACO AL BANCO!","#ff4444",2.5,"Ve a la b\xF3veda y taladra la puerta"),n.vaultMk.mesh.visible=!0):n.type==="safe"?(On(Math.max(x.wanted,2)),Wm(!0),xi.alarmT=4,Q.big("\xA1LA CAJA FUERTE!","#ff4444",2,"\xC1brela antes de que lleguen los de seguridad")):(On(Math.max(x.wanted,n.guard?2:1)),Q.big("\xA1ATRACO!","#ff4444",2,"Qu\xE9date en el local mientras llenan la bolsa \xB7 ap\xFAntale al cajero para que se apure"))}function wo(n,e){let t=xi;xi=null,Q.progress(null),Q.objective("");let i=t.s;if(i.vaultMk&&(i.vaultMk.mesh.visible=!1),n)i.type!=="bank"&&i.type!=="jewel"&&(x.money+=t.cash,t.got=t.cash),On(Math.max(x.wanted,i.stars)),Q.big(`+${mn(t.got)}`,"#7ee081",3,e||`Robaste ${i.name}. \xA1Huye!`),ke("cash",1),i.cool=x.time+vA,x.lastRob={id:i.id,time:x.time,cash:t.got};else{let s=0;(i.type==="store"||i.type==="safe")&&(s=Math.round(t.cash*Math.min(1,t.t/i.time)*.5/10)*10),s>0?(x.money+=s,Q.big("ATRACO INTERRUMPIDO","#ff9f1c",2.5,`Solo agarraste ${mn(s)}`)):t.got>0?Q.big("TE FUISTE CON LO QUE PUDISTE","#ff9f1c",2.5,`${mn(t.got)}`):Q.big("ATRACO FALLIDO","#ff4d4d",2.5,e||"Te alejaste demasiado"),i.cool=x.time+60}}var Pd=(n,e,t)=>e&&Math.hypot(n.x-e[0],n.z-e[1])<t;function B1(n){let e=x.player;if(!e.aiming||!n||n.dead)return!1;let t=n.pos.x-e.pos.x,i=n.pos.z-e.pos.z;return Math.hypot(t,i)<11&&Math.abs(on(Math.atan2(t,i)-e.camYaw))<.22}function H1(n){let e=x.player,t=e.getPos();x.nearRob=null;let i=e.vehicle?null:Ks(t.x,t.z);for(let r of In){let o=Math.hypot(t.x-r.x,t.z-r.z),a=x.time>=r.cool;if(r.marker&&(r.marker.mesh.visible=a&&!xi&&o<60,r.marker.mesh.visible&&r.marker.update(x.time)),r.vaultMk&&r.vaultMk.mesh.visible&&r.vaultMk.update(x.time),!(xi&&xi.s===r)){if(o>_A&&(r.peds.length||r.dirty)&&a?bA(r):o<yA&&!r.peds.length&&a&&!r.dirty&&MA(r),r.peds.length&&i===r.interior){for(let l of x.noises)if(x.time-l.t<.3&&Ks(l.x,l.z)===r.interior){$g(r),k1(r),r.dirty=!0;break}}for(let l of r.peds)l.guard&&l.alert&&l.state==="idle"&&!l.dead&&(l.state="enemy")}}if(xi){wA(xi,n,i);return}if(e.vehicle||e.dead)return;let s=x.mission;for(let r of In){if(x.time<r.cool||i!==r.interior||!r.interior)continue;let o=s&&s.def.allowRob!==r.id;if(r.type==="jewel"){let u=r.cases.find(f=>!f.broken&&Pd(e.pos,[f.x,f.z],1.5));if(!u)return;if(o){Q.hint("Termina la misi\xF3n antes de robar");return}x.nearRob=r,Q.hint(x.touch?"Toca ROBAR \xB7 romper vitrina":"G \xB7 Romper vitrina"),gn("KeyG")&&G1(r,u);return}let a=r.peds.find(u=>u.clerk),l=Pd(e.pos,r.robPos,1.6),c=r.type==="store"&&B1(a)&&a.state==="idle";if(!l&&!c)continue;if(o){Q.hint("Termina la misi\xF3n antes de robar");return}x.nearRob=r;let h=r.type==="bank"?"Asaltar el banco":r.type==="safe"?"Abrir la caja fuerte":`Robar ${r.name}`;Q.hint(x.touch?`Toca ROBAR \xB7 ${h}`:`G \xB7 ${h}`),(gn("KeyG")||c&&Zg())&&TA(r);return}}function G1(n,e){if(!Zg()&&En[x.player.weapon].id!=="fists")return;e.broken=!0,e.glass.visible=!1,e.loot.visible=!1,ke("glass",1),As({x:e.x,y:1.2,z:e.z},14);let t=Math.round(he(n.cash[0],n.cash[1])/10)*10;x.money+=t,xi||(xi={s:n,t:0,out:0,stage:0,cash:0,got:0,alarmT:6,fx:0},n.dirty=!0,$g(n),On(Math.max(x.wanted,2)),Q.big("\xA1SON\xD3 LA ALARMA!","#ff4444",2,"Rompe todas las vitrinas que puedas y vete")),xi.got+=t,Q.big(`+${mn(t)}`,"#7ee081",1.2),n.cases.every(i=>i.broken)&&wo(!0,"\xA1Vaciaste la joyer\xEDa! Ahora pi\xE9rdete")}function wA(n,e,t){let i=x.player,s=n.s;if(i.dead){wo(!1,"Te tumbaron");return}let r=t===s.interior;if(EA(s),n.alarmT>0&&(n.alarmT-=e,n.fx-=e,n.fx<=0&&(n.fx=.5,ke("alarm",.5))),s.type==="jewel"){let l=s.cases.filter(c=>!c.broken).length;if(r){n.out=0,Q.objective(`Rompe las vitrinas (${s.cases.length-l}/${s.cases.length}) \xB7 ${mn(n.got)}`);let c=s.cases.find(h=>!h.broken&&Pd(i.pos,[h.x,h.z],1.5));c&&(x.nearRob=s,Q.hint(x.touch?"Toca ROBAR \xB7 romper vitrina":"G \xB7 Romper vitrina"),gn("KeyG")&&G1(s,c))}else n.out+=e,n.out>1.5&&wo(!0,`Te llevaste ${s.cases.length-l} vitrinas. \xA1Huye!`);return}if(s.type==="bank"){let l=s.vault;if(n.stage===1)!i.vehicle&&Pd(i.pos,l.drillPos,1.4)?(n.t+=e,n.fx-=e,n.fx<=0&&(n.fx=.13,ke("drill",.7),As({x:l.sparkPos[0],y:1.6+Math.sin(x.time*9)*.3,z:l.sparkPos[1]},4)),Q.objective(`Taladrando la b\xF3veda\u2026 ${Math.round(n.t/s.time*100)}%`)):Q.objective(r?"Ve a la <b>puerta de la b\xF3veda</b> y taladra":"\xA1Vuelve al <b>banco</b>!"),Q.progress(Math.min(1,n.t/s.time)),n.t>=s.time&&(n.stage=2,l.target=1,s.vaultMk.mesh.visible=!1,Q.progress(null),ke("vault",1),On(Math.max(x.wanted,4)),x.shake=.6,Q.big("\xA1B\xD3VEDA ABIERTA!","#ffd34d",2.5,"Agarra el dinero y escapa"));else if(n.stage===2){let c=Math.round(n.cash/s.loot.length/10)*10;if(l.open>.5)for(let u of s.loot)u.taken||Math.hypot(i.pos.x-u.x,i.pos.z-u.z)>1.3||i.vehicle||(u.taken=!0,u.g.visible=!1,x.money+=c,n.got+=c,ke("cash",.9),Q.big(`+${mn(c)}`,"#7ee081",1));let h=s.loot.filter(u=>u.taken).length;if(Q.objective(h<s.loot.length?`Agarra el dinero (${h}/${s.loot.length}) \xB7 ${mn(n.got)} \xB7 despu\xE9s escapa`:`\xA1Bolsa llena! ${mn(n.got)} \xB7 <b>sal del banco</b>`),!r&&n.got>0){wo(!0,"\xA1Robaste el banco! Ahora pi\xE9rdete de la polic\xEDa");return}}r||Math.hypot(i.getPos().x-s.x,i.getPos().z-s.z)>70&&wo(!1,"Abandonaste el golpe");return}let o=s.peds.find(l=>l.clerk),a=s.type==="store"&&B1(o);if(r){n.out=0;let l=n.t;n.t+=e*(a?1.7:1),Math.floor(n.t*1.5)!==Math.floor(l*1.5)&&ke(s.type==="safe"?"click":"cash",.35),Q.objective(`${s.type==="safe"?"Abriendo la caja fuerte":"Robando <b>"+s.name+"</b>"} \xB7 ${mn(Math.round(n.cash*Math.min(1,n.t/s.time)))}${a?" \xB7 <b>\xA1ap\xFArate!</b>":""}`),x.touch&&Q.hint("")}else n.out+=e,Q.objective(`\xA1Vuelve a <b>${s.name}</b>! (${Math.max(0,4-n.out).toFixed(1)} s)`);Q.progress(Math.min(1,n.t/s.time)),n.t>=s.time?wo(!0):n.out>4&&wo(!1)}var V1=new I,Id=class{constructor(){this.m=Sr({shirt:2072201,pants:15326400,skin:9262372,hair:1118481,cap:16777215,female:!1,shades:!0,chain:!0,shoe:16777215}),this.root=this.m.root,this.root.userData.entity=this,this.pos=new I(vt.spawn.x,0,vt.spawn.z),this.heading=vt.spawn.h,this.vy=0,this.onGround=!0,this.hp=100,this.armor=0,this.dead=!1,this.vehicle=null,this.camYaw=this.heading,this.camPitch=-.18,this.camIdle=0,this.owned=[!0,!0,!1,!1,!1],this.clip=[0,12,0,0,0],this.ammo=[0,48,0,0,0],this.weapon=1,this.cool=0,this.reload=0,this.phase=0,this.aiming=!1,this.moving=!1,this.camPos=new I,this.hurtT=0,this.guns=e_();for(let e in this.guns)this.m.foreR.add(this.guns[e].mesh);this.swapT=0,x.scene.add(this.root)}getPos(){return this.vehicle?this.vehicle.pos:this.pos}damage(e,t){if(!(this.dead||x.godMode)){if(this.armor>0){let i=Math.min(this.armor,e*.7);this.armor-=i,e-=i}this.hp-=e,Q.hurt(),this.hp<=0&&(this.hp=0,this.dead=!0)}}nearestVehicle(){let e=null,t=6;for(let i of x.vehicles){if(i.dead)continue;let s=Math.hypot(i.pos.x-this.pos.x,i.pos.z-this.pos.z)-(i.isPlane?1.5:0);s<t&&Math.abs(i.pos.y-this.pos.y)<3&&(t=s,e=i)}return e}enterVehicle(e){if(e.ai&&(e.ai.mode==="traffic"||e.ai.mode==="police"||e.ai.mode==="race")){if(e.ai.mode==="race")return;x.spawnFleeingDriver&&x.spawnFleeingDriver(e,e.ai.mode==="police"),e.ai.mode==="police"&&bi(3),e.ai=null}else e.spec.police&&bi(2);this.vehicle=e,e.driver="player",this.root.visible=!1,ke("door",.8),this.camIdle=0}exitVehicle(){let e=this.vehicle;if(!e)return;if(e.isBoat){if(e.pos.x>Ye.x0-2&&e.pos.x<Ye.x1+2&&Math.abs(e.pos.z-Ye.z)<Ye.hw+5)this.pos.set(nt(e.pos.x,Ye.x0+2,Ye.x1-3),.8,Ye.z+Math.sign(e.pos.z-Ye.z||1)*(Ye.hw-1));else if(e.pos.x<Nr+14||e.dead){let o=Nr-16;this.pos.set(o,$t(o,e.pos.z),nt(e.pos.z,ps.minZ,ps.maxZ))}else{Q.hint("Ac\xE9rcate al muelle o a la orilla para bajarte");return}this.vy=0,this.heading=e.heading,e.driver=null,this.vehicle=null,this.root.visible=!0,e.parts.rider&&(e.parts.rider.visible=!1),ke("door",.6),mo(!1,0);return}let t=Math.sin(e.heading),i=Math.cos(e.heading),s=e.isPlane?3.2:e.spec.W/2+.9;this.pos.set(e.pos.x+i*s,e.pos.y,e.pos.z-t*s),fs(this.pos,.4,this.pos.y+.5);for(let r of _o(e)){let o=this.pos.x-r.x,a=this.pos.z-r.z,l=Math.hypot(o,a);l<r.r+.5&&(this.pos.x=r.x+o/(l||1)*(r.r+.6),this.pos.z=r.z+a/(l||1)*(r.r+.6))}this.vy=0,e.isPlane&&!e.onGround?(this.vy=0,this.pos.y=e.pos.y):this.pos.y=$t(this.pos.x,this.pos.z),this.heading=e.heading,e.driver=null,this.vehicle=null,this.root.visible=!0,ke("door",.8),mo(!1,0)}update(e){if(this.dead)return;this.hurtT-=e;let t=.0023;if(ut.dx||ut.dy?this.camIdle=0:this.camIdle+=e,this.camYaw=on(this.camYaw-ut.dx*t),this.camPitch=nt(this.camPitch-ut.dy*t,-1.2,.6),gn("KeyF")||gn("Enter"))if(this.vehicle)this.vehicle.speed<12||this.vehicle.isPlane||this.vehicle.dead?this.exitVehicle():Q.hint("Frena para bajarte");else{let i=this.nearestVehicle();i&&this.enterVehicle(i)}if(this.vehicle){this.driveUpdate(e);return}this.footUpdate(e)}driveUpdate(e){let t=this.vehicle;if(t.removed){this.vehicle=null,this.root.visible=!0;return}this.pos.copy(t.pos);let i;if(t.isPlane)i={throttle:(_t.KeyW?1:0)-(_t.KeyS?1:0),pitch:nt((_t.ArrowUp?1:0)-(_t.ArrowDown?1:0)-Tn.y,-1,1),roll:nt((_t.KeyD?1:0)-(_t.KeyA?1:0)+Tn.x,-1,1),yaw:(_t.KeyE?1:0)-(_t.KeyQ?1:0),brake:!!_t.Space},mo(!t.dead,t.throttle,!0);else{i={throttle:nt((_t.KeyW||_t.ArrowUp?1:0)-(_t.KeyS||_t.ArrowDown?1:0)-Tn.y*1.25,-1,1),steer:nt((_t.KeyD||_t.ArrowRight?1:0)-(_t.KeyA||_t.ArrowLeft?1:0)+Tn.x*1.2,-1,1),handbrake:!!_t.Space,nitro:!!(_t.ShiftLeft||_t.ShiftRight)};let s=Math.min(1.2,Math.abs(t.fwdSpeed())/t.spec.maxSpeed)*(t.isBoat?3:6.2),r=Math.min(t.isBoat?2:5,Math.floor(s)),o=(t.isBoat?.3:.18)+Math.min(1,s-r)*.7+(i.throttle>0?.08:0)+(t.boosting?.1:0);if(mo(!t.dead,Math.min(1.1,o)),gn("KeyH")&&(ke("horn",1),x.honk=x.time),t.spec.tank){let a=on(this.camYaw-t.heading),l=t.turretYaw||0,c=on(a-l);t.turretYaw=on(l+nt(c,-1.3*e,1.3*e)),t.barrelPitch=nt(this.camPitch+.2,-.08,.32),i.nitro=!1,gn("Mouse0")&&!t.dead&&N1(t)}}x.freeze&&t.mission&&(i=t.isPlane?{throttle:0}:{throttle:0,steer:0,handbrake:!0}),t.update(e,i)}footUpdate(e){ut.wheel&&this.cycleWeapon(ut.wheel>0?1:-1);for(let g=0;g<5;g++)gn("Digit"+(g+1))&&this.owned[g]&&this.selectWeapon(g);gn("KeyQ")&&this.cycleWeapon(-1),gn("KeyE")&&this.cycleWeapon(1);let t=En[this.weapon];if(this.aiming=ut.right&&!t.melee,this.cool-=e,this.reload>0&&(this.reload-=e,this.reload<=0)){let g=t.clip-this.clip[this.weapon],p=Math.min(g,this.ammo[this.weapon]);this.clip[this.weapon]+=p,this.ammo[this.weapon]-=p}gn("KeyR")&&!t.melee&&this.startReload(),(t.auto?ut.left:gn("Mouse0"))&&this.cool<=0&&this.reload<=0&&!x.uiOpen&&(t.melee?(eg(this),this.cool=t.rate,this.punchT=.25):this.clip[this.weapon]>0?(this.heading=this.camYaw,this.root.rotation.y=this.heading,this.root.updateMatrixWorld(!0),eg(this),this.clip[this.weapon]--,this.cool=t.rate,this.shootT=.6,this.clip[this.weapon]===0&&this.startReload()):(ke("empty",.6),this.cool=.3,this.startReload())),this.shootT=(this.shootT||0)-e,this.punchT=(this.punchT||0)-e;let s=nt((_t.KeyW||_t.ArrowUp?1:0)-(_t.KeyS||_t.ArrowDown?1:0)-Tn.y,-1,1),r=nt((_t.KeyD||_t.ArrowRight?1:0)-(_t.KeyA||_t.ArrowLeft?1:0)+Tn.x,-1,1),o=Math.hypot(Tn.x,Tn.y),a=Math.sin(this.camYaw),l=Math.cos(this.camYaw),c=a*s-l*r,h=l*s+a*r,u=Math.hypot(c,h);this.moving=u>.01;let f=_t.ShiftLeft||_t.ShiftRight||o>.92;this.sprinting=f&&this.moving;let d=(this.aiming?2.6:f?8.5:4.2)*(o>.05&&o<.92?Math.max(.45,o):1);if(this.moving){if(c/=u,h/=u,this.pos.x+=c*d*e,this.pos.z+=h*d*e,!this.aiming&&this.shootT<=0){let g=Math.atan2(c,h);this.heading=on(this.heading+on(g-this.heading)*Math.min(1,e*12))}this.phase+=e*(f?13:9)}(this.aiming||this.shootT>0)&&(this.heading=this.camYaw);let m=$t(this.pos.x,this.pos.z);gn("Space")&&this.onGround&&(this.vy=6.5,this.onGround=!1),this.vy-=22*e,this.pos.y+=this.vy*e,this.pos.y<=m?(this.vy<-16&&this.damage((-this.vy-16)*9,"fall"),this.pos.y=m,this.vy=0,this.onGround=!0):this.pos.y>m+.05&&(this.onGround=!1),fs(this.pos,.4,this.pos.y+.3);for(let g of x.vehicles)if(!(g.isPlane&&!g.onGround)&&!(Math.abs(g.pos.x-this.pos.x)>5||Math.abs(g.pos.z-this.pos.z)>5))for(let p of _o(g)){let v=this.pos.x-p.x,b=this.pos.z-p.z,y=p.r+.4,S=Math.hypot(v,b);if(S<y){let E=v/(S||1),M=b/(S||1);this.pos.x=p.x+E*y,this.pos.z=p.z+M*y;let T=g.speed;T>6&&this.hurtT<=0&&(this.damage(T*2.2,"car"),this.hurtT=.8,this.vy=5,this.pos.x+=E*1.5,this.pos.z+=M*1.5,ke("hit",1))}}for(let g of x.peds){if(g.dead)continue;let p=this.pos.x-g.pos.x,v=this.pos.z-g.pos.z,b=Math.hypot(p,v);if(b<.75&&b>.001){let y=(.75-b)/2;this.pos.x+=p/b*y,this.pos.z+=v/b*y,g.pos.x-=p/b*y,g.pos.z-=v/b*y}}this.pos.x>ps.maxX&&this.pos.x<Ye.x1&&Math.abs(this.pos.z-Ye.z)<Ye.hw+1.5&&(this.pos.z=nt(this.pos.z,Ye.z-Ye.hw+.5,Ye.z+Ye.hw-.5));let _=N_(this.pos.x,this.pos.z);this.pos.x=nt(this.pos.x,ps.minX,_?Ye.x1-2:ps.maxX),this.pos.z=nt(this.pos.z,ps.minZ,ps.maxZ),this.root.position.set(this.pos.x,this.pos.y+.03,this.pos.z),this.root.rotation.y=this.heading,Zs(this.m,this.phase,this.moving?f?.9:.6:0,(this.aiming||this.shootT>0)&&!t.melee),this.moving||(this.m.legL.rotation.x*=.8,this.m.legR.rotation.x*=.8),this.punchT>0&&(this.m.armR.rotation.x=-Math.PI/2*Math.sin(this.punchT/.25*Math.PI)),this.m.gun.visible=!1;for(let g in this.guns)this.guns[g].mesh.visible=g===t.id;this.guns[t.id]&&this.m.gun.position.set(0,-this.guns[t.id].muzzle,.05),this.swapT>0&&(this.swapT-=e,this.m.armR.rotation.x=-.4-Math.sin(this.swapT/.35*Math.PI)*.9)}startReload(){let e=En[this.weapon];e.melee||this.reload>0||this.ammo[this.weapon]<=0||this.clip[this.weapon]>=e.clip||(this.reload=1.3,ke("reload",.6))}selectWeapon(e){this.owned[e]&&e!==this.weapon&&(this.weapon=e,this.reload=0,this.cool=.3,this.swapT=.35,x.weaponFlash=1.6)}cycleWeapon(e){for(let t=1;t<=5;t++){let i=(this.weapon+e*t+50)%5;if(this.owned[i]){this.selectWeapon(i);return}}}give(e,t){if(this.owned[e]=!0,this.ammo[e]+=t,this.clip[e]===0){let i=Math.min(En[e].clip,this.ammo[e]);this.clip[e]+=i,this.ammo[e]-=i}}updateCamera(e){let t=x.camera,i=this.vehicle,s,r,o,a,l=0;if(i){if(s=i.pos.x,r=i.pos.y+(i.isPlane?2.5:1.5),o=i.pos.z,a=i.isPlane?15:(i.isBoat?i.spec.L*.6+5:i.spec.tank?11:7.2)+i.speed*.025,i.spec.tank&&(r+=1.6),this.camIdle>(i.spec.tank?2.5:.9)){let y=i.isPlane?i.heading:i.fwdSpeed()<-2?on(i.heading+Math.PI):i.heading;!i.isPlane&&i.speed>8&&i.fwdSpeed()>2&&(y=on(y+on(Math.atan2(i.vel.x,i.vel.z)-y)*.6)),this.camYaw=on(this.camYaw+on(y-this.camYaw)*Math.min(1,e*3.2));let S=i.isPlane?-.12-i.pitch*.5:-.16;this.camPitch+=(S-this.camPitch)*Math.min(1,e*2)}}else s=this.pos.x,r=this.pos.y+1.65,o=this.pos.z,a=this.aiming?2.4:4.6,l=this.aiming?.7:.35;let c=i?null:Ks(this.pos.x,this.pos.z);c?(a=this.aiming?2:3,l=this.aiming?.7:.75,r+=.15,this.inRoom=c):this.inRoom=null;let h=Math.cos(this.camPitch),u=Math.sin(this.camPitch),f=Math.sin(this.camYaw)*h,d=u,m=Math.cos(this.camYaw)*h,_=-Math.cos(this.camYaw),g=Math.sin(this.camYaw);s+=_*l,o+=g*l;let p=a;for(let y=.12;y<=1.0001;y+=.06){let S=s-f*a*y,E=r-d*a*y,M=o-m*a*y;if(Zi(S,M,E)||c&&Ks(S,M)!==c){p=Math.max(.3,a*(y-.08));break}}if(this.camPos.set(s-f*p,r-d*p,o-m*p),c&&this.camPos.y>c.ceil-.35&&(this.camPos.y=c.ceil-.35),i&&!i.isPlane&&this.camSm&&e>0){let y=Math.min(1,e*9);this.camSm.lerp(this.camPos,y),this.camSm.distanceTo(this.camPos)>6&&this.camSm.copy(this.camPos),this.camPos.copy(this.camSm)}else this.camSm?this.camSm.copy(this.camPos):this.camSm=this.camPos.clone();let v=$t(this.camPos.x,this.camPos.z)+.4;this.camPos.y<v&&(this.camPos.y=v),t.position.copy(this.camPos),x.shake>0&&(t.position.x+=(Math.random()-.5)*x.shake*.5,t.position.y+=(Math.random()-.5)*x.shake*.5,x.shake=Math.max(0,x.shake-e*2.5)),V1.set(s+f*10,r+d*10,o+m*10),t.lookAt(V1);let b=i&&!i.isPlane?62+Math.min(18,i.speed*.2)+(i.boosting?8:0):this.aiming?50:62;t.fov+=(b-t.fov)*Math.min(1,e*4),t.updateProjectionMatrix()}respawn(e){this.vehicle&&(this.vehicle.driver=null,this.vehicle=null),this.pos.set(e.x,$t(e.x,e.z),e.z),this.hp=100,this.dead=!1,this.vy=0,this.root.visible=!0,this.root.rotation.set(0,0,0),this.camPitch=-.18}};var W1=2.4,th,Ro,Kg,X1="",Wa=null,jg=0,Jg=0,ih=new Map,es=null,nh=0;function Y1(){return typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches||(navigator.maxTouchPoints||0)>0&&"ontouchstart"in window}var RA=[["fire","\u{1F52B}","foot","fire"],["aim","\u25CE","foot","aim"],["jump","\u2912","foot","Space"],["wpn","\u21C4","foot","wheel"],["reload","R","foot","KeyR"],["enter","SUBIR","foot","KeyF"],["exit","BAJAR","car plane boat tank","KeyF"],["hbrake","FRENO","car boat tank","Space"],["cannon","\u{1F4A5}","tank","fire"],["horn","\u{1F4EF}","car","KeyH"],["nitro","NITRO","car","ShiftLeft"],["rob","ROBAR","foot","KeyG"],["thrUp","MOTOR +","plane","KeyW"],["thrDn","MOTOR \u2212","plane","KeyS"],["pbrake","FRENOS","plane","Space"],["map","MAPA","all","KeyM"],["pause","II","all","pause"]];function Qg(){x.touch=!0,document.body.classList.add("touch"),th=document.getElementById("touch"),Ro=document.getElementById("stick"),Kg=document.getElementById("knob");let n=document.getElementById("tbtns");for(let[e,t,i,s]of RA){let r=document.createElement("div");r.className="tbtn",r.id="tb_"+e,r.textContent=t,r.dataset.modes=i,n.appendChild(r);let o=l=>{if(l.preventDefault(),l.stopPropagation(),r.classList.add("on"),s==="fire")ut.left=!0,xo("Mouse0",!0);else if(s==="aim")ut.right=!ut.right,r.classList.toggle("lock",ut.right);else if(s==="pause")x.pauseGame&&x.pauseGame();else if(s==="wheel"){let c=l.changedTouches[0];es={id:c.identifier,x:c.clientX,y:c.clientY,t0:l.timeStamp,moved:!1},clearTimeout(nh),nh=setTimeout(()=>{es&&x.wheel&&(x.wheel.tx=x.wheel.ty=0,x.wheel.touchHold=!0)},220)}else xo(s,!0)},a=l=>{if(l.preventDefault(),l.stopPropagation(),r.classList.remove("on"),s==="fire")ut.left=!1,xo("Mouse0",!1);else if(s==="wheel"){clearTimeout(nh);let c=es&&!es.moved&&l.timeStamp-es.t0<350;x.wheel&&x.wheel.touchHold&&(c&&(x.wheel.tx=x.wheel.ty=0),x.wheel.touchHold=!1),c&&(xo("KeyE",!0),setTimeout(()=>xo("KeyE",!1),50)),es=null}else s!=="aim"&&s!=="pause"&&xo(s,!1)};s==="wheel"&&r.addEventListener("touchmove",l=>{if(l.preventDefault(),l.stopPropagation(),!!es)for(let c of l.changedTouches)c.identifier===es.id&&x.wheel&&(x.wheel.tx=(c.clientX-es.x)*1.6,x.wheel.ty=(c.clientY-es.y)*1.6,Math.hypot(x.wheel.tx,x.wheel.ty)>30&&(es.moved=!0),!x.wheel.touchHold&&Math.hypot(x.wheel.tx,x.wheel.ty)>30&&(clearTimeout(nh),x.wheel.touchHold=!0))},{passive:!1}),r.addEventListener("touchstart",o,{passive:!1}),r.addEventListener("touchend",a,{passive:!1}),r.addEventListener("touchcancel",a,{passive:!1})}th.addEventListener("touchstart",AA,{passive:!1}),th.addEventListener("touchmove",CA,{passive:!1}),th.addEventListener("touchend",q1,{passive:!1}),th.addEventListener("touchcancel",q1,{passive:!1})}function AA(n){n.preventDefault();for(let e of n.changedTouches)e.clientX<innerWidth*.42&&Wa===null?(Wa=e.identifier,jg=e.clientX,Jg=e.clientY,Ro.style.left=jg+"px",Ro.style.top=Jg+"px",Ro.classList.add("on"),document.getElementById("stickHint").classList.add("off"),Kg.style.transform="translate(-50%,-50%)"):ih.set(e.identifier,{x:e.clientX,y:e.clientY})}function CA(n){n.preventDefault();for(let e of n.changedTouches)if(e.identifier===Wa){let i=e.clientX-jg,s=e.clientY-Jg,r=Math.hypot(i,s);r>55&&(i*=55/r,s*=55/r),Tn.x=i/55,Tn.y=s/55,Math.abs(Tn.x)<.12&&(Tn.x=0),Math.abs(Tn.y)<.12&&(Tn.y=0),Kg.style.transform=`translate(calc(-50% + ${i}px), calc(-50% + ${s}px))`}else if(ih.has(e.identifier)){let t=ih.get(e.identifier);ut.dx+=(e.clientX-t.x)*W1,ut.dy+=(e.clientY-t.y)*W1,t.x=e.clientX,t.y=e.clientY}}function q1(n){for(let e of n.changedTouches)e.identifier===Wa&&(Wa=null,Tn.x=Tn.y=0,Ro.classList.remove("on")),ih.delete(e.identifier)}function sh(){Wa=null,ih.clear(),Ps(),es=null,clearTimeout(nh),x.wheel&&(x.wheel.touchHold=!1),Ro&&Ro.classList.remove("on"),document.querySelectorAll(".tbtn.on, .tbtn.lock").forEach(n=>n.classList.remove("on","lock"))}function $1(){if(!x.touch)return;let n=x.player&&x.player.vehicle,e=n?n.isPlane?"plane":n.isBoat?"boat":n.spec.tank?"tank":"car":"foot";if(e!==X1&&(X1=e,e!=="foot"&&(ut.right=!1,ut.left=!1),document.querySelectorAll(".tbtn").forEach(t=>{let i=t.dataset.modes;t.style.display=i==="all"||i.split(" ").includes(e)?"":"none",t.classList.remove("lock")})),e==="foot"){let t=!x.player.dead&&x.player.nearestVehicle();document.getElementById("tb_enter").style.display=t?"":"none",document.getElementById("tb_rob").style.display=x.nearRob?"":"none"}}var Is={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var vi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},PA=new Qr(-1,1,1,-1,0,1),ex=class extends Ot{constructor(){super(),this.setAttribute("position",new je([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new je([0,2,0,0,2,0],2))}},IA=new ex,Ls=class{constructor(e){this._mesh=new q(IA,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,PA)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Xa=class extends vi{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof qt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Wn.clone(e.uniforms),this.material=new qt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Ls(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var rh=class extends vi{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Ld=class extends vi{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Dd=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new oe);this._width=i.width,this._height=i.height,t=new rn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:pn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Xa(Is),this.copyPass.material.blending=zn,this.timer=new eo}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}rh!==void 0&&(o instanceof rh?i=!0:o instanceof Ld&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new oe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Nd=class extends vi{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Fe}render(e,t,i){let s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}};var Z1={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Fe(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var qa=class n extends vi{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new oe(e.x,e.y):new oe(256,256),this.clearColor=new Fe(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new rn(r,o,{type:pn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new rn(r,o,{type:pn,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let f=new rn(r,o,{type:pn,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}let a=Z1;this.highPassUniforms=Wn.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new qt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new oe(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Wn.clone(Is.uniforms),this.blendMaterial=new qt({uniforms:this.copyUniforms,vertexShader:Is.vertexShader,fragmentShader:Is.fragmentShader,premultipliedAlpha:!0,blending:Qn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Fe,this._oldClearAlpha=1,this._basic=new un,this._fsQuad=new Ls(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new oe(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){let t=[],i=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(i*i))/i);let s=[],r=[];for(let o=1;o<e;o+=2){let a=t[o],l=o+1<e?t[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new qt({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new oe(.5,.5)},direction:{value:new oe(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new qt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};qa.BlurDirectionX=new oe(1,0);qa.BlurDirectionY=new oe(0,1);var oh={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var Ud=class extends vi{constructor(){super(),this.isOutputPass=!0,this.uniforms=Wn.clone(oh.uniforms),this.material=new aa({name:oh.name,uniforms:this.uniforms,vertexShader:oh.vertexShader,fragmentShader:oh.fragmentShader}),this._fsQuad=new Ls(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Ct.getTransfer(this._outputColorSpace)===Bt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===$l?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Zl?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===jl?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===io?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Kl?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Ql?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Jl&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var ah={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new oe},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new ct},cameraProjectionMatrixInverse:{value:new ct},cameraWorldMatrix:{value:new ct},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new I(-1,-1,-1)},sceneBoxMax:{value:new I(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif

		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).r;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).r;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}

		void main() {
			float depth = getDepth(vUv.xy);

			#ifdef USE_REVERSED_DEPTH_BUFFER
				if (depth <= 0.0) {
					discard;
					return;
				}
			#else
				if (depth >= 1.0) {
					discard;
					return;
				}
			#endif
			
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {

				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w);
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				#if PERSPECTIVE_CAMERA == 1
					vec3 viewDir = normalize(-viewPos.xyz);
				#else
					vec3 viewDir = vec3(0., 0., 1.);
				#endif
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));

				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));

				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},lh={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},zd={name:"GTAOBlendShader",uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function j1(n=5){let e=Math.floor(n)%2===0?Math.floor(n)+1:Math.floor(n),t=LA(e),i=t.length,s=new Uint8Array(i*4);for(let o=0;o<i;++o){let a=t[o],l=2*Math.PI*a/i,c=new I(Math.cos(l),Math.sin(l),0).normalize();s[o*4]=(c.x*.5+.5)*255,s[o*4+1]=(c.y*.5+.5)*255,s[o*4+2]=127,s[o*4+3]=255}let r=new Vs(s,e,e);return r.wrapS=Zn,r.wrapT=Zn,r.needsUpdate=!0,r}function LA(n){let e=Math.floor(n)%2===0?Math.floor(n)+1:Math.floor(n),t=e*e,i=Array(t).fill(0),s=Math.floor(e/2),r=e-1;for(let o=1;o<=t;){if(s===-1&&r===e?(r=e-2,s=0):(r===e&&(r=0),s<0&&(s=e-1)),i[s*e+r]!==0){r-=2,s++;continue}else i[s*e+r]=o++;r++,s--}return i}var ch={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:tx(16,2,1),NORMAL_VECTOR_TYPE:1},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new oe},cameraProjectionMatrixInverse:{value:new ct},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;

		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).r;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).r;
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);

			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;

			denoised += w * neighborColor;
			totalWeight += w;
		}

		void main() {
			float depth = getDepth(vUv.xy);
			vec3 viewNormal = getViewNormal(vUv);
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);

			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}

			if (totalWeight > 0.) {
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function tx(n,e,t){let i=DA(n,e,t),s="vec3[SAMPLES](";for(let r=0;r<n;r++){let o=i[r];s+=`vec3(${o.x}, ${o.y}, ${o.z})${r<n-1?",":")"}`}return s}function DA(n,e,t){let i=[];for(let s=0;s<n;s++){let r=2*Math.PI*e*s/n,o=Math.pow(s/(n-1),t);i.push(new I(Math.cos(r),Math.sin(r),o))}return i}var Od=class{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let i,s,r,o=.5*(Math.sqrt(3)-1),a=(e+t)*o,l=Math.floor(e+a),c=Math.floor(t+a),h=(3-Math.sqrt(3))/6,u=(l+c)*h,f=l-u,d=c-u,m=e-f,_=t-d,g,p;m>_?(g=1,p=0):(g=0,p=1);let v=m-g+h,b=_-p+h,y=m-1+2*h,S=_-1+2*h,E=l&255,M=c&255,T=this.perm[E+this.perm[M]]%12,C=this.perm[E+g+this.perm[M+p]]%12,A=this.perm[E+1+this.perm[M+1]]%12,L=.5-m*m-_*_;L<0?i=0:(L*=L,i=L*L*this._dot(this.grad3[T],m,_));let N=.5-v*v-b*b;N<0?s=0:(N*=N,s=N*N*this._dot(this.grad3[C],v,b));let F=.5-y*y-S*S;return F<0?r=0:(F*=F,r=F*F*this._dot(this.grad3[A],y,S)),70*(i+s+r)}noise3d(e,t,i){let s,r,o,a,c=(e+t+i)*.3333333333333333,h=Math.floor(e+c),u=Math.floor(t+c),f=Math.floor(i+c),d=1/6,m=(h+u+f)*d,_=h-m,g=u-m,p=f-m,v=e-_,b=t-g,y=i-p,S,E,M,T,C,A;v>=b?b>=y?(S=1,E=0,M=0,T=1,C=1,A=0):v>=y?(S=1,E=0,M=0,T=1,C=0,A=1):(S=0,E=0,M=1,T=1,C=0,A=1):b<y?(S=0,E=0,M=1,T=0,C=1,A=1):v<y?(S=0,E=1,M=0,T=0,C=1,A=1):(S=0,E=1,M=0,T=1,C=1,A=0);let L=v-S+d,N=b-E+d,F=y-M+d,D=v-T+2*d,B=b-C+2*d,W=y-A+2*d,k=v-1+3*d,j=b-1+3*d,H=y-1+3*d,$=h&255,te=u&255,be=f&255,ze=this.perm[$+this.perm[te+this.perm[be]]]%12,Z=this.perm[$+S+this.perm[te+E+this.perm[be+M]]]%12,me=this.perm[$+T+this.perm[te+C+this.perm[be+A]]]%12,Ce=this.perm[$+1+this.perm[te+1+this.perm[be+1]]]%12,Ne=.6-v*v-b*b-y*y;Ne<0?s=0:(Ne*=Ne,s=Ne*Ne*this._dot3(this.grad3[ze],v,b,y));let xe=.6-L*L-N*N-F*F;xe<0?r=0:(xe*=xe,r=xe*xe*this._dot3(this.grad3[Z],L,N,F));let Oe=.6-D*D-B*B-W*W;Oe<0?o=0:(Oe*=Oe,o=Oe*Oe*this._dot3(this.grad3[me],D,B,W));let Dt=.6-k*k-j*j-H*H;return Dt<0?a=0:(Dt*=Dt,a=Dt*Dt*this._dot3(this.grad3[Ce],k,j,H)),32*(s+r+o+a)}noise4d(e,t,i,s){let r=this.grad4,o=this.simplex,a=this.perm,l=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20,h,u,f,d,m,_=(e+t+i+s)*l,g=Math.floor(e+_),p=Math.floor(t+_),v=Math.floor(i+_),b=Math.floor(s+_),y=(g+p+v+b)*c,S=g-y,E=p-y,M=v-y,T=b-y,C=e-S,A=t-E,L=i-M,N=s-T,F=C>A?32:0,D=C>L?16:0,B=A>L?8:0,W=C>N?4:0,k=A>N?2:0,j=L>N?1:0,H=F+D+B+W+k+j,$=o[H][0]>=3?1:0,te=o[H][1]>=3?1:0,be=o[H][2]>=3?1:0,ze=o[H][3]>=3?1:0,Z=o[H][0]>=2?1:0,me=o[H][1]>=2?1:0,Ce=o[H][2]>=2?1:0,Ne=o[H][3]>=2?1:0,xe=o[H][0]>=1?1:0,Oe=o[H][1]>=1?1:0,Dt=o[H][2]>=1?1:0,Qe=o[H][3]>=1?1:0,ft=C-$+c,dt=A-te+c,ie=L-be+c,de=N-ze+c,pe=C-Z+2*c,Le=A-me+2*c,Me=L-Ce+2*c,at=N-Ne+2*c,Be=C-xe+3*c,pt=A-Oe+3*c,ae=L-Dt+3*c,Ue=N-Qe+3*c,U=C-1+4*c,mt=A-1+4*c,$e=L-1+4*c,Mt=N-1+4*c,ue=g&255,Ft=p&255,qe=v&255,it=b&255,P=a[ue+a[Ft+a[qe+a[it]]]]%32,w=a[ue+$+a[Ft+te+a[qe+be+a[it+ze]]]]%32,G=a[ue+Z+a[Ft+me+a[qe+Ce+a[it+Ne]]]]%32,ce=a[ue+xe+a[Ft+Oe+a[qe+Dt+a[it+Qe]]]]%32,re=a[ue+1+a[Ft+1+a[qe+1+a[it+1]]]]%32,ge=.6-C*C-A*A-L*L-N*N;ge<0?h=0:(ge*=ge,h=ge*ge*this._dot4(r[P],C,A,L,N));let _e=.6-ft*ft-dt*dt-ie*ie-de*de;_e<0?u=0:(_e*=_e,u=_e*_e*this._dot4(r[w],ft,dt,ie,de));let J=.6-pe*pe-Le*Le-Me*Me-at*at;J<0?f=0:(J*=J,f=J*J*this._dot4(r[G],pe,Le,Me,at));let ee=.6-Be*Be-pt*pt-ae*ae-Ue*Ue;ee<0?d=0:(ee*=ee,d=ee*ee*this._dot4(r[ce],Be,pt,ae,Ue));let ve=.6-U*U-mt*mt-$e*$e-Mt*Mt;return ve<0?m=0:(ve*=ve,m=ve*ve*this._dot4(r[re],U,mt,$e,Mt)),27*(h+u+f+d+m)}_dot(e,t,i){return e[0]*t+e[1]*i}_dot3(e,t,i,s){return e[0]*t+e[1]*i+e[2]*s}_dot4(e,t,i,s,r){return e[0]*t+e[1]*i+e[2]*s+e[3]*r}};var hh=class n extends vi{constructor(e,t,i=512,s=512,r,o,a){super(),this.width=i,this.height=s,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=j1(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new rn(this.width,this.height,{type:pn,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new qt({defines:Object.assign({},ah.defines),uniforms:Wn.clone(ah.uniforms),vertexShader:ah.vertexShader,fragmentShader:ah.fragmentShader,blending:zn,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new Fl,this.normalMaterial.blending=zn,this.pdMaterial=new qt({defines:Object.assign({},ch.defines),uniforms:Wn.clone(ch.uniforms),vertexShader:ch.vertexShader,fragmentShader:ch.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new qt({defines:Object.assign({},lh.defines),uniforms:Wn.clone(lh.uniforms),vertexShader:lh.vertexShader,fragmentShader:lh.fragmentShader,blending:zn}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new qt({uniforms:Wn.clone(Is.uniforms),vertexShader:Is.vertexShader,fragmentShader:Is.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:Yl,blendDst:no,blendEquation:Yi,blendSrcAlpha:ql,blendDstAlpha:no,blendEquationAlpha:Yi}),this.blendMaterial=new qt({uniforms:Wn.clone(zd.uniforms),vertexShader:zd.vertexShader,fragmentShader:zd.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:Iu,blendSrc:Yl,blendDst:no,blendEquation:Yi,blendSrcAlpha:ql,blendDstAlpha:no,blendEquationAlpha:Yi}),this._fsQuad=new Ls(null),this._originalClearColor=new Fe,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),o!==void 0&&this.updateGtaoMaterial(o),a!==void 0&&this.updatePdMaterial(a)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget&&this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget&&this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){if(e!==void 0)this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1;else{if(this.normalRenderTarget===void 0){let s=new os;s.format=us,s.type=qs,this.normalRenderTarget=new rn(this.width,this.height,{minFilter:xn,magFilter:xn,type:pn,depthTexture:s})}this.depthTexture=this.normalRenderTarget.depthTexture,this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0}let i=this.normalTexture?1:0;this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=i,this.gtaoMaterial.needsUpdate=!0,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=i,this.pdMaterial.needsUpdate=!0,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=tx(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,i){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case n.OUTPUT.Off:break;case n.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=zn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case n.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=zn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case n.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=zn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case n.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case n.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalTexture||null,this.copyMaterial.blending=zn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case n.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=zn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(e,t,i,s,r){e.getClearColor(this._originalClearColor);let o=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(i),e.autoClear=!1,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=a,e.setClearColor(this._originalClearColor),e.setClearAlpha(o)}_renderOverride(e,t,i,s,r){e.getClearColor(this._originalClearColor);let o=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(i),e.autoClear=!1,s=t.clearColor||s,r=t.clearAlpha||r,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=a,e.setClearColor(this._originalClearColor),e.setClearAlpha(o)}_overrideVisibility(){let e=this.scene,t=this._visibilityCache;e.traverse(function(i){(i.isPoints||i.isLine||i.isLine2)&&i.visible&&(i.visible=!1,t.push(i))})}_restoreVisibility(){let e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){let t=new Od,i=e*e*4,s=new Uint8Array(i);for(let o=0;o<e;o++)for(let a=0;a<e;a++){let l=o,c=a;s[(o*e+a)*4]=(t.noise(l,c)*.5+.5)*255,s[(o*e+a)*4+1]=(t.noise(l+e,c)*.5+.5)*255,s[(o*e+a)*4+2]=(t.noise(l,c+e)*.5+.5)*255,s[(o*e+a)*4+3]=(t.noise(l+e,c+e)*.5+.5)*255}let r=new Vs(s,e,e,Di,ei);return r.wrapS=Zn,r.wrapT=Zn,r.needsUpdate=!0,r}};hh.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var NA={uniforms:{tDiffuse:{value:null},sat:{value:1.12},contrast:{value:1.06},vig:{value:.32}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float sat, contrast, vig; varying vec2 vUv;
    void main(){
      vec4 c = texture2D(tDiffuse, vUv);
      float l = dot(c.rgb, vec3(0.2126, 0.7152, 0.0722));
      vec3 col = mix(vec3(l), c.rgb, sat);
      col = (col - 0.5) * contrast + 0.5;
      vec2 d = vUv - 0.5; col *= 1.0 - vig * dot(d, d) * 1.6;
      gl_FragColor = vec4(clamp(col, 0.0, 1.0), c.a);
    }`},zr=document.getElementById("game"),et=n=>document.getElementById(n),sx="puntaCanaCalleYPlaya_v1";function UA(){try{return JSON.parse(localStorage.getItem(sx)||"null")}catch{return null}}x.save=()=>{let n=x.player;try{localStorage.setItem(sx,JSON.stringify({money:x.money,progress:x.progress,owned:n.owned,ammo:n.ammo,clip:n.clip,hour:x.hour}))}catch{}};var yi,Q1,dh,Ds=null,Hd=null,Ao=null,Fd=Y1();function zA(){let n=null;try{n=localStorage.getItem("pcQuality")}catch{}n||(n=Fd?"media":"alta"),x.quality=n,yi=new Sf({canvas:zr,antialias:n!=="baja",powerPreference:"high-performance"});let e={ultra:2,alta:1.75,media:Fd?1.5:1.25,baja:Fd?1:.85}[n]||1.5;yi.setPixelRatio(Math.min(window.devicePixelRatio,e)),yi.setSize(innerWidth,innerHeight),yi.shadowMap.enabled=n!=="baja",yi.shadowMap.type=to,yi.toneMapping=io,yi.outputColorSpace=nn,x.renderer=yi,x.scene=new qr,x.camera=new Hn(62,innerWidth/innerHeight,.3,4e3),addEventListener("resize",FA)}function OA(){if(x.quality!=="ultra"&&x.quality!=="alta")return;let n=new rn(innerWidth*yi.getPixelRatio(),innerHeight*yi.getPixelRatio(),{type:pn,samples:4});if(Ds=new Dd(yi,n),Ds.addPass(new Nd(x.scene,x.camera)),x.quality==="ultra"){let t=new hh(x.scene,x.camera,innerWidth,innerHeight);t.updateGtaoMaterial({radius:1.2,distanceExponent:1,thickness:1,scale:1,samples:12}),t.blendIntensity=.85,Ds.addPass(t)}let e=x.quality==="ultra"?.5:.35;Hd=new qa(new oe(innerWidth*e,innerHeight*e),.4,.5,2.2),Ds.addPass(Hd),Ds.addPass(new Ud),Ds.addPass(new Xa(NA))}function FA(){yi.setSize(innerWidth,innerHeight),Ds&&Ds.setSize(innerWidth,innerHeight),x.camera.aspect=innerWidth/innerHeight,x.camera.updateProjectionMatrix()}function kA(){x.quality!=="baja"&&(Ao=new Gl(16773590,0,70,.55,.45,1.2),x.scene.add(Ao,Ao.target))}function BA(){if(!Ao)return;let n=x.player.vehicle,e=n&&!n.dead&&!n.isPlane&&x.night>.35;if(Ao.intensity=e?260*Math.min(1,(x.night-.35)*3):0,!e)return;let t=Math.sin(n.heading),i=Math.cos(n.heading),s=n.spec.L/2;Ao.position.set(n.pos.x+t*s,n.pos.y+.9,n.pos.z+i*s),Ao.target.position.set(n.pos.x+t*(s+25),n.pos.y-1,n.pos.z+i*(s+25))}function Gd(){if(!(ut.free||x.touch))try{let n=zr.requestPointerLock&&zr.requestPointerLock();n&&n.catch&&n.catch(()=>{ut.free=!0}),zr.requestPointerLock||(ut.free=!0)}catch{ut.free=!0}}function HA(){x.uiOpen||(x.uiOpen=!0,x.mapOpen=!0,Ps(),sh(),document.exitPointerLock&&document.exitPointerLock(),Q.showMap(!0))}function eM(){x.mapOpen&&(Q.showMap(!1),x.mapOpen=!1,x.uiOpen=!1,Ps(),Gd())}x.closeMap=eM;function GA(){x.uiOpen=!0,Ps(),sh(),document.exitPointerLock&&document.exitPointerLock(),tM(),et("shop").classList.remove("hidden")}function J1(){et("shop").classList.add("hidden"),x.uiOpen=!1,Gd()}function tM(){let n=x.player,e=et("shopList");e.innerHTML="";let t=(i,s,r,o,a)=>{let l=document.createElement("div");l.className="shopRow",l.innerHTML=`<div><b>${i}</b><small>${s}</small></div>`;let c=document.createElement("button");c.textContent=r?mn(r):"Gratis",c.disabled=!o||x.money<r,c.onclick=()=>{x.money>=r&&(x.money-=r,a(),ke("cash"),tM())},l.appendChild(c),e.appendChild(l)};En.forEach((i,s)=>{i.melee||(n.owned[s]?t(`Munici\xF3n: ${i.name}`,`+${i.ammoPack} balas (tienes ${n.clip[s]+n.ammo[s]})`,i.ammoPrice,!0,()=>n.give(s,i.ammoPack)):t(i.name,`Da\xF1o ${i.dmg}${i.pellets?"\xD7"+i.pellets:""} \xB7 cargador ${i.clip}`,i.price,!0,()=>n.give(s,i.ammoPack)))}),t("Chaleco antibalas",`Blindaje 100 (tienes ${Math.round(n.armor)})`,1500,n.armor<100,()=>{n.armor=100}),t("Botiqu\xEDn",`Salud al 100% (tienes ${Math.round(n.hp)})`,500,n.hp<100,()=>{n.hp=100}),et("shopMoney").textContent=mn(x.money)}x.openShop=GA;var fh=[],VA=new Ae(.4,.15,.25),WA=new Te({color:3050327,emissive:1924153,emissiveIntensity:.5});x.dropCash=(n,e)=>{let t=new q(VA,WA);t.position.set(n.x,$t(n.x,n.z)+.3,n.z),x.scene.add(t),fh.push({m:t,amount:Math.round(e),t:0})};function XA(n){let e=x.player;for(let t=fh.length-1;t>=0;t--){let i=fh[t];i.t+=n,i.m.rotation.y+=n*3,i.m.position.y=$t(i.m.position.x,i.m.position.z)+.35+Math.sin(i.t*4)*.1;let s=e.getPos();!e.dead&&Math.hypot(s.x-i.m.position.x,s.z-i.m.position.z)<1.6?(x.money+=i.amount,ke("cash",.6),Q.hint(`+${mn(i.amount)}`),kd=1.2,x.scene.remove(i.m),fh.splice(t,1)):i.t>60&&(x.scene.remove(i.m),fh.splice(t,1))}}var uh=0,kd=0;function qA(n){let e=x.player;if((e.dead||x.busted)&&uh<=0){uh=4.5;let t=x.busted&&!e.dead;e.lastFate=t?"busted":"dead",e.vehicle&&t&&e.exitVehicle(),e.dead&&(e.vehicle&&e.exitVehicle(),e.root.rotation.x=-Math.PI/2,e.root.position.y=e.pos.y+.2),Q.big(t?"ARRESTADO":"ELIMINADO",t?"#5aa9ff":"#ff3030",4.5),ke("fail"),x.mission&&qg(t?"Te arrestaron":"Te mataron"),mo(!1,0),document.body.classList.add("dying")}if(uh>0&&(uh-=n,uh<=0)){let t=e.lastFate==="busted",i=Math.min(Math.floor(x.money*.1),5e3);x.money-=i,e.respawn(t?vt.police:vt.hospital),t&&(e.ammo=e.ammo.map(s=>Math.floor(s/2))),On(0),x.busted=!1,document.body.classList.remove("dying"),Q.big(t?"Comisar\xEDa":"Hospital","#fff",2.5,i?`-${mn(i)} ${t?"de fianza":"de cuenta m\xE9dica"}`:"")}}function nM(){requestAnimationFrame(nM),dh.update();let n=Math.min(dh.getDelta(),.05);x.mapOpen&&(gn("KeyM")||gn("Escape"))&&eM();let e=x.inTrailer?0:Q_(n);x.inTrailer?Hg(n):x.started&&!x.paused&&!x.uiOpen?iM(n*e):x.started&&x.player.updateCamera(0);let t=x.player.vehicle?x.player.vehicle.pos:x.player.pos;Q1.update(x.hour,t,x.time),x.pointScale.value=yi.domElement.height/(2*Math.tan(pa.degToRad(x.camera.fov)/2)),x.started&&BA(),Ds?(Hd.threshold=2.2-x.night*.7,Hd.strength=.3+x.night*.2,Ds.render()):yi.render(x.scene,x.camera),tg()}function iM(n){x.time+=n,x.hour=(x.hour+n*(24/900))%24;let e=x.player;if(gn("KeyY")&&!x.chatOpen&&ne.on){YA();return}if(gn("KeyM")&&HA(),gn("KeyN")){let r=f_();Q.hint(r?"Sonido apagado":"Sonido encendido"),kd=1.5}if(gn("KeyT")&&(x.hour=(x.hour+3)%24),e.update(n),p1(n),$c(n),g1(n),l_(n),O1(n),XA(n),qA(n),e.updateCamera(n),$1(),kd-=n,kd<=0){let r="";if(!e.vehicle&&!e.dead){let o=e.nearestVehicle();o&&(r=x.touch?`Toca SUBIR \xB7 ${o.spec.name}`:`F \xB7 Subir al ${o.spec.name}`)}else e.vehicle&&e.vehicle.isPlane&&e.vehicle.onGround&&e.vehicle.airSpeed<2&&(r=x.touch?"Mant\xE9n MOTOR + \xB7 joystick arriba para despegar":"W acelera \xB7 \u2191 sube la nariz al despegar \xB7 F para bajar");Q.hint(r)}H1(n),A_(n),D1(n),F_();let t=e.getPos();u_(nt(1-Math.abs(t.x-495)/120,0,1));let i=e.vehicle;h_(i&&!i.isPlane&&!i.isBoat&&i.skid||0);let s=et("nitroBar");i&&!i.isPlane&&!i.isBoat?(s.parentNode.style.display="block",s.style.width=Math.round((i.nitro??1)*100)+"%",s.style.background=i.boosting?"#ff9f1c":"#3fe0d0"):s.parentNode.style.display="none",x.boats&&x.boats.forEach((r,o)=>{r.position.y=-1.4+Math.sin(x.time*1.3+o)*.15,r.rotation.z=Math.sin(x.time+o)*.03}),Q.update(n),$A()}function nx(){if(Nm(),x.touch)try{let e=document.documentElement,t=e.requestFullscreen&&e.requestFullscreen({navigationUI:"hide"});t&&t.then&&t.then(()=>screen.orientation&&screen.orientation.lock&&screen.orientation.lock("landscape").catch(()=>{})).catch(()=>{})}catch{}et("menu").classList.add("hidden");let n=!1;try{n=!!localStorage.getItem("pcTrailer")}catch{}if(navigator.webdriver&&!new URLSearchParams(location.search).has("trailer")&&(n=!0),!x.started&&!n){try{localStorage.setItem("pcTrailer","1")}catch{}Bg(K1);return}K1()}function K1(){document.body.classList.add("playing"),x.touch&&sh(),et("menu").classList.add("hidden"),et("hud").classList.remove("hidden"),x.started||(x.started=!0,Q.big("PUNTA CANA","#ffd34d",4,"Calle y Playa"),x.progress===0&&Q.say('Eres <b style="color:#ffd34d">Marcos \xABEl Tiguere\xBB Reyes</b>. Ve a la marca <b style="color:#ffd34d">amarilla</b> frente a la casa para empezar la historia. '+(x.touch?"Toca <b>MAPA</b> para ver el mapa.":"Pulsa <b>M</b> para ver el mapa."),7)),x.paused=!1,et("pause").classList.add("hidden"),Gd()}x.pauseGame=()=>{!x.started||x.uiOpen||(x.paused=!0,et("pause").classList.remove("hidden"),Ps(),sh(),Vd())};var Bd=n=>String(n).replace(/[<>&"]/g,e=>({"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;"})[e]);function Ya(){let n=et("mpName"),e=n&&n.value.trim()||localStorage.getItem("pcName")||"Jugador";try{localStorage.setItem("pcName",e)}catch{}return e}function Vd(){let n=et("pauseNet");if(!ne.on){n.innerHTML=`<div class="row" style="justify-content:center"><button id="pOnline" class="btn">\u{1F310} Jugar online</button><button id="pHost" class="btn sec">Crear sala</button>
      <input id="pCode" maxlength="4" placeholder="C\xD3DIGO" style="width:90px;text-transform:uppercase"><button id="pJoin" class="btn sec">Unirme</button></div><div class="note" id="pStatus">${Bd(ne.status||"")}</div>`,et("pOnline").onclick=()=>Mg(Ya()),et("pHost").onclick=()=>yg(Ya()),et("pJoin").onclick=()=>_g(Ya(),et("pCode").value);return}let e=ne.remotes.size+1,t=ne.isPublic?`\u{1F310} Partida p\xFAblica <b>${ne.code}</b>`:`Sala <b>${ne.code}</b>`;n.innerHTML=`<div class="mpcode">${t} \xB7 ${e} jugador${e>1?"es":""}${ne.host?" \xB7 eres el anfitri\xF3n":""}</div>
    <div class="mplist">${[...ne.remotes.values()].map(s=>`<button class="btn sec" data-go="${Bd(s.id)}">Ir con ${Bd(s.name)}</button>`).join("")||'<span class="note">Todav\xEDa no hay nadie m\xE1s\u2026 invita a tus amigos</span>'}</div>
    <div class="row" style="justify-content:center"><input id="pChat" maxlength="120" placeholder="Mensaje para todos" style="width:220px"><button id="pSend" class="btn sec">Enviar</button></div>
    <div class="row" style="justify-content:center">${ne.isPublic?"":'<button id="mpCopy" class="btn sec">Copiar invitaci\xF3n</button>'}<button id="mpLeave" class="btn sec">Salir de la sala</button></div>`,n.querySelectorAll("[data-go]").forEach(s=>{s.onclick=()=>{m1(s.dataset.go)&&nx()}});let i=()=>{Sg(et("pChat").value),et("pChat").value=""};et("pSend").onclick=i,et("pChat").onkeydown=s=>{s.key==="Enter"&&i()},et("mpCopy")&&(et("mpCopy").onclick=()=>{let s=location.origin+location.pathname+"?sala="+ne.code;navigator.clipboard&&navigator.clipboard.writeText(s).then(()=>{et("mpCopy").textContent="\xA1Copiado!"},()=>{et("mpCopy").textContent=s})}),et("mpLeave").onclick=()=>{ms(),Vd()}}function YA(){!ne.on||x.touch||(x.chatOpen=!0,Ps(),et("chatBox").classList.add("on"),et("chatIn").value="",et("chatIn").focus())}function ix(n){x.chatOpen&&(n&&Sg(et("chatIn").value),x.chatOpen=!1,et("chatBox").classList.remove("on"),et("chatIn").blur(),Ps())}function $A(){let n=et("netInfo");if(n.classList.toggle("on",ne.on),ne.on){let e=`\u{1F310} ${ne.isPublic?"Online":"Sala "+ne.code} \xB7 ${ne.remotes.size+1} jugador${ne.remotes.size?"es":""}${x.touch?"":" \xB7 Y = chat"}`;n.textContent!==e&&(n.textContent=e)}}function ZA(){let n=new URLSearchParams(location.search);try{et("mpName").value=localStorage.getItem("pcName")||""}catch{}n.get("sala")&&(et("mpCode").value=n.get("sala").toUpperCase().slice(0,4)),x.onNetStatus=e=>{et("mpStatus").textContent=e,ne.on&&ne.host&&!ne.isPublic&&(et("mpStatus").innerHTML=`Sala creada. C\xF3digo: <b class="mpbig">${ne.code}</b> \u2014 d\xE1selo a tus amigos y dale a JUGAR`),ne.on&&ne.isPublic&&(et("mpStatus").innerHTML=`${Bd(e)} \u2014 dale a <b>JUGAR</b>`),x.paused&&Vd()},et("mpOnline").onclick=()=>Mg(Ya()),et("mpHost").onclick=()=>yg(Ya()),et("mpJoin").onclick=()=>_g(Ya(),et("mpCode").value),et("chatIn").addEventListener("keydown",e=>{e.key==="Enter"?(e.preventDefault(),ix(!0)):e.key==="Escape"&&ix(!1)})}document.addEventListener("pointerlockerror",()=>{ut.free=!0});document.addEventListener("pointerlockchange",()=>{let n=document.pointerLockElement===zr;!n&&x.started&&!x.uiOpen&&!x.paused&&!x.inTrailer&&(ix(!1),x.paused=!0,et("pause").classList.remove("hidden"),Ps(),Vd()),n&&(x.paused=!1,et("pause").classList.add("hidden"))});zr.addEventListener("click",()=>{x.started&&!x.uiOpen&&document.pointerLockElement!==zr&&Gd()});function jA(){zA(),G_(zr),Fd&&Qg(),addEventListener("touchstart",()=>{x.touch||Qg()},{once:!0,passive:!0}),x.buildBase=L1,O_(),Q1=k_(yi),OA(),kA(),r_(),Q.init();let n=UA();x.player=new Id,n&&(x.money=n.money||0,x.progress=n.progress||0,n.owned&&(x.player.owned=n.owned),n.ammo&&(x.player.ammo=n.ammo),n.clip&&(x.player.clip=n.clip),typeof n.hour=="number"&&(x.hour=n.hour),et("continueInfo").textContent=`Partida guardada: ${mn(x.money)} \xB7 Misi\xF3n ${Math.min(x.progress+1,Yg)} de ${Yg}`),x.player.camYaw=x.player.heading,w1(),z1(),F1(),J_(),P1(e=>Q.big(e,"#ffd34d",2.5),e=>Ic({x:e.x,y:e.y,z:e.z},1.5)),dh=new eo,dh.connect&&dh.connect(document),x.player.updateCamera(.016),nM(),et("loading").classList.add("hidden"),et("playBtn").disabled=!1,et("playBtn").onclick=nx,et("resumeBtn").onclick=nx,et("trailerBtn").onclick=()=>{Nm(),et("menu").classList.add("hidden"),Bg(()=>{et("menu").classList.remove("hidden")})},et("shopClose").onclick=J1,ZA(),et("newBtn").onclick=()=>{let e=et("newBtn");if(e.dataset.sure){try{localStorage.removeItem(sx)}catch{}location.reload()}else e.dataset.sure="1",e.textContent="\xBFSeguro? Click otra vez",setTimeout(()=>{delete e.dataset.sure,e.textContent="Nueva partida"},3e3)},document.querySelectorAll("[data-q]").forEach(e=>{e.dataset.q===x.quality&&e.classList.add("sel"),e.onclick=()=>{try{localStorage.setItem("pcQuality",e.dataset.q)}catch{}location.reload()}}),addEventListener("keydown",e=>{e.code==="Escape"&&x.uiOpen&&!x.mapOpen&&J1()}),window.__G=x,x.__net=ne,window.__step=(e,t)=>{for(let i=0;i<t;i++)iM(e),tg()}}try{jA()}catch(n){console.error(n),et("loading").innerHTML="No se pudo iniciar el juego: "+(n&&n.message?n.message:n)+"<br><small>Tu navegador necesita WebGL. Prueba con Chrome, Edge o Firefox actualizados.</small>"}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
