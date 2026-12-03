(()=>{var cM=Object.create;var vd=Object.defineProperty;var hM=Object.getOwnPropertyDescriptor;var uM=Object.getOwnPropertyNames;var fM=Object.getPrototypeOf,dM=Object.prototype.hasOwnProperty;var pM=n=>{throw TypeError(n)};var mM=(n,e)=>()=>{try{return e||n((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}},Yc=(n,e)=>{for(var t in e)vd(n,t,{get:e[t],enumerable:!0})},gM=(n,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of uM(e))!dM.call(n,s)&&s!==t&&vd(n,s,{get:()=>e[s],enumerable:!(i=hM(e,s))||i.enumerable});return n};var Mg=(n,e,t)=>(t=n!=null?cM(fM(n)):{},gM(e||!n||!n.__esModule?vd(t,"default",{value:n,enumerable:!0}):t,n));var Pa=(n,e,t)=>e.has(n)?pM("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(n):e.set(n,t);var wm=mM((R3,Em)=>{"use strict";var ce={};ce.generateIdentifier=function(){return Math.random().toString(36).substring(2,12)};ce.localCName=ce.generateIdentifier();ce.splitLines=function(n){return n.trim().split(`
`).map(e=>e.trim())};ce.splitSections=function(n){return n.split(`
m=`).map((t,i)=>(i>0?"m="+t:t).trim()+`\r
`)};ce.getDescription=function(n){let e=ce.splitSections(n);return e&&e[0]};ce.getMediaSections=function(n){let e=ce.splitSections(n);return e.shift(),e};ce.matchPrefix=function(n,e){return ce.splitLines(n).filter(t=>t.indexOf(e)===0)};ce.parseCandidate=function(n){let e;n.indexOf("a=candidate:")===0?e=n.substring(12).split(" "):e=n.substring(10).split(" ");let t={foundation:e[0],component:{1:"rtp",2:"rtcp"}[e[1]]||e[1],protocol:e[2].toLowerCase(),priority:parseInt(e[3],10),ip:e[4],address:e[4],port:parseInt(e[5],10),type:e[7]};for(let i=8;i<e.length;i+=2)switch(e[i]){case"raddr":t.relatedAddress=e[i+1];break;case"rport":t.relatedPort=parseInt(e[i+1],10);break;case"tcptype":t.tcpType=e[i+1];break;case"ufrag":t.ufrag=e[i+1],t.usernameFragment=e[i+1];break;default:t[e[i]]===void 0&&(t[e[i]]=e[i+1]);break}return t};ce.writeCandidate=function(n){let e=[];e.push(n.foundation);let t=n.component;t==="rtp"?e.push(1):t==="rtcp"?e.push(2):e.push(t),e.push(n.protocol.toUpperCase()),e.push(n.priority),e.push(n.address||n.ip),e.push(n.port);let i=n.type;return e.push("typ"),e.push(i),i!=="host"&&n.relatedAddress&&n.relatedPort!==void 0&&(e.push("raddr"),e.push(n.relatedAddress),e.push("rport"),e.push(n.relatedPort)),n.tcpType&&n.protocol.toLowerCase()==="tcp"&&(e.push("tcptype"),e.push(n.tcpType)),(n.usernameFragment||n.ufrag)&&(e.push("ufrag"),e.push(n.usernameFragment||n.ufrag)),"candidate:"+e.join(" ")};ce.parseIceOptions=function(n){return n.substring(14).split(" ")};ce.parseRtpMap=function(n){let e=n.substring(9).split(" "),t={payloadType:parseInt(e.shift(),10)};return e=e[0].split("/"),t.name=e[0],t.clockRate=parseInt(e[1],10),t.channels=e.length===3?parseInt(e[2],10):1,t.numChannels=t.channels,t};ce.writeRtpMap=function(n){let e=n.payloadType;n.preferredPayloadType!==void 0&&(e=n.preferredPayloadType);let t=n.channels||n.numChannels||1;return"a=rtpmap:"+e+" "+n.name+"/"+n.clockRate+(t!==1?"/"+t:"")+`\r
`};ce.parseExtmap=function(n){let e=n.substring(9).split(" ");return{id:parseInt(e[0],10),direction:e[0].indexOf("/")>0?e[0].split("/")[1]:"sendrecv",uri:e[1],attributes:e.slice(2).join(" ")}};ce.writeExtmap=function(n){return"a=extmap:"+(n.id||n.preferredId)+(n.direction&&n.direction!=="sendrecv"?"/"+n.direction:"")+" "+n.uri+(n.attributes?" "+n.attributes:"")+`\r
`};ce.parseFmtp=function(n){let e={},t=n.substring(n.indexOf(" ")+1).split(";");for(let i=0;i<t.length;i++){let[s,...r]=t[i].trim().split("=");e[s.trim()]=r.length?r.join("="):void 0}return e};ce.writeFmtp=function(n){let e="",t=n.payloadType;if(n.preferredPayloadType!==void 0&&(t=n.preferredPayloadType),n.parameters&&Object.keys(n.parameters).length){let i=[];Object.keys(n.parameters).forEach(s=>{n.parameters[s]!==void 0?i.push(s+"="+n.parameters[s]):i.push(s)}),e+="a=fmtp:"+t+" "+i.join(";")+`\r
`}return e};ce.parseRtcpFb=function(n){let e=n.substring(n.indexOf(" ")+1).split(" ");return{type:e.shift(),parameter:e.join(" ")}};ce.writeRtcpFb=function(n){let e="",t=n.payloadType;return n.preferredPayloadType!==void 0&&(t=n.preferredPayloadType),n.rtcpFeedback&&n.rtcpFeedback.length&&n.rtcpFeedback.forEach(i=>{e+="a=rtcp-fb:"+t+" "+i.type+(i.parameter&&i.parameter.length?" "+i.parameter:"")+`\r
`}),e};ce.parseSsrcMedia=function(n){let e=n.indexOf(" "),t={ssrc:parseInt(n.substring(7,e),10)},i=n.indexOf(":",e);return i>-1?(t.attribute=n.substring(e+1,i),t.value=n.substring(i+1)):t.attribute=n.substring(e+1),t};ce.parseSsrcGroup=function(n){let e=n.substring(13).split(" ");return{semantics:e.shift(),ssrcs:e.map(t=>parseInt(t,10))}};ce.getMid=function(n){let e=ce.matchPrefix(n,"a=mid:")[0];if(e)return e.substring(6)};ce.parseFingerprint=function(n){let e=n.substring(14).split(" ");return{algorithm:e[0].toLowerCase(),value:e[1].toUpperCase()}};ce.getDtlsParameters=function(n,e){return{role:"auto",fingerprints:ce.matchPrefix(n+e,"a=fingerprint:").map(ce.parseFingerprint)}};ce.writeDtlsParameters=function(n,e){let t="a=setup:"+e+`\r
`;return n.fingerprints.forEach(i=>{t+="a=fingerprint:"+i.algorithm+" "+i.value+`\r
`}),t};ce.parseCryptoLine=function(n){let e=n.substring(9).split(" ");return{tag:parseInt(e[0],10),cryptoSuite:e[1],keyParams:e[2],sessionParams:e.slice(3)}};ce.writeCryptoLine=function(n){return"a=crypto:"+n.tag+" "+n.cryptoSuite+" "+(typeof n.keyParams=="object"?ce.writeCryptoKeyParams(n.keyParams):n.keyParams)+(n.sessionParams?" "+n.sessionParams.join(" "):"")+`\r
`};ce.parseCryptoKeyParams=function(n){if(n.indexOf("inline:")!==0)return null;let e=n.substring(7).split("|");return{keyMethod:"inline",keySalt:e[0],lifeTime:e[1],mkiValue:e[2]?e[2].split(":")[0]:void 0,mkiLength:e[2]?e[2].split(":")[1]:void 0}};ce.writeCryptoKeyParams=function(n){return n.keyMethod+":"+n.keySalt+(n.lifeTime?"|"+n.lifeTime:"")+(n.mkiValue&&n.mkiLength?"|"+n.mkiValue+":"+n.mkiLength:"")};ce.getCryptoParameters=function(n,e){return ce.matchPrefix(n+e,"a=crypto:").map(ce.parseCryptoLine)};ce.getIceParameters=function(n,e){let t=ce.matchPrefix(n+e,"a=ice-ufrag:")[0],i=ce.matchPrefix(n+e,"a=ice-pwd:")[0];return t&&i?{usernameFragment:t.substring(12),password:i.substring(10)}:null};ce.writeIceParameters=function(n){let e="a=ice-ufrag:"+n.usernameFragment+`\r
a=ice-pwd:`+n.password+`\r
`;return n.iceLite&&(e+=`a=ice-lite\r
`),e};ce.parseRtpParameters=function(n){let e={codecs:[],headerExtensions:[],fecMechanisms:[],rtcp:[]},i=ce.splitLines(n)[0].split(" ");e.profile=i[2];for(let r=3;r<i.length;r++){let o=i[r],a=ce.matchPrefix(n,"a=rtpmap:"+o+" ")[0];if(a){let l=ce.parseRtpMap(a),c=ce.matchPrefix(n,"a=fmtp:"+o+" ");switch(l.parameters=c.length?ce.parseFmtp(c[0]):{},l.rtcpFeedback=ce.matchPrefix(n,"a=rtcp-fb:"+o+" ").map(ce.parseRtcpFb),e.codecs.push(l),l.name.toUpperCase()){case"RED":case"ULPFEC":e.fecMechanisms.push(l.name.toUpperCase());break;default:break}}}ce.matchPrefix(n,"a=extmap:").forEach(r=>{e.headerExtensions.push(ce.parseExtmap(r))});let s=ce.matchPrefix(n,"a=rtcp-fb:* ").map(ce.parseRtcpFb);return e.codecs.forEach(r=>{s.forEach(o=>{r.rtcpFeedback.find(l=>l.type===o.type&&l.parameter===o.parameter)||r.rtcpFeedback.push(o)})}),e};ce.writeRtpDescription=function(n,e){let t="";t+="m="+n+" ",t+=e.codecs.length>0?"9":"0",t+=" "+(e.profile||"UDP/TLS/RTP/SAVPF")+" ",t+=e.codecs.map(s=>s.preferredPayloadType!==void 0?s.preferredPayloadType:s.payloadType).join(" ")+`\r
`,t+=`c=IN IP4 0.0.0.0\r
`,t+=`a=rtcp:9 IN IP4 0.0.0.0\r
`,e.codecs.forEach(s=>{t+=ce.writeRtpMap(s),t+=ce.writeFmtp(s),t+=ce.writeRtcpFb(s)});let i=0;return e.codecs.forEach(s=>{s.maxptime>i&&(i=s.maxptime)}),i>0&&(t+="a=maxptime:"+i+`\r
`),e.headerExtensions&&e.headerExtensions.forEach(s=>{t+=ce.writeExtmap(s)}),t};ce.parseRtpEncodingParameters=function(n){let e=[],t=ce.parseRtpParameters(n),i=t.fecMechanisms.indexOf("RED")!==-1,s=t.fecMechanisms.indexOf("ULPFEC")!==-1,r=ce.matchPrefix(n,"a=ssrc:").map(h=>ce.parseSsrcMedia(h)).filter(h=>h.attribute==="cname"),o=r.length>0&&r[0].ssrc,a,l=ce.matchPrefix(n,"a=ssrc-group:FID").map(h=>h.substring(17).split(" ").map(u=>parseInt(u,10)));l.length>0&&l[0].length>1&&l[0][0]===o&&(a=l[0][1]),t.codecs.forEach(h=>{if(h.name.toUpperCase()==="RTX"&&h.parameters.apt){let f={ssrc:o,codecPayloadType:parseInt(h.parameters.apt,10)};o&&a&&(f.rtx={ssrc:a}),e.push(f),i&&(f=JSON.parse(JSON.stringify(f)),f.fec={ssrc:o,mechanism:s?"red+ulpfec":"red"},e.push(f))}}),e.length===0&&o&&e.push({ssrc:o});let c=ce.matchPrefix(n,"b=");return c.length&&(c[0].indexOf("b=TIAS:")===0?c=parseInt(c[0].substring(7),10):c[0].indexOf("b=AS:")===0?c=parseInt(c[0].substring(5),10)*1e3*.95-2e3*8:c=void 0,e.forEach(h=>{h.maxBitrate=c})),e};ce.parseRtcpParameters=function(n){let e={},t=ce.matchPrefix(n,"a=ssrc:").map(r=>ce.parseSsrcMedia(r)).filter(r=>r.attribute==="cname")[0];t&&(e.cname=t.value,e.ssrc=t.ssrc);let i=ce.matchPrefix(n,"a=rtcp-rsize");e.reducedSize=i.length>0,e.compound=i.length===0;let s=ce.matchPrefix(n,"a=rtcp-mux");return e.mux=s.length>0,e};ce.writeRtcpParameters=function(n){let e="";return n.reducedSize&&(e+=`a=rtcp-rsize\r
`),n.mux&&(e+=`a=rtcp-mux\r
`),n.ssrc!==void 0&&n.cname&&(e+="a=ssrc:"+n.ssrc+" cname:"+n.cname+`\r
`),e};ce.parseMsid=function(n){let e,t=ce.matchPrefix(n,"a=msid:");if(t.length===1)return e=t[0].substring(7).split(" "),{stream:e[0],track:e[1]};let i=ce.matchPrefix(n,"a=ssrc:").map(s=>ce.parseSsrcMedia(s)).filter(s=>s.attribute==="msid");if(i.length>0)return e=i[0].value.split(" "),{stream:e[0],track:e[1]}};ce.parseSctpDescription=function(n){let e=ce.parseMLine(n),t=ce.matchPrefix(n,"a=max-message-size:"),i;t.length>0&&(i=parseInt(t[0].substring(19),10)),isNaN(i)&&(i=65536);let s=ce.matchPrefix(n,"a=sctp-port:");if(s.length>0)return{port:parseInt(s[0].substring(12),10),protocol:e.fmt,maxMessageSize:i};let r=ce.matchPrefix(n,"a=sctpmap:");if(r.length>0){let o=r[0].substring(10).split(" ");return{port:parseInt(o[0],10),protocol:o[1],maxMessageSize:i}}};ce.writeSctpDescription=function(n,e){let t=[];return n.protocol!=="DTLS/SCTP"?t=["m="+n.kind+" 9 "+n.protocol+" "+e.protocol+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctp-port:"+e.port+`\r
`]:t=["m="+n.kind+" 9 "+n.protocol+" "+e.port+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctpmap:"+e.port+" "+e.protocol+` 65535\r
`],e.maxMessageSize!==void 0&&t.push("a=max-message-size:"+e.maxMessageSize+`\r
`),t.join("")};ce.generateSessionId=function(){return Math.random().toString().substr(2,22)};ce.writeSessionBoilerplate=function(n,e,t){let i,s=e!==void 0?e:2;return n?i=n:i=ce.generateSessionId(),`v=0\r
o=`+(t||"thisisadapterortc")+" "+i+" "+s+` IN IP4 127.0.0.1\r
s=-\r
t=0 0\r
`};ce.getDirection=function(n,e){let t=ce.splitLines(n);for(let i=0;i<t.length;i++)switch(t[i]){case"a=sendrecv":case"a=sendonly":case"a=recvonly":case"a=inactive":return t[i].substring(2);default:}return e?ce.getDirection(e):"sendrecv"};ce.getKind=function(n){return ce.splitLines(n)[0].split(" ")[0].substring(2)};ce.isRejected=function(n){return n.split(" ",2)[1]==="0"};ce.parseMLine=function(n){let t=ce.splitLines(n)[0].substring(2).split(" ");return{kind:t[0],port:parseInt(t[1],10),protocol:t[2],fmt:t.slice(3).join(" ")}};ce.parseOLine=function(n){let t=ce.matchPrefix(n,"o=")[0].substring(2).split(" ");return{username:t[0],sessionId:t[1],sessionVersion:parseInt(t[2],10),netType:t[3],addressType:t[4],address:t[5]}};ce.isValidSDP=function(n){if(typeof n!="string"||n.length===0)return!1;let e=ce.splitLines(n);for(let t=0;t<e.length;t++)if(e[t].length<2||e[t].charAt(1)!=="=")return!1;return!0};typeof Em=="object"&&(Em.exports=ce)});var ux=0,rp=1,fx=2;var Hr=1,dx=2,jo=3,sr=0,Nn=1,pn=2,Pn=0,rr=1,ri=2,op=3,ap=4,lu=5;var Di=100,px=101,mx=102,gx=103,xx=104,Gr=200,vx=201,yx=202,_x=203,lp=204,cp=205,Cl=206,Mx=207,Pl=208,Sx=209,bx=210,Tx=211,Ex=212,wx=213,Rx=214,wh=0,Rh=1,Ah=2,No=3,Ch=4,Ph=5,Ih=6,Dh=7,hp=0,Ax=1,Cx=2,hs=0,Il=1,Dl=2,Ll=3,Vr=4,Nl=5,Ul=6,zl=7;var up=300,Wr=301,Ko=302,cu=303,hu=304,ii=1e3,is=1001,Lh=1002,cn=1003,Px=1004;var Ol=1005;var Zn=1006,uu=1007;var Ls=1008;var kn=1009,fp=1010,dp=1011,Qo=1012,fu=1013,Yi=1014,Li=1015,rn=1016,du=1017,pu=1018,Ns=1020,pp=35902,mp=35899,gp=1021,xp=1022,yi=1023,Cs=1026,$i=1027,mu=1028,gu=1029,or=1030,xu=1031;var vu=1033,Fl=33776,Bl=33777,kl=33778,Hl=33779,yu=35840,_u=35841,Mu=35842,Su=35843,bu=36196,Tu=37492,Eu=37496,wu=37488,Ru=37489,Gl=37490,Au=37491,Cu=37808,Pu=37809,Iu=37810,Du=37811,Lu=37812,Nu=37813,Uu=37814,zu=37815,Ou=37816,Fu=37817,Bu=37818,ku=37819,Hu=37820,Gu=37821,Vu=36492,Wu=36494,Xu=36495,qu=36283,Yu=36284,Vl=36285,$u=36286;var qa=2300,Nh=2301,Th=2302,Wd=2303,Xd=2400,qd=2401,Yd=2402;var Ix=3200;var Wl=0,Dx=1,Us="",ln="srgb",Ya="srgb-linear",$a="linear",Dt="srgb";var Eh=7680;var Lx=519,Nx=512,Ux=513,zx=514,vp=515,Ox=516,Fx=517,yp=518,_p=519,Mp=35044,Xl=35048;var Sp="300 es",Ci=2e3,Uo=2001;function xM(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function vM(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Za(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Bx(){let n=Za("canvas");return n.style.display="block",n}var Sg={},zo=null;function Ja(...n){let e="THREE."+n.shift();zo?zo("log",e,...n):console.log(e,...n)}function kx(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ke(...n){n=kx(n);let e="THREE."+n.shift();if(zo)zo("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function et(...n){n=kx(n);let e="THREE."+n.shift();if(zo)zo("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Ir(...n){let e=n.join(" ");e in Sg||(Sg[e]=!0,Ke(...n))}function Hx(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Gx={[wh]:wh,[Ah]:Ih,[Ch]:Ch,[No]:Ph,[Rh]:Rh,[Ih]:Ah,[Dh]:Dh,[Ph]:No},rs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],bg=1234567,Ga=Math.PI/180,Dr=180/Math.PI;function zs(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Fn[n&255]+Fn[n>>8&255]+Fn[n>>16&255]+Fn[n>>24&255]+"-"+Fn[e&255]+Fn[e>>8&255]+"-"+Fn[e>>16&15|64]+Fn[e>>24&255]+"-"+Fn[t&63|128]+Fn[t>>8&255]+"-"+Fn[t>>16&255]+Fn[t>>24&255]+Fn[i&255]+Fn[i>>8&255]+Fn[i>>16&255]+Fn[i>>24&255]).toLowerCase()}function yt(n,e,t){return Math.max(e,Math.min(t,n))}function bp(n,e){return(n%e+e)%e}function yM(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function _M(n,e,t){return n!==e?(t-n)/(e-n):0}function Va(n,e,t){return(1-t)*n+t*e}function MM(n,e,t,i){return Va(n,e,1-Math.exp(-t*i))}function SM(n,e=1){return e-Math.abs(bp(n,e*2)-e)}function bM(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function TM(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function EM(n,e){return n+Math.floor(Math.random()*(e-n+1))}function wM(n,e){return n+Math.random()*(e-n)}function RM(n){return n*(.5-Math.random())}function AM(n){n!==void 0&&(bg=n);let e=bg+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function CM(n){return n*Ga}function PM(n){return n*Dr}function IM(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function DM(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Tp(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function LM(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),h=o((e+i)/2),f=r((e-i)/2),u=o((e-i)/2),d=r((i-e)/2),m=o((i-e)/2);switch(s){case"XYX":n.set(a*h,l*f,l*u,a*c);break;case"YZY":n.set(l*u,a*h,l*f,a*c);break;case"ZXZ":n.set(l*f,l*u,a*h,a*c);break;case"XZX":n.set(a*h,l*m,l*d,a*c);break;case"YXY":n.set(l*d,a*h,l*m,a*c);break;case"ZYZ":n.set(l*m,l*d,a*h,a*c);break;default:Ke("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Zu(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ep(n,e){if(e.constructor===Float32Array)return n;let t=Zu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function wp(n,e){if(e.constructor===Float32Array)return n;let t=Zu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var ea={DEG2RAD:Ga,RAD2DEG:Dr,generateUUID:zs,clamp:yt,euclideanModulo:bp,mapLinear:yM,inverseLerp:_M,lerp:Va,damp:MM,pingpong:SM,smoothstep:bM,smootherstep:TM,randInt:EM,randFloat:wM,randFloatSpread:RM,seededRandom:AM,degToRad:CM,radToDeg:PM,isPowerOfTwo:IM,ceilPowerOfTwo:DM,floorPowerOfTwo:Tp,setQuaternionFromProperEuler:LM,normalize:wp,denormalize:Ep},Dp=class Dp{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(yt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(yt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Dp.prototype.isVector2=!0;var se=Dp,Sn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3],u=r[o+0],d=r[o+1],m=r[o+2],y=r[o+3];if(f!==y||l!==u||c!==d||h!==m){let g=l*u+c*d+h*m+f*y;g<0&&(u=-u,d=-d,m=-m,y=-y,g=-g);let p=1-a;if(g<.9995){let v=Math.acos(g),S=Math.sin(v);p=Math.sin(p*v)/S,a=Math.sin(a*v)/S,l=l*p+u*a,c=c*p+d*a,h=h*p+m*a,f=f*p+y*a}else{l=l*p+u*a,c=c*p+d*a,h=h*p+m*a,f=f*p+y*a;let v=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=v,c*=v,h*=v,f*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],f=r[o],u=r[o+1],d=r[o+2],m=r[o+3];return e[t]=a*m+h*f+l*d-c*u,e[t+1]=l*m+h*u+c*f-a*d,e[t+2]=c*m+h*d+a*u-l*f,e[t+3]=h*m-a*f-l*u-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),f=a(r/2),u=l(i/2),d=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f-u*d*m;break;case"YXZ":this._x=u*h*f+c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f+u*d*m;break;case"ZXY":this._x=u*h*f-c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f-u*d*m;break;case"ZYX":this._x=u*h*f-c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f+u*d*m;break;case"YZX":this._x=u*h*f+c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f-u*d*m;break;case"XZY":this._x=u*h*f-c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f+u*d*m;break;default:Ke("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],f=t[10],u=i+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>f){let d=2*Math.sqrt(1+i-a-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-i-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(yt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Lp=class Lp{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Tg.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Tg.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),h=2*(a*t-r*s),f=2*(r*i-o*t);return this.x=t+l*c+o*f-a*h,this.y=i+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this.z=yt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this.z=yt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(yt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return yd.copy(this).projectOnVector(e),this.sub(yd)}reflect(e){return this.sub(yd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(yt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Lp.prototype.isVector3=!0;var I=Lp,yd=new I,Tg=new Sn,Np=class Np{constructor(e,t,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],f=i[7],u=i[2],d=i[5],m=i[8],y=s[0],g=s[3],p=s[6],v=s[1],S=s[4],x=s[7],b=s[2],T=s[5],M=s[8];return r[0]=o*y+a*v+l*b,r[3]=o*g+a*S+l*T,r[6]=o*p+a*x+l*M,r[1]=c*y+h*v+f*b,r[4]=c*g+h*S+f*T,r[7]=c*p+h*x+f*M,r[2]=u*y+d*v+m*b,r[5]=u*g+d*S+m*T,r[8]=u*p+d*x+m*M,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=h*o-a*c,u=a*l-h*r,d=c*r-o*l,m=t*f+i*u+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return e[0]=f*y,e[1]=(s*c-h*i)*y,e[2]=(a*i-s*o)*y,e[3]=u*y,e[4]=(h*t-s*l)*y,e[5]=(s*r-a*t)*y,e[6]=d*y,e[7]=(i*l-c*t)*y,e[8]=(o*t-i*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Ir("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(_d.makeScale(e,t)),this}rotate(e){return Ir("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(_d.makeRotation(-e)),this}translate(e,t){return Ir("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(_d.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Np.prototype.isMatrix3=!0;var st=Np,_d=new st,Eg=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wg=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function NM(){let n={enabled:!0,workingColorSpace:Ya,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Dt&&(s.r=As(s.r),s.g=As(s.g),s.b=As(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Dt&&(s.r=Lo(s.r),s.g=Lo(s.g),s.b=Lo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Us?$a:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ya]:{primaries:e,whitePoint:i,transfer:$a,toXYZ:Eg,fromXYZ:wg,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ln},outputColorSpaceConfig:{drawingBufferColorSpace:ln}},[ln]:{primaries:e,whitePoint:i,transfer:Dt,toXYZ:Eg,fromXYZ:wg,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ln}}}),n}var St=NM();function As(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Lo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var mo,Uh=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{mo===void 0&&(mo=Za("canvas")),mo.width=e.width,mo.height=e.height;let s=mo.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=mo}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Za("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=As(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(As(t[i]/255)*255):t[i]=As(t[i]);return{data:t,width:e.width,height:e.height}}else return Ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},UM=0,Oo=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:UM++}),this.uuid=zs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Md(s[o].image)):r.push(Md(s[o]))}else r=Md(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Md(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Uh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ke("Texture: Unable to serialize Texture."),{})}var zM=0,Sd=new I,Jn=class n extends rs{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=is,s=is,r=Zn,o=Ls,a=yi,l=kn,c=n.DEFAULT_ANISOTROPY,h=Us){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zM++}),this.uuid=zs(),this.name="",this.source=new Oo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new se(0,0),this.repeat=new se(1,1),this.center=new se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Sd).x}get height(){return this.source.getSize(Sd).y}get depth(){return this.source.getSize(Sd).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ke(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==up)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ii:e.x=e.x-Math.floor(e.x);break;case is:e.x=e.x<0?0:1;break;case Lh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ii:e.y=e.y-Math.floor(e.y);break;case is:e.y=e.y<0?0:1;break;case Lh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Jn.DEFAULT_IMAGE=null;Jn.DEFAULT_MAPPING=up;Jn.DEFAULT_ANISOTROPY=1;var Up=class Up{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],m=l[9],y=l[2],g=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-y)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+y)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,x=(d+1)/2,b=(p+1)/2,T=(h+u)/4,M=(f+y)/4,E=(m+g)/4;return S>x&&S>b?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=T/i,r=M/i):x>b?x<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),i=T/s,r=E/s):b<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),i=M/r,s=E/r),this.set(i,s,r,t),this}let v=Math.sqrt((g-m)*(g-m)+(f-y)*(f-y)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(f-y)/v,this.z=(u-h)/v,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this.z=yt(this.z,e.z,t.z),this.w=yt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this.z=yt(this.z,e,t),this.w=yt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(yt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Up.prototype.isVector4=!0;var jt=Up,zh=class extends rs{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new jt(0,0,e,t),this.scissorTest=!1,this.viewport=new jt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Jn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Zn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Oo(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Kt=class extends zh{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ja=class extends Jn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=is,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Oh=class extends Jn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=is,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var au=class au{constructor(e,t,i,s,r,o,a,l,c,h,f,u,d,m,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,h,f,u,d,m,y,g)}set(e,t,i,s,r,o,a,l,c,h,f,u,d,m,y,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=u,p[3]=d,p[7]=m,p[11]=y,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new au().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/go.setFromMatrixColumn(e,0).length(),r=1/go.setFromMatrixColumn(e,1).length(),o=1/go.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=o*h,d=o*f,m=a*h,y=a*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=d+m*c,t[5]=u-y*c,t[9]=-a*l,t[2]=y-u*c,t[6]=m+d*c,t[10]=o*l}else if(e.order==="YXZ"){let u=l*h,d=l*f,m=c*h,y=c*f;t[0]=u+y*a,t[4]=m*a-d,t[8]=o*c,t[1]=o*f,t[5]=o*h,t[9]=-a,t[2]=d*a-m,t[6]=y+u*a,t[10]=o*l}else if(e.order==="ZXY"){let u=l*h,d=l*f,m=c*h,y=c*f;t[0]=u-y*a,t[4]=-o*f,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*h,t[9]=y-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let u=o*h,d=o*f,m=a*h,y=a*f;t[0]=l*h,t[4]=m*c-d,t[8]=u*c+y,t[1]=l*f,t[5]=y*c+u,t[9]=d*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let u=o*l,d=o*c,m=a*l,y=a*c;t[0]=l*h,t[4]=y-u*f,t[8]=m*f+d,t[1]=f,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*f+m,t[10]=u-y*f}else if(e.order==="XZY"){let u=o*l,d=o*c,m=a*l,y=a*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=u*f+y,t[5]=o*h,t[9]=d*f-m,t[2]=m*f-d,t[6]=a*h,t[10]=y*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(OM,e,FM)}lookAt(e,t,i){let s=this.elements;return pi.subVectors(e,t),pi.lengthSq()===0&&(pi.z=1),pi.normalize(),$s.crossVectors(i,pi),$s.lengthSq()===0&&(Math.abs(i.z)===1?pi.x+=1e-4:pi.z+=1e-4,pi.normalize(),$s.crossVectors(i,pi)),$s.normalize(),$c.crossVectors(pi,$s),s[0]=$s.x,s[4]=$c.x,s[8]=pi.x,s[1]=$s.y,s[5]=$c.y,s[9]=pi.y,s[2]=$s.z,s[6]=$c.z,s[10]=pi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],f=i[5],u=i[9],d=i[13],m=i[2],y=i[6],g=i[10],p=i[14],v=i[3],S=i[7],x=i[11],b=i[15],T=s[0],M=s[4],E=s[8],C=s[12],A=s[1],D=s[5],N=s[9],F=s[13],L=s[2],k=s[6],X=s[10],B=s[14],ee=s[3],H=s[7],$=s[11],Q=s[15];return r[0]=o*T+a*A+l*L+c*ee,r[4]=o*M+a*D+l*k+c*H,r[8]=o*E+a*N+l*X+c*$,r[12]=o*C+a*F+l*B+c*Q,r[1]=h*T+f*A+u*L+d*ee,r[5]=h*M+f*D+u*k+d*H,r[9]=h*E+f*N+u*X+d*$,r[13]=h*C+f*F+u*B+d*Q,r[2]=m*T+y*A+g*L+p*ee,r[6]=m*M+y*D+g*k+p*H,r[10]=m*E+y*N+g*X+p*$,r[14]=m*C+y*F+g*B+p*Q,r[3]=v*T+S*A+x*L+b*ee,r[7]=v*M+S*D+x*k+b*H,r[11]=v*E+S*N+x*X+b*$,r[15]=v*C+S*F+x*B+b*Q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],f=e[6],u=e[10],d=e[14],m=e[3],y=e[7],g=e[11],p=e[15],v=l*d-c*u,S=a*d-c*f,x=a*u-l*f,b=o*d-c*h,T=o*u-l*h,M=o*f-a*h;return t*(y*v-g*S+p*x)-i*(m*v-g*b+p*T)+s*(m*S-y*b+p*M)-r*(m*x-y*T+g*M)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=e[9],u=e[10],d=e[11],m=e[12],y=e[13],g=e[14],p=e[15],v=t*a-i*o,S=t*l-s*o,x=t*c-r*o,b=i*l-s*a,T=i*c-r*a,M=s*c-r*l,E=h*y-f*m,C=h*g-u*m,A=h*p-d*m,D=f*g-u*y,N=f*p-d*y,F=u*p-d*g,L=v*F-S*N+x*D+b*A-T*C+M*E;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/L;return e[0]=(a*F-l*N+c*D)*k,e[1]=(s*N-i*F-r*D)*k,e[2]=(y*M-g*T+p*b)*k,e[3]=(u*T-f*M-d*b)*k,e[4]=(l*A-o*F-c*C)*k,e[5]=(t*F-s*A+r*C)*k,e[6]=(g*x-m*M-p*S)*k,e[7]=(h*M-u*x+d*S)*k,e[8]=(o*N-a*A+c*E)*k,e[9]=(i*A-t*N-r*E)*k,e[10]=(m*T-y*x+p*v)*k,e[11]=(f*x-h*T-d*v)*k,e[12]=(a*C-o*D-l*E)*k,e[13]=(t*D-i*C+s*E)*k,e[14]=(y*S-m*b-g*v)*k,e[15]=(h*b-f*S+u*v)*k,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,f=a+a,u=r*c,d=r*h,m=r*f,y=o*h,g=o*f,p=a*f,v=l*c,S=l*h,x=l*f,b=i.x,T=i.y,M=i.z;return s[0]=(1-(y+p))*b,s[1]=(d+x)*b,s[2]=(m-S)*b,s[3]=0,s[4]=(d-x)*T,s[5]=(1-(u+p))*T,s[6]=(g+v)*T,s[7]=0,s[8]=(m+S)*M,s[9]=(g-v)*M,s[10]=(1-(u+y))*M,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=go.set(s[0],s[1],s[2]).length(),a=go.set(s[4],s[5],s[6]).length(),l=go.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Hi.copy(this);let c=1/o,h=1/a,f=1/l;return Hi.elements[0]*=c,Hi.elements[1]*=c,Hi.elements[2]*=c,Hi.elements[4]*=h,Hi.elements[5]*=h,Hi.elements[6]*=h,Hi.elements[8]*=f,Hi.elements[9]*=f,Hi.elements[10]*=f,t.setFromRotationMatrix(Hi),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,s,r,o,a=Ci,l=!1){let c=this.elements,h=2*r/(t-e),f=2*r/(i-s),u=(t+e)/(t-e),d=(i+s)/(i-s),m,y;if(l)m=r/(o-r),y=o*r/(o-r);else if(a===Ci)m=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===Uo)m=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Ci,l=!1){let c=this.elements,h=2/(t-e),f=2/(i-s),u=-(t+e)/(t-e),d=-(i+s)/(i-s),m,y;if(l)m=1/(o-r),y=o/(o-r);else if(a===Ci)m=-2/(o-r),y=-(o+r)/(o-r);else if(a===Uo)m=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};au.prototype.isMatrix4=!0;var it=au,go=new I,Hi=new it,OM=new I(0,0,0),FM=new I(1,1,1),$s=new I,$c=new I,pi=new I,Rg=new it,Ag=new Sn,jn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-yt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(yt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-yt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(yt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Rg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Rg,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ag.setFromEuler(this),this.setFromQuaternion(Ag,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};jn.DEFAULT_ORDER="XYZ";var Fo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},BM=0,Cg=new I,xo=new Sn,Ss=new it,Zc=new I,Ia=new I,kM=new I,HM=new Sn,Pg=new I(1,0,0),Ig=new I(0,1,0),Dg=new I(0,0,1),Lg={type:"added"},GM={type:"removed"},vo={type:"childadded",child:null},bd={type:"childremoved",child:null},hn=class n extends rs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:BM++}),this.uuid=zs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new I,t=new jn,i=new Sn,s=new I(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new it},normalMatrix:{value:new st}}),this.matrix=new it,this.matrixWorld=new it,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return xo.setFromAxisAngle(e,t),this.quaternion.multiply(xo),this}rotateOnWorldAxis(e,t){return xo.setFromAxisAngle(e,t),this.quaternion.premultiply(xo),this}rotateX(e){return this.rotateOnAxis(Pg,e)}rotateY(e){return this.rotateOnAxis(Ig,e)}rotateZ(e){return this.rotateOnAxis(Dg,e)}translateOnAxis(e,t){return Cg.copy(e).applyQuaternion(this.quaternion),this.position.add(Cg.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Pg,e)}translateY(e){return this.translateOnAxis(Ig,e)}translateZ(e){return this.translateOnAxis(Dg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ss.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Zc.copy(e):Zc.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ia.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ss.lookAt(Ia,Zc,this.up):Ss.lookAt(Zc,Ia,this.up),this.quaternion.setFromRotationMatrix(Ss),s&&(Ss.extractRotation(s.matrixWorld),xo.setFromRotationMatrix(Ss),this.quaternion.premultiply(xo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(et("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Lg),vo.child=e,this.dispatchEvent(vo),vo.child=null):et("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(GM),bd.child=e,this.dispatchEvent(bd),bd.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ss.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ss.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ss),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Lg),vo.child=e,this.dispatchEvent(vo),vo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ia,e,kM),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ia,HM,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),f=o(e.shapes),u=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};hn.DEFAULT_UP=new I(0,1,0);hn.DEFAULT_MATRIX_AUTO_UPDATE=!0;hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ot=class extends hn{constructor(){super(),this.isGroup=!0,this.type="Group"}},VM={type:"move"},Bo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ot,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ot,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ot,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let y of e.hand.values()){let g=t.getJointPose(y,i),p=this._getHandJoint(c,y);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,m=.005;c.inputState.pinching&&u>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(VM)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ot;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Vx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zs={h:0,s:0,l:0},Jc={h:0,s:0,l:0};function Td(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Oe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ln){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,St.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=St.workingColorSpace){return this.r=e,this.g=t,this.b=i,St.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=St.workingColorSpace){if(e=bp(e,1),t=yt(t,0,1),i=yt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Td(o,r,e+1/3),this.g=Td(o,r,e),this.b=Td(o,r,e-1/3)}return St.colorSpaceToWorking(this,s),this}setStyle(e,t=ln){function i(r){r!==void 0&&parseFloat(r)<1&&Ke("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ke("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ln){let i=Vx[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=As(e.r),this.g=As(e.g),this.b=As(e.b),this}copyLinearToSRGB(e){return this.r=Lo(e.r),this.g=Lo(e.g),this.b=Lo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ln){return St.workingToColorSpace(Bn.copy(this),e),Math.round(yt(Bn.r*255,0,255))*65536+Math.round(yt(Bn.g*255,0,255))*256+Math.round(yt(Bn.b*255,0,255))}getHexString(e=ln){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=St.workingColorSpace){St.workingToColorSpace(Bn.copy(this),t);let i=Bn.r,s=Bn.g,r=Bn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=St.workingColorSpace){return St.workingToColorSpace(Bn.copy(this),t),e.r=Bn.r,e.g=Bn.g,e.b=Bn.b,e}getStyle(e=ln){St.workingToColorSpace(Bn.copy(this),e);let t=Bn.r,i=Bn.g,s=Bn.b;return e!==ln?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Zs),this.setHSL(Zs.h+e,Zs.s+t,Zs.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Zs),e.getHSL(Jc);let i=Va(Zs.h,Jc.h,t),s=Va(Zs.s,Jc.s,t),r=Va(Zs.l,Jc.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Bn=new Oe;Oe.NAMES=Vx;var Ka=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Oe(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Lr=class extends hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new jn,this.environmentIntensity=1,this.environmentRotation=new jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Gi=new I,bs=new I,Ed=new I,Ts=new I,yo=new I,_o=new I,Ng=new I,wd=new I,Rd=new I,Ad=new I,Cd=new jt,Pd=new jt,Id=new jt,Rs=class n{constructor(e=new I,t=new I,i=new I){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Gi.subVectors(e,t),s.cross(Gi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Gi.subVectors(s,t),bs.subVectors(i,t),Ed.subVectors(e,t);let o=Gi.dot(Gi),a=Gi.dot(bs),l=Gi.dot(Ed),c=bs.dot(bs),h=bs.dot(Ed),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-a*h)*u,m=(o*h-a*l)*u;return r.set(1-d-m,m,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Ts)===null?!1:Ts.x>=0&&Ts.y>=0&&Ts.x+Ts.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,Ts)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ts.x),l.addScaledVector(o,Ts.y),l.addScaledVector(a,Ts.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return Cd.setScalar(0),Pd.setScalar(0),Id.setScalar(0),Cd.fromBufferAttribute(e,t),Pd.fromBufferAttribute(e,i),Id.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Cd,r.x),o.addScaledVector(Pd,r.y),o.addScaledVector(Id,r.z),o}static isFrontFacing(e,t,i,s){return Gi.subVectors(i,t),bs.subVectors(e,t),Gi.cross(bs).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Gi.subVectors(this.c,this.b),bs.subVectors(this.a,this.b),Gi.cross(bs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;yo.subVectors(s,i),_o.subVectors(r,i),wd.subVectors(e,i);let l=yo.dot(wd),c=_o.dot(wd);if(l<=0&&c<=0)return t.copy(i);Rd.subVectors(e,s);let h=yo.dot(Rd),f=_o.dot(Rd);if(h>=0&&f<=h)return t.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(i).addScaledVector(yo,o);Ad.subVectors(e,r);let d=yo.dot(Ad),m=_o.dot(Ad);if(m>=0&&d<=m)return t.copy(r);let y=d*c-l*m;if(y<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(i).addScaledVector(_o,a);let g=h*m-d*f;if(g<=0&&f-h>=0&&d-m>=0)return Ng.subVectors(r,s),a=(f-h)/(f-h+(d-m)),t.copy(s).addScaledVector(Ng,a);let p=1/(g+y+u);return o=y*p,a=u*p,t.copy(i).addScaledVector(yo,o).addScaledVector(_o,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},os=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Vi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Vi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Vi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Vi):Vi.fromBufferAttribute(r,o),Vi.applyMatrix4(e.matrixWorld),this.expandByPoint(Vi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),jc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),jc.copy(i.boundingBox)),jc.applyMatrix4(e.matrixWorld),this.union(jc)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Vi),Vi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Da),Kc.subVectors(this.max,Da),Mo.subVectors(e.a,Da),So.subVectors(e.b,Da),bo.subVectors(e.c,Da),Js.subVectors(So,Mo),js.subVectors(bo,So),Rr.subVectors(Mo,bo);let t=[0,-Js.z,Js.y,0,-js.z,js.y,0,-Rr.z,Rr.y,Js.z,0,-Js.x,js.z,0,-js.x,Rr.z,0,-Rr.x,-Js.y,Js.x,0,-js.y,js.x,0,-Rr.y,Rr.x,0];return!Dd(t,Mo,So,bo,Kc)||(t=[1,0,0,0,1,0,0,0,1],!Dd(t,Mo,So,bo,Kc))?!1:(Qc.crossVectors(Js,js),t=[Qc.x,Qc.y,Qc.z],Dd(t,Mo,So,bo,Kc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Vi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Vi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Es[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Es[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Es[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Es[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Es[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Es[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Es[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Es[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Es),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Es=[new I,new I,new I,new I,new I,new I,new I,new I],Vi=new I,jc=new os,Mo=new I,So=new I,bo=new I,Js=new I,js=new I,Rr=new I,Da=new I,Kc=new I,Qc=new I,Ar=new I;function Dd(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Ar.fromArray(n,r);let a=s.x*Math.abs(Ar.x)+s.y*Math.abs(Ar.y)+s.z*Math.abs(Ar.z),l=e.dot(Ar),c=t.dot(Ar),h=i.dot(Ar);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var dn=new I,eh=new se,WM=0,tn=class extends rs{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:WM++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Mp,this.updateRanges=[],this.gpuType=Li,this.version=0,this._normalizationScale=e!==void 0?Zu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)eh.fromBufferAttribute(this,t),eh.applyMatrix3(e),this.setXY(t,eh.x,eh.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)dn.fromBufferAttribute(this,t),dn.applyMatrix3(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)dn.fromBufferAttribute(this,t),dn.applyMatrix4(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)dn.fromBufferAttribute(this,t),dn.applyNormalMatrix(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)dn.fromBufferAttribute(this,t),dn.transformDirection(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ep(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):wp(e,this.array)}};var Qa=class extends tn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var el=class extends tn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Ye=class extends tn{constructor(e,t,i){super(new Float32Array(e),t,i)}},XM=new os,La=new I,Ld=new I,as=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):XM.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;La.subVectors(e,this.center);let t=La.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(La,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ld.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(La.copy(e.center).add(Ld)),this.expandByPoint(La.copy(e.center).sub(Ld))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},qM=0,Ai=new it,Nd=new hn,To=new I,mi=new os,Na=new os,An=new I,At=class n extends rs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qM++}),this.uuid=zs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(xM(e)?el:Qa)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new st().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ai.makeRotationFromQuaternion(e),this.applyMatrix4(Ai),this}rotateX(e){return Ai.makeRotationX(e),this.applyMatrix4(Ai),this}rotateY(e){return Ai.makeRotationY(e),this.applyMatrix4(Ai),this}rotateZ(e){return Ai.makeRotationZ(e),this.applyMatrix4(Ai),this}translate(e,t,i){return Ai.makeTranslation(e,t,i),this.applyMatrix4(Ai),this}scale(e,t,i){return Ai.makeScale(e,t,i),this.applyMatrix4(Ai),this}lookAt(e){return Nd.lookAt(e),Nd.updateMatrix(),this.applyMatrix4(Nd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(To).negate(),this.translate(To.x,To.y,To.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ye(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new os);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){et("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];mi.setFromBufferAttribute(r),this.morphTargetsRelative?(An.addVectors(this.boundingBox.min,mi.min),this.boundingBox.expandByPoint(An),An.addVectors(this.boundingBox.max,mi.max),this.boundingBox.expandByPoint(An)):(this.boundingBox.expandByPoint(mi.min),this.boundingBox.expandByPoint(mi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&et('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new as);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){et("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){let i=this.boundingSphere.center;if(mi.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Na.setFromBufferAttribute(a),this.morphTargetsRelative?(An.addVectors(mi.min,Na.min),mi.expandByPoint(An),An.addVectors(mi.max,Na.max),mi.expandByPoint(An)):(mi.expandByPoint(Na.min),mi.expandByPoint(Na.max))}mi.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)An.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(An));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)An.fromBufferAttribute(a,c),l&&(To.fromBufferAttribute(e,c),An.add(To)),s=Math.max(s,i.distanceToSquared(An))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&et('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){et("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new tn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let C=0;C<i.count;C++)a[C]=new I,l[C]=new I;let h=new I,f=new I,u=new I,d=new se,m=new se,y=new se,g=new I,p=new I;function v(C,A,D){c[C]=c[A]=c[D]=1,h.fromBufferAttribute(i,C),f.fromBufferAttribute(i,A),u.fromBufferAttribute(i,D),d.fromBufferAttribute(r,C),m.fromBufferAttribute(r,A),y.fromBufferAttribute(r,D),f.sub(h),u.sub(h),m.sub(d),y.sub(d);let N=1/(m.x*y.y-y.x*m.y);isFinite(N)&&(g.copy(f).multiplyScalar(y.y).addScaledVector(u,-m.y).multiplyScalar(N),p.copy(u).multiplyScalar(m.x).addScaledVector(f,-y.x).multiplyScalar(N),a[C].add(g),a[A].add(g),a[D].add(g),l[C].add(p),l[A].add(p),l[D].add(p))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let C=0,A=S.length;C<A;++C){let D=S[C],N=D.start,F=D.count;for(let L=N,k=N+F;L<k;L+=3)v(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let x=new I,b=new I,T=new I,M=new I;function E(C){T.fromBufferAttribute(s,C),M.copy(T);let A=a[C];x.copy(A),x.sub(T.multiplyScalar(T.dot(A))).normalize(),b.crossVectors(M,A);let N=b.dot(l[C])<0?-1:1;o.setXYZW(C,x.x,x.y,x.z,N)}for(let C=0,A=i.count;C<A;++C)c[C]&&E(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new tn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let s=new I,r=new I,o=new I,a=new I,l=new I,c=new I,h=new I,f=new I;if(e)for(let u=0,d=e.count;u<d;u+=3){let m=e.getX(u+0),y=e.getX(u+1),g=e.getX(u+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,g),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,g),a.add(h),l.add(h),c.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,d=t.count;u<d;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)An.fromBufferAttribute(e,t),An.normalize(),e.setXYZ(t,An.x,An.y,An.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),d=0,m=0;for(let y=0,g=l.length;y<g;y++){a.isInterleavedBufferAttribute?d=l[y]*a.data.stride+a.offset:d=l[y]*h;for(let p=0;p<h;p++)u[m++]=c[d++]}return new tn(u,h,f)}if(this.index===null)return Ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=e(u,i);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},tl=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Mp,this.updateRanges=[],this.version=0,this.uuid=zs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Ug(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Ug(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Ug(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=zs()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var $n=new I,ko=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?Zu(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)$n.fromBufferAttribute(this,t),$n.applyMatrix4(e),this.setXYZ(t,$n.x,$n.y,$n.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)$n.fromBufferAttribute(this,t),$n.applyNormalMatrix(e),this.setXYZ(t,$n.x,$n.y,$n.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)$n.fromBufferAttribute(this,t),$n.transformDirection(e),this.setXYZ(t,$n.x,$n.y,$n.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Ja("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new tn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ja("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ep(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):wp(e,this.data.array)}},Ud=new I,YM=new I,$M=new st,Wi=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Ud.subVectors(i,t).cross(YM.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Ud),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||$M.getNormalMatrix(e),s=this.coplanarPoint(Ud).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ZM=0,Pi=class extends rs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ZM++}),this.uuid=zs(),this.name="",this.type="Material",this.blending=rr,this.side=sr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=lp,this.blendDst=cp,this.blendEquation=Di,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Oe(0,0,0),this.blendAlpha=0,this.depthFunc=No,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Lx,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Eh,this.stencilZFail=Eh,this.stencilZPass=Eh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ke(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Oe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Wi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new se().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new se().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ho=class extends Pi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Oe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Eo,Ua=new I,wo=new I,Ro=new I,Ao=new se,za=new se,Wx=new it,th=new I,Oa=new I,nh=new I,zg=new se,zd=new se,Og=new se,nl=class extends hn{constructor(e=new Ho){if(super(),this.isSprite=!0,this.type="Sprite",Eo===void 0){Eo=new At;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new tl(t,5);Eo.setIndex([0,1,2,0,2,3]),Eo.setAttribute("position",new ko(i,3,0,!1)),Eo.setAttribute("uv",new ko(i,2,3,!1))}this.geometry=Eo,this.material=e,this.center=new se(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&et('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),wo.setFromMatrixScale(this.matrixWorld),Wx.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ro.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&wo.multiplyScalar(-Ro.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;ih(th.set(-.5,-.5,0),Ro,o,wo,s,r),ih(Oa.set(.5,-.5,0),Ro,o,wo,s,r),ih(nh.set(.5,.5,0),Ro,o,wo,s,r),zg.set(0,0),zd.set(1,0),Og.set(1,1);let a=e.ray.intersectTriangle(th,Oa,nh,!1,Ua);if(a===null&&(ih(Oa.set(-.5,.5,0),Ro,o,wo,s,r),zd.set(0,1),a=e.ray.intersectTriangle(th,nh,Oa,!1,Ua),a===null))return;let l=e.ray.origin.distanceTo(Ua);l<e.near||l>e.far||t.push({distance:l,point:Ua.clone(),uv:Rs.getInterpolation(Ua,th,Oa,nh,zg,zd,Og,new se),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function ih(n,e,t,i,s,r){Ao.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(za.x=r*Ao.x-s*Ao.y,za.y=s*Ao.x+r*Ao.y):za.copy(Ao),n.copy(e),n.x+=za.x,n.y+=za.y,n.applyMatrix4(Wx)}var ws=new I,Od=new I,sh=new I,rh=new I,Nr=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ws)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ws.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ws.copy(this.origin).addScaledVector(this.direction,t),ws.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Od.copy(e).add(t).multiplyScalar(.5),sh.copy(t).sub(e).normalize(),rh.copy(this.origin).sub(Od);let r=e.distanceTo(t)*.5,o=-this.direction.dot(sh),a=rh.dot(this.direction),l=-rh.dot(sh),c=rh.lengthSq(),h=Math.abs(1-o*o),f,u,d,m;if(h>0)if(f=o*l-a,u=o*a-l,m=r*h,f>=0)if(u>=-m)if(u<=m){let y=1/h;f*=y,u*=y,d=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u<=-m?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=m?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Od).addScaledVector(sh,u),d}intersectSphere(e,t){if(e.radius<0)return null;ws.subVectors(e.center,this.origin);let i=ws.dot(this.direction),s=ws.dot(ws)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(a=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,ws)!==null}intersectTriangle(e,t,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=e.x-o.x,u=e.y-o.y,d=e.z-o.z,m=t.x-o.x,y=t.y-o.y,g=t.z-o.z,p=i.x-o.x,v=i.y-o.y,S=i.z-o.z,x=Math.abs(l),b=Math.abs(c),T=Math.abs(h),M,E,C,A,D,N,F,L,k,X,B,ee;if(x>=b&&x>=T?(C=l,N=f,k=m,ee=p,l>=0?(M=c,E=h,A=u,D=d,F=y,L=g,X=v,B=S):(M=h,E=c,A=d,D=u,F=g,L=y,X=S,B=v)):b>=T?(C=c,N=u,k=y,ee=v,c>=0?(M=h,E=l,A=d,D=f,F=g,L=m,X=S,B=p):(M=l,E=h,A=f,D=d,F=m,L=g,X=p,B=S)):(C=h,N=d,k=g,ee=S,h>=0?(M=l,E=c,A=f,D=u,F=m,L=y,X=p,B=v):(M=c,E=l,A=u,D=f,F=y,L=m,X=v,B=p)),C===0)return null;let H=M/C,$=E/C,Q=1/C,Se=A-H*N,Ne=D-$*N,Y=F-H*k,j=L-$*k,ae=X-H*ee,de=B-$*ee,le=ae*j-de*Y,Re=Se*de-Ne*ae,at=Y*Ne-j*Se;if(s){if(le<0||Re<0||at<0)return null}else if((le<0||Re<0||at<0)&&(le>0||Re>0||at>0))return null;let Ge=le+Re+at;if(Ge===0)return null;let nt=Q*(le*N+Re*k+at*ee);return(Ge>0?nt<0:nt>0)?null:this.at(nt/Ge,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Cn=class extends Pi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=hp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Fg=new it,Cr=new Nr,oh=new as,Bg=new I,ah=new I,lh=new I,ch=new I,Fd=new I,hh=new I,kg=new I,uh=new I,oe=class extends hn{constructor(e=new At,t=new Cn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){hh.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&(Fd.fromBufferAttribute(f,e),o?hh.addScaledVector(Fd,h):hh.addScaledVector(Fd.sub(t),h))}t.add(hh)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),oh.copy(i.boundingSphere),oh.applyMatrix4(r),Cr.copy(e.ray).recast(e.near),!(oh.containsPoint(Cr.origin)===!1&&(Cr.intersectSphere(oh,Bg)===null||Cr.origin.distanceToSquared(Bg)>(e.far-e.near)**2))&&(Fg.copy(r).invert(),Cr.copy(e.ray).applyMatrix4(Fg),!(i.boundingBox!==null&&Cr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Cr)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,y=u.length;m<y;m++){let g=u[m],p=o[g.materialIndex],v=Math.max(g.start,d.start),S=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let x=v,b=S;x<b;x+=3){let T=a.getX(x),M=a.getX(x+1),E=a.getX(x+2);s=fh(this,p,e,i,c,h,f,T,M,E),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),y=Math.min(a.count,d.start+d.count);for(let g=m,p=y;g<p;g+=3){let v=a.getX(g),S=a.getX(g+1),x=a.getX(g+2);s=fh(this,o,e,i,c,h,f,v,S,x),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,y=u.length;m<y;m++){let g=u[m],p=o[g.materialIndex],v=Math.max(g.start,d.start),S=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let x=v,b=S;x<b;x+=3){let T=x,M=x+1,E=x+2;s=fh(this,p,e,i,c,h,f,T,M,E),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let g=m,p=y;g<p;g+=3){let v=g,S=g+1,x=g+2;s=fh(this,o,e,i,c,h,f,v,S,x),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function JM(n,e,t,i,s,r,o,a){let l;if(e.side===Nn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===sr,a),l===null)return null;uh.copy(a),uh.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(uh);return c<t.near||c>t.far?null:{distance:c,point:uh.clone(),object:n}}function fh(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,ah),n.getVertexPosition(l,lh),n.getVertexPosition(c,ch);let h=JM(n,e,t,i,ah,lh,ch,kg);if(h){let f=new I;Rs.getBarycoord(kg,ah,lh,ch,f),s&&(h.uv=Rs.getInterpolatedAttribute(s,a,l,c,f,new se)),r&&(h.uv1=Rs.getInterpolatedAttribute(r,a,l,c,f,new se)),o&&(h.normal=Rs.getInterpolatedAttribute(o,a,l,c,f,new I),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new I,materialIndex:0};Rs.getNormal(ah,lh,ch,u.normal),h.face=u,h.barycoord=f}return h}var Ps=class extends Jn{constructor(e=null,t=1,i=1,s,r,o,a,l,c=cn,h=cn,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Go=class extends tn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Co=new it,Hg=new it,dh=[],Gg=new os,jM=new it,Fa=new oe,Ba=new as,gi=class extends oe{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Go(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,jM)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new os),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Co),Gg.copy(e.boundingBox).applyMatrix4(Co),this.boundingBox.union(Gg)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new as),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Co),Ba.copy(e.boundingSphere).applyMatrix4(Co),this.boundingSphere.union(Ba)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Fa.geometry=this.geometry,Fa.material=this.material,Fa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ba.copy(this.boundingSphere),Ba.applyMatrix4(i),e.ray.intersectsSphere(Ba)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Co),Hg.multiplyMatrices(i,Co),Fa.matrixWorld=Hg,Fa.raycast(e,dh);for(let o=0,a=dh.length;o<a;o++){let l=dh[o];l.instanceId=r,l.object=this,t.push(l)}dh.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Go(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ps(new Float32Array(s*this.count),s,this.count,mu,Li));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Pr=new as,KM=new se(.5,.5),ph=new I,Qs=class{constructor(e=new Wi,t=new Wi,i=new Wi,s=new Wi,r=new Wi,o=new Wi){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ci,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],m=r[8],y=r[9],g=r[10],p=r[11],v=r[12],S=r[13],x=r[14],b=r[15];if(s[0].setComponents(c-o,d-h,p-m,b-v).normalize(),s[1].setComponents(c+o,d+h,p+m,b+v).normalize(),s[2].setComponents(c+a,d+f,p+y,b+S).normalize(),s[3].setComponents(c-a,d-f,p-y,b-S).normalize(),i)s[4].setComponents(l,u,g,x).normalize(),s[5].setComponents(c-l,d-u,p-g,b-x).normalize();else if(s[4].setComponents(c-l,d-u,p-g,b-x).normalize(),t===Ci)s[5].setComponents(c+l,d+u,p+g,b+x).normalize();else if(t===Uo)s[5].setComponents(l,u,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Pr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Pr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Pr)}intersectsSprite(e){Pr.center.set(0,0,0);let t=KM.distanceTo(e.center);return Pr.radius=.7071067811865476+t,Pr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Pr)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(ph.x=s.normal.x>0?e.max.x:e.min.x,ph.y=s.normal.y>0?e.max.y:e.min.y,ph.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ph)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Vg=new it,Fh=class n{constructor(){this.coordinateSystem=Ci,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Vg.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Qs),i[s].setFromProjectionMatrix(Vg,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Qs),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Vo=class extends Pi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Oe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Bh=new I,kh=new I,Wg=new it,ka=new Nr,mh=new as,Bd=new I,Xg=new I,Hh=class extends hn{constructor(e=new At,t=new Vo){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Bh.fromBufferAttribute(t,s-1),kh.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Bh.distanceTo(kh);e.setAttribute("lineDistance",new Ye(i,1))}else Ke("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),mh.copy(i.boundingSphere),mh.applyMatrix4(s),mh.radius+=r,e.ray.intersectsSphere(mh)===!1)return;Wg.copy(s).invert(),ka.copy(e.ray).applyMatrix4(Wg);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){let d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let y=d,g=m-1;y<g;y+=c){let p=h.getX(y),v=h.getX(y+1),S=gh(this,e,ka,l,p,v,y);S&&t.push(S)}if(this.isLineLoop){let y=h.getX(m-1),g=h.getX(d),p=gh(this,e,ka,l,y,g,m-1);p&&t.push(p)}}else{let d=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let y=d,g=m-1;y<g;y+=c){let p=gh(this,e,ka,l,y,y+1,y);p&&t.push(p)}if(this.isLineLoop){let y=gh(this,e,ka,l,m-1,d,m-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function gh(n,e,t,i,s,r,o){let a=n.geometry.attributes.position;if(Bh.fromBufferAttribute(a,s),kh.fromBufferAttribute(a,r),t.distanceSqToSegment(Bh,kh,Bd,Xg)>i)return;Bd.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Bd);if(!(c<e.near||c>e.far))return{distance:c,point:Xg.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var qg=new I,Yg=new I,il=class extends Hh{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)qg.fromBufferAttribute(t,s),Yg.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+qg.distanceTo(Yg);e.setAttribute("lineDistance",new Ye(i,1))}else Ke("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Wo=class extends Pi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Oe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},$g=new it,$d=new Nr,xh=new as,vh=new I,Ur=class extends hn{constructor(e=new At,t=new Wo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),xh.copy(i.boundingSphere),xh.applyMatrix4(s),xh.radius+=r,e.ray.intersectsSphere(xh)===!1)return;$g.copy(s).invert(),$d.copy(e.ray).applyMatrix4($g);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,f=i.attributes.position;if(c!==null){let u=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let m=u,y=d;m<y;m++){let g=c.getX(m);vh.fromBufferAttribute(f,g),Zg(vh,g,l,s,e,t,this)}}else{let u=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let m=u,y=d;m<y;m++)vh.fromBufferAttribute(f,m),Zg(vh,m,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Zg(n,e,t,i,s,r,o){let a=$d.distanceSqToPoint(n);if(a<t){let l=new I;$d.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var sl=class extends Jn{constructor(e=[],t=Wr,i,s,r,o,a,l,c,h){super(e,t,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Is=class extends Jn{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Xi=class extends Jn{constructor(e,t,i=Yi,s,r,o,a=cn,l=cn,c,h=Cs,f=1){if(h!==Cs&&h!==$i)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Oo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},rl=class extends Xi{constructor(e,t=Yi,i=Wr,s,r,o=cn,a=cn,l,c=Cs){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,i,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ol=class extends Jn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ue=class n extends At{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,d=0;m("z","y","x",-1,-1,i,t,e,o,r,0),m("z","y","x",1,-1,i,t,-e,o,r,1),m("x","z","y",1,1,e,i,t,s,o,2),m("x","z","y",1,-1,e,i,-t,s,o,3),m("x","y","z",1,-1,e,t,i,s,r,4),m("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Ye(c,3)),this.setAttribute("normal",new Ye(h,3)),this.setAttribute("uv",new Ye(f,2));function m(y,g,p,v,S,x,b,T,M,E,C){let A=x/M,D=b/E,N=x/2,F=b/2,L=T/2,k=M+1,X=E+1,B=0,ee=0,H=new I;for(let $=0;$<X;$++){let Q=$*D-F;for(let Se=0;Se<k;Se++){let Ne=Se*A-N;H[y]=Ne*v,H[g]=Q*S,H[p]=L,c.push(H.x,H.y,H.z),H[y]=0,H[g]=0,H[p]=T>0?1:-1,h.push(H.x,H.y,H.z),f.push(Se/M),f.push(1-$/E),B+=1}}for(let $=0;$<E;$++)for(let Q=0;Q<M;Q++){let Se=u+Q+k*$,Ne=u+Q+k*($+1),Y=u+(Q+1)+k*($+1),j=u+(Q+1)+k*$;l.push(Se,Ne,j),l.push(Ne,Y,j),ee+=6}a.addGroup(d,ee,C),d+=ee,u+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Ds=class n extends At{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=t/2,f=Math.PI/2*e,u=t,d=2*f+u,m=i*2+r,y=s+1,g=new I,p=new I;for(let v=0;v<=m;v++){let S=0,x=0,b=0,T=0;if(v<=i){let C=v/i,A=C*Math.PI/2;x=-h-e*Math.cos(A),b=e*Math.sin(A),T=-e*Math.cos(A),S=C*f}else if(v<=i+r){let C=(v-i)/r;x=-h+C*t,b=e,T=0,S=f+C*u}else{let C=(v-i-r)/i,A=C*Math.PI/2;x=h+e*Math.sin(A),b=e*Math.cos(A),T=e*Math.sin(A),S=f+u+C*f}let M=Math.max(0,Math.min(1,S/d)),E=0;v===0?E=.5/s:v===m&&(E=-.5/s);for(let C=0;C<=s;C++){let A=C/s,D=A*Math.PI*2,N=Math.sin(D),F=Math.cos(D);p.x=-b*F,p.y=x,p.z=b*N,a.push(p.x,p.y,p.z),g.set(-b*F,T,b*N),g.normalize(),l.push(g.x,g.y,g.z),c.push(A+E,M)}if(v>0){let C=(v-1)*y;for(let A=0;A<s;A++){let D=C+A,N=C+A+1,F=v*y+A,L=v*y+A+1;o.push(D,N,F),o.push(N,L,F)}}}this.setIndex(o),this.setAttribute("position",new Ye(a,3)),this.setAttribute("normal",new Ye(l,3)),this.setAttribute("uv",new Ye(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},er=class n extends At{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new I,h=new se;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=t;f++,u+=3){let d=i+f/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/e+1)/2,h.y=(o[u+1]/e+1)/2,l.push(h.x,h.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Ye(o,3)),this.setAttribute("normal",new Ye(a,3)),this.setAttribute("uv",new Ye(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ct=class n extends At{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],m=0,y=[],g=i/2,p=0;v(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new Ye(f,3)),this.setAttribute("normal",new Ye(u,3)),this.setAttribute("uv",new Ye(d,2));function v(){let x=new I,b=new I,T=0,M=(t-e)/i;for(let E=0;E<=r;E++){let C=[],A=E/r,D=A*(t-e)+e;for(let N=0;N<=s;N++){let F=N/s,L=F*l+a,k=Math.sin(L),X=Math.cos(L);b.x=D*k,b.y=-A*i+g,b.z=D*X,f.push(b.x,b.y,b.z),x.set(k,M,X).normalize(),u.push(x.x,x.y,x.z),d.push(F,1-A),C.push(m++)}y.push(C)}for(let E=0;E<s;E++)for(let C=0;C<r;C++){let A=y[C][E],D=y[C+1][E],N=y[C+1][E+1],F=y[C][E+1];(e>0||C!==0)&&(h.push(A,D,F),T+=3),(t>0||C!==r-1)&&(h.push(D,N,F),T+=3)}c.addGroup(p,T,0),p+=T}function S(x){let b=m,T=new se,M=new I,E=0,C=x===!0?e:t,A=x===!0?1:-1;for(let N=1;N<=s;N++)f.push(0,g*A,0),u.push(0,A,0),d.push(.5,.5),m++;let D=m;for(let N=0;N<=s;N++){let L=N/s*l+a,k=Math.cos(L),X=Math.sin(L);M.x=C*X,M.y=g*A,M.z=C*k,f.push(M.x,M.y,M.z),u.push(0,A,0),T.x=k*.5+.5,T.y=X*.5*A+.5,d.push(T.x,T.y),m++}for(let N=0;N<s;N++){let F=b+N,L=D+N;x===!0?h.push(L,L+1,F):h.push(L+1,L,F),E+=3}c.addGroup(p,E,x===!0?1:2),p+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},qi=class n extends Ct{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},al=class n extends At{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new Ye(r,3)),this.setAttribute("normal",new Ye(r.slice(),3)),this.setAttribute("uv",new Ye(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let S=new I,x=new I,b=new I;for(let T=0;T<t.length;T+=3)d(t[T+0],S),d(t[T+1],x),d(t[T+2],b),l(S,x,b,v)}function l(v,S,x,b){let T=b+1,M=[];for(let E=0;E<=T;E++){M[E]=[];let C=v.clone().lerp(x,E/T),A=S.clone().lerp(x,E/T),D=T-E;for(let N=0;N<=D;N++)N===0&&E===T?M[E][N]=C:M[E][N]=C.clone().lerp(A,N/D)}for(let E=0;E<T;E++)for(let C=0;C<2*(T-E)-1;C++){let A=Math.floor(C/2);C%2===0?(u(M[E][A+1]),u(M[E+1][A]),u(M[E][A])):(u(M[E][A+1]),u(M[E+1][A+1]),u(M[E+1][A]))}}function c(v){let S=new I;for(let x=0;x<r.length;x+=3)S.x=r[x+0],S.y=r[x+1],S.z=r[x+2],S.normalize().multiplyScalar(v),r[x+0]=S.x,r[x+1]=S.y,r[x+2]=S.z}function h(){let v=new I;for(let S=0;S<r.length;S+=3){v.x=r[S+0],v.y=r[S+1],v.z=r[S+2];let x=g(v)/2/Math.PI+.5,b=p(v)/Math.PI+.5;o.push(x,1-b)}m(),f()}function f(){for(let v=0;v<o.length;v+=6){let S=o[v+0],x=o[v+2],b=o[v+4],T=Math.max(S,x,b),M=Math.min(S,x,b);T>.9&&M<.1&&(S<.2&&(o[v+0]+=1),x<.2&&(o[v+2]+=1),b<.2&&(o[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function d(v,S){let x=v*3;S.x=e[x+0],S.y=e[x+1],S.z=e[x+2]}function m(){let v=new I,S=new I,x=new I,b=new I,T=new se,M=new se,E=new se;for(let C=0,A=0;C<r.length;C+=9,A+=6){v.set(r[C+0],r[C+1],r[C+2]),S.set(r[C+3],r[C+4],r[C+5]),x.set(r[C+6],r[C+7],r[C+8]),T.set(o[A+0],o[A+1]),M.set(o[A+2],o[A+3]),E.set(o[A+4],o[A+5]),b.copy(v).add(S).add(x).divideScalar(3);let D=g(b);y(T,A+0,v,D),y(M,A+2,S,D),y(E,A+4,x,D)}}function y(v,S,x,b){b<0&&v.x===1&&(o[S]=v.x-1),x.x===0&&x.z===0&&(o[S]=b/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var xi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ke("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],u=i[s+1]-h,d=(o-h)/u;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new se:new I);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new I,s=[],r=[],o=[],a=new I,l=new it;for(let d=0;d<=e;d++){let m=d/e;s[d]=this.getTangentAt(m,new I)}r[0]=new I,o[0]=new I;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),u<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(yt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(yt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Xo=class extends xi{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new se){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Gh=class extends Xo{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Rp(){let n=0,e=0,t=0,i=0;function s(r,o,a,l){n=r,e=a,t=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+f)+(l-a)/f;u*=h,d*=h,s(o,a,u,d)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var Jg=new I,jg=new I,kd=new Rp,Hd=new Rp,Gd=new Rp,Vh=class extends xi{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new I){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(jg.subVectors(s[0],s[1]).add(s[0]),c=jg);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Jg.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Jg),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(f),d),y=Math.pow(f.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(h),d);y<1e-4&&(y=1),m<1e-4&&(m=y),g<1e-4&&(g=y),kd.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,m,y,g),Hd.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,m,y,g),Gd.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,m,y,g)}else this.curveType==="catmullrom"&&(kd.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),Hd.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Gd.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return i.set(kd.calc(l),Hd.calc(l),Gd.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new I().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Kg(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,l=n*a;return(2*t-2*i+r+o)*l+(-3*t+3*i-2*r-o)*a+r*n+t}function QM(n,e){let t=1-n;return t*t*e}function e1(n,e){return 2*(1-n)*n*e}function t1(n,e){return n*n*e}function Wa(n,e,t,i){return QM(n,e)+e1(n,t)+t1(n,i)}function n1(n,e){let t=1-n;return t*t*t*e}function i1(n,e){let t=1-n;return 3*t*t*n*e}function s1(n,e){return 3*(1-n)*n*n*e}function r1(n,e){return n*n*n*e}function Xa(n,e,t,i,s){return n1(n,e)+i1(n,t)+s1(n,i)+r1(n,s)}var ll=class extends xi{constructor(e=new se,t=new se,i=new se,s=new se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new se){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Xa(e,s.x,r.x,o.x,a.x),Xa(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Wh=class extends xi{constructor(e=new I,t=new I,i=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new I){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Xa(e,s.x,r.x,o.x,a.x),Xa(e,s.y,r.y,o.y,a.y),Xa(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},cl=class extends xi{constructor(e=new se,t=new se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new se){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xh=class extends xi{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},hl=class extends xi{constructor(e=new se,t=new se,i=new se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new se){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Wa(e,s.x,r.x,o.x),Wa(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qh=class extends xi{constructor(e=new I,t=new I,i=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new I){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Wa(e,s.x,r.x,o.x),Wa(e,s.y,r.y,o.y),Wa(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ul=class extends xi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new se){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return i.set(Kg(a,l.x,c.x,h.x,f.x),Kg(a,l.y,c.y,h.y,f.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new se().fromArray(s))}return this}},Zd=Object.freeze({__proto__:null,ArcCurve:Gh,CatmullRomCurve3:Vh,CubicBezierCurve:ll,CubicBezierCurve3:Wh,EllipseCurve:Xo,LineCurve:cl,LineCurve3:Xh,QuadraticBezierCurve:hl,QuadraticBezierCurve3:qh,SplineCurve:ul}),Yh=class extends xi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Zd[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Zd[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},fl=class extends Yh{constructor(e){super(),this.type="Path",this.currentPoint=new se,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new cl(this.currentPoint.clone(),new se(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new hl(this.currentPoint.clone(),new se(e,t),new se(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let a=new ll(this.currentPoint.clone(),new se(e,t),new se(i,s),new se(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new ul(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,r,o,a,l),this}absellipse(e,t,i,s,r,o,a,l){let c=new Xo(e,t,i,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ls=class extends fl{constructor(e){super(e),this.uuid=zs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new fl().fromJSON(s))}return this}};function o1(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=Xx(n,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=u1(n,e,r,t)),n.length>80*t){a=n[0],l=n[1];let h=a,f=l;for(let u=t;u<s;u+=t){let d=n[u],m=n[u+1];d<a&&(a=d),m<l&&(l=m),d>h&&(h=d),m>f&&(f=m)}c=Math.max(h-a,f-l),c=c!==0?32767/c:0}return dl(r,o,t,a,l,c,0),o}function Xx(n,e,t,i,s){let r;if(s===S1(n,e,t,i)>0)for(let o=e;o<t;o+=i)r=Qg(o/i|0,n[o],n[o+1],r);else for(let o=t-i;o>=e;o-=i)r=Qg(o/i|0,n[o],n[o+1],r);return r&&qo(r,r.next)&&(ml(r),r=r.next),r}function zr(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(qo(t,t.next)||en(t.prev,t,t.next)===0)){if(ml(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function dl(n,e,t,i,s,r,o){if(!n)return;!o&&r&&g1(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?l1(n,i,s,r):a1(n)){e.push(l.i,n.i,c.i),ml(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=c1(zr(n),e),dl(n,e,t,i,s,r,2)):o===2&&h1(n,e,t,i,s,r):dl(zr(n),e,t,i,s,r,1);break}}}function a1(n){let e=n.prev,t=n,i=n.next;if(en(e,t,i)>=0)return!1;let s=e.x,r=t.x,o=i.x,a=e.y,l=t.y,c=i.y,h=Math.min(s,r,o),f=Math.min(a,l,c),u=Math.max(s,r,o),d=Math.max(a,l,c),m=i.next;for(;m!==e;){if(m.x>=h&&m.x<=u&&m.y>=f&&m.y<=d&&Ha(s,a,r,l,o,c,m.x,m.y)&&en(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function l1(n,e,t,i){let s=n.prev,r=n,o=n.next;if(en(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,u=o.y,d=Math.min(a,l,c),m=Math.min(h,f,u),y=Math.max(a,l,c),g=Math.max(h,f,u),p=Jd(d,m,e,t,i),v=Jd(y,g,e,t,i),S=n.prevZ,x=n.nextZ;for(;S&&S.z>=p&&x&&x.z<=v;){if(S.x>=d&&S.x<=y&&S.y>=m&&S.y<=g&&S!==s&&S!==o&&Ha(a,h,l,f,c,u,S.x,S.y)&&en(S.prev,S,S.next)>=0||(S=S.prevZ,x.x>=d&&x.x<=y&&x.y>=m&&x.y<=g&&x!==s&&x!==o&&Ha(a,h,l,f,c,u,x.x,x.y)&&en(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;S&&S.z>=p;){if(S.x>=d&&S.x<=y&&S.y>=m&&S.y<=g&&S!==s&&S!==o&&Ha(a,h,l,f,c,u,S.x,S.y)&&en(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;x&&x.z<=v;){if(x.x>=d&&x.x<=y&&x.y>=m&&x.y<=g&&x!==s&&x!==o&&Ha(a,h,l,f,c,u,x.x,x.y)&&en(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function c1(n,e){let t=n;do{let i=t.prev,s=t.next.next;!qo(i,s)&&Yx(i,t,t.next,s)&&pl(i,s)&&pl(s,i)&&(e.push(i.i,t.i,s.i),ml(t),ml(t.next),t=n=s),t=t.next}while(t!==n);return zr(t)}function h1(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&y1(o,a)){let l=$x(o,a);o=zr(o,o.next),l=zr(l,l.next),dl(o,e,t,i,s,r,0),dl(l,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function u1(n,e,t,i){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*i,l=r<o-1?e[r+1]*i:n.length,c=Xx(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(v1(c))}s.sort(f1);for(let r=0;r<s.length;r++)t=d1(s[r],t);return t}function f1(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function d1(n,e){let t=p1(n,e);if(!t)return e;let i=$x(t,n);return zr(i,i.next),zr(t,t.next)}function p1(n,e){let t=e,i=n.x,s=n.y,r=-1/0,o;if(qo(n,t))return t;do{if(qo(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=i&&f>r&&(r=f,o=t.x<t.next.x?t:t.next,f===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&qx(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){let f=Math.abs(s-t.y)/(i-t.x);pl(t,n)&&(f<h||f===h&&(t.x>o.x||t.x===o.x&&m1(o,t)))&&(o=t,h=f)}t=t.next}while(t!==a);return o}function m1(n,e){return en(n.prev,n,e.prev)<0&&en(e.next,n,n.next)<0}function g1(n,e,t,i){let s=n;do s.z===0&&(s.z=Jd(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,x1(s)}function x1(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let o=i,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,t*=2}while(e>1);return n}function Jd(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function v1(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function qx(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function Ha(n,e,t,i,s,r,o,a){return!(n===o&&e===a)&&qx(n,e,t,i,s,r,o,a)}function y1(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!_1(n,e)&&(pl(n,e)&&pl(e,n)&&M1(n,e)&&(en(n.prev,n,e.prev)||en(n,e.prev,e))||qo(n,e)&&en(n.prev,n,n.next)>0&&en(e.prev,e,e.next)>0)}function en(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function qo(n,e){return n.x===e.x&&n.y===e.y}function Yx(n,e,t,i){let s=_h(en(n,e,t)),r=_h(en(n,e,i)),o=_h(en(t,i,n)),a=_h(en(t,i,e));return!!(s!==r&&o!==a||s===0&&yh(n,t,e)||r===0&&yh(n,i,e)||o===0&&yh(t,n,i)||a===0&&yh(t,e,i))}function yh(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function _h(n){return n>0?1:n<0?-1:0}function _1(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Yx(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function pl(n,e){return en(n.prev,n,n.next)<0?en(n,e,n.next)>=0&&en(n,n.prev,e)>=0:en(n,e,n.prev)<0||en(n,n.next,e)<0}function M1(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function $x(n,e){let t=jd(n.i,n.x,n.y),i=jd(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Qg(n,e,t,i){let s=jd(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function ml(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function jd(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function S1(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Kd=class{static triangulate(e,t,i=2){return o1(e,t,i)}},ss=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];ex(e),tx(i,e);let o=e.length;t.forEach(ex);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,tx(i,t[l]);let a=Kd.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function ex(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function tx(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Or=class n extends At{constructor(e=new ls([new se(.5,.5),new se(-.5,.5),new se(-.5,-.5),new se(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Ye(s,3)),this.setAttribute("uv",new Ye(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:b1,S,x=!1,b,T,M,E;if(p){S=p.getSpacedPoints(h),x=!0,u=!1;let re=p.isCatmullRomCurve3?p.closed:!1;b=p.computeFrenetFrames(h,re),T=new I,M=new I,E=new I}u||(g=0,d=0,m=0,y=0);let C=a.extractPoints(c),A=C.shape,D=C.holes;if(!ss.isClockWise(A)){A=A.reverse();for(let re=0,ve=D.length;re<ve;re++){let ge=D[re];ss.isClockWise(ge)&&(D[re]=ge.reverse())}}function F(re){let ge=10000000000000001e-36,De=re[0];for(let be=1;be<=re.length;be++){let rt=be%re.length,He=re[rt],mt=He.x-De.x,xt=He.y-De.y,Tt=mt*mt+xt*xt,O=Math.max(Math.abs(He.x),Math.abs(He.y),Math.abs(De.x),Math.abs(De.y)),Jt=ge*O*O;if(Tt<=Jt){re.splice(rt,1),be--;continue}De=He}}F(A),D.forEach(F);let L=D.length,k=A;for(let re=0;re<L;re++){let ve=D[re];A=A.concat(ve)}function X(re,ve,ge){return ve||et("ExtrudeGeometry: vec does not exist"),re.clone().addScaledVector(ve,ge)}let B=A.length;function ee(re,ve,ge){let De,be,rt,He=re.x-ve.x,mt=re.y-ve.y,xt=ge.x-re.x,Tt=ge.y-re.y,O=He*He+mt*mt,Jt=He*Tt-mt*xt;if(Math.abs(Jt)>Number.EPSILON){let ft=Math.sqrt(O),Lt=Math.sqrt(xt*xt+Tt*Tt),ye=ve.x-mt/ft,kt=ve.y+He/ft,qe=ge.x-Tt/Lt,je=ge.y+xt/Lt,P=((qe-ye)*Tt-(je-kt)*xt)/(He*Tt-mt*xt);De=ye+He*P-re.x,be=kt+mt*P-re.y;let w=De*De+be*be;if(w<=2)return new se(De,be);rt=Math.sqrt(w/2)}else{let ft=!1;He>Number.EPSILON?xt>Number.EPSILON&&(ft=!0):He<-Number.EPSILON?xt<-Number.EPSILON&&(ft=!0):Math.sign(mt)===Math.sign(Tt)&&(ft=!0),ft?(De=-mt,be=He,rt=Math.sqrt(O)):(De=He,be=mt,rt=Math.sqrt(O/2))}return new se(De/rt,be/rt)}let H=[];for(let re=0,ve=k.length,ge=ve-1,De=re+1;re<ve;re++,ge++,De++)ge===ve&&(ge=0),De===ve&&(De=0),H[re]=ee(k[re],k[ge],k[De]);let $=[],Q,Se=H.concat();for(let re=0,ve=L;re<ve;re++){let ge=D[re];Q=[];for(let De=0,be=ge.length,rt=be-1,He=De+1;De<be;De++,rt++,He++)rt===be&&(rt=0),He===be&&(He=0),Q[De]=ee(ge[De],ge[rt],ge[He]);$.push(Q),Se=Se.concat(Q)}let Ne;if(g===0)Ne=ss.triangulateShape(k,D);else{let re=[],ve=[];for(let ge=0;ge<g;ge++){let De=ge/g,be=d*Math.cos(De*Math.PI/2),rt=m*Math.sin(De*Math.PI/2)+y;for(let He=0,mt=k.length;He<mt;He++){let xt=X(k[He],H[He],rt);Re(xt.x,xt.y,-be),De===0&&re.push(xt)}for(let He=0,mt=L;He<mt;He++){let xt=D[He];Q=$[He];let Tt=[];for(let O=0,Jt=xt.length;O<Jt;O++){let ft=X(xt[O],Q[O],rt);Re(ft.x,ft.y,-be),De===0&&Tt.push(ft)}De===0&&ve.push(Tt)}}Ne=ss.triangulateShape(re,ve)}let Y=Ne.length,j=m+y;for(let re=0;re<B;re++){let ve=u?X(A[re],Se[re],j):A[re];x?(M.copy(b.normals[0]).multiplyScalar(ve.x),T.copy(b.binormals[0]).multiplyScalar(ve.y),E.copy(S[0]).add(M).add(T),Re(E.x,E.y,E.z)):Re(ve.x,ve.y,0)}for(let re=1;re<=h;re++)for(let ve=0;ve<B;ve++){let ge=u?X(A[ve],Se[ve],j):A[ve];x?(M.copy(b.normals[re]).multiplyScalar(ge.x),T.copy(b.binormals[re]).multiplyScalar(ge.y),E.copy(S[re]).add(M).add(T),Re(E.x,E.y,E.z)):Re(ge.x,ge.y,f/h*re)}for(let re=g-1;re>=0;re--){let ve=re/g,ge=d*Math.cos(ve*Math.PI/2),De=m*Math.sin(ve*Math.PI/2)+y;for(let be=0,rt=k.length;be<rt;be++){let He=X(k[be],H[be],De);Re(He.x,He.y,f+ge)}for(let be=0,rt=D.length;be<rt;be++){let He=D[be];Q=$[be];for(let mt=0,xt=He.length;mt<xt;mt++){let Tt=X(He[mt],Q[mt],De);x?Re(Tt.x,Tt.y+S[h-1].y,S[h-1].x+ge):Re(Tt.x,Tt.y,f+ge)}}}ae(),de();function ae(){let re=s.length/3;if(u){let ve=0,ge=B*ve;for(let De=0;De<Y;De++){let be=Ne[De];at(be[2]+ge,be[1]+ge,be[0]+ge)}ve=h+g*2,ge=B*ve;for(let De=0;De<Y;De++){let be=Ne[De];at(be[0]+ge,be[1]+ge,be[2]+ge)}}else{for(let ve=0;ve<Y;ve++){let ge=Ne[ve];at(ge[2],ge[1],ge[0])}for(let ve=0;ve<Y;ve++){let ge=Ne[ve];at(ge[0]+B*h,ge[1]+B*h,ge[2]+B*h)}}i.addGroup(re,s.length/3-re,0)}function de(){let re=s.length/3,ve=0;le(k,ve),ve+=k.length;for(let ge=0,De=D.length;ge<De;ge++){let be=D[ge];le(be,ve),ve+=be.length}i.addGroup(re,s.length/3-re,1)}function le(re,ve){let ge=re.length;for(;--ge>=0;){let De=ge,be=ge-1;be<0&&(be=re.length-1);for(let rt=0,He=h+g*2;rt<He;rt++){let mt=B*rt,xt=B*(rt+1),Tt=ve+De+mt,O=ve+be+mt,Jt=ve+be+xt,ft=ve+De+xt;Ge(Tt,O,Jt,ft)}}}function Re(re,ve,ge){l.push(re),l.push(ve),l.push(ge)}function at(re,ve,ge){nt(re),nt(ve),nt(ge);let De=s.length/3,be=v.generateTopUV(i,s,De-3,De-2,De-1);ht(be[0]),ht(be[1]),ht(be[2])}function Ge(re,ve,ge,De){nt(re),nt(ve),nt(De),nt(ve),nt(ge),nt(De);let be=s.length/3,rt=v.generateSideWallUV(i,s,be-6,be-3,be-2,be-1);ht(rt[0]),ht(rt[1]),ht(rt[3]),ht(rt[1]),ht(rt[2]),ht(rt[3])}function nt(re){s.push(l[re*3+0]),s.push(l[re*3+1]),s.push(l[re*3+2])}function ht(re){r.push(re.x),r.push(re.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return T1(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];i.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Zd[s.type]().fromJSON(s)),new n(i,e.options)}},b1={generateTopUV:function(n,e,t,i,s){let r=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],c=e[s*3],h=e[s*3+1];return[new se(r,o),new se(a,l),new se(c,h)]},generateSideWallUV:function(n,e,t,i,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[i*3],h=e[i*3+1],f=e[i*3+2],u=e[s*3],d=e[s*3+1],m=e[s*3+2],y=e[r*3],g=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new se(o,1-l),new se(c,1-f),new se(u,1-m),new se(y,1-p)]:[new se(a,1-l),new se(h,1-f),new se(d,1-m),new se(g,1-p)]}};function T1(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var gl=class n extends al{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},xl=class n extends At{constructor(e=[new se(0,-.5),new se(.5,0),new se(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=yt(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,f=new I,u=new se,d=new I,m=new I,y=new I,g=0,p=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:g=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,d.x=p*1,d.y=-g,d.z=p*0,y.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:g=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=y.x,d.y+=y.y,d.z+=y.z,d.normalize(),l.push(d.x,d.y,d.z),y.copy(m)}for(let v=0;v<=t;v++){let S=i+v*h*s,x=Math.sin(S),b=Math.cos(S);for(let T=0;T<=e.length-1;T++){f.x=e[T].x*x,f.y=e[T].y,f.z=e[T].x*b,o.push(f.x,f.y,f.z),u.x=v/t,u.y=T/(e.length-1),a.push(u.x,u.y);let M=l[3*T+0]*x,E=l[3*T+1],C=l[3*T+0]*b;c.push(M,E,C)}}for(let v=0;v<t;v++)for(let S=0;S<e.length-1;S++){let x=S+v*e.length,b=x,T=x+e.length,M=x+e.length+1,E=x+1;r.push(b,T,E),r.push(M,E,T)}this.setIndex(r),this.setAttribute("position",new Ye(o,3)),this.setAttribute("uv",new Ye(a,2)),this.setAttribute("normal",new Ye(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},vl=class n extends al{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},si=class n extends At{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,f=e/a,u=t/l,d=[],m=[],y=[],g=[];for(let p=0;p<h;p++){let v=p*u-o;for(let S=0;S<c;S++){let x=S*f-r;m.push(x,-v,0),y.push(0,0,1),g.push(S/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<a;v++){let S=v+c*p,x=v+c*(p+1),b=v+1+c*(p+1),T=v+1+c*p;d.push(S,x,T),d.push(x,b,T)}this.setIndex(d),this.setAttribute("position",new Ye(m,3)),this.setAttribute("normal",new Ye(y,3)),this.setAttribute("uv",new Ye(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},yl=class n extends At{constructor(e=.5,t=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],f=e,u=(t-e)/s,d=new I,m=new se;for(let y=0;y<=s;y++){for(let g=0;g<=i;g++){let p=r+g/i*o;d.x=f*Math.cos(p),d.y=f*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),m.x=(d.x/t+1)/2,m.y=(d.y/t+1)/2,h.push(m.x,m.y)}f+=u}for(let y=0;y<s;y++){let g=y*(i+1);for(let p=0;p<i;p++){let v=p+g,S=v,x=v+i+1,b=v+i+2,T=v+1;a.push(S,x,T),a.push(x,b,T)}}this.setIndex(a),this.setAttribute("position",new Ye(l,3)),this.setAttribute("normal",new Ye(c,3)),this.setAttribute("uv",new Ye(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},_l=class n extends At{constructor(e=new ls([new se(0,.5),new se(-.5,-.5),new se(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new Ye(s,3)),this.setAttribute("normal",new Ye(r,3)),this.setAttribute("uv",new Ye(o,2));function c(h){let f=s.length/3,u=h.extractPoints(t),d=u.shape,m=u.holes;ss.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,p=m.length;g<p;g++){let v=m[g];ss.isClockWise(v)===!0&&(m[g]=v.reverse())}let y=ss.triangulateShape(d,m);for(let g=0,p=m.length;g<p;g++){let v=m[g];d=d.concat(v)}for(let g=0,p=d.length;g<p;g++){let v=d[g];s.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let g=0,p=y.length;g<p;g++){let v=y[g],S=v[0]+f,x=v[1]+f,b=v[2]+f;i.push(S,x,b),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return E1(t,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];i.push(o)}return new n(i,e.curveSegments)}};function E1(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}var cs=class n extends At{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new I,u=new I,d=[],m=[],y=[],g=[];for(let p=0;p<=i;p++){let v=[],S=p/i,x=o+S*a,b=e*Math.cos(x),T=Math.sqrt(e*e-b*b),M=0;p===0&&o===0?M=.5/t:p===i&&l===Math.PI&&(M=-.5/t);for(let E=0;E<=t;E++){let C=E/t,A=s+C*r;f.x=-T*Math.cos(A),f.y=b,f.z=T*Math.sin(A),m.push(f.x,f.y,f.z),u.copy(f).normalize(),y.push(u.x,u.y,u.z),g.push(C+M,1-S),v.push(c++)}h.push(v)}for(let p=0;p<i;p++)for(let v=0;v<t;v++){let S=h[p][v+1],x=h[p][v],b=h[p+1][v],T=h[p+1][v+1];(p!==0||o>0)&&d.push(S,x,T),(p!==i-1||l<Math.PI)&&d.push(x,b,T)}this.setIndex(d),this.setAttribute("position",new Ye(m,3)),this.setAttribute("normal",new Ye(y,3)),this.setAttribute("uv",new Ye(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ii=class n extends At{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],f=[],u=new I,d=new I,m=new I;for(let y=0;y<=i;y++){let g=o+y/i*a;for(let p=0;p<=s;p++){let v=p/s*r;d.x=(e+t*Math.cos(g))*Math.cos(v),d.y=(e+t*Math.cos(g))*Math.sin(v),d.z=t*Math.sin(g),c.push(d.x,d.y,d.z),u.x=e*Math.cos(v),u.y=e*Math.sin(v),m.subVectors(d,u).normalize(),h.push(m.x,m.y,m.z),f.push(p/s),f.push(y/i)}}for(let y=1;y<=i;y++)for(let g=1;g<=s;g++){let p=(s+1)*y+g-1,v=(s+1)*(y-1)+g-1,S=(s+1)*(y-1)+g,x=(s+1)*y+g;l.push(p,v,x),l.push(v,S,x)}this.setIndex(l),this.setAttribute("position",new Ye(c,3)),this.setAttribute("normal",new Ye(h,3)),this.setAttribute("uv",new Ye(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Xr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(nx(s))s.isRenderTargetTexture?(Ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(nx(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Hn(n){let e={};for(let t=0;t<n.length;t++){let i=Xr(n[t]);for(let s in i)e[s]=i[s]}return e}function nx(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function w1(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Ap(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:St.workingColorSpace}var Un={clone:Xr,merge:Hn},R1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,A1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ht=class extends Pi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=R1,this.fragmentShader=A1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Xr(e.uniforms),this.uniformsGroups=w1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Oe().setHex(s.value);break;case"v2":this.uniforms[i].value=new se().fromArray(s.value);break;case"v3":this.uniforms[i].value=new I().fromArray(s.value);break;case"v4":this.uniforms[i].value=new jt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new st().fromArray(s.value);break;case"m4":this.uniforms[i].value=new it().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Yo=class extends Ht{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Le=class extends Pi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wl,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},$o=class extends Le{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new se(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return yt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Oe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Oe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Oe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Ir('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Ir('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Ml=class extends Pi{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wl,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}};var $h=class extends Pi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ix,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Zh=class extends Pi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Po(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Mh(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var tr=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Jh=class extends tr{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xd,endingEnd:Xd}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case qd:r=e,a=2*t-i;break;case Yd:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case qd:o=e,l=2*i-t;break;case Yd:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,m=(i-t)/(s-t),y=m*m,g=y*m,p=-u*g+2*u*y-u*m,v=(1+u)*g+(-1.5-2*u)*y+(-.5+u)*m+1,S=(-1-d)*g+(1.5+d)*y+.5*m,x=d*g-d*y;for(let b=0;b!==a;++b)r[b]=p*o[h+b]+v*o[c+b]+S*o[l+b]+x*o[f+b];return r}},jh=class extends tr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(i-t)/(s-t),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},Kh=class extends tr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Qh=class extends tr{interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let m=(i-t)/(s-t),y=1-m;for(let g=0;g!==a;++g)r[g]=o[c+g]*y+o[l+g]*m;return r}let u=a*2,d=e-1;for(let m=0;m!==a;++m){let y=o[c+m],g=o[l+m],p=d*u+m*2,v=f[p],S=f[p+1],x=e*u+m*2,b=h[x],T=h[x+1],M=P1(i,t,v,b,s);r[m]=Zx(M,y,S,T,g)}return r}};function Zx(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function C1(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function P1(n,e,t,i,s){let r=(n-e)/(s-e);for(let o=0;o<8;o++){let a=Zx(r,e,t,i,s)-n;if(Math.abs(a)<1e-10)break;let l=C1(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var vi=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Po(t,this.TimeBufferType),this.values=Po(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Po(e.times,Array),values:Po(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Mh(e.settings)&&(i.settings={inTangents:Po(e.settings.inTangents,Array),outTangents:Po(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Kh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new jh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Jh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Qh(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case qa:t=this.InterpolantFactoryMethodDiscrete;break;case Nh:t=this.InterpolantFactoryMethodLinear;break;case Th:t=this.InterpolantFactoryMethodSmooth;break;case Wd:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ke("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return qa;case this.InterpolantFactoryMethodLinear:return Nh;case this.InterpolantFactoryMethodSmooth:return Th;case this.InterpolantFactoryMethodBezier:return Wd}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Mh(this.settings)&&(ix(this.settings.inTangents,e),ix(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Mh(this.settings)&&(sx(this.settings.inTangents,e),sx(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(et("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(et("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){et("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){et("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&vM(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){et("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Th,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let f=a*i,u=f-i,d=f+i;for(let m=0;m!==i;++m){let y=t[f+m];if(y!==t[u+m]||y!==t[d+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*i,u=o*i;for(let d=0;d!==i;++d)t[u+d]=t[f+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Mh(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function ix(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function sx(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}vi.prototype.ValueTypeName="";vi.prototype.TimeBufferType=Float32Array;vi.prototype.ValueBufferType=Float32Array;vi.prototype.DefaultInterpolation=Nh;var nr=class extends vi{constructor(e,t,i){super(e,t,i)}};nr.prototype.ValueTypeName="bool";nr.prototype.ValueBufferType=Array;nr.prototype.DefaultInterpolation=qa;nr.prototype.InterpolantFactoryMethodLinear=void 0;nr.prototype.InterpolantFactoryMethodSmooth=void 0;var eu=class extends vi{constructor(e,t,i,s){super(e,t,i,s)}};eu.prototype.ValueTypeName="color";var tu=class extends vi{constructor(e,t,i,s){super(e,t,i,s)}};tu.prototype.ValueTypeName="number";var nu=class extends tr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Sn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Sl=class extends vi{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new nu(this.times,this.values,this.getValueSize(),e)}};Sl.prototype.ValueTypeName="quaternion";Sl.prototype.InterpolantFactoryMethodSmooth=void 0;var ir=class extends vi{constructor(e,t,i){super(e,t,i)}};ir.prototype.ValueTypeName="string";ir.prototype.ValueBufferType=Array;ir.prototype.DefaultInterpolation=qa;ir.prototype.InterpolantFactoryMethodLinear=void 0;ir.prototype.InterpolantFactoryMethodSmooth=void 0;var iu=class extends vi{constructor(e,t,i,s){super(e,t,i,s)}};iu.prototype.ValueTypeName="vector";var su=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],m=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Jx=new su,ru=class{constructor(e){this.manager=e!==void 0?e:Jx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ru.DEFAULT_MATERIAL_NAME="__DEFAULT";var Fr=class extends hn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Oe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},bl=class extends Fr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Oe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Vd=new it,rx=new I,ox=new I,Zo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new se(512,512),this.mapType=kn,this.map=null,this.mapPass=null,this.matrix=new it,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qs,this._frameExtents=new se(1,1),this._viewportCount=1,this._viewports=[new jt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;rx.setFromMatrixPosition(e.matrixWorld),t.position.copy(rx),ox.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ox),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Vd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Vd,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Uo||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Vd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Sh=new I,bh=new Sn,ns=new I,Tl=class extends hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new it,this.projectionMatrix=new it,this.projectionMatrixInverse=new it,this.coordinateSystem=Ci,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Sh,bh,ns),ns.x===1&&ns.y===1&&ns.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sh,bh,ns.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Sh,bh,ns),ns.x===1&&ns.y===1&&ns.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sh,bh,ns.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ks=new I,ax=new se,lx=new se,Ln=class extends Tl{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Dr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ga*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Dr*2*Math.atan(Math.tan(Ga*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ks.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ks.x,Ks.y).multiplyScalar(-e/Ks.z),Ks.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ks.x,Ks.y).multiplyScalar(-e/Ks.z)}getViewSize(e,t){return this.getViewBounds(e,ax,lx),t.subVectors(lx,ax)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ga*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Qd=class extends Zo{constructor(){super(new Ln(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=Dr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},El=class extends Fr{constructor(e,t,i=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.target=new hn,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Qd}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},ep=class extends Zo{constructor(){super(new Ln(90,1,.5,500)),this.isPointLightShadow=!0}},wl=class extends Fr{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new ep}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Br=class extends Tl{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},tp=class extends Zo{constructor(){super(new Br(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Rl=class extends Fr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.target=new hn,this.shadow=new tp}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Io=-90,Do=1,Jo=class extends hn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ln(Io,Do,e,t);s.layers=this.layers,this.add(s);let r=new Ln(Io,Do,e,t);r.layers=this.layers,this.add(r);let o=new Ln(Io,Do,e,t);o.layers=this.layers,this.add(o);let a=new Ln(Io,Do,e,t);a.layers=this.layers,this.add(a);let l=new Ln(Io,Do,e,t);l.layers=this.layers,this.add(l);let c=new Ln(Io,Do,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Ci)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Uo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=y,e.setRenderTarget(i,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,u,d),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},ou=class extends Ln{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},kr=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=I1.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function I1(){this._document.hidden===!1&&this.reset()}var Cp="\\[\\]\\.:\\/",D1=new RegExp("["+Cp+"]","g"),Pp="[^"+Cp+"]",L1="[^"+Cp.replace("\\.","")+"]",N1=/((?:WC+[\/:])*)/.source.replace("WC",Pp),U1=/(WCOD+)?/.source.replace("WCOD",L1),z1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Pp),O1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Pp),F1=new RegExp("^"+N1+U1+z1+O1+"$"),B1=["material","materials","bones","map"],np=class{constructor(e,t,i){let s=i||Zt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Zt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(D1,"")}static parseTrackName(e){let t=F1.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);B1.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ke("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){et("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){et("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){et("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){et("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){et("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){et("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){et("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;et("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){et("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){et("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Zt.Composite=np;Zt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Zt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Zt.prototype.GetterByBindingType=[Zt.prototype._getValue_direct,Zt.prototype._getValue_array,Zt.prototype._getValue_arrayElement,Zt.prototype._getValue_toArray];Zt.prototype.SetterByBindingTypeAndVersioning=[[Zt.prototype._setValue_direct,Zt.prototype._setValue_direct_setNeedsUpdate,Zt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Zt.prototype._setValue_array,Zt.prototype._setValue_array_setNeedsUpdate,Zt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Zt.prototype._setValue_arrayElement,Zt.prototype._setValue_arrayElement_setNeedsUpdate,Zt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Zt.prototype._setValue_fromArray,Zt.prototype._setValue_fromArray_setNeedsUpdate,Zt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var LR=new Float32Array(1);var cx=new it,Al=class{constructor(e,t,i=0,s=1/0){this.ray=new Nr(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Fo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):et("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return cx.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(cx),this}intersectObject(e,t=!0,i=[]){return ip(e,this,i,t),i.sort(hx),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)ip(e[s],this,i,t);return i.sort(hx),i}};function hx(n,e){return n.distance-e.distance}function ip(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)ip(r[o],e,t,!0)}}var zp=class zp{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};zp.prototype.isMatrix2=!0;var sp=zp;function Ip(n,e,t,i){let s=k1(i);switch(t){case gp:return n*e;case mu:return n*e/s.components*s.byteLength;case gu:return n*e/s.components*s.byteLength;case or:return n*e*2/s.components*s.byteLength;case xu:return n*e*2/s.components*s.byteLength;case xp:return n*e*3/s.components*s.byteLength;case yi:return n*e*4/s.components*s.byteLength;case vu:return n*e*4/s.components*s.byteLength;case Fl:case Bl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case kl:case Hl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case _u:case Su:return Math.max(n,16)*Math.max(e,8)/4;case yu:case Mu:return Math.max(n,8)*Math.max(e,8)/2;case bu:case Tu:case wu:case Ru:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Eu:case Gl:case Au:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Cu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Pu:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Iu:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Du:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Lu:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Nu:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Uu:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case zu:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Ou:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Fu:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Bu:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case ku:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Hu:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Gu:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Vu:case Wu:case Xu:return Math.ceil(n/4)*Math.ceil(e/4)*16;case qu:case Yu:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Vl:case $u:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function k1(n){switch(n){case kn:case fp:return{byteLength:1,components:1};case Qo:case dp:case rn:return{byteLength:2,components:1};case du:case pu:return{byteLength:2,components:4};case Yi:case fu:case Li:return{byteLength:4,components:1};case pp:case mp:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function vv(){let n=null,e=!1,t=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function X1(n){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,f=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,c){let h=l.array,f=l.updateRanges;if(n.bindBuffer(c,a),f.length===0)n.bufferSubData(c,0,h);else{f.sort((d,m)=>d.start-m.start);let u=0;for(let d=1;d<f.length;d++){let m=f[u],y=f[d];y.start<=m.start+m.count+1?m.count=Math.max(m.count,y.start+y.count-m.start):(++u,f[u]=y)}f.length=u+1;for(let d=0,m=f.length;d<m;d++){let y=f[d];n.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var q1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Y1=`#ifdef USE_ALPHAHASH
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
#endif`,$1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Z1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,J1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,j1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,K1=`#ifdef USE_AOMAP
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
#endif`,Q1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,eS=`#ifdef USE_BATCHING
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
#endif`,tS=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,nS=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,iS=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,sS=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,rS=`#ifdef USE_IRIDESCENCE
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
#endif`,oS=`#ifdef USE_BUMPMAP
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
#endif`,aS=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,lS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hS=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,uS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,fS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,dS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,pS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,mS=`#define PI 3.141592653589793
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
} // validated`,gS=`vec3 transformedNormal = objectNormal;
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
#endif`,xS=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vS=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,yS=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_S=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,MS="gl_FragColor = linearToOutputTexel( gl_FragColor );",SS=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,bS=`#ifdef USE_ENVMAP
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
#endif`,TS=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ES=`#ifdef USE_ENVMAP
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
#endif`,wS=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,RS=`#ifdef USE_ENVMAP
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
#endif`,AS=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,CS=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,PS=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,IS=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,DS=`#ifdef USE_GRADIENTMAP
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
}`,LS=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,NS=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,US=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,zS=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,OS=`#ifdef USE_ENVMAP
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
#endif`,FS=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,BS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,kS=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,HS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,GS=`PhysicalMaterial material;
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
#endif`,VS=`uniform sampler2D dfgLUT;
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
}`,WS=`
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
#endif`,XS=`#if defined( RE_IndirectDiffuse )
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
#endif`,qS=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,YS=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,$S=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ZS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,JS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,KS=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,QS=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,eb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,tb=`#if defined( USE_POINTS_UV )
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
#endif`,nb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ib=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,rb=`#if defined( USE_MORPHCOLORS )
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
#endif`,ob=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ab=`#ifdef USE_MORPHTARGETS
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
#endif`,lb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,hb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ub=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,db=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,pb=`#ifdef USE_NORMALMAP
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
#endif`,mb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,yb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_b=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Mb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Sb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Tb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Eb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,wb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Rb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ab=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Pb=`float getShadowMask() {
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
}`,Ib=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Db=`#ifdef USE_SKINNING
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
#endif`,Lb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Nb=`#ifdef USE_SKINNING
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
#endif`,Ub=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,zb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ob=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Fb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Bb=`#ifdef USE_TRANSMISSION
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
#endif`,kb=`#ifdef USE_TRANSMISSION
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
#endif`,Hb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Xb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,qb=`uniform sampler2D t2D;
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
}`,Yb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$b=`uniform float backgroundBlurriness;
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
}`,Zb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jb=`#include <common>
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
}`,Kb=`#if DEPTH_PACKING == 3200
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
}`,Qb=`#define DISTANCE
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
}`,TT=`uniform vec3 diffuse;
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
}`,_t={alphahash_fragment:q1,alphahash_pars_fragment:Y1,alphamap_fragment:$1,alphamap_pars_fragment:Z1,alphatest_fragment:J1,alphatest_pars_fragment:j1,aomap_fragment:K1,aomap_pars_fragment:Q1,batching_pars_vertex:eS,batching_vertex:tS,begin_vertex:nS,beginnormal_vertex:iS,bsdfs:sS,iridescence_fragment:rS,bumpmap_pars_fragment:oS,clipping_planes_fragment:aS,clipping_planes_pars_fragment:lS,clipping_planes_pars_vertex:cS,clipping_planes_vertex:hS,color_fragment:uS,color_pars_fragment:fS,color_pars_vertex:dS,color_vertex:pS,common:mS,defaultnormal_vertex:gS,displacementmap_pars_vertex:xS,displacementmap_vertex:vS,emissivemap_fragment:yS,emissivemap_pars_fragment:_S,colorspace_fragment:MS,colorspace_pars_fragment:SS,envmap_fragment:bS,envmap_common_pars_fragment:TS,envmap_pars_fragment:ES,envmap_pars_vertex:wS,envmap_physical_pars_fragment:OS,envmap_vertex:RS,fog_vertex:AS,fog_pars_vertex:CS,fog_fragment:PS,fog_pars_fragment:IS,gradientmap_pars_fragment:DS,lightmap_pars_fragment:LS,lights_lambert_fragment:NS,lights_lambert_pars_fragment:US,lights_pars_begin:zS,lights_toon_fragment:FS,lights_toon_pars_fragment:BS,lights_phong_fragment:kS,lights_phong_pars_fragment:HS,lights_physical_fragment:GS,lights_physical_pars_fragment:VS,lights_fragment_begin:WS,lights_fragment_maps:XS,lights_fragment_end:qS,lightprobes_pars_fragment:YS,logdepthbuf_fragment:$S,logdepthbuf_pars_fragment:ZS,logdepthbuf_pars_vertex:JS,logdepthbuf_vertex:jS,map_fragment:KS,map_pars_fragment:QS,map_particle_fragment:eb,map_particle_pars_fragment:tb,metalnessmap_fragment:nb,metalnessmap_pars_fragment:ib,morphinstance_vertex:sb,morphcolor_vertex:rb,morphnormal_vertex:ob,morphtarget_pars_vertex:ab,morphtarget_vertex:lb,normal_fragment_begin:cb,normal_fragment_maps:hb,normal_pars_fragment:ub,normal_pars_vertex:fb,normal_vertex:db,normalmap_pars_fragment:pb,clearcoat_normal_fragment_begin:mb,clearcoat_normal_fragment_maps:gb,clearcoat_pars_fragment:xb,iridescence_pars_fragment:vb,opaque_fragment:yb,packing:_b,premultiplied_alpha_fragment:Mb,project_vertex:Sb,dithering_fragment:bb,dithering_pars_fragment:Tb,roughnessmap_fragment:Eb,roughnessmap_pars_fragment:wb,shadowmap_pars_fragment:Rb,shadowmap_pars_vertex:Ab,shadowmap_vertex:Cb,shadowmask_pars_fragment:Pb,skinbase_vertex:Ib,skinning_pars_vertex:Db,skinning_vertex:Lb,skinnormal_vertex:Nb,specularmap_fragment:Ub,specularmap_pars_fragment:zb,tonemapping_fragment:Ob,tonemapping_pars_fragment:Fb,transmission_fragment:Bb,transmission_pars_fragment:kb,uv_pars_fragment:Hb,uv_pars_vertex:Gb,uv_vertex:Vb,worldpos_vertex:Wb,background_vert:Xb,background_frag:qb,backgroundCube_vert:Yb,backgroundCube_frag:$b,cube_vert:Zb,cube_frag:Jb,depth_vert:jb,depth_frag:Kb,distance_vert:Qb,distance_frag:eT,equirect_vert:tT,equirect_frag:nT,linedashed_vert:iT,linedashed_frag:sT,meshbasic_vert:rT,meshbasic_frag:oT,meshlambert_vert:aT,meshlambert_frag:lT,meshmatcap_vert:cT,meshmatcap_frag:hT,meshnormal_vert:uT,meshnormal_frag:fT,meshphong_vert:dT,meshphong_frag:pT,meshphysical_vert:mT,meshphysical_frag:gT,meshtoon_vert:xT,meshtoon_frag:vT,points_vert:yT,points_frag:_T,shadow_vert:MT,shadow_frag:ST,sprite_vert:bT,sprite_frag:TT},Ce={common:{diffuse:{value:new Oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new Oe(16777215)},opacity:{value:1},center:{value:new se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},fs={basic:{uniforms:Hn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.fog]),vertexShader:_t.meshbasic_vert,fragmentShader:_t.meshbasic_frag},lambert:{uniforms:Hn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new Oe(0)},envMapIntensity:{value:1}}]),vertexShader:_t.meshlambert_vert,fragmentShader:_t.meshlambert_frag},phong:{uniforms:Hn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new Oe(0)},specular:{value:new Oe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:_t.meshphong_vert,fragmentShader:_t.meshphong_frag},standard:{uniforms:Hn([Ce.common,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.roughnessmap,Ce.metalnessmap,Ce.fog,Ce.lights,{emissive:{value:new Oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_t.meshphysical_vert,fragmentShader:_t.meshphysical_frag},toon:{uniforms:Hn([Ce.common,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.gradientmap,Ce.fog,Ce.lights,{emissive:{value:new Oe(0)}}]),vertexShader:_t.meshtoon_vert,fragmentShader:_t.meshtoon_frag},matcap:{uniforms:Hn([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,{matcap:{value:null}}]),vertexShader:_t.meshmatcap_vert,fragmentShader:_t.meshmatcap_frag},points:{uniforms:Hn([Ce.points,Ce.fog]),vertexShader:_t.points_vert,fragmentShader:_t.points_frag},dashed:{uniforms:Hn([Ce.common,Ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_t.linedashed_vert,fragmentShader:_t.linedashed_frag},depth:{uniforms:Hn([Ce.common,Ce.displacementmap]),vertexShader:_t.depth_vert,fragmentShader:_t.depth_frag},normal:{uniforms:Hn([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,{opacity:{value:1}}]),vertexShader:_t.meshnormal_vert,fragmentShader:_t.meshnormal_frag},sprite:{uniforms:Hn([Ce.sprite,Ce.fog]),vertexShader:_t.sprite_vert,fragmentShader:_t.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_t.background_vert,fragmentShader:_t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:_t.backgroundCube_vert,fragmentShader:_t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_t.cube_vert,fragmentShader:_t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_t.equirect_vert,fragmentShader:_t.equirect_frag},distance:{uniforms:Hn([Ce.common,Ce.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_t.distance_vert,fragmentShader:_t.distance_frag},shadow:{uniforms:Hn([Ce.lights,Ce.fog,{color:{value:new Oe(0)},opacity:{value:1}}]),vertexShader:_t.shadow_vert,fragmentShader:_t.shadow_frag}};fs.physical={uniforms:Hn([fs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new st},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new Oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new Oe(0)},specularColor:{value:new Oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:_t.meshphysical_vert,fragmentShader:_t.meshphysical_frag};var Ju={r:0,b:0,g:0},ET=new it,yv=new st;yv.set(-1,0,0,0,1,0,0,0,1);function wT(n,e,t,i,s,r){let o=new Oe(0),a=s===!0?0:1,l,c,h=null,f=0,u=null;function d(v){let S=v.isScene===!0?v.background:null;if(S&&S.isTexture){let x=v.backgroundBlurriness>0;S=e.get(S,x)}return S}function m(v){let S=!1,x=d(v);x===null?g(o,a):x&&x.isColor&&(g(x,1),S=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(v,S){let x=d(S);x&&x.isCubeTexture?(c===void 0&&(c=new oe(new Ue(1,1,1),new Ht({name:"BackgroundCubeMaterial",uniforms:Xr(fs.backgroundCube.uniforms),vertexShader:fs.backgroundCube.vertexShader,fragmentShader:fs.backgroundCube.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,T,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ET.makeRotationFromEuler(S.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(yv),c.material.toneMapped=St.getTransfer(x.colorSpace)!==Dt,(h!==x||f!==x.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=x,f=x.version,u=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new oe(new si(2,2),new Ht({name:"BackgroundMaterial",uniforms:Xr(fs.background.uniforms),vertexShader:fs.background.vertexShader,fragmentShader:fs.background.fragmentShader,side:sr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=St.getTransfer(x.colorSpace)!==Dt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||f!==x.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=x,f=x.version,u=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function g(v,S){v.getRGB(Ju,Ap(n)),t.buffers.color.setClear(Ju.r,Ju.g,Ju.b,S,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,S=1){o.set(v),a=S,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,g(o,a)},render:m,addToRenderList:y,dispose:p}}function RT(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,o=!1;function a(D,N,F,L,k){let X=!1,B=f(D,L,F,N);r!==B&&(r=B,c(r.object)),X=d(D,L,F,k),X&&m(D,L,F,k),k!==null&&e.update(k,n.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,x(D,N,F,L),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return n.createVertexArray()}function c(D){return n.bindVertexArray(D)}function h(D){return n.deleteVertexArray(D)}function f(D,N,F,L){let k=L.wireframe===!0,X=i[N.id];X===void 0&&(X={},i[N.id]=X);let B=D.isInstancedMesh===!0?D.id:0,ee=X[B];ee===void 0&&(ee={},X[B]=ee);let H=ee[F.id];H===void 0&&(H={},ee[F.id]=H);let $=H[k];return $===void 0&&($=u(l()),H[k]=$),$}function u(D){let N=[],F=[],L=[];for(let k=0;k<t;k++)N[k]=0,F[k]=0,L[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:F,attributeDivisors:L,object:D,attributes:{},index:null}}function d(D,N,F,L){let k=r.attributes,X=N.attributes,B=0,ee=F.getAttributes();for(let H in ee)if(ee[H].location>=0){let Q=k[H],Se=X[H];if(Se===void 0&&(H==="instanceMatrix"&&D.instanceMatrix&&(Se=D.instanceMatrix),H==="instanceColor"&&D.instanceColor&&(Se=D.instanceColor)),Q===void 0||Q.attribute!==Se||Se&&Q.data!==Se.data)return!0;B++}return r.attributesNum!==B||r.index!==L}function m(D,N,F,L){let k={},X=N.attributes,B=0,ee=F.getAttributes();for(let H in ee)if(ee[H].location>=0){let Q=X[H];Q===void 0&&(H==="instanceMatrix"&&D.instanceMatrix&&(Q=D.instanceMatrix),H==="instanceColor"&&D.instanceColor&&(Q=D.instanceColor));let Se={};Se.attribute=Q,Q&&Q.data&&(Se.data=Q.data),k[H]=Se,B++}r.attributes=k,r.attributesNum=B,r.index=L}function y(){let D=r.newAttributes;for(let N=0,F=D.length;N<F;N++)D[N]=0}function g(D){p(D,0)}function p(D,N){let F=r.newAttributes,L=r.enabledAttributes,k=r.attributeDivisors;F[D]=1,L[D]===0&&(n.enableVertexAttribArray(D),L[D]=1),k[D]!==N&&(n.vertexAttribDivisor(D,N),k[D]=N)}function v(){let D=r.newAttributes,N=r.enabledAttributes;for(let F=0,L=N.length;F<L;F++)N[F]!==D[F]&&(n.disableVertexAttribArray(F),N[F]=0)}function S(D,N,F,L,k,X,B){B===!0?n.vertexAttribIPointer(D,N,F,k,X):n.vertexAttribPointer(D,N,F,L,k,X)}function x(D,N,F,L){y();let k=L.attributes,X=F.getAttributes(),B=N.defaultAttributeValues;for(let ee in X){let H=X[ee];if(H.location>=0){let $=k[ee];if($===void 0&&(ee==="instanceMatrix"&&D.instanceMatrix&&($=D.instanceMatrix),ee==="instanceColor"&&D.instanceColor&&($=D.instanceColor)),$!==void 0){let Q=$.normalized,Se=$.itemSize,Ne=e.get($);if(Ne===void 0)continue;let Y=Ne.buffer,j=Ne.type,ae=Ne.bytesPerElement,de=j===n.INT||j===n.UNSIGNED_INT||$.gpuType===fu;if($.isInterleavedBufferAttribute){let le=$.data,Re=le.isInterleavedBuffer===!0?le.stride:le.itemSize,at=$.offset;if(le.isInstancedInterleavedBuffer||le.isInstancedBufferAttribute){for(let Ge=0;Ge<H.locationSize;Ge++)p(H.location+Ge,le.meshPerAttribute);D.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let Ge=0;Ge<H.locationSize;Ge++)g(H.location+Ge);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let Ge=0;Ge<H.locationSize;Ge++)S(H.location+Ge,Se/H.locationSize,j,Q,Re*ae,(at+Se/H.locationSize*Ge)*ae,de)}else{if($.isInstancedBufferAttribute){for(let le=0;le<H.locationSize;le++)p(H.location+le,$.meshPerAttribute);D.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let le=0;le<H.locationSize;le++)g(H.location+le);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let le=0;le<H.locationSize;le++)S(H.location+le,Se/H.locationSize,j,Q,Se*ae,Se/H.locationSize*le*ae,de)}}else if(B!==void 0){let Q=B[ee];if(Q!==void 0)switch(Q.length){case 2:n.vertexAttrib2fv(H.location,Q);break;case 3:n.vertexAttrib3fv(H.location,Q);break;case 4:n.vertexAttrib4fv(H.location,Q);break;default:n.vertexAttrib1fv(H.location,Q)}}}}v()}function b(){C();for(let D in i){let N=i[D];for(let F in N){let L=N[F];for(let k in L){let X=L[k];for(let B in X)h(X[B].object),delete X[B];delete L[k]}}delete i[D]}}function T(D){if(i[D.id]===void 0)return;let N=i[D.id];for(let F in N){let L=N[F];for(let k in L){let X=L[k];for(let B in X)h(X[B].object),delete X[B];delete L[k]}}delete i[D.id]}function M(D){for(let N in i){let F=i[N];for(let L in F){let k=F[L];if(k[D.id]===void 0)continue;let X=k[D.id];for(let B in X)h(X[B].object),delete X[B];delete k[D.id]}}}function E(D){for(let N in i){let F=i[N],L=D.isInstancedMesh===!0?D.id:0,k=F[L];if(k!==void 0){for(let X in k){let B=k[X];for(let ee in B)h(B[ee].object),delete B[ee];delete k[X]}delete F[L],Object.keys(F).length===0&&delete i[N]}}}function C(){A(),o=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:A,dispose:b,releaseStatesOfGeometry:T,releaseStatesOfObject:E,releaseStatesOfProgram:M,initAttributes:y,enableAttribute:g,disableUnusedAttributes:v}}function AT(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];t.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function CT(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let M=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(M){return!(M!==yi&&i.convert(M)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(M){let E=M===rn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(M!==kn&&M!==Li&&!E&&i.convert(M)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(M){if(M==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Ke("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:x,maxSamples:b,samples:T}}function PT(n){let e=this,t=null,i=0,s=!1,r=!1,o=new Wi,a=new st,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||i!==0||s;return s=u,i=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,d){let m=f.clippingPlanes,y=f.clipIntersection,g=f.clipShadows,p=n.get(f);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let v=r?0:i,S=v*4,x=p.clippingState||null;l.value=x,x=h(m,u,S,d);for(let b=0;b!==S;++b)x[b]=t[b];p.clippingState=x,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(f,u,d,m){let y=f!==null?f.length:0,g=null;if(y!==0){if(g=l.value,m!==!0||g===null){let p=d+y*4,v=u.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<p)&&(g=new Float32Array(p));for(let S=0,x=d;S!==y;++S,x+=4)o.copy(f[S]).applyMatrix4(v,a),o.normal.toArray(g,x),g[x+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,g}}var $l=class extends Kt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new sl(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ue(5,5,5),r=new Ht({name:"CubemapFromEquirect",uniforms:Xr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Nn,blending:Pn});r.uniforms.tEquirect.value=t;let o=new oe(s,r),a=t.minFilter;return t.minFilter===Ls&&(t.minFilter=Zn),new Jo(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},jx=256,IT=3,DT=20,_v=256,Mv=16,LT=3,NT=new I,UT=new Oe,na=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Jo(1,10,null),this._boxMesh=new oe(new Ue(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=NT}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,m=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(UT));let g=new Jo(i,s,h);return g.position.copy(a),g.update(l,e),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=m,e.background=y,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ev(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qx(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(jx,Tp(e))}_fromTexture(e,t){e.mapping===Wr||e.mapping===Ko?this._setSize(e.image.length===0?jx:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Kx(e,!1,!1),i=Math.log2(e)-IT;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Kx(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Wr||e.mapping===Ko?(this._cubemapMaterial===null&&(this._cubemapMaterial=ev()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Qx()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=zT(),this._integrationMaterial=OT());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Mv);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-LT)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(_v*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=FT());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}};function Kx(n,e,t){return new $l(n,{minFilter:Ls,generateMipmaps:e,type:rn,colorSpace:Ya,depthBuffer:t})}function Zl(n,e,t){return new Ht({name:n,uniforms:e,vertexShader:_t.cube_vert,fragmentShader:t,side:Nn,blending:Pn,depthTest:!1,depthWrite:!1})}function zT(){return Zl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${_v}u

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
	`)}function OT(){return Zl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Mv}},`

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
	`)}function FT(){return Zl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${DT}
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
	`)}function Qx(){return Zl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ev(){return Zl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function BT(n){let e=new WeakMap,t=new WeakMap,i=null;function s(u,d=!1){return u==null?null:d?o(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===cu||d===hu)if(e.has(u)){let m=e.get(u).texture;return a(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let y=new $l(m.height);return y.fromEquirectangularTexture(n,u),e.set(u,y),u.addEventListener("dispose",c),a(y.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,m=d===cu||d===hu,y=d===Wr||d===Ko;if(m||y){let g=t.get(u),p=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return i===null&&(i=new na(n)),g=m?i.fromEquirectangular(u,g):i.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),g.texture;if(g!==void 0)return g.texture;{let v=u.image;return m&&v&&v.height>0||y&&v&&l(v)?(i===null&&(i=new na(n)),g=m?i.fromEquirectangular(u):i.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function a(u,d){return d===cu?u.mapping=Wr:d===hu&&(u.mapping=Ko),u}function l(u){let d=0,m=6;for(let y=0;y<m;y++)u[y]!==void 0&&d++;return d===m}function c(u){let d=u.target;d.removeEventListener("dispose",c);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function f(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function kT(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Ir("WebGLRenderer: "+i+" extension not supported."),s}}}function HT(n,e,t,i){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let y=r.get(m);y&&(e.remove(y),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),o.register(y,y.id,y),t.memory.geometries++),y}function h(m){let y=m.attributes;for(let g in y)e.update(y[g],n.ARRAY_BUFFER)}function f(m){let y=m.index,g=m.attributes.position,p=0;if(g===void 0)return;let v=y!==null?y.array.length:g.array.length/3-1,S=g.count>=65535?el:Qa,x=new S(Math.ceil(v/3)*6,1),b=x.array;if(y!==null){let M=y.array;p=y.version;for(let E=0,C=0;E<v;E+=3){let A=M[E+0],D=M[E+1],N=M[E+2];b[C++]=A,b[C++]=D,b[C++]=D,b[C++]=N,b[C++]=N,b[C++]=A}}else{p=g.version;for(let M=0,E=0;M<v;M+=3){let C=M+0,A=M+1,D=M+2;b[E++]=C,b[E++]=A,b[E++]=A,b[E++]=D,b[E++]=D,b[E++]=C}}x.version=p;let T=r.get(m);T&&e.remove(T),r.set(m,x)}function u(m){let y=r.get(m);if(y){let g=m.index;g!==null&&y.version<g.version&&f(m)}else f(m);return r.get(m)}function d(){for(let m in s){let y=s[m].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function GT(n,e,t){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,u){n.drawElements(i,u,r,f*o),t.update(u,i,1)}function c(f,u,d){d!==0&&(n.drawElementsInstanced(i,u,r,f*o,d),t.update(u,i,d))}function h(f,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,f,0,d);let y=0;for(let g=0;g<d;g++)y+=u[g];t.update(y,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function VT(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:et("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function WT(n,e,t){let i=new WeakMap,s=new jt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==f){let C=function(){M.dispose(),i.delete(a),a.removeEventListener("dispose",C)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],S=0;d===!0&&(S=1),m===!0&&(S=2),y===!0&&(S=3);let x=a.attributes.position.count*S,b=1;x>e.maxTextureSize&&(b=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let T=new Float32Array(x*b*4*f),M=new ja(T,x,b,f);M.type=Li,M.needsUpdate=!0;let E=S*4;for(let A=0;A<f;A++){let D=g[A],N=p[A],F=v[A],L=x*b*4*A;for(let k=0;k<D.count;k++){let X=k*E;d===!0&&(s.fromBufferAttribute(D,k),T[L+X+0]=s.x,T[L+X+1]=s.y,T[L+X+2]=s.z,T[L+X+3]=0),m===!0&&(s.fromBufferAttribute(N,k),T[L+X+4]=s.x,T[L+X+5]=s.y,T[L+X+6]=s.z,T[L+X+7]=0),y===!0&&(s.fromBufferAttribute(F,k),T[L+X+8]=s.x,T[L+X+9]=s.y,T[L+X+10]=s.z,T[L+X+11]=F.itemSize===4?s.w:1)}}u={count:f,texture:M,size:new se(x,b)},i.set(a,u),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let d=0;for(let y=0;y<c.length;y++)d+=c[y];let m=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function XT(n,e,t,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,u=e.get(c,f);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var qT={[Il]:"LINEAR_TONE_MAPPING",[Dl]:"REINHARD_TONE_MAPPING",[Ll]:"CINEON_TONE_MAPPING",[Vr]:"ACES_FILMIC_TONE_MAPPING",[Ul]:"AGX_TONE_MAPPING",[zl]:"NEUTRAL_TONE_MAPPING",[Nl]:"CUSTOM_TONE_MAPPING"};function YT(n,e,t,i,s,r){let o=new Kt(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new At;h.setAttribute("position",new Ye([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ye([0,2,0,0,2,0],2));let f=new Yo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new oe(h,f),d=new Br(-1,1,1,-1,0,1),m=null,y=null,g=!1,p,v=null,S=[],x=!1;this.setSize=function(b,T){o.setSize(b,T),a!==null&&a.setSize(b,T),l!==null&&l.setSize(b,T);for(let M=0;M<S.length;M++){let E=S[M];E.setSize&&E.setSize(b,T)}},this.setEffects=function(b){S=b,x=S.length>0&&S[0].isRenderPass===!0;let T=o.width,M=o.height;S.length>0&&a===null&&(a=new Kt(T,M,{type:rn,depthBuffer:!1,stencilBuffer:!1}),l=new Kt(T,M,{type:rn,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&S.some(C=>C.needsDepthTexture===!0);E!==(o.depthTexture!==null)&&(E===!0&&c===null&&(c=new Xi(T,M),r===!0&&(c.format=$i,c.type=Ns)),o.dispose(),o.depthTexture=E?c:null,o.resolveDepthBuffer=E,o.storeMultisampledDepthBuffer=E);for(let C=0;C<S.length;C++){let A=S[C];A.setSize&&A.setSize(T,M),E&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(b,T){if(g||b.toneMapping===hs&&S.length===0)return!1;if(v=T,T!==null){let M=T.width,E=T.height;(o.width!==M||o.height!==E)&&this.setSize(M,E)}return x===!1&&b.setRenderTarget(o),p=b.toneMapping,b.toneMapping=hs,!0},this.hasRenderPass=function(){return x},this.end=function(b,T){b.toneMapping=p,g=!0;let M=o,E=a;for(let C=0;C<S.length;C++){let A=S[C];A.enabled!==!1&&(A.render(b,E,M,T),A.needsSwap!==!1&&(M=E,E=E===a?l:a))}if(m!==b.outputColorSpace||y!==b.toneMapping){m=b.outputColorSpace,y=b.toneMapping,f.defines={},St.getTransfer(m)===Dt&&(f.defines.SRGB_TRANSFER="");let C=qT[y];C&&(f.defines[C]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=M.texture,b.setRenderTarget(v),b.render(u,d),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var Sv=new Jn,bv=new Xi(1,1),Tv=new rl(1),Ev=new ja,wv=new Oh,Rv=new sl,tv=[],nv=[],iv=new Float32Array(16),sv=new Float32Array(9),rv=new Float32Array(4);function ia(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=tv[s];if(r===void 0&&(r=new Float32Array(s),tv[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function bn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Tn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Qu(n,e){let t=nv[e];t===void 0&&(t=new Int32Array(e),nv[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function $T(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function ZT(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bn(t,e))return;n.uniform2fv(this.addr,e),Tn(t,e)}}function JT(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(bn(t,e))return;n.uniform3fv(this.addr,e),Tn(t,e)}}function jT(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bn(t,e))return;n.uniform4fv(this.addr,e),Tn(t,e)}}function KT(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(bn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Tn(t,e)}else{if(bn(t,i))return;rv.set(i),n.uniformMatrix2fv(this.addr,!1,rv),Tn(t,i)}}function QT(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(bn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Tn(t,e)}else{if(bn(t,i))return;sv.set(i),n.uniformMatrix3fv(this.addr,!1,sv),Tn(t,i)}}function eE(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(bn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Tn(t,e)}else{if(bn(t,i))return;iv.set(i),n.uniformMatrix4fv(this.addr,!1,iv),Tn(t,i)}}function tE(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function nE(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bn(t,e))return;n.uniform2iv(this.addr,e),Tn(t,e)}}function iE(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bn(t,e))return;n.uniform3iv(this.addr,e),Tn(t,e)}}function sE(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bn(t,e))return;n.uniform4iv(this.addr,e),Tn(t,e)}}function rE(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function oE(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bn(t,e))return;n.uniform2uiv(this.addr,e),Tn(t,e)}}function aE(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bn(t,e))return;n.uniform3uiv(this.addr,e),Tn(t,e)}}function lE(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bn(t,e))return;n.uniform4uiv(this.addr,e),Tn(t,e)}}function ef(n){return n.version===0&&(n.compareFunction=_p,n.needsUpdate=!0),n}function cE(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=ef(bv):r=Sv,t.setTexture2D(e||r,s)}function hE(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||wv,s)}function uE(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=ef(Tv):r=Rv,t.setTextureCube(e||r,s)}function fE(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Ev,s)}function dE(n){switch(n){case 5126:return $T;case 35664:return ZT;case 35665:return JT;case 35666:return jT;case 35674:return KT;case 35675:return QT;case 35676:return eE;case 5124:case 35670:return tE;case 35667:case 35671:return nE;case 35668:case 35672:return iE;case 35669:case 35673:return sE;case 5125:return rE;case 36294:return oE;case 36295:return aE;case 36296:return lE;case 35678:case 36198:case 36298:case 36306:case 35682:return cE;case 35679:case 36299:case 36307:return hE;case 35680:case 36300:case 36308:case 36293:return uE;case 36289:case 36303:case 36311:case 36292:return fE}}function pE(n,e){n.uniform1fv(this.addr,e)}function mE(n,e){let t=ia(e,this.size,2);n.uniform2fv(this.addr,t)}function gE(n,e){let t=ia(e,this.size,3);n.uniform3fv(this.addr,t)}function xE(n,e){let t=ia(e,this.size,4);n.uniform4fv(this.addr,t)}function vE(n,e){let t=ia(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function yE(n,e){let t=ia(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function _E(n,e){let t=ia(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function ME(n,e){n.uniform1iv(this.addr,e)}function SE(n,e){n.uniform2iv(this.addr,e)}function bE(n,e){n.uniform3iv(this.addr,e)}function TE(n,e){n.uniform4iv(this.addr,e)}function EE(n,e){n.uniform1uiv(this.addr,e)}function wE(n,e){n.uniform2uiv(this.addr,e)}function RE(n,e){n.uniform3uiv(this.addr,e)}function AE(n,e){n.uniform4uiv(this.addr,e)}function CE(n,e,t){let i=this.cache,s=e.length,r=Qu(t,s);bn(i,r)||(n.uniform1iv(this.addr,r),Tn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=ef(bv):o=Sv;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function PE(n,e,t){let i=this.cache,s=e.length,r=Qu(t,s);bn(i,r)||(n.uniform1iv(this.addr,r),Tn(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||wv,r[o])}function IE(n,e,t){let i=this.cache,s=e.length,r=Qu(t,s);bn(i,r)||(n.uniform1iv(this.addr,r),Tn(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=ef(Tv):o=Rv;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function DE(n,e,t){let i=this.cache,s=e.length,r=Qu(t,s);bn(i,r)||(n.uniform1iv(this.addr,r),Tn(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Ev,r[o])}function LE(n){switch(n){case 5126:return pE;case 35664:return mE;case 35665:return gE;case 35666:return xE;case 35674:return vE;case 35675:return yE;case 35676:return _E;case 5124:case 35670:return ME;case 35667:case 35671:return SE;case 35668:case 35672:return bE;case 35669:case 35673:return TE;case 5125:return EE;case 36294:return wE;case 36295:return RE;case 36296:return AE;case 35678:case 36198:case 36298:case 36306:case 35682:return CE;case 35679:case 36299:case 36307:return PE;case 35680:case 36300:case 36308:case 36293:return IE;case 36289:case 36303:case 36311:case 36292:return DE}}var Bp=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=dE(t.type)}},kp=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=LE(t.type)}},Hp=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},Op=/(\w+)(\])?(\[|\.)?/g;function ov(n,e){n.seq.push(e),n.map[e.id]=e}function NE(n,e,t){let i=n.name,s=i.length;for(Op.lastIndex=0;;){let r=Op.exec(i),o=Op.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){ov(t,c===void 0?new Bp(a,n,e):new kp(a,n,e));break}else{let f=t.map[a];f===void 0&&(f=new Hp(a),ov(t,f)),t=f}}}var ta=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);NE(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function av(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var UE=37297,zE=0;function OE(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var lv=new st;function FE(n){St._getMatrix(lv,St.workingColorSpace,n);let e=`mat3( ${lv.elements.map(t=>t.toFixed(4))} )`;switch(St.getTransfer(n)){case $a:return[e,"LinearTransferOETF"];case Dt:return[e,"sRGBTransferOETF"];default:return Ke("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function cv(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+OE(n.getShaderSource(e),a)}else return r}function BE(n,e){let t=FE(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var kE={[Il]:"Linear",[Dl]:"Reinhard",[Ll]:"Cineon",[Vr]:"ACESFilmic",[Ul]:"AgX",[zl]:"Neutral",[Nl]:"Custom"};function HE(n,e){let t=kE[e];return t===void 0?(Ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ju=new I;function GE(){St.getLuminanceCoefficients(ju);let n=ju.x.toFixed(4),e=ju.y.toFixed(4),t=ju.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function VE(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Yl).join(`
`)}function WE(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function XE(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Yl(n){return n!==""}function hv(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function uv(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var qE=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gp(n){return n.replace(qE,YE)}function YE(n,e){let t=_t[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Gp(t)}var $E=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fv(n){return n.replace($E,ZE)}function ZE(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function dv(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var JE={[Hr]:"SHADOWMAP_TYPE_PCF",[jo]:"SHADOWMAP_TYPE_VSM"};function jE(n){return JE[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var KE={[Ko]:"ENVMAP_MODE_REFRACTION"};function QE(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":KE[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var e2={[hp]:"ENVMAP_BLENDING_MULTIPLY",[Ax]:"ENVMAP_BLENDING_MIX",[Cx]:"ENVMAP_BLENDING_ADD"};function t2(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":e2[n.combine]||"ENVMAP_BLENDING_NONE"}function n2(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=jE(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=QE(t),f=t2(t),u=VE(t),d=WE(r),m=s.createProgram(),y,g,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Yl).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Yl).join(`
`),g.length>0&&(g+=`
`)):(y=[dv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Yl).join(`
`),g=[dv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==hs?"#define TONE_MAPPING":"",t.toneMapping!==hs?_t.tonemapping_pars_fragment:"",t.toneMapping!==hs?HE("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",_t.colorspace_pars_fragment,BE("linearToOutputTexel",t.outputColorSpace),GE(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Yl).join(`
`)),o=Gp(o),o=hv(o,t),o=uv(o,t),a=Gp(a),a=hv(a,t),a=uv(a,t),o=fv(o),a=fv(a),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",t.glslVersion===Sp?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Sp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=p+y+o,S=p+g+a,x=av(s,s.VERTEX_SHADER,v),b=av(s,s.FRAGMENT_SHADER,S);s.attachShader(m,x),s.attachShader(m,b),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function T(A){if(n.debug.checkShaderErrors){let D=s.getProgramInfoLog(m)||"",N=s.getShaderInfoLog(x)||"",F=s.getShaderInfoLog(b)||"",L=D.trim(),k=N.trim(),X=F.trim(),B=!0,ee=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(B=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,x,b);else{let H=cv(s,x,"vertex"),$=cv(s,b,"fragment");et("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+L+`
`+H+`
`+$)}else L!==""?Ke("WebGLProgram: Program Info Log:",L):(k===""||X==="")&&(ee=!1);ee&&(A.diagnostics={runnable:B,programLog:L,vertexShader:{log:k,prefix:y},fragmentShader:{log:X,prefix:g}})}s.deleteShader(x),s.deleteShader(b),M=new ta(s,m),E=XE(s,m)}let M;this.getUniforms=function(){return M===void 0&&T(this),M};let E;this.getAttributes=function(){return E===void 0&&T(this),E};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(m,UE)),C},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=zE++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=x,this.fragmentShader=b,this}var i2=0,Vp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Wp(e),t.set(e,i)),i}},Wp=class{constructor(e){this.id=i2++,this.code=e,this.usedTimes=0}};function s2(n){return n===or||n===Gl||n===Vl}function r2(n,e,t,i,s,r){let o=new Fo,a=new Vp,l=new Set,c=[],h=new Map,f=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(M){return l.add(M),M===0?"uv":`uv${M}`}function m(M,E,C,A,D,N){let F=A.fog,L=D.geometry,k=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?A.environment:null,X=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,B=e.get(M.envMap||k,X),ee=u[M.type],H=i.precision;M.precision!==null&&(H=i.getMaxPrecision(M.precision),H!==M.precision&&Ke("WebGLProgram.getParameters:",M.precision,"not supported, using",H,"instead."));let $=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,Q=$!==void 0?$.length:0,Se=0;L.morphAttributes.position!==void 0&&(Se=1),L.morphAttributes.normal!==void 0&&(Se=2),L.morphAttributes.color!==void 0&&(Se=3);let Ne,Y,j,ae;if(ee){let Ae=fs[ee];Ne=Ae.vertexShader,Y=Ae.fragmentShader}else{Ne=M.vertexShader,Y=M.fragmentShader;let Ae=a.getVertexShaderStage(M),zt=a.getFragmentShaderStage(M);a.update(M,Ae,zt),j=Ae.id,ae=zt.id}let de=n.getRenderTarget(),le=n.state.buffers.depth.getReversed(),Re=D.isInstancedMesh===!0,at=D.isBatchedMesh===!0,Ge=!!M.map,nt=!!M.matcap,ht=!!B,re=ht&&B.isPMREMTexture===!0,ve=!!M.aoMap,ge=!!M.lightMap,De=!!M.bumpMap&&M.wireframe===!1,be=!!M.normalMap,rt=!!M.displacementMap,He=!!M.emissiveMap,mt=!!M.metalnessMap,xt=!!M.roughnessMap,Tt=M.anisotropy>0,O=M.clearcoat>0,Jt=M.diffuseRoughness>0,ft=M.dispersion>0,Lt=M.retroreflectivity>0,ye=M.iridescence>0,kt=M.sheen>0,qe=M.transmission>0,je=Tt&&!!M.anisotropyMap,P=O&&!!M.clearcoatMap,w=O&&!!M.clearcoatNormalMap,G=O&&!!M.clearcoatRoughnessMap,he=Jt&&!!M.diffuseRoughnessMap,ie=ye&&!!M.iridescenceMap,pe=ye&&!!M.iridescenceThicknessMap,_e=kt&&!!M.sheenColorMap,Z=kt&&!!M.sheenRoughnessMap,K=!!M.specularMap,me=!!M.specularColorMap,U=!!M.specularIntensityMap,ne=qe&&!!M.transmissionMap,J=qe&&!!M.thicknessMap,Te=!!M.gradientMap,xe=!!M.alphaMap,Me=M.alphaTest>0,Ze=!!M.alphaHash,vt=!!M.extensions,fe=hs;M.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(fe=n.toneMapping);let Je=re?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,gt={shaderID:ee,shaderType:M.type,shaderName:M.name,vertexShader:Ne,fragmentShader:Y,defines:M.defines,customVertexShaderID:j,customFragmentShaderID:ae,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:H,batching:at,batchingColor:at&&D._colorsTexture!==null,instancing:Re,instancingColor:Re&&D.instanceColor!==null,instancingMorph:Re&&D.morphTexture!==null,outputColorSpace:de===null?n.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:St.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:Ge,matcap:nt,envMap:ht,envMapMode:ht&&B.mapping,envMapPMREM:re,envMapMaxLod:re?Je.length-1:null,envMapSize:re?Je[0].width:null,aoMap:ve,lightMap:ge,bumpMap:De,normalMap:be,displacementMap:rt,emissiveMap:He,normalMapObjectSpace:be&&M.normalMapType===Dx,normalMapTangentSpace:be&&M.normalMapType===Wl,packedNormalMap:be&&M.normalMapType===Wl&&s2(M.normalMap.format),metalnessMap:mt,roughnessMap:xt,anisotropy:Tt,anisotropyMap:je,clearcoat:O,clearcoatMap:P,clearcoatNormalMap:w,clearcoatRoughnessMap:G,diffuseRoughness:Jt,diffuseRoughnessMap:he,dispersion:ft,retroreflection:Lt,iridescence:ye,iridescenceMap:ie,iridescenceThicknessMap:pe,sheen:kt,sheenColorMap:_e,sheenRoughnessMap:Z,specularMap:K,specularColorMap:me,specularIntensityMap:U,transmission:qe,transmissionMap:ne,thicknessMap:J,gradientMap:Te,opaque:M.transparent===!1&&M.blending===rr&&M.alphaToCoverage===!1,alphaMap:xe,alphaTest:Me,alphaHash:Ze,combine:M.combine,mapUv:Ge&&d(M.map.channel),aoMapUv:ve&&d(M.aoMap.channel),lightMapUv:ge&&d(M.lightMap.channel),bumpMapUv:De&&d(M.bumpMap.channel),normalMapUv:be&&d(M.normalMap.channel),displacementMapUv:rt&&d(M.displacementMap.channel),emissiveMapUv:He&&d(M.emissiveMap.channel),metalnessMapUv:mt&&d(M.metalnessMap.channel),roughnessMapUv:xt&&d(M.roughnessMap.channel),anisotropyMapUv:je&&d(M.anisotropyMap.channel),clearcoatMapUv:P&&d(M.clearcoatMap.channel),clearcoatNormalMapUv:w&&d(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&d(M.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:he&&d(M.diffuseRoughnessMap.channel),iridescenceMapUv:ie&&d(M.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&d(M.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&d(M.sheenColorMap.channel),sheenRoughnessMapUv:Z&&d(M.sheenRoughnessMap.channel),specularMapUv:K&&d(M.specularMap.channel),specularColorMapUv:me&&d(M.specularColorMap.channel),specularIntensityMapUv:U&&d(M.specularIntensityMap.channel),transmissionMapUv:ne&&d(M.transmissionMap.channel),thicknessMapUv:J&&d(M.thicknessMap.channel),alphaMapUv:xe&&d(M.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(be||Tt),vertexNormals:!!L.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!L.attributes.uv&&(Ge||xe),fog:!!F,useFog:M.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||L.attributes.normal===void 0&&be===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:le,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:Se,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:N.filter(Ae=>Ae.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:fe,decodeVideoTexture:Ge&&M.map.isVideoTexture===!0&&St.getTransfer(M.map.colorSpace)===Dt,decodeVideoTextureEmissive:He&&M.emissiveMap.isVideoTexture===!0&&St.getTransfer(M.emissiveMap.colorSpace)===Dt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===pn,flipSided:M.side===Nn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:vt&&M.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(vt&&M.extensions.multiDraw===!0||at)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return gt.vertexUv1s=l.has(1),gt.vertexUv2s=l.has(2),gt.vertexUv3s=l.has(3),l.clear(),gt}function y(M){let E=[];if(M.shaderID?E.push(M.shaderID):(E.push(M.customVertexShaderID),E.push(M.customFragmentShaderID)),M.defines!==void 0)for(let C in M.defines)E.push(C),E.push(M.defines[C]);return M.isRawShaderMaterial===!1&&(g(E,M),p(E,M),E.push(n.outputColorSpace)),E.push(M.customProgramCacheKey),E.join()}function g(M,E){M.push(E.precision),M.push(E.outputColorSpace),M.push(E.envMapMode),M.push(E.envMapPMREM),M.push(E.envMapMaxLod),M.push(E.envMapSize),M.push(E.mapUv),M.push(E.alphaMapUv),M.push(E.lightMapUv),M.push(E.aoMapUv),M.push(E.bumpMapUv),M.push(E.normalMapUv),M.push(E.displacementMapUv),M.push(E.emissiveMapUv),M.push(E.metalnessMapUv),M.push(E.roughnessMapUv),M.push(E.anisotropyMapUv),M.push(E.clearcoatMapUv),M.push(E.clearcoatNormalMapUv),M.push(E.clearcoatRoughnessMapUv),M.push(E.diffuseRoughnessMapUv),M.push(E.iridescenceMapUv),M.push(E.iridescenceThicknessMapUv),M.push(E.sheenColorMapUv),M.push(E.sheenRoughnessMapUv),M.push(E.specularMapUv),M.push(E.specularColorMapUv),M.push(E.specularIntensityMapUv),M.push(E.transmissionMapUv),M.push(E.thicknessMapUv),M.push(E.combine),M.push(E.fogExp2),M.push(E.sizeAttenuation),M.push(E.morphTargetsCount),M.push(E.numSunLights),M.push(E.numDirLights),M.push(E.numPointLights),M.push(E.numSpotLights),M.push(E.numSpotLightMaps),M.push(E.numHemiLights),M.push(E.numRectAreaLights),M.push(E.numSunLightShadows),M.push(E.numDirLightShadows),M.push(E.numPointLightShadows),M.push(E.numSpotLightShadows),M.push(E.numSpotLightShadowsWithMaps),M.push(E.numLightProbes),M.push(E.numLightProbeGrids),M.push(E.shadowMapType),M.push(E.toneMapping),M.push(E.numClippingPlanes),M.push(E.numClipIntersection),M.push(E.depthPacking)}function p(M,E){o.disableAll(),E.instancing&&o.enable(0),E.instancingColor&&o.enable(1),E.instancingMorph&&o.enable(2),E.matcap&&o.enable(3),E.envMap&&o.enable(4),E.normalMapObjectSpace&&o.enable(5),E.normalMapTangentSpace&&o.enable(6),E.clearcoat&&o.enable(7),E.iridescence&&o.enable(8),E.alphaTest&&o.enable(9),E.vertexColors&&o.enable(10),E.vertexAlphas&&o.enable(11),E.vertexUv1s&&o.enable(12),E.vertexUv2s&&o.enable(13),E.vertexUv3s&&o.enable(14),E.vertexTangents&&o.enable(15),E.anisotropy&&o.enable(16),E.alphaHash&&o.enable(17),E.batching&&o.enable(18),E.dispersion&&o.enable(19),E.retroreflection&&o.enable(24),E.diffuseRoughness&&o.enable(25),E.batchingColor&&o.enable(20),E.gradientMap&&o.enable(21),E.packedNormalMap&&o.enable(22),E.vertexNormals&&o.enable(23),M.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),E.numLightProbeGrids>0&&o.enable(22),E.hasPositionAttribute&&o.enable(23),M.push(o.mask)}function v(M){let E=u[M.type],C;if(E){let A=fs[E];C=Un.clone(A.uniforms)}else C=M.uniforms;return C}function S(M,E){let C=h.get(E);return C!==void 0?++C.usedTimes:(C=new n2(n,E,M,s),c.push(C),h.set(E,C)),C}function x(M){if(--M.usedTimes===0){let E=c.indexOf(M);c[E]=c[c.length-1],c.pop(),h.delete(M.cacheKey),M.destroy()}}function b(M){a.remove(M)}function T(){a.dispose()}return{getParameters:m,getProgramCacheKey:y,getUniforms:v,acquireProgram:S,releaseProgram:x,releaseShaderCache:b,programs:c,dispose:T}}function o2(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function a2(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function pv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function mv(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function a(u,d,m,y,g,p){let v=n[e];return v===void 0?(v={id:u.id,object:u,geometry:d,material:m,materialVariant:o(u),groupOrder:y,renderOrder:u.renderOrder,z:g,group:p},n[e]=v):(v.id=u.id,v.object=u,v.geometry=d,v.material=m,v.materialVariant=o(u),v.groupOrder=y,v.renderOrder=u.renderOrder,v.z=g,v.group=p),e++,v}function l(u,d,m,y,g,p,v){v.reversedDepth===!0&&(g=-g);let S=a(u,d,m,y,g,p);m.transmission>0?i.push(S):m.transparent===!0?s.push(S):t.push(S)}function c(u,d,m,y,g,p){let v=a(u,d,m,y,g,p);m.transmission>0?i.unshift(v):m.transparent===!0?s.unshift(v):t.unshift(v)}function h(u,d){t.length>1&&t.sort(u||a2),i.length>1&&i.sort(d||pv),s.length>1&&s.sort(d||pv)}function f(){for(let u=e,d=n.length;u<d;u++){let m=n[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function l2(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new mv,n.set(i,[o])):s>=r.length?(o=new mv,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function c2(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new I,color:new Oe};break;case"SpotLight":t={position:new I,direction:new I,color:new Oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new Oe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new Oe,groundColor:new Oe};break;case"RectAreaLight":t={color:new Oe,position:new I,halfWidth:new I,halfHeight:new I};break}return n[e.id]=t,t}}}function h2(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var u2=0;function f2(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function d2(n){let e=new c2,t=h2(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new I);let s=new I,r=new it,o=new it;function a(c){let h=0,f=0,u=0;for(let N=0;N<9;N++)i.probe[N].set(0,0,0);let d=0,m=0,y=0,g=0,p=0,v=0,S=0,x=0,b=0,T=0,M=0,E=0,C=0,A=0;c.sort(f2);for(let N=0,F=c.length;N<F;N++){let L=c[N],k=L.color,X=L.intensity,B=L.distance,ee=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===or?ee=L.shadow.map.texture:ee=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=k.r*X,f+=k.g*X,u+=k.b*X;else if(L.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(L.sh.coefficients[H],X);A++}else if(L.isSunLight){let H=e.get(L);if(H.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let $=L.shadow,Q=t.get(L);Q.shadowIntensity=$.intensity,Q.shadowBias=$.bias,Q.shadowNormalBias=$.normalBias,Q.shadowRadius=$.radius,Q.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),i.sunShadow[m]=Q,i.sunShadowMap[m]=ee;let Se=$.getViewportCount();for(let Ne=0;Ne<Se;Ne++)i.sunShadowMatrix[y+Ne]=$.getMatrix(Ne),i.sunShadowCascade[y+Ne]=$._cascadeData[Ne];y+=Se,m++}i.sun[d]=H,d++}else if(L.isDirectionalLight){let H=e.get(L);if(H.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let $=L.shadow,Q=t.get(L);Q.shadowIntensity=$.intensity,Q.shadowBias=$.bias,Q.shadowNormalBias=$.normalBias,Q.shadowRadius=$.radius,Q.shadowMapSize=$.mapSize,i.directionalShadow[g]=Q,i.directionalShadowMap[g]=ee,i.directionalShadowMatrix[g]=L.shadow.matrix,b++}i.directional[g]=H,g++}else if(L.isSpotLight){let H=e.get(L);H.position.setFromMatrixPosition(L.matrixWorld),H.color.copy(k).multiplyScalar(X),H.distance=B,H.coneCos=Math.cos(L.angle),H.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),H.decay=L.decay,i.spot[v]=H;let $=L.shadow;if(L.map&&(i.spotLightMap[E]=L.map,E++,$.updateMatrices(L),L.castShadow&&C++),i.spotLightMatrix[v]=$.matrix,L.castShadow){let Q=t.get(L);Q.shadowIntensity=$.intensity,Q.shadowBias=$.bias,Q.shadowNormalBias=$.normalBias,Q.shadowRadius=$.radius,Q.shadowMapSize=$.mapSize,i.spotShadow[v]=Q,i.spotShadowMap[v]=ee,M++}v++}else if(L.isRectAreaLight){let H=e.get(L);H.color.copy(k).multiplyScalar(X),H.halfWidth.set(L.width*.5,0,0),H.halfHeight.set(0,L.height*.5,0),i.rectArea[S]=H,S++}else if(L.isPointLight){let H=e.get(L);if(H.color.copy(L.color).multiplyScalar(L.intensity),H.distance=L.distance,H.decay=L.decay,L.castShadow){let $=L.shadow,Q=t.get(L);Q.shadowIntensity=$.intensity,Q.shadowBias=$.bias,Q.shadowNormalBias=$.normalBias,Q.shadowRadius=$.radius,Q.shadowMapSize=$.mapSize,Q.shadowCameraNear=$.camera.near,Q.shadowCameraFar=$.camera.far,i.pointShadow[p]=Q,i.pointShadowMap[p]=ee,i.pointShadowMatrix[p]=L.shadow.matrix,T++}i.point[p]=H,p++}else if(L.isHemisphereLight){let H=e.get(L);H.skyColor.copy(L.color).multiplyScalar(X),H.groundColor.copy(L.groundColor).multiplyScalar(X),i.hemi[x]=H,x++}}S>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ce.LTC_FLOAT_1,i.rectAreaLTC2=Ce.LTC_FLOAT_2):(i.rectAreaLTC1=Ce.LTC_HALF_1,i.rectAreaLTC2=Ce.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let D=i.hash;(D.sunLength!==d||D.directionalLength!==g||D.pointLength!==p||D.spotLength!==v||D.rectAreaLength!==S||D.hemiLength!==x||D.numSunShadows!==m||D.numDirectionalShadows!==b||D.numPointShadows!==T||D.numSpotShadows!==M||D.numSpotMaps!==E||D.numLightProbes!==A)&&(i.sun.length=d,i.directional.length=g,i.spot.length=v,i.rectArea.length=S,i.point.length=p,i.hemi.length=x,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.directionalShadowMatrix.length=b,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=M,i.spotShadowMap.length=M,i.spotLightMatrix.length=M+E-C,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=A,D.sunLength=d,D.directionalLength=g,D.pointLength=p,D.spotLength=v,D.rectAreaLength=S,D.hemiLength=x,D.numSunShadows=m,D.numDirectionalShadows=b,D.numPointShadows=T,D.numSpotShadows=M,D.numSpotMaps=E,D.numLightProbes=A,i.version=u2++)}function l(c,h){let f=0,u=0,d=0,m=0,y=0,g=0,p=h.matrixWorldInverse;for(let v=0,S=c.length;v<S;v++){let x=c[v];if(x.isSunLight){let b=i.sun[f];b.direction.setFromMatrixPosition(x.matrixWorld),b.direction.transformDirection(p),f++}else if(x.isDirectionalLight){let b=i.directional[u];b.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(p),u++}else if(x.isSpotLight){let b=i.spot[m];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(p),b.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(p),m++}else if(x.isRectAreaLight){let b=i.rectArea[y];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(p),o.identity(),r.copy(x.matrixWorld),r.premultiply(p),o.extractRotation(r),b.halfWidth.set(x.width*.5,0,0),b.halfHeight.set(0,x.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),y++}else if(x.isPointLight){let b=i.point[d];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(p),d++}else if(x.isHemisphereLight){let b=i.hemi[g];b.direction.setFromMatrixPosition(x.matrixWorld),b.direction.transformDirection(p),g++}}}return{setup:a,setupView:l,state:i}}function gv(n){let e=new d2(n),t=[],i=[],s=[];function r(f){h.camera=f,t.length=0,i.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):t.push(f)}function a(f){i.push(f)}function l(){e.setup(t),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function p2(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new gv(n),e.set(s,[a])):r>=o.length?(a=new gv(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var m2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,g2=`uniform sampler2D shadow_pass;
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
}`,x2=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],v2=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],xv=new it,ql=new I,Fp=new I;function y2(n,e,t){let i=new Qs,s=new se,r=new se,o=new jt,a=new $h,l=new Zh,c={},h=t.maxTextureSize,f={[sr]:Nn,[Nn]:sr,[pn]:pn},u=new Ht({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new se},radius:{value:4}},vertexShader:m2,fragmentShader:g2}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let m=new At;m.setAttribute("position",new tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new oe(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hr;let p=this.type;this.render=function(T,M,E){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;this.type===dx&&(Ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Hr);let C=n.getRenderTarget(),A=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),N=n.state;N.setBlending(Pn),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let F=p!==this.type;F&&M.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(k=>k.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,k=T.length;L<k;L++){let X=T[L],B=X.shadow;if(B===void 0){Ke("WebGLShadowMap:",X,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let ee=B.getFrameExtents();s.multiply(ee),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ee.x),s.x=r.x*ee.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ee.y),s.y=r.y*ee.y,B.mapSize.y=r.y));let H=n.state.buffers.depth.getReversed();if(B.camera._reversedDepth=H,B.map===null||F===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===jo){if(X.isPointLight){Ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Kt(s.x,s.y,{format:or,type:rn,minFilter:Zn,magFilter:Zn,generateMipmaps:!1}),B.map.texture.name=X.name+".shadowMap",B.map.depthTexture=new Xi(s.x,s.y,Li),B.map.depthTexture.name=X.name+".shadowMapDepth",B.map.depthTexture.format=Cs,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=cn,B.map.depthTexture.magFilter=cn}else X.isPointLight?(B.map=new $l(s.x),B.map.depthTexture=new rl(s.x,Yi)):(B.map=new Kt(s.x,s.y),B.map.depthTexture=new Xi(s.x,s.y,Yi)),B.map.depthTexture.name=X.name+".shadowMap",B.map.depthTexture.format=Cs,this.type===Hr?(B.map.depthTexture.compareFunction=H?yp:vp,B.map.depthTexture.minFilter=Zn,B.map.depthTexture.magFilter=Zn):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=cn,B.map.depthTexture.magFilter=cn);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let $=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();X.isPointLight!==!0&&B.updateMatrices(X,E);let Q=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:E.layers;for(let Se=0;Se<$;Se++){let Ne=B.getCamera(Se);if(X.isPointLight){let Y=B.camera,j=B.matrix,ae=X.distance||Y.far;ae!==Y.far&&(Y.far=ae,Y.updateProjectionMatrix()),ql.setFromMatrixPosition(X.matrixWorld),Y.position.copy(ql),Fp.copy(Y.position),Fp.add(x2[Se]),Y.up.copy(v2[Se]),Y.lookAt(Fp),Y.updateMatrixWorld(),j.makeTranslation(-ql.x,-ql.y,-ql.z),xv.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),B._frustum.setFromProjectionMatrix(xv,Y.coordinateSystem,Y.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)n.setRenderTarget(B.map,Se),n.clear();else{Se===0&&(n.setRenderTarget(B.map),n.clear());let Y=B.getViewport(Se);o.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),N.viewport(o)}i=B.getFrustum(Se),x(M,E,Ne,X,Q,this.type)}B.isPointLightShadow!==!0&&this.type===jo&&v(B,E),B.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(C,A,D)};function v(T,M){let E=e.update(y);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null?T.mapPass=new Kt(s.x,s.y,{format:or,type:rn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(M,null,E,u,y,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(M,null,E,d,y,null)}function S(T,M,E,C){let A=null,D=E.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(D!==void 0)A=D;else if(A=E.isPointLight===!0?l:a,n.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){let N=A.uuid,F=M.uuid,L=c[N];L===void 0&&(L={},c[N]=L);let k=L[F];k===void 0&&(k=A.clone(),L[F]=k,M.addEventListener("dispose",b)),A=k}if(A.visible=M.visible,A.wireframe=M.wireframe,C===jo?A.side=M.shadowSide!==null?M.shadowSide:M.side:A.side=M.shadowSide!==null?M.shadowSide:f[M.side],A.alphaMap=M.alphaMap,A.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,A.map=M.map,A.clipShadows=M.clipShadows,A.clippingPlanes=M.clippingPlanes,A.clipIntersection=M.clipIntersection,A.displacementMap=M.displacementMap,A.displacementScale=M.displacementScale,A.displacementBias=M.displacementBias,A.wireframeLinewidth=M.wireframeLinewidth,A.linewidth=M.linewidth,E.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let N=n.properties.get(A);N.light=E}return A}function x(T,M,E,C,A,D){if(T.visible===!1)return;if(T.layers.test(A)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&D===jo)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,T.matrixWorld);let L=e.update(T),k=T.material;if(Array.isArray(k)){let X=L.groups;for(let B=0,ee=X.length;B<ee;B++){let H=X[B],$=k[H.materialIndex];if($&&$.visible){let Q=S(T,$,C,D);T.onBeforeShadow(n,T,M,E,L,Q,H),n.renderBufferDirect(E,null,L,Q,T,H),T.onAfterShadow(n,T,M,E,L,Q,H)}}}else if(k.visible){let X=S(T,k,C,D);T.onBeforeShadow(n,T,M,E,L,X,null),n.renderBufferDirect(E,null,L,X,T,null),T.onAfterShadow(n,T,M,E,L,X,null)}}let F=T.children;for(let L=0,k=F.length;L<k;L++)x(F[L],M,E,C,A,D)}function b(T){T.target.removeEventListener("dispose",b);for(let E in c){let C=c[E],A=T.target.uuid;A in C&&(C[A].dispose(),delete C[A])}}}function _2(n,e){function t(){let U=!1,ne=new jt,J=null,Te=new jt(0,0,0,0);return{setMask:function(xe){J!==xe&&!U&&(n.colorMask(xe,xe,xe,xe),J=xe)},setLocked:function(xe){U=xe},setClear:function(xe,Me,Ze,vt,fe){fe===!0&&(xe*=vt,Me*=vt,Ze*=vt),ne.set(xe,Me,Ze,vt),Te.equals(ne)===!1&&(n.clearColor(xe,Me,Ze,vt),Te.copy(ne))},reset:function(){U=!1,J=null,Te.set(-1,0,0,0)}}}function i(){let U=!1,ne=!1,J=null,Te=null,xe=null;return{setReversed:function(Me){if(ne!==Me){let Ze=e.get("EXT_clip_control");Me?Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.ZERO_TO_ONE_EXT):Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.NEGATIVE_ONE_TO_ONE_EXT),ne=Me;let vt=xe;xe=null,this.setClear(vt)}},getReversed:function(){return ne},setTest:function(Me){Me?le(n.DEPTH_TEST):Re(n.DEPTH_TEST)},setMask:function(Me){J!==Me&&!U&&(n.depthMask(Me),J=Me)},setFunc:function(Me){if(ne&&(Me=Gx[Me]),Te!==Me){switch(Me){case wh:n.depthFunc(n.NEVER);break;case Rh:n.depthFunc(n.ALWAYS);break;case Ah:n.depthFunc(n.LESS);break;case No:n.depthFunc(n.LEQUAL);break;case Ch:n.depthFunc(n.EQUAL);break;case Ph:n.depthFunc(n.GEQUAL);break;case Ih:n.depthFunc(n.GREATER);break;case Dh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Te=Me}},setLocked:function(Me){U=Me},setClear:function(Me){xe!==Me&&(xe=Me,ne&&(Me=1-Me),n.clearDepth(Me))},reset:function(){U=!1,J=null,Te=null,xe=null,ne=!1}}}function s(){let U=!1,ne=null,J=null,Te=null,xe=null,Me=null,Ze=null,vt=null,fe=null;return{setTest:function(Je){U||(Je?le(n.STENCIL_TEST):Re(n.STENCIL_TEST))},setMask:function(Je){ne!==Je&&!U&&(n.stencilMask(Je),ne=Je)},setFunc:function(Je,gt,Ae){(J!==Je||Te!==gt||xe!==Ae)&&(n.stencilFunc(Je,gt,Ae),J=Je,Te=gt,xe=Ae)},setOp:function(Je,gt,Ae){(Me!==Je||Ze!==gt||vt!==Ae)&&(n.stencilOp(Je,gt,Ae),Me=Je,Ze=gt,vt=Ae)},setLocked:function(Je){U=Je},setClear:function(Je){fe!==Je&&(n.clearStencil(Je),fe=Je)},reset:function(){U=!1,ne=null,J=null,Te=null,xe=null,Me=null,Ze=null,vt=null,fe=null}}}let r=new t,o=new i,a=new s,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,m=[],y=null,g=!1,p=null,v=null,S=null,x=null,b=null,T=null,M=null,E=new Oe(0,0,0),C=0,A=!1,D=null,N=null,F=null,L=null,k=null,X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,ee=0,H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(H)[1]),B=ee>=1):H.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),B=ee>=2);let $=null,Q={},Se=n.getParameter(n.SCISSOR_BOX),Ne=n.getParameter(n.VIEWPORT),Y=new jt().fromArray(Se),j=new jt().fromArray(Ne);function ae(U,ne,J,Te){let xe=new Uint8Array(4),Me=n.createTexture();n.bindTexture(U,Me),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ze=0;Ze<J;Ze++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(ne,0,n.RGBA,1,1,Te,0,n.RGBA,n.UNSIGNED_BYTE,xe):n.texImage2D(ne+Ze,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,xe);return Me}let de={};de[n.TEXTURE_2D]=ae(n.TEXTURE_2D,n.TEXTURE_2D,1),de[n.TEXTURE_CUBE_MAP]=ae(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),de[n.TEXTURE_2D_ARRAY]=ae(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),de[n.TEXTURE_3D]=ae(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),le(n.DEPTH_TEST),o.setFunc(No),De(!1),be(rp),le(n.CULL_FACE),ve(Pn);function le(U){h[U]!==!0&&(n.enable(U),h[U]=!0)}function Re(U){h[U]!==!1&&(n.disable(U),h[U]=!1)}function at(U,ne){return u[U]!==ne?(n.bindFramebuffer(U,ne),u[U]=ne,U===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ne),U===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ne),!0):!1}function Ge(U,ne){let J=m,Te=!1;if(U){J=d.get(ne),J===void 0&&(J=[],d.set(ne,J));let xe=U.textures;if(J.length!==xe.length||J[0]!==n.COLOR_ATTACHMENT0){for(let Me=0,Ze=xe.length;Me<Ze;Me++)J[Me]=n.COLOR_ATTACHMENT0+Me;J.length=xe.length,Te=!0}}else J[0]!==n.BACK&&(J[0]=n.BACK,Te=!0);Te&&n.drawBuffers(J)}function nt(U){return y!==U?(n.useProgram(U),y=U,!0):!1}let ht={[Di]:n.FUNC_ADD,[px]:n.FUNC_SUBTRACT,[mx]:n.FUNC_REVERSE_SUBTRACT};ht[gx]=n.MIN,ht[xx]=n.MAX;let re={[Gr]:n.ZERO,[vx]:n.ONE,[yx]:n.SRC_COLOR,[lp]:n.SRC_ALPHA,[bx]:n.SRC_ALPHA_SATURATE,[Pl]:n.DST_COLOR,[Cl]:n.DST_ALPHA,[_x]:n.ONE_MINUS_SRC_COLOR,[cp]:n.ONE_MINUS_SRC_ALPHA,[Sx]:n.ONE_MINUS_DST_COLOR,[Mx]:n.ONE_MINUS_DST_ALPHA,[Tx]:n.CONSTANT_COLOR,[Ex]:n.ONE_MINUS_CONSTANT_COLOR,[wx]:n.CONSTANT_ALPHA,[Rx]:n.ONE_MINUS_CONSTANT_ALPHA};function ve(U,ne,J,Te,xe,Me,Ze,vt,fe,Je){if(U===Pn){g===!0&&(Re(n.BLEND),g=!1);return}if(g===!1&&(le(n.BLEND),g=!0),U!==lu){if(U!==p||Je!==A){if((v!==Di||b!==Di)&&(n.blendEquation(n.FUNC_ADD),v=Di,b=Di),Je)switch(U){case rr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ri:n.blendFunc(n.ONE,n.ONE);break;case op:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ap:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:et("WebGLState: Invalid blending: ",U);break}else switch(U){case rr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ri:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case op:et("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ap:et("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:et("WebGLState: Invalid blending: ",U);break}S=null,x=null,T=null,M=null,E.set(0,0,0),C=0,p=U,A=Je}return}xe=xe||ne,Me=Me||J,Ze=Ze||Te,(ne!==v||xe!==b)&&(n.blendEquationSeparate(ht[ne],ht[xe]),v=ne,b=xe),(J!==S||Te!==x||Me!==T||Ze!==M)&&(n.blendFuncSeparate(re[J],re[Te],re[Me],re[Ze]),S=J,x=Te,T=Me,M=Ze),(vt.equals(E)===!1||fe!==C)&&(n.blendColor(vt.r,vt.g,vt.b,fe),E.copy(vt),C=fe),p=U,A=!1}function ge(U,ne){U.side===pn?Re(n.CULL_FACE):le(n.CULL_FACE);let J=U.side===Nn;ne&&(J=!J),De(J),U.blending===rr&&U.transparent===!1?ve(Pn):ve(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let Te=U.stencilWrite;a.setTest(Te),Te&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),He(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?le(n.SAMPLE_ALPHA_TO_COVERAGE):Re(n.SAMPLE_ALPHA_TO_COVERAGE)}function De(U){D!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),D=U)}function be(U){U!==ux?(le(n.CULL_FACE),U!==N&&(U===rp?n.cullFace(n.BACK):U===fx?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Re(n.CULL_FACE),N=U}function rt(U){U!==F&&(B&&n.lineWidth(U),F=U)}function He(U,ne,J){U?(le(n.POLYGON_OFFSET_FILL),(L!==ne||k!==J)&&(L=ne,k=J,o.getReversed()&&(ne=-ne,J=-J),n.polygonOffset(ne,J))):Re(n.POLYGON_OFFSET_FILL)}function mt(U){U?le(n.SCISSOR_TEST):Re(n.SCISSOR_TEST)}function xt(U){U===void 0&&(U=n.TEXTURE0+X-1),$!==U&&(n.activeTexture(U),$=U)}function Tt(U,ne,J){J===void 0&&($===null?J=n.TEXTURE0+X-1:J=$);let Te=Q[J];Te===void 0&&(Te={type:void 0,texture:void 0},Q[J]=Te),(Te.type!==U||Te.texture!==ne)&&($!==J&&(n.activeTexture(J),$=J),n.bindTexture(U,ne||de[U]),Te.type=U,Te.texture=ne)}function O(){let U=Q[$];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Jt(){try{n.compressedTexImage2D(...arguments)}catch(U){et("WebGLState:",U)}}function ft(){try{n.compressedTexImage3D(...arguments)}catch(U){et("WebGLState:",U)}}function Lt(){try{n.texSubImage2D(...arguments)}catch(U){et("WebGLState:",U)}}function ye(){try{n.texSubImage3D(...arguments)}catch(U){et("WebGLState:",U)}}function kt(){try{n.compressedTexSubImage2D(...arguments)}catch(U){et("WebGLState:",U)}}function qe(){try{n.compressedTexSubImage3D(...arguments)}catch(U){et("WebGLState:",U)}}function je(){try{n.texStorage2D(...arguments)}catch(U){et("WebGLState:",U)}}function P(){try{n.texStorage3D(...arguments)}catch(U){et("WebGLState:",U)}}function w(){try{n.texImage2D(...arguments)}catch(U){et("WebGLState:",U)}}function G(){try{n.texImage3D(...arguments)}catch(U){et("WebGLState:",U)}}function he(U){return f[U]!==void 0?f[U]:n.getParameter(U)}function ie(U,ne){f[U]!==ne&&(n.pixelStorei(U,ne),f[U]=ne)}function pe(U){Y.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),Y.copy(U))}function _e(U){j.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),j.copy(U))}function Z(U,ne){let J=c.get(ne);J===void 0&&(J=new WeakMap,c.set(ne,J));let Te=J.get(U);Te===void 0&&(Te=n.getUniformBlockIndex(ne,U.name),n.uniformBlockBinding(ne,Te,Te),J.set(U,Te))}function K(U,ne,J){let xe=c.get(ne).get(U);l[xe]!==J&&(n.bindBufferBase(n.UNIFORM_BUFFER,xe,J),l[xe]=J)}function me(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},f={},$=null,Q={},u={},l={},d=new WeakMap,m=[],y=null,g=!1,p=null,v=null,S=null,x=null,b=null,T=null,M=null,E=new Oe(0,0,0),C=0,A=!1,D=null,N=null,F=null,L=null,k=null,Y.set(0,0,n.canvas.width,n.canvas.height),j.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:le,disable:Re,bindFramebuffer:at,drawBuffers:Ge,useProgram:nt,setBlending:ve,setMaterial:ge,setFlipSided:De,setCullFace:be,setLineWidth:rt,setPolygonOffset:He,setScissorTest:mt,activeTexture:xt,bindTexture:Tt,unbindTexture:O,compressedTexImage2D:Jt,compressedTexImage3D:ft,texImage2D:w,texImage3D:G,pixelStorei:ie,getParameter:he,updateUBOMapping:Z,uniformBlockBinding:K,texStorage2D:je,texStorage3D:P,texSubImage2D:Lt,texSubImage3D:ye,compressedTexSubImage2D:kt,compressedTexSubImage3D:qe,scissor:pe,viewport:_e,reset:me}}function M2(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new se,h=new WeakMap,f=new Set,u,d=new WeakMap,m=new Set,y=new FinalizationRegistry(P=>m.delete(P)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(P,w){return g?new OffscreenCanvas(P,w):Za("canvas")}function v(P,w,G){let he=1,ie=je(P);if((ie.width>G||ie.height>G)&&(he=G/Math.max(ie.width,ie.height)),he<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let pe=Math.floor(he*ie.width),_e=Math.floor(he*ie.height);u===void 0&&(u=p(pe,_e));let Z=w?p(pe,_e):u;return Z.width=pe,Z.height=_e,Z.getContext("2d").drawImage(P,0,0,pe,_e),Ke("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+pe+"x"+_e+")."),Z}else return"data"in P&&Ke("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),P;return P}function S(P){return P.generateMipmaps}function x(P){n.generateMipmap(P)}function b(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(P,w,G,he,ie,pe=!1){if(P!==null){if(n[P]!==void 0)return n[P];Ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let _e;he&&(_e=e.get("EXT_texture_norm16"),_e||Ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=w;if(w===n.RED&&(G===n.FLOAT&&(Z=n.R32F),G===n.HALF_FLOAT&&(Z=n.R16F),G===n.UNSIGNED_BYTE&&(Z=n.R8),G===n.UNSIGNED_SHORT&&_e&&(Z=_e.R16_EXT),G===n.SHORT&&_e&&(Z=_e.R16_SNORM_EXT)),w===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(Z=n.R8UI),G===n.UNSIGNED_SHORT&&(Z=n.R16UI),G===n.UNSIGNED_INT&&(Z=n.R32UI),G===n.BYTE&&(Z=n.R8I),G===n.SHORT&&(Z=n.R16I),G===n.INT&&(Z=n.R32I)),w===n.RG&&(G===n.FLOAT&&(Z=n.RG32F),G===n.HALF_FLOAT&&(Z=n.RG16F),G===n.UNSIGNED_BYTE&&(Z=n.RG8),G===n.UNSIGNED_SHORT&&_e&&(Z=_e.RG16_EXT),G===n.SHORT&&_e&&(Z=_e.RG16_SNORM_EXT)),w===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(Z=n.RG8UI),G===n.UNSIGNED_SHORT&&(Z=n.RG16UI),G===n.UNSIGNED_INT&&(Z=n.RG32UI),G===n.BYTE&&(Z=n.RG8I),G===n.SHORT&&(Z=n.RG16I),G===n.INT&&(Z=n.RG32I)),w===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),G===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),G===n.UNSIGNED_INT&&(Z=n.RGB32UI),G===n.BYTE&&(Z=n.RGB8I),G===n.SHORT&&(Z=n.RGB16I),G===n.INT&&(Z=n.RGB32I)),w===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),G===n.UNSIGNED_INT&&(Z=n.RGBA32UI),G===n.BYTE&&(Z=n.RGBA8I),G===n.SHORT&&(Z=n.RGBA16I),G===n.INT&&(Z=n.RGBA32I)),w===n.RGB&&(G===n.UNSIGNED_SHORT&&_e&&(Z=_e.RGB16_EXT),G===n.SHORT&&_e&&(Z=_e.RGB16_SNORM_EXT),G===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(Z=n.R11F_G11F_B10F)),w===n.RGBA){let K=pe?$a:St.getTransfer(ie);G===n.FLOAT&&(Z=n.RGBA32F),G===n.HALF_FLOAT&&(Z=n.RGBA16F),G===n.UNSIGNED_BYTE&&(Z=K===Dt?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT&&_e&&(Z=_e.RGBA16_EXT),G===n.SHORT&&_e&&(Z=_e.RGBA16_SNORM_EXT),G===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function M(P,w){let G;return P?w===null||w===Yi||w===Ns?G=n.DEPTH24_STENCIL8:w===Li?G=n.DEPTH32F_STENCIL8:w===Qo&&(G=n.DEPTH24_STENCIL8,Ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Yi||w===Ns?G=n.DEPTH_COMPONENT24:w===Li?G=n.DEPTH_COMPONENT32F:w===Qo&&(G=n.DEPTH_COMPONENT16),G}function E(P,w){return S(P)===!0||P.isFramebufferTexture&&P.minFilter!==cn&&P.minFilter!==Zn?Math.log2(Math.max(w.width,w.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?w.mipmaps.length:1}function C(P){let w=new WeakRef(P);i.get(P).__ref=w,m.add(w),y.register(P,w,w)}function A(P){let w=i.get(P).__ref;w!==void 0&&(m.delete(w),y.unregister(w))}function D(P){F(P.target)}function N(P){L(P.target)}function F(P){P.removeEventListener("dispose",D),A(P),X(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&f.delete(P)}function L(P){P.removeEventListener("dispose",N),A(P),ee(P)}function k(){for(let P of m){let w=P.deref();w!==void 0&&(w.isRenderTarget===!0?L(w):F(w))}m.clear(),f.clear()}function X(P){let w=i.get(P);if(w.__webglInit===void 0)return;let G=P.source,he=d.get(G);if(he){let ie=he[w.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&B(P),Object.keys(he).length===0&&d.delete(G)}i.remove(P)}function B(P){let w=i.get(P);n.deleteTexture(w.__webglTexture);let G=P.source,he=d.get(G);delete he[w.__cacheKey],o.memory.textures--}function ee(P){let w=i.get(P);w.__depthDisposeCallback&&w.__depthDisposeCallback();let G=P.depthTexture;if(G&&G.renderTarget===P&&F(G),P.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(w.__webglFramebuffer[ie]))for(let pe=0;pe<w.__webglFramebuffer[ie].length;pe++)n.deleteFramebuffer(w.__webglFramebuffer[ie][pe]);else n.deleteFramebuffer(w.__webglFramebuffer[ie]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[ie])}else{if(Array.isArray(w.__webglFramebuffer))for(let ie=0;ie<w.__webglFramebuffer.length;ie++)n.deleteFramebuffer(w.__webglFramebuffer[ie]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ie=0;ie<w.__webglColorRenderbuffer.length;ie++)w.__webglColorRenderbuffer[ie]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[ie]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let he=P.textures;for(let ie=0,pe=he.length;ie<pe;ie++){let _e=i.get(he[ie]);_e.__webglTexture&&(n.deleteTexture(_e.__webglTexture),o.memory.textures--),i.remove(he[ie])}i.remove(P)}let H=0;function $(){H=0}function Q(){return H}function Se(P){H=P}function Ne(){let P=H;return P>=s.maxTextures&&Ke("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,P}function Y(P){let w=[];return w.push(P.wrapS),w.push(P.wrapT),w.push(P.wrapR||0),w.push(P.magFilter),w.push(P.minFilter),w.push(P.anisotropy),w.push(P.internalFormat),w.push(P.format),w.push(P.type),w.push(P.generateMipmaps),w.push(P.mipmapsAutoUpdate),w.push(P.premultiplyAlpha),w.push(P.flipY),w.push(P.unpackAlignment),w.push(P.colorSpace),w.join()}function j(P,w){let G=i.get(P);if(P.isVideoTexture&&kt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&G.__version!==P.version){let he=P.image;if(he===null)Ke("WebGLRenderer: Texture marked for update but no image data found.");else if(he.complete===!1)Ke("WebGLRenderer: Texture marked for update but image is incomplete");else{ge(G,P,w);return}}else P.isExternalTexture&&(G.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+w)}function ae(P,w){let G=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){ge(G,P,w);return}else P.isExternalTexture&&(G.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+w)}function de(P,w){let G=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){ge(G,P,w);return}t.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+w)}function le(P,w){let G=i.get(P);if(P.version>0&&G.__version!==P.version){De(G,P,w);return}t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+w)}let Re={[ii]:n.REPEAT,[is]:n.CLAMP_TO_EDGE,[Lh]:n.MIRRORED_REPEAT},at={[cn]:n.NEAREST,[Px]:n.NEAREST_MIPMAP_NEAREST,[Ol]:n.NEAREST_MIPMAP_LINEAR,[Zn]:n.LINEAR,[uu]:n.LINEAR_MIPMAP_NEAREST,[Ls]:n.LINEAR_MIPMAP_LINEAR},Ge={[Nx]:n.NEVER,[_p]:n.ALWAYS,[Ux]:n.LESS,[vp]:n.LEQUAL,[zx]:n.EQUAL,[yp]:n.GEQUAL,[Ox]:n.GREATER,[Fx]:n.NOTEQUAL};function nt(P,w){if(w.type===Li&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Zn||w.magFilter===uu||w.magFilter===Ol||w.magFilter===Ls||w.minFilter===Zn||w.minFilter===uu||w.minFilter===Ol||w.minFilter===Ls)&&Ke("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,Re[w.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,Re[w.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,Re[w.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,at[w.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,at[w.minFilter]),w.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,Ge[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===cn||w.minFilter!==Ol&&w.minFilter!==Ls||w.type===Li&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");n.texParameterf(P,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function ht(P,w){let G=!1;P.__webglInit===void 0&&(P.__webglInit=!0,w.addEventListener("dispose",D),C(w));let he=w.source,ie=d.get(he);ie===void 0&&(ie={},d.set(he,ie));let pe=Y(w);if(pe!==P.__cacheKey){ie[pe]===void 0&&(ie[pe]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,G=!0),ie[pe].usedTimes++;let _e=ie[P.__cacheKey];_e!==void 0&&(ie[P.__cacheKey].usedTimes--,_e.usedTimes===0&&B(w)),P.__cacheKey=pe,P.__webglTexture=ie[pe].texture}return G}function re(P,w,G){return Math.floor(Math.floor(P/G)/w)}function ve(P,w,G,he){let pe=P.updateRanges;if(pe.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,w.width,w.height,G,he,w.data);else{pe.sort((U,ne)=>U.start-ne.start);let _e=0;for(let U=1;U<pe.length;U++){let ne=pe[_e],J=pe[U],Te=ne.start+ne.count,xe=re(J.start,w.width,4),Me=re(ne.start,w.width,4);J.start<=Te+1&&xe===Me&&re(J.start+J.count-1,w.width,4)===xe?ne.count=Math.max(ne.count,J.start+J.count-ne.start):(++_e,pe[_e]=J)}pe.length=_e+1;let Z=t.getParameter(n.UNPACK_ROW_LENGTH),K=t.getParameter(n.UNPACK_SKIP_PIXELS),me=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,w.width);for(let U=0,ne=pe.length;U<ne;U++){let J=pe[U],Te=Math.floor(J.start/4),xe=Math.ceil(J.count/4),Me=Te%w.width,Ze=Math.floor(Te/w.width),vt=xe,fe=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Me),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ze),t.texSubImage2D(n.TEXTURE_2D,0,Me,Ze,vt,fe,G,he,w.data)}P.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,Z),t.pixelStorei(n.UNPACK_SKIP_PIXELS,K),t.pixelStorei(n.UNPACK_SKIP_ROWS,me)}}function ge(P,w,G){let he=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(he=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(he=n.TEXTURE_3D);let ie=ht(P,w),pe=w.source;t.bindTexture(he,P.__webglTexture,n.TEXTURE0+G);let _e=i.get(pe);if(pe.version!==_e.__version||ie===!0){if(t.activeTexture(n.TEXTURE0+G),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let fe=St.getPrimaries(St.workingColorSpace),Je=w.colorSpace===Us?null:St.getPrimaries(w.colorSpace),gt=w.colorSpace===Us||fe===Je?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt)}t.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment);let K=v(w.image,!1,s.maxTextureSize);K=qe(w,K);let me=r.convert(w.format,w.colorSpace),U=r.convert(w.type),ne=T(w.internalFormat,me,U,w.normalized,w.colorSpace,w.isVideoTexture);nt(he,w);let J,Te=w.mipmaps,xe=w.isVideoTexture!==!0,Me=_e.__version===void 0||ie===!0,Ze=pe.dataReady,vt=E(w,K);if(w.isDepthTexture)ne=M(w.format===$i,w.type),Me&&(xe?t.texStorage2D(n.TEXTURE_2D,1,ne,K.width,K.height):t.texImage2D(n.TEXTURE_2D,0,ne,K.width,K.height,0,me,U,null));else if(w.isDataTexture)if(Te.length>0){xe&&Me&&t.texStorage2D(n.TEXTURE_2D,vt,ne,Te[0].width,Te[0].height);for(let fe=0,Je=Te.length;fe<Je;fe++)J=Te[fe],xe?Ze&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,J.width,J.height,me,U,J.data):t.texImage2D(n.TEXTURE_2D,fe,ne,J.width,J.height,0,me,U,J.data);w.generateMipmaps=!1}else xe?(Me&&t.texStorage2D(n.TEXTURE_2D,vt,ne,K.width,K.height),Ze&&ve(w,K,me,U)):t.texImage2D(n.TEXTURE_2D,0,ne,K.width,K.height,0,me,U,K.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){xe&&Me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,vt,ne,Te[0].width,Te[0].height,K.depth);for(let fe=0,Je=Te.length;fe<Je;fe++)if(J=Te[fe],w.format!==yi)if(me!==null)if(xe){if(Ze)if(w.layerUpdates.size>0){let gt=Ip(J.width,J.height,w.format,w.type);for(let Ae of w.layerUpdates){let zt=J.data.subarray(Ae*gt/J.data.BYTES_PER_ELEMENT,(Ae+1)*gt/J.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,Ae,J.width,J.height,1,me,zt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,0,J.width,J.height,K.depth,me,J.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,fe,ne,J.width,J.height,K.depth,0,J.data,0,0);else Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xe?Ze&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,0,J.width,J.height,K.depth,me,U,J.data):t.texImage3D(n.TEXTURE_2D_ARRAY,fe,ne,J.width,J.height,K.depth,0,me,U,J.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{xe&&Me&&t.texStorage2D(n.TEXTURE_2D,vt,ne,Te[0].width,Te[0].height);for(let fe=0,Je=Te.length;fe<Je;fe++)J=Te[fe],w.format!==yi?me!==null?xe?Ze&&t.compressedTexSubImage2D(n.TEXTURE_2D,fe,0,0,J.width,J.height,me,J.data):t.compressedTexImage2D(n.TEXTURE_2D,fe,ne,J.width,J.height,0,J.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xe?Ze&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,J.width,J.height,me,U,J.data):t.texImage2D(n.TEXTURE_2D,fe,ne,J.width,J.height,0,me,U,J.data)}else if(w.isDataArrayTexture)if(xe){if(Me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,vt,ne,K.width,K.height,K.depth),Ze)if(w.layerUpdates.size>0){let fe=Ip(K.width,K.height,w.format,w.type);for(let Je of w.layerUpdates){let gt=K.data.subarray(Je*fe/K.data.BYTES_PER_ELEMENT,(Je+1)*fe/K.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Je,K.width,K.height,1,me,U,gt)}w.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,me,U,K.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ne,K.width,K.height,K.depth,0,me,U,K.data);else if(w.isData3DTexture)xe?(Me&&t.texStorage3D(n.TEXTURE_3D,vt,ne,K.width,K.height,K.depth),Ze&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,me,U,K.data)):t.texImage3D(n.TEXTURE_3D,0,ne,K.width,K.height,K.depth,0,me,U,K.data);else if(w.isFramebufferTexture){if(Me)if(xe)t.texStorage2D(n.TEXTURE_2D,vt,ne,K.width,K.height);else{let fe=K.width,Je=K.height;for(let gt=0;gt<vt;gt++)t.texImage2D(n.TEXTURE_2D,gt,ne,fe,Je,0,me,U,null),fe>>=1,Je>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in n){let fe=n.canvas;if(fe.hasAttribute("layoutsubtree")||fe.setAttribute("layoutsubtree","true"),K.parentNode!==fe){fe.appendChild(K),f.add(w),fe.onpaint=Je=>{let gt=Je.changedElements;for(let Ae of f)gt.includes(Ae.image)&&(Ae.needsUpdate=!0)},fe.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,K);else{let gt=n.RGBA,Ae=n.RGBA,zt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,gt,Ae,zt,K)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Te.length>0){if(xe&&Me){let fe=je(Te[0]);t.texStorage2D(n.TEXTURE_2D,vt,ne,fe.width,fe.height)}for(let fe=0,Je=Te.length;fe<Je;fe++)J=Te[fe],xe?Ze&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,me,U,J):t.texImage2D(n.TEXTURE_2D,fe,ne,me,U,J);w.generateMipmaps=!1}else if(xe){if(Me){let fe=je(K);t.texStorage2D(n.TEXTURE_2D,vt,ne,fe.width,fe.height)}Ze&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,me,U,K)}else t.texImage2D(n.TEXTURE_2D,0,ne,me,U,K);S(w)&&w.mipmapsAutoUpdate===!0&&x(he),_e.__version=pe.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function De(P,w,G){if(w.image.length!==6)return;let he=ht(P,w),ie=w.source;t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+G);let pe=i.get(ie);if(ie.version!==pe.__version||he===!0){t.activeTexture(n.TEXTURE0+G);let _e=St.getPrimaries(St.workingColorSpace),Z=w.colorSpace===Us?null:St.getPrimaries(w.colorSpace),K=w.colorSpace===Us||_e===Z?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let me=w.isCompressedTexture||w.image[0].isCompressedTexture,U=w.image[0]&&w.image[0].isDataTexture,ne=[];for(let Ae=0;Ae<6;Ae++)!me&&!U?ne[Ae]=v(w.image[Ae],!0,s.maxCubemapSize):ne[Ae]=U?w.image[Ae].image:w.image[Ae],ne[Ae]=qe(w,ne[Ae]);let J=ne[0],Te=r.convert(w.format,w.colorSpace),xe=r.convert(w.type),Me=T(w.internalFormat,Te,xe,w.normalized,w.colorSpace),Ze=w.isVideoTexture!==!0,vt=pe.__version===void 0||he===!0,fe=ie.dataReady,Je=E(w,J);nt(n.TEXTURE_CUBE_MAP,w);let gt;if(w.isDepthTexture){if(Me=M(w.format===$i,w.type),vt)if(Ze)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Me,J.width,J.height);else for(let Ae=0;Ae<6;Ae++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,Me,J.width,J.height,0,Te,xe,null)}else if(me){Ze&&vt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Je,Me,J.width,J.height);for(let Ae=0;Ae<6;Ae++){gt=ne[Ae].mipmaps;for(let zt=0;zt<gt.length;zt++){let wn=gt[zt];w.format!==yi?Te!==null?Ze?fe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,zt,0,0,wn.width,wn.height,Te,wn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,zt,Me,wn.width,wn.height,0,wn.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ze?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,zt,0,0,wn.width,wn.height,Te,xe,wn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,zt,Me,wn.width,wn.height,0,Te,xe,wn.data)}}}else{if(gt=w.mipmaps,Ze&&vt){gt.length>0&&Je++;let Ae=je(ne[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Je,Me,Ae.width,Ae.height)}for(let Ae=0;Ae<6;Ae++)if(U){Ze?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,ne[Ae].width,ne[Ae].height,Te,xe,ne[Ae].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,Me,ne[Ae].width,ne[Ae].height,0,Te,xe,ne[Ae].data);for(let zt=0;zt<gt.length;zt++){let qs=gt[zt].image[Ae].image;Ze?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,zt+1,0,0,qs.width,qs.height,Te,xe,qs.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,zt+1,Me,qs.width,qs.height,0,Te,xe,qs.data)}}else{Ze?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,Te,xe,ne[Ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,Me,Te,xe,ne[Ae]);for(let zt=0;zt<gt.length;zt++){let wn=gt[zt];Ze?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,zt+1,0,0,Te,xe,wn.image[Ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,zt+1,Me,Te,xe,wn.image[Ae])}}}S(w)&&w.mipmapsAutoUpdate===!0&&x(n.TEXTURE_CUBE_MAP),pe.__version=ie.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function be(P,w,G,he,ie,pe){let _e=r.convert(G.format,G.colorSpace),Z=r.convert(G.type),K=T(G.internalFormat,_e,Z,G.normalized,G.colorSpace),me=i.get(w),U=i.get(G);if(U.__renderTarget=w,!me.__hasExternalTextures){let ne=Math.max(1,w.width>>pe),J=Math.max(1,w.height>>pe);ie===n.TEXTURE_3D||ie===n.TEXTURE_2D_ARRAY?t.texImage3D(ie,pe,K,ne,J,w.depth,0,_e,Z,null):t.texImage2D(ie,pe,K,ne,J,0,_e,Z,null)}t.bindFramebuffer(n.FRAMEBUFFER,P),ye(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,he,ie,U.__webglTexture,0,Lt(w)):(ie===n.TEXTURE_2D||ie>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,he,ie,U.__webglTexture,pe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function rt(P,w,G){if(n.bindRenderbuffer(n.RENDERBUFFER,P),w.depthBuffer){let he=w.depthTexture,ie=he&&he.isDepthTexture?he.type:null,pe=M(w.stencilBuffer,ie),_e=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ye(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Lt(w),pe,w.width,w.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,Lt(w),pe,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,pe,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,_e,n.RENDERBUFFER,P)}else{let he=w.textures;for(let ie=0;ie<he.length;ie++){let pe=he[ie],_e=r.convert(pe.format,pe.colorSpace),Z=r.convert(pe.type),K=T(pe.internalFormat,_e,Z,pe.normalized,pe.colorSpace);ye(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Lt(w),K,w.width,w.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,Lt(w),K,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,K,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function He(P,w,G){let he=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,P),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ie=i.get(w.depthTexture);ie.__renderTarget=w;let pe=he?w.depthTexture.image[0]:w.depthTexture.image;(!ie.__webglTexture||pe.width!==w.width||pe.height!==w.height)&&(pe.width=w.width,pe.height=w.height,w.depthTexture.needsUpdate=!0),he?le(w.depthTexture,0):j(w.depthTexture,0);let _e=ie.__webglTexture,Z=Lt(w),K=he?n.TEXTURE_CUBE_MAP_POSITIVE_X+G:n.TEXTURE_2D,me=w.depthTexture.format===$i?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(w.depthTexture.format===Cs)ye(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,me,K,_e,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,me,K,_e,0);else if(w.depthTexture.format===$i)ye(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,me,K,_e,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,me,K,_e,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function mt(P){let w=i.get(P),G=P.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==P.depthTexture){let he=P.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),he){let ie=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,he.removeEventListener("dispose",ie)};he.addEventListener("dispose",ie),w.__depthDisposeCallback=ie}w.__boundDepthTexture=he}if(P.depthTexture&&!w.__autoAllocateDepthBuffer)if(G)for(let he=0;he<6;he++)He(w.__webglFramebuffer[he],P,he);else P.texture.mipmaps.length>0?He(w.__webglFramebuffer[0],P,0):He(w.__webglFramebuffer,P,0);else if(G){w.__webglDepthbuffer=[];for(let he=0;he<6;he++)if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[he]),w.__webglDepthbuffer[he]===void 0)w.__webglDepthbuffer[he]=n.createRenderbuffer(),rt(w.__webglDepthbuffer[he],P,!1);else{let ie=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=w.__webglDepthbuffer[he];n.bindRenderbuffer(n.RENDERBUFFER,pe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,pe)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),rt(w.__webglDepthbuffer,P,!1);else{let ie=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,pe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,pe)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function xt(P,w,G){let he=i.get(P);w!==void 0&&be(he.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&mt(P)}function Tt(P){let w=P.texture,G=i.get(P),he=i.get(w);P.addEventListener("dispose",N),C(P);let ie=P.textures,pe=P.isWebGLCubeRenderTarget===!0,_e=ie.length>1;if(_e||(he.__webglTexture===void 0&&(he.__webglTexture=n.createTexture()),he.__version=w.version,o.memory.textures++),pe){G.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(w.mipmaps.length>0){G.__webglFramebuffer[Z]=[];for(let K=0;K<w.mipmaps.length;K++)G.__webglFramebuffer[Z][K]=n.createFramebuffer()}else G.__webglFramebuffer[Z]=n.createFramebuffer()}else{if(w.mipmaps.length>0){G.__webglFramebuffer=[];for(let Z=0;Z<w.mipmaps.length;Z++)G.__webglFramebuffer[Z]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(_e)for(let Z=0,K=ie.length;Z<K;Z++){let me=i.get(ie[Z]);me.__webglTexture===void 0&&(me.__webglTexture=n.createTexture(),o.memory.textures++)}if(P.samples>0&&ye(P)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let Z=0;Z<ie.length;Z++){let K=ie[Z];G.__webglColorRenderbuffer[Z]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[Z]);let me=r.convert(K.format,K.colorSpace),U=r.convert(K.type),ne=T(K.internalFormat,me,U,K.normalized,K.colorSpace,P.isXRRenderTarget===!0),J=Lt(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,J,ne,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Z,n.RENDERBUFFER,G.__webglColorRenderbuffer[Z])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),rt(G.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(pe){t.bindTexture(n.TEXTURE_CUBE_MAP,he.__webglTexture),nt(n.TEXTURE_CUBE_MAP,w);for(let Z=0;Z<6;Z++)if(w.mipmaps.length>0)for(let K=0;K<w.mipmaps.length;K++)be(G.__webglFramebuffer[Z][K],P,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,K);else be(G.__webglFramebuffer[Z],P,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);S(w)?x(n.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(_e){for(let Z=0,K=ie.length;Z<K;Z++){let me=ie[Z],U=i.get(me),ne=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ne=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ne,U.__webglTexture),nt(ne,me),be(G.__webglFramebuffer,P,me,n.COLOR_ATTACHMENT0+Z,ne,0),S(me)&&x(ne)}t.unbindTexture()}else{let Z=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Z=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Z,he.__webglTexture),nt(Z,w),w.mipmaps.length>0)for(let K=0;K<w.mipmaps.length;K++)be(G.__webglFramebuffer[K],P,w,n.COLOR_ATTACHMENT0,Z,K);else be(G.__webglFramebuffer,P,w,n.COLOR_ATTACHMENT0,Z,0);S(w)?x(Z):w.mipmaps.length>0&&n.texParameteri(Z,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&mt(P)}function O(P){let w=P.textures;for(let G=0,he=w.length;G<he;G++){let ie=w[G];if(S(ie)&&ie.mipmapsAutoUpdate===!0){let pe=b(P),_e=i.get(ie).__webglTexture;t.bindTexture(pe,_e),x(pe),t.unbindTexture()}}}let Jt=[];function ft(P){if(P.samples>0){if(ye(P)===!1){let w=P.textures,G=P.width,he=P.height,ie=n.COLOR_BUFFER_BIT,pe=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_e=i.get(P),Z=w.length>1;if(Z)for(let me=0;me<w.length;me++)t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let me=0;me<w.length;me++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ie|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ie|=n.STENCIL_BUFFER_BIT)),Z){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,_e.__webglColorRenderbuffer[me]);let U=i.get(w[me]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,U,0)}n.blitFramebuffer(0,0,G,he,0,0,G,he,ie,n.NEAREST),l===!0&&(Jt.length=0,Jt.push(n.COLOR_ATTACHMENT0+me),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Jt.push(pe),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Jt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Z)for(let me=0;me<w.length;me++){t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.RENDERBUFFER,_e.__webglColorRenderbuffer[me]);let U=i.get(w[me]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.TEXTURE_2D,U,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let w=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function Lt(P){return Math.min(s.maxSamples,P.samples)}function ye(P){let w=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function kt(P){let w=o.render.frame;h.get(P)!==w&&(h.set(P,w),P.update())}function qe(P,w){let G=P.colorSpace,he=P.format,ie=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||G!==Ya&&G!==Us&&(St.getTransfer(G)===Dt?(he!==yi||ie!==kn)&&Ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):et("WebGLTextures: Unsupported texture color space:",G)),w}function je(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=Ne,this.resetTextureUnits=$,this.getTextureUnits=Q,this.setTextureUnits=Se,this.setTexture2D=j,this.setTexture2DArray=ae,this.setTexture3D=de,this.setTextureCube=le,this.rebindTextures=xt,this.setupRenderTarget=Tt,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=ft,this.setupDepthRenderbuffer=mt,this.setupFrameBufferTexture=be,this.useMultisampledRTT=ye,this.dispose=k}function S2(n,e){function t(i,s=Us){let r,o=St.getTransfer(s);if(i===kn)return n.UNSIGNED_BYTE;if(i===du)return n.UNSIGNED_SHORT_4_4_4_4;if(i===pu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===pp)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===mp)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===fp)return n.BYTE;if(i===dp)return n.SHORT;if(i===Qo)return n.UNSIGNED_SHORT;if(i===fu)return n.INT;if(i===Yi)return n.UNSIGNED_INT;if(i===Li)return n.FLOAT;if(i===rn)return n.HALF_FLOAT;if(i===gp)return n.ALPHA;if(i===xp)return n.RGB;if(i===yi)return n.RGBA;if(i===Cs)return n.DEPTH_COMPONENT;if(i===$i)return n.DEPTH_STENCIL;if(i===mu)return n.RED;if(i===gu)return n.RED_INTEGER;if(i===or)return n.RG;if(i===xu)return n.RG_INTEGER;if(i===vu)return n.RGBA_INTEGER;if(i===Fl||i===Bl||i===kl||i===Hl)if(o===Dt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Fl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Bl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===kl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Hl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Fl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Bl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===kl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Hl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===yu||i===_u||i===Mu||i===Su)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===yu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===_u)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Mu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Su)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===bu||i===Tu||i===Eu||i===wu||i===Ru||i===Gl||i===Au)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===bu||i===Tu)return o===Dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Eu)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===wu)return r.COMPRESSED_R11_EAC;if(i===Ru)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Gl)return r.COMPRESSED_RG11_EAC;if(i===Au)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Cu||i===Pu||i===Iu||i===Du||i===Lu||i===Nu||i===Uu||i===zu||i===Ou||i===Fu||i===Bu||i===ku||i===Hu||i===Gu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Cu)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Pu)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Iu)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Du)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Lu)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Nu)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Uu)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===zu)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ou)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Fu)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Bu)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ku)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Hu)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Gu)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Vu||i===Wu||i===Xu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Vu)return o===Dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Wu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Xu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===qu||i===Yu||i===Vl||i===$u)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===qu)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Yu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Vl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===$u)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ns?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var b2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,T2=`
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

}`,Xp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new ol(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Ht({vertexShader:b2,fragmentShader:T2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new oe(new si(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},qp=class extends rs{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,m=null,y=typeof XRWebGLBinding<"u",g=new Xp,p={},v=t.getContextAttributes(),S=null,x=null,b=[],T=[],M=new se,E=null,C=null,A=new Ln;A.viewport=new jt;let D=new Ln;D.viewport=new jt;let N=[A,D],F=new ou,L=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let j=b[Y];return j===void 0&&(j=new Bo,b[Y]=j),j.getTargetRaySpace()},this.getControllerGrip=function(Y){let j=b[Y];return j===void 0&&(j=new Bo,b[Y]=j),j.getGripSpace()},this.getHand=function(Y){let j=b[Y];return j===void 0&&(j=new Bo,b[Y]=j),j.getHandSpace()};function X(Y){let j=T.indexOf(Y.inputSource);if(j===-1)return;let ae=b[j];ae!==void 0&&(ae.update(Y.inputSource,Y.frame,c||o),ae.dispatchEvent({type:Y.type,data:Y.inputSource}))}function B(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",ee);for(let Y=0;Y<b.length;Y++){let j=T[Y];j!==null&&(T[Y]=null,b[Y].disconnect(j))}L=null,k=null,g.reset();for(let Y in p)delete p[Y];if(e.setRenderTarget(S),d=null,u=null,f=null,s=null,x=null,Ne.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(M.width,M.height,!1),C!==null){let Y=C.camera;Y.fov=C.fov,Y.zoom=C.zoom,Y.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&Ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,i.isPresenting===!0&&Ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&y&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",B),s.addEventListener("inputsourceschange",ee),v.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(M),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let ae=null,de=null,le=null;v.depth&&(le=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=v.stencil?$i:Cs,de=v.stencil?Ns:Yi);let Re={colorFormat:t.RGBA8,depthFormat:le,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Re),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),x=new Kt(u.textureWidth,u.textureHeight,{format:yi,type:kn,depthTexture:new Xi(u.textureWidth,u.textureHeight,de,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let ae={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ae),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new Kt(d.framebufferWidth,d.framebufferHeight,{format:yi,type:kn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ne.setContext(s),Ne.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ee(Y){for(let j=0;j<Y.removed.length;j++){let ae=Y.removed[j],de=T.indexOf(ae);de>=0&&(T[de]=null,b[de].disconnect(ae))}for(let j=0;j<Y.added.length;j++){let ae=Y.added[j],de=T.indexOf(ae);if(de===-1){for(let Re=0;Re<b.length;Re++)if(Re>=T.length){T.push(ae),de=Re;break}else if(T[Re]===null){T[Re]=ae,de=Re;break}if(de===-1)break}let le=b[de];le&&le.connect(ae)}}function H(Y,j){j===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(j.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let j=Y.near,ae=Y.far;g.texture!==null&&(g.depthNear>0&&(j=g.depthNear),g.depthFar>0&&(ae=g.depthFar)),F.near=D.near=A.near=j,F.far=D.far=A.far=ae,(L!==F.near||k!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),L=F.near,k=F.far),F.layers.mask=Y.layers.mask|6,A.layers.mask=F.layers.mask&-5,D.layers.mask=F.layers.mask&-3;let de=Y.parent,le=F.cameras;H(F,de);for(let Re=0;Re<le.length;Re++)H(le[Re],de);F.projectionMatrix.copy(A.projectionMatrix),F.projectionMatrixInverse.copy(A.projectionMatrixInverse),C===null&&Y.isPerspectiveCamera&&(C={camera:Y,fov:Y.fov,zoom:Y.zoom}),$(Y,F,de)};function $(Y,j,ae){ae===null?Y.matrix.copy(j.matrixWorld):(Y.matrix.copy(ae.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(j.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(j.projectionMatrix),Y.projectionMatrixInverse.copy(j.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Dr*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(Y){l=Y,u!==null&&(u.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(F)},this.getCameraTexture=function(Y){return p[Y]};let Q=null;function Se(Y,j){if(h=j.getViewerPose(c||o),m=j,h!==null){let ae=h.views;d!==null&&(e.setRenderTargetFramebuffer(x,d.framebuffer),e.setRenderTarget(x));let de=!1;ae.length!==F.cameras.length&&(F.cameras.length=0,de=!0);for(let Ge=0;Ge<ae.length;Ge++){let nt=ae[Ge],ht=null;if(d!==null)ht=d.getViewport(nt);else{let ve=f.getViewSubImage(u,nt);ht=ve.viewport,Ge===0&&(e.setRenderTargetTextures(x,ve.colorTexture,ve.depthStencilTexture),e.setRenderTarget(x))}let re=N[Ge];re===void 0&&(re=new Ln,re.layers.enable(Ge),re.viewport=new jt,N[Ge]=re),re.matrix.fromArray(nt.transform.matrix),re.matrix.decompose(re.position,re.quaternion,re.scale),re.projectionMatrix.fromArray(nt.projectionMatrix),re.projectionMatrixInverse.copy(re.projectionMatrix).invert(),re.viewport.set(ht.x,ht.y,ht.width,ht.height),Ge===0&&(F.matrix.copy(re.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),de===!0&&F.cameras.push(re)}let le=s.enabledFeatures;if(le&&le.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){f=i.getBinding();let Ge=f.getDepthInformation(ae[0]);Ge&&Ge.isValid&&Ge.texture&&g.init(Ge,s.renderState)}if(le&&le.includes("camera-access")&&y){e.state.unbindTexture(),f=i.getBinding();for(let Ge=0;Ge<ae.length;Ge++){let nt=ae[Ge].camera;if(nt){let ht=p[nt];ht||(ht=new ol,p[nt]=ht);let re=f.getCameraImage(nt);ht.sourceTexture=re}}}}for(let ae=0;ae<b.length;ae++){let de=T[ae],le=b[ae];de!==null&&le!==void 0&&le.update(de,j,c||o)}Q&&Q(Y,j),j.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:j}),m=null}let Ne=new vv;Ne.setAnimationLoop(Se),this.setAnimationLoop=function(Y){Q=Y},this.dispose=function(){}}},E2=new it,Av=new st;Av.set(-1,0,0,0,1,0,0,0,1);function w2(n,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,Ap(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,v,S,x){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),f(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),u(g,p),p.isMeshPhysicalMaterial&&d(g,p,x)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),y(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,v,S):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Nn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Nn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let v=e.get(p),S=v.envMap,x=v.envMapRotation;S&&(g.envMap.value=S,g.envMapRotation.value.setFromMatrix4(E2.makeRotationFromEuler(x)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Av),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,v,S){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*v,g.scale.value=S*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function f(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,v){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Nn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function y(g,p){let v=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function R2(n,e,t,i){let s={},r={};function o(v,S){let x=S.program;i.uniformBlockBinding(v,x,s[v.id])}function a(v,S){let x=s[v.id];x===void 0&&(m(v),x=l(v),s[v.id]=x,v.addEventListener("dispose",g));let b=S.program;i.updateUBOMapping(v,b);let T=e.render.frame;r[v.id]!==T&&(c(v),r[v.id]=T)}function l(v){let S=n.createBuffer(),x=v.__size,b=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,x,b),n.bindBuffer(n.UNIFORM_BUFFER,null),S}function c(v){let S=s[v.id],x=v.uniforms,b=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let T=0,M=x.length;T<M;T++){let E=x[T];if(Array.isArray(E))for(let C=0,A=E.length;C<A;C++)h(E[C],T,C,b);else h(E,T,0,b)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(v,S,x,b){if(u(v,S,x,b)===!0){let T=v.__offset,M=v.value;if(Array.isArray(M)){let E=0;for(let C=0;C<M.length;C++){let A=M[C],D=y(A,!0);f(A,v.__data,E),E+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else f(M,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,v.__data)}}function f(v,S,x){typeof v=="number"||typeof v=="boolean"?S[x]=v:v.isMatrix3?(S[x]=v.elements[0],S[x+1]=v.elements[1],S[x+2]=v.elements[2],S[x+3]=0,S[x+4]=v.elements[3],S[x+5]=v.elements[4],S[x+6]=v.elements[5],S[x+7]=0,S[x+8]=v.elements[6],S[x+9]=v.elements[7],S[x+10]=v.elements[8],S[x+11]=0):ArrayBuffer.isView(v)?S.set(v.subarray(0,S.length-x),x):v.toArray(S,x)}function u(v,S,x,b){let T=v.value,M=S+"_"+x;if(Array.isArray(T)){b[M]===void 0&&(b[M]=[]);let E=b[M],C=!1;for(let A=0;A<T.length;A++)d(T[A],E,A)===!0&&(C=!0);return C}return d(T,b,M)}function d(v,S,x){if(S[x]===void 0)return typeof v=="number"||typeof v=="boolean"?S[x]=v:ArrayBuffer.isView(v)?S[x]=v.slice():S[x]=v.clone(),!0;{let b=S[x];if(typeof v=="number"||typeof v=="boolean"){if(b!==v)return S[x]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(b.equals(v)===!1)return b.copy(v),!0}}return!1}function m(v){let S=v.uniforms,x=0,b=16;for(let M=0,E=S.length;M<E;M++){let C=Array.isArray(S[M])?S[M]:[S[M]];for(let A=0,D=C.length;A<D;A++){let N=C[A],F=Array.isArray(N.value)?N.value:[N.value],L=Array.isArray(S[M])||Array.isArray(N.value),k=x;for(let B=0,ee=F.length;B<ee;B++){let H=F[B],$=y(H,L),Q=x%b,Se=Q%$.boundary,Ne=Q+Se;x+=Se,Ne!==0&&b-Ne<$.storage&&(x+=b-Ne),B===0&&(k=x),x+=$.storage}let X=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new X((x-k)/Float32Array.BYTES_PER_ELEMENT),N.__offset=k}}let T=x%b;return T>0&&(x+=b-T),v.__size=x,v.__cache={},this}function y(v,S){let x={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(x.boundary=4,x.storage=4):v.isVector2?(x.boundary=8,x.storage=8):v.isVector3||v.isColor?(x.boundary=16,x.storage=12):v.isVector4?(x.boundary=16,x.storage=16):v.isMatrix3?(x.boundary=16,x.storage=48):v.isMatrix4?(x.boundary=16,x.storage=64):v.isTexture?Ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(x.boundary=16,x.storage=v.byteLength):Ke("WebGLRenderer: Unsupported uniform value type.",v),S===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function g(v){let S=v.target;S.removeEventListener("dispose",g),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function p(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:p}}var A2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),us=null;function C2(){return us===null&&(us=new Ps(A2,16,16,or,rn),us.name="DFG_LUT",us.minFilter=Zn,us.magFilter=Zn,us.wrapS=is,us.wrapT=is,us.generateMipmaps=!1,us.needsUpdate=!0),us}var Ku=class{constructor(e={}){let{canvas:t=Bx(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=kn}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;let y=d,g=new Set([vu,xu,gu]),p=new Set([kn,Yi,Qo,Ns,du,pu]),v=new Uint32Array(4),S=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]},b=null,T=null,M=[],E=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,D=!1,N=null,F=null,L=null,k=null;this._outputColorSpace=ln;let X=0,B=0,ee=null,H=-1,$=null,Q=new jt,Se=new jt,Ne=null,Y=new Oe(0),j=0,ae=t.width,de=t.height,le=1,Re=null,at=null,Ge=new jt(0,0,ae,de),nt=new jt(0,0,ae,de),ht=!1,re=new Qs,ve=new Fh,ge=!1,De=!1,be=new it,rt=new I,He=new jt,mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xt=!1;function Tt(){return ee===null?le:1}let O=i;function Jt(R,z){return t.getContext(R,z)}let ft,Lt,ye,kt,qe,je,P,w,G,he,ie,pe,_e,Z,K,me,U,ne,J,Te,xe,Me,Ze;try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Je,!1),t.addEventListener("webglcontextrestored",gt,!1),t.addEventListener("webglcontextcreationerror",Ae,!1),O===null){let z="webgl2";if(O=Jt(z,R),O===null)throw Jt(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}vt()}catch(R){throw t.removeEventListener("webglcontextlost",Je,!1),t.removeEventListener("webglcontextrestored",gt,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),et("WebGLRenderer: "+R.message),R}function vt(){ft=new kT(O),ft.init(),xe=new S2(O,ft),Lt=new CT(O,ft,e,xe),ye=new _2(O,ft),Lt.reversedDepthBuffer&&u&&ye.buffers.depth.setReversed(!0),F=O.createFramebuffer(),L=O.createFramebuffer(),k=O.createFramebuffer(),kt=new VT(O),qe=new o2,je=new M2(O,ft,ye,qe,Lt,xe,kt),P=new BT(A),w=new X1(O),Me=new RT(O,w),G=new HT(O,w,kt,Me),he=new XT(O,G,w,Me,kt),ne=new WT(O,Lt,je),K=new PT(qe),ie=new r2(A,P,ft,Lt,Me,K),pe=new w2(A,qe),_e=new l2,Z=new p2(ft),U=new wT(A,P,ye,he,m,l),me=new y2(A,he,Lt),Ze=new R2(O,kt,Lt,ye),J=new AT(O,ft,kt),Te=new GT(O,ft,kt),kt.programs=ie.programs,A.capabilities=Lt,A.extensions=ft,A.properties=qe,A.renderLists=_e,A.shadowMap=me,A.state=ye,A.info=kt}y!==kn&&(C=new YT(y,t.width,t.height,a,s,r));let fe=new qp(A,O);this.xr=fe,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let R=ft.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=ft.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return le},this.setPixelRatio=function(R){R!==void 0&&(le=R,this.setSize(ae,de,!1))},this.getSize=function(R){return R.set(ae,de)},this.setSize=function(R,z,q=!0){if(fe.isPresenting){Ke("WebGLRenderer: Can't change size while VR device is presenting.");return}ae=R,de=z,t.width=Math.floor(R*le),t.height=Math.floor(z*le),q===!0&&(t.style.width=R+"px",t.style.height=z+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,R,z)},this.getDrawingBufferSize=function(R){return R.set(ae*le,de*le).floor()},this.setDrawingBufferSize=function(R,z,q){ae=R,de=z,le=q,t.width=Math.floor(R*q),t.height=Math.floor(z*q),this.setViewport(0,0,R,z)},this.setEffects=function(R){if(y===kn){et("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let z=0;z<R.length;z++)if(R[z].isOutputPass===!0){Ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(Q)},this.getViewport=function(R){return R.copy(Ge)},this.setViewport=function(R,z,q,V){R.isVector4?Ge.set(R.x,R.y,R.z,R.w):Ge.set(R,z,q,V),ye.viewport(Q.copy(Ge).multiplyScalar(Tt()).round())},this.getScissor=function(R){return R.copy(nt)},this.setScissor=function(R,z,q,V){R.isVector4?nt.set(R.x,R.y,R.z,R.w):nt.set(R,z,q,V),ye.scissor(Se.copy(nt).multiplyScalar(Tt()).round())},this.getScissorTest=function(){return ht},this.setScissorTest=function(R){ye.setScissorTest(ht=R)},this.setOpaqueSort=function(R){Re=R},this.setTransparentSort=function(R){at=R},this.getClearColor=function(R){return R.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(R=!0,z=!0,q=!0){let V=0;if(R){let W=!1;if(ee!==null){let we=ee.texture.format;W=g.has(we)}if(W){let we=ee.texture.type,ze=p.has(we),Ee=U.getClearColor(),Ie=U.getClearAlpha(),We=Ee.r,lt=Ee.g,Et=Ee.b;ze?(v[0]=We,v[1]=lt,v[2]=Et,v[3]=Ie,O.clearBufferuiv(O.COLOR,0,v)):(S[0]=We,S[1]=lt,S[2]=Et,S[3]=Ie,O.clearBufferiv(O.COLOR,0,S))}else V|=O.COLOR_BUFFER_BIT}z&&(V|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(V|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&O.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),N=R},this.dispose=function(){t.removeEventListener("webglcontextlost",Je,!1),t.removeEventListener("webglcontextrestored",gt,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),U.dispose(),_e.dispose(),Z.dispose(),je.dispose(),qe.dispose(),P.dispose(),he.dispose(),G.dispose(),Me.dispose(),Ze.dispose(),ie.dispose(),fe.dispose(),fe.removeEventListener("sessionstart",ug),fe.removeEventListener("sessionend",fg),Tr.stop()};function Je(R){R.preventDefault(),Ja("WebGLRenderer: Context Lost."),D=!0}function gt(){Ja("WebGLRenderer: Context Restored."),D=!1;let R=kt.autoReset,z=me.enabled,q=me.autoUpdate,V=me.needsUpdate,W=me.type;vt(),kt.autoReset=R,me.enabled=z,me.autoUpdate=q,me.needsUpdate=V,me.type=W}function Ae(R){et("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function zt(R){let z=R.target;z.removeEventListener("dispose",zt),wn(z)}function wn(R){qs(R),qe.remove(R)}function qs(R){let z=qe.get(R).programs;z!==void 0&&(z.forEach(function(q){ie.releaseProgram(q)}),R.isShaderMaterial&&ie.releaseShaderCache(R))}this.renderBufferDirect=function(R,z,q,V,W,we){z===null&&(z=mt);let ze=W.isMesh&&W.matrixWorld.determinantAffine()<0,Ee=oM(R,z,q,V,W);ye.setMaterial(V,ze);let Ie=q.index,We=1;if(V.wireframe===!0){if(Ie=G.getWireframeAttribute(q),Ie===void 0)return;We=2}let lt=q.drawRange,Et=q.attributes.position,Fe=lt.start*We,wt=(lt.start+lt.count)*We;we!==null&&(Fe=Math.max(Fe,we.start*We),wt=Math.min(wt,(we.start+we.count)*We)),Ie!==null?(Fe=Math.max(Fe,0),wt=Math.min(wt,Ie.count)):Et!=null&&(Fe=Math.max(Fe,0),wt=Math.min(wt,Et.count));let fn=wt-Fe;if(fn<0||fn===1/0)return;Me.setup(W,V,Ee,q,Ie);let qt,Wt=J;if(Ie!==null&&(qt=w.get(Ie),Wt=Te,Wt.setIndex(qt)),W.isMesh)V.wireframe===!0?(ye.setLineWidth(V.wireframeLinewidth*Tt()),Wt.setMode(O.LINES)):Wt.setMode(O.TRIANGLES);else if(W.isLine){let zn=V.linewidth;zn===void 0&&(zn=1),ye.setLineWidth(zn*Tt()),W.isLineSegments?Wt.setMode(O.LINES):W.isLineLoop?Wt.setMode(O.LINE_LOOP):Wt.setMode(O.LINE_STRIP)}else W.isPoints?Wt.setMode(O.POINTS):W.isSprite&&Wt.setMode(O.TRIANGLES);if(W.isBatchedMesh)if(ft.get("WEBGL_multi_draw"))Wt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let zn=W._multiDrawStarts,Be=W._multiDrawCounts,Yn=W._multiDrawCount,Nt=Ie?w.get(Ie).bytesPerElement:1,Er=qe.get(V).currentProgram.getUniforms();for(let On=0;On<Yn;On++)Er.setValue(O,"_gl_DrawID",On),Wt.render(zn[On]/Nt,Be[On])}else if(W.isInstancedMesh)Wt.renderInstances(Fe,fn,W.count);else if(q.isInstancedBufferGeometry){let zn=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Be=Math.min(q.instanceCount,zn);Wt.renderInstances(Fe,fn,Be)}else Wt.render(Fe,fn)};function hg(R,z,q,V){N!==null&&R.isNodeMaterial&&N.setObject(V,R),ge===!0&&K.setState(R,q,!1),R.transparent===!0&&R.side===pn&&R.forceSinglePass===!1?(R.side=Nn,R.needsUpdate=!0,Ca(R,z,V),R.side=sr,R.needsUpdate=!0,Ca(R,z,V),R.side=pn):Ca(R,z,V)}this.compile=function(R,z,q=null){q===null&&(q=R),N!==null&&N.renderStart(R,z,q),T=Z.get(q),T.init(z),E.push(T),q.traverseVisible(function(W){W.isLight&&W.layers.test(z.layers)&&(T.pushLight(W),W.castShadow&&T.pushShadow(W))}),R!==q&&R.traverseVisible(function(W){W.isLight&&W.layers.test(z.layers)&&(T.pushLight(W),W.castShadow&&T.pushShadow(W))}),T.setupLights(),N!==null&&N.updateLights(T.state.lightsArray),De=this.localClippingEnabled,ge=K.init(this.clippingPlanes,De),ge===!0&&K.setGlobalState(this.clippingPlanes,z),N!==null&&me.render(T.state.shadowsArray,q,z);let V=new Set;return R.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let we=W.material;if(we)if(Array.isArray(we))for(let ze=0;ze<we.length;ze++){let Ee=we[ze];hg(Ee,q,z,W),V.add(Ee)}else hg(we,q,z,W),V.add(we)}),T=E.pop(),N!==null&&N.renderEnd(),V},this.compileAsync=function(R,z,q=null){let V=this.compile(R,z,q);return new Promise(W=>{function we(){if(V.forEach(function(ze){let Ie=qe.get(ze).currentProgram;(Ie===void 0||Ie.isReady())&&V.delete(ze)}),V.size===0){W(R);return}setTimeout(we,10)}ft.get("KHR_parallel_shader_compile")!==null?we():setTimeout(we,10)})};let gd=null;function sM(R){gd&&gd(R)}function ug(){Tr.stop()}function fg(){Tr.start()}let Tr=new vv;Tr.setAnimationLoop(sM),typeof self<"u"&&Tr.setContext(self),this.setAnimationLoop=function(R){gd=R,fe.setAnimationLoop(R),R===null?Tr.stop():Tr.start()},fe.addEventListener("sessionstart",ug),fe.addEventListener("sessionend",fg),this.render=function(R,z){if(z!==void 0&&z.isCamera!==!0){et("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;N!==null&&N.renderStart(R,z);let q=fe.enabled===!0&&fe.isPresenting===!0,V=C!==null&&(ee===null||q)&&C.begin(A,ee);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),fe.enabled===!0&&fe.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(fe.cameraAutoUpdate===!0&&fe.updateCamera(z),z=fe.getCamera()),R.isScene===!0&&R.onBeforeRender(A,R,z,ee),T=Z.get(R,E.length),T.init(z),T.state.textureUnits=je.getTextureUnits(),E.push(T),be.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?ve.setFromArrayCamera(z):re.setFromProjectionMatrix(be,Ci,z.reversedDepth),De=this.localClippingEnabled,ge=K.init(this.clippingPlanes,De),b=_e.get(R,M.length),b.init(),M.push(b),this.info.render.frame++,fe.enabled===!0&&fe.isPresenting===!0){let ze=A.xr.getDepthSensingMesh();ze!==null&&xd(ze,z,-1/0,A.sortObjects)}xd(R,z,0,A.sortObjects),b.finish(),N!==null&&N.updateLights(T.state.lightsArray),A.sortObjects===!0&&b.sort(Re,at),xt=fe.enabled===!1||fe.isPresenting===!1||fe.hasDepthSensing()===!1,xt&&U.addToRenderList(b,R),this.info.autoReset===!0&&this.info.reset(),ge===!0&&K.beginShadows();let W=T.state.shadowsArray;if(me.render(W,R,z),ge===!0&&K.endShadows(),(V&&C.hasRenderPass())===!1){let ze=b.opaque,Ee=b.transmissive;if(T.setupLights(),z.isArrayCamera){let Ie=z.cameras;if(Ee.length>0)for(let We=0,lt=Ie.length;We<lt;We++){let Et=Ie[We];pg(ze,Ee,R,Et)}xt&&U.render(R);for(let We=0,lt=Ie.length;We<lt;We++){let Et=Ie[We];dg(b,R,Et,Et.viewport)}}else Ee.length>0&&pg(ze,Ee,R,z),xt&&U.render(R),dg(b,R,z)}ee!==null&&B===0&&(je.updateMultisampleRenderTarget(ee),je.updateRenderTargetMipmap(ee)),V&&C.end(A),R.isScene===!0&&R.onAfterRender(A,R,z),Me.resetDefaultState(),H=-1,$=null,E.pop(),E.length>0?(T=E[E.length-1],je.setTextureUnits(T.state.textureUnits),ge===!0&&K.setGlobalState(A.clippingPlanes,T.state.camera)):T=null,M.pop(),M.length>0?b=M[M.length-1]:b=null,N!==null&&N.renderEnd()};function xd(R,z,q,V){if(R.visible===!1)return;if(R.layers.test(z.layers)){if(R.isGroup)q=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(z);else if(R.isLight)T.pushLight(R),R.castShadow&&T.pushShadow(R);else if(R.isSprite){let ze=z.isArrayCamera?ve:re;if(!R.frustumCulled||R.intersectsFrustum(ze)){V&&He.setFromMatrixPosition(R.matrixWorld).applyMatrix4(be);let Ee=he.update(R),Ie=R.material;Ie.visible&&b.push(R,Ee,Ie,q,He.z,null,z)}}else if(R.isMesh||R.isLine||R.isPoints){let ze=z.isArrayCamera?ve:re;if(!R.frustumCulled||R.intersectsFrustum(ze)){let Ee=he.update(R),Ie=R.material;if(V&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),He.copy(R.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),He.copy(Ee.boundingSphere.center)),He.applyMatrix4(R.matrixWorld).applyMatrix4(be)),Array.isArray(Ie)){let We=Ee.groups;for(let lt=0,Et=We.length;lt<Et;lt++){let Fe=We[lt],wt=Ie[Fe.materialIndex];wt&&wt.visible&&b.push(R,Ee,wt,q,He.z,Fe,z)}}else Ie.visible&&b.push(R,Ee,Ie,q,He.z,null,z)}}}let we=R.children;for(let ze=0,Ee=we.length;ze<Ee;ze++)xd(we[ze],z,q,V)}function dg(R,z,q,V){let{opaque:W,transmissive:we,transparent:ze}=R;T.setupLightsView(q),ge===!0&&K.setGlobalState(A.clippingPlanes,q),V&&ye.viewport(Q.copy(V)),W.length>0&&Xc(W,z,q),we.length>0&&Xc(we,z,q),ze.length>0&&Xc(ze,z,q),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function pg(R,z,q,V){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[V.id]===void 0){let Fe=ft.has("EXT_color_buffer_half_float")||ft.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[V.id]=new Kt(1,1,{generateMipmaps:!0,type:Fe?rn:kn,minFilter:Ls,samples:Math.max(4,Lt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:St.workingColorSpace})}let we=T.state.transmissionRenderTarget[V.id],ze=V.viewport||Q;we.setSize(ze.z*A.transmissionResolutionScale,ze.w*A.transmissionResolutionScale);let Ee=A.getRenderTarget(),Ie=A.getActiveCubeFace(),We=A.getActiveMipmapLevel();A.setRenderTarget(we),A.getClearColor(Y),j=A.getClearAlpha(),j<1&&A.setClearColor(16777215,.5),A.clear(),xt&&U.render(q);let lt=A.toneMapping;A.toneMapping=hs;let Et=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),T.setupLightsView(V),ge===!0&&K.setGlobalState(A.clippingPlanes,V),Xc(R,q,V),je.updateMultisampleRenderTarget(we),je.updateRenderTargetMipmap(we),ft.has("WEBGL_multisampled_render_to_texture")===!1){let Fe=!1;for(let wt=0,fn=z.length;wt<fn;wt++){let qt=z[wt],{object:Wt,geometry:zn,material:Be,group:Yn}=qt;if(Be.side===pn&&Wt.layers.test(V.layers)){let Nt=Be.side;Be.side=Nn,Be.needsUpdate=!0,mg(Wt,q,V,zn,Be,Yn),Be.side=Nt,Be.needsUpdate=!0,Fe=!0}}Fe===!0&&(je.updateMultisampleRenderTarget(we),je.updateRenderTargetMipmap(we))}A.setRenderTarget(Ee,Ie,We),A.setClearColor(Y,j),Et!==void 0&&(V.viewport=Et),A.toneMapping=lt}function Xc(R,z,q){let V=z.isScene===!0?z.overrideMaterial:null;for(let W=0,we=R.length;W<we;W++){let ze=R[W],{object:Ee,geometry:Ie,group:We}=ze,lt=ze.material;lt.allowOverride===!0&&V!==null&&(lt=V),Ee.layers.test(q.layers)&&mg(Ee,z,q,Ie,lt,We)}}function mg(R,z,q,V,W,we){N!==null&&W.isNodeMaterial&&N.setObject(R,W),R.onBeforeRender(A,z,q,V,W,we),R.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),W.onBeforeRender(A,z,q,V,R,we),W.transparent===!0&&W.side===pn&&W.forceSinglePass===!1?(W.side=Nn,W.needsUpdate=!0,A.renderBufferDirect(q,z,V,W,R,we),W.side=sr,W.needsUpdate=!0,A.renderBufferDirect(q,z,V,W,R,we),W.side=pn):A.renderBufferDirect(q,z,V,W,R,we),R.onAfterRender(A,z,q,V,W,we)}function gg(R){let z=0;for(let q of R)q.texture!==null&&z++;return z}function Ca(R,z,q){z.isScene!==!0&&(z=mt);let V=qe.get(R),W=T.state.lights,we=T.state.shadowsArray,ze=W.state.version,Ee=ie.getParameters(R,W.state,we,z,q,T.state.lightProbeGridArray),Ie=ie.getProgramCacheKey(Ee),We=V.programs;V.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?z.environment:null,V.fog=z.fog;let lt=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;V.envMap=P.get(R.envMap||V.environment,lt),V.envMapRotation=V.environment!==null&&R.envMap===null?z.environmentRotation:R.envMapRotation,We===void 0&&(R.addEventListener("dispose",zt),We=new Map,V.programs=We,V.programVariants=new Map);let Et=We.get(Ie);if(Et!==void 0){if(V.currentProgram===Et&&V.lightsStateVersion===ze)return vg(R,Ee),Et}else Ee.uniforms=ie.getUniforms(R),N!==null&&R.isNodeMaterial&&N.build(R,q,Ee),R.onBeforeCompile(Ee,A),Et=ie.acquireProgram(Ee,Ie),We.set(Ie,Et),V.uniforms=Ee.uniforms;let Fe=V.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Fe.clippingPlanes=K.uniform),vg(R,Ee),V.needsLights=lM(R),V.lightsStateVersion=ze,V.needsLights&&(Fe.ambientLightColor.value=W.state.ambient,Fe.lightProbe.value=W.state.probe,Fe.sunLights.value=W.state.sun,Fe.sunLightShadows.value=W.state.sunShadow,Fe.directionalLights.value=W.state.directional,Fe.directionalLightShadows.value=W.state.directionalShadow,Fe.spotLights.value=W.state.spot,Fe.spotLightShadows.value=W.state.spotShadow,Fe.rectAreaLights.value=W.state.rectArea,Fe.ltc_1.value=W.state.rectAreaLTC1,Fe.ltc_2.value=W.state.rectAreaLTC2,Fe.pointLights.value=W.state.point,Fe.pointLightShadows.value=W.state.pointShadow,Fe.hemisphereLights.value=W.state.hemi,Fe.sunShadowMatrix.value=W.state.sunShadowMatrix,Fe.sunShadowCascade.value=W.state.sunShadowCascade,Fe.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Fe.spotLightMatrix.value=W.state.spotLightMatrix,Fe.spotLightMap.value=W.state.spotLightMap,Fe.pointShadowMatrix.value=W.state.pointShadowMatrix),V.numLightProbeGrids=gg(T.state.lightProbeGridArray),V.currentProgram=Et,V.uniformsList=null,Et}function rM(R,z,q,V,W){let we=qe.get(R),ze=we.currentProgram.id+","+V+","+W,Ee=we.programVariants.get(ze);return Ee===void 0?(Ee=Ca(R,z,q),we.programVariants.set(ze,Ee)):(we.currentProgram=Ee,we.uniformsList=null,we.outputColorSpace=V,we.toneMapping=W),Ee}function xg(R){if(R.uniformsList===null){let z=R.currentProgram.getUniforms();R.uniformsList=ta.seqWithValue(z.seq,R.uniforms)}return R.uniformsList}function vg(R,z){let q=qe.get(R);q.outputColorSpace=z.outputColorSpace,q.batching=z.batching,q.batchingColor=z.batchingColor,q.instancing=z.instancing,q.instancingColor=z.instancingColor,q.instancingMorph=z.instancingMorph,q.skinning=z.skinning,q.morphTargets=z.morphTargets,q.morphNormals=z.morphNormals,q.morphColors=z.morphColors,q.morphTargetsCount=z.morphTargetsCount,q.numClippingPlanes=z.numClippingPlanes,q.numIntersection=z.numClipIntersection,q.vertexAlphas=z.vertexAlphas,q.vertexTangents=z.vertexTangents,q.toneMapping=z.toneMapping}function oM(R,z,q,V,W){z.isScene!==!0&&(z=mt),je.resetTextureUnits();let we=z.fog,ze=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?z.environment:null,Ee=ee===null?A.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:St.workingColorSpace,Ie=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,We=P.get(V.envMap||ze,Ie),lt=V.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Et=!!q.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Fe=!!q.morphAttributes.position,wt=!!q.morphAttributes.normal,fn=!!q.morphAttributes.color,qt=hs;V.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(qt=A.toneMapping);let Wt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,zn=Wt!==void 0?Wt.length:0,Be=qe.get(V),Yn=T.state.lights;if(ge===!0&&(De===!0||R!==$)){let Qt=R===$&&V.id===H;K.setState(V,R,Qt)}let Nt=!1,Er=!1;V.version===Be.__version?Be.needsLights&&Be.lightsStateVersion!==Yn.state.version||W.isBatchedMesh&&Be.batching===!1||!W.isBatchedMesh&&Be.batching===!0||W.isBatchedMesh&&Be.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Be.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Be.instancing===!1||!W.isInstancedMesh&&Be.instancing===!0||W.isSkinnedMesh&&Be.skinning===!1||!W.isSkinnedMesh&&Be.skinning===!0||W.isInstancedMesh&&Be.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Be.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Be.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Be.instancingMorph===!1&&W.morphTexture!==null||Be.envMap!==We||V.fog===!0&&Be.fog!==we||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==K.numPlanes||Be.numIntersection!==K.numIntersection)||Be.vertexAlphas!==lt||Be.vertexTangents!==Et||Be.morphTargets!==Fe||Be.morphNormals!==wt||Be.morphColors!==fn||Be.morphTargetsCount!==zn||Be.numLightProbeGrids!==gg(T.state.lightProbeGridArray)?Nt=!0:(Be.outputColorSpace!==Ee||Be.toneMapping!==qt)&&(Er=!0):(Nt=!0,Be.__version=V.version);let On=Be.currentProgram;(Nt===!0||Er===!0)&&(On=Er===!0?rM(V,z,W,Ee,qt):Ca(V,z,W),N&&V.isNodeMaterial&&N.onUpdateProgram(V,On,Be));let qc=!1,Ys=!1,wr=!1,It=On.getUniforms(),Dn=Be.uniforms;if(ye.useProgram(On.program)&&(qc=!0,Ys=!0,wr=!0),V.id!==H&&(H=V.id,Ys=!0),qc||$!==R){ye.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),It.setValue(O,"projectionMatrix",R.projectionMatrix),It.setValue(O,"viewMatrix",R.matrixWorldInverse);let Rn=It.map.cameraPosition;Rn!==void 0&&Rn.setValue(O,rt.setFromMatrixPosition(R.matrixWorld)),Lt.logarithmicDepthBuffer&&It.setValue(O,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&It.setValue(O,"isOrthographic",R.isOrthographicCamera===!0),$!==R&&($=R,Ys=!0,wr=!0)}if(Be.needsLights&&(Yn.state.sunShadowMap.length>0&&It.setValue(O,"sunShadowMap",Yn.state.sunShadowMap,je),Yn.state.directionalShadowMap.length>0&&It.setValue(O,"directionalShadowMap",Yn.state.directionalShadowMap,je),Yn.state.spotShadowMap.length>0&&It.setValue(O,"spotShadowMap",Yn.state.spotShadowMap,je),Yn.state.pointShadowMap.length>0&&It.setValue(O,"pointShadowMap",Yn.state.pointShadowMap,je)),W.isSkinnedMesh){It.setOptional(O,W,"bindMatrix"),It.setOptional(O,W,"bindMatrixInverse");let Qt=W.skeleton;Qt&&(Qt.boneTexture===null&&Qt.computeBoneTexture(),It.setValue(O,"boneTexture",Qt.boneTexture,je))}W.isBatchedMesh&&(It.setOptional(O,W,"batchingTexture"),It.setValue(O,"batchingTexture",W._matricesTexture,je),It.setOptional(O,W,"batchingIdTexture"),It.setValue(O,"batchingIdTexture",W._indirectTexture,je),It.setOptional(O,W,"batchingColorTexture"),W._colorsTexture!==null&&It.setValue(O,"batchingColorTexture",W._colorsTexture,je));let ki=q.morphAttributes;if((ki.position!==void 0||ki.normal!==void 0||ki.color!==void 0)&&ne.update(W,q,On),(Ys||Be.receiveShadow!==W.receiveShadow)&&(Be.receiveShadow=W.receiveShadow,It.setValue(O,"receiveShadow",W.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&z.environment!==null&&(Dn.envMapIntensity.value=z.environmentIntensity),Dn.dfgLUT!==void 0&&(Dn.dfgLUT.value=C2()),Ys){if(It.setValue(O,"toneMappingExposure",A.toneMappingExposure),Be.needsLights&&aM(Dn,wr),we&&V.fog===!0&&pe.refreshFogUniforms(Dn,we),pe.refreshMaterialUniforms(Dn,V,le,de,T.state.transmissionRenderTarget[R.id]),Be.needsLights&&Be.numLightProbeGrids>0){let Qt=x,Rn=0;for(let Ms of T.state.lightProbeGridArray)Ms.texture!==null&&(Qt.textures[Rn]=Ms.texture,Qt.min[Rn]=Ms.boundingBox.min,Qt.max[Rn]=Ms.boundingBox.max,Qt.resolution[Rn]=Ms.resolution,Rn++);for(let Ms in Qt)Qt[Ms].length=Rn;Dn.probesSH.value=Qt.textures,Dn.probesMin.value=Qt.min,Dn.probesMax.value=Qt.max,Dn.probesResolution.value=Qt.resolution}ta.upload(O,xg(Be),Dn,je)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(ta.upload(O,xg(Be),Dn,je),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&It.setValue(O,"center",W.center),It.setValue(O,"modelViewMatrix",W.modelViewMatrix),It.setValue(O,"normalMatrix",W.normalMatrix),It.setValue(O,"modelMatrix",W.matrixWorld),V.uniformsGroups!==void 0){let Qt=V.uniformsGroups;for(let Rn=0,Ms=Qt.length;Rn<Ms;Rn++){let _g=Qt[Rn];Ze.update(_g,On),Ze.bind(_g,On)}}return On}function aM(R,z){R.ambientLightColor.needsUpdate=z,R.lightProbe.needsUpdate=z,R.sunLights.needsUpdate=z,R.sunLightShadows.needsUpdate=z,R.directionalLights.needsUpdate=z,R.directionalLightShadows.needsUpdate=z,R.pointLights.needsUpdate=z,R.pointLightShadows.needsUpdate=z,R.spotLights.needsUpdate=z,R.spotLightShadows.needsUpdate=z,R.rectAreaLights.needsUpdate=z,R.hemisphereLights.needsUpdate=z}function lM(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return ee},this.setRenderTargetTextures=function(R,z,q){let V=qe.get(R);V.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),qe.get(R.texture).__webglTexture=z,qe.get(R.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:q,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,z){let q=qe.get(R);q.__webglFramebuffer=z,q.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(R,z=0,q=0){ee=R,X=z,B=q;let V=null,W=!1,we=!1;if(R){let Ee=qe.get(R);if(Ee.__useDefaultFramebuffer!==void 0){ye.bindFramebuffer(O.FRAMEBUFFER,Ee.__webglFramebuffer),Q.copy(R.viewport),Se.copy(R.scissor),Ne=R.scissorTest,ye.viewport(Q),ye.scissor(Se),ye.setScissorTest(Ne),H=-1;return}else if(Ee.__webglFramebuffer===void 0)je.setupRenderTarget(R);else if(Ee.__hasExternalTextures)je.rebindTextures(R,qe.get(R.texture).__webglTexture,qe.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let lt=R.depthTexture;if(Ee.__boundDepthTexture!==lt){if(lt!==null&&qe.has(lt)&&(R.width!==lt.image.width||R.height!==lt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");je.setupDepthRenderbuffer(R)}}let Ie=R.texture;(Ie.isData3DTexture||Ie.isDataArrayTexture||Ie.isCompressedArrayTexture)&&(we=!0);let We=qe.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(We[z])?V=We[z][q]:V=We[z],W=!0):R.samples>0&&je.useMultisampledRTT(R)===!1?V=qe.get(R).__webglMultisampledFramebuffer:Array.isArray(We)?V=We[q]:V=We,Q.copy(R.viewport),Se.copy(R.scissor),Ne=R.scissorTest}else Q.copy(Ge).multiplyScalar(le).floor(),Se.copy(nt).multiplyScalar(le).floor(),Ne=ht;if(q!==0&&(V=F),ye.bindFramebuffer(O.FRAMEBUFFER,V)&&ye.drawBuffers(R,V),ye.viewport(Q),ye.scissor(Se),ye.setScissorTest(Ne),W){let Ee=qe.get(R.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+z,Ee.__webglTexture,q)}else if(we){let Ee=z;for(let Ie=0;Ie<R.textures.length;Ie++){let We=qe.get(R.textures[Ie]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Ie,We.__webglTexture,q,Ee)}}else if(R!==null&&q!==0){let Ee=qe.get(R.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ee.__webglTexture,q)}H=-1};function yg(R){let z=qe.get(R);return(z.__readFormat!==R.format||z.__readType!==R.type)&&(z.__readFormat=R.format,z.__readType=R.type,z.__formatReadable=Lt.textureFormatReadable(R.format),z.__typeReadable=Lt.textureTypeReadable(R.type)),z}this.readRenderTargetPixels=function(R,z,q,V,W,we,ze,Ee=0){if(!(R&&R.isWebGLRenderTarget)){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ie=qe.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ze!==void 0&&(Ie=Ie[ze],Array.isArray(Ie)&&(Ie=Ie[0])),Ie){ye.bindFramebuffer(O.FRAMEBUFFER,Ie);try{let We=R.textures[Ee],lt=We.format,Et=We.type;R.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Ee);let Fe=yg(We);if(Fe.__formatReadable===!1){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Fe.__typeReadable===!1){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=R.width-V&&q>=0&&q<=R.height-W&&O.readPixels(z,q,V,W,xe.convert(lt),xe.convert(Et),we)}finally{let We=ee!==null?qe.get(ee).__webglFramebuffer:null;ye.bindFramebuffer(O.FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(R,z,q,V,W,we,ze,Ee=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=qe.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ze!==void 0&&(Ie=Ie[ze],Array.isArray(Ie)&&(Ie=Ie[0])),Ie)if(z>=0&&z<=R.width-V&&q>=0&&q<=R.height-W){ye.bindFramebuffer(O.FRAMEBUFFER,Ie);let We=R.textures[Ee],lt=We.format,Et=We.type;R.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Ee);let Fe=yg(We);if(Fe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Fe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let wt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,wt),O.bufferData(O.PIXEL_PACK_BUFFER,we.byteLength,O.STREAM_READ),O.readPixels(z,q,V,W,xe.convert(lt),xe.convert(Et),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);let fn=ee!==null?qe.get(ee).__webglFramebuffer:null;ye.bindFramebuffer(O.FRAMEBUFFER,fn);let qt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Hx(O,qt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,wt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,we),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(wt),O.deleteSync(qt),we}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,z=null,q=0){let V=Math.pow(2,-q),W=Math.floor(R.image.width*V),we=Math.floor(R.image.height*V),ze=z!==null?z.x:0,Ee=z!==null?z.y:0;je.setTexture2D(R,0),O.copyTexSubImage2D(O.TEXTURE_2D,q,0,0,ze,Ee,W,we),ye.unbindTexture()},this.copyTextureToTexture=function(R,z,q=null,V=null,W=0,we=0){let ze,Ee,Ie,We,lt,Et,Fe,wt,fn,qt=R.isCompressedTexture?R.mipmaps[we]:R.image;if(q!==null)ze=q.max.x-q.min.x,Ee=q.max.y-q.min.y,Ie=q.isBox3?q.max.z-q.min.z:1,We=q.min.x,lt=q.min.y,Et=q.isBox3?q.min.z:0;else{let It=Math.pow(2,-W);ze=Math.floor(qt.width*It),Ee=Math.floor(qt.height*It),R.isDataArrayTexture?Ie=qt.depth:R.isData3DTexture?Ie=Math.floor(qt.depth*It):Ie=1,We=0,lt=0,Et=0}V!==null?(Fe=V.x,wt=V.y,fn=V.z):(Fe=0,wt=0,fn=0);let Wt=xe.convert(z.format),zn=xe.convert(z.type),Be;z.isData3DTexture?(je.setTexture3D(z,0),Be=O.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(je.setTexture2DArray(z,0),Be=O.TEXTURE_2D_ARRAY):(je.setTexture2D(z,0),Be=O.TEXTURE_2D),ye.activeTexture(O.TEXTURE0),ye.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,z.flipY),ye.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),ye.pixelStorei(O.UNPACK_ALIGNMENT,z.unpackAlignment);let Yn=ye.getParameter(O.UNPACK_ROW_LENGTH),Nt=ye.getParameter(O.UNPACK_IMAGE_HEIGHT),Er=ye.getParameter(O.UNPACK_SKIP_PIXELS),On=ye.getParameter(O.UNPACK_SKIP_ROWS),qc=ye.getParameter(O.UNPACK_SKIP_IMAGES);ye.pixelStorei(O.UNPACK_ROW_LENGTH,qt.width),ye.pixelStorei(O.UNPACK_IMAGE_HEIGHT,qt.height),ye.pixelStorei(O.UNPACK_SKIP_PIXELS,We),ye.pixelStorei(O.UNPACK_SKIP_ROWS,lt),ye.pixelStorei(O.UNPACK_SKIP_IMAGES,Et);let Ys=R.isDataArrayTexture||R.isData3DTexture,wr=z.isDataArrayTexture||z.isData3DTexture;if(R.isDepthTexture){let It=qe.get(R),Dn=qe.get(z),ki=qe.get(It.__renderTarget),Qt=qe.get(Dn.__renderTarget);ye.bindFramebuffer(O.READ_FRAMEBUFFER,ki.__webglFramebuffer),ye.bindFramebuffer(O.DRAW_FRAMEBUFFER,Qt.__webglFramebuffer);for(let Rn=0;Rn<Ie;Rn++)Ys&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,qe.get(R).__webglTexture,W,Et+Rn),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,qe.get(z).__webglTexture,we,fn+Rn)),O.blitFramebuffer(We,lt,We+ze,lt+Ee,Fe,wt,Fe+ze,wt+Ee,O.DEPTH_BUFFER_BIT,O.NEAREST);ye.bindFramebuffer(O.READ_FRAMEBUFFER,null),ye.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(W!==0||R.isRenderTargetTexture||qe.has(R)){let It=qe.get(R),Dn=qe.get(z);ye.bindFramebuffer(O.READ_FRAMEBUFFER,L),ye.bindFramebuffer(O.DRAW_FRAMEBUFFER,k);for(let ki=0;ki<Ie;ki++)Ys?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,It.__webglTexture,W,Et+ki):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,It.__webglTexture,W),wr?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Dn.__webglTexture,we,fn+ki):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Dn.__webglTexture,we),W!==0?O.blitFramebuffer(We,lt,We+ze,lt+Ee,Fe,wt,Fe+ze,wt+Ee,O.COLOR_BUFFER_BIT,O.NEAREST):wr?O.copyTexSubImage3D(Be,we,Fe,wt,fn+ki,We,lt,ze,Ee):O.copyTexSubImage2D(Be,we,Fe,wt,We,lt,ze,Ee);ye.bindFramebuffer(O.READ_FRAMEBUFFER,null),ye.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else wr?R.isDataTexture||R.isData3DTexture?O.texSubImage3D(Be,we,Fe,wt,fn,ze,Ee,Ie,Wt,zn,qt.data):z.isCompressedArrayTexture?O.compressedTexSubImage3D(Be,we,Fe,wt,fn,ze,Ee,Ie,Wt,qt.data):O.texSubImage3D(Be,we,Fe,wt,fn,ze,Ee,Ie,Wt,zn,qt):R.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,we,Fe,wt,ze,Ee,Wt,zn,qt.data):R.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,we,Fe,wt,qt.width,qt.height,Wt,qt.data):O.texSubImage2D(O.TEXTURE_2D,we,Fe,wt,ze,Ee,Wt,zn,qt);ye.pixelStorei(O.UNPACK_ROW_LENGTH,Yn),ye.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Nt),ye.pixelStorei(O.UNPACK_SKIP_PIXELS,Er),ye.pixelStorei(O.UNPACK_SKIP_ROWS,On),ye.pixelStorei(O.UNPACK_SKIP_IMAGES,qc),we===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&O.generateMipmap(Be),ye.unbindTexture()},this.initRenderTarget=function(R){qe.get(R).__webglFramebuffer===void 0&&je.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?je.setTextureCube(R,0):R.isData3DTexture?je.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?je.setTexture2DArray(R,0):je.setTexture2D(R,0),ye.unbindTexture()},this.resetState=function(){X=0,B=0,ee=null,ye.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=St._getDrawingBufferColorSpace(e),t.unpackColorSpace=St._getUnpackColorSpace()}};var Yp=class{constructor(){this.encoder=new TextEncoder,this._pieces=[],this._parts=[]}append_buffer(e){this.flush(),this._parts.push(e)}append(e){this._pieces.push(e)}flush(){if(this._pieces.length>0){let e=new Uint8Array(this._pieces);this._parts.push(e),this._pieces=[]}}toArrayBuffer(){let e=[];for(let t of this._parts)e.push(t);return P2(e).buffer}};function P2(n){let e=0;for(let s of n)e+=s.byteLength;let t=new Uint8Array(e),i=0;for(let s of n){let r=new Uint8Array(s.buffer,s.byteOffset,s.byteLength);t.set(r,i),i+=s.byteLength}return t}function Jp(n){return new $p(n).unpack()}function jp(n){let e=new Zp,t=e.pack(n);return t instanceof Promise?t.then(()=>e.getBuffer()):e.getBuffer()}var $p=class{constructor(e){this.index=0,this.dataBuffer=e,this.dataView=new Uint8Array(this.dataBuffer),this.length=this.dataBuffer.byteLength}unpack(){let e=this.unpack_uint8();if(e<128)return e;if((e^224)<32)return(e^224)-32;let t;if((t=e^160)<=15)return this.unpack_raw(t);if((t=e^176)<=15)return this.unpack_string(t);if((t=e^144)<=15)return this.unpack_array(t);if((t=e^128)<=15)return this.unpack_map(t);switch(e){case 192:return null;case 193:return;case 194:return!1;case 195:return!0;case 202:return this.unpack_float();case 203:return this.unpack_double();case 204:return this.unpack_uint8();case 205:return this.unpack_uint16();case 206:return this.unpack_uint32();case 207:return this.unpack_uint64();case 208:return this.unpack_int8();case 209:return this.unpack_int16();case 210:return this.unpack_int32();case 211:return this.unpack_int64();case 212:return;case 213:return;case 214:return;case 215:return;case 216:return t=this.unpack_uint16(),this.unpack_string(t);case 217:return t=this.unpack_uint32(),this.unpack_string(t);case 218:return t=this.unpack_uint16(),this.unpack_raw(t);case 219:return t=this.unpack_uint32(),this.unpack_raw(t);case 220:return t=this.unpack_uint16(),this.unpack_array(t);case 221:return t=this.unpack_uint32(),this.unpack_array(t);case 222:return t=this.unpack_uint16(),this.unpack_map(t);case 223:return t=this.unpack_uint32(),this.unpack_map(t)}}unpack_uint8(){let e=this.dataView[this.index]&255;return this.index++,e}unpack_uint16(){let e=this.read(2),t=(e[0]&255)*256+(e[1]&255);return this.index+=2,t}unpack_uint32(){let e=this.read(4),t=((e[0]*256+e[1])*256+e[2])*256+e[3];return this.index+=4,t}unpack_uint64(){let e=this.read(8),t=((((((e[0]*256+e[1])*256+e[2])*256+e[3])*256+e[4])*256+e[5])*256+e[6])*256+e[7];return this.index+=8,t}unpack_int8(){let e=this.unpack_uint8();return e<128?e:e-256}unpack_int16(){let e=this.unpack_uint16();return e<32768?e:e-65536}unpack_int32(){let e=this.unpack_uint32();return e<2**31?e:e-2**32}unpack_int64(){let e=this.unpack_uint64();return e<2**63?e:e-2**64}unpack_raw(e){if(this.length<this.index+e)throw new Error(`BinaryPackFailure: index is out of range ${this.index} ${e} ${this.length}`);let t=this.dataBuffer.slice(this.index,this.index+e);return this.index+=e,t}unpack_string(e){let t=this.read(e),i=0,s="",r,o;for(;i<e;)r=t[i],r<160?(o=r,i++):(r^192)<32?(o=(r&31)<<6|t[i+1]&63,i+=2):(r^224)<16?(o=(r&15)<<12|(t[i+1]&63)<<6|t[i+2]&63,i+=3):(o=(r&7)<<18|(t[i+1]&63)<<12|(t[i+2]&63)<<6|t[i+3]&63,i+=4),s+=String.fromCodePoint(o);return this.index+=e,s}unpack_array(e){let t=new Array(e);for(let i=0;i<e;i++)t[i]=this.unpack();return t}unpack_map(e){let t={};for(let i=0;i<e;i++){let s=this.unpack();t[s]=this.unpack()}return t}unpack_float(){let e=this.unpack_uint32(),t=e>>31,i=(e>>23&255)-127,s=e&8388607|8388608;return(t===0?1:-1)*s*2**(i-23)}unpack_double(){let e=this.unpack_uint32(),t=this.unpack_uint32(),i=e>>31,s=(e>>20&2047)-1023,o=(e&1048575|1048576)*2**(s-20)+t*2**(s-52);return(i===0?1:-1)*o}read(e){let t=this.index;if(t+e<=this.length)return this.dataView.subarray(t,t+e);throw new Error("BinaryPackFailure: read index out of range")}},Zp=class{getBuffer(){return this._bufferBuilder.toArrayBuffer()}pack(e){if(typeof e=="string")this.pack_string(e);else if(typeof e=="number")Math.floor(e)===e?this.pack_integer(e):this.pack_double(e);else if(typeof e=="boolean")e===!0?this._bufferBuilder.append(195):e===!1&&this._bufferBuilder.append(194);else if(e===void 0)this._bufferBuilder.append(192);else if(typeof e=="object")if(e===null)this._bufferBuilder.append(192);else{let t=e.constructor;if(e instanceof Array){let i=this.pack_array(e);if(i instanceof Promise)return i.then(()=>this._bufferBuilder.flush())}else if(e instanceof ArrayBuffer)this.pack_bin(new Uint8Array(e));else if("BYTES_PER_ELEMENT"in e){let i=e;this.pack_bin(new Uint8Array(i.buffer,i.byteOffset,i.byteLength))}else if(e instanceof Date)this.pack_string(e.toString());else{if(e instanceof Blob)return e.arrayBuffer().then(i=>{this.pack_bin(new Uint8Array(i)),this._bufferBuilder.flush()});if(t==Object||t.toString().startsWith("class")){let i=this.pack_object(e);if(i instanceof Promise)return i.then(()=>this._bufferBuilder.flush())}else throw new Error(`Type "${t.toString()}" not yet supported`)}}else throw new Error(`Type "${typeof e}" not yet supported`);this._bufferBuilder.flush()}pack_bin(e){let t=e.length;if(t<=15)this.pack_uint8(160+t);else if(t<=65535)this._bufferBuilder.append(218),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(219),this.pack_uint32(t);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(e)}pack_string(e){let t=this._textEncoder.encode(e),i=t.length;if(i<=15)this.pack_uint8(176+i);else if(i<=65535)this._bufferBuilder.append(216),this.pack_uint16(i);else if(i<=4294967295)this._bufferBuilder.append(217),this.pack_uint32(i);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(t)}pack_array(e){let t=e.length;if(t<=15)this.pack_uint8(144+t);else if(t<=65535)this._bufferBuilder.append(220),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(221),this.pack_uint32(t);else throw new Error("Invalid length");let i=s=>{if(s<t){let r=this.pack(e[s]);return r instanceof Promise?r.then(()=>i(s+1)):i(s+1)}};return i(0)}pack_integer(e){if(e>=-32&&e<=127)this._bufferBuilder.append(e&255);else if(e>=0&&e<=255)this._bufferBuilder.append(204),this.pack_uint8(e);else if(e>=-128&&e<=127)this._bufferBuilder.append(208),this.pack_int8(e);else if(e>=0&&e<=65535)this._bufferBuilder.append(205),this.pack_uint16(e);else if(e>=-32768&&e<=32767)this._bufferBuilder.append(209),this.pack_int16(e);else if(e>=0&&e<=4294967295)this._bufferBuilder.append(206),this.pack_uint32(e);else if(e>=-2147483648&&e<=2147483647)this._bufferBuilder.append(210),this.pack_int32(e);else if(e>=-9223372036854776e3&&e<=9223372036854776e3)this._bufferBuilder.append(211),this.pack_int64(e);else if(e>=0&&e<=18446744073709552e3)this._bufferBuilder.append(207),this.pack_uint64(e);else throw new Error("Invalid integer")}pack_double(e){let t=0;e<0&&(t=1,e=-e);let i=Math.floor(Math.log(e)/Math.LN2),s=e/2**i-1,r=Math.floor(s*2**52),o=2**32,a=t<<31|i+1023<<20|r/o&1048575,l=r%o;this._bufferBuilder.append(203),this.pack_int32(a),this.pack_int32(l)}pack_object(e){let t=Object.keys(e),i=t.length;if(i<=15)this.pack_uint8(128+i);else if(i<=65535)this._bufferBuilder.append(222),this.pack_uint16(i);else if(i<=4294967295)this._bufferBuilder.append(223),this.pack_uint32(i);else throw new Error("Invalid length");let s=r=>{if(r<t.length){let o=t[r];if(e.hasOwnProperty(o)){this.pack(o);let a=this.pack(e[o]);if(a instanceof Promise)return a.then(()=>s(r+1))}return s(r+1)}};return s(0)}pack_uint8(e){this._bufferBuilder.append(e)}pack_uint16(e){this._bufferBuilder.append(e>>8),this._bufferBuilder.append(e&255)}pack_uint32(e){let t=e&4294967295;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255)}pack_uint64(e){let t=e/4294967296,i=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((i&4278190080)>>>24),this._bufferBuilder.append((i&16711680)>>>16),this._bufferBuilder.append((i&65280)>>>8),this._bufferBuilder.append(i&255)}pack_int8(e){this._bufferBuilder.append(e&255)}pack_int16(e){this._bufferBuilder.append((e&65280)>>8),this._bufferBuilder.append(e&255)}pack_int32(e){this._bufferBuilder.append(e>>>24&255),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255)}pack_int64(e){let t=Math.floor(e/4294967296),i=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((i&4278190080)>>>24),this._bufferBuilder.append((i&16711680)>>>16),this._bufferBuilder.append((i&65280)>>>8),this._bufferBuilder.append(i&255)}constructor(){this._bufferBuilder=new Yp,this._textEncoder=new TextEncoder}};var Pv=!0,Iv=!0;function sa(n,e,t){let i=n.match(e);return i&&i.length>=t&&parseFloat(i[t],10)}function ds(n,e,t){if(!n.RTCPeerConnection)return;if(!Object.getOwnPropertyDescriptor(EventTarget.prototype,"addEventListener").writable){Jl("Unable to polyfill events");return}let s=n.RTCPeerConnection.prototype,r=s.addEventListener;s.addEventListener=function(a,l){if(a!==e)return r.apply(this,arguments);let c=h=>{let f=t(h);f&&(l.handleEvent?l.handleEvent(f):l(f))};return this._eventMap=this._eventMap||{},this._eventMap[e]||(this._eventMap[e]=new Map),this._eventMap[e].set(l,c),r.apply(this,[a,c])};let o=s.removeEventListener;s.removeEventListener=function(a,l){if(a!==e||!this._eventMap||!this._eventMap[e])return o.apply(this,arguments);if(!this._eventMap[e].has(l))return o.apply(this,arguments);let c=this._eventMap[e].get(l);return this._eventMap[e].delete(l),this._eventMap[e].size===0&&delete this._eventMap[e],Object.keys(this._eventMap).length===0&&delete this._eventMap,o.apply(this,[a,c])},Object.defineProperty(s,"on"+e,{get(){return this["_on"+e]},set(a){this["_on"+e]&&(this.removeEventListener(e,this["_on"+e]),delete this["_on"+e]),a&&this.addEventListener(e,this["_on"+e]=a)},enumerable:!0,configurable:!0})}function Dv(n){return typeof n!="boolean"?new Error("Argument type: "+typeof n+". Please use a boolean."):(Pv=n,n?"adapter.js logging disabled":"adapter.js logging enabled")}function Lv(n){return typeof n!="boolean"?new Error("Argument type: "+typeof n+". Please use a boolean."):(Iv=!n,"adapter.js deprecation warnings "+(n?"disabled":"enabled"))}function Jl(){if(typeof window=="object"){if(Pv)return;typeof console<"u"&&typeof console.log=="function"&&console.log.apply(console,arguments)}}function ra(n,e){Iv&&console.warn(n+" is deprecated, please use "+e+" instead.")}function Nv(n){let e={browser:null,version:null};if(typeof n>"u"||!n.navigator||!n.navigator.userAgent)return e.browser="Not a browser.",e;let{navigator:t}=n;if(t.userAgentData&&t.userAgentData.brands){let i=t.userAgentData.brands.find(s=>s.brand==="Chromium");if(i){let s=parseInt(i.version,10);if(s>=90)return{browser:"chrome",version:s}}}if(t.mozGetUserMedia)e.browser="firefox",e.version=parseInt(sa(t.userAgent,/Firefox\/(\d+)\./,1));else if(t.webkitGetUserMedia||n.isSecureContext===!1&&n.webkitRTCPeerConnection)e.browser="chrome",e.version=parseInt(sa(t.userAgent,/Chrom(e|ium)\/(\d+)\./,2))||null;else if(n.RTCPeerConnection&&t.userAgent.match(/AppleWebKit\/(\d+)\./))e.browser="safari",e.version=parseInt(sa(t.userAgent,/AppleWebKit\/(\d+)\./,1)),e.supportsUnifiedPlan=n.RTCRtpTransceiver&&"currentDirection"in n.RTCRtpTransceiver.prototype,e._safariVersion=sa(t.userAgent,/Version\/(\d+(\.?\d+))/,1);else return e.browser="Not a supported browser.",e;return e}function Cv(n){return Object.prototype.toString.call(n)==="[object Object]"}function Qp(n){return Cv(n)?Object.keys(n).reduce(function(e,t){let i=Cv(n[t]),s=i?Qp(n[t]):n[t],r=i&&!Object.keys(s).length;return s===void 0||r?e:Object.assign(e,{[t]:s})},{}):n}function Kp(n,e,t){!e||t.has(e.id)||(t.set(e.id,e),Object.keys(e).forEach(i=>{i.endsWith("Id")?Kp(n,n.get(e[i]),t):i.endsWith("Ids")&&e[i].forEach(s=>{Kp(n,n.get(s),t)})}))}function em(n,e,t){let i=t?"outbound-rtp":"inbound-rtp",s=new Map;if(e===null)return s;let r=[];return n.forEach(o=>{o.type==="track"&&o.trackIdentifier===e.id&&r.push(o)}),r.forEach(o=>{n.forEach(a=>{a.type===i&&a.trackId===o.id&&Kp(n,a,s)})}),s}var sf={};Yc(sf,{fixNegotiationNeeded:()=>om,shimAddTrackRemoveTrack:()=>rm,shimAddTrackRemoveTrackWithNative:()=>zv,shimGetSendersWithDtmf:()=>im,shimGetUserMedia:()=>tf,shimMediaStream:()=>tm,shimOnTrack:()=>nm,shimPeerConnection:()=>nf,shimSenderReceiverGetStats:()=>sm});var Uv=Jl;function tf(n,e){if(e.version>=64)return;let t=n&&n.navigator;if(!t.mediaDevices)return;let i=function(a){if(typeof a!="object"||a.mandatory||a.optional)return a;let l={};return Object.keys(a).forEach(c=>{if(c==="require"||c==="advanced"||c==="mediaSource")return;let h=typeof a[c]=="object"?a[c]:{ideal:a[c]};h.exact!==void 0&&typeof h.exact=="number"&&(h.min=h.max=h.exact);let f=function(u,d){return u?u+d.charAt(0).toUpperCase()+d.slice(1):d==="deviceId"?"sourceId":d};if(h.ideal!==void 0){l.optional=l.optional||[];let u={};typeof h.ideal=="number"?(u[f("min",c)]=h.ideal,l.optional.push(u),u={},u[f("max",c)]=h.ideal,l.optional.push(u)):(u[f("",c)]=h.ideal,l.optional.push(u))}h.exact!==void 0&&typeof h.exact!="number"?(l.mandatory=l.mandatory||{},l.mandatory[f("",c)]=h.exact):["min","max"].forEach(u=>{h[u]!==void 0&&(l.mandatory=l.mandatory||{},l.mandatory[f(u,c)]=h[u])})}),a.advanced&&(l.optional=(l.optional||[]).concat(a.advanced)),l},s=function(a,l){if(e.version>=61)return l(a);if(a=JSON.parse(JSON.stringify(a)),a&&typeof a.audio=="object"){let c=function(h,f,u){f in h&&!(u in h)&&(h[u]=h[f],delete h[f])};a=JSON.parse(JSON.stringify(a)),c(a.audio,"autoGainControl","googAutoGainControl"),c(a.audio,"noiseSuppression","googNoiseSuppression"),a.audio=i(a.audio)}if(a&&typeof a.video=="object"){let c=a.video.facingMode;c=c&&(typeof c=="object"?c:{ideal:c});let h=e.version<66;if(c&&(c.exact==="user"||c.exact==="environment"||c.ideal==="user"||c.ideal==="environment")&&!(t.mediaDevices.getSupportedConstraints&&t.mediaDevices.getSupportedConstraints().facingMode&&!h)){delete a.video.facingMode;let f;if(c.exact==="environment"||c.ideal==="environment"?f=["back","rear"]:(c.exact==="user"||c.ideal==="user")&&(f=["front"]),f)return t.mediaDevices.enumerateDevices().then(u=>{u=u.filter(m=>m.kind==="videoinput");let d=u.find(m=>f.some(y=>m.label.toLowerCase().includes(y)));return!d&&u.length&&f.includes("back")&&(d=u[u.length-1]),d&&(a.video.deviceId=c.exact?{exact:d.deviceId}:{ideal:d.deviceId}),a.video=i(a.video),Uv("chrome: "+JSON.stringify(a)),l(a)})}a.video=i(a.video)}return Uv("chrome: "+JSON.stringify(a)),l(a)},r=function(a){return e.version>=64?a:{name:{PermissionDeniedError:"NotAllowedError",PermissionDismissedError:"NotAllowedError",InvalidStateError:"NotAllowedError",DevicesNotFoundError:"NotFoundError",ConstraintNotSatisfiedError:"OverconstrainedError",TrackStartError:"NotReadableError",MediaDeviceFailedDueToShutdown:"NotAllowedError",MediaDeviceKillSwitchOn:"NotAllowedError",TabCaptureError:"AbortError",ScreenCaptureError:"AbortError",DeviceCaptureError:"AbortError"}[a.name]||a.name,message:a.message,constraint:a.constraint||a.constraintName,toString(){return this.name+(this.message&&": ")+this.message}}},o=function(a,l,c){s(a,h=>{t.webkitGetUserMedia(h,l,f=>{c&&c(r(f))})})};if(t.getUserMedia=o.bind(t),t.mediaDevices.getUserMedia){let a=t.mediaDevices.getUserMedia.bind(t.mediaDevices);t.mediaDevices.getUserMedia=function(l){return s(l,c=>a(c).then(h=>{if(c.audio&&!h.getAudioTracks().length||c.video&&!h.getVideoTracks().length)throw h.getTracks().forEach(f=>{f.stop()}),new DOMException("","NotFoundError");return h},h=>Promise.reject(r(h))))}}}function tm(n){n.MediaStream=n.MediaStream||n.webkitMediaStream}function nm(n,e){if(!(e.version>102))if(typeof n=="object"&&n.RTCPeerConnection&&!("ontrack"in n.RTCPeerConnection.prototype)){Object.defineProperty(n.RTCPeerConnection.prototype,"ontrack",{get(){return this._ontrack},set(i){this._ontrack&&this.removeEventListener("track",this._ontrack),this.addEventListener("track",this._ontrack=i)},enumerable:!0,configurable:!0});let t=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){return this._ontrackpoly||(this._ontrackpoly=s=>{s.stream.addEventListener("addtrack",r=>{let o;n.RTCPeerConnection.prototype.getReceivers?o=this.getReceivers().find(l=>l.track&&l.track.id===r.track.id):o={track:r.track};let a=new Event("track");a.track=r.track,a.receiver=o,a.transceiver={receiver:o},a.streams=[s.stream],this.dispatchEvent(a)}),s.stream.getTracks().forEach(r=>{let o;n.RTCPeerConnection.prototype.getReceivers?o=this.getReceivers().find(l=>l.track&&l.track.id===r.id):o={track:r};let a=new Event("track");a.track=r,a.receiver=o,a.transceiver={receiver:o},a.streams=[s.stream],this.dispatchEvent(a)})},this.addEventListener("addstream",this._ontrackpoly)),t.apply(this,arguments)}}else ds(n,"track",t=>(t.transceiver||Object.defineProperty(t,"transceiver",{value:{receiver:t.receiver}}),t))}function im(n){if(typeof n=="object"&&n.RTCPeerConnection&&!("getSenders"in n.RTCPeerConnection.prototype)&&"createDTMFSender"in n.RTCPeerConnection.prototype){let e=function(s,r){return{track:r,get dtmf(){return this._dtmf===void 0&&(r.kind==="audio"?this._dtmf=s.createDTMFSender(r):this._dtmf=null),this._dtmf},_pc:s}};if(!n.RTCPeerConnection.prototype.getSenders){n.RTCPeerConnection.prototype.getSenders=function(){return this._senders=this._senders||[],this._senders.slice()};let s=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addTrack=function(a,l){let c=s.apply(this,arguments);return c||(c=e(this,a),this._senders.push(c)),c};let r=n.RTCPeerConnection.prototype.removeTrack;n.RTCPeerConnection.prototype.removeTrack=function(a){r.apply(this,arguments);let l=this._senders.indexOf(a);l!==-1&&this._senders.splice(l,1)}}let t=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(r){this._senders=this._senders||[],t.apply(this,[r]),r.getTracks().forEach(o=>{this._senders.push(e(this,o))})};let i=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(r){this._senders=this._senders||[],i.apply(this,[r]),r.getTracks().forEach(o=>{let a=this._senders.find(l=>l.track===o);a&&this._senders.splice(this._senders.indexOf(a),1)})}}else if(typeof n=="object"&&n.RTCPeerConnection&&"getSenders"in n.RTCPeerConnection.prototype&&"createDTMFSender"in n.RTCPeerConnection.prototype&&n.RTCRtpSender&&!("dtmf"in n.RTCRtpSender.prototype)){let e=n.RTCPeerConnection.prototype.getSenders;n.RTCPeerConnection.prototype.getSenders=function(){let i=e.apply(this,[]);return i.forEach(s=>s._pc=this),i},Object.defineProperty(n.RTCRtpSender.prototype,"dtmf",{get(){return this._dtmf===void 0&&(this.track.kind==="audio"?this._dtmf=this._pc.createDTMFSender(this.track):this._dtmf=null),this._dtmf}})}}function sm(n,e){if(e.version>=67||!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender&&n.RTCRtpReceiver))return;if(!("getStats"in n.RTCRtpSender.prototype)){let i=n.RTCPeerConnection.prototype.getSenders;i&&(n.RTCPeerConnection.prototype.getSenders=function(){let o=i.apply(this,[]);return o.forEach(a=>a._pc=this),o});let s=n.RTCPeerConnection.prototype.addTrack;s&&(n.RTCPeerConnection.prototype.addTrack=function(){let o=s.apply(this,arguments);return o._pc=this,o}),n.RTCRtpSender.prototype.getStats=function(){let o=this;return this._pc.getStats().then(a=>em(a,o.track,!0))}}if(!("getStats"in n.RTCRtpReceiver.prototype)){let i=n.RTCPeerConnection.prototype.getReceivers;i&&(n.RTCPeerConnection.prototype.getReceivers=function(){let r=i.apply(this,[]);return r.forEach(o=>o._pc=this),r}),ds(n,"track",s=>(s.receiver._pc=s.srcElement,s)),n.RTCRtpReceiver.prototype.getStats=function(){let r=this;return this._pc.getStats().then(o=>em(o,r.track,!1))}}if(!("getStats"in n.RTCRtpSender.prototype&&"getStats"in n.RTCRtpReceiver.prototype))return;let t=n.RTCPeerConnection.prototype.getStats;n.RTCPeerConnection.prototype.getStats=function(){if(arguments.length>0&&arguments[0]instanceof n.MediaStreamTrack){let s=arguments[0],r,o,a;return this.getSenders().forEach(l=>{l.track===s&&(r?a=!0:r=l)}),this.getReceivers().forEach(l=>(l.track===s&&(o?a=!0:o=l),l.track===s)),a||r&&o?Promise.reject(new DOMException("There are more than one sender or receiver for the track.","InvalidAccessError")):r?r.getStats():o?o.getStats():Promise.reject(new DOMException("There is no sender or receiver for the track.","InvalidAccessError"))}return t.apply(this,arguments)}}function zv(n){n.RTCPeerConnection.prototype.getLocalStreams=function(){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},Object.keys(this._shimmedLocalStreams).map(o=>this._shimmedLocalStreams[o][0])};let e=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addTrack=function(o,a){if(!a)return e.apply(this,arguments);this._shimmedLocalStreams=this._shimmedLocalStreams||{};let l=e.apply(this,arguments);return this._shimmedLocalStreams[a.id]?this._shimmedLocalStreams[a.id].indexOf(l)===-1&&this._shimmedLocalStreams[a.id].push(l):this._shimmedLocalStreams[a.id]=[a,l],l};let t=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(o){this._shimmedLocalStreams=this._shimmedLocalStreams||{},o.getTracks().forEach(c=>{if(this.getSenders().find(f=>f.track===c))throw new DOMException("Track already exists.","InvalidAccessError")});let a=this.getSenders();t.apply(this,arguments);let l=this.getSenders().filter(c=>a.indexOf(c)===-1);this._shimmedLocalStreams[o.id]=[o].concat(l)};let i=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(o){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},delete this._shimmedLocalStreams[o.id],i.apply(this,arguments)};let s=n.RTCPeerConnection.prototype.removeTrack;n.RTCPeerConnection.prototype.removeTrack=function(o){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},o&&Object.keys(this._shimmedLocalStreams).forEach(a=>{let l=this._shimmedLocalStreams[a].indexOf(o);l!==-1&&this._shimmedLocalStreams[a].splice(l,1),this._shimmedLocalStreams[a].length===1&&delete this._shimmedLocalStreams[a]}),s.apply(this,arguments)}}function rm(n,e){if(!n.RTCPeerConnection)return;if(n.RTCPeerConnection.prototype.addTrack&&e.version>=65)return zv(n);let t=n.RTCPeerConnection.prototype.getLocalStreams;n.RTCPeerConnection.prototype.getLocalStreams=function(){let h=t.apply(this);return this._reverseStreams=this._reverseStreams||{},h.map(f=>this._reverseStreams[f.id])};let i=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(h){if(this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},h.getTracks().forEach(f=>{if(this.getSenders().find(d=>d.track===f))throw new DOMException("Track already exists.","InvalidAccessError")}),!this._reverseStreams[h.id]){let f=new n.MediaStream(h.getTracks());this._streams[h.id]=f,this._reverseStreams[f.id]=h,h=f}i.apply(this,[h])};let s=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(h){this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},s.apply(this,[this._streams[h.id]||h]),delete this._reverseStreams[this._streams[h.id]?this._streams[h.id].id:h.id],delete this._streams[h.id]},n.RTCPeerConnection.prototype.addTrack=function(h,f){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");let u=[].slice.call(arguments,1);if(u.length!==1||!u[0].getTracks().find(y=>y===h))throw new DOMException("The adapter.js addTrack polyfill only supports a single  stream which is associated with the specified track.","NotSupportedError");if(this.getSenders().find(y=>y.track===h))throw new DOMException("Track already exists.","InvalidAccessError");this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{};let m=this._streams[f.id];if(m)m.addTrack(h),Promise.resolve().then(()=>{this.dispatchEvent(new Event("negotiationneeded"))});else{let y=new n.MediaStream([h]);this._streams[f.id]=y,this._reverseStreams[y.id]=f,this.addStream(y)}return this.getSenders().find(y=>y.track===h)};function r(c,h){let f=h.sdp;return Object.keys(c._reverseStreams||[]).forEach(u=>{let d=c._reverseStreams[u],m=c._streams[d.id];f=f.replace(new RegExp(m.id,"g"),d.id)}),new RTCSessionDescription({type:h.type,sdp:f})}function o(c,h){let f=h.sdp;return Object.keys(c._reverseStreams||[]).forEach(u=>{let d=c._reverseStreams[u],m=c._streams[d.id];f=f.replace(new RegExp(d.id,"g"),m.id)}),new RTCSessionDescription({type:h.type,sdp:f})}["createOffer","createAnswer"].forEach(function(c){let h=n.RTCPeerConnection.prototype[c],f={[c](){let u=arguments;return arguments.length&&typeof arguments[0]=="function"?h.apply(this,[m=>{let y=r(this,m);u[0].apply(null,[y])},m=>{u[1]&&u[1].apply(null,m)},arguments[2]]):h.apply(this,arguments).then(m=>r(this,m))}};n.RTCPeerConnection.prototype[c]=f[c]});let a=n.RTCPeerConnection.prototype.setLocalDescription;n.RTCPeerConnection.prototype.setLocalDescription=function(){return!arguments.length||!arguments[0].type?a.apply(this,arguments):(arguments[0]=o(this,arguments[0]),a.apply(this,arguments))};let l=Object.getOwnPropertyDescriptor(n.RTCPeerConnection.prototype,"localDescription");Object.defineProperty(n.RTCPeerConnection.prototype,"localDescription",{get(){let c=l.get.apply(this);return c.type===""?c:r(this,c)}}),n.RTCPeerConnection.prototype.removeTrack=function(h){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");if(!h._pc)throw new DOMException("Argument 1 of RTCPeerConnection.removeTrack does not implement interface RTCRtpSender.","TypeError");if(!(h._pc===this))throw new DOMException("Sender was not created by this connection.","InvalidAccessError");this._streams=this._streams||{};let u;Object.keys(this._streams).forEach(d=>{this._streams[d].getTracks().find(y=>h.track===y)&&(u=this._streams[d])}),u&&(u.getTracks().length===1?this.removeStream(this._reverseStreams[u.id]):u.removeTrack(h.track),this.dispatchEvent(new Event("negotiationneeded")))}}function nf(n,e){!n.RTCPeerConnection&&n.webkitRTCPeerConnection&&(n.RTCPeerConnection=n.webkitRTCPeerConnection),n.RTCPeerConnection&&e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){let i=n.RTCPeerConnection.prototype[t],s={[t](){return arguments[0]=new(t==="addIceCandidate"?n.RTCIceCandidate:n.RTCSessionDescription)(arguments[0]),i.apply(this,arguments)}};n.RTCPeerConnection.prototype[t]=s[t]})}function om(n,e){e.version>102||ds(n,"negotiationneeded",t=>{let i=t.target;if(!((e.version<72||i.getConfiguration&&i.getConfiguration().sdpSemantics==="plan-b")&&i.signalingState!=="stable"))return t})}var af={};Yc(af,{shimAddTransceiver:()=>dm,shimCreateAnswer:()=>gm,shimCreateOffer:()=>mm,shimGetDisplayMedia:()=>Ov,shimGetParameters:()=>pm,shimGetStats:()=>lm,shimGetUserMedia:()=>rf,shimOnTrack:()=>am,shimPeerConnection:()=>of,shimRTCDataChannel:()=>fm,shimReceiverGetStats:()=>hm,shimRemoveStream:()=>um,shimSenderGetStats:()=>cm});function rf(n,e){let t=n&&n.navigator;if(!t.mediaDevices)return;let i=n&&n.MediaStreamTrack;if(t.getUserMedia=function(s,r,o){ra("navigator.getUserMedia","navigator.mediaDevices.getUserMedia"),t.mediaDevices.getUserMedia(s).then(r,o)},!(e.version>55&&"autoGainControl"in t.mediaDevices.getSupportedConstraints())){let s=function(o,a,l){a in o&&!(l in o)&&(o[l]=o[a],delete o[a])},r=t.mediaDevices.getUserMedia.bind(t.mediaDevices);if(t.mediaDevices.getUserMedia=function(o){return typeof o=="object"&&typeof o.audio=="object"&&(o=JSON.parse(JSON.stringify(o)),s(o.audio,"autoGainControl","mozAutoGainControl"),s(o.audio,"noiseSuppression","mozNoiseSuppression")),r(o)},i&&i.prototype.getSettings){let o=i.prototype.getSettings;i.prototype.getSettings=function(){let a=o.apply(this,arguments);return s(a,"mozAutoGainControl","autoGainControl"),s(a,"mozNoiseSuppression","noiseSuppression"),a}}if(i&&i.prototype.applyConstraints){let o=i.prototype.applyConstraints;i.prototype.applyConstraints=function(a){return this.kind==="audio"&&typeof a=="object"&&(a=JSON.parse(JSON.stringify(a)),s(a,"autoGainControl","mozAutoGainControl"),s(a,"noiseSuppression","mozNoiseSuppression")),o.apply(this,[a])}}}}function Ov(n,e){n.navigator.mediaDevices&&(n.navigator.mediaDevices&&"getDisplayMedia"in n.navigator.mediaDevices||(n.navigator.mediaDevices.getDisplayMedia=function(i){if(!(i&&i.video)){let s=new DOMException("getDisplayMedia without video constraints is undefined");return s.name="NotFoundError",s.code=8,Promise.reject(s)}return i.video===!0?i.video={mediaSource:e}:i.video.mediaSource=e,n.navigator.mediaDevices.getUserMedia(i)}))}function am(n){typeof n=="object"&&n.RTCTrackEvent&&"receiver"in n.RTCTrackEvent.prototype&&!("transceiver"in n.RTCTrackEvent.prototype)&&Object.defineProperty(n.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function of(n,e){typeof n!="object"||!(n.RTCPeerConnection||n.mozRTCPeerConnection)||(!n.RTCPeerConnection&&n.mozRTCPeerConnection&&(n.RTCPeerConnection=n.mozRTCPeerConnection),e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){let i=n.RTCPeerConnection.prototype[t],s={[t](){return arguments[0]=new(t==="addIceCandidate"?n.RTCIceCandidate:n.RTCSessionDescription)(arguments[0]),i.apply(this,arguments)}};n.RTCPeerConnection.prototype[t]=s[t]}))}function lm(n,e){if(typeof n!="object"||!(n.RTCPeerConnection||n.mozRTCPeerConnection)||e.version>=151)return;let t={inboundrtp:"inbound-rtp",outboundrtp:"outbound-rtp",candidatepair:"candidate-pair",localcandidate:"local-candidate",remotecandidate:"remote-candidate"},i=n.RTCPeerConnection.prototype.getStats;n.RTCPeerConnection.prototype.getStats=function(){let[r,o,a]=arguments;return this.signalingState==="closed"?Promise.resolve(new Map):i.apply(this,[r||null]).then(l=>{if(e.version<53&&!o)try{l.forEach(c=>{c.type=t[c.type]||c.type})}catch(c){if(c.name!=="TypeError")throw c;l.forEach((h,f)=>{l.set(f,Object.assign({},h,{type:t[h.type]||h.type}))})}return l}).then(o,a)}}function cm(n){if(!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender)||n.RTCRtpSender&&"getStats"in n.RTCRtpSender.prototype)return;let e=n.RTCPeerConnection.prototype.getSenders;e&&(n.RTCPeerConnection.prototype.getSenders=function(){let s=e.apply(this,[]);return s.forEach(r=>r._pc=this),s});let t=n.RTCPeerConnection.prototype.addTrack;t&&(n.RTCPeerConnection.prototype.addTrack=function(){let s=t.apply(this,arguments);return s._pc=this,s}),n.RTCRtpSender.prototype.getStats=function(){return this.track?this._pc.getStats(this.track):Promise.resolve(new Map)}}function hm(n){if(!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender)||n.RTCRtpSender&&"getStats"in n.RTCRtpReceiver.prototype)return;let e=n.RTCPeerConnection.prototype.getReceivers;e&&(n.RTCPeerConnection.prototype.getReceivers=function(){let i=e.apply(this,[]);return i.forEach(s=>s._pc=this),i}),ds(n,"track",t=>(t.receiver._pc=t.srcElement,t)),n.RTCRtpReceiver.prototype.getStats=function(){return this._pc.getStats(this.track)}}function um(n){!n.RTCPeerConnection||"removeStream"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.removeStream=function(t){ra("removeStream","removeTrack"),this.getSenders().forEach(i=>{i.track&&t.getTracks().includes(i.track)&&this.removeTrack(i)})})}function fm(n){n.DataChannel&&!n.RTCDataChannel&&(n.RTCDataChannel=n.DataChannel)}function dm(n,e){if(!(typeof n=="object"&&n.RTCPeerConnection)||e.version>=110)return;let t=n.RTCPeerConnection.prototype.addTransceiver;t&&(n.RTCPeerConnection.prototype.addTransceiver=function(){this.setParametersPromises=[];let s=arguments[1]&&arguments[1].sendEncodings;s===void 0&&(s=[]),s=[...s];let r=s.length>0;r&&s.forEach(a=>{if("rid"in a&&!/^[a-z0-9]{0,16}$/i.test(a.rid))throw new TypeError("Invalid RID value provided.");if("scaleResolutionDownBy"in a&&!(parseFloat(a.scaleResolutionDownBy)>=1))throw new RangeError("scale_resolution_down_by must be >= 1.0");if("maxFramerate"in a&&!(parseFloat(a.maxFramerate)>=0))throw new RangeError("max_framerate must be >= 0.0")});let o=t.apply(this,arguments);if(r){let{sender:a}=o,l=a.getParameters();(!("encodings"in l)||l.encodings.length===1&&Object.keys(l.encodings[0]).length===0)&&(l.encodings=s,a.sendEncodings=s,this.setParametersPromises.push(a.setParameters(l).then(()=>{delete a.sendEncodings}).catch(()=>{delete a.sendEncodings})))}return o})}function pm(n,e){if(!(typeof n=="object"&&n.RTCRtpSender)||e.version>=110)return;let t=n.RTCRtpSender.prototype.getParameters;t&&(n.RTCRtpSender.prototype.getParameters=function(){let s=t.apply(this,arguments);return"encodings"in s||(s.encodings=[].concat(this.sendEncodings||[{}])),s})}function mm(n,e){if(!(typeof n=="object"&&n.RTCPeerConnection)||e.version>=110)return;let t=n.RTCPeerConnection.prototype.createOffer;n.RTCPeerConnection.prototype.createOffer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}function gm(n,e){if(!(typeof n=="object"&&n.RTCPeerConnection)||e.version>=110)return;let t=n.RTCPeerConnection.prototype.createAnswer;n.RTCPeerConnection.prototype.createAnswer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}var lf={};Yc(lf,{shimAudioContext:()=>Tm,shimCallbacksAPI:()=>ym,shimConstraints:()=>Fv,shimCreateOfferLegacy:()=>bm,shimGetUserMedia:()=>_m,shimLocalStreamsAPI:()=>xm,shimRTCIceServerUrls:()=>Mm,shimRemoteStreamsAPI:()=>vm,shimTrackEventTransceiver:()=>Sm});function xm(n){if(!(typeof n!="object"||!n.RTCPeerConnection)){if("getLocalStreams"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.getLocalStreams=function(){return this._localStreams||(this._localStreams=[]),this._localStreams}),!("addStream"in n.RTCPeerConnection.prototype)){let e=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addStream=function(i){this._localStreams||(this._localStreams=[]),this._localStreams.includes(i)||this._localStreams.push(i),i.getAudioTracks().forEach(s=>e.call(this,s,i)),i.getVideoTracks().forEach(s=>e.call(this,s,i))},n.RTCPeerConnection.prototype.addTrack=function(i,...s){return s&&s.forEach(r=>{this._localStreams?this._localStreams.includes(r)||this._localStreams.push(r):this._localStreams=[r]}),e.apply(this,arguments)}}"removeStream"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.removeStream=function(t){this._localStreams||(this._localStreams=[]);let i=this._localStreams.indexOf(t);if(i===-1)return;this._localStreams.splice(i,1);let s=t.getTracks();this.getSenders().forEach(r=>{s.includes(r.track)&&this.removeTrack(r)})})}}function vm(n){if(!(typeof n!="object"||!n.RTCPeerConnection)&&("getRemoteStreams"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.getRemoteStreams=function(){return this._remoteStreams?this._remoteStreams:[]}),!("onaddstream"in n.RTCPeerConnection.prototype))){Object.defineProperty(n.RTCPeerConnection.prototype,"onaddstream",{get(){return this._onaddstream},set(t){this._onaddstream&&(this.removeEventListener("addstream",this._onaddstream),this.removeEventListener("track",this._onaddstreampoly)),this.addEventListener("addstream",this._onaddstream=t),this.addEventListener("track",this._onaddstreampoly=i=>{i.streams.forEach(s=>{if(this._remoteStreams||(this._remoteStreams=[]),this._remoteStreams.includes(s))return;this._remoteStreams.push(s);let r=new Event("addstream");r.stream=s,this.dispatchEvent(r)})})}});let e=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){let i=this;return this._onaddstreampoly||this.addEventListener("track",this._onaddstreampoly=function(s){s.streams.forEach(r=>{if(i._remoteStreams||(i._remoteStreams=[]),i._remoteStreams.indexOf(r)>=0)return;i._remoteStreams.push(r);let o=new Event("addstream");o.stream=r,i.dispatchEvent(o)})}),e.apply(i,arguments)}}}function ym(n){if(typeof n!="object"||!n.RTCPeerConnection)return;let e=n.RTCPeerConnection.prototype,t=e.createOffer,i=e.createAnswer,s=e.setLocalDescription,r=e.setRemoteDescription,o=e.addIceCandidate;e.createOffer=function(c,h){let f=arguments.length>=2?arguments[2]:arguments[0],u=t.apply(this,[f]);return h?(u.then(c,h),Promise.resolve()):u},e.createAnswer=function(c,h){let f=arguments.length>=2?arguments[2]:arguments[0],u=i.apply(this,[f]);return h?(u.then(c,h),Promise.resolve()):u};let a=function(l,c,h){let f=s.apply(this,[l]);return h?(f.then(c,h),Promise.resolve()):f};e.setLocalDescription=a,a=function(l,c,h){let f=r.apply(this,[l]);return h?(f.then(c,h),Promise.resolve()):f},e.setRemoteDescription=a,a=function(l,c,h){let f=o.apply(this,[l]);return h?(f.then(c,h),Promise.resolve()):f},e.addIceCandidate=a}function _m(n){let e=n&&n.navigator;if(e.mediaDevices&&e.mediaDevices.getUserMedia){let t=e.mediaDevices,i=t.getUserMedia.bind(t);e.mediaDevices.getUserMedia=s=>i(Fv(s))}!e.getUserMedia&&e.mediaDevices&&e.mediaDevices.getUserMedia&&(e.getUserMedia=function(i,s,r){e.mediaDevices.getUserMedia(i).then(s,r)}.bind(e))}function Fv(n){return n&&n.video!==void 0?Object.assign({},n,{video:Qp(n.video)}):n}function Mm(n){if(!n.RTCPeerConnection)return;let e=n.RTCPeerConnection;n.RTCPeerConnection=function(i,s){if(i&&i.iceServers){let r=[];for(let o=0;o<i.iceServers.length;o++){let a=i.iceServers[o];a.urls===void 0&&a.url?(ra("RTCIceServer.url","RTCIceServer.urls"),a=JSON.parse(JSON.stringify(a)),a.urls=a.url,delete a.url,r.push(a)):r.push(i.iceServers[o])}i.iceServers=r}return new e(i,s)},n.RTCPeerConnection.prototype=e.prototype,"generateCertificate"in e&&Object.defineProperty(n.RTCPeerConnection,"generateCertificate",{get(){return e.generateCertificate}})}function Sm(n){typeof n=="object"&&n.RTCTrackEvent&&"receiver"in n.RTCTrackEvent.prototype&&!("transceiver"in n.RTCTrackEvent.prototype)&&Object.defineProperty(n.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function bm(n){let e=n.RTCPeerConnection.prototype.createOffer;n.RTCPeerConnection.prototype.createOffer=function(i){if(i){typeof i.offerToReceiveAudio<"u"&&(i.offerToReceiveAudio=!!i.offerToReceiveAudio);let s=this.getTransceivers().find(o=>o.receiver.track.kind==="audio");i.offerToReceiveAudio===!1&&s?s.direction==="sendrecv"?s.setDirection?s.setDirection("sendonly"):s.direction="sendonly":s.direction==="recvonly"&&(s.setDirection?s.setDirection("inactive"):s.direction="inactive"):i.offerToReceiveAudio===!0&&!s&&this.addTransceiver("audio",{direction:"recvonly"}),typeof i.offerToReceiveVideo<"u"&&(i.offerToReceiveVideo=!!i.offerToReceiveVideo);let r=this.getTransceivers().find(o=>o.receiver.track.kind==="video");i.offerToReceiveVideo===!1&&r?r.direction==="sendrecv"?r.setDirection?r.setDirection("sendonly"):r.direction="sendonly":r.direction==="recvonly"&&(r.setDirection?r.setDirection("inactive"):r.direction="inactive"):i.offerToReceiveVideo===!0&&!r&&this.addTransceiver("video",{direction:"recvonly"})}return e.apply(this,arguments)}}function Tm(n){typeof n!="object"||n.AudioContext||(n.AudioContext=n.webkitAudioContext)}var Rm={};Yc(Rm,{removeExtmapAllowMixed:()=>uf,shimAddIceCandidateNullOrEmpty:()=>ec,shimConnectionState:()=>hf,shimMaxMessageSize:()=>Kl,shimParameterlessSetLocalDescription:()=>tc,shimRTCIceCandidate:()=>jl,shimRTCIceCandidateRelayProtocol:()=>cf,shimSendThrowTypeError:()=>Ql});var oa=Mg(wm());function jl(n){if(!n.RTCIceCandidate||n.RTCIceCandidate&&"foundation"in n.RTCIceCandidate.prototype)return;let e=n.RTCIceCandidate;n.RTCIceCandidate=function(i){if(typeof i=="object"&&i.candidate&&i.candidate.indexOf("a=")===0&&(i=JSON.parse(JSON.stringify(i)),i.candidate=i.candidate.substring(2)),i.candidate&&i.candidate.length){let s=new e(i),r=oa.default.parseCandidate(i.candidate);for(let o in r)o in s||Object.defineProperty(s,o,{value:r[o]});return s.toJSON=function(){return{candidate:s.candidate,sdpMid:s.sdpMid,sdpMLineIndex:s.sdpMLineIndex,usernameFragment:s.usernameFragment}},s}return new e(i)},n.RTCIceCandidate.prototype=e.prototype,ds(n,"icecandidate",t=>(t.candidate&&Object.defineProperty(t,"candidate",{value:new n.RTCIceCandidate(t.candidate),writable:"false"}),t))}function cf(n){!n.RTCIceCandidate||n.RTCIceCandidate&&"relayProtocol"in n.RTCIceCandidate.prototype||ds(n,"icecandidate",e=>{if(e.candidate){let t=oa.default.parseCandidate(e.candidate.candidate);t.type==="relay"&&(e.candidate.relayProtocol={0:"tls",1:"tcp",2:"udp"}[t.priority>>24])}return e})}function Kl(n,e){if(!n.RTCPeerConnection||e.browser==="chrome"&&e.version>102||e.browser==="firefox"&&e.version>=113)return;"sctp"in n.RTCPeerConnection.prototype||Object.defineProperty(n.RTCPeerConnection.prototype,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp}});let t=function(a){if(!a||!a.sdp)return!1;let l=oa.default.splitSections(a.sdp);return l.shift(),l.some(c=>{let h=oa.default.parseMLine(c);return h&&h.kind==="application"&&h.protocol.indexOf("SCTP")!==-1})},i=function(a){let l=a.sdp.match(/mozilla...THIS_IS_SDPARTA-(\d+)/);if(l===null||l.length<2)return-1;let c=parseInt(l[1],10);return c!==c?-1:c},s=function(a){let l=65536;return e.browser==="firefox"&&(e.version<57?a===-1?l=16384:l=2147483637:e.version<60?l=e.version===57?65535:65536:l=2147483637),l},r=function(a,l){let c=65536;e.browser==="firefox"&&e.version===57&&(c=65535);let h=oa.default.matchPrefix(a.sdp,"a=max-message-size:");return h.length>0?c=parseInt(h[0].substring(19),10):e.browser==="firefox"&&l!==-1&&(c=2147483637),c},o=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){if(this._sctp=null,e.browser==="chrome"&&e.version>=76){let{sdpSemantics:l}=this.getConfiguration();l==="plan-b"&&Object.defineProperty(this,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp},enumerable:!0,configurable:!0})}if(t(arguments[0])){let l=i(arguments[0]),c=s(l),h=r(arguments[0],l),f;c===0&&h===0?f=Number.POSITIVE_INFINITY:c===0||h===0?f=Math.max(c,h):f=Math.min(c,h);let u={};Object.defineProperty(u,"maxMessageSize",{get(){return f}}),this._sctp=u}return o.apply(this,arguments)}}function Ql(n,e){if(!(n.RTCPeerConnection&&"createDataChannel"in n.RTCPeerConnection.prototype)||e.browser==="chrome"&&e.version>=149||e.browser==="firefox"&&e.version>60)return;function t(s,r){let o=s.send;s.send=function(){let l=arguments[0],c=l.length||l.size||l.byteLength;if(s.readyState==="open"&&r.sctp&&c>r.sctp.maxMessageSize)throw new TypeError("Message too large (can send a maximum of "+r.sctp.maxMessageSize+" bytes)");return o.apply(s,arguments)}}let i=n.RTCPeerConnection.prototype.createDataChannel;n.RTCPeerConnection.prototype.createDataChannel=function(){let r=i.apply(this,arguments);return t(r,this),r},ds(n,"datachannel",s=>(t(s.channel,s.target),s))}function hf(n){if(!n.RTCPeerConnection||"connectionState"in n.RTCPeerConnection.prototype)return;let e=n.RTCPeerConnection.prototype;Object.defineProperty(e,"connectionState",{get(){return{completed:"connected",checking:"connecting"}[this.iceConnectionState]||this.iceConnectionState},enumerable:!0,configurable:!0}),Object.defineProperty(e,"onconnectionstatechange",{get(){return this._onconnectionstatechange||null},set(t){this._onconnectionstatechange&&(this.removeEventListener("connectionstatechange",this._onconnectionstatechange),delete this._onconnectionstatechange),t&&this.addEventListener("connectionstatechange",this._onconnectionstatechange=t)},enumerable:!0,configurable:!0}),["setLocalDescription","setRemoteDescription"].forEach(t=>{let i=e[t];e[t]=function(){return this._connectionstatechangepoly||(this._connectionstatechangepoly=s=>{let r=s.target;if(r._lastConnectionState!==r.connectionState){r._lastConnectionState=r.connectionState;let o=new Event("connectionstatechange",s);r.dispatchEvent(o)}return s},this.addEventListener("iceconnectionstatechange",this._connectionstatechangepoly)),i.apply(this,arguments)}})}function uf(n,e){if(!n.RTCPeerConnection||e.browser==="chrome"&&e.version>=71||e.browser==="safari"&&e._safariVersion>=13.1)return;let t=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(s){if(s&&s.sdp&&s.sdp.indexOf(`
a=extmap-allow-mixed`)!==-1){let r=s.sdp.split(`
`).filter(o=>o.trim()!=="a=extmap-allow-mixed").join(`
`);n.RTCSessionDescription&&s instanceof n.RTCSessionDescription?arguments[0]=new n.RTCSessionDescription({type:s.type,sdp:r}):s.sdp=r}return t.apply(this,arguments)}}function ec(n,e){if(!(n.RTCPeerConnection&&n.RTCPeerConnection.prototype))return;let t=n.RTCPeerConnection.prototype.addIceCandidate;!t||t.length===0||(n.RTCPeerConnection.prototype.addIceCandidate=function(){return arguments[0]?(e.browser==="chrome"&&e.version<78||e.browser==="firefox"&&e.version<68||e.browser==="safari")&&arguments[0]&&arguments[0].candidate===""?Promise.resolve():t.apply(this,arguments):(arguments[1]&&arguments[1].apply(null),Promise.resolve())})}function tc(n,e){if(!(n.RTCPeerConnection&&n.RTCPeerConnection.prototype))return;let t=n.RTCPeerConnection.prototype.setLocalDescription;!t||t.length===0||(n.RTCPeerConnection.prototype.setLocalDescription=function(){let s=arguments[0]||{};if(typeof s!="object"||s.type&&s.sdp)return t.apply(this,arguments);if(s={type:s.type,sdp:s.sdp},!s.type)switch(this.signalingState){case"stable":case"have-local-offer":case"have-remote-pranswer":s.type="offer";break;default:s.type="answer";break}return s.sdp||s.type!=="offer"&&s.type!=="answer"?t.apply(this,[s]):(s.type==="offer"?this.createOffer:this.createAnswer).apply(this).then(o=>t.apply(this,[o]))})}var I2=Mg(wm());function Bv({window:n}={},e={shimChrome:!0,shimFirefox:!0,shimSafari:!0}){let t=Jl,i=Nv(n),s={browserDetails:i,commonShim:Rm,extractVersion:sa,disableLog:Dv,disableWarnings:Lv,sdp:I2};switch(i.browser){case"chrome":if(!sf||!nf||!e.shimChrome)return t("Chrome shim is not included in this adapter release."),s;if(i.version===null)return t("Chrome shim can not determine version, not shimming."),s;t("adapter.js shimming chrome."),s.browserShim=sf,ec(n,i),tc(n,i),tf(n,i),tm(n,i),nf(n,i),nm(n,i),rm(n,i),im(n,i),sm(n,i),om(n,i),jl(n,i),cf(n,i),hf(n,i),Kl(n,i),Ql(n,i),uf(n,i);break;case"firefox":if(!af||!of||!e.shimFirefox)return t("Firefox shim is not included in this adapter release."),s;t("adapter.js shimming firefox."),s.browserShim=af,ec(n,i),tc(n,i),rf(n,i),of(n,i),lm(n,i),am(n,i),um(n,i),cm(n,i),hm(n,i),fm(n,i),dm(n,i),pm(n,i),mm(n,i),gm(n,i),jl(n,i),hf(n,i),Kl(n,i),Ql(n,i);break;case"safari":if(!lf||!e.shimSafari)return t("Safari shim is not included in this adapter release."),s;t("adapter.js shimming safari."),s.browserShim=lf,ec(n,i),tc(n,i),Mm(n,i),bm(n,i),ym(n,i),xm(n,i),vm(n,i),Sm(n,i),_m(n,i),Tm(n,i),jl(n,i),cf(n,i),Kl(n,i),Ql(n,i),uf(n,i);break;default:t("Unsupported browser!");break}return s}var D2=Bv({window:typeof window>"u"?void 0:window}),Am=D2;function $r(n,e,t,i){Object.defineProperty(n,e,{get:t,set:i,enumerable:!0,configurable:!0})}var df=class{constructor(){this.chunkedMTU=16300,this._dataCount=1,this.chunk=e=>{let t=[],i=e.byteLength,s=Math.ceil(i/this.chunkedMTU),r=0,o=0;for(;o<i;){let a=Math.min(i,o+this.chunkedMTU),l=e.slice(o,a),c={__peerData:this._dataCount,n:r,data:l,total:s};t.push(c),o=a,r++}return this._dataCount++,t}}};function L2(n){let e=0;for(let s of n)e+=s.byteLength;let t=new Uint8Array(e),i=0;for(let s of n)t.set(s,i),i+=s.byteLength;return t}var Cm=Am.default||Am,nc=new class{isWebRTCSupported(){return typeof RTCPeerConnection<"u"}isBrowserSupported(){let n=this.getBrowser(),e=this.getVersion();return this.supportedBrowsers.includes(n)?n==="chrome"?e>=this.minChromeVersion:n==="firefox"?e>=this.minFirefoxVersion:n==="safari"?!this.isIOS&&e>=this.minSafariVersion:!1:!1}getBrowser(){return Cm.browserDetails.browser}getVersion(){return Cm.browserDetails.version||0}isUnifiedPlanSupported(){let n=this.getBrowser(),e=Cm.browserDetails.version||0;if(n==="chrome"&&e<this.minChromeVersion)return!1;if(n==="firefox"&&e>=this.minFirefoxVersion)return!0;if(!window.RTCRtpTransceiver||!("currentDirection"in RTCRtpTransceiver.prototype))return!1;let t,i=!1;try{t=new RTCPeerConnection,t.addTransceiver("audio"),i=!0}catch{}finally{t&&t.close()}return i}toString(){return`Supports:
    browser:${this.getBrowser()}
    version:${this.getVersion()}
    isIOS:${this.isIOS}
    isWebRTCSupported:${this.isWebRTCSupported()}
    isBrowserSupported:${this.isBrowserSupported()}
    isUnifiedPlanSupported:${this.isUnifiedPlanSupported()}`}constructor(){this.isIOS=typeof navigator<"u"?["iPad","iPhone","iPod"].includes(navigator.platform):!1,this.supportedBrowsers=["firefox","chrome","safari"],this.minFirefoxVersion=59,this.minChromeVersion=72,this.minSafariVersion=605}},N2=n=>!n||/^[A-Za-z0-9]+(?:[ _-][A-Za-z0-9]+)*$/.test(n),Hv=()=>Math.random().toString(36).slice(2),kv={iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:["turn:eu-0.turn.peerjs.com:3478","turn:us-0.turn.peerjs.com:3478"],username:"peerjs",credential:"peerjsp"}],sdpSemantics:"unified-plan"},Pm=class extends df{noop(){}blobToArrayBuffer(e,t){let i=new FileReader;return i.onload=function(s){s.target&&t(s.target.result)},i.readAsArrayBuffer(e),i}binaryStringToArrayBuffer(e){let t=new Uint8Array(e.length);for(let i=0;i<e.length;i++)t[i]=e.charCodeAt(i)&255;return t.buffer}isSecure(){return location.protocol==="https:"}constructor(...e){super(...e),this.CLOUD_HOST="0.peerjs.com",this.CLOUD_PORT=443,this.chunkedBrowsers={Chrome:1,chrome:1},this.defaultConfig=kv,this.browser=nc.getBrowser(),this.browserVersion=nc.getVersion(),this.pack=jp,this.unpack=Jp,this.supports=(function(){let t={browser:nc.isBrowserSupported(),webRTC:nc.isWebRTCSupported(),audioVideo:!1,data:!1,binaryBlob:!1,reliable:!1};if(!t.webRTC)return t;let i;try{i=new RTCPeerConnection(kv),t.audioVideo=!0;let s;try{s=i.createDataChannel("_PEERJSTEST",{ordered:!0}),t.data=!0,t.reliable=!!s.ordered;try{s.binaryType="blob",t.binaryBlob=!nc.isIOS}catch{}}catch{}finally{s&&s.close()}}catch{}finally{i&&i.close()}return t})(),this.validateId=N2,this.randomToken=Hv}},oi=new Pm,U2="PeerJS: ";var Im=class{get logLevel(){return this._logLevel}set logLevel(e){this._logLevel=e}log(...e){this._logLevel>=3&&this._print(3,...e)}warn(...e){this._logLevel>=2&&this._print(2,...e)}error(...e){this._logLevel>=1&&this._print(1,...e)}setLogFunction(e){this._print=e}_print(e,...t){let i=[U2,...t];for(let s in i)i[s]instanceof Error&&(i[s]="("+i[s].name+") "+i[s].message);e>=3?console.log(...i):e>=2?console.warn("WARNING",...i):e>=1&&console.error("ERROR",...i)}constructor(){this._logLevel=0}},ke=new Im,Gm={},z2=Object.prototype.hasOwnProperty,Kn="~";function oc(){}Object.create&&(oc.prototype=Object.create(null),new oc().__proto__||(Kn=!1));function O2(n,e,t){this.fn=n,this.context=e,this.once=t||!1}function Gv(n,e,t,i,s){if(typeof t!="function")throw new TypeError("The listener must be a function");var r=new O2(t,i||n,s),o=Kn?Kn+e:e;return n._events[o]?n._events[o].fn?n._events[o]=[n._events[o],r]:n._events[o].push(r):(n._events[o]=r,n._eventsCount++),n}function ff(n,e){--n._eventsCount===0?n._events=new oc:delete n._events[e]}function Vn(){this._events=new oc,this._eventsCount=0}Vn.prototype.eventNames=function(){var e=[],t,i;if(this._eventsCount===0)return e;for(i in t=this._events)z2.call(t,i)&&e.push(Kn?i.slice(1):i);return Object.getOwnPropertySymbols?e.concat(Object.getOwnPropertySymbols(t)):e};Vn.prototype.listeners=function(e){var t=Kn?Kn+e:e,i=this._events[t];if(!i)return[];if(i.fn)return[i.fn];for(var s=0,r=i.length,o=new Array(r);s<r;s++)o[s]=i[s].fn;return o};Vn.prototype.listenerCount=function(e){var t=Kn?Kn+e:e,i=this._events[t];return i?i.fn?1:i.length:0};Vn.prototype.emit=function(e,t,i,s,r,o){var a=Kn?Kn+e:e;if(!this._events[a])return!1;var l=this._events[a],c=arguments.length,h,f;if(l.fn){switch(l.once&&this.removeListener(e,l.fn,void 0,!0),c){case 1:return l.fn.call(l.context),!0;case 2:return l.fn.call(l.context,t),!0;case 3:return l.fn.call(l.context,t,i),!0;case 4:return l.fn.call(l.context,t,i,s),!0;case 5:return l.fn.call(l.context,t,i,s,r),!0;case 6:return l.fn.call(l.context,t,i,s,r,o),!0}for(f=1,h=new Array(c-1);f<c;f++)h[f-1]=arguments[f];l.fn.apply(l.context,h)}else{var u=l.length,d;for(f=0;f<u;f++)switch(l[f].once&&this.removeListener(e,l[f].fn,void 0,!0),c){case 1:l[f].fn.call(l[f].context);break;case 2:l[f].fn.call(l[f].context,t);break;case 3:l[f].fn.call(l[f].context,t,i);break;case 4:l[f].fn.call(l[f].context,t,i,s);break;default:if(!h)for(d=1,h=new Array(c-1);d<c;d++)h[d-1]=arguments[d];l[f].fn.apply(l[f].context,h)}}return!0};Vn.prototype.on=function(e,t,i){return Gv(this,e,t,i,!1)};Vn.prototype.once=function(e,t,i){return Gv(this,e,t,i,!0)};Vn.prototype.removeListener=function(e,t,i,s){var r=Kn?Kn+e:e;if(!this._events[r])return this;if(!t)return ff(this,r),this;var o=this._events[r];if(o.fn)o.fn===t&&(!s||o.once)&&(!i||o.context===i)&&ff(this,r);else{for(var a=0,l=[],c=o.length;a<c;a++)(o[a].fn!==t||s&&!o[a].once||i&&o[a].context!==i)&&l.push(o[a]);l.length?this._events[r]=l.length===1?l[0]:l:ff(this,r)}return this};Vn.prototype.removeAllListeners=function(e){var t;return e?(t=Kn?Kn+e:e,this._events[t]&&ff(this,t)):(this._events=new oc,this._eventsCount=0),this};Vn.prototype.off=Vn.prototype.removeListener;Vn.prototype.addListener=Vn.prototype.on;Vn.prefixed=Kn;Vn.EventEmitter=Vn;Gm=Vn;var Zr={};$r(Zr,"ConnectionType",()=>lr);$r(Zr,"PeerErrorType",()=>mn);$r(Zr,"BaseConnectionErrorType",()=>Dm);$r(Zr,"DataConnectionErrorType",()=>Vm);$r(Zr,"SerializationType",()=>yf);$r(Zr,"SocketEventType",()=>ar);$r(Zr,"ServerMessageType",()=>Gn);var lr=(function(n){return n.Data="data",n.Media="media",n})({}),mn=(function(n){return n.BrowserIncompatible="browser-incompatible",n.Disconnected="disconnected",n.InvalidID="invalid-id",n.InvalidKey="invalid-key",n.Network="network",n.PeerUnavailable="peer-unavailable",n.SslUnavailable="ssl-unavailable",n.ServerError="server-error",n.SocketError="socket-error",n.SocketClosed="socket-closed",n.UnavailableID="unavailable-id",n.WebRTC="webrtc",n})({}),Dm=(function(n){return n.NegotiationFailed="negotiation-failed",n.ConnectionClosed="connection-closed",n})({}),Vm=(function(n){return n.NotOpenYet="not-open-yet",n.MessageToBig="message-too-big",n})({}),yf=(function(n){return n.Binary="binary",n.BinaryUTF8="binary-utf8",n.JSON="json",n.None="raw",n})({}),ar=(function(n){return n.Message="message",n.Disconnected="disconnected",n.Error="error",n.Close="close",n})({}),Gn=(function(n){return n.Heartbeat="HEARTBEAT",n.Candidate="CANDIDATE",n.Offer="OFFER",n.Answer="ANSWER",n.Open="OPEN",n.Error="ERROR",n.IdTaken="ID-TAKEN",n.InvalidKey="INVALID-KEY",n.Leave="LEAVE",n.Expire="EXPIRE",n})({}),Vv="1.5.5",Lm=class extends Gm.EventEmitter{constructor(e,t,i,s,r,o=5e3){super(),this.pingInterval=o,this._disconnected=!0,this._messagesQueue=[];let a=e?"wss://":"ws://";this._baseUrl=a+t+":"+i+s+"peerjs?key="+r}start(e,t){this._id=e;let i=`${this._baseUrl}&id=${e}&token=${t}`;this._socket||!this._disconnected||(this._socket=new WebSocket(i+"&version="+Vv),this._disconnected=!1,this._socket.onmessage=s=>{let r;try{r=JSON.parse(s.data),ke.log("Server message received:",r)}catch{ke.log("Invalid server message",s.data);return}this.emit(ar.Message,r)},this._socket.onclose=s=>{this._disconnected||(ke.log("Socket closed.",s),this._cleanup(),this._disconnected=!0,this.emit(ar.Disconnected))},this._socket.onopen=()=>{this._disconnected||(this._sendQueuedMessages(),ke.log("Socket open"),this._scheduleHeartbeat())})}_scheduleHeartbeat(){this._wsPingTimer=setTimeout(()=>{this._sendHeartbeat()},this.pingInterval)}_sendHeartbeat(){if(!this._wsOpen()){ke.log("Cannot send heartbeat, because socket closed");return}let e=JSON.stringify({type:Gn.Heartbeat});this._socket.send(e),this._scheduleHeartbeat()}_wsOpen(){return!!this._socket&&this._socket.readyState===1}_sendQueuedMessages(){let e=[...this._messagesQueue];this._messagesQueue=[];for(let t of e)this.send(t)}send(e){if(this._disconnected)return;if(!this._id){this._messagesQueue.push(e);return}if(!e.type){this.emit(ar.Error,"Invalid message");return}if(!this._wsOpen())return;let t=JSON.stringify(e);this._socket.send(t)}close(){this._disconnected||(this._cleanup(),this._disconnected=!0)}_cleanup(){this._socket&&(this._socket.onopen=this._socket.onmessage=this._socket.onclose=null,this._socket.close(),this._socket=void 0),clearTimeout(this._wsPingTimer)}},pf=class{constructor(e){this.connection=e}startConnection(e){let t=this._startPeerConnection();if(this.connection.peerConnection=t,this.connection.type===lr.Media&&e._stream&&this._addTracksToConnection(e._stream,t),e.originator){let i=this.connection,s={ordered:!!e.reliable},r=t.createDataChannel(i.label,s);i._initializeDataChannel(r),this._makeOffer()}else this.handleSDP("OFFER",e.sdp)}_startPeerConnection(){ke.log("Creating RTCPeerConnection.");let e=new RTCPeerConnection(this.connection.provider.options.config);return this._setupListeners(e),e}_setupListeners(e){let t=this.connection.peer,i=this.connection.connectionId,s=this.connection.type,r=this.connection.provider;ke.log("Listening for ICE candidates."),e.onicecandidate=o=>{!o.candidate||!o.candidate.candidate||(ke.log(`Received ICE candidates for ${t}:`,o.candidate),r.socket.send({type:Gn.Candidate,payload:{candidate:o.candidate,type:s,connectionId:i},dst:t}))},e.oniceconnectionstatechange=()=>{switch(e.iceConnectionState){case"failed":ke.log("iceConnectionState is failed, closing connections to "+t),this.connection.emitError(Dm.NegotiationFailed,"Negotiation of connection to "+t+" failed."),this.connection.close();break;case"closed":ke.log("iceConnectionState is closed, closing connections to "+t),this.connection.emitError(Dm.ConnectionClosed,"Connection to "+t+" closed."),this.connection.close();break;case"disconnected":ke.log("iceConnectionState changed to disconnected on the connection with "+t);break;case"completed":e.onicecandidate=()=>{};break}this.connection.emit("iceStateChanged",e.iceConnectionState)},ke.log("Listening for data channel"),e.ondatachannel=o=>{ke.log("Received data channel");let a=o.channel;r.getConnection(t,i)._initializeDataChannel(a)},ke.log("Listening for remote stream"),e.ontrack=o=>{ke.log("Received remote stream");let a=o.streams[0],l=r.getConnection(t,i);if(l.type===lr.Media){let c=l;this._addStreamToMediaConnection(a,c)}}}cleanup(){ke.log("Cleaning up PeerConnection to "+this.connection.peer);let e=this.connection.peerConnection;if(!e)return;this.connection.peerConnection=null,e.onicecandidate=e.oniceconnectionstatechange=e.ondatachannel=e.ontrack=()=>{};let t=e.signalingState!=="closed",i=!1,s=this.connection.dataChannel;s&&(i=!!s.readyState&&s.readyState!=="closed"),(t||i)&&e.close()}async _makeOffer(){let e=this.connection.peerConnection,t=this.connection.provider;try{let i=await e.createOffer(this.connection.options.constraints);ke.log("Created offer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(i.sdp=this.connection.options.sdpTransform(i.sdp)||i.sdp);try{await e.setLocalDescription(i),ke.log("Set localDescription:",i,`for:${this.connection.peer}`);let s={sdp:i,type:this.connection.type,connectionId:this.connection.connectionId,metadata:this.connection.metadata};if(this.connection.type===lr.Data){let r=this.connection;s={...s,label:r.label,reliable:r.reliable,serialization:r.serialization}}t.socket.send({type:Gn.Offer,payload:s,dst:this.connection.peer})}catch(s){s!="OperationError: Failed to set local offer sdp: Called in wrong state: kHaveRemoteOffer"&&(t.emitError(mn.WebRTC,s),ke.log("Failed to setLocalDescription, ",s))}}catch(i){t.emitError(mn.WebRTC,i),ke.log("Failed to createOffer, ",i)}}async _makeAnswer(){let e=this.connection.peerConnection,t=this.connection.provider;try{let i=await e.createAnswer();ke.log("Created answer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(i.sdp=this.connection.options.sdpTransform(i.sdp)||i.sdp);try{await e.setLocalDescription(i),ke.log("Set localDescription:",i,`for:${this.connection.peer}`),t.socket.send({type:Gn.Answer,payload:{sdp:i,type:this.connection.type,connectionId:this.connection.connectionId},dst:this.connection.peer})}catch(s){t.emitError(mn.WebRTC,s),ke.log("Failed to setLocalDescription, ",s)}}catch(i){t.emitError(mn.WebRTC,i),ke.log("Failed to create answer, ",i)}}async handleSDP(e,t){t=new RTCSessionDescription(t);let i=this.connection.peerConnection,s=this.connection.provider;ke.log("Setting remote description",t);let r=this;try{await i.setRemoteDescription(t),ke.log(`Set remoteDescription:${e} for:${this.connection.peer}`),e==="OFFER"&&await r._makeAnswer()}catch(o){s.emitError(mn.WebRTC,o),ke.log("Failed to setRemoteDescription, ",o)}}async handleCandidate(e){ke.log("handleCandidate:",e);try{await this.connection.peerConnection.addIceCandidate(e),ke.log(`Added ICE candidate for:${this.connection.peer}`)}catch(t){this.connection.provider.emitError(mn.WebRTC,t),ke.log("Failed to handleCandidate, ",t)}}_addTracksToConnection(e,t){if(ke.log(`add tracks from stream ${e.id} to peer connection`),!t.addTrack)return ke.error("Your browser does't support RTCPeerConnection#addTrack. Ignored.");e.getTracks().forEach(i=>{t.addTrack(i,e)})}_addStreamToMediaConnection(e,t){ke.log(`add stream ${e.id} to media connection ${t.connectionId}`),t.addStream(e)}},mf=class extends Gm.EventEmitter{emitError(e,t){ke.error("Error:",t),this.emit("error",new Nm(`${e}`,t))}},Nm=class extends Error{constructor(e,t){typeof t=="string"?super(t):(super(),Object.assign(this,t)),this.type=e}},gf=class extends mf{get open(){return this._open}constructor(e,t,i){super(),this.peer=e,this.provider=t,this.options=i,this._open=!1,this.metadata=i.metadata}},Fm,sc=class sc extends gf{get type(){return lr.Media}get localStream(){return this._localStream}get remoteStream(){return this._remoteStream}constructor(e,t,i){super(e,t,i),this._localStream=this.options._stream,this.connectionId=this.options.connectionId||sc.ID_PREFIX+oi.randomToken(),this._negotiator=new pf(this),this._localStream&&this._negotiator.startConnection({_stream:this._localStream,originator:!0})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{ke.log(`DC#${this.connectionId} dc connection success`),this.emit("willCloseOnRemote")},this.dataChannel.onclose=()=>{ke.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}addStream(e){ke.log("Receiving stream",e),this._remoteStream=e,super.emit("stream",e)}handleMessage(e){let t=e.type,i=e.payload;switch(e.type){case Gn.Answer:this._negotiator.handleSDP(t,i.sdp),this._open=!0;break;case Gn.Candidate:this._negotiator.handleCandidate(i.candidate);break;default:ke.warn(`Unrecognized message type:${t} from peer:${this.peer}`);break}}answer(e,t={}){if(this._localStream){ke.warn("Local stream already exists on this MediaConnection. Are you answering a call twice?");return}this._localStream=e,t&&t.sdpTransform&&(this.options.sdpTransform=t.sdpTransform),this._negotiator.startConnection({...this.options._payload,_stream:e});let i=this.provider._getMessages(this.connectionId);for(let s of i)this.handleMessage(s);this._open=!0}close(){this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this._localStream=null,this._remoteStream=null,this.provider&&(this.provider._removeConnection(this),this.provider=null),this.options&&this.options._stream&&(this.options._stream=null),this.open&&(this._open=!1,super.emit("close"))}};Fm=new WeakMap,Pa(sc,Fm,sc.ID_PREFIX="mc_");var xf=sc,Um=class{constructor(e){this._options=e}_buildRequest(e){let t=this._options.secure?"https":"http",{host:i,port:s,path:r,key:o}=this._options,a=new URL(`${t}://${i}:${s}${r}${o}/${e}`);return a.searchParams.set("ts",`${Date.now()}${Math.random()}`),a.searchParams.set("version",Vv),fetch(a.href,{referrerPolicy:this._options.referrerPolicy})}async retrieveId(){try{let e=await this._buildRequest("id");if(e.status!==200)throw new Error(`Error. Status:${e.status}`);return e.text()}catch(e){ke.error("Error retrieving ID",e);let t="";throw this._options.path==="/"&&this._options.host!==oi.CLOUD_HOST&&(t=" If you passed in a `path` to your self-hosted PeerServer, you'll also need to pass in that same path when creating a new Peer."),new Error("Could not get an ID from the server."+t)}}async listAllPeers(){try{let e=await this._buildRequest("peers");if(e.status!==200){if(e.status===401){let t="";throw this._options.host===oi.CLOUD_HOST?t="It looks like you're using the cloud server. You can email team@peerjs.com to enable peer listing for your API key.":t="You need to enable `allow_discovery` on your self-hosted PeerServer to use this feature.",new Error("It doesn't look like you have permission to list peers IDs. "+t)}throw new Error(`Error. Status:${e.status}`)}return e.json()}catch(e){throw ke.error("Error retrieving list peers",e),new Error("Could not get list peers from the server."+e)}}},Bm,km,Yr=class Yr extends gf{get type(){return lr.Data}constructor(e,t,i){super(e,t,i),this.connectionId=this.options.connectionId||Yr.ID_PREFIX+Hv(),this.label=this.options.label||this.connectionId,this.reliable=!!this.options.reliable,this._negotiator=new pf(this),this._negotiator.startConnection(this.options._payload||{originator:!0,reliable:this.reliable})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{ke.log(`DC#${this.connectionId} dc connection success`),this._open=!0,this.emit("open")},this.dataChannel.onmessage=t=>{ke.log(`DC#${this.connectionId} dc onmessage:`,t.data)},this.dataChannel.onclose=()=>{ke.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}close(e){if(e?.flush){this.send({__peerData:{type:"close"}});return}this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this.provider&&(this.provider._removeConnection(this),this.provider=null),this.dataChannel&&(this.dataChannel.onopen=null,this.dataChannel.onmessage=null,this.dataChannel.onclose=null,this.dataChannel=null),this.open&&(this._open=!1,super.emit("close"))}send(e,t=!1){if(!this.open){this.emitError(Vm.NotOpenYet,"Connection is not open. You should listen for the `open` event before sending messages.");return}return this._send(e,t)}async handleMessage(e){let t=e.payload;switch(e.type){case Gn.Answer:await this._negotiator.handleSDP(e.type,t.sdp);break;case Gn.Candidate:await this._negotiator.handleCandidate(t.candidate);break;default:ke.warn("Unrecognized message type:",e.type,"from peer:",this.peer);break}}};Bm=new WeakMap,km=new WeakMap,Pa(Yr,Bm,Yr.ID_PREFIX="dc_"),Pa(Yr,km,Yr.MAX_BUFFERED_AMOUNT=8388608);var vf=Yr,ac=class extends vf{get bufferSize(){return this._bufferSize}_initializeDataChannel(e){super._initializeDataChannel(e),this.dataChannel.binaryType="arraybuffer",this.dataChannel.addEventListener("message",t=>this._handleDataMessage(t))}_bufferedSend(e){(this._buffering||!this._trySend(e))&&(this._buffer.push(e),this._bufferSize=this._buffer.length)}_trySend(e){if(!this.open)return!1;if(this.dataChannel.bufferedAmount>vf.MAX_BUFFERED_AMOUNT)return this._buffering=!0,setTimeout(()=>{this._buffering=!1,this._tryBuffer()},50),!1;try{this.dataChannel.send(e)}catch(t){return ke.error(`DC#:${this.connectionId} Error when sending:`,t),this._buffering=!0,this.close(),!1}return!0}_tryBuffer(){if(!this.open||this._buffer.length===0)return;let e=this._buffer[0];this._trySend(e)&&(this._buffer.shift(),this._bufferSize=this._buffer.length,this._tryBuffer())}close(e){if(e?.flush){this.send({__peerData:{type:"close"}});return}this._buffer=[],this._bufferSize=0,super.close()}constructor(...e){super(...e),this._buffer=[],this._bufferSize=0,this._buffering=!1}},ic=class extends ac{close(e){super.close(e),this._chunkedData={}}constructor(e,t,i){super(e,t,i),this.chunker=new df,this.serialization=yf.Binary,this._chunkedData={}}_handleDataMessage({data:e}){let t=Jp(e),i=t.__peerData;if(i){if(i.type==="close"){this.close();return}this._handleChunk(t);return}this.emit("data",t)}_handleChunk(e){let t=e.__peerData,i=this._chunkedData[t]||{data:[],count:0,total:e.total};if(i.data[e.n]=new Uint8Array(e.data),i.count++,this._chunkedData[t]=i,i.total===i.count){delete this._chunkedData[t];let s=L2(i.data);this._handleDataMessage({data:s})}}_send(e,t){let i=jp(e);if(i instanceof Promise)return this._send_blob(i);if(!t&&i.byteLength>this.chunker.chunkedMTU){this._sendChunks(i);return}this._bufferedSend(i)}async _send_blob(e){let t=await e;if(t.byteLength>this.chunker.chunkedMTU){this._sendChunks(t);return}this._bufferedSend(t)}_sendChunks(e){let t=this.chunker.chunk(e);ke.log(`DC#${this.connectionId} Try to send ${t.length} chunks...`);for(let i of t)this.send(i,!0)}},zm=class extends ac{_handleDataMessage({data:e}){super.emit("data",e)}_send(e,t){this._bufferedSend(e)}constructor(...e){super(...e),this.serialization=yf.None}},Om=class extends ac{_handleDataMessage({data:e}){let t=this.parse(this.decoder.decode(e)),i=t.__peerData;if(i&&i.type==="close"){this.close();return}this.emit("data",t)}_send(e,t){let i=this.encoder.encode(this.stringify(e));if(i.byteLength>=oi.chunkedMTU){this.emitError(Vm.MessageToBig,"Message too big for JSON channel");return}this._bufferedSend(i)}constructor(...e){super(...e),this.serialization=yf.JSON,this.encoder=new TextEncoder,this.decoder=new TextDecoder,this.stringify=JSON.stringify,this.parse=JSON.parse}};var Hm,rc=class rc extends mf{get id(){return this._id}get options(){return this._options}get open(){return this._open}get socket(){return this._socket}get connections(){let e=Object.create(null);for(let[t,i]of this._connections)e[t]=i;return e}get destroyed(){return this._destroyed}get disconnected(){return this._disconnected}constructor(e,t){super(),this._serializers={raw:zm,json:Om,binary:ic,"binary-utf8":ic,default:ic},this._id=null,this._lastServerId=null,this._destroyed=!1,this._disconnected=!1,this._open=!1,this._connections=new Map,this._lostMessages=new Map;let i;if(e&&e.constructor==Object?t=e:e&&(i=e.toString()),t={debug:0,host:oi.CLOUD_HOST,port:oi.CLOUD_PORT,path:"/",key:rc.DEFAULT_KEY,token:oi.randomToken(),config:oi.defaultConfig,referrerPolicy:"strict-origin-when-cross-origin",serializers:{},...t},this._options=t,this._serializers={...this._serializers,...this.options.serializers},this._options.host==="/"&&(this._options.host=window.location.hostname),this._options.path&&(this._options.path[0]!=="/"&&(this._options.path="/"+this._options.path),this._options.path[this._options.path.length-1]!=="/"&&(this._options.path+="/")),this._options.secure===void 0&&this._options.host!==oi.CLOUD_HOST?this._options.secure=oi.isSecure():this._options.host==oi.CLOUD_HOST&&(this._options.secure=!0),this._options.logFunction&&ke.setLogFunction(this._options.logFunction),ke.logLevel=this._options.debug||0,this._api=new Um(t),this._socket=this._createServerConnection(),!oi.supports.audioVideo&&!oi.supports.data){this._delayedAbort(mn.BrowserIncompatible,"The current browser does not support WebRTC");return}if(i&&!oi.validateId(i)){this._delayedAbort(mn.InvalidID,`ID "${i}" is invalid`);return}i?this._initialize(i):this._api.retrieveId().then(s=>this._initialize(s)).catch(s=>this._abort(mn.ServerError,s))}_createServerConnection(){let e=new Lm(this._options.secure,this._options.host,this._options.port,this._options.path,this._options.key,this._options.pingInterval);return e.on(ar.Message,t=>{this._handleMessage(t)}),e.on(ar.Error,t=>{this._abort(mn.SocketError,t)}),e.on(ar.Disconnected,()=>{this.disconnected||(this.emitError(mn.Network,"Lost connection to server."),this.disconnect())}),e.on(ar.Close,()=>{this.disconnected||this._abort(mn.SocketClosed,"Underlying socket is already closed.")}),e}_initialize(e){this._id=e,this.socket.start(e,this._options.token)}_handleMessage(e){let t=e.type,i=e.payload,s=e.src;switch(t){case Gn.Open:this._lastServerId=this.id,this._open=!0,this.emit("open",this.id);break;case Gn.Error:this._abort(mn.ServerError,i.msg);break;case Gn.IdTaken:this._abort(mn.UnavailableID,`ID "${this.id}" is taken`);break;case Gn.InvalidKey:this._abort(mn.InvalidKey,`API KEY "${this._options.key}" is invalid`);break;case Gn.Leave:ke.log(`Received leave message from ${s}`),this._cleanupPeer(s),this._connections.delete(s);break;case Gn.Expire:this.emitError(mn.PeerUnavailable,`Could not connect to peer ${s}`);break;case Gn.Offer:{let r=i.connectionId,o=this.getConnection(s,r);if(o&&(o.close(),ke.warn(`Offer received for existing Connection ID:${r}`)),i.type===lr.Media){let l=new xf(s,this,{connectionId:r,_payload:i,metadata:i.metadata});o=l,this._addConnection(s,o),this.emit("call",l)}else if(i.type===lr.Data){let l=new this._serializers[i.serialization](s,this,{connectionId:r,_payload:i,metadata:i.metadata,label:i.label,serialization:i.serialization,reliable:i.reliable});o=l,this._addConnection(s,o),this.emit("connection",l)}else{ke.warn(`Received malformed connection type:${i.type}`);return}let a=this._getMessages(r);for(let l of a)o.handleMessage(l);break}default:{if(!i){ke.warn(`You received a malformed message from ${s} of type ${t}`);return}let r=i.connectionId,o=this.getConnection(s,r);o&&o.peerConnection?o.handleMessage(e):r?this._storeMessage(r,e):ke.warn("You received an unrecognized message:",e);break}}}_storeMessage(e,t){this._lostMessages.has(e)||this._lostMessages.set(e,[]),this._lostMessages.get(e).push(t)}_getMessages(e){let t=this._lostMessages.get(e);return t?(this._lostMessages.delete(e),t):[]}connect(e,t={}){if(t={serialization:"default",...t},this.disconnected){ke.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect, or call reconnect on this peer if you believe its ID to still be available."),this.emitError(mn.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}let i=new this._serializers[t.serialization](e,this,t);return this._addConnection(e,i),i}call(e,t,i={}){if(this.disconnected){ke.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect."),this.emitError(mn.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}if(!t){ke.error("To call a peer, you must provide a stream from your browser's `getUserMedia`.");return}let s=new xf(e,this,{...i,_stream:t});return this._addConnection(e,s),s}_addConnection(e,t){ke.log(`add connection ${t.type}:${t.connectionId} to peerId:${e}`),this._connections.has(e)||this._connections.set(e,[]),this._connections.get(e).push(t)}_removeConnection(e){let t=this._connections.get(e.peer);if(t){let i=t.indexOf(e);i!==-1&&t.splice(i,1)}this._lostMessages.delete(e.connectionId)}getConnection(e,t){let i=this._connections.get(e);if(!i)return null;for(let s of i)if(s.connectionId===t)return s;return null}_delayedAbort(e,t){setTimeout(()=>{this._abort(e,t)},0)}_abort(e,t){ke.error("Aborting!"),this.emitError(e,t),this._lastServerId?this.disconnect():this.destroy()}destroy(){this.destroyed||(ke.log(`Destroy peer with ID:${this.id}`),this.disconnect(),this._cleanup(),this._destroyed=!0,this.emit("close"))}_cleanup(){for(let e of this._connections.keys())this._cleanupPeer(e),this._connections.delete(e);this.socket.removeAllListeners()}_cleanupPeer(e){let t=this._connections.get(e);if(t)for(let i of t)i.close()}disconnect(){if(this.disconnected)return;let e=this.id;ke.log(`Disconnect peer with ID:${e}`),this._disconnected=!0,this._open=!1,this.socket.close(),this._lastServerId=e,this._id=null,this.emit("disconnected",e)}reconnect(){if(this.disconnected&&!this.destroyed)ke.log(`Attempting reconnection to server with ID ${this._lastServerId}`),this._disconnected=!1,this._initialize(this._lastServerId);else{if(this.destroyed)throw new Error("This peer cannot reconnect to the server. It has already been destroyed.");if(!this.disconnected&&!this.open)ke.error("In a hurry? We're still trying to make the initial connection!");else throw new Error(`Peer ${this.id} cannot reconnect because it is not disconnected from the server!`)}}listAllPeers(e=t=>{}){this._api.listAllPeers().then(t=>e(t)).catch(t=>this._abort(mn.ServerError,t))}};Hm=new WeakMap,Pa(rc,Hm,rc.DEFAULT_KEY="peerjs");var lc=rc;var _={scene:null,camera:null,renderer:null,time:0,hour:10,night:0,player:null,vehicles:[],peds:[],buildingMeshes:[],money:0,crime:0,wanted:0,lostTimer:0,progress:0,mission:null,noises:[],shake:0,started:!1,paused:!1,uiOpen:!1,pointScale:{value:600},plane:null,quality:"alta",helis:[],lastSeen:null,nearRob:null};function gn(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new At;l.morphTargetsRelative=a;let c=0;for(let h=0;h<n.length;++h){let f=n[h],u=0,d=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in f.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(f.attributes[m]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in f.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[m].length!==n[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(f.morphAttributes[m]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=f.index.count;else if(f.attributes.position!==void 0)m=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(t){let h=0,f=[];for(let u=0;u<n.length;++u){let d=n[u].index;for(let m=0;m<d.count;++m)f.push(d.getX(m)+h);h+=n[u].attributes.position.count}l.setIndex(f)}for(let h in r){let f=Wv(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){let d=[];for(let y=0;y<o[h].length;++y)d.push(o[h][y][u]);let m=Wv(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}}return l}function Wv(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new tn(o,t,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let f=l/t;for(let u=0,d=h.count;u<d;u++)for(let m=0;m<t;m++){let y=h.getComponent(u,m);a.setComponent(u+f,m,y)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}function Xv(n,e=Math.PI/3){let t=n.index?n.toNonIndexed():n,i=t.attributes.position,s=i.count,r;if(i.isBufferAttribute===!0&&i.itemSize===3&&i.normalized===!1)r=i.array;else{r=new Float64Array(s*3);for(let x=0;x<s;x++)r[3*x+0]=i.getX(x),r[3*x+1]=i.getY(x),r[3*x+2]=i.getZ(x)}let o=Math.cos(e),a=(1+1e-10)*100,l=s/3,c=new Float64Array(l*3);for(let x=0;x<l;x++){let b=9*x,T=r[b+0],M=r[b+1],E=r[b+2],C=r[b+3],A=r[b+4],D=r[b+5],N=r[b+6],F=r[b+7],L=r[b+8],k=N-C,X=F-A,B=L-D,ee=T-C,H=M-A,$=E-D,Q=X*$-B*H,Se=B*ee-k*$,Ne=k*H-X*ee,Y=1/(Math.sqrt(Q*Q+Se*Se+Ne*Ne)||1);c[3*x+0]=Q*Y,c[3*x+1]=Se*Y,c[3*x+2]=Ne*Y}let h=new Int32Array(s),f=new Float64Array(s*3),u=1;for(;u<s*2;)u<<=1;let d=u-1,m=new Int32Array(u),y=0;for(let x=0;x<s;x++){let b=3*x,T=Math.trunc(r[b+0]*a),M=Math.trunc(r[b+1]*a),E=Math.trunc(r[b+2]*a),C=(Math.imul(T,73856093)^Math.imul(M,19349663)^Math.imul(E,83492791))&d;for(;;){let A=m[C];if(A===0){let N=3*y;f[N+0]=T,f[N+1]=M,f[N+2]=E,m[C]=y+1,h[x]=y++;break}let D=3*(A-1);if(f[D+0]===T&&f[D+1]===M&&f[D+2]===E){h[x]=A-1;break}C=C+1&d}}let g=new Int32Array(y+1);for(let x=0;x<s;x++)g[h[x]+1]++;for(let x=0;x<y;x++)g[x+1]+=g[x];let p=new Int32Array(s),v=g.slice(0,y);for(let x=0;x<l;x++){let b=3*x;p[v[h[b+0]]++]=x,p[v[h[b+1]]++]=x,p[v[h[b+2]]++]=x}let S=new Float32Array(s*3);for(let x=0;x<l;x++){let b=3*x,T=c[b+0],M=c[b+1],E=c[b+2];for(let C=0;C<3;C++){let A=b+C,D=h[A],N=0,F=0,L=0;for(let X=g[D],B=g[D+1];X<B;X++){let ee=3*p[X],H=c[ee+0],$=c[ee+1],Q=c[ee+2];T*H+M*$+E*Q>o&&(N+=H,F+=$,L+=Q)}let k=1/(Math.sqrt(N*N+F*F+L*L)||1);S[3*A+0]=N*k,S[3*A+1]=F*k,S[3*A+2]=L*k}}return t.setAttribute("normal",new tn(S,3,!1)),t}var tt=(n,e,t)=>n<e?e:n>t?t:n,aa=(n,e,t)=>n+(e-n)*t,ue=(n,e)=>n+Math.random()*(e-n);var ai=n=>n[Math.floor(Math.random()*n.length)];function un(n){return isFinite(n)?(n=(n+Math.PI)%(Math.PI*2),n<0&&(n+=Math.PI*2),n-Math.PI):0}function qv(n){return function(){n|=0,n=n+1831565813|0;let e=Math.imul(n^n>>>15,1|n);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Wm(n,e,t){let i=tt((t-n)/(e-n),0,1);return i*i*(3-2*i)}var on=n=>"$"+Math.floor(n).toLocaleString("en-US");var Yv=new Map;function Pt(n,e={}){let t=n+"|"+JSON.stringify(e),i=Yv.get(t);return i||(i=new Le({color:n,roughness:.75,...e}),Yv.set(t,i)),i}var qm=new Map,Sf={tex:null,k:1};function Ym(n){let e=qm.get(n);return e||(e=new $o({color:n,metalness:.4,roughness:.32,clearcoat:1,clearcoatRoughness:.04,envMap:Sf.tex,envMapIntensity:Sf.k}),qm.set(n,e)),e}function jv(n,e){Sf.tex=n,Sf.k=e;for(let t of qm.values())t.envMap=n,t.envMapIntensity=e;Jr.envMap=n,Jr.envMapIntensity=e*1.4}var Kv=new Le({color:1710618,roughness:1}),Jr=new $o({color:791580,metalness:.9,roughness:.06}),Qv=new Le({color:1381653,roughness:.95}),$v=new Le({color:13159632,metalness:1,roughness:.25}),bf=new Le({color:16777215,emissive:16774877,emissiveIntensity:.6}),hc=new Le({color:5570560,emissive:16715792,emissiveIntensity:.8}),ey=new Le({color:8912896,emissive:16719904,emissiveIntensity:3}),F2=new Le({color:13637656,roughness:.4,metalness:.3}),B2=new Le({color:5593180,roughness:.35,metalness:.9}),k2=new Le({color:15921906,roughness:.5}),Zv=new Le({color:855311,roughness:.55,metalness:.2}),Tf=new Le({color:3342336,emissive:16711680,emissiveIntensity:0}),Ef=new Le({color:51,emissive:17663,emissiveIntensity:0}),Jv=new Le({color:2236962,roughness:.9}),H2=new Ct(.07,.07,.18,10).rotateX(Math.PI/2),G2=new Ue(.16,.1,.2),$m={super:{pts:[[-2.3,.32],[-2.35,.72],[-2.12,.92],[-1.1,1],[-.45,1.17],[.3,1.15],[1.25,.8],[2.15,.6],[2.35,.44],[2.28,.32]],win:[[-.95,.88],[.95,.87],[.3,1.12],[-.45,1.14]],wind:[[.32,1.14],[1.23,.81]],rear:[[-1.08,1],[-.47,1.16]],wheelR:.36,wf:1.45,wr:-1.45,head:[2.25,.55],tail:[-2.33,.75]},wedge:{pts:[[-2.3,.32],[-2.35,.8],[-2,.95],[-.9,1.02],[-.3,1.12],[.2,1.1],[1.4,.72],[2.35,.5],[2.4,.35],[2.3,.3]],win:[[-.8,.84],[1.05,.8],[.2,1.07],[-.3,1.09]],wind:[[.22,1.11],[1.38,.73]],rear:[[-.88,1.02],[-.32,1.12]],wheelR:.37,wf:1.5,wr:-1.42,head:[2.3,.45],tail:[-2.33,.82]},gt:{pts:[[-2.35,.34],[-2.4,.75],[-2.2,.95],[-1.3,1.02],[-.6,1.22],[.25,1.22],[.95,.92],[2.25,.72],[2.42,.5],[2.35,.34]],win:[[-1.15,.9],[.8,.9],[.22,1.18],[-.58,1.19]],wind:[[.27,1.22],[.93,.93]],rear:[[-1.28,1.03],[-.62,1.22]],wheelR:.37,wf:1.5,wr:-1.5,head:[2.33,.62],tail:[-2.38,.8]},sedan:{pts:[[-2.25,.38],[-2.3,.85],[-2.1,1],[-1.35,1.05],[-.9,1.48],[.45,1.5],[1.15,1.05],[2.2,.95],[2.32,.6],[2.25,.38]],win:[[-1.25,1.08],[1.05,1.08],[.42,1.45],[-.85,1.45]],wind:[[.47,1.5],[1.13,1.06]],rear:[[-1.33,1.07],[-.92,1.48]],wheelR:.36,wf:1.4,wr:-1.4,head:[2.27,.82],tail:[-2.27,.9]},hyper:{pts:[[-2.3,.3],[-2.38,.7],[-2.2,.88],[-1.2,.98],[-.5,1.15],[.35,1.13],[1.3,.78],[2.2,.55],[2.42,.42],[2.35,.3]],win:[[-.9,.9],[1,.86],[.35,1.1],[-.5,1.12]],wind:[[.37,1.12],[1.28,.79]],rear:[[-1.18,.98],[-.52,1.14]],wheelR:.38,wf:1.5,wr:-1.5,head:[2.32,.52],tail:[-2.36,.72]},coupe:{pts:[[-2.15,.36],[-2.22,.7],[-2,.9],[-1.2,1.12],[-.35,1.3],[.3,1.28],[1,.95],[2.05,.78],[2.2,.52],[2.12,.36]],win:[[-1.05,.98],[.95,.96],[.28,1.24],[-.35,1.26]],wind:[[.32,1.28],[.98,.96]],rear:[[-1.2,1.1],[-.38,1.28]],wheelR:.36,wf:1.3,wr:-1.3,head:[2.12,.74],tail:[-2.18,.8]},muscle:{pts:[[-2.4,.38],[-2.45,.85],[-2.25,1],[-1.3,1.06],[-.55,1.36],[.25,1.36],[.95,1.02],[2.3,.95],[2.45,.62],[2.38,.38]],win:[[-1.15,1.04],[.85,1],[.22,1.32],[-.52,1.32]],wind:[[.27,1.36],[.93,1.03]],rear:[[-1.28,1.07],[-.57,1.36]],wheelR:.38,wf:1.5,wr:-1.5,head:[2.4,.84],tail:[-2.42,.9]},suv:{pts:[[-2.35,.5],[-2.4,1.15],[-2.3,1.85],[-1.9,1.92],[.4,1.94],[.95,1.4],[2.2,1.28],[2.4,.95],[2.35,.5]],win:[[-2,1.3],[.9,1.3],[.38,1.86],[-1.95,1.86]],wind:[[.42,1.92],[.95,1.42]],rear:[[-2.36,1.32],[-2.3,1.82]],wheelR:.46,wf:1.55,wr:-1.55,head:[2.37,1.12],tail:[-2.38,1.35]},pickup:{pts:[[-2.7,.55],[-2.75,1.2],[-.75,1.2],[-.7,1.9],[.55,1.92],[1.15,1.35],[2.6,1.25],[2.72,.9],[2.65,.55]],win:[[-.6,1.38],[1,1.38],[.52,1.86],[-.62,1.86]],wind:[[.57,1.93],[1.13,1.37]],rear:null,wheelR:.45,wf:1.75,wr:-1.75,head:[2.67,1.05],tail:[-2.73,1]}},jr={ferrino:{name:"Ferrino Rosso F8",profile:"super",color:13111342,maxSpeed:82,accel:21,brake:32,grip:9,steer:.5,hp:900,W:2},lambora:{name:"Lambora Toro V12",profile:"wedge",color:16106496,maxSpeed:88,accel:22,brake:34,grip:9.5,steer:.48,hp:900,W:2.05},aston:{name:"Aston Marlin DBX-11",profile:"gt",color:1006148,maxSpeed:78,accel:19,brake:30,grip:8.5,steer:.5,hp:1e3,W:1.95},tacona:{name:"Tacona 4x4",profile:"pickup",color:14278114,maxSpeed:54,accel:12,brake:24,grip:7,steer:.55,hp:1500,W:2},sedan:{name:"Sed\xE1n Caribe",profile:"sedan",color:null,maxSpeed:50,accel:11,brake:24,grip:7.5,steer:.55,hp:800,W:1.85},taxi:{name:"Taxi Tur\xEDstico",profile:"sedan",color:15909376,maxSpeed:50,accel:11,brake:24,grip:7.5,steer:.55,hp:800,W:1.85,taxi:!0},police:{name:"Patrulla",profile:"sedan",color:16054008,maxSpeed:86,accel:21,brake:34,grip:9.5,steer:.55,hp:1200,W:1.9,police:!0},policeSuv:{name:"Patrulla SWAT",profile:"suv",color:1382429,maxSpeed:78,accel:20,brake:32,grip:9,steer:.55,hp:2200,W:2.05,police:!0},veloce:{name:"Bugatta Veloce",profile:"hyper",color:1323115,maxSpeed:105,accel:26,brake:40,grip:10.5,steer:.46,hp:950,W:2.08},porsa:{name:"Porsa Carrera 9T",profile:"coupe",color:12567495,maxSpeed:87,accel:24,brake:38,grip:10.5,steer:.53,hp:900,W:1.9},mustango:{name:"Mustango GT500",profile:"muscle",color:2060241,maxSpeed:81,accel:21,brake:30,grip:7.6,steer:.5,hp:1150,W:1.98},rango:{name:"Rango Royal",profile:"suv",color:2237480,maxSpeed:62,accel:15,brake:26,grip:7.5,steer:.52,hp:1700,W:2.05},plane:{name:"Avioneta Cessa 172",plane:!0,hp:700,thrust:9.5,stall:20,maxSpeed:60},lancha:{name:"Lancha Caribe 32",boat:!0,color:16777215,maxSpeed:38,accel:9,brake:10,grip:2.2,steer:.9,hp:900,L:7.2,W:2.6,draft:.25},jetski:{name:"Moto Acu\xE1tica",boat:!0,color:16726832,maxSpeed:31,accel:13,brake:12,grip:3.2,steer:1.35,hp:400,L:3.2,W:1.2,draft:.12}};for(let n in jr){let e=jr[n];if(e.plane||e.boat)continue;let t=$m[e.profile],i=t.pts.map(s=>s[0]);e.L=Math.max(...i)-Math.min(...i),e.wheelR=t.wheelR}var V2=[2832981,9051164,14606046,1907997,5991283,3104058,10254908,3829413],Xm=new Map;function W2(n,e){let t=n+e;if(Xm.has(t))return Xm.get(t);let i=$m[n],s=new ls;s.moveTo(i.pts[0][0],i.pts[0][1]),s.splineThru(i.pts.slice(1).map(j=>new se(j[0],j[1])));let r=i.pts[i.pts.length-1][1],o=i.wheelR+.2;s.lineTo(i.wf+o,r),s.absarc(i.wf,r,o,0,Math.PI,!1),s.lineTo(i.wr+o,r),s.absarc(i.wr,r,o,0,Math.PI,!1),s.closePath();let a=.13,l=e-a*2,c=new Or(s,{depth:l,bevelEnabled:!0,bevelThickness:a,bevelSize:.09,bevelSegments:4,curveSegments:8});c.translate(0,0,-l/2),c.rotateY(-Math.PI/2);let h=i.pts.map(j=>j[0]),f=Math.max(...h),u=Math.min(...h),d=Math.min(...i.win.map(j=>j[1]))-.05,m=(j,ae)=>{let de=1;j>d&&(de-=Math.min(.2,(j-d)*.38));let le=ae>0?ae-(f-.75):u+.75-ae;return le>0&&(de-=Math.pow(Math.min(1,le/.75),2)*.14),j<.55&&(de-=(.55-j)*.06),de},y=j=>{let ae=j.attributes.position;for(let de=0;de<ae.count;de++)ae.setX(de,ae.getX(de)*m(ae.getY(de),ae.getZ(de)));return j};y(c),c.deleteAttribute("normal"),c=Xv(c,.6);let g=new ls;g.moveTo(i.win[0][0],i.win[0][1]);for(let j=1;j<i.win.length;j++)g.lineTo(i.win[j][0],i.win[j][1]);g.closePath();let p=new Or(g,{depth:e+.02,bevelEnabled:!1});p.translate(0,0,-(e+.02)/2),p.rotateY(-Math.PI/2),y(p);let v=[p],S=(j,ae)=>{let de=ae[0]-j[0],le=ae[1]-j[1],Re=Math.hypot(de,le),at=new Ue(e-.28,.03,Re).toNonIndexed(),Ge=new it().makeRotationX(-Math.atan2(le,de)),nt=de/Re,ht=-le/Re;return Ge.setPosition(0,(j[1]+ae[1])/2+nt*.1,(j[0]+ae[0])/2+ht*.1),at.applyMatrix4(Ge),y(at)};v.push(S(i.wind[0],i.wind[1])),i.rear&&v.push(S(i.rear[0],i.rear[1]));let x=gn(v.map(j=>j.index?j.toNonIndexed():j));x.computeVertexNormals();let b=(j,ae,de=.42)=>{let le=m(ae,j),Re=(e/2-.36)*le,at=j>0?1:-1,Ge=new Ue(de,.11,.14).toNonIndexed();Ge.rotateY(-at*.35),Ge.translate(Re,ae,j-at*.02);let nt=new Ue(de,.11,.14).toNonIndexed();return nt.rotateY(at*.35),nt.translate(-Re,ae,j-at*.02),gn([Ge,nt])},T=b(i.head[0],i.head[1]),M=b(i.tail[0],i.tail[1]),E=i.wheelR,C=new xl([[E*.66,-.15],[E*.93,-.16],[E*.99,-.13],[E,-.08],[E,.08],[E*.99,.13],[E*.93,.16],[E*.66,.15]].map(([j,ae])=>new se(j,ae)),26).rotateZ(Math.PI/2),A=new Ct(E*.66,E*.66,.28,20,1,!0).rotateZ(Math.PI/2),D=[];for(let j of[-1,1]){let ae=new Ii(E*.64,.025,6,22).rotateY(Math.PI/2);ae.translate(j*.135,0,0),D.push(ae);let de=new Ct(E*.14,E*.16,.06,10).rotateZ(Math.PI/2);de.translate(j*.12,0,0),D.push(de);for(let le=0;le<5;le++){let Re=new Ue(.05,E*.56,.075);Re.translate(0,E*.36,0),Re.rotateX(le*Math.PI*2/5),Re.translate(j*.12,0,0),D.push(Re)}}let N=gn([C.toNonIndexed(),A.toNonIndexed()]),F=gn(D.map(j=>j.toNonIndexed())),L=gn([N,F],!0),k=new Ct(E*.52,E*.52,.04,18).rotateZ(Math.PI/2),X=new Ue(.1,E*.42,E*.3);X.translate(0,E*.36,E*.2);let B=["super","wedge","gt","hyper","coupe","muscle"].includes(n),ee=(j,ae,de,le,Re,at)=>new Ue(j,ae,de).translate(le,Re,at).toNonIndexed(),H=i.pts[0][1],$=[ee(e*(B?.62:.5),B?.16:.24,.1,0,r+(B?.12:.3),f-.02),ee(e*.82,.16,.18,0,H+.08,u+.04)];B&&$.push(ee(e*.8,.04,.3,0,r-.02,f-.12),ee(e*.7,.08,.35,0,r,u+.2)),(n==="wedge"||n==="super"||n==="hyper")&&$.push(ee(e-.2,.05,.35,0,1.02,-2.1)),n==="muscle"&&$.push(ee(e-.3,.04,.22,0,1.1,u+.2));let Q=i.wf-i.wr-o*2-.1;for(let j of[-1,1])$.push(ee(.05,.12,Q,j*(e/2*m(r+.06,0)+.005),r+.06,(i.wf+i.wr)/2));let Se=gn($),Ne=gn([ee(.46,.12,.02,0,r+.3,f+.03),ee(.46,.12,.02,0,r+.38,u-.03)]),Y={body:c,glass:x,heads:T,tails:M,wheel:L,disc:k,caliper:X,shapeF:m,front:f,rear:u,by:r,ar:o,trim:Se,plates:Ne,sporty:B};return Xm.set(t,Y),Y}function wf(n,e){let t=$m[n.profile],i=n.W,s=W2(n.profile,i),r=e??n.color??ai(V2),o=new Ot,a=new Ot;o.add(a);let l=new oe(s.body,Ym(r));l.castShadow=!0,l.receiveShadow=!0,a.add(l);let c=new oe(s.glass,Jr);a.add(c),a.add(new oe(s.heads,bf));let h=new oe(s.tails,hc);a.add(h);let f=s.sporty;a.add(new oe(s.trim,Zv),new oe(s.plates,k2));let u=Math.max(...t.pts.map(p=>p[1]));if(n.police){let p=new Ot,v=new oe(new Ue(.55,.14,.3),Tf);v.position.x=.3;let S=new oe(new Ue(.55,.14,.3),Ef);S.position.x=-.3,p.add(v,S),p.position.set(0,u+.08,-.2),a.add(p);let x=n.profile==="suv",b=new oe(new Ue(i+.02,.18,3),Pt(x?15921906:736657));b.position.set(0,x?1.05:.72,0),a.add(b)}if(n.taxi){let p=new oe(new Ue(.7,.22,.3),Pt(16777215,{emissive:16771488,emissiveIntensity:.4}));p.position.set(0,u+.12,-.2),a.add(p);let v=new oe(new Ue(i+.02,.12,3.6),Pt(1118481));v.position.set(0,.8,0),a.add(v)}if(n.profile==="pickup"){let p=new oe(new Ue(i-.25,.02,1.8),Jv);p.position.set(0,1.215,-1.75),a.add(p);let v=new oe(new Ue(i-.1,.08,.08),Jv);v.position.set(0,1.55,-.85),a.add(v)}let d=s.rear,m=t.pts[0][1];for(let p of[-1,1]){let v=new oe(H2,$v);v.position.set(p*(i/2-.55),m+.12,d-.06),a.add(v);let S=t.wind[1][1]+.08,x=t.wind[1][0]-.15,b=new oe(G2,Ym(r));b.position.set(p*(i/2*s.shapeF(S,x)+.08),S,x),a.add(b)}let y=[],g=i/2-.12;for(let[p,v,S]of[[g,t.wf,!0],[-g,t.wf,!0],[g,t.wr,!1],[-g,t.wr,!1]]){let x=new Ot;x.position.set(p,t.wheelR,v);let b=new oe(s.wheel,[Qv,$v]);if(b.castShadow=!0,x.add(b),o.add(x),f||n.police){let T=new oe(s.disc,B2);T.position.x=-Math.sign(p)*.02,x.add(T);let M=new oe(s.caliper,f?F2:Zv);M.position.x=Math.sign(p)*.03,S||(M.rotation.x=Math.PI),x.add(M)}y.push({pivot:x,spin:b,front:S})}return{root:o,body:a,bodyMesh:l,wheels:y,color:r,tails:h}}function Rf(){let n=new Ot,e=new Ot;e.position.y=1.25,n.add(e);let t=Pt(16053492,{roughness:.4,metalness:.2}),i=Pt(13111342,{roughness:.4}),s=new oe(new Ct(.7,.3,7,14).rotateX(Math.PI/2),t);s.castShadow=!0,e.add(s);let r=new oe(new qi(.35,.6,12).rotateX(Math.PI/2),Pt(3355443));r.position.z=3.75,e.add(r);let o=new oe(new Ct(.72,.5,3.5,14,1,!0).rotateX(Math.PI/2),i);o.position.set(0,-.05,.6),o.scale.set(1,.6,1),e.add(o);let a=new oe(new cs(.62,14,10),Jr);a.scale.set(1,.75,1.7),a.position.set(0,.45,1.3),e.add(a);let l=new oe(new Ue(11,.14,1.6),t);l.position.set(0,.85,.9),l.castShadow=!0,e.add(l);for(let y of[-1,1]){let g=new oe(new Ue(.6,.15,1.6),i);g.position.set(y*5.3,.85,.9),e.add(g);let p=new oe(new Ue(.06,1.4,.12),t);p.position.set(y*1.6,.2,.9),p.rotation.z=y*.9,e.add(p)}let c=new oe(new Ue(3.6,.1,1),t);c.position.set(0,.1,-3.2),e.add(c);let h=new oe(new Ue(.1,1.5,1.1),i);h.position.set(0,.75,-3.25),h.rotation.x=-.3,e.add(h);let f=new Ot;f.position.z=4.05,e.add(f);let u=new oe(new Ue(.14,2.2,.04),Pt(2236962));f.add(u);let d=new oe(new er(1.1,20),new Cn({color:8947848,transparent:!0,opacity:.12,side:pn,depthWrite:!1}));f.add(d);let m=new Ct(.25,.25,.15,12).rotateZ(Math.PI/2);for(let[y,g]of[[0,2.4],[1.1,-.2],[-1.1,-.2]]){let p=new oe(m,Qv);p.position.set(y,-1,g),e.add(p);let v=new oe(new Ue(.06,.6,.06),Pt(6710886));v.position.set(y*.8,-.7,g),e.add(v)}return{root:n,body:e,prop:f,bodyMesh:s}}function ty(n=16777215){let e=new Ot,t=new ls;t.moveTo(-5,.6),t.lineTo(-5,2),t.lineTo(4,2),t.lineTo(6.5,2.3),t.lineTo(5,.6),t.lineTo(-4.5,0),t.closePath();let i=new oe(new Or(t,{depth:3,bevelEnabled:!1}).translate(0,0,-1.5).rotateY(-Math.PI/2),Pt(n,{roughness:.3}));i.castShadow=!0,e.add(i);let s=new oe(new Ue(2.4,1.4,4),Pt(16777215,{roughness:.3}));s.position.set(0,2.7,-.5),e.add(s);let r=new oe(new Ue(2.45,.5,3.6),Jr);r.position.set(0,2.9,-.4),e.add(r);let o=new oe(new Ue(3.05,.2,9),Pt(745381));return o.position.set(0,1.6,.5),e.add(o),e}function ny(){let n=new Ot,e=new Ot;n.add(e);let t=Pt(858922,{roughness:.4,metalness:.3}),i=Pt(15921906,{roughness:.4}),s=new oe(new Ds(1.1,2.2,6,14).rotateX(Math.PI/2),t);s.scale.set(1,.95,1),s.castShadow=!0,e.add(s);let r=new oe(new Ds(1.12,1.4,4,14).rotateX(Math.PI/2),i);r.scale.set(1,.35,1),r.position.set(0,-.15,-.2),e.add(r);let o=new oe(new cs(1,14,10),Jr);o.scale.set(.95,.75,1),o.position.set(0,.2,1.3),e.add(o);let a=new oe(new Ct(.18,.4,4.6,10).rotateX(Math.PI/2),t);a.position.set(0,.35,-3.6),e.add(a);let l=new oe(new Ue(.1,1.2,.8),t);l.position.set(0,.9,-5.7),e.add(l);let c=new oe(new Ue(.05,1.4,.12),Pt(2236962));c.position.set(.18,.9,-5.7),e.add(c);for(let g of[-1,1]){let p=new oe(new Ct(.06,.06,3.4).rotateX(Math.PI/2),Pt(3355443));p.position.set(g*.9,-1.35,0),e.add(p);for(let v of[-.8,.8]){let S=new oe(new Ue(.06,.5,.06),Pt(3355443));S.position.set(g*.85,-1.1,v),e.add(S)}}let h=new oe(new Ct(.12,.12,.5),Pt(2236962));h.position.y=1.2,e.add(h);let f=new Ot;f.position.y=1.45,e.add(f);for(let g=0;g<4;g++){let p=new oe(new Ue(.3,.05,5.2),Pt(1710618));p.position.z=2.6;let v=new Ot;v.rotation.y=g*Math.PI/2,v.add(p),f.add(v)}let u=new oe(new er(5.3,28).rotateX(-Math.PI/2),new Cn({color:2236962,transparent:!0,opacity:.12,depthWrite:!1}));f.add(u);let d=new oe(new Ue(.25,.1,.25),Tf);d.position.set(.5,-1,1.2),e.add(d);let m=new oe(new Ue(.25,.1,.25),Ef);m.position.set(-.5,-1,1.2),e.add(m);let y=new oe(new qi(6,40,20,1,!0).translate(0,-20,0),new Cn({color:16774864,transparent:!0,opacity:0,depthWrite:!1,blending:ri,side:pn}));return y.position.set(0,-1.2,1.5),n.add(y),y.raycast=()=>{},u.raycast=()=>{},{root:n,body:e,rotor:f,bodyMesh:s,beam:y}}function X2(n,e,t,i){let r=[],o=[];for(let h=0;h<=14;h++){let f=h/14,u=-n/2+f*n,d=e/2*(f<.55?1:Math.sqrt(Math.max(0,1-((f-.55)/.45)**2))),m=t+Math.max(0,f-.6)*.5,y=-i*(.75+.25*f)+Math.max(0,f-.8)*i*2.6;r.push(-d,m,u,-d*.82,y*.25,u,0,y,u,d*.82,y*.25,u,d,m,u)}for(let h=0;h<14;h++)for(let f=0;f<4;f++){let u=h*5+f,d=u+1,m=u+5,y=m+1;o.push(u,d,m,d,y,m)}o.push(0,2,1,0,4,2,2,4,3);let l=new At;l.setAttribute("position",new Ye(r,3)),l.setIndex(o);let c=l.toNonIndexed();return c.computeVertexNormals(),c}function q2(n,e,t){let i=new ls,s=12,r=[];for(let a=0;a<=s;a++){let l=a/s,c=-n/2+l*n,h=e/2*(l<.55?1:Math.sqrt(Math.max(0,1-((l-.55)/.45)**2)));r.push([h,c])}i.moveTo(-r[0][0],r[0][1]);for(let[a,l]of r)i.lineTo(-a*.96,l);for(let a=r.length-1;a>=0;a--)i.lineTo(r[a][0]*.96,r[a][1]);let o=new _l(i).rotateX(Math.PI/2);return o.translate(0,t-.02,0),o}var _f={};function Af(n,e){let t=new Ot,i=new Ot;t.add(i);let s=n.L+"_"+n.W,r=n.L<4,o=r?.45:.9,a=r?.35:.7;_f[s]||(_f[s]={hull:X2(n.L,n.W,o,a),deck:q2(n.L,n.W,o)});let l=Ym(e??n.color),c=new oe(_f[s].hull,l);c.castShadow=!0,i.add(c);let h=r?Pt(1777444,{roughness:.6}):Pt(14205856,{roughness:.8}),f=new oe(_f[s].deck,h);i.add(f);let u=Pt(r?1118481:745381,{roughness:.4}),d=Pt(1382428,{roughness:.5,metalness:.3}),m=Pt(16053492,{roughness:.35});if(r){let g=new oe(new Ds(.42,1.2,4,10).rotateX(Math.PI/2),l);g.scale.set(1,.55,1),g.position.set(0,.55,.3),g.castShadow=!0,i.add(g);let p=new oe(new Ds(.22,.9,4,8).rotateX(Math.PI/2),d);p.position.set(0,.82,-.45),i.add(p);let v=new oe(new Ct(.05,.07,.5),d);v.position.set(0,.95,.45),v.rotation.x=-.5,i.add(v);let S=new oe(new Ct(.03,.03,.8).rotateZ(Math.PI/2),d);S.position.set(0,1.18,.58),i.add(S);let x=new oe(new Ct(.12,.14,.3).rotateX(Math.PI/2),d);x.position.set(0,.15,-n.L/2),i.add(x);let b=new oe(new Ue(n.W*.98,.08,n.L*.6),u);b.position.set(0,.32,.1),i.add(b)}else{let g=new oe(new Ue(n.W*1.005,.14,n.L*.62),u);g.position.set(0,.55,-.6),i.add(g);let p=new oe(new Ue(1.1,.9,.9),m);p.position.set(0,o+.45,.4),p.castShadow=!0,i.add(p);let v=new oe(new Ue(1.6,.5,.05),Jr);v.position.set(0,o+1.1,.75),v.rotation.x=-.45,i.add(v);let S=new oe(new Ii(.17,.025,6,16),d);S.position.set(.35,o+1,-.08),S.rotation.x=-.6,i.add(S);for(let E of[-.5,.5]){let C=new oe(new Ue(.55,.5,.55),Pt(15658734,{roughness:.8}));C.position.set(E,o+.25,-.5),i.add(C)}let x=new oe(new Ue(n.W*.85,.45,.8),Pt(2792847,{roughness:.8}));x.position.set(0,o+.22,-n.L/2+.9),i.add(x);let b=new oe(new Ue(.5,.9,.55),d);b.position.set(0,o+.1,-n.L/2-.25),b.castShadow=!0,i.add(b);let T=new oe(new Ue(.56,.3,.62),m);T.position.set(0,o+.6,-n.L/2-.25),i.add(T);let M=Pt(13620956,{metalness:.9,roughness:.25});for(let E of[-1,1]){let C=new oe(new Ct(.025,.025,n.L*.32).rotateX(Math.PI/2),M);C.position.set(E*n.W*.4,o+.35,n.L*.22),i.add(C)}}let y=Kr({shirt:2072201,pants:15326400,skin:9262372,hair:1118481,cap:16777215,female:!1,shorts:!1});return y.legL.rotation.x=y.legR.rotation.x=r?-1.3:-1.45,y.kneeL.rotation.x=y.kneeR.rotation.x=r?1.5:1.45,y.armL.rotation.x=y.armR.rotation.x=-.9,y.foreL.rotation.x=y.foreR.rotation.x=-.5,r?y.root.position.set(0,.05,-.35):y.root.position.set(.4,o-.45,-.55),y.root.visible=!1,i.add(y.root),{root:t,body:i,bodyMesh:c,wheels:[],rider:y.root,color:e}}var iy=new Ue(1,1,1),Y2=[9262372,13010498,14724201,6044193,15843965,4006416,10512186],$2=[16777215,2792847,15167313,16032353,2508371,15320170,3835647,16711790,8599788,448160,16760331,14034984],Z2=[1914199,4014171,12759680,2236962,7041116,15858414,2837630],J2=[1118481,2824975,4860951,9071162,2236962],j2=[16711790,3835647,16760331,448160,15087942,8599788,16777215,1118481,16744209,46296],K2=[1118481,16777215,7031339,14034984,1914199],Q2=new Le({vertexColors:!0,roughness:.65}),Mf=new Oe;function Ft(n,e,t=0,i=0,s=0,r=1,o=1,a=1,l=0){let c=n.index?n.toNonIndexed():n.clone();c.deleteAttribute("uv");let h=new it().compose(new I(t,i,s),new Sn().setFromEuler(new jn(l,0,0)),new I(r,o,a));c.applyMatrix4(h),Mf.setHex(e);let f=c.attributes.position.count,u=new Float32Array(f*3);for(let d=0;d<f;d++)u[d*3]=Mf.r,u[d*3+1]=Mf.g,u[d*3+2]=Mf.b;return c.setAttribute("color",new tn(u,3)),c}var Xt={cap:(n,e)=>new Ds(n,e,3,8),sph:n=>new cs(n,12,9),hair:n=>new cs(n,12,8,0,Math.PI*2,0,Math.PI*.55),cyl:(n,e,t)=>new Ct(n,e,t,10),box:()=>iy};function cc(n,e,t,i,s){let r=new Ot;r.position.set(t,i,s),e.add(r);let o=new oe(gn(n),Q2);return o.castShadow=!0,r.add(o),r.userData.mesh=o,r}function Kr(n={}){let e=n.skin??ai(Y2),t=n.hair??ai(J2),i=n.female??Math.random()<.45,s=n.swim,r=n.swimCol??ai(j2),o=s?e:n.shirt??ai($2),a=s==="m"?r:s?e:n.pants??ai(Z2),l=s?e:n.shoe??ai(K2),c=s?!0:n.shorts??Math.random()<.4,h=!!s||!i&&Math.random()<.2,f=s==="f"?r:a,u=s==="f"?r:o,d=new Ot,m=i?.94:1,y=[Ft(Xt.box(),f,0,.04,0,.34,.2,.22),Ft(Xt.cyl(i?.18:.21,i?.15:.17,.56),o,0,.38,0,1,1,.66),Ft(Xt.sph(.2),o,0,.6,0,1.12,.4,.62),Ft(Xt.cyl(.055,.06,.12),e,0,.7,0),Ft(Xt.sph(.125),e,0,.85,.005,.95,1.12,1),Ft(Xt.sph(.018),1118481,.045,.875,.112),Ft(Xt.sph(.018),1118481,-.045,.875,.112),Ft(Xt.box(),e,0,.845,.125,.03,.05,.04),Ft(Xt.hair(.133),t,0,.865,-.005,1,1.05,1.03)];i&&(y.push(Ft(Xt.box(),t,0,.76,-.08,.22,.3,.08)),y.push(Ft(Xt.sph(.11),u,.07,.5,.1,.8,.8,.6),Ft(Xt.sph(.11),u,-.07,.5,.1,.8,.8,.6)),s==="f"&&y.push(Ft(Xt.box(),r,0,.52,.02,.36,.035,.24))),n.shades&&y.push(Ft(Xt.box(),1118481,0,.878,.122,.21,.045,.025),Ft(Xt.box(),1118481,0,.885,.06,.25,.015,.13)),n.chain&&y.push(Ft(new Ii(.105,.013,6,18),13934615,0,.635,.035,1,1,1,Math.PI/2-.35)),n.cap&&y.push(Ft(Xt.cyl(.14,.14,.07),n.cap,0,.95,0),Ft(Xt.box(),n.cap,0,.925,.13,.22,.025,.14));let g=cc(y,d,0,.95,0);g.scale.setScalar(m);let p=C=>{let A=[Ft(Xt.cap(.052,.2),e,0,-.14,0),Ft(Xt.sph(.075),h?e:o,0,-.02,0,1,1.1,1)];h||A.push(Ft(Xt.cyl(.068,.062,.14),o,0,-.08,0));let D=cc(A,g,C*(i?.21:.245),.58,0),N=cc([Ft(Xt.cap(.045,.19),e,0,-.12,0),Ft(Xt.sph(.05),e,0,-.27,.01,.9,1.1,.8)],D,0,-.29,0);return{u:D,f:N}},v=p(1),S=p(-1),x=C=>{let A=cc([Ft(Xt.cap(.078,.3),a,0,-.22,0)],d,C*.1,.95,0),D=c?e:a,N=[Ft(Xt.cap(.062,.32),D,0,-.2,0),Ft(Xt.box(),l,0,-.44,.045,.12,.08,.26)];c&&N.push(Ft(Xt.cyl(.082,.08,.06),a,0,-.01,0));let F=cc(N,A,0,-.45,0);return{t:A,k:F}},b=x(1),T=x(-1),M=new oe(iy,Pt(1118481,{metalness:.6,roughness:.4}));M.scale.set(.07,.3,.12),M.position.set(0,-.3,.05),M.castShadow=!0,M.visible=!1,S.f.add(M);let E=[];return d.traverse(C=>{C.isMesh&&C!==M&&E.push(C)}),{root:d,torso:g,gun:M,legL:b.t,legR:T.t,kneeL:b.k,kneeR:T.k,armL:v.u,armR:S.u,foreL:v.f,foreR:S.f,dispose(){for(let C of E)C.geometry.dispose()}}}function Os(n,e,t,i){let s=Math.sin(e)*t;n.legL.rotation.x=s,n.legR.rotation.x=-s,n.kneeL.rotation.x=Math.max(0,-Math.cos(e))*t*1.3,n.kneeR.rotation.x=Math.max(0,Math.cos(e))*t*1.3,n.armL.rotation.x=-s*.8,n.foreL.rotation.x=-.25-t*.4,i?(n.armR.rotation.x=-Math.PI/2,n.foreR.rotation.x=0):(n.armR.rotation.x=s*.8,n.foreR.rotation.x=-.25-t*.4),n.torso.rotation.y=s*.12,n.torso.position.y=.95+Math.abs(Math.cos(e))*t*.04}var ew=new Le({vertexColors:!0,roughness:.42,metalness:.55});function sy(){let s=(l,c,h,f,u,d,m=0)=>Ft(Xt.box(),l,0,u,d,c,h,f,m),r=(l,c,h,f,u)=>Ft(new Ct(c,c,h,8),l,0,f,u),o={pistol:{muzzle:.47,parts:[s(2895411,.034,.21,.048,-.35,.045),s(1776671,.03,.17,.03,-.34,.012),s(1776671,.03,.05,.11,-.275,-.02,-.25),s(9080729,.012,.02,.012,-.44,.075)]},smg:{muzzle:.62,parts:[s(2895411,.045,.3,.07,-.37,.045),r(1776671,.012,.12,-.57,.05),s(1776671,.032,.05,.16,-.38,-.06,.12),s(1776671,.03,.05,.1,-.27,-.02,-.25),s(1776671,.02,.14,.02,-.17,.05),s(1776671,.03,.03,.07,-.11,.03),s(9080729,.02,.06,.02,-.36,.09)]},shotgun:{muzzle:.86,parts:[r(1776671,.019,.62,-.52,.06),r(1776671,.015,.5,-.5,.025),s(7225378,.044,.15,.05,-.55,.02),s(2895411,.048,.16,.07,-.25,.045),s(7225378,.04,.05,.1,-.22,-.02,-.3),s(7225378,.046,.26,.075,-.06,.02,.12)]},rifle:{muzzle:.82,parts:[s(2895411,.05,.36,.08,-.36,.045),s(1776671,.046,.18,.062,-.6,.045),r(1776671,.012,.14,-.75,.05),s(1776671,.035,.06,.17,-.42,-.07,.3),s(1776671,.032,.05,.1,-.27,-.02,-.25),s(2895411,.04,.24,.07,-.06,.03),s(1776671,.04,.05,.12,.05,-0),s(9080729,.028,.1,.035,-.36,.105),s(1776671,.008,.008,.04,-.66,.09)]}},a={};for(let l in o){let c=new oe(gn(o[l].parts),ew);c.castShadow=!0,c.visible=!1,c.raycast=()=>{},a[l]={mesh:c,muzzle:o[l].muzzle}}return a}var tw=`
attribute float size; attribute vec4 pcolor; varying vec4 vC; uniform float uScale;
void main(){ vC = pcolor; vec4 mv = modelViewMatrix * vec4(position,1.0);
  gl_PointSize = size * uScale / max(0.1, -mv.z); gl_Position = projectionMatrix * mv; }`,nw=`
varying vec4 vC;
void main(){ vec2 c = gl_PointCoord - 0.5; float d = length(c); if(d > 0.5) discard;
  float a = vC.a * (1.0 - smoothstep(0.15, 0.5, d)); gl_FragColor = vec4(vC.rgb, a); }`,Cf=class{constructor(e,t){this.max=e,this.next=0,this.pos=new Float32Array(e*3),this.col=new Float32Array(e*4),this.size=new Float32Array(e),this.vel=new Float32Array(e*3),this.life=new Float32Array(e),this.maxLife=new Float32Array(e),this.grow=new Float32Array(e),this.grav=new Float32Array(e),this.alpha=new Float32Array(e),this.drag=new Float32Array(e),this.geo=new At,this.aPos=new tn(this.pos,3),this.aPos.setUsage(Xl),this.aCol=new tn(this.col,4),this.aCol.setUsage(Xl),this.aSize=new tn(this.size,1),this.aSize.setUsage(Xl),this.geo.setAttribute("position",this.aPos),this.geo.setAttribute("pcolor",this.aCol),this.geo.setAttribute("size",this.aSize),this.mat=new Ht({uniforms:{uScale:_.pointScale},vertexShader:tw,fragmentShader:nw,transparent:!0,depthWrite:!1,blending:t?ri:rr}),this.points=new Ur(this.geo,this.mat),this.points.frustumCulled=!1,this.points.renderOrder=5,_.scene.add(this.points),this.active=0}emit(e,t,i,s,r,o,a,l,c,h,f,u,d=0,m=0,y=0){let g=this.next;this.next=(this.next+1)%this.max;let p=g*3,v=g*4;this.pos[p]=e,this.pos[p+1]=t,this.pos[p+2]=i,this.vel[p]=s,this.vel[p+1]=r,this.vel[p+2]=o,this.col[v]=c,this.col[v+1]=h,this.col[v+2]=f,this.col[v+3]=u,this.alpha[g]=u,this.life[g]=a,this.maxLife[g]=a,this.size[g]=l,this.grow[g]=d,this.grav[g]=m,this.drag[g]=y,this.active=1.5}update(e){if(this.active<=0)return;let t=!1;for(let i=0;i<this.max;i++){if(this.life[i]<=0)continue;if(this.life[i]-=e,this.life[i]<=0){this.size[i]=0;continue}t=!0;let s=i*3,r=1-this.drag[i]*e;this.vel[s]*=r,this.vel[s+2]*=r,this.vel[s+1]=this.vel[s+1]*r-this.grav[i]*e,this.pos[s]+=this.vel[s]*e,this.pos[s+1]+=this.vel[s+1]*e,this.pos[s+2]+=this.vel[s+2]*e,this.pos[s+1]<-1&&(this.pos[s+1]=-1),this.size[i]+=this.grow[i]*e,this.col[i*4+3]=this.alpha[i]*Math.min(1,this.life[i]/this.maxLife[i]*1.5)}t||(this.active-=e),this.aPos.needsUpdate=!0,this.aCol.needsUpdate=!0,this.aSize.needsUpdate=!0}},ua,hr,Zm,cr,Km=[],Jm=0,Fs=null,uc=0,Qm=600,ry=new it,oy=new Sn,iw=new I(1,1,1),ay=new I,sw=new I(0,1,0);function ly(n,e,t,i){Fs&&(oy.setFromAxisAngle(sw,i),ay.set(n,e+.11,t),ry.compose(ay,oy,iw),Fs.setMatrixAt(uc,ry),uc=(uc+1)%Qm,Fs.count=Math.max(Fs.count,uc===0?Qm:uc),Fs.instanceMatrix.needsUpdate=!0)}var fc=64,e0,Pf,la,ca,jm=0;function cy(){ua=new Cf(1400,!0),hr=new Cf(1400,!1),e0=new Float32Array(fc*6),Pf=new Float32Array(fc*6),la=new Float32Array(fc),ca=new At,ca.setAttribute("position",new tn(e0,3)),ca.setAttribute("color",new tn(Pf,3)),Zm=new il(ca,new Vo({vertexColors:!0,transparent:!0,blending:ri,depthWrite:!1})),Zm.frustumCulled=!1,_.scene.add(Zm),cr=new wl(16755285,0,40,2),_.scene.add(cr),Fs=new gi(new si(.26,.55).rotateX(-Math.PI/2),new Cn({color:657930,transparent:!0,opacity:.5,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3}),Qm),Fs.count=0,Fs.frustumCulled=!1,_.scene.add(Fs);let n=new er(1,16).rotateX(-Math.PI/2);for(let e=0;e<40;e++){let t=new oe(n,new Cn({color:0,transparent:!0,opacity:0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4}));t.visible=!1,_.scene.add(t),Km.push(t)}}var ha=0,If=0;function hy(n,e,t=.08,i=16755285){e<If*(ha>0?1:0)||(cr.position.copy(n),cr.color.setHex(i),If=e,ha=t,cr.userData.dur=t)}function ur(n,e){let t=jm;jm=(jm+1)%fc,e0.set([n.x,n.y,n.z,e.x,e.y,e.z],t*6),la[t]=.07}function Df(n,e,t,i,s,r=.85){let o=Km[Jm];Jm=(Jm+1)%Km.length,o.position.set(n,e+.13,t),o.scale.setScalar(i),o.rotation.y=Math.random()*6,o.material.color.setHex(s),o.material.opacity=r,o.visible=!0}function Qr(n){for(let e=0;e<3;e++)ua.emit(n.x,n.y,n.z,ue(-1,1),ue(-1,1),ue(-1,1),.05,ue(.3,.5),1,.8,.3,1);hy(n,6,.05,16764006)}function ps(n,e=8){for(let t=0;t<e;t++)ua.emit(n.x,n.y,n.z,ue(-4,4),ue(1,5),ue(-4,4),ue(.2,.45),ue(.06,.12),1,.75,.3,1,0,12)}function Lf(n,e=5){for(let t=0;t<e;t++)hr.emit(n.x,n.y,n.z,ue(-1,1),ue(.5,2),ue(-1,1),ue(.5,1),ue(.2,.4),.6,.57,.5,.6,.8)}function fr(n,e=10){for(let t=0;t<e;t++)hr.emit(n.x,n.y,n.z,ue(-2,2),ue(0,3),ue(-2,2),ue(.3,.6),ue(.08,.18),.5,0,0,.95,0,9)}function t0(n,e=.25,t=1){hr.emit(n.x+ue(-.4,.4),n.y,n.z+ue(-.4,.4),ue(-.3,.3),ue(1.5,3),ue(-.3,.3),ue(1.5,2.5),t*ue(.6,1),e,e,e,.55,1.5*t,0,.3)}function dc(n,e=1){ua.emit(n.x+ue(-.5,.5)*e,n.y,n.z+ue(-.5,.5)*e,ue(-.3,.3),ue(2,4),ue(-.3,.3),ue(.3,.6),e*ue(.6,1.1),1,ue(.35,.6),.1,.9,-.5)}function n0(n,e=10,t=0,i=0){hr.emit(n.x+ue(-.3,.3),n.y,n.z+ue(-.3,.3),t+ue(-.6,.6),ue(.4,1)+e*.02,i+ue(-.6,.6),ue(.5,1),ue(.25,.45)+e*.008,.95,.97,1,.5,.9,3,.4)}function uy(n){hr.emit(n.x,n.y,n.z,ue(-.3,.3),ue(.2,.6),ue(-.3,.3),.6,.25,.8,.8,.8,.25,1.2)}function fy(n,e=1){for(let t=0;t<70;t++){let i=Math.random()*Math.PI*2,s=Math.random()*Math.PI*.6,r=ue(4,13)*e;ua.emit(n.x,n.y+.5,n.z,Math.cos(i)*Math.sin(s)*r,Math.cos(s)*r*.8,Math.sin(i)*Math.sin(s)*r,ue(.5,1.1),ue(1.5,3.2)*e,1,ue(.4,.8),.1,1,2.5,-1,2.5)}for(let t=0;t<45;t++)hr.emit(n.x+ue(-2,2),n.y+ue(0,2),n.z+ue(-2,2),ue(-3,3),ue(2,7),ue(-3,3),ue(2.5,4.5),ue(2,3.5)*e,.12,.11,.1,.75,2.5,-.5,.8);ps(n,30),hy(new I(n.x,n.y+2,n.z),60,.35,16746547),Df(n.x,0,n.z,3.5*e,657930,.8)}function dy(n){ua.update(n),hr.update(n);let e=!1;for(let t=0;t<fc;t++)if(la[t]>0){la[t]-=n,e=!0;let i=Math.max(0,la[t]/.07);Pf.set([1*i,.85*i,.4*i,1*i,.85*i,.4*i],t*6),la[t]<=0&&Pf.fill(0,t*6,t*6+6)}e&&(ca.attributes.position.needsUpdate=!0,ca.attributes.color.needsUpdate=!0),ha>0&&(ha-=n,cr.intensity=Math.max(0,If*(ha/(cr.userData.dur||.1))),ha<=0&&(cr.intensity=0,If=0))}var Qe=null,Mi=null,ga=null,xa=null,fa,da,pc,eo,pa,mc,gc,xc,ma,ms=!1;function i0(){if(Qe){Qe.state==="suspended"&&Qe.resume();return}let n=window.AudioContext||window.webkitAudioContext;if(n)try{Qe=new n,Mi=Qe.createGain(),Mi.gain.value=.45,Mi.connect(Qe.destination),ga=Qe.createBuffer(1,Qe.sampleRate*2,Qe.sampleRate);let e=ga.getChannelData(0);for(let l=0;l<e.length;l++)e[l]=Math.random()*2-1;eo=Qe.createBiquadFilter(),eo.type="lowpass",eo.frequency.value=700,pc=Qe.createGain(),pc.gain.value=0,fa=Qe.createOscillator(),fa.type="sawtooth",fa.frequency.value=50,da=Qe.createOscillator(),da.type="square",da.frequency.value=25;let t=Qe.createGain();t.gain.value=.4,fa.connect(eo),da.connect(t),t.connect(eo),eo.connect(pc),pc.connect(Mi),fa.start(),da.start(),ma=Qe.createOscillator(),ma.type="sawtooth",ma.frequency.value=30;let i=Qe.createBiquadFilter();i.type="lowpass",i.frequency.value=400,xc=Qe.createGain(),xc.gain.value=0,ma.connect(i),i.connect(xc),xc.connect(Mi),ma.start(),pa=Qe.createOscillator(),pa.type="triangle",pa.frequency.value=700,mc=Qe.createGain(),mc.gain.value=0,pa.connect(mc),mc.connect(Mi),pa.start();let s=Qe.createBufferSource();s.buffer=ga,s.loop=!0;let r=Qe.createBiquadFilter();r.type="bandpass",r.frequency.value=1900,r.Q.value=6,xa=Qe.createGain(),xa.gain.value=0,s.connect(r),r.connect(xa),xa.connect(Mi),s.start();let o=Qe.createBufferSource();o.buffer=ga,o.loop=!0;let a=Qe.createBiquadFilter();a.type="lowpass",a.frequency.value=350,gc=Qe.createGain(),gc.gain.value=0,o.connect(a),a.connect(gc),gc.connect(Mi),o.start()}catch(e){console.warn("Audio no disponible",e),Qe=null}}function _i(n,e,t,i="lowpass",s=1){let r=Qe.currentTime,o=Qe.createBufferSource();o.buffer=ga;let a=Qe.createBiquadFilter();a.type=i,a.frequency.value=e,a.Q.value=s;let l=Qe.createGain();l.gain.setValueAtTime(t,r),l.gain.exponentialRampToValueAtTime(.001,r+n),o.connect(a),a.connect(l),l.connect(Mi),o.start(r,Math.random()*1,n+.05)}function nn(n,e,t,i="sine",s=0,r=0){let o=Qe.currentTime+s,a=Qe.createOscillator();a.type=i,a.frequency.setValueAtTime(n,o),r&&a.frequency.exponentialRampToValueAtTime(Math.max(20,n*r),o+e);let l=Qe.createGain();l.gain.setValueAtTime(1e-4,o),l.gain.exponentialRampToValueAtTime(t,o+.02),l.gain.exponentialRampToValueAtTime(1e-4,o+e),a.connect(l),l.connect(Mi),a.start(o),a.stop(o+e+.05)}function Xe(n,e=1){if(!(!Qe||ms||e<=.01))switch(e=Math.min(1,e),n){case"shot":_i(.18,1800,.9*e),nn(140,.08,.4*e,"square",0,.4);break;case"smg":_i(.1,2200,.6*e);break;case"rifle":_i(.16,1400,.9*e),nn(110,.1,.4*e,"square",0,.3);break;case"shotgun":_i(.4,900,1*e),nn(80,.2,.6*e,"square",0,.3);break;case"punch":_i(.08,500,.5*e);break;case"explosion":_i(1.6,300,1*e),nn(60,1,.8*e,"sine",0,.3);break;case"crash":_i(.35,700,.8*e,"bandpass",.8);break;case"hit":_i(.06,3e3,.3*e,"highpass");break;case"horn":nn(400,.4,.25*e,"square"),nn(500,.4,.2*e,"square");break;case"pickup":nn(880,.12,.3*e,"triangle"),nn(1320,.18,.3*e,"triangle",.08);break;case"kick":nn(110,.18,.55*e,"sine",0,.35);break;case"hat":_i(.04,7e3,.18*e,"highpass");break;case"bass":nn((e>0,55),.22,.3*e,"sawtooth",0,1);break;case"drill":_i(.14,2600,.35*e,"bandpass",4),nn(320,.14,.08*e,"sawtooth");break;case"glass":_i(.35,4500,.8*e,"highpass"),nn(2400,.12,.15*e,"triangle",0,.5);break;case"alarm":nn(880,.25,.22*e,"square"),nn(660,.25,.22*e,"square",.25);break;case"vault":_i(1.2,200,.9*e),nn(70,1.2,.5*e,"sawtooth",0,.6);break;case"click":nn(900,.03,.12*e,"triangle");break;case"empty":nn(1200,.04,.15*e,"square");break;case"reload":nn(600,.05,.2*e,"square"),nn(400,.05,.2*e,"square",.15);break;case"door":_i(.12,300,.4*e);break;case"mission":[523,659,784,1046].forEach((t,i)=>nn(t,.35,.25*e,"triangle",i*.13));break;case"fail":[392,330,262].forEach((t,i)=>nn(t,.45,.25*e,"sawtooth",i*.18));break;case"cash":nn(1568,.1,.2*e,"square"),nn(2093,.25,.2*e,"square",.08);break}}function to(n,e,t=!1){if(!Qe)return;let i=Qe.currentTime,s=ms?0:n&&!t?.12:0;pc.gain.setTargetAtTime(s,i,.1),fa.frequency.setTargetAtTime(45+e*160,i,.05),da.frequency.setTargetAtTime(22+e*80,i,.05),eo.frequency.setTargetAtTime(400+e*1600,i,.05),xc.gain.setTargetAtTime(ms?0:n&&t?.18:0,i,.2),ma.frequency.setTargetAtTime(25+e*60,i,.1)}function py(n,e){if(!Qe)return;let t=Qe.currentTime;mc.gain.setTargetAtTime(ms?0:n*.06,t,.1),pa.frequency.setTargetAtTime(Math.sin(e*3)>0?960:720,t,.05)}function my(n){!Qe||!xa||xa.gain.setTargetAtTime(ms?0:n*.35,Qe.currentTime,.06)}function gy(n){Qe&&gc.gain.setTargetAtTime(ms?0:n*.25,Qe.currentTime,.5)}function xy(){return ms=!ms,Mi&&(Mi.gain.value=ms?0:.45),ms}function vy(n=30){if(!Qe)return()=>{};let e=Qe.createGain();e.gain.value=.9,e.connect(Mi);let t=Qe.createBiquadFilter();t.type="lowpass",t.frequency.value=1400,t.connect(e);let i=Qe.currentTime+.05,s=60/96,r=(h,f,u,d,m,y=t,g=0)=>{let p=i+f,v=Qe.createOscillator(),S=Qe.createGain();v.type=m,v.frequency.setValueAtTime(h,p),g&&v.frequency.exponentialRampToValueAtTime(Math.max(20,h*g),p+u),S.gain.setValueAtTime(1e-4,p),S.gain.exponentialRampToValueAtTime(d,p+Math.min(.08,u*.3)),S.gain.exponentialRampToValueAtTime(1e-4,p+u),v.connect(S),S.connect(y),v.start(p),v.stop(p+u+.05)},o=(h,f,u,d)=>{let m=i+h,y=Qe.createBufferSource();y.buffer=ga;let g=Qe.createBiquadFilter();g.type="highpass",g.frequency.value=u;let p=Qe.createGain();p.gain.setValueAtTime(d,m),p.gain.exponentialRampToValueAtTime(1e-4,m+f),y.connect(g),g.connect(p),p.connect(e),y.start(m),y.stop(m+f+.05)},a=[[220,261.6,329.6],[174.6,220,261.6],[130.8,196,261.6],[196,246.9,293.7]],l=[55,43.65,65.4,49],c=Math.ceil(n/(s*4));for(let h=0;h<c;h++){let f=h*s*4,u=a[h%4];for(let d of u)r(d,f,s*4,.05,"sawtooth"),r(d*1.005,f,s*4,.03,"sawtooth");if(h>=1)for(let d=0;d<8;d++)r(l[h%4]*(d%2?2:1),f+d*s/2,s*.45,.22,"square");if(h>=2)for(let d=0;d<4;d++)r(120,f+d*s,.2,.6,"sine",e,.3),d%2&&o(f+d*s,.16,1800,.25),o(f+d*s+s/2,.04,7e3,.12);if(h>=4&&h<c-1){let d=[659.3,587.3,523.3,587.3,659.3,784,659.3,523.3];for(let m=0;m<4;m++)r(d[(h*4+m)%8],f+m*s,s*.9,.06,"triangle")}}return r(55,c*s*4,3,.4,"sawtooth",e,.5),()=>{let h=Qe.currentTime;e.gain.setValueAtTime(e.gain.value,h),e.gain.linearRampToValueAtTime(1e-4,h+.4),setTimeout(()=>e.disconnect(),600)}}var vc=[0,1,3,6,10,16];function Si(n){_.crime+=n;let e=0;for(let t=0;t<vc.length;t++)_.crime>=vc[t]&&(e=t);e>_.wanted&&(_.wanted=e,_.lostTimer=0)}function Wn(n){_.wanted=Math.max(0,Math.min(5,n)),_.crime=vc[_.wanted],_.lostTimer=0}function s0(n,e,t){_.noises.push({x:n,z:e,r:t,t:_.time}),_.noises.length>30&&_.noises.shift()}function li(n,e,t,i=160){let s=_.camera.position,r=Math.hypot(s.x-n,s.y-e,s.z-t);return Math.max(0,1-r/i)}function Nf(n,e,t=1){fy(n,t),Xe("explosion",li(n.x,n.y,n.z,400));let i=_.camera.position.distanceTo(n);_.shake=Math.max(_.shake,1.4*Math.max(0,1-i/80)),s0(n.x,n.z,70);let s=9*t;for(let o of _.peds){if(o.dead)continue;let a=Math.hypot(o.pos.x-n.x,o.pos.z-n.z);a<s&&o.damage(220*(1-a/s),e,{x:(o.pos.x-n.x)/(a||1),z:(o.pos.z-n.z)/(a||1)},!0)}for(let o of _.vehicles){if(o.dead)continue;let a=Math.hypot(o.pos.x-n.x,o.pos.z-n.z);if(a<s&&a>.01){o.damage(900*(1-a/s),e),o.hp<=0&&(o.burn=Math.min(o.burn<0?99:o.burn,.4+Math.random()*1.2));let l=12*(1-a/s);o.vel.x+=(o.pos.x-n.x)/a*l,o.vel.z+=(o.pos.z-n.z)/a*l}}let r=_.player;if(r&&!r.dead){let o=r.getPos(),a=Math.hypot(o.x-n.x,o.z-n.z,(o.y-n.y)*.5);a<s&&r.damage(130*(1-a/s)+(a<.5?60:0),"explosion")}}var dr=40,yy=1e3,a0=new Map,l0=[],r0=0,_y=(n,e)=>(n+yy)*4096+(e+yy);function My(n,e,t,i,s){n.s=0,l0.push(n);for(let r=Math.floor(e/dr);r<=Math.floor(i/dr);r++)for(let o=Math.floor(t/dr);o<=Math.floor(s/dr);o++){let a=_y(r,o),l=a0.get(a);l||(l=[],a0.set(a,l)),l.push(n)}return n}var Zi=(n,e,t,i,s=200)=>My({t:0,x0:n,z0:e,x1:t,z1:i,h:s},n,e,t,i),Ji=(n,e,t,i=10)=>My({t:1,x:n,z:e,r:t,h:i},n-t,e-t,n+t,e+t),o0=[];function c0(n,e,t){r0++,o0.length=0;for(let i=Math.floor((n-t)/dr);i<=Math.floor((n+t)/dr);i++)for(let s=Math.floor((e-t)/dr);s<=Math.floor((e+t)/dr);s++){let r=a0.get(_y(i,s));if(r)for(let o of r)o.s!==r0&&(o.s=r0,o0.push(o))}return o0}function gs(n,e,t=0,i=null){let s=!1,r=0,o=0,a=c0(n.x,n.z,e+1);for(let l=0;l<a.length;l++){let c=a[l];if(!(t>c.h))if(c.t===0){let h=tt(n.x,c.x0,c.x1),f=tt(n.z,c.z0,c.z1),u=n.x-h,d=n.z-f,m=u*u+d*d;if(m<e*e){if(m>1e-8){let y=Math.sqrt(m),g=e-y;u/=y,d/=y,n.x+=u*g,n.z+=d*g,r+=u,o+=d}else{let y=n.x-c.x0,g=c.x1-n.x,p=n.z-c.z0,v=c.z1-n.z,S=Math.min(y,g,p,v);S===y?(n.x=c.x0-e,r-=1):S===g?(n.x=c.x1+e,r+=1):S===p?(n.z=c.z0-e,o-=1):(n.z=c.z1+e,o+=1)}s=!0}}else{let h=n.x-c.x,f=n.z-c.z,u=h*h+f*f,d=e+c.r;if(u<d*d&&u>1e-8){let m=Math.sqrt(u);h/=m,f/=m,n.x=c.x+h*d,n.z=c.z+f*d,r+=h,o+=f,s=!0}}}if(i){let l=Math.hypot(r,o)||1;i.hit=s,i.nx=r/l,i.nz=o/l}return s}function Uf(n,e,t=0){let i=c0(n,e,.1);for(let s of i)if(!(t>s.h)){if(s.t===0){if(n>s.x0&&n<s.x1&&e>s.z0&&e<s.z1)return s}else if((n-s.x)**2+(e-s.z)**2<s.r*s.r)return s}return null}function zf(n,e,t,i,s=1.5){let r=t-n,o=i-e,a=Math.hypot(r,o),l=c0((n+t)/2,(e+i)/2,a/2+1);for(let c=0;c<l.length;c++){let h=l[c];if(h.t!==0||s>h.h)continue;let f=.01,u=.99;if(Math.abs(r)<1e-9){if(n<=h.x0||n>=h.x1)continue}else{let d=(h.x0-n)/r,m=(h.x1-n)/r;if(d>m){let y=d;d=m,m=y}if(d>f&&(f=d),m<u&&(u=m),f>u)continue}if(Math.abs(o)<1e-9){if(e<=h.z0||e>=h.z1)continue}else{let d=(h.z0-e)/o,m=(h.z1-e)/o;if(d>m){let y=d;d=m,m=y}if(d>f&&(f=d),m<u&&(u=m),f>u)continue}return!1}return!0}var Bf=[],Of={},Ff=null,sn={beams:[],ball:null,dance:null,danceCtx:null,danceT:0,beatT:0,beat:0,club:null};function In(n,e,t,i=!0){let s=document.createElement("canvas");s.width=n,s.height=e;let r=s.getContext("2d");t(r,n,e);let o=new Is(s);return i&&(o.wrapS=o.wrapT=ii),o.colorSpace=ln,o.anisotropy=8,o.userData.canvas=s,o.userData.ctx=r,o}function pr(n,e,t,i,s){for(let r=0;r<s;r++){let o=(Math.random()-.5)*i;n.fillStyle=o>0?`rgba(255,255,255,${o})`:`rgba(0,0,0,${-o})`,n.fillRect(Math.random()*e,Math.random()*t,1+Math.random()*2,1+Math.random()*2)}}function bi(n,e=.3,t={}){return new Le({map:n,emissive:16777215,emissiveMap:n,emissiveIntensity:e,roughness:.75,...t})}function rw(){let n=In(256,256,(p,v,S)=>{for(let x=0;x<4;x++)for(let b=0;b<4;b++)p.fillStyle=(x+b)%2?"#d9dcdf":"#f2f2ef",p.fillRect(x*64,b*64,64,64);pr(p,v,S,.08,2500),p.strokeStyle="rgba(0,0,0,.25)",p.lineWidth=2;for(let x=0;x<=4;x++)p.beginPath(),p.moveTo(x*64,0),p.lineTo(x*64,S),p.moveTo(0,x*64),p.lineTo(v,x*64),p.stroke()}),e=In(512,512,(p,v,S)=>{p.fillStyle="#ece8e1",p.fillRect(0,0,v,S);for(let x=0;x<26;x++){p.strokeStyle=`rgba(110,105,100,${.08+Math.random()*.18})`,p.lineWidth=.6+Math.random()*1.8,p.beginPath();let b=Math.random()*v,T=Math.random()*S;p.moveTo(b,T);for(let M=0;M<8;M++)b+=(Math.random()-.3)*70,T+=(Math.random()-.5)*70,p.lineTo(b,T);p.stroke()}pr(p,v,S,.05,3e3),p.strokeStyle="rgba(80,70,60,.35)",p.lineWidth=2,p.strokeRect(1,1,v-2,S-2),p.beginPath(),p.moveTo(v/2,0),p.lineTo(v/2,S),p.moveTo(0,S/2),p.lineTo(v,S/2),p.stroke()}),t=(p,v)=>In(256,256,(S,x,b)=>{S.fillStyle=p,S.fillRect(0,0,x,b),pr(S,x,b,.05,1800),S.fillStyle=v,S.fillRect(0,b*.76,x,b*.24),S.fillStyle="rgba(255,255,255,.35)",S.fillRect(0,b*.755,x,3),S.fillStyle="rgba(0,0,0,.18)";for(let T=0;T<8;T++)S.fillRect(T*32,b*.77,2,b*.23)}),i=In(256,256,(p,v,S)=>{p.fillStyle="#e6e6e2",p.fillRect(0,0,v,S),p.strokeStyle="rgba(0,0,0,.15)";for(let x=0;x<=4;x++)p.beginPath(),p.moveTo(x*64,0),p.lineTo(x*64,S),p.moveTo(0,x*64),p.lineTo(v,x*64),p.stroke()}),s=In(256,256,(p,v,S)=>{p.fillStyle="#333",p.fillRect(0,0,v,S),p.fillStyle="#fff",p.fillRect(70,100,116,56)}),r=In(256,256,(p,v,S)=>{p.fillStyle="#d8d8d8",p.fillRect(0,0,v,S);let x=["#e63946","#f1c40f","#2a9d8f","#3a86ff","#ff7f11","#8338ec","#06d6a0","#ffffff","#c1121f","#1d3557"];for(let b=0;b<4;b++){let T=b*64;p.fillStyle="#9aa0a6",p.fillRect(0,T+56,v,8);let M=2;for(;M<v-4;){let E=8+Math.random()*18,C=22+Math.random()*28;p.fillStyle=x[Math.floor(Math.random()*x.length)],p.fillRect(M,T+56-C,E,C),p.fillStyle="rgba(255,255,255,.35)",p.fillRect(M+2,T+56-C+4,E-4,4),M+=E+2}}}),o=p=>In(256,256,(v,S,x)=>{v.fillStyle=p,v.fillRect(0,0,S,x);for(let b=0;b<70;b++){v.strokeStyle=`rgba(0,0,0,${Math.random()*.18})`,v.beginPath();let T=Math.random()*x;v.moveTo(0,T),v.bezierCurveTo(S/3,T+6,S*.6,T-6,S,T),v.stroke()}v.fillStyle="rgba(0,0,0,.3)";for(let b=0;b<4;b++)v.fillRect(0,b*64,S,2)}),a=In(128,128,(p,v,S)=>{p.fillStyle="#5f8f4e",p.fillRect(0,0,v,S);for(let x=0;x<16;x++)p.fillStyle=x%2?"#7fae63":"#4d7a3e",p.fillRect(0,x*8,v,3);p.fillStyle="#e8f0d0",p.fillRect(v*.42,0,v*.16,S)}),l=In(256,256,(p,v,S)=>{p.fillStyle="#2c1a3e",p.fillRect(0,0,v,S),pr(p,v,S,.06,1500),p.fillStyle="rgba(255,47,180,.18)";for(let x=0;x<4;x++)p.fillRect(x*64+20,0,3,S);p.fillStyle="#ff2fb4",p.fillRect(0,S*.42,v,4),p.fillStyle="#25e3ff",p.fillRect(0,S*.52,v,3)}),c=In(256,256,(p,v,S)=>{p.fillStyle="#2a1e36",p.fillRect(0,0,v,S),p.fillStyle="#ff2fb4",p.fillRect(0,S*.42,v,4),p.fillStyle="#25e3ff",p.fillRect(0,S*.52,v,3)}),h=In(256,256,(p,v,S)=>{p.fillStyle="#1b1210",p.fillRect(0,0,v,S);for(let x=0;x<3;x++){p.fillStyle="#5a3a22",p.fillRect(0,x*85+78,v,7);for(let b=4;b<v-8;b+=12){let T=34+Math.random()*26;p.fillStyle=["#2ecc71","#f39c12","#e74c3c","#ecf0f1","#9b59b6","#3498db"][Math.floor(Math.random()*6)],p.globalAlpha=.85,p.fillRect(b,x*85+78-T,8,T),p.fillRect(b+2.5,x*85+78-T-10,3,10),p.globalAlpha=1}}}),f=In(256,64,(p,v,S)=>{p.fillStyle="#111",p.fillRect(0,0,v,S);for(let x=0;x<24;x++)p.fillStyle=x%3?"#25e3ff":"#ff2fb4",p.fillRect(8+x*10,S-10-Math.random()*40,6,4);p.fillStyle="#ff2fb4",p.font="bold 26px Impact",p.fillText("DJ",112,30)},!1),u=In(256,256,(p,v,S)=>{p.fillStyle="#7a1526",p.fillRect(0,0,v,S),p.strokeStyle="#d4a017",p.lineWidth=8,p.strokeRect(14,14,v-28,S-28),p.lineWidth=2,p.strokeRect(30,30,v-60,S-60),pr(p,v,S,.1,2e3)},!1),d=In(128,128,(p,v,S)=>{p.fillStyle="#8d939b",p.fillRect(0,0,v,S),pr(p,v,S,.12,1500),p.strokeStyle="rgba(0,0,0,.25)",p.strokeRect(0,0,v,S)}),m=In(256,256,(p,v,S)=>{p.fillStyle="#3b2457",p.fillRect(0,0,v,S),pr(p,v,S,.08,2e3),p.fillStyle="rgba(0,0,0,.25)";for(let x=0;x<8;x++)p.fillRect(x*32,0,2,S);p.fillStyle="#ff2fb4",p.fillRect(0,S*.12,v,6),p.fillStyle="#25e3ff",p.fillRect(0,S*.2,v,4)}),y=In(256,256,(p,v,S)=>{p.fillStyle="#1a0f26",p.fillRect(0,0,v,S),p.fillStyle="#ff2fb4",p.fillRect(0,S*.12,v,6),p.fillStyle="#25e3ff",p.fillRect(0,S*.2,v,4)}),g=In(128,128,()=>{},!0);sn.dance=g,sn.danceCtx=g.userData.ctx,Sy(0),Ff={iTile:bi(n,.32,{roughness:.35}),iMarble:bi(e,.3,{roughness:.18,metalness:.05}),iWall:bi(t("#efe6d2","#8c6a4a"),.3),iWallBank:bi(t("#e9e1cf","#5a3a22"),.32),iWallJewel:bi(t("#1f3b4d","#d4a017"),.38),iWallGreen:bi(t("#e8f3ea","#2d6a3e"),.3),iCeil:new Le({map:i,emissive:16774880,emissiveMap:s,emissiveIntensity:1.6,roughness:.9}),iShelf:bi(r,.4),iCounter:bi(o("#6b4428"),.25,{roughness:.5}),iWoodDark:bi(o("#2a1a12"),.3,{roughness:.4}),iSteel:new Le({map:d,color:13620442,metalness:.85,roughness:.32,emissive:2237480}),iCash:bi(a,.35),iGlass:new Le({color:13627391,transparent:!0,opacity:.22,roughness:.05,metalness:.3,depthWrite:!1}),iClubWall:new Le({map:l,emissive:16777215,emissiveMap:c,emissiveIntensity:1.4,roughness:.8}),iClubCeil:new Le({color:722704,roughness:1}),iBottles:bi(h,.7),iDJ:new Le({map:f,emissive:16777215,emissiveMap:f,emissiveIntensity:1.3}),iDance:new Le({map:g,emissive:16777215,emissiveMap:g,emissiveIntensity:1.5,roughness:.3}),iRug:bi(u,.3),iBlack:new Le({color:1118481,roughness:.6}),iSofa:bi(In(64,64,p=>{p.fillStyle="#8a1538",p.fillRect(0,0,64,64),pr(p,64,64,.15,300)}),.35),iClubExt:new Le({map:m,roughness:.8,emissive:16777215,emissiveMap:y,emissiveIntensity:1.2}),iCanopy:new Le({color:15921906,emissive:16777215,emissiveIntensity:.9,roughness:.6}),iRedPaint:new Le({color:13111342,roughness:.5,metalness:.2})}}function Sy(n){let e=sn.danceCtx,t=8,i=128/t,s=["#ff2fb4","#25e3ff","#ffe600","#7c3aed","#00ff88","#ff6a00"];for(let r=0;r<t;r++)for(let o=0;o<t;o++){let a=(r*7+o*3+Math.floor(n*2))%9;e.fillStyle=a<6?s[(a+Math.floor(n))%s.length]:"#140c1e",e.fillRect(r*i+1,o*i+1,i-2,i-2)}e.fillStyle="#000";for(let r=0;r<=t;r++)e.fillRect(r*i-1,0,2,128),e.fillRect(0,r*i-1,128,2);sn.dance&&(sn.dance.needsUpdate=!0)}var Bs=n=>Ff&&Ff[n]||Hs[n];function ow(n){return Of[n]||(Of[n]={pos:[],nor:[],uv:[]})}function h0(n,e,t,i,s,r,o){let a=ow(n);for(let l of[0,1,2,0,2,3]){let c=[e,t,i,s][l];a.pos.push(c[0],c[1],c[2]),a.nor.push(r[0],r[1],r[2]),a.uv.push(o[l][0],o[l][1])}}function aw(n,e,t,i,s,r,o,a={}){let l=a.s||2,c=a.vs||l,h=[[[0,0,1],(e+i)/2,s,(u,d,m)=>[[e/u,d],[i/u,d],[i/u,m],[e/u,m]],[[e,r,s],[i,r,s],[i,o,s],[e,o,s]]],[[0,0,-1],(e+i)/2,t,(u,d,m)=>[[-i/u,d],[-e/u,d],[-e/u,m],[-i/u,m]],[[i,r,t],[e,r,t],[e,o,t],[i,o,t]]],[[1,0,0],i,(t+s)/2,(u,d,m)=>[[-s/u,d],[-t/u,d],[-t/u,m],[-s/u,m]],[[i,r,s],[i,r,t],[i,o,t],[i,o,s]]],[[-1,0,0],e,(t+s)/2,(u,d,m)=>[[t/u,d],[s/u,d],[s/u,m],[t/u,m]],[[e,r,t],[e,r,s],[e,o,s],[e,o,t]]]];for(let[u,d,m,y,g]of h){let p=a.inKey&&a.ic&&u[0]*(a.ic[0]-d)+u[2]*(a.ic[1]-m)>0,v=p?a.inKey:n,S=p?l:a.os||l,x=p?c:a.ovs||c;h0(v,g[0],g[1],g[2],g[3],u,y(S,r/x,o/x))}let f=a.ts||l;return h0(a.top||n,[e,o,s],[i,o,s],[i,o,t],[e,o,t],[0,1,0],[[e/f,-s/f],[i/f,-s/f],[i/f,-t/f],[e/f,-t/f]]),a.bottom!==!1&&h0(a.bottom||n,[e,r,t],[i,r,t],[i,r,s],[e,r,s],[0,-1,0],[[e/f,t/f],[i/f,t/f],[i/f,s/f],[e/f,s/f]]),a.collide?Zi(e,t,i,s,a.ch??o):null}var yc=class{constructor(e,t,i,s){this.x=e,this.z=t,this.fx=i,this.fz=s,this.rx=-s,this.rz=i}p(e,t){return[this.x+this.fx*e+this.rx*t,this.z+this.fz*e+this.rz*t]}v(e,t){let[i,s]=this.p(e,t);return{x:i,z:s}}rect(e,t,i,s){let[r,o]=this.p(e,i),[a,l]=this.p(t,s);return[Math.min(r,a),Math.min(o,l),Math.max(r,a),Math.max(o,l)]}box(e,t,i,s,r,o,a,l){let[c,h,f,u]=this.rect(t,i,s,r);return aw(e,c,h,f,u,o,a,l)}yaw(){return Math.atan2(this.fx,this.fz)}yawR(){return Math.atan2(this.rx,this.rz)}};function u0(n,e,t,i,s){let o=n.p(-t/2,0),a=s.door||2.4,l=s.doorH||3,c=s.ext,h=s.int,f=i+.35,u=!c.startsWith("i"),d=(S,x,b,T,M=0,E=f,C=!0)=>n.box(c,S,x,b,T,M,E,{inKey:h,ic:o,s:3,vs:s.vs||i,os:u?32:3,ovs:u?28:i,collide:C,top:"roof",bottom:!1});n.box(s.floor,-t,0,-e/2,e/2,0,.105,{top:s.floor,ts:s.fs||2,bottom:!1}),n.box(c,-t,0,-e/2,e/2,i,f,{top:"roof",bottom:s.ceil,ts:4,s:u?32:3,vs:u?28:i}),d(-t,-t+.3,-e/2,e/2),d(-t,0,-e/2,-e/2+.3),d(-t,0,e/2-.3,e/2),d(-.3,0,-e/2,-a/2),d(-.3,0,a/2,e/2),d(-.3,0,-a/2,a/2,l,f,!1),n.box("iBlack",-1.4,.6,-a/2,a/2,.02,.115,{bottom:!1});let[m,y,g,p]=n.rect(-t+.3,-.3,-e/2+.3,e/2-.3),v={id:s.id,x0:m,z0:y,x1:g,z1:p,ceil:i,F:n,door:{o:n.v(1.6,0),i:n.v(-1.6,0),d:n.v(0,0)},doorRect:n.rect(-.6,.2,-a/2-.1,a/2+.1)};return Bf.push(v),v}var f0=(n,e,t,i,s,r,o,a,l,c=.9)=>{let[h,f]=n.p(e,t);return ji(o,h,i,f,s,r,n.yaw(),a,l,c)};function mr(n,e={}){let t=new yc(n.x,n.z,n.fx,n.fz),i=e.W||14,s=e.D||12,r=4.2,o=u0(t,i,s,r,{id:n.id,ext:e.ext||"house2",int:e.int||"iWall",floor:e.floor||"iTile",ceil:"iCeil"}),a=-s+3.4;if(t.box("iCounter",a-.45,a+.45,-i/2+.3,2.6,0,1.05,{collide:!0,s:1.5}),t.box("iSteel",a-.3,a+.1,-1.9,-1.2,1.05,1.32,{}),e.glass&&t.box("iGlass",a-.05,a+.05,-i/2+.3,2.6,1.05,2.5,{collide:!0,ch:2.5}),e.noShelves?t.box("iWoodDark",-s+.3,-s+.85,-i/2+.4,i/2-.4,0,2,{s:2}):t.box("iShelf",-s+.3,-s+.85,-i/2+.4,i/2-.4,0,2.4,{s:2.2,vs:2.4,top:"iCounter"}),!e.noShelves){t.box("iShelf",a+1.2,-1.3,-i/2+.3,-i/2+.85,0,2.2,{collide:!0,s:2.2,vs:2.2,top:"iCounter"}),t.box("iShelf",a+1.2,-1.3,i/2-.85,i/2-.3,0,2.2,{collide:!0,s:2.2,vs:2.2,top:"iCounter"});for(let l of[-2.8,2.8])t.box("iShelf",a+1.6,-2.2,l-.4,l+.4,0,1.6,{collide:!0,s:2.2,vs:1.6,top:"iCounter"})}return n.clerkPos=t.p(a-1.1,-.6),n.clerkH=t.yaw(),n.robPos=t.p(a+1,-.6),n.interior=o,o.site=n,e.awn&&t.box(e.awn,0,2.2,-i/2,i/2,3.15,3.3,{s:3}),f0(t,.06,0,3.75,Math.min(i-2,10),.95,e.sign||n.name.toUpperCase(),e.bg||"#c8102e",e.fg||"#fff",.9),{F:t,I:o,W:i,D:s,H:r}}function by(n){let{F:e}=mr(n,{W:12,D:10,ext:"house6",awn:"cRed",sign:"BOMBA ISLA \xB7 TIENDA",bg:"#c8102e"});e.box("iRedPaint",3,13,-8,8,4.6,5.1,{bottom:"iCanopy",s:4});for(let s of[4,12])for(let r of[-7,7]){e.box("iSteel",s-.2,s+.2,r-.2,r+.2,0,4.6);let[o,a]=e.p(s,r);Ji(o,a,.3,4.6)}for(let s of[-3.2,3.2])e.box("roof",7,9,s-.6,s+.6,0,.25,{collide:!0}),e.box("iRedPaint",7.6,8.4,s-.35,s+.35,.25,1.75,{collide:!0}),e.box("iBlack",7.55,8.45,s-.2,s+.2,1.1,1.5,{});let[t,i]=e.p(13.5,8.5);ji("BOMBA ISLA",t,6.2,i,5,1.4,e.yaw(),"#c8102e","#fff",1)}function Ty(n){mr(n,{ext:"house0",int:"iWallGreen",awn:"cGreen",sign:"\u271A FARMACIA LOS CORALES",bg:"#1b7a3a"})}function Ey(n){let{F:e,D:t}=mr(n,{W:11,D:9,ext:"hotel",int:"iWallBank",floor:"iMarble",glass:!0,noShelves:!0,sign:"CASA DE CAMBIO CARIBE \xB7 US$ \u20AC",bg:"#0f3d2e",fg:"#ffd700"});n.guardPos=e.p(-2.2,4),n.guardH=e.yaw(),e.box("iSteel",-t+.9,-t+1.8,3.4,4.6,0,1.4,{collide:!0})}function wy(n){let e=new yc(n.x,n.z,n.fx,n.fz),t=26,i=28,s=7.5,r=u0(e,t,i,s,{id:n.id,ext:"hotel",int:"iWallBank",floor:"iMarble",fs:3,ceil:"iCeil",door:3.2,doorH:3.6,vs:7.5});n.interior=r,r.site=n,e.box("sidewalk",0,3.2,-9.5,9.5,0,.3,{s:4});for(let x of[-8,-4.5,4.5,8]){e.box("gold",1,1.7,x-.35,x+.35,.3,9,{});let[b,T]=e.p(1.35,x);Ji(b,T,.45,9)}e.box("gold",0,2.2,-9.5,9.5,9,9.8,{s:4}),e.box("gold",-i,0,-t/2-.2,t/2+.2,s+.35,s+.95,{s:4}),f0(e,.1,0,5.6,14,2.4,"BANCO DEL ESTE","#0f3d2e","#ffd700",1),e.box("iRug",-11,-.6,-2.2,2.2,.105,.12,{top:"iRug",ts:100,bottom:!1});for(let x of[-4,-8.5])for(let b of[-7.5,7.5]){e.box("gold",x-.4,x+.4,b-.4,b+.4,0,s,{s:1});let[T,M]=e.p(x,b);Ji(T,M,.5,s)}for(let x of[-10.5,10.5])e.box("iWoodDark",-6.6,-4.4,x-.5,x+.5,0,.5,{collide:!0});let o=-12;e.box("iCounter",o-.5,o+.5,-t/2+.3,8.6,0,1.15,{collide:!0,ch:2.6,s:1.5}),e.box("iGlass",o-.06,o+.06,-t/2+.3,8.6,1.15,2.6,{});for(let x of[-8,-3,2])e.box("iSteel",o-.4,o-.05,x-.35,x+.35,1.15,1.4,{});n.tellers=[-8,-3,2].map(x=>({p:e.p(o-1.3,x),h:e.yaw()})),n.guards=[[-2.5,-5.5],[-2.5,5.5]].map(([x,b])=>({p:e.p(x,b),h:e.yaw()})),n.robPos=e.p(o+1.3,-3);for(let x of[-15.5,-18.5])e.box("iWoodDark",x-.6,x+.6,-11.5,-9.3,0,.8,{collide:!0}),e.box("iBlack",x-.15,x+.25,-10.8,-10,.8,1.25,{});let a=-20.4,l=6.5;e.box("iSteel",a-.6,a,-l,-1.9,0,s,{collide:!0,s:2}),e.box("iSteel",a-.6,a,1.9,l,0,s,{collide:!0,s:2}),e.box("iSteel",a-.6,a,-1.9,1.9,3.5,s,{s:2}),e.box("iSteel",-i+.3,a,-l,-l+.5,0,s,{collide:!0,s:2}),e.box("iSteel",-i+.3,a,l-.5,l,0,s,{collide:!0,s:2}),e.box("iSteel",-i+.3,a-.6,-l+.5,l-.5,.105,.13,{top:"iSteel",ts:2,bottom:!1});for(let x of[-5.6,5.6]){e.box("iSteel",-27.4,-21.6,x-.4,x+.4,0,2.6,{collide:!0});for(let b=0;b<3;b++)for(let T=-27;T<-22;T+=.62)e.box("gold",T,T+.5,x-.3,x+.3,.55+b*.75,.75+b*.75,{})}let c=new Ot,[h,f]=e.p(a+.32,1.95);c.position.set(h,0,f),c.rotation.y=e.yawR()+Math.PI/2;let u=new Ot,d=new oe(new Ct(1.75,1.75,.6,40),Bs("iSteel"));d.rotation.x=Math.PI/2;let m=new oe(new Ii(1.6,.09,8,40),Bs("gold"));m.position.z=.32,u.add(d,m);for(let x=0;x<3;x++){let b=new oe(new Ue(1.6,.1,.1),Bs("gold"));b.position.z=.4,b.rotation.z=x*Math.PI/3,u.add(b)}let y=new oe(new Ct(.22,.22,.25,16),Bs("gold"));y.rotation.x=Math.PI/2,y.position.z=.42,u.add(y);for(let x=0;x<10;x++){let b=new oe(new Ct(.08,.08,.3,8),Bs("iSteel")),T=x/10*Math.PI*2;b.position.set(Math.cos(T)*1.75,Math.sin(T)*1.75,0),b.rotation.z=T+Math.PI/2,u.add(b)}u.position.set(-1.95,1.8,0),u.traverse(x=>{x.isMesh&&(x.castShadow=!0,x.receiveShadow=!0)}),c.add(u),_.scene.add(c),_.buildingMeshes.push(d);let[g,p,v,S]=e.rect(a-.6,a,-1.9,1.9);n.vault={pivot:c,base:c.rotation.y,open:0,target:0,col:Zi(g,p,v,S,3.5),drillPos:e.p(a+1.1,0),sparkPos:e.p(a+.45,.2)},n.loot=[];for(let x of[-23.2,-25.8])for(let b of[-2.6,0,2.6]){let T=new Ot,M=new oe(new Ue(1.1,.5,.7),Bs("iSteel"));M.position.y=.4,T.add(M);for(let A=0;A<6;A++){let D=new oe(new Ue(.32,.14,.2),Bs("iCash"));D.position.set(-.35+A%3*.35,.72+Math.floor(A/3)*.15,A%2?.12:-.12),T.add(D)}let[E,C]=e.p(x,b);T.position.set(E,0,C),T.rotation.y=e.yaw(),T.traverse(A=>{A.isMesh&&(A.castShadow=!0)}),_.scene.add(T),n.loot.push({g:T,x:E,z:C,taken:!1})}}function Ry(n){let t=mr(n,{W:12,D:10,ext:"house1",int:"iWallJewel",floor:"iMarble",noShelves:!0,sign:"JOYER\xCDA CORAL \xB7 ORO Y DIAMANTES",bg:"#0b1f33",fg:"#ffd700"}).F;n.cases=[];let i=[16766720,14743551,16726891,5032432,8191851];for(let s of[-2.9,-5.1])for(let r of[-3.4,0,3.4]){t.box("iCounter",s-.4,s+.4,r-.75,r+.75,0,.92,{collide:!0,ch:1.4});let[o,a]=t.p(s,r),l=new oe(new Ue(1.5,.48,.8),Bs("iGlass"));l.position.set(o,1.16,a),l.rotation.y=t.yawR(),_.scene.add(l);let c=new Ot;for(let h=0;h<7;h++){let f=new oe(h%3?new vl(.06):new Ii(.07,.022,6,14),new Le({color:i[h%i.length],metalness:.9,roughness:.15,emissive:i[h%i.length],emissiveIntensity:.25}));f.position.set(-.55+h*.18,.99,h%2?.12:-.12),h%3||(f.rotation.x=Math.PI/2),c.add(f)}c.position.set(o,0,a),c.rotation.y=t.yawR(),_.scene.add(c),n.cases.push({x:o,z:a,glass:l,loot:c,broken:!1})}n.robPos=null}function Ay(n){let e=new yc(n.x,n.z,n.fx,n.fz),t=26,i=22,s=6,r=u0(e,t,i,s,{id:n.id,ext:"iClubExt",int:"iClubWall",floor:"iWoodDark",ceil:"iClubCeil",door:2.6,vs:6});n.interior=r,r.site=n,f0(e,.08,0,4.4,12,2.2,"CLUB MEDUSA","#120018","#ff2fb4",1.6),e.box("gold",.8,1,-4.5,-1.6,0,1,{}),e.box("iRedPaint",.85,.95,-4.4,-1.7,.75,.85,{}),e.box("iDance",-14,-6,-5,5,.105,.14,{top:"iDance",ts:10,bottom:!1}),e.box("iDJ",-20.6,-19.2,-3,3,0,1.25,{collide:!0,s:6,vs:1.25,top:"iBlack"});for(let f of[-5,5])e.box("iBlack",-21.3,-20.1,f-.7,f+.7,0,2.8,{collide:!0});e.box("iCounter",-17,-5,-10.8,-10,0,1.1,{collide:!0,s:1.5}),e.box("iBottles",-17,-5,-12.7,-12.2,0,2.6,{s:3,vs:2.6,top:"iCounter"});for(let f of[-5,-9,-13])e.box("iSofa",f-1.3,f+1.3,11.2,12.6,0,.75,{collide:!0,s:1});e.box("iClubWall",-17.3,-17,7,8.4,0,s,{collide:!0,s:3,vs:6}),e.box("iClubWall",-17.3,-17,10.4,t/2-.3,0,s,{collide:!0,s:3,vs:6}),e.box("iClubWall",-17.3,-17,8.4,10.4,3,s,{s:3,vs:6}),e.box("iClubWall",-i+.3,-17,7,7.3,0,s,{collide:!0,s:3,vs:6}),e.box("iWoodDark",-20.4,-19.4,8.2,10.2,0,.8,{collide:!0}),e.box("iSteel",-21.6,-20.7,11,12.4,0,1.4,{collide:!0}),e.box("gold",-20.72,-20.66,11.5,11.9,.6,.9,{}),n.robPos=e.p(-19.8,11.6),n.bartender={p:e.p(-11,-11.4),h:e.yawR()},n.bouncers=[{p:e.p(1.6,2.4),h:e.yaw()},{p:e.p(-15.5,9.4),h:e.yaw()}],n.dancers=[];for(let f=0;f<9;f++)n.dancers.push({p:e.p(-7-Math.random()*6,-4+Math.random()*8),h:Math.random()*6.28});let o=f=>new Cn({color:f,transparent:!0,opacity:.16,blending:ri,depthWrite:!1,side:pn}),a=new qi(1.6,5.6,20,1,!0).translate(0,-2.8,0);[[-7,-3,16723892],[-7,3,2483199],[-13,-3,2483199],[-13,3,16770560]].forEach(([f,u,d],m)=>{let y=new oe(a,o(d)),[g,p]=e.p(f,u);y.position.set(g,s-.05,p),y.raycast=()=>{},_.scene.add(y),sn.beams.push({m:y,ph:m*1.7})});let l=new oe(new gl(.45,1),new Le({color:14540253,metalness:1,roughness:.1,flatShading:!0,emissive:3355443})),[c,h]=e.p(-10,0);l.position.set(c,s-.8,h),_.scene.add(l),sn.ball=l,sn.club={x:e.p(-10,0)[0],z:e.p(-10,0)[1],I:r}}function Cy(){for(let n in Of){let e=Of[n];if(!e.pos.length)continue;let t=new At;t.setAttribute("position",new Ye(e.pos,3)),t.setAttribute("normal",new Ye(e.nor,3)),t.setAttribute("uv",new Ye(e.uv,2)),t.computeBoundingSphere();let i=new oe(t,Bs(n)),s=i.material.transparent;i.castShadow=!s&&n!=="iDance"&&n!=="iRug",i.receiveShadow=!s,i.matrixAutoUpdate=!1,i.updateMatrix(),s&&(i.renderOrder=2),_.scene.add(i),s||_.buildingMeshes.push(i)}}function Py(){Ff||rw()}function ks(n,e){for(let t of Bf)if(n>t.x0&&n<t.x1&&e>t.z0&&e<t.z1)return t;return null}function Iy(n,e){let t=ks(n.x,n.z),i=ks(e.x,e.z);return t===i?null:t?Math.hypot(n.x-t.door.i.x,n.z-t.door.i.z)>1.3?t.door.i:t.door.o:Math.hypot(n.x-i.door.o.x,n.z-i.door.o.z)>1.3?i.door.o:i.door.i}function Dy(n,e){for(let t of Bf){let[i,s,r,o]=t.doorRect,a=Math.max(i,Math.min(n.x,r)),l=Math.max(s,Math.min(n.z,o)),c=n.x-a,h=n.z-l,f=c*c+h*h;if(f>=e*e)continue;if(f<1e-8){let d=t.F.fx,m=t.F.fz;return n.x=a+d*e,n.z=l+m*e,{nx:d,nz:m}}let u=Math.sqrt(f);return c/=u,h/=u,n.x=a+c*e,n.z=l+h*e,{nx:c,nz:h}}return null}function Ly(n){let e=_.player,t=e.getPos();for(let r of Bf){let o=r.site&&r.site.vault;o&&o.open!==o.target&&(o.open+=Math.sign(o.target-o.open)*Math.min(Math.abs(o.target-o.open),n*.55),o.pivot.rotation.y=o.base-o.open*1.75,o.col.h=o.open>.35?-1:3.5)}let i=sn.club;if(!i)return;let s=Math.hypot(t.x-i.x,t.z-i.z);if(!(s>140)){sn.danceT+=n,sn.danceT>.25&&(sn.danceT=0,Sy(_.time));for(let r of sn.beams)r.m.rotation.x=Math.sin(_.time*.9+r.ph)*.55,r.m.rotation.z=Math.cos(_.time*.7+r.ph)*.55;if(sn.ball&&(sn.ball.rotation.y+=n*1.2),!i.quiet&&(sn.beatT-=n,sn.beatT<=0)){sn.beatT+=60/124/2;let o=ks(t.x,t.z)===i.I?.9:Math.max(0,1-s/60)*.35;o>.02&&(sn.beat%2===0?Xe("kick",o):Xe("hat",o),sn.beat%4===2&&Xe("bass",o*.6)),sn.beat++}}}function d0(n){sn.club&&(sn.club.quiet=n)}var va=class n extends oe{constructor(){let e=n.SkyShader,t=new Ht({name:e.name,uniforms:Un.clone(e.uniforms),vertexShader:e.vertexShader,fragmentShader:e.fragmentShader,side:Nn,depthWrite:!1});super(new Ue(1,1,1),t),this.isSky=!0}};va.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new I},cloudScale:{value:2e-4},cloudSpeed:{value:2e-5},cloudCoverage:{value:.4},cloudDensity:{value:.4},cloudElevation:{value:.5},showSunDisc:{value:1},time:{value:0}},vertexShader:`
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

		}`};var Vt=[-450,-250,-50,150,350],Rt=8,Xn=-450,Ti=350,_a=440,Ki=-1,y0=Vt.flatMap(n=>[n-10.5,n+10.5]).sort((n,e)=>n-e),Ve={x0:452,x1:600,z:520,hw:3.5},Qi={minX:-690,maxX:505,minZ:-690,maxZ:690},an={x0:-640,x1:-100,z0:-620,z1:-580},ut={spawn:{x:188,z:96,h:-Math.PI/2},save:{x:194,z:96},hospital:{x:-68,z:-110},police:{x:-272,z:-300},shop:{x:-64,z:96},dealer:{x:125,z:-100},marina:{x:415,z:520},casino:{x:376,z:-196},gang:{x:-575,z:205},airport:{x:-380,z:-475},plane:{x:-600,z:-600,h:Math.PI/2}},Vs=[],En=[{id:"colmado1",name:"Colmado La Esquina",type:"store",x:-200,z:164.5,fx:0,fz:-1,time:9,cash:[900,1800],stars:2},{id:"super1",name:"S\xFAper B\xE1varo",type:"store",x:200,z:-262.5,fx:0,fz:1,time:11,cash:[1500,2800],stars:2},{id:"colmado2",name:"Colmado Don Pepe",type:"store",x:-264.5,z:0,fx:1,fz:0,time:9,cash:[900,1800],stars:2},{id:"banco",name:"Banco del Este",type:"bank",x:-7,z:4,fx:-1,fz:0,time:20,cash:[18e3,3e4],stars:4},{id:"joyeria",name:"Joyer\xEDa Coral",type:"jewel",x:140.5,z:4,fx:1,fz:0,cash:[700,1500],stars:3},{id:"bomba",name:"Bomba Isla",type:"store",x:-222,z:4,fx:-1,fz:0,time:8,cash:[700,1500],stars:2},{id:"farmacia",name:"Farmacia Los Corales",type:"store",x:296,z:159.5,fx:0,fz:-1,time:10,cash:[1200,2200],stars:2},{id:"cambio",name:"Casa de Cambio Caribe",type:"store",x:296,z:-59.5,fx:0,fz:1,time:14,cash:[4e3,7e3],stars:3,guard:!0},{id:"club",name:"Club Medusa",type:"safe",x:340.5,z:96,fx:1,fz:0,time:16,cash:[8e3,14e3],stars:3}];function _0(n){let e=_.time%34;return n==="z"?e<14?"g":e<17?"y":"r":e>=17&&e<31?"g":e>=31?"y":"r"}var p0={},zy=[],Oy=[],bt=qv(20261202),Ut=(n,e)=>n+bt()*(e-n),m0=n=>n[Math.floor(bt()*n.length)];function Yt(n,e){return n>Ve.x0&&n<Ve.x1&&Math.abs(e-Ve.z)<Ve.hw?.8:n<=_a?0:-(n-_a)*(3/160)}function Fy(n,e){return n>Ve.x0&&n<Ve.x1-2&&Math.abs(e-Ve.z)<=Ve.hw-.5}function Qn(n,e,t,i=!0){let s=document.createElement("canvas");s.width=n,s.height=e;let r=s.getContext("2d");t(r,n,e);let o=new Is(s);return i&&(o.wrapS=o.wrapT=ii),o.colorSpace=ln,o.anisotropy=8,o}function ci(n,e,t,i,s,r){n.fillStyle=i,n.fillRect(0,0,e,t);for(let o=0;o<r;o++){let a=(bt()-.5)*s;n.fillStyle=a>0?`rgba(255,255,255,${a})`:`rgba(0,0,0,${-a})`,n.fillRect(bt()*e,bt()*t,1+bt()*2,1+bt()*2)}}function ya(n,e){return Qn(512,512,t=>{let i=s=>bt()<.38?s?`rgb(255,${200+bt()*40|0},${120+bt()*60|0})`:`rgb(${200+bt()*40|0},225,255)`:"#000";if(e)t.fillStyle="#000",t.fillRect(0,0,512,512);else if(n==="hotel")ci(t,512,512,"#efe7d6",.08,3e3);else if(n==="glass"){let s=t.createLinearGradient(0,0,512,512);s.addColorStop(0,"#1b3a5a"),s.addColorStop(.5,"#3d6d93"),s.addColorStop(1,"#16304b"),t.fillStyle=s,t.fillRect(0,0,512,512)}else ci(t,512,512,"#f6f3ec",.06,2500);for(let s=0;s<8;s++)for(let r=0;r<8;r++){let o=r*64,a=s*64;if(n==="hotel"){if(e){t.fillStyle=i(!0),t.fillRect(o+10,a+12,44,34);continue}let l=t.createLinearGradient(o,a+12,o,a+46);l.addColorStop(0,"#2c4a63"),l.addColorStop(1,"#7aa3c2"),t.fillStyle=l,t.fillRect(o+10,a+12,44,34),t.fillStyle="#ffffff",t.fillRect(o+4,a+50,56,6),t.strokeStyle="rgba(255,255,255,0.9)",t.lineWidth=1.5,t.beginPath(),t.moveTo(o+4,a+38),t.lineTo(o+60,a+38),t.stroke();for(let c=0;c<8;c++)t.beginPath(),t.moveTo(o+6+c*7.5,a+38),t.lineTo(o+6+c*7.5,a+50),t.stroke()}else if(n==="glass"){if(e){t.fillStyle=i(!1),t.fillRect(o+2,a+2,60,60);continue}t.strokeStyle="#9fb6c8",t.lineWidth=2,t.strokeRect(o+1,a+1,62,62),t.fillStyle="rgba(255,255,255,0.06)",t.fillRect(o+2,a+2,30,60)}else{if(e){t.fillStyle=i(!0),t.fillRect(o+20,a+16,24,30);continue}t.fillStyle="#34536b",t.fillRect(o+20,a+16,24,30),t.fillStyle="#ffffff",t.fillRect(o+31,a+16,2,30),t.fillRect(o+20,a+30,24,2),t.fillStyle="#7a5230",t.fillRect(o+11,a+16,8,30),t.fillRect(o+45,a+16,8,30),t.fillStyle="rgba(0,0,0,0.12)",t.fillRect(o+18,a+46,28,3)}}})}var dt=null;function lw(){dt={},dt.asphalt=Qn(256,256,(n,e,t)=>ci(n,e,t,"#3a3d42",.18,9e3)),dt.road=Qn(256,512,(n,e,t)=>{ci(n,e,t,"#3a3d42",.18,14e3),n.fillStyle="#e8e8e8",n.fillRect(8,0,4,t),n.fillRect(e-12,0,4,t),n.fillStyle="#e6b800",n.fillRect(e/2-6,0,4,t),n.fillRect(e/2+2,0,4,t)}),dt.inter=Qn(256,256,(n,e,t)=>{ci(n,e,t,"#3a3d42",.18,9e3),n.fillStyle="rgba(235,235,235,0.9)";for(let i=0;i<8;i++)n.fillRect(20+i*28,4,14,26),n.fillRect(20+i*28,t-30,14,26),n.fillRect(4,20+i*28,26,14),n.fillRect(e-30,20+i*28,26,14)},!1),dt.sidewalk=Qn(128,128,(n,e,t)=>{ci(n,e,t,"#b9b5ad",.12,2500),n.strokeStyle="rgba(0,0,0,0.18)",n.lineWidth=2,n.strokeRect(0,0,e,t),n.beginPath(),n.moveTo(e/2,0),n.lineTo(e/2,t),n.moveTo(0,t/2),n.lineTo(e,t/2),n.stroke()}),dt.grass=Qn(256,256,(n,e,t)=>{ci(n,e,t,"#3f7d2c",.25,16e3);for(let i=0;i<300;i++)n.fillStyle=`rgba(${90+bt()*40|0},${140+bt()*50|0},60,0.5)`,n.fillRect(bt()*e,bt()*t,1,4)}),dt.lawn=Qn(256,256,(n,e,t)=>{ci(n,e,t,"#4b8f33",.22,14e3),n.fillStyle="rgba(255,255,255,0.05)",n.fillRect(0,0,e/2,t)}),dt.sand=Qn(256,256,(n,e,t)=>ci(n,e,t,"#e9d8b0",.18,18e3)),dt.runway=Qn(512,256,(n,e,t)=>{ci(n,e,t,"#2f3134",.15,12e3),n.fillStyle="#f0f0f0",n.fillRect(0,10,e,5),n.fillRect(0,t-15,e,5),n.fillRect(40,t/2-3,180,6),n.fillRect(296,t/2-3,180,6)}),dt.parking=Qn(128,128,(n,e,t)=>{ci(n,e,t,"#45484d",.15,3e3),n.fillStyle="#eee",n.fillRect(0,0,3,t*.45),n.fillRect(0,t*.55,3,t*.45)}),dt.concrete=Qn(128,128,(n,e,t)=>ci(n,e,t,"#a7a39c",.15,2500)),dt.wood=Qn(128,128,(n,e,t)=>{ci(n,e,t,"#8a6440",.15,2e3),n.fillStyle="rgba(0,0,0,0.25)";for(let i=0;i<8;i++)n.fillRect(0,i*16,e,2)}),dt.thatch=Qn(128,128,(n,e,t)=>{ci(n,e,t,"#9b7a45",.25,3e3),n.strokeStyle="rgba(60,40,15,0.5)";for(let i=0;i<60;i++){n.beginPath();let s=bt()*e;n.moveTo(s,bt()*t),n.lineTo(s+bt()*4-2,bt()*t),n.stroke()}}),dt.pool=Qn(128,128,(n,e,t)=>{n.fillStyle="#29b6d6",n.fillRect(0,0,e,t),n.strokeStyle="rgba(255,255,255,0.35)",n.lineWidth=2;for(let i=0;i<12;i++)n.beginPath(),n.arc(bt()*e,bt()*t,6+bt()*12,0,Math.PI*1.2),n.stroke()}),dt.hotel=ya("hotel",!1),dt.hotelE=ya("hotel",!0),dt.glass=ya("glass",!1),dt.glassE=ya("glass",!0),dt.house=ya("house",!1),dt.houseE=ya("house",!0)}var Hs=null;function cw(){let n=(t,i,s={})=>{let r=new Le({map:t,emissiveMap:i,emissive:16777215,emissiveIntensity:0,roughness:.8,...s});return zy.push(r),r};Hs={hotel:n(dt.hotel,dt.hotelE),glass:n(dt.glass,dt.glassE,{roughness:.12,metalness:.75}),roof:new Le({map:dt.concrete,roughness:.95}),tile:new Le({color:11817770,roughness:.85}),thatch:new Le({map:dt.thatch,roughness:1}),wood:new Le({map:dt.wood,roughness:.9}),road:new Le({map:dt.road,roughness:.92}),inter:new Le({map:dt.inter,roughness:.92}),asphalt:new Le({map:dt.asphalt,roughness:.92}),sidewalk:new Le({map:dt.sidewalk,roughness:.9}),lawn:new Le({map:dt.lawn,roughness:1}),parking:new Le({map:dt.parking,roughness:.9}),runway:new Le({map:dt.runway,roughness:.9}),pool:new Le({map:dt.pool,roughness:.45,metalness:.1,emissive:675174,emissiveIntensity:.25}),cRed:new Le({color:11022884,roughness:.7,metalness:.3}),cBlue:new Le({color:2051724,roughness:.7,metalness:.3}),cGreen:new Le({color:2976318,roughness:.7,metalness:.3}),gold:new Le({color:13934615,roughness:.3,metalness:1})},["#ffd1dc","#bde0fe","#caffbf","#fff3b0","#ffc8a2","#e0c3fc","#ffffff"].forEach((t,i)=>{Hs["house"+i]=n(dt.house,dt.houseE,{color:new Oe(t)})})}function xr(n,e){return n[e]||(n[e]={pos:[],nor:[],uv:[]})}function g0(n,e,t,i,s,r,o){let a=n.pos,l=n.nor,c=n.uv,h=[[e,o[0]],[t,o[1]],[i,o[2]],[e,o[0]],[i,o[2]],[s,o[3]]];for(let[f,u]of h)a.push(f[0],f[1],f[2]),l.push(r[0],r[1],r[2]),c.push(u[0],u[1])}function gr(n,e,t,i,s,r,o,a,l,c){g0(n,e,t,i,s,r,[[o,a],[l,a],[l,c],[o,c]])}function ui(n,e,t,i,s,r,o,a=4){gr(xr(n,e),[t,o,r],[s,o,r],[s,o,i],[t,o,i],[0,1,0],t/a,-r/a,s/a,-i/a)}function Ui(n,e,t,i,s,r,o,a,l=0,c=32,h=28){let f=xr(n,e),u=xr(n,t),d=i-r/2,m=i+r/2,y=s-o/2,g=s+o/2,p=l+a,v=l/h,S=p/h;gr(f,[d,l,g],[m,l,g],[m,p,g],[d,p,g],[0,0,1],0,v,r/c,S),gr(f,[m,l,y],[d,l,y],[d,p,y],[m,p,y],[0,0,-1],0,v,r/c,S),gr(f,[m,l,g],[m,l,y],[m,p,y],[m,p,g],[1,0,0],0,v,o/c,S),gr(f,[d,l,y],[d,l,g],[d,p,g],[d,p,y],[-1,0,0],0,v,o/c,S),gr(u,[d,p,g],[m,p,g],[m,p,y],[d,p,y],[0,1,0],d/8,g/8,m/8,y/8)}var kf=new I,Hf=new I,Ny=new st;function hw(n,e,t,i){let s=t.index?t.toNonIndexed():t,r=xr(n,e),o=s.attributes.position,a=s.attributes.normal,l=s.attributes.uv;Ny.getNormalMatrix(i);for(let c=0;c<o.count;c++)kf.fromBufferAttribute(o,c).applyMatrix4(i),r.pos.push(kf.x,kf.y,kf.z),Hf.fromBufferAttribute(a,c).applyMatrix3(Ny).normalize(),r.nor.push(Hf.x,Hf.y,Hf.z),r.uv.push(l?l.getX(c):0,l?l.getY(c):0)}function Uy(n,e={shadow:!0,hit:!0}){for(let t in n){let i=n[t];if(!i.pos.length)continue;let s=new At;s.setAttribute("position",new Ye(i.pos,3)),s.setAttribute("normal",new Ye(i.nor,3)),s.setAttribute("uv",new Ye(i.uv,2)),s.computeBoundingSphere(),s.computeBoundingBox();let r=new oe(s,Hs[t]);r.castShadow=!!e.shadow,r.receiveShadow=!0,r.matrixAutoUpdate=!1,r.updateMatrix(),_.scene.add(r),e.hit&&_.buildingMeshes.push(r)}}var x0=[],Gf=[],v0=[],M0=Gf;function Gt(n,e,t=1){x0.push({x:n,z:e,s:t*Ut(.8,1.25),r:bt()*6.28}),Ji(n,e,.45,8)}function hi(n,e,t,i,s,r,o,a="roof"){Ui(n,e,a,t,i,s,r,o),Zi(t-s/2,i-r/2,t+s/2,i+r/2,o),o>12&&bt()<.75&&Ui(n,"roof","roof",t+Ut(-s/5,s/5),i+Ut(-r/5,r/5),Ut(3,7),Ut(3,7),Ut(2,3.5),o)}var uw=new qi(1,1,4,1).rotateY(Math.PI/4);function By(n,e,t,i,s,r,o,a){let l=new it().compose(new I(t,o+a/2,i),new Sn,new I(s/Math.SQRT2*1.08,a,r/Math.SQRT2*1.08));hw(n,e,uw,l)}function ky(n,e,t,i,s){ui(n,"sidewalk",e-2,t-2,i+2,s+2,.1,4),ui(n,"pool",e,t,i,s,.12,8)}function fw(n,e,t,i,s,r){ui(n,"parking",e,t,i,s,.1,5);let o=Math.floor((s-t)/14);for(let a=0;a<o;a++){let l=t+7+a*14;for(let c=e+4;c<i-3;c+=5)bt()<.2&&Vs.push({x:c,z:l,h:bt()<.5?0:Math.PI,spec:m0(r)})}}function ji(n,e,t,i,s,r,o,a="#111",l="#fff",c=.6){let h=Qn(512,128,(u,d,m)=>{u.fillStyle=a,u.fillRect(0,0,d,m),u.fillStyle=l,u.font="bold 64px Impact, Arial Black, sans-serif",u.textAlign="center",u.textBaseline="middle";let y=64;for(;u.measureText(n).width>d-30&&y>20;)y-=4,u.font=`bold ${y}px Impact, Arial Black, sans-serif`;u.fillText(n,d/2,m/2+4)},!1),f=new oe(new si(s,r),new Le({map:h,emissiveMap:h,emissive:16777215,emissiveIntensity:c,roughness:.6}));return f.position.set(e,t,i),f.rotation.y=o,_.scene.add(f),f}var dw=[{x:-200,z:200,build(){mr(En.find(n=>n.id==="colmado1"),{ext:"house2",awn:"cRed",bg:"#c8102e"}),Gt(-230,190),Gt(-170,230)}},{x:200,z:-300,build(){mr(En.find(n=>n.id==="super1"),{ext:"house4",awn:"cBlue",bg:"#0b5fa5",W:16,D:14}),Gt(230,-300),Gt(170,-330)}},{x:-300,z:0,build(){mr(En.find(n=>n.id==="colmado2"),{ext:"house3",awn:"cGreen",bg:"#1b7a3a",fg:"#fff3b0"}),Gt(-300,30)}},{x:0,z:0,build(){wy(En.find(n=>n.id==="banco"));for(let[n,e]of[[-20,-30],[-20,38],[40,-30],[40,38]])Gt(n,e)}},{x:100,z:0,build(){Ry(En.find(n=>n.id==="joyeria")),Gt(120,-30),Gt(120,40)}},{x:-200,z:0,build(n){by(En.find(e=>e.id==="bomba")),ui(n,"asphalt",-241,-14,-222,22,.1,8),Gt(-190,30)}},{x:296,z:200,build(){Ty(En.find(n=>n.id==="farmacia")),Gt(280,200),Gt(320,210)}},{x:296,z:-100,build(){Ey(En.find(n=>n.id==="cambio")),Gt(270,-90),Gt(320,-100)}},{x:296,z:100,build(){Ay(En.find(n=>n.id==="club")),Gt(337,117),Gt(337,75)}},{x:210,z:100,build(n){hi(n,"house6",215,96,26,22,8,"roof"),Ui(n,"wood","wood",215,96,28,24,.6,8),ky(n,232,68,246,86);for(let[e,t]of[[200,70],[240,120],[230,60],[245,100],[205,125]])Gt(e,t);ji("CASA",201.9,6,96,6,1.5,-Math.PI/2,"#0b3d91"),ui(n,"parking",176,64,196,84,.1,5),Vs.push({x:184,z:74,h:0,spec:"aston"})}},{x:100,z:-110,build(n){hi(n,"glass",85,-104,40,30,8),ui(n,"parking",110,-150,141,-60,.1,5),ji("SUPERCARROS PUNTA CANA",105.1,6,-104,26,4,Math.PI/2,"#c8102e");for(let[e,t]of[[60,-140],[60,-65],[100,-140]])Gt(e,t);[["veloce",-92],["porsa",-106],["mustango",-120],["ferrino",-134],["lambora",-148]].forEach(([e,t])=>Vs.push({x:125,z:t,h:Math.PI/2,spec:e})),[["aston",-92],["rango",-106],["tacona",-120],["lambora",-134]].forEach(([e,t])=>Vs.push({x:136,z:t,h:Math.PI/2,spec:e}))}},{x:-100,z:96,build(n){hi(n,"roof",-80,96,18,14,5),ji("ARMER\xCDA",-70.9,4,96,8,2,Math.PI/2,"#8b0000"),Gt(-120,70),Gt(-120,125)}},{x:-110,z:-110,build(n){hi(n,"hotel",-100,-110,40,30,18),ji("HOSPITAL \u271A",-79.9,14,-110,16,4,Math.PI/2,"#ffffff","#d00000"),ui(n,"parking",-140,-150,-122,-70,.1,5)}},{x:-310,z:-300,build(n){hi(n,"hotel",-310,-300,36,24,10),ji("POLIC\xCDA NACIONAL",-291.9,8,-300,18,3,Math.PI/2,"#0b3d91"),ui(n,"parking",-290,-345,-262,-255,.1,5),Vs.push({x:-280,z:-335,h:Math.PI/2,spec:"police"},{x:-280,z:-265,h:Math.PI/2,spec:"police"})}},{x:400,z:-200,build(n){hi(n,"glass",405,-196,44,60,16),Ui(n,"gold","gold",405,-196,46,62,1.2,16),Ui(n,"gold","gold",382.4,-196,1,12,7,0),ji("CASINO CARIBE",382.8,12,-196,30,6,-Math.PI/2,"#3b0a57","#ffd700",1.2);for(let e of[-235,-157])for(let t of[370,390,410,430])Gt(t,e)}},{x:400,z:500,build(n){hi(n,"house4",395,470,16,12,5),ji("MARINA CAP CANA",395,4,476.1,10,2,0,"#0b5fa5");for(let[e,t]of[[375,500],[375,540],[430,480],[430,560]])Gt(e,t)}},{x:-560,z:230,build(n){hi(n,"roof",-595,190,24,30,9),hi(n,"roof",-560,235,30,16,9);let e=(t,i,s,r,o)=>{Ui(n,t,t,i,s,r,o,2.6),Zi(i-r/2,s-o/2,i+r/2,s+o/2,2.6)};e("cRed",-550,175,12,2.5),e("cBlue",-600,225,2.5,12),e("cGreen",-540,215,12,2.5),e("cBlue",-550,178,12,2.5),ui(n,"asphalt",-612,159,-536,249,.1,8)}}];function pw(n,e,t,i,s,r){let a=e+7,l=t-7,c=i+7,h=s-7,f=l-a,u=h-c,d=(a+l)/2,m=(c+h)/2;if(f<12||u<12)return;let y=bt(),g;if(r==="downtown"?g=y<.72?"tower":y<.86?"plaza":"parking":r==="resort"?g=y<.8?"hotel":"park":g=y<.55?"houses":y<.7?"park":y<.85?"parking":"midrise",g==="tower"){let p=Ut(22,Math.min(42,f)),v=Ut(22,Math.min(42,u)),S=Ut(40,115),x=d+Ut(-(f-p)/2,(f-p)/2),b=m+Ut(-(u-v)/2,(u-v)/2),T=bt()<.6?"glass":"hotel";hi(n,T,x,b,p,v,S),S>70&&bt()<.6&&Ui(n,T,"roof",x,b,p*.6,v*.6,14,S),f-p>10&&Gt(a+3,c+3)}else if(g==="hotel"){let p=Ut(22,Math.min(36,f)),v=Ut(34,Math.min(70,u)),S=Ut(15,34),x=a+p/2+1,b=m+Ut(-(u-v)/2,(u-v)/2);hi(n,m0(["hotel","hotel","house6","house1"]),x,b,p,v,S);let T=x+p/2+4;l-T>12&&ky(n,T,m-10,Math.min(l-2,T+14),m+10);for(let M=0;M<4;M++)Gt(Ut(a,l),bt()<.5?c+1:h-1)}else if(g==="midrise"){let p=Ut(18,Math.min(36,f)),v=Ut(18,Math.min(36,u)),S=Ut(10,22);hi(n,m0(["hotel","house0","house1","house3"]),d,m,p,v,S),Gt(a+2,c+2),Gt(l-2,h-2)}else if(g==="houses"){let p=f/2,v=u/2;for(let S=0;S<2;S++)for(let x=0;x<2;x++){let b=a+p*(S+.5),T=c+v*(x+.5),M=Ut(10,Math.min(17,p-6)),E=Ut(10,Math.min(17,v-6)),C=bt()<.6?4:7.5,A=b+Ut(-2,2),D=T+Ut(-2,2),N="house"+Math.floor(bt()*7);bt()<.55?(Ui(n,N,"roof",A,D,M,E,C),Zi(A-M/2,D-E/2,A+M/2,D+E/2,C),By(n,"tile",A,D,M,E,C,Ut(2,3.5))):hi(n,N,A,D,M,E,C),Gt(b+(p/2-2)*(bt()<.5?1:-1),T+(v/2-2)*(bt()<.5?1:-1))}}else if(g==="park"||g==="plaza"){g==="plaza"&&ui(n,"sidewalk",a,c,l,h,.1,4);let p=6+Math.floor(bt()*8);for(let v=0;v<p;v++)Gt(Ut(a,l),Ut(c,h));g==="plaza"&&(Ui(n,"roof","pool",d,m,8,8,.8),Zi(d-4,m-4,d+4,m+4,.8))}else g==="parking"&&fw(n,a,c,l,h,["sedan","sedan","taxi","tacona","sedan","rango","mustango","ferrino","aston","porsa","lambora","tacona","veloce"])}function Hy(){lw(),cw();let n=_.scene,e=new Le({map:dt.grass,roughness:1});dt.grass.repeat.set(1140/8,1390/8);let t=new Le({color:7168592,roughness:1}),i=new oe(new Ue(1140,6,1390),[t,t,e,t,t,t]);i.position.set(-130,-3,0),i.receiveShadow=!0,n.add(i),_.buildingMeshes.push(i);let s=new si(200,1600,40,1).rotateX(-Math.PI/2);s.translate(540,0,0);let r=s.attributes.position,o=[];for(let b=0;b<r.count;b++){let T=r.getX(b);r.setY(b,Yt(T,0));let M=Wm(470,500,T);o.push(1-M*.35,1-M*.35,1-M*.3)}s.setAttribute("color",new Ye(o,3)),s.computeVertexNormals(),dt.sand.repeat.set(200/8,1600/8);let a=new oe(s,new Le({map:dt.sand,vertexColors:!0,roughness:1}));a.receiveShadow=!0,n.add(a),_.buildingMeshes.push(a);let l={},c=(b,T,M)=>{let E=xr(l,"road");g0(E,[b-Rt,.05,M],[b+Rt,.05,M],[b+Rt,.05,T],[b-Rt,.05,T],[0,1,0],[[0,M/32],[1,M/32],[1,T/32],[0,T/32]])},h=(b,T,M)=>{let E=xr(l,"road");g0(E,[T,.05,b+Rt],[M,.05,b+Rt],[M,.05,b-Rt],[T,.05,b-Rt],[0,1,0],[[0,T/32],[0,M/32],[1,M/32],[1,T/32]])};for(let b of Vt)c(b,Xn-Rt,Ti+Rt),h(b,Xn-Rt,Ti+Rt);c(-250,-620,Xn-Rt);for(let b of Vt)for(let T of Vt)gr(xr(l,"inter"),[b-Rt,.08,T+Rt],[b+Rt,.08,T+Rt],[b+Rt,.08,T-Rt],[b-Rt,.08,T-Rt],[0,1,0],0,0,1,1);gr(xr(l,"runway"),[an.x0,.06,an.z1],[an.x1,.06,an.z1],[an.x1,.06,an.z0],[an.x0,.06,an.z0],[0,1,0],an.x0/64,0,an.x1/64,1),ui(l,"sidewalk",-640,-580,-258,-540,.07,6),ui(l,"sidewalk",-242,-580,-100,-560,.07,6),Py();let f=[-690,-450,-250,-50,150,350,440],u=[-690,-450,-250,-50,150,350,690],d=b=>Vt.includes(b),m={};for(let b=0;b<f.length-1;b++)for(let T=0;T<u.length-1;T++){let M=f[b],E=f[b+1],C=u[T],A=u[T+1],D=M+(d(M)?Rt:0),N=E-(d(E)?Rt:0),F=C+(d(C)?Rt:0),L=A-(d(A)?Rt:0);if(T===0&&E<=-50)continue;ui(l,"sidewalk",D,F,N,L,.06,4),ui(l,"lawn",D+5,F+5,N-5,L-5,.09,8);let k=D>=358?"resort":M>=-250&&E<=150&&C>=-250&&A<=150?"downtown":"res",X=Math.max(1,Math.round((N-D)/90)),B=Math.max(1,Math.round((L-F)/90)),ee=(N-D)/X,H=(L-F)/B;for(let $=0;$<X;$++)for(let Q=0;Q<B;Q++){let Se=D+$*ee,Ne=Se+ee,Y=F+Q*H,j=Y+H,ae=dw.find(de=>de.x>Se&&de.x<Ne&&de.z>Y&&de.z<j);if(ae){ae.built||(ae.built=!0,ae.build(m));continue}pw(m,Se,Ne,Y,j,k)}}for(let b=0;b<4;b++){let T=-440+b*40;Ui(m,"glass","roof",T,-515,40,40,9),By(m,"thatch",T,-515,40,42,9,13)}Zi(-460,-535,-300,-495,22),ji("AEROPUERTO INTERNACIONAL PUNTA CANA",-380,7,-494.6,40,3.5,0,"#5a3d1e","#fff3d6"),hi(m,"roof",-570,-515,44,36,14),Ui(m,"hotel","roof",-480,-520,12,12,26),Ui(m,"glass","roof",-480,-520,16,16,6,26),Zi(-488,-528,-472,-512,32);let y=new oe(new Ue(Ve.x1-Ve.x0,.4,Ve.hw*2),Hs.wood);y.position.set((Ve.x0+Ve.x1)/2,.6,Ve.z),y.receiveShadow=!0,y.castShadow=!0,n.add(y),_.buildingMeshes.push(y);for(let b=Ve.x0+15;b<Ve.x1;b+=12)for(let T of[-1,1]){let M=new oe(new Ct(.2,.2,4),Hs.wood);M.position.set(b,-1,Ve.z+T*(Ve.hw-.2)),n.add(M)}_.boats=[];for(let[b,T,M,E]of[[592,507,0,16777215],[588,533,Math.PI,1120295]]){let C=ty(E);C.position.set(b,Ki-.4,T),C.rotation.y=M+Math.PI/2,n.add(C),_.boats.push(C),Zi(b-6,T-2,b+6,T+2,3)}Vs.push({x:530,z:513.8,h:Math.PI/2,spec:"lancha"},{x:548,z:514.8,h:Math.PI/2,spec:"jetski"},{x:534,z:526.2,h:Math.PI/2,spec:"lancha"},{x:556,z:525.2,h:Math.PI/2,spec:"jetski"},{x:512,z:-205,h:Math.PI/2,spec:"jetski"},{x:514,z:262,h:Math.PI/2,spec:"jetski"},{x:516,z:-430,h:Math.PI/2,spec:"lancha"}),Uy(l,{shadow:!1,hit:!0}),Uy(m,{shadow:!0,hit:!0}),Cy();for(let b=-680;b<680;b+=Ut(9,16))Math.abs(b-Ve.z)<14||Gf.push({x:Ut(452,482),z:b,r:bt()*6});let g=(b,T)=>{v0.push({x:b,z:T}),Ji(b,T,.25,6)};for(let b of Vt)for(let T=Xn;T<=Ti;T+=40){let M=!1;for(let E of Vt)Math.abs(T-E)<16&&(M=!0);M||(g(b-9.3,T),g(b+9.3,T),g(T,b-9.3),g(T,b+9.3))}for(let b=-690;b<690;b+=Ut(6,14)){let T=Ut(443,470);Math.abs(b-Ve.z)<8||Gt(T,b,1.1)}let p={z:[],x:[]};for(let b of Vt)for(let T of Vt){p.z.push([b+9.6,T+9.6],[b-9.6,T-9.6]),p.x.push([b-9.6,T+9.6],[b+9.6,T-9.6]);for(let[M,E]of[[b+9.6,T+9.6],[b-9.6,T-9.6],[b-9.6,T+9.6],[b+9.6,T-9.6]])Ji(M,E,.2,5)}let v=[],S=[],x=(b,T)=>En.some(M=>Math.hypot(M.x-b,M.z-T)<10)||Math.hypot(b-ut.shop.x,T-ut.shop.z)<8;for(let b of Vt)for(let T=Xn+20;T<=Ti;T+=40){let M=!1;for(let E of Vt)Math.abs(T-E)<18&&(M=!0);if(!M)for(let E of[-1,1]){let C=b+E*12.4;x(C,T)||(v.push([C,T,E>0?-Math.PI/2:Math.PI/2]),Ji(C,T,.5,1)),x(T,C)||(v.push([T,C,E>0?Math.PI:0]),Ji(T,C,.5,1)),bt()<.5&&(S.push([b+E*8.7,T+6]),Ji(b+E*8.7,T+6,.3,1))}}vw(p,v,S),mw(),gw(),xw(),yw()}function mw(){let n=new Ct(.16,.3,8,7,6).translate(0,4,0),e=n.attributes.position;for(let d=0;d<e.count;d++){let m=e.getY(d);e.setX(d,e.getX(d)+.02*m*m)}n.computeVertexNormals();let t=[];for(let d=0;d<9;d++){let m=new si(1.3,4.6,2,6),y=m.attributes.position;for(let g=0;g<y.count;g++){let p=(y.getY(g)+2.3)/4.6,v=y.getX(g),S=Math.sin(p*Math.PI)*.9+.1;y.setXYZ(g,v*S,1.3*p-2.4*p*p-Math.abs(v*S)*.35,4.4*p)}m.rotateX(-.15*(d%2)),m.rotateY(d/9*Math.PI*2),m.translate(1.28,8,0),m.computeVertexNormals(),t.push(m)}let i=gn(t),s=gn([n.toNonIndexed(),i.index?i.toNonIndexed():i],!0),r=new Le({color:9139029,roughness:1}),o=new Le({color:4165423,roughness:.8,side:pn}),a=new gi(s,[r,o],x0.length),l=new it,c=new Sn,h=new I,f=new I,u=new jn;x0.forEach((d,m)=>{u.set(0,d.r,0),c.setFromEuler(u),h.setScalar(d.s),f.set(d.x,Yt(d.x,d.z),d.z),l.compose(f,c,h),a.setMatrixAt(m,l)}),a.castShadow=!0,a.receiveShadow=!0,a.computeBoundingSphere(),_.scene.add(a)}function gw(){let n=new Ct(.06,.06,2.6).translate(0,1.3,0).toNonIndexed(),e=new qi(1.8,.9,10,1,!0).translate(0,2.7,0).toNonIndexed(),t=new Ue(.7,.25,1.9).translate(1.4,.25,0).toNonIndexed(),i=new Ue(.7,.25,1.9).translate(-1.4,.25,0).toNonIndexed(),s=gn([n,e,gn([t,i])],!0),r=new gi(s,[Pt(14540253),new Le({map:dt.thatch,side:pn,roughness:1}),Pt(16777215)],Gf.length),o=new it,a=new jn,l=new Sn;Gf.forEach((c,h)=>{l.setFromEuler(a.set(0,c.r,0)),o.compose(new I(c.x,Yt(c.x,c.z),c.z),l,new I(1,1,1)),r.setMatrixAt(h,o)}),r.castShadow=!0,r.computeBoundingSphere(),_.scene.add(r)}function xw(){let n=new Ct(.09,.12,6).translate(0,3,0).toNonIndexed(),e=new Ue(.5,.18,.9).translate(0,6,0).toNonIndexed(),t=gn([n,e],!0),i=new Le({color:16774084,emissive:16765562,emissiveIntensity:0});Oy.push(i);let s=new gi(t,[Pt(5593953,{metalness:.6,roughness:.4}),i],v0.length),r=new it;v0.forEach((o,a)=>{r.makeTranslation(o.x,0,o.z),s.setMatrixAt(a,r)}),s.computeBoundingSphere(),_.scene.add(s)}function vw(n,e,t){let i=new it,s=new Sn,r=new jn,o=new I(1,1,1),a=new I,l=Pt(2830131,{metalness:.6,roughness:.45}),c=gn([new Ct(.1,.13,5.2).translate(0,2.6,0).toNonIndexed(),new Ue(.42,1.25,.42).translate(0,5.6,0).toNonIndexed()]),h=n.z.concat(n.x),f=new gi(c,l,h.length);h.forEach(([x,b],T)=>{i.makeTranslation(x,0,b),f.setMatrixAt(T,i)}),f.castShadow=!0,f.computeBoundingSphere(),_.scene.add(f);let u=new cs(.15,8,6),d={r:[16719904,6],y:[16756736,5.6],g:[2162528,5.2]};for(let x of["z","x"])for(let b of["r","y","g"]){let T=new Le({color:1118481,emissive:d[b][0],emissiveIntensity:.1});p0[x+b]=T;let M=new gi(u,T,n[x].length*4),E=0;n[x].forEach(([C,A])=>{for(let[D,N]of[[.22,0],[-.22,0],[0,.22],[0,-.22]])i.makeTranslation(C+D,d[b][1],A+N),M.setMatrixAt(E++,i)}),M.computeBoundingSphere(),_.scene.add(M)}let m=[new Ue(1.8,.08,.5).translate(0,.48,0),new Ue(1.8,.4,.07).translate(0,.78,-.24)],y=[-.75,.75].map(x=>new Ue(.07,.48,.45).translate(x,.24,0)),g=gn([gn(m.map(x=>x.toNonIndexed())),gn(y.map(x=>x.toNonIndexed()))],!0),p=new gi(g,[Pt(10119738,{roughness:.8}),l],e.length);e.forEach(([x,b,T],M)=>{s.setFromEuler(r.set(0,T,0)),i.compose(a.set(x,.06,b),s,o),p.setMatrixAt(M,i)}),p.castShadow=!0,p.computeBoundingSphere(),_.scene.add(p);let v=new Ct(.28,.24,.9,10).translate(0,.5,0),S=new gi(v,Pt(2976335,{roughness:.6}),Math.max(1,t.length));t.forEach(([x,b],T)=>{i.makeTranslation(x,.05,b),S.setMatrixAt(T,i)}),S.castShadow=!0,S.computeBoundingSphere(),_.scene.add(S)}function Gy(){for(let n of["z","x"]){let e=_0(n);for(let t of["r","y","g"])p0[n+t]&&(p0[n+t].emissiveIntensity=e===t?3.2:.06)}}var Vf={uTime:{value:0}},Gs,_c;function yw(){let n=new si(3200,3200,260,260).rotateX(-Math.PI/2),e=new Le({color:16777215,roughness:.18,metalness:0,transparent:!0,opacity:.9,envMapIntensity:.3});e.onBeforeCompile=i=>{i.uniforms.uTime=Vf.uTime;let s=`uniform float uTime; varying vec3 vWPos;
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
        diffuseColor.a = mix(0.82, 0.98, smoothstep(50.0, 200.0, dist));`)},Gs=new oe(n,e),Gs.position.y=Ki,Gs.receiveShadow=!0,_.scene.add(Gs);let t=new yl(1500,4e4,64,1).rotateX(-Math.PI/2);_c=new oe(t,new Le({color:671590,roughness:.3,envMapIntensity:.5})),_c.position.y=Ki-.25,_.scene.add(_c)}function Vy(n){let e=_.scene,t=new va;t.scale.setScalar(3e3),e.add(t),t.material.uniforms.skyGain={value:.5},t.material.fragmentShader=`uniform float skyGain;
`+t.material.fragmentShader.replace("gl_FragColor = vec4( texColor, 1.0 );","gl_FragColor = vec4( min( texColor * skyGain, vec3( 1.9 ) ), 1.0 );");let i=t.material.uniforms;i.turbidity.value=1.6,i.rayleigh.value=3.2,i.mieCoefficient.value=.003,i.mieDirectionalG.value=.86,i.cloudCoverage&&(i.cloudCoverage.value=.28,i.cloudDensity.value=.4);let s=new Rl(16777215,3);s.castShadow=!0;let r=_.quality==="ultra"?4096:_.quality==="media"?1024:2048;s.shadow.mapSize.set(r,r);let o=_.quality==="ultra"?120:90,a=s.shadow.camera;a.left=-o,a.right=o,a.top=o,a.bottom=-o,a.near=1,a.far=700,s.shadow.bias=-4e-4,s.shadow.normalBias=.06,e.add(s,s.target);let l=new bl(13625599,7035450,1);e.add(l);let c=new At,h=[];for(let N=0;N<1500;N++){let F=Math.random()*Math.PI*2,L=Math.random()*Math.PI*.48;h.push(Math.cos(F)*Math.sin(L)*1400,Math.cos(L)*1400,Math.sin(F)*Math.sin(L)*1400)}c.setAttribute("position",new Ye(h,3));let f=new Wo({color:16777215,size:2,sizeAttenuation:!1,transparent:!0,opacity:0,fog:!1,depthWrite:!1}),u=new Ur(c,f);u.frustumCulled=!1,e.add(u);let d=new na(n),m=new Lr,y=new va;y.material=t.material,y.scale.setScalar(1e3),m.add(y);let g=null,p=-99;e.fog=new Ka(13623790,380,2600);let v=new I,S=new I,x=new Oe(12179182),b=new Oe(1055792),T=new Oe(15181690),M=new Oe(16761994),E=new Oe(16774890),C=new Oe(9414911),A=new Oe;function D(N,F,L){let k=Math.sin((N-6)/12*Math.PI)*72,X=N/24*Math.PI*2;v.setFromSphericalCoords(1,ea.degToRad(90-k),X),i.sunPosition.value.copy(v),i.time&&(i.time.value=L);let B=Wm(-8,12,k),ee=1-Math.min(1,Math.abs(k)/18);_.night=1-B,t.position.copy(F),u.position.copy(F);let H=k>-2?v:S.set(-v.x,Math.abs(v.y)+.3,-v.z).normalize();s.position.set(F.x+H.x*300,F.y+H.y*300,F.z+H.z*300),s.target.position.copy(F),s.intensity=B*1.75+(1-B)*.55,A.copy(E).lerp(M,ee*B),B<.5&&A.lerp(C,1-B*2),s.color.copy(A),l.intensity=.75-B*.3,l.color.setHex(B>.5?13625599:7308984),n.toneMappingExposure=.8,i.skyGain.value=.3+(1-B)*.6,f.opacity=tt((1-B)*1.6-.6,0,1),A.copy(b).lerp(x,B).lerp(T,ee*.45*B+ee*.2),e.fog.color.copy(A),e.environmentIntensity=.15+B*.2;for(let $ of zy)$.emissiveIntensity=_.night*1.1;for(let $ of Oy)$.emissiveIntensity=_.night*3;bf.emissiveIntensity=.6+_.night*2.4,hc.emissiveIntensity=.8+_.night*1.2,Vf.uTime.value=L,Gs&&(Gs.position.x=Math.round(F.x/50)*50,Gs.position.z=Math.round(F.z/50)*50,_c.position.x=Gs.position.x,_c.position.z=Gs.position.z),Math.abs(N-p)>.25&&(g&&g.dispose(),g=d.fromScene(m,0,1,2e3),e.environment=g.texture,p=N,jv(g.texture,.25+B*.5),Hs.glass.envMap=g.texture,Hs.glass.envMapIntensity=.35+B*.65)}return{update:D,sun:s}}var xn=[{id:"fists",name:"Pu\xF1os",dmg:18,range:2.4,rate:.45,melee:!0},{id:"pistol",name:"Pistola 9mm",dmg:34,range:160,rate:.22,clip:12,spread:.008,sound:"shot",price:0,ammoPrice:300,ammoPack:48},{id:"smg",name:"Subfusil",dmg:17,range:120,rate:.075,clip:30,spread:.03,auto:!0,sound:"smg",price:2500,ammoPrice:500,ammoPack:120},{id:"shotgun",name:"Escopeta",dmg:15,pellets:8,range:50,rate:.85,clip:6,spread:.07,sound:"shotgun",price:4e3,ammoPrice:600,ammoPack:24},{id:"rifle",name:"Rifle de asalto",dmg:30,range:220,rate:.1,clip:30,spread:.014,auto:!0,sound:"rifle",price:9e3,ammoPrice:900,ammoPack:120}],Wf=new Al,Ws=new I,S0=new I,Xf=new I,qf=new I;function _w(n){for(;n;){if(n.userData&&n.userData.entity)return n.userData.entity;n=n.parent}return null}function b0(n){let e=xn[n.weapon],t=_.camera;if(n.m.armR.updateMatrixWorld(!0),n.m.gun.getWorldPosition(Xf),e.melee){Xe("punch",.6);let o=Math.sin(n.heading),a=Math.cos(n.heading);for(let l of _.peds){if(l.dead)continue;let c=l.pos.x-n.pos.x,h=l.pos.z-n.pos.z,f=Math.hypot(c,h);if(f<e.range&&(c*o+h*a)/(f||1)>.4){l.damage(e.dmg,"player",{x:o,z:a}),fr({x:l.pos.x,y:l.pos.y+1.5,z:l.pos.z},5),Xe("hit",.8);break}}return}Xe(e.sound,.9),Qr(Xf),s0(n.pos.x,n.pos.z,45);let i=[];for(let o of _.peds)o.pos.distanceTo(n.pos)<e.range+10&&i.push(o.root);for(let o of _.vehicles)o.pos.distanceTo(n.pos)<e.range+10&&o!==n.vehicle&&i.push(o.root);for(let o of _.helis)!o.dead&&o.pos.distanceTo(n.pos)<e.range+60&&i.push(o.root);Xy(i,n.pos,e.range);for(let o of i)o.updateMatrixWorld(!0);let s=t.position.distanceTo(n.pos)+.6,r=e.pellets||1;for(let o=0;o<r;o++){t.getWorldDirection(Ws);let a=e.spread*(n.aiming?.6:1.3)+(n.moving?.01:0);Ws.x+=ue(-a,a),Ws.y+=ue(-a,a),Ws.z+=ue(-a,a),Ws.normalize(),S0.copy(t.position),Wf.set(S0,Ws),Wf.far=e.range+s,Wf.near=s;let l=Wf.intersectObjects(i.concat(_.buildingMeshes),!0),c=null;for(let f of l){let u=_w(f.object);if(u!==n&&!(u&&u.dead&&u.isPed)){c=f,c.entity=u;break}}if(c?qf.copy(c.point):qf.copy(S0).addScaledVector(Ws,e.range+s),o<3&&ur(Xf,qf),o===0&&Wy(Xf,qf,e.sound),!c)continue;let h=c.entity;if(h&&h.isRemote){let f=!h.ghost&&h.pos&&c.point.y>h.pos.y+1.55;h.netHit(e.dmg*(f?2.5:1)*(h.pos?1:.6))}else if(h&&h.isPed){let f=c.point.y>h.pos.y+1.55;h.damage(e.dmg*(f?3:1),"player",{x:Ws.x,z:Ws.z}),fr(c.point,f?16:8)}else h&&h.isVehicleEntity!==!1&&h.spec?(h.damage(e.dmg*.6,"player"),ps(c.point,5),h.spec.police&&Si(.25)):(ps(c.point,4),Lf(c.point,3))}}var pt={},ot={dx:0,dy:0,left:!1,right:!1,wheel:0,free:!1},no=new Set,Mw=null;function qy(n){Mw=n,addEventListener("keydown",e=>{pt[e.code]||no.add(e.code),pt[e.code]=!0,["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Tab"].includes(e.code)&&e.preventDefault()}),addEventListener("keyup",e=>{pt[e.code]=!1}),addEventListener("mousemove",e=>{(document.pointerLockElement===n||ot.free&&e.target===n)&&(ot.dx+=e.movementX||0,ot.dy+=e.movementY||0)}),n.addEventListener("mousedown",e=>{e.button===0&&(ot.left=!0,no.add("Mouse0")),e.button===2&&(ot.right=!0)}),addEventListener("mouseup",e=>{e.button===0&&(ot.left=!1),e.button===2&&(ot.right=!1)}),addEventListener("wheel",e=>{ot.wheel+=Math.sign(e.deltaY)},{passive:!0}),n.addEventListener("contextmenu",e=>e.preventDefault()),addEventListener("blur",()=>{for(let e in pt)pt[e]=!1;ot.left=ot.right=!1})}var vn={x:0,y:0};function io(n,e){e&&!pt[n]&&no.add(n),pt[n]=e}var yn=n=>no.has(n),Yy=n=>no.delete(n);function T0(){no.clear(),ot.dx=0,ot.dy=0,ot.wheel=0}function vr(){for(let n in pt)pt[n]=!1;ot.left=ot.right=!1,no.clear(),vn.x=vn.y=0}var Sw={fists:'<path d="M30 12h34c6 0 9 4 9 9v4c0 6-4 9-9 9H38c-5 0-8-3-8-8z"/><path d="M36 12V8c0-3 2-4 4-4s4 1 4 4v4M46 12V7c0-3 2-4 4-4s4 1 4 4v5M56 12V8c0-3 2-4 4-4s4 1 4 4v5" stroke="currentColor" stroke-width="3" fill="none"/><path d="M22 18h9v12h-9c-3 0-4-2-4-6s1-6 4-6z"/>',pistol:'<path d="M22 10h56v9H48l-3 4h-6l-4 14H24l5-18h-7z"/><rect x="74" y="8" width="3" height="3"/><path d="M41 19h5l-2 5h-4z" fill="none" stroke="currentColor" stroke-width="2"/>',smg:'<path d="M10 14h12l4-3h46v4h12v4H72v4H52l-4 3h-8l2-3H32l-4 14h-8l4-14h-4l-4-4H10z"/><path d="M44 23h7l-3 15h-7z"/><rect x="34" y="7" width="10" height="4"/>',shotgun:'<path d="M4 18l22-5h14v-2h56v5H40v5h28v5H44v-2h-4l-6 4H24L6 26z"/><path d="M28 23l4 10h-7l-4-9z"/>',rifle:'<path d="M4 15l20-3h8v-1h38v4h18v2h10v3H88v2H70v3H54l-6 3h-4l-4 12h-8l4-12h-4l-6-3h-2L6 27z"/><path d="M52 26l9 1-6 12h-8z"/><rect x="40" y="6" width="16" height="4"/><rect x="46" y="10" width="4" height="2"/>'},Yf=(n,e="")=>`<svg class="${e}" viewBox="0 0 100 40" fill="currentColor">${Sw[n]}</svg>`,so=xn.length,Mc=Math.PI*2/so,Ei,Zy=[],Jy,jy,Ky,Qy,Sc=!1,fi=-1,yr=0,_r=0,e_=0,E0=-2;function t_(){Ei=document.createElement("div"),Ei.id="wheel";let n=150,e=62,t='<svg class="ring" viewBox="-200 -200 400 400">';for(let s=0;s<so;s++){let r=s*Mc-Mc/2-Math.PI/2+.025,o=r+Mc-.05,a=(l,c)=>`${(Math.cos(c)*l).toFixed(1)} ${(Math.sin(c)*l).toFixed(1)}`;t+=`<path class="seg" data-i="${s}" d="M${a(n,r)} A${n} ${n} 0 0 1 ${a(n,o)} L${a(e,o)} A${e} ${e} 0 0 0 ${a(e,r)}Z"/>`}t+="</svg>",Ei.innerHTML=`<div class="wbox">${t}<div class="wcenter"><div class="wcicon"></div><div class="wcname"></div><div class="wcinfo"></div></div><div class="wcursor"></div></div><div class="whelp"></div>`;let i=Ei.querySelector(".wbox");for(let s=0;s<so;s++){let r=s*Mc-Math.PI/2,o=106,a=document.createElement("div");a.className="wslot",a.style.left=`calc(50% + ${(Math.cos(r)*o).toFixed(1)}px)`,a.style.top=`calc(50% + ${(Math.sin(r)*o).toFixed(1)}px)`,a.innerHTML=`${Yf(xn[s].id,"wico")}<div class="wammo"></div>`,i.appendChild(a),Zy.push({div:a,seg:Ei.querySelector(`.seg[data-i="${s}"]`),ammo:a.querySelector(".wammo")})}document.body.appendChild(Ei),Jy=Ei.querySelector(".wcursor"),jy=Ei.querySelector(".wcname"),Ky=Ei.querySelector(".wcinfo"),Qy=Ei.querySelector(".wcicon"),_.wheel={touchHold:!1,tx:0,ty:0}}var $y=()=>_.started&&!_.paused&&!_.uiOpen&&_.player&&!_.player.dead&&!_.player.vehicle;function bw(){Sc=!0,_.wheelOpen=!0,yr=_r=0,fi=-1,e_=0,E0=-2,Ei.classList.add("on"),document.body.classList.add("wheel-open"),Ei.querySelector(".whelp").textContent=_.touch?"Arrastra hacia un arma y suelta":"Mueve el rat\xF3n hacia un arma y suelta Tab",Xe("click",.5),n_()}function Tw(n){Sc=!1,_.wheelOpen=!1,Ei.classList.remove("on"),document.body.classList.remove("wheel-open");let e=_.player;n&&fi>=0&&e.owned[fi]&&fi!==e.weapon&&(e.selectWeapon(fi),Xe("reload",.45))}function n_(){let n=_.player;for(let s=0;s<so;s++){let r=xn[s],o=Zy[s],a=n.owned[s];o.div.classList.toggle("locked",!a),o.div.classList.toggle("cur",s===n.weapon),o.div.classList.toggle("sel",s===fi),o.seg.classList.toggle("sel",s===fi),o.seg.classList.toggle("cur",s===n.weapon),o.ammo.textContent=a?r.melee?"\u221E":`${n.clip[s]+n.ammo[s]}`:"\u{1F512}"}let e=fi>=0?fi:n.weapon;if(e===E0)return;E0=e;let t=xn[e],i=n.owned[e];Qy.innerHTML=Yf(t.id),jy.textContent=t.name,Ky.innerHTML=i?t.melee?"Cuerpo a cuerpo":`${n.clip[e]} / ${n.ammo[e]} balas<br>${Ew(t)}`:`Bloqueada \xB7 c\xF3mprala en la armer\xEDa (${on(t.price)})`}function Ew(n){let e=Math.min(1,n.dmg*(n.pellets||1)/120),t=Math.min(1,.075/n.rate),i=Math.min(1,n.range/220),s=(r,o)=>`<span class="wbar"><i>${r}</i><b style="width:${Math.round(o*100)}%"></b></span>`;return s("Da\xF1o",e)+s("Cadencia",t)+s("Alcance",i)}function i_(n){let e=$y()&&(pt.Tab||_.wheel.touchHold);if(e&&!Sc?bw():!e&&Sc&&Tw($y()),!Sc)return 1;e_+=n,_.wheel.touchHold?(yr=_.wheel.tx,_r=_.wheel.ty):(yr+=ot.dx*.9,_r+=ot.dy*.9);let t=Math.hypot(yr,_r),i=120;t>i&&(yr*=i/t,_r*=i/t),ot.dx=ot.dy=0,ot.wheel=0,ot.left=!1,Yy("Mouse0");let s=fi;if(Math.hypot(yr,_r)>28){let r=Math.atan2(_r,yr)+Math.PI/2;fi=(Math.round(r/Mc)%so+so)%so}else fi=-1;return fi!==s&&fi>=0&&Xe("click",.25),Jy.style.transform=`translate(calc(-50% + ${yr.toFixed(0)}px), calc(-50% + ${_r.toFixed(0)}px))`,n_(),.25}var w0=n=>document.getElementById(n),Ma=null,ct=null,$e={},$f=0,ro=0,R0=[],bc=0;var $t=700;function ww(){Ma=document.createElement("canvas"),Ma.width=1400,Ma.height=1400;let n=Ma.getContext("2d");n.fillStyle="#1a6f9a",n.fillRect(0,0,1400,1400),n.fillStyle="#2f9fb8",n.fillRect(_a+40+$t,0,120,1400),n.fillStyle="#e2cf9c",n.fillRect(_a+$t,0,55,1400),n.fillStyle="#3f6b39",n.fillRect(-700+$t,-695+$t,_a+700,1390),n.fillStyle="#545a60";for(let e of Vt)n.fillRect(e-Rt+$t,Xn-Rt+$t,Rt*2,Ti-Xn+Rt*2),n.fillRect(Xn-Rt+$t,e-Rt+$t,Ti-Xn+Rt*2,Rt*2);n.fillRect(-250-Rt+$t,-620+$t,Rt*2,170),n.fillStyle="#3a3d42",n.fillRect(an.x0+$t,an.z0+$t,an.x1-an.x0,an.z1-an.z0),n.fillStyle="#8a6440",n.fillRect(Ve.x0+$t,Ve.z-Ve.hw+$t,Ve.x1-Ve.x0,Ve.hw*2),n.fillStyle="#9aa1a8";for(let e of l0)e.t===0&&e.h>3&&n.fillRect(e.x0+$t,e.z0+$t,e.x1-e.x0,e.z1-e.z0)}var qn=Vt.length,_n=null,Zf=0,A0="";function s_(n){let e=null,t=1/0;for(let s=0;s<qn;s++){let r=tt(n.z,Xn,Ti),o=Math.hypot(n.x-Vt[s],n.z-r);o<t&&(t=o,e={x:Vt[s],z:r,vert:!0,line:s,t:r});let a=tt(n.x,Xn,Ti),l=Math.hypot(n.x-a,n.z-Vt[s]);l<t&&(t=l,e={x:a,z:Vt[s],vert:!1,line:s,t:a})}let i=0;for(;i<qn-2&&e.t>Vt[i+1];)i++;return e.seg=i,e.ends=e.vert?[e.line*qn+i,e.line*qn+i+1]:[i*qn+e.line,(i+1)*qn+e.line],e}var Rw=n=>({x:Vt[Math.floor(n/qn)],z:Vt[n%qn]});function C0(n,e){let t=s_(n),i=s_(e),s=qn*qn,r=s,o=s+1,a=y=>y===r?t:y===o?i:Rw(y),l=Array.from({length:s+2},()=>[]),c=(y,g)=>{let p=a(y),v=a(g),S=Math.abs(p.x-v.x)+Math.abs(p.z-v.z);l[y].push([g,S]),l[g].push([y,S])};for(let y=0;y<qn;y++)for(let g=0;g<qn;g++){let p=y*qn+g;y<qn-1&&c(p,p+qn),g<qn-1&&c(p,p+1)}for(let y of t.ends)c(r,y);for(let y of i.ends)c(o,y);t.vert===i.vert&&t.line===i.line&&t.seg===i.seg&&c(r,o);let h=new Array(s+2).fill(1/0),f=new Array(s+2).fill(-1),u=new Array(s+2).fill(!1);for(h[r]=0;;){let y=-1;for(let g=0;g<s+2;g++)!u[g]&&h[g]<1/0&&(y<0||h[g]<h[y])&&(y=g);if(y<0||y===o)break;u[y]=!0;for(let[g,p]of l[y])h[y]+p<h[g]&&(h[g]=h[y]+p,f[g]=y)}let d=[];for(let y=o;y>=0;y=f[y])d.push(a(y));d.reverse();let m=[{x:n.x,z:n.z}];for(let y of d.concat([{x:e.x,z:e.z}])){let g=m[m.length-1];Math.hypot(y.x-g.x,y.z-g.z)>.5&&m.push({x:y.x,z:y.z})}return Math.hypot(e.x-n.x,e.z-n.z)<45?[m[0],m[m.length-1]]:m}var P0=()=>_.waypoint||_.objectivePos||(_.mission?null:_.nextMissionPos);function Aw(n){let e=P0(),t=_.player.getPos();if(!e){_n=null;return}if(_.waypoint&&Math.hypot(t.x-_.waypoint.x,t.z-_.waypoint.z)<14){_.waypoint=null,Xe("pickup",.6),te.hint("Llegaste a tu destino"),_n=null;return}Zf-=n;let i=Math.round(e.x)+","+Math.round(e.z);if(Zf>0&&i===A0&&_n){_n[0]={x:t.x,z:t.z};return}Zf=.4,A0=i,_n=C0(t,e)}function Cw(){let n=0;for(let e=1;e<_n.length;e++)n+=Math.hypot(_n[e].x-_n[e-1].x,_n[e].z-_n[e-1].z);return n}function o_(n,e,t){if(!(!_n||_n.length<2)){n.lineJoin=n.lineCap="round";for(let[i,s]of[[t+6,"rgba(20,0,40,.75)"],[t,_.waypoint?"#d65cff":"#ffd34d"]])n.strokeStyle=s,n.lineWidth=i,n.beginPath(),_n.forEach((r,o)=>{let[a,l]=e(r.x,r.z);o?n.lineTo(a,l):n.moveTo(a,l)}),n.stroke()}}function Pw(n){n.preventDefault();let e=$e.bigmapc.getBoundingClientRect(),t=(n.clientX-e.left)/e.width*1400-$t,i=(n.clientY-e.top)/e.height*1400-$t;_.waypoint&&Math.hypot(t-_.waypoint.x,i-_.waypoint.z)<30?(_.waypoint=null,Xe("click",.6)):(_.waypoint={x:tt(t,-690,600),z:tt(i,-690,690)},Xe("pickup",.5)),Zf=0;let s=P0();_n=s?C0(_.player.getPos(),s):null,A0="",Tc()}var te={init(){for(let n of["mapClose","mapClear"])$e[n]=w0(n);for(let n of["hud","money","stars","wname","wammo","clock","hp","armor","speedo","spd","vname","vhp","alt","objective","timer","arrow","arrowDist","subtitle","big","hint","crosshair","progress","progressBar","hurt","bigmap","bigmapc","race"])$e[n]=w0(n);$e.bigmapc.addEventListener("pointerdown",Pw),$e.mapClose.addEventListener("pointerdown",n=>{n.preventDefault(),_.closeMap&&_.closeMap()}),$e.mapClear.addEventListener("pointerdown",n=>{n.preventDefault(),_.waypoint=null;let e=P0();_n=e?C0(_.player.getPos(),e):null,Tc()}),ct=w0("minimap").getContext("2d"),ww()},big(n,e="#ffd34d",t=3.5,i=""){$e.big.innerHTML=`<div style="color:${e}">${n}</div>${i?`<small>${i}</small>`:""}`,$e.big.style.opacity=1,$f=t},say(n,e=5){R0.push({text:n,dur:e}),ro<=0&&r_()},clearSay(){R0=[],ro=0,$e.subtitle.style.opacity=0},objective(n){$e.objective.innerHTML=n||"",$e.objective.style.display=n?"block":"none"},hint(n){$e.hint.textContent!==n&&($e.hint.textContent=n||""),$e.hint.style.opacity=n?1:0},hurt(){$e.hurt.style.opacity=.7},timer(n){if(n==null){$e.timer.style.display="none";return}$e.timer.style.display="block";let e=Math.max(0,Math.ceil(n));$e.timer.textContent=`${Math.floor(e/60)}:${String(e%60).padStart(2,"0")}`,$e.timer.style.color=n<10?"#ff5252":"#fff"},progress(n){if(n==null){$e.progress.style.display="none";return}$e.progress.style.display="block",$e.progressBar.style.width=tt(n,0,1)*100+"%"},race(n){$e.race.textContent=n||"",$e.race.style.display=n?"block":"none"},update(n){let e=_.player;$f>0&&($f-=n,$f<=0&&($e.big.style.opacity=0)),ro>0&&(ro-=n,ro<=0&&r_()),$e.hurt.style.opacity=Math.max(0,parseFloat($e.hurt.style.opacity||0)-n*1.5),bc+=(_.money-bc)*Math.min(1,n*6),Math.abs(_.money-bc)<1&&(bc=_.money),$e.money.textContent=on(bc);let t="";for(let h=1;h<=5;h++){let f=h<=_.wanted,u=f&&_.lostTimer>3&&Math.floor(_.time*4)%2;t+=`<span class="${f?u?"star blink":"star on":"star"}">\u2605</span>`}$e.stars.innerHTML=t;let i=xn[e.weapon];$e.wname.textContent=i.name,$e.wiconId!==i.id&&($e.wiconId=i.id,document.getElementById("wicon").innerHTML=Yf(i.id)),_.weaponFlash>0&&(_.weaponFlash-=1/60,document.getElementById("weapon").classList.toggle("flash",_.weaponFlash>1.3)),$e.wammo.textContent=i.melee?"":e.reload>0?"Recargando\u2026":`${e.clip[e.weapon]} / ${e.ammo[e.weapon]}`;let s=Math.floor(_.hour),r=Math.floor(_.hour%1*60);$e.clock.textContent=`${String(s).padStart(2,"0")}:${String(r).padStart(2,"0")}`,$e.hp.style.width=e.hp+"%",$e.hp.style.background=e.hp<30?"#ff3b3b":"#47d16c",$e.armor.style.width=e.armor+"%",$e.armor.parentElement.style.display=e.armor>0?"block":"none";let o=e.vehicle;o?($e.speedo.style.display="block",$e.spd.textContent=Math.round((o.isPlane?o.airSpeed:o.speed)*3.6),$e.vname.textContent=o.spec.name,$e.vhp.firstElementChild.style.width=o.hp/o.maxHp*100+"%",$e.alt.textContent=o.isPlane?`ALT ${Math.max(0,Math.round(o.pos.y))} m \xB7 MOTOR ${Math.round(o.throttle*100)}%`:""):$e.speedo.style.display="none",$e.crosshair.style.display=!o&&!i.melee?"block":"none",$e.crosshair.className=e.aiming?"aim":"",Aw(n);let a=e.getPos(),l=_.objectivePos,c=l?Math.hypot(l.x-a.x,l.z-a.z):0;if(_.waypoint&&_n&&_n.length>1&&(l=_n.find((h,f)=>f>0&&Math.hypot(h.x-a.x,h.z-a.z)>12)||_n[_n.length-1],c=Cw()),l){let h=Math.atan2(l.x-a.x,l.z-a.z)-e.camYaw;$e.arrow.style.display="block",$e.arrow.classList.toggle("gps",!!_.waypoint),$e.arrow.firstElementChild.style.transform=`rotate(${-h}rad)`,$e.arrowDist.textContent=c>=1e3?(c/1e3).toFixed(1)+" km":Math.round(c)+" m"}else $e.arrow.style.display="none";Iw(),$e.bigmap.classList.contains("hidden")||Tc()},showMap(n){$e.bigmap.classList.toggle("hidden",!n),document.body.classList.toggle("map-open",n),n&&Tc()},drawBigMap(){Tc()}};function r_(){let n=R0.shift();if(!n){$e.subtitle.style.opacity=0,ro=0;return}$e.subtitle.innerHTML=n.text,$e.subtitle.style.opacity=1,ro=n.dur}function a_(){let n=[],e=_.player;_.objectivePos&&n.push({..._.objectivePos,c:"#ffd34d",s:7,edge:!0,label:""}),_.waypoint&&n.push({..._.waypoint,c:"#d65cff",s:8,edge:!0,label:"\u2605"}),!_.mission&&_.nextMissionPos&&n.push({..._.nextMissionPos,c:"#ffd34d",s:9,edge:!0,label:"M"}),n.push({...ut.shop,c:"#ff5050",s:7,label:"A",edge:!1});for(let t of En)_.time>=(t.cool||0)&&n.push({x:t.x,z:t.z,c:"#6cff6c",s:t.type==="bank"?8:6,label:{bank:"B",jewel:"J",safe:"\u266A"}[t.type]||"$",edge:!1});n.push({...ut.save,c:"#3fa9ff",s:7,label:"C",edge:!1}),n.push({...ut.hospital,c:"#ffffff",s:6,label:"H",edge:!1});for(let t of _.vehicles)t.ai&&t.ai.mode==="police"&&!t.dead&&n.push({x:t.pos.x,z:t.pos.z,c:Math.floor(_.time*4)%2?"#ff2a2a":"#2a6bff",s:4});for(let t of _.peds)t.type==="gang"&&!t.dead&&t.mission&&n.push({x:t.pos.x,z:t.pos.z,c:"#ff3b3b",s:4});if(_.mission&&_.mission.blips)for(let t of _.mission.blips())n.push(t);return c_(n),n}function Iw(){let n=_.player,e=n.getPos(),t=440,i=t/2;ct.clearRect(0,0,t,t),ct.save(),ct.beginPath(),ct.arc(i,i,i-4,0,Math.PI*2),ct.clip(),ct.fillStyle="#1a6f9a",ct.fillRect(0,0,t,t);let s=n.vehicle,r=s?s.isPlane?.5:1.1-Math.min(.5,s.speed/120):2.2,o=-Math.PI/2-Math.atan2(Math.cos(n.camYaw),Math.sin(n.camYaw));ct.translate(i,i),ct.rotate(o),ct.scale(r,r),ct.drawImage(Ma,-(e.x+$t),-(e.z+$t)),ct.restore();let a=Math.cos(o),l=Math.sin(o),c=(g,p)=>{let v=(g-e.x)*r,S=(p-e.z)*r;return[i+v*a-S*l,i+v*l+S*a]};ct.save(),ct.beginPath(),ct.arc(i,i,i-6,0,Math.PI*2),ct.clip(),o_(ct,c,9),ct.restore();for(let g of a_()){let[p,v]=c(g.x,g.z),S=p-i,x=v-i,b=Math.hypot(S,x);if(b>i-14){if(!g.edge)continue;p=i+S/b*(i-14),v=i+x/b*(i-14)}l_(ct,p,v,g)}let h=s?s.heading:n.heading,f=Math.atan2(Math.cos(h),Math.sin(h))+o;ct.save(),ct.translate(i,i),ct.rotate(f+Math.PI/2),ct.fillStyle="#fff",ct.strokeStyle="#000",ct.lineWidth=2,ct.beginPath(),ct.moveTo(0,-13),ct.lineTo(9,10),ct.lineTo(0,5),ct.lineTo(-9,10),ct.closePath(),ct.fill(),ct.stroke(),ct.restore(),ct.strokeStyle="rgba(0,0,0,0.7)",ct.lineWidth=8,ct.beginPath(),ct.arc(i,i,i-4,0,Math.PI*2),ct.stroke(),ct.fillStyle="#fff",ct.font="bold 22px sans-serif",ct.textAlign="center";let u=c(e.x,e.z-1e3),d=u[0]-i,m=u[1]-i,y=Math.hypot(d,m)||1;ct.fillText("N",i+d/y*(i-22),i+m/y*(i-22)+8)}function l_(n,e,t,i){n.fillStyle=i.c,n.strokeStyle="#000",n.lineWidth=2,n.beginPath(),n.arc(e,t,i.s*1.4,0,Math.PI*2),n.fill(),n.stroke(),i.label&&(n.fillStyle="#000",n.font=`bold ${i.s*2}px sans-serif`,n.textAlign="center",n.textBaseline="middle",n.fillText(i.label,e,t+1))}function Tc(){let n=$e.bigmapc.getContext("2d"),e=$e.bigmapc.width,t=e/1400;n.drawImage(Ma,0,0,e,e);let i=_.player,s=i.getPos(),r=a_().concat([{...ut.airport,c:"#ffffff",s:9,label:"\u2708"},{...ut.police,c:"#2a6bff",s:8,label:"P"},{...ut.casino,c:"#c77dff",s:8,label:"$"},{...ut.marina,c:"#3fa9ff",s:8,label:"\u2693"},{...ut.dealer,c:"#ff8800",s:8,label:"S"}]);o_(n,(a,l)=>[(a+$t)*t,(l+$t)*t],7);for(let a of r)l_(n,(a.x+$t)*t,(a.z+$t)*t,{...a,s:a.s*1.1});let o=i.vehicle?i.vehicle.heading:i.heading;n.save(),n.translate((s.x+$t)*t,(s.z+$t)*t),n.rotate(Math.atan2(Math.cos(o),Math.sin(o))+Math.PI/2),n.fillStyle="#fff",n.strokeStyle="#000",n.lineWidth=2,n.beginPath(),n.moveTo(0,-14),n.lineTo(10,11),n.lineTo(0,6),n.lineTo(-10,11),n.closePath(),n.fill(),n.stroke(),n.restore()}var d_="puntacana-cyp-v1-",h_=1/15,I0=[15087942,3835647,16760331,8599788,448160,16711790,16471559,46296],Pe={on:!1,host:!1,id:"",code:"",name:"",color:3835647,status:"",remotes:new Map,conns:new Map},es=null,Xs=null,D0=0,L0=0,u_=!1,Ec="";function p_(){let n=new URLSearchParams(location.search),e={debug:0};return n.get("peerhost")&&(e.host=n.get("peerhost"),e.port=+(n.get("peerport")||9e3),e.path=n.get("peerpath")||"/",e.secure=n.get("peersecure")==="1"),e}function xs(n){Pe.status=n,_.onNetStatus&&_.onNetStatus(n)}var Dw=()=>Array.from({length:4},()=>"ABCDEFGHJKMNPQRSTUVWXYZ23456789"[Math.floor(Math.random()*31)]).join("");function m_(n){ba(),Pe.name=(n||"Jugador").slice(0,14),Pe.code=Dw(),Pe.host=!0,Pe.color=I0[0],xs("Creando sala\u2026"),es=new lc(d_+Pe.code,p_()),es.on("open",e=>{Pe.on=!0,Pe.id=e,xs(`Sala ${Pe.code} lista \xB7 comparte el c\xF3digo`)}),es.on("connection",e=>{e.on("open",()=>{Pe.conns.set(e.peer,e);let t=I0[Pe.conns.size%I0.length];e.send({t:"welcome",id:e.peer,color:t,hour:_.hour,host:Pe.id})}),e.on("data",t=>U0(t,e)),e.on("close",()=>f_(e.peer)),e.on("error",()=>f_(e.peer))}),es.on("error",e=>{e.type==="unavailable-id"?(xs("Ese c\xF3digo ya existe, intenta otra vez"),ba()):xs("Error de conexi\xF3n: "+(e.type||e.message))})}function g_(n,e){if(ba(),Pe.name=(n||"Jugador").slice(0,14),Pe.code=(e||"").trim().toUpperCase(),Pe.host=!1,Pe.code.length<4){xs("Escribe el c\xF3digo de la sala");return}xs("Conectando\u2026"),es=new lc(p_()),es.on("open",t=>{Pe.id=t,Xs=es.connect(d_+Pe.code,{serialization:"json"});let i=setTimeout(()=>{Pe.on||xs("No se encontr\xF3 la sala "+Pe.code+". \xBFEl c\xF3digo est\xE1 bien y tu amigo sigue en la sala?")},12e3);Xs.on("open",()=>{clearTimeout(i),Pe.on=!0,xs(`Conectado a la sala ${Pe.code}`)}),Xs.on("data",s=>U0(s,Xs)),Xs.on("close",()=>{Pe.on&&(te.big("SALA CERRADA","#ff4d4d",2.5,"El anfitri\xF3n se fue"),ba())})}),es.on("error",t=>xs(t.type==="peer-unavailable"?"No existe la sala "+Pe.code:"Error de conexi\xF3n: "+(t.type||t.message)))}function ba(){if(es)try{Mr({t:"bye",i:Pe.id}),es.destroy()}catch{}es=null,Xs=null,Pe.on=!1,Pe.conns.clear();for(let n of Pe.remotes.values())n.remove();Pe.remotes.clear(),xs("")}function f_(n){Pe.conns.delete(n);let e=Pe.remotes.get(n);e&&(te.say(`<b>${Sa(e.name)}</b> sali\xF3 de la sala`,3),e.remove(),Pe.remotes.delete(n)),Pe.host&&Mr({t:"bye",i:n})}function Mr(n,e){if(Pe.host)for(let[t,i]of Pe.conns)t!==e&&i.open&&i.send(n);else Xs&&Xs.open&&Xs.send(n)}var Sa=n=>String(n).replace(/[<>&"]/g,e=>({"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;"})[e]);function U0(n,e){if(!(!n||typeof n!="object"))switch(Pe.host&&n.t!=="hit"&&Mr(n,e.peer),n.t){case"welcome":Pe.color=n.color,_.hour=n.hour,te.big("\xA1CONECTADO!","#7ee081",2.5,`Sala ${Pe.code} \xB7 pausa \u2192 "Ir con mis amigos"`);break;case"st":{if(n.i===Pe.id)return;let t=Pe.remotes.get(n.i);t||(t=new N0(n.i,n),Pe.remotes.set(n.i,t),te.say(`<b>${Sa(t.name)}</b> entr\xF3 a la sala`,3)),t.apply(n);break}case"shot":{if(n.i===Pe.id)return;let t=new I().fromArray(n.a),i=new I().fromArray(n.b);ur(t,i),Qr(t),Xe(n.s||"shot",li(t.x,t.y,t.z)*.8);break}case"hit":if(n.to===Pe.id)Lw(n);else if(Pe.host){let t=Pe.conns.get(n.to);t&&t.open&&t.send(n)}break;case"kill":te.say(n.k?`\u{1F480} <b>${Sa(n.k)}</b> tumb\xF3 a <b>${Sa(n.v)}</b>`:`\u{1F480} <b>${Sa(n.v)}</b> se muri\xF3`,4);break;case"hour":Pe.host||(_.hour=n.h);break;case"bye":{let t=Pe.remotes.get(n.i);t&&(te.say(`<b>${Sa(t.name)}</b> sali\xF3 de la sala`,3),t.remove(),Pe.remotes.delete(n.i));break}}}function Lw(n){let e=_.player;e.dead||(Ec=n.n||"",n.veh&&e.vehicle?e.vehicle.damage(n.d,"enemy"):(e.damage(n.d,"friend"),fr({x:e.pos.x,y:e.pos.y+1.3,z:e.pos.z},6)))}function Nw(n,e){let t=document.createElement("canvas");t.width=256,t.height=64;let i=t.getContext("2d");i.font="bold 34px Inter, Arial, sans-serif",i.textAlign="center",i.textBaseline="middle",i.lineWidth=7,i.strokeStyle="rgba(0,0,0,.85)",i.strokeText(n,128,34),i.fillStyle="#"+e.toString(16).padStart(6,"0"),i.fillText(n,128,34);let s=new Is(t);s.colorSpace=ln;let r=new nl(new Ho({map:s,depthTest:!1,transparent:!0}));return r.scale.set(2.4,.6,1),r.renderOrder=10,r}var N0=class{constructor(e,t){this.id=e,this.name=String(t.n||"Amigo").slice(0,14),this.color=t.c||3835647,this.isRemote=!0,this.m=Kr({shirt:this.color,pants:2236962,cap:this.color,female:!1}),this.root=this.m.root,this.root.userData.entity=this,this.tag=Nw(this.name,this.color),_.scene.add(this.tag),this.pos=new I().fromArray(t.p),this.tgt=this.pos.clone(),this.heading=t.h||0,this.phase=0,this.st=t,this.ghost=null,this.ghostKey="",this.vp=new I,_.scene.add(this.root)}get dead(){return!!this.st.d}apply(e){this.st=e,this.tgt.fromArray(e.p),e.v&&this.vp.fromArray(e.v.p)}netHit(e,t){Mr({t:"hit",to:this.id,d:Math.round(e),n:Pe.name,veh:!!t}),t||fr({x:this.pos.x,y:this.pos.y+1.3,z:this.pos.z},8),Xe("hit",.6)}update(e){let t=this.st,i=Math.min(1,e*10),s=this.pos.clone();this.pos.distanceTo(this.tgt)>25?this.pos.copy(this.tgt):this.pos.lerp(this.tgt,i);let r=(t.h||0)-this.heading;r=Math.atan2(Math.sin(r),Math.cos(r)),this.heading+=r*i;let o=t.v;if(o&&jr[o.k]){this.ghostKey!==o.k+o.c&&this.makeGhost(o);let a=this.ghost;a.pos.distanceTo(this.vp)>30?a.pos.copy(this.vp):a.pos.lerp(this.vp,i);let l=o.h-a.heading;if(l=Math.atan2(Math.sin(l),Math.cos(l)),a.heading+=l*i,a.parts.root.position.copy(a.pos),a.plane?a.parts.root.rotation.set(-(o.pi||0),a.heading,o.ro||0,"YXZ"):(a.parts.root.rotation.set(0,a.heading,0),a.parts.body.rotation.set(o.ti||0,0,o.le||0)),a.parts.wheels)for(let c of a.parts.wheels)c.spin.rotation.x+=(o.sp||0)*e*2.5,c.front&&(c.pivot.rotation.y=-(o.st||0));this.root.visible=!1,this.tag.position.set(a.pos.x,a.pos.y+3.2,a.pos.z)}else{if(this.ghost&&this.dropGhost(),this.root.visible=!0,this.root.position.set(this.pos.x,this.pos.y+.03,this.pos.z),t.d)this.root.rotation.set(-Math.PI/2,this.heading,0,"YXZ");else{this.root.rotation.set(0,this.heading,0);let a=Math.hypot(this.pos.x-s.x,this.pos.z-s.z);this.phase+=a*2.6,Os(this.m,this.phase,a>.002?t.r?.9:.6:0,!!t.a),this.m.gun.visible=xn[t.w]?!xn[t.w].melee:!1}this.tag.position.set(this.pos.x,this.pos.y+2.35,this.pos.z)}}makeGhost(e){this.dropGhost();let t=jr[e.k],i=t.plane?Rf():t.boat?Af(t,e.c):wf(t,e.c);i.root.userData.entity={isRemote:!0,netHit:s=>this.netHit(s,!0),dead:!1},_.scene.add(i.root),this.ghost={parts:i,pos:this.vp.clone(),heading:e.h,plane:!!t.plane},this.ghostKey=e.k+e.c}dropGhost(){this.ghost&&(_.scene.remove(this.ghost.parts.root),this.ghost=null,this.ghostKey="")}remove(){this.dropGhost(),_.scene.remove(this.root),_.scene.remove(this.tag),this.m.dispose&&this.m.dispose()}};function x_(n){if(!Pe.on)return;for(let r of Pe.remotes.values())r.update(n);let e=_.player;if(e.dead&&!u_&&(Mr({t:"kill",v:Pe.name,k:Ec}),U0({t:"kill",v:Pe.name,k:Ec},{peer:Pe.id})),e.dead||(Ec=e.hp<100?Ec:""),u_=e.dead,D0-=n,D0>0)return;D0=h_;let t=e.vehicle,i=r=>Math.round(r*100)/100,s={t:"st",i:Pe.id,n:Pe.name,c:Pe.color,p:[i(e.pos.x),i(e.pos.y),i(e.pos.z)],h:i(e.heading),a:e.aiming?1:0,r:e.sprinting?1:0,w:e.weapon,d:e.dead?1:0,v:t?{k:t.key,c:t.parts.color,p:[i(t.pos.x),i(t.pos.y),i(t.pos.z)],h:i(t.heading),pi:i(t.pitch||0),ro:i(t.roll||0),ti:i(t.tilt||0),le:i(t.lean||0),st:i(t.steer||0),sp:i(t.fwdSpeed?t.fwdSpeed():0)}:null};Mr(s),Pe.host&&(L0-=h_,L0<=0&&(L0=10,Mr({t:"hour",h:_.hour})))}function Wy(n,e,t){if(!Pe.on)return;let i=s=>Math.round(s*100)/100;Mr({t:"shot",i:Pe.id,a:[i(n.x),i(n.y),i(n.z)],b:[i(e.x),i(e.y),i(e.z)],s:t})}function Xy(n,e,t){if(Pe.on)for(let i of Pe.remotes.values())i.ghost?i.ghost.pos.distanceTo(e)<t+10&&n.push(i.ghost.parts.root):!i.dead&&i.pos.distanceTo(e)<t+10&&n.push(i.root)}function c_(n){if(Pe.on)for(let e of Pe.remotes.values()){let t=e.ghost?e.ghost.pos:e.pos;n.push({x:t.x,z:t.z,c:"#"+e.color.toString(16).padStart(6,"0"),s:6,edge:!0,label:e.name[0].toUpperCase()})}}function v_(){let n=Pe.remotes.values().next().value;if(!n)return!1;let e=_.player;e.vehicle&&e.exitVehicle();let t=n.ghost?n.ghost.pos:n.pos;return e.pos.set(t.x+2.5,Math.max(0,t.y),t.z+2.5),!0}var z0={hit:!1,nx:0,nz:0},zi={x:0,z:0};function Jf(n,e,t){return Math.sin(n*.045+t*1.1)*.22+Math.sin(e*.06-t*.9)*.16+Math.sin((n+e)*.11+t*1.7)*.07+Math.sin((n-e)*.21+t*2.3)*.03}var Sr=506,wi=class{constructor(e,t,i,s,r={}){this.key=e,this.spec=jr[e],this.isPlane=!!this.spec.plane,this.isBoat=!!this.spec.boat,this.parts=this.isPlane?Rf():this.isBoat?Af(this.spec,r.color):wf(this.spec,r.color),this.root=this.parts.root,this.root.userData.entity=this,this.pos=new I(t,this.isBoat?Ki:Yt(t,i),i),this.heading=s,this.vel=new I,this.steer=0,this.hp=this.spec.hp,this.maxHp=this.spec.hp,this.dead=!1,this.burn=-1,this.driver=null,this.ai=null,this.deadTime=0,this.pitch=0,this.roll=0,this.throttle=0,this.airSpeed=0,this.onGround=!0,this.wheelSpin=0,this.lean=0,this.tilt=0,this.lastVf=0,this.persistent=!!r.persistent,this.mission=!1,this.lastHitBy=null,this.smokeT=0,_.scene.add(this.root),_.vehicles.push(this),this.sync()}get speed(){return Math.hypot(this.vel.x,this.vel.z)}fwdSpeed(){return this.vel.x*Math.sin(this.heading)+this.vel.z*Math.cos(this.heading)}update(e,t){this.isPlane?this.updatePlane(e,t):this.isBoat?this.updateBoat(e,t):this.updateCar(e,t),this.updateDamage(e),this.sync()}updateCar(e,t){let i=this.spec,s=Math.sin(this.heading),r=Math.cos(this.heading),o=this.vel.x*s+this.vel.z*r,a=this.vel.x*-r+this.vel.z*s,l=this.dead||!t?0:t.throttle,c=!t||this.dead?!0:!!t.handbrake,h=!!(t&&t.nitro&&this.nitro>0&&l>0&&!this.dead);this.nitro===void 0&&(this.nitro=1),this.nitro=h?Math.max(0,this.nitro-e/4):Math.min(1,this.nitro+e/14),this.boosting=h;let f=i.maxSpeed*(h?1.22:1),u=i.accel*(h?1.9:1);if(l>0)o<-.5?o+=i.brake*l*e:o+=u*l*Math.max(0,1-Math.pow(Math.max(0,o)/f,1.6))*e;else if(l<0)o>.5?o+=i.brake*l*e:o>-i.maxSpeed*.3&&(o+=i.accel*.6*l*e);else{let b=2*e;o=Math.abs(o)<b?0:o-Math.sign(o)*b}if(o-=o*Math.abs(o)*45e-5*e,c){let b=(t?7:14)*e;o=Math.abs(o)<b?0:o-Math.sign(o)*b}let d=Math.abs(a),m=i.grip*(1+Math.min(.35,Math.abs(o)/90));d>4&&(m*=.55),c&&t&&(m=1.3),t&&l>.5&&Math.abs(t.steer)>.4&&Math.abs(o)>12&&i.grip<8.5&&(m*=.7),a*=Math.exp(-m*e);let g=(t&&!this.dead?t.steer:0)*i.steer/(1+Math.abs(o)/32);this.steer+=(g-this.steer)*Math.min(1,e*(Math.abs(g)>Math.abs(this.steer)?9:12));let p=o*Math.tan(this.steer)/2.7*(c&&t?1.55:1);d>2&&Math.abs(o)>5&&!c&&(p+=tt(a*.12,-.8,.8)*Math.sign(o)),c&&t&&Math.abs(o)>8&&(a+=p*o*.05*e*10),this.vel.x=s*o-r*a,this.vel.z=r*o+s*a,this.heading=un(this.heading-p*e),this.pos.x+=this.vel.x*e,this.pos.z+=this.vel.z*e,this.collideStatic(),this.pos.y=Yt(this.pos.x,this.pos.z);let v=(o-this.lastVf)/Math.max(e,1e-4);this.lastVf=o,this.tilt=aa(this.tilt,tt(-v*.0045,-.07,.07),Math.min(1,e*6)),this.lean=aa(this.lean,tt(p*o*.0045+a*.004,-.1,.1),Math.min(1,e*6)),this.wheelSpin+=o*e/i.wheelR;let S=!this.dead&&(l<0&&o>.5||t&&c&&Math.abs(o)>1);this.parts.tails&&(this.parts.tails.material=S?ey:hc);let x=!this.dead&&(d>3.2||c&&t&&Math.abs(o)>6||S&&l<0&&o>22);if(this.skid=x?Math.min(1,Math.max(d/10,Math.abs(o)/30)):0,x&&this.pos.y>-.3&&(this.skidT=(this.skidT||0)-e,this.skidT<=0)){this.skidT=.025;let b=i.W/2-.15,T=i.L*.3;for(let M of[-1,1])ly(this.pos.x-s*T+r*M*b,this.pos.y,this.pos.z-r*T-s*M*b,this.heading);this.driver==="player"&&Math.random()<.5&&Lf({x:this.pos.x-s*T,y:this.pos.y+.3,z:this.pos.z-r*T},1)}if(this.pos.y<Ki-.6&&!this.dead&&(this.hp=0,this.burn=.01),t&&l!==0&&Math.random()<.3&&this.driver==="player"&&uy({x:this.pos.x-s*i.L*.5,y:this.pos.y+.35,z:this.pos.z-r*i.L*.5}),h)for(let b of[-1,1])dc({x:this.pos.x-s*(i.L*.5+.2)+r*b*(i.W/2-.55),y:this.pos.y+.4,z:this.pos.z-r*(i.L*.5+.2)-s*b*(i.W/2-.55)},.35)}updateBoat(e,t){let i=this.spec,s=Math.sin(this.heading),r=Math.cos(this.heading),o=this.vel.x*s+this.vel.z*r,a=this.vel.x*-r+this.vel.z*s,l=this.dead||!t?0:t.throttle;l>0?o+=i.accel*l*Math.max(0,1-o/i.maxSpeed)*e:l<0&&(o>.5?o+=i.brake*l*e:o>-6&&(o+=i.accel*.4*l*e)),o-=o*(.35+(t&&t.handbrake?1.6:0))*e,a*=Math.exp(-i.grip*e),this.pos.x<Sr+8&&(o*=Math.exp(-1.5*e));let h=t&&!this.dead?t.steer:0;this.steer+=(h-this.steer)*Math.min(1,e*5);let f=this.steer*i.steer*Math.min(1,Math.abs(o)/5)*Math.sign(o||1)*(1.15-.4*Math.min(1,Math.abs(o)/i.maxSpeed));a+=f*o*.08*e,this.heading=un(this.heading-f*e),this.vel.x=s*o-r*a,this.vel.z=r*o+s*a,this.pos.x+=this.vel.x*e,this.pos.z+=this.vel.z*e,this.collideStatic(),this.collidePier();let u=Vf.uTime.value,d=i.L*.4,m=i.W*.45,y=Jf(this.pos.x+s*d,this.pos.z+r*d,u),g=Jf(this.pos.x-s*d,this.pos.z-r*d,u),p=Jf(this.pos.x-r*m,this.pos.z+s*m,u),v=Jf(this.pos.x+r*m,this.pos.z-s*m,u),S=Math.min(1,Math.max(0,o)/(i.maxSpeed*.5)),x=Ki+(y+g+p+v)/4-i.draft+S*.12-(this.dead?Math.min(2.5,this.deadTime*.25):0);this.pos.y=aa(this.pos.y,x,Math.min(1,e*6));let b=-S*(1-S*.5)*.16;this.tilt=aa(this.tilt,Math.atan2(g-y,d*2)+b,Math.min(1,e*5)),this.lean=aa(this.lean,Math.atan2(p-v,m*2)*.8+tt(f*o*.012,-.3,.3),Math.min(1,e*5));let T=Math.abs(o);if(T>3&&!this.dead&&Math.random()<Math.min(.8,T/15)*(this.driver==="player"?1:.4)){let M=this.pos.x-s*i.L*.5,E=this.pos.z-r*i.L*.5;if(n0({x:M,y:Ki+.15,z:E},T,-s*T*.15,-r*T*.15),T>12&&Math.random()<.5)for(let C of[-1,1])n0({x:this.pos.x+s*i.L*.3+r*C*i.W*.55,y:Ki+.1,z:this.pos.z+r*i.L*.3-s*C*i.W*.55},T*.5,r*C*2,-s*C*2)}this.parts.rider&&(this.parts.rider.visible=this.driver==="player")}collidePier(){for(let e of oo(this)){let t=e.r;if(e.x<Ve.x0-t||e.x>Ve.x1+t||Math.abs(e.z-Ve.z)>Ve.hw+t)continue;let i=0,s=0;if(e.x>Ve.x1)i=Ve.x1+t-e.x;else{let c=e.z>Ve.z?1:-1;s=Ve.z+c*(Ve.hw+t)-e.z}this.pos.x+=i,this.pos.z+=s;let r=Math.hypot(i,s)||1,o=i/r,a=s/r,l=this.vel.x*o+this.vel.z*a;l<0&&(this.vel.x-=1.4*l*o,this.vel.z-=1.4*l*a,-l>7&&(this.damage((-l-7)*10,this.driver==="player"?"self":null),Xe("crash",li(this.pos.x,this.pos.y,this.pos.z)*.6)))}}collideStatic(){let e=Math.sin(this.heading),t=Math.cos(this.heading),i=this.spec.L*.27,s=this.spec.W*.55,r=!1,o=0,a=0;for(let f of[1,-1]){zi.x=this.pos.x+e*i*f,zi.z=this.pos.z+t*i*f;let u=zi.x,d=zi.z;if(gs(zi,s,this.pos.y+.5,z0)&&(this.pos.x+=zi.x-u,this.pos.z+=zi.z-d,r=!0,o+=z0.nx,a+=z0.nz),!this.isBoat&&!this.isPlane){let m=zi.x,y=zi.z,g=Dy(zi,s);g&&(this.pos.x+=zi.x-m,this.pos.z+=zi.z-y,r=!0,o+=g.nx,a+=g.nz)}}let l=this.pos.x>Ve.x0&&Math.abs(this.pos.z-Ve.z)<Ve.hw,c=this.isBoat?{minX:Sr,maxX:1500,minZ:-1500,maxZ:1500}:Qi,h=this.isBoat?c.maxX:l?Ve.x1-3:Qi.maxX;if(this.pos.x>h&&(this.pos.x=h,o-=1,r=!0),this.pos.x<c.minX&&(this.pos.x=c.minX,o+=1,r=!0),this.pos.z>c.maxZ&&(this.pos.z=c.maxZ,a-=1,r=!0),this.pos.z<c.minZ&&(this.pos.z=c.minZ,a+=1,r=!0),r){let f=Math.hypot(o,a)||1;o/=f,a/=f;let u=this.vel.x*o+this.vel.z*a;u<0&&(this.vel.x-=1.3*u*o,this.vel.z-=1.3*u*a,this.vel.x*=.9,this.vel.z*=.9,-u>(this.isBoat&&this.pos.x<Sr+1?99:7)&&(this.damage((-u-7)*14,this.driver==="player"?"self":null),Xe("crash",li(this.pos.x,this.pos.y,this.pos.z)*Math.min(1,-u/25)),ps({x:this.pos.x-o*2,y:this.pos.y+.6,z:this.pos.z-a*2},10),this.driver==="player"&&(_.shake=Math.max(_.shake,Math.min(1,-u/30)))))}return r}updatePlane(e,t){let i=this.spec;t=t||{},this.dead?this.throttle=0:this.throttle=tt(this.throttle+(t.throttle||0)*.55*e,0,1);let s=tt((this.airSpeed-8)/22,0,1),r=Yt(this.pos.x,this.pos.z),o=.0035*this.airSpeed*this.airSpeed+(this.onGround?t.brake?8:.5:0);this.airSpeed+=(this.throttle*i.thrust-o-Math.sin(this.pitch)*9.8)*e,this.airSpeed=Math.max(0,this.airSpeed),this.onGround?(this.heading=un(this.heading-(t.roll||0)*.7*e*Math.min(1,this.airSpeed/4)-(t.yaw||0)*.5*e*Math.min(1,this.airSpeed/4)),this.roll*=Math.max(0,1-6*e),this.pitch+=(t.pitch||0)*.8*s*e,this.pitch<0&&(this.pitch=0)):(this.pitch+=(t.pitch||0)*1*Math.max(.3,s)*e,this.roll+=(t.roll||0)*1.9*Math.max(.3,s)*e,t.roll||(this.roll-=this.roll*.9*e),this.heading=un(this.heading+(-(t.yaw||0)*.55-Math.sin(this.roll)*.95)*s*e)),this.roll=tt(this.roll,-1.35,1.35),this.pitch=tt(this.pitch,-1.1,1.1);let a=Math.cos(this.pitch),l=this.airSpeed<i.stall?(1-this.airSpeed/i.stall)*14:0;if(this.vel.set(Math.sin(this.heading)*a*this.airSpeed,Math.sin(this.pitch)*this.airSpeed-l,Math.cos(this.heading)*a*this.airSpeed),this.onGround&&this.vel.y<0&&(this.vel.y=0),this.pos.addScaledVector(this.vel,e),this.pos.y<=r){let y=this.vel.y;if(!this.onGround&&(y<-9||Math.abs(this.roll)>.55||this.pitch<-.3)){this.pos.y=r,this.crash();return}if(this.pos.y=r,!this.onGround&&r<Ki-.2){this.crash();return}this.onGround=!0}else this.pos.y>r+.4&&(this.onGround=!1);if(this.onGround&&r<Ki-.2&&this.airSpeed>3){this.crash();return}let c=Math.sin(this.heading),h=Math.cos(this.heading),f=-h*Math.cos(this.roll),u=c*Math.cos(this.roll),d=Math.sin(this.roll),m=(y,g,p)=>{let v=Uf(y,p,g);return v&&g<v.h};if(!this.dead&&(m(this.pos.x+c*3,this.pos.y+1,this.pos.z+h*3)||m(this.pos.x+f*5,this.pos.y+2-d*5,this.pos.z+u*5)||m(this.pos.x-f*5,this.pos.y+2+d*5,this.pos.z-u*5)))if(this.onGround&&this.airSpeed<8)this.pos.x-=this.vel.x*e*2,this.pos.z-=this.vel.z*e*2,this.airSpeed=0;else{this.crash();return}(Math.abs(this.pos.x)>1450||Math.abs(this.pos.z)>1450)&&(this.heading=un(this.heading+Math.PI*e*.5)),this.pos.y>700&&(this.pitch=Math.min(this.pitch,0)),this.parts.prop.rotation.z+=(5+this.throttle*60)*e}crash(){this.vel.set(0,0,0),this.airSpeed=0,this.hp=0,this.explode()}damage(e,t){this.dead||e<=0||(this.hp-=e,t&&(this.lastHitBy=t),t==="player"&&(this.ai&&this.ai.mode==="traffic"&&(this.ai.panic=12),this.spec.police&&Math.random()<.15&&Si(1)),this.hp<=0&&(this.hp=0,this.burn<0&&(this.burn=4.5)))}updateDamage(e){if(this.dead){this.deadTime+=e,this.deadTime<25&&Math.random()<.15&&t0({x:this.pos.x,y:this.pos.y+1.2,z:this.pos.z},.1,1.4);return}let t=this.hp/this.maxHp;if(this.smokeT-=e,t<.4&&this.smokeT<=0){this.smokeT=t<.2?.05:.15;let i=Math.sin(this.heading),s=Math.cos(this.heading);t0({x:this.pos.x+i*1.5,y:this.pos.y+1.1,z:this.pos.z+s*1.5},t<.2?.15:.5,.8)}if(this.burn>=0){this.burn-=e;let i=Math.sin(this.heading),s=Math.cos(this.heading);for(let r=0;r<3;r++)dc({x:this.pos.x+i*1.4,y:this.pos.y+1,z:this.pos.z+s*1.4},1.2);this.burn<=0&&this.explode()}}explode(){if(this.dead)return;this.dead=!0,this.hp=0,this.burn=-1,this.deadTime=0,this.parts.bodyMesh&&(this.parts.bodyMesh.material=Kv),this.parts.rider&&(this.parts.rider.visible=!1),this.vel.x*=.3,this.vel.z*=.3,this.spec.police&&this.lastHitBy==="player"&&Si(2);let e=this.lastHitBy==="player"||this.driver==="player"?"player":null;Nf(this.pos.clone().setY(this.pos.y+.8),e,this.isPlane?1.4:1),this.ai&&(this.ai.mode="dead")}sync(){if(this.root.position.copy(this.pos),this.isPlane){this.root.rotation.set(-this.pitch,this.heading,this.roll,"YXZ");return}if(this.root.rotation.set(0,this.heading,0),this.parts.body.rotation.set(this.tilt,0,this.lean),!this.isBoat)for(let e of this.parts.wheels)e.spin.rotation.x=this.wheelSpin,e.front&&(e.pivot.rotation.y=-this.steer)}remove(){_.scene.remove(this.root);let e=_.vehicles.indexOf(this);e>=0&&_.vehicles.splice(e,1),this.removed=!0}};function y_(n){let e=_.vehicles;for(let t=0;t<e.length;t++){let i=e[t];if(!(i.isPlane&&!i.onGround))for(let s=t+1;s<e.length;s++){let r=e[s];if(r.isPlane&&!r.onGround)continue;let o=r.pos.x-i.pos.x,a=r.pos.z-i.pos.z;if(Math.abs(o)>6||Math.abs(a)>6)continue;let l=null,c=oo(i),h=oo(r);for(let g of c)for(let p of h){let v=p.x-g.x,S=p.z-g.z,x=g.r+p.r,b=v*v+S*S;if(b<x*x){let T=Math.sqrt(b)||.01,M=x-T;(!l||M>l.pen)&&(l={nx:v/T,nz:S/T,pen:M})}}if(!l)continue;let f=i.isPlane?2:i.spec.hp/900,u=r.isPlane?2:r.spec.hp/900,d=u/(f+u),m=f/(f+u);i.pos.x-=l.nx*l.pen*d,i.pos.z-=l.nz*l.pen*d,r.pos.x+=l.nx*l.pen*m,r.pos.z+=l.nz*l.pen*m;let y=(r.vel.x-i.vel.x)*l.nx+(r.vel.z-i.vel.z)*l.nz;if(y<0){let g=-1.4*y;if(i.vel.x-=l.nx*g*d,i.vel.z-=l.nz*g*d,r.vel.x+=l.nx*g*m,r.vel.z+=l.nz*g*m,-y>6){let p=(-y-6)*12,v=r.driver==="player"?"player":null,S=i.driver==="player"?"player":null;i.damage(p*d*2,v),r.damage(p*m*2,S),Xe("crash",li(i.pos.x,i.pos.y,i.pos.z)*Math.min(1,-y/20)),ps({x:(i.pos.x+r.pos.x)/2,y:i.pos.y+.7,z:(i.pos.z+r.pos.z)/2},12),(i.driver==="player"||r.driver==="player")&&(_.shake=Math.max(_.shake,Math.min(1,-y/25)))}}}}for(let t of e){let i=t.speed;if(!(t.isPlane&&!t.onGround))for(let s of _.peds){if(s.dead&&!s.fly)continue;let r=s.pos.x-t.pos.x,o=s.pos.z-t.pos.z;if(!(r*r+o*o>16)&&!(s.pos.y>t.pos.y+1.5))for(let a of oo(t)){let l=s.pos.x-a.x,c=s.pos.z-a.z,h=a.r+.35,f=l*l+c*c;if(f<h*h){let u=Math.sqrt(f)||.01;i>5&&!s.dead?s.hitByCar(t,i):(s.pos.x=a.x+l/u*h,s.pos.z=a.z+c/u*h);break}}}}}function oo(n){if(n.isPlane)return[{x:n.pos.x,z:n.pos.z,r:2.5}];let e=Math.sin(n.heading),t=Math.cos(n.heading),i=n.spec.L*.27,s=n.spec.W*.55;return[{x:n.pos.x+e*i,z:n.pos.z+t*i,r:s},{x:n.pos.x-e*i,z:n.pos.z-t*i,r:s}]}var jf=Xn-10.5,Kf=Ti+10.5,S_=34,b_=16,T_=new I,Oi=class{constructor(e,t,i={}){this.isPed=!0,this.type=i.type||"civ",this.beach=!!i.beach;let s=Math.random()<.55,r=this.beach?{swim:s?"f":"m",female:s}:this.type==="gang"?{shirt:9109504,pants:1118481,cap:1118481}:this.type==="cop"?{shirt:1784427,pants:858922,cap:858922}:{};this.m=Kr(r),this.root=this.m.root,this.root.userData.entity=this,this.pos=new I(e,Yt(e,t),t),this.heading=0,this.vy=0,this.axis=i.axis||"z",this.dir=i.dir||1,this.line=i.line??e,this.speed=ue(1.1,1.6),this.phase=Math.random()*6,this.mission=!!i.mission,_.scene.add(this.root),_.peds.push(this),this.reset(i)}reset(e={}){this.dead=!1,this.fly=null,this.deadTime=0,this.needRespawn=!1,this.alert=!1,this.hp=e.hp||(this.type==="gang"?90:this.type==="cop"?100:60),this.state=this.type==="gang"?"enemy":this.beach?e.sun?"sun":"stroll":"walk",this.timer=0,this.shootCD=ue(.8,2),this.root.rotation.set(0,0,0),this.m.gun.visible=this.type!=="civ",this.root.visible=!0}damage(e,t,i,s){if(!this.dead){if(this.hp-=e,this.hp<=0){this.die(t,i,s);return}this.type==="civ"?t==="player"&&!this.clerk&&!this.beach&&Math.random()<.3?(this.type="gang",this.state="enemy",this.alert=!0,this.m.gun.visible=!0,this.armed=!0):this.startFlee(t==="player"?_.player.getPos():this.pos):this.alert=!0,t==="player"&&this.type==="cop"&&Si(1)}}hitByCar(e,t){let i=e.driver==="player"?"player":null;this.hp=0,this.die(i,null,!1),this.fly={vx:e.vel.x*.7,vy:3+t*.18,vz:e.vel.z*.7,spin:ue(-8,8)},Xe("hit",li(this.pos.x,this.pos.y,this.pos.z)),fr({x:this.pos.x,y:this.pos.y+1,z:this.pos.z},12),e.vel.multiplyScalar(.93)}die(e,t,i){this.dead=!0,this.state="dead",this.deadTime=0,this.m.gun.visible=!1,i?this.fly={vx:(t?t.x:0)*8,vy:7,vz:(t?t.z:0)*8,spin:ue(-10,10)}:this.fly||(this.root.rotation.x=-Math.PI/2,Df(this.pos.x,this.pos.y,this.pos.z-Math.cos(this.heading)*.9,ue(.7,1.1),4849664)),e==="player"&&(this.type==="civ"?Si(1):this.type==="cop"&&Si(3),(Math.random()<.5||this.type==="gang")&&_.dropCash&&_.dropCash(this.pos,this.type==="gang"?80+Math.random()*120:10+Math.random()*50));for(let s of _.peds)!s.dead&&s.type==="civ"&&s.pos.distanceTo(this.pos)<25&&s.startFlee(this.pos)}watchCars(){if(this.carChk=(this.carChk||0)-1,!(this.carChk>0)){this.carChk=4;for(let e of _.vehicles){let t=e.speed;if(t<7||e.isPlane||e.isBoat)continue;let i=this.pos.x-e.pos.x,s=this.pos.z-e.pos.z;if(Math.abs(i)>30||Math.abs(s)>30)continue;let r=e.vel.x/t,o=e.vel.z/t,a=i*r+s*o;if(a<0||a>t*1.3)continue;let l=i*-o+s*r;if(Math.abs(l)>2.6)continue;let c=l>=0?1:-1;this.dodgeX=-o*c,this.dodgeZ=r*c,this.dodgeT=.45,this.heading=Math.atan2(this.dodgeX,this.dodgeZ),e.driver==="player"&&Math.random()<.6&&(this.dodgeT=.45,this.fleeAfter=!0);return}this.fleeAfter&&!(this.dodgeT>0)&&(this.fleeAfter=!1,this.startFlee(_.player.getPos()))}}startFlee(e){this.type!=="civ"||this.dead||(this.state="flee",this.timer=ue(6,10),this.fleeFrom={x:e.x,z:e.z},this.root.rotation.set(0,this.heading,0))}update(e){if(this.dead){if(this.deadTime+=e,this.fly){this.fly.vy-=20*e,this.pos.x+=this.fly.vx*e,this.pos.y+=this.fly.vy*e,this.pos.z+=this.fly.vz*e,this.root.rotation.x+=this.fly.spin*e,gs(this.pos,.3,this.pos.y);let a=Yt(this.pos.x,this.pos.z);this.pos.y<=a&&(this.pos.y=a,this.fly=null,this.root.rotation.set(-Math.PI/2,this.heading,0,"YXZ"),Df(this.pos.x,this.pos.y,this.pos.z,ue(.7,1.1),4849664))}this.root.position.set(this.pos.x,this.pos.y+(this.fly?.4:.15),this.pos.z);return}let t=this.pos.x,i=this.pos.z,s=.55,r=!1;if(this.dodgeT>0)this.dodgeT-=e,this.pos.x+=this.dodgeX*7*e,this.pos.z+=this.dodgeZ*7*e,gs(this.pos,.35,.5),s=1.1;else if(this.state==="walk")this.walk(e);else if(this.state==="sun")if(this.heard())this.startFlee(this.heard());else{this.pos.y=Yt(this.pos.x,this.pos.z),this.root.position.set(this.pos.x,this.pos.y+.16,this.pos.z),this.root.rotation.set(-Math.PI/2,this.heading,0,"YXZ"),Os(this.m,0,0,!1),this.m.armL.rotation.x=this.m.armR.rotation.x=this.sunArms,this.m.foreL.rotation.x=this.m.foreR.rotation.x=this.sunArms?-1.2:0;return}else if(this.state==="stroll"){this.pos.x=this.line,this.pos.z+=this.dir*this.speed*.8*e,Math.abs(this.pos.z-this.z0)>70&&(this.dir=Math.sign(this.z0-this.pos.z)),this.heading=this.dir>0?0:Math.PI;let a=this.heard();a&&this.startFlee(a)}else if(this.state==="flee"){this.timer-=e;let a=this.pos.x-this.fleeFrom.x,l=this.pos.z-this.fleeFrom.z,c=Math.hypot(a,l)||1,h=5.5;this.heading=Math.atan2(a/c+Math.sin(this.phase*.1)*.3,l/c),this.pos.x+=Math.sin(this.heading)*h*e,this.pos.z+=Math.cos(this.heading)*h*e,gs(this.pos,.35,.5),s=1,this.timer<=0&&(this.needRespawn=!0)}else if(this.state==="enemy")r=this.enemy(e);else if(this.state==="idle"&&this.type==="civ"&&!this.clerk){for(let a of _.noises)if(_.time-a.t<.5&&Math.hypot(a.x-this.pos.x,a.z-this.pos.z)<a.r){this.startFlee(a);break}}this.type==="civ"&&!this.clerk&&!(this.dodgeT>0)&&this.watchCars();let o=Math.hypot(this.pos.x-t,this.pos.z-i);this.phase+=o*2.6,this.pos.y=Yt(this.pos.x,this.pos.z),this.root.position.set(this.pos.x,this.pos.y+.03,this.pos.z),this.root.rotation.y=this.heading,Os(this.m,this.phase,o>.001?s:0,r),this.dance&&this.state==="idle"&&Uw(this,_.time*1.04+this.phase)}heard(){for(let e of _.noises)if(_.time-e.t<.5&&Math.hypot(e.x-this.pos.x,e.z-this.pos.z)<e.r)return e;return null}walk(e){let t=this.axis==="z"?this.pos.z:this.pos.x,i=this.dir*this.speed*e;this.axis==="z"?(this.pos.x=this.line,this.pos.z+=i):(this.pos.z=this.line,this.pos.x+=i);let s=this.axis==="z"?this.pos.z:this.pos.x;if(s<jf||s>Kf)this.dir*=-1,this.axis==="z"?this.pos.z=tt(this.pos.z,jf,Kf):this.pos.x=tt(this.pos.x,jf,Kf);else for(let r of y0)if((t-r)*(s-r)<0){Math.random()<.35&&(this.axis=this.axis==="z"?"x":"z",this.line=r,this.dir=Math.random()<.5?1:-1,this.axis==="z"?this.pos.x=r:this.pos.z=r);break}this.heading=this.axis==="z"?this.dir>0?0:Math.PI:this.dir>0?Math.PI/2:-Math.PI/2;for(let r of _.noises)if(_.time-r.t<.5&&Math.hypot(r.x-this.pos.x,r.z-this.pos.z)<r.r){this.startFlee(r);break}}enemy(e){let t=_.player;if(t.dead)return!1;let i=t.getPos(),s=i.x-this.pos.x,r=i.z-this.pos.z,o=Math.hypot(s,r),a=this.type==="cop";if(a&&_.wanted===0)return this.alert=!1,!1;if(!this.alert&&(o<45||a&&o<110)&&(this.alert=!0),!this.alert||o>(a?140:90))return!1;this.heading=Math.atan2(s,r);let l=zf(this.pos.x,this.pos.z,i.x,i.z),c=l?null:Iy(this.pos,i),h=this.hp<(a?50:35),f=0;h&&l&&o<35?f=-3.5:o>22||!l?f=a?4.2:3.4:o<8&&(f=-2);let u=Math.sin(_.time*(h?1.6:.8)+this.phase)*(h?3:1.6),d=this.heading;c&&(d=Math.atan2(c.x-this.pos.x,c.z-this.pos.z),f=a?4.4:3.6,u=0,this.heading=d);let m=Math.sin(d),y=Math.cos(d);if(this.pos.x+=(m*f-y*u)*e,this.pos.z+=(y*f+m*u)*e,gs(this.pos,.35,.5),this.shootCD-=e,this.aimT=l?(this.aimT||0)+e:0,this.shootCD<=0&&l&&o<65){let g=a?_.wanted:2;this.shootCD=ue(.6,1.2)*(a&&_.wanted>=4?.6:1),this.m.armR.updateMatrixWorld(!0);let p=this.m.gun.getWorldPosition(T_).clone();Qr(p);let v=Math.min(1,this.aimT/2.5),S=tt(.5-o/120+v*.15+g*.03,.12,.65)*(t.vehicle?.75:1)*(t.moving?.8:1),x=Math.random()<S,b=new I(i.x+(x?0:ue(-2,2)),i.y+1.2+(x?0:ue(-1,1)),i.z+(x?0:ue(-2,2)));ur(p,b),Xe(a&&_.wanted>=4?"rifle":"shot",li(this.pos.x,this.pos.y,this.pos.z)*.8);let T=a?6+_.wanted*1.5:7;x&&(t.vehicle?t.vehicle.damage(T*5,"enemy"):t.damage(T,a?"police":"gang"))}return!0}remove(){_.scene.remove(this.root),this.removed=!0,this.towel&&_.scene.remove(this.towel),this.m.dispose&&this.m.dispose();let e=_.peds.indexOf(this);e>=0&&_.peds.splice(e,1)}};function Uw(n,e){let t=n.m,i=Math.sin(e*8.1),s=Math.floor(n.phase*10)%3;t.armL.rotation.x=s===0?-2.6+i*.5:-.9-i*.8,t.armR.rotation.x=s===0?-2.6-i*.5:-.9+i*.8,t.armL.rotation.z=.35,t.armR.rotation.z=-.35,t.foreL.rotation.x=t.foreR.rotation.x=-.8,t.torso.rotation.y=Math.sin(e*4.05)*.35,t.legL.rotation.x=Math.max(0,i)*.35,t.legR.rotation.x=Math.max(0,-i)*.35,t.kneeL.rotation.x=Math.max(0,i)*.5,t.kneeR.rotation.x=Math.max(0,-i)*.5,n.root.position.y+=Math.abs(i)*.07,n.root.rotation.y=n.heading+Math.sin(e*2)*.4}function G0(n,e,t,i){for(let s=0;s<20;s++){let r=Math.random()<.5?"x":"z",o=y0.filter(u=>Math.abs(u-(r==="z"?n:e))<i);if(!o.length)continue;let a=ai(o),l=tt((r==="z"?e:n)+ue(-i,i),jf,Kf),c=r==="z"?a:l,h=r==="z"?l:a,f=Math.hypot(c-n,h-e);if(!(f<t||f>i))return{x:c,z:h,axis:r,line:a,dir:Math.random()<.5?1:-1}}return null}function zw(n,e){let t=Math.sin(n.heading),i=Math.cos(n.heading),s=n.pos.x+i*(n.spec.W/2+1),r=n.pos.z-t*(n.spec.W/2+1),o=new Oi(s,r,{type:e?"cop":"civ"});e?(o.alert=!0,o.state="enemy",o.m.gun.visible=!0):o.startFlee(_.player.pos)}var ed=Vt.length,__=n=>({x:Vt[n[0]],z:Vt[n[1]]});function E_(n){let[e,t]=n,i=[];return e>0&&i.push([e-1,t]),e<ed-1&&i.push([e+1,t]),t>0&&i.push([e,t-1]),t<ed-1&&i.push([e,t+1]),i}function Qf(n,e){let t=__(n),i=__(e),s=Math.sign(i.x-t.x),r=Math.sign(i.z-t.z);return{A:t,B:i,dx:s,dz:r,rx:-r,rz:s,len:Math.abs(i.x-t.x)+Math.abs(i.z-t.z)}}var Ow=(n,e)=>n&&e&&n[0]===e[0]&&n[1]===e[1];function wc(n,e,t,i,s,r="traffic"){for(let o=0;o<25;o++){let a=[Math.floor(Math.random()*ed),Math.floor(Math.random()*ed)],l=ai(E_(a)),c=Qf(a,l),h=ue(20,c.len-30),f=c.A.x+c.rx*3.5+c.dx*h,u=c.A.z+c.rz*3.5+c.dz*h,d=Math.hypot(f-n,u-e);if(d<t||d>i||_.vehicles.some(g=>Math.hypot(g.pos.x-f,g.pos.z-u)<12))continue;let m=new wi(s,f,u,Math.atan2(c.dx,c.dz));m.ai={mode:r,a,b:l,next:null,panic:0,stuck:0,rev:0,shootCD:ue(1,2),honk:0};let y=r==="police"?15:10;return m.vel.set(Math.sin(m.heading)*y,0,Math.cos(m.heading)*y),m}return null}function Fw(n,e){let t=Math.sin(n.heading),i=Math.cos(n.heading),s=-i,r=t,o=e,a=(c,h,f)=>{let u=c-n.pos.x,d=h-n.pos.z,m=u*t+d*i;if(m<=1||m>e)return;Math.abs(u*s+d*r)<f&&(o=Math.min(o,m))};for(let c of _.vehicles)c!==n&&!(c.isPlane&&!c.onGround)&&a(c.pos.x,c.pos.z,2.6);for(let c of _.peds)!c.dead&&Math.abs(c.pos.x-n.pos.x)<e&&Math.abs(c.pos.z-n.pos.z)<e&&a(c.pos.x,c.pos.z,1.8);let l=_.player;return!l.vehicle&&!l.dead&&a(l.pos.x,l.pos.z,1.9),o<e?o:-1}function W0(n,e,t,i,s=2.2){let r=un(Math.atan2(e-n.pos.x,t-n.pos.z)-n.heading),o=n.fwdSpeed();return{steer:tt(-r*s,-1,1),throttle:tt((i-o)*.3,-1,1),handbrake:!1,diff:r}}function w_(n,e){let t=n.ai,i=Qf(t.a,t.b),s=n.pos.x-(i.A.x+i.rx*3.5),r=n.pos.z-(i.A.z+i.rz*3.5),o=s*i.dx+r*i.dz;if(!t.next&&o>i.len-30){let d=E_(t.b).filter(m=>!Ow(m,t.a));t.next=ai(d)}let a,l,c=!1;if(t.next&&o>i.len-13){let d=Qf(t.b,t.next);a=d.A.x+d.rx*3.5+d.dx*10,l=d.A.z+d.rz*3.5+d.dz*10,c=d.dx!==i.dx||d.dz!==i.dz,(Math.hypot(a-n.pos.x,l-n.pos.z)<7||o>i.len+12)&&(t.a=t.b,t.b=t.next,t.next=null)}else{let d=Math.min(o+10,i.len-12);if(a=i.A.x+i.rx*3.5+i.dx*d,l=i.A.z+i.rz*3.5+i.dz*d,t.next&&o>i.len-25){let m=Qf(t.b,t.next);c=m.dx!==i.dx||m.dz!==i.dz}}t.panic=Math.max(0,t.panic-e);for(let d of _.noises)if(_.time-d.t<.4&&Math.hypot(d.x-n.pos.x,d.z-n.pos.z)<d.r){t.panic=Math.max(t.panic,8);break}let h=t.panic>0?24:c?7:13;if(t.panic<=0){let d=_0(i.dx!==0?"x":"z"),m=i.len-13.5-o;d!=="g"&&m>-1&&m<32&&!(d==="y"&&m<8)&&(h=Math.min(h,Math.max(0,m*.8)))}let f=Fw(n,t.panic>0?9:15);if(f>0){h=f<7?0:Math.min(h,(f-6)*1.2),t.honk-=e;let d=_.player;f<9&&t.honk<=0&&!d.vehicle&&Math.hypot(d.pos.x-n.pos.x,d.pos.z-n.pos.z)<12&&(t.honk=4,Xe("horn",li(n.pos.x,n.pos.y,n.pos.z,80)))}let u=W0(n,a,l,h);return h===0&&(u.handbrake=n.speed<.5),u}function Bw(n,e){let t=n.ai,i=_.player;if(_.wanted===0||i.dead)return n.isBoat?{throttle:0,steer:0,handbrake:!0}:kw(n,e);if(t.mode==="roadblock")return{throttle:0,steer:0,handbrake:!0};let s=i.getPos(),r=i.vehicle?i.vehicle.vel:T_.set(0,0,0),o=_.lostTimer<3,a,l,c=Math.hypot(s.x-n.pos.x,s.z-n.pos.z);if(o||c<25){let d=tt(c/Math.max(18,n.speed),.3,1.6);if(a=s.x+r.x*d,l=s.z+r.z*d,i.vehicle&&c<22&&i.vehicle.speed>10){let m=i.vehicle.heading,y=t.pitSide=t.pitSide||(Math.random()<.5?1:-1);a=s.x-Math.sin(m)*1.8+Math.cos(m)*y*1.2+r.x*.25,l=s.z-Math.cos(m)*1.8-Math.sin(m)*y*1.2+r.z*.25}}else{let d=_.lastSeen||s,m=_.time*.25+(t.searchOff=t.searchOff??Math.random()*6);a=d.x+Math.cos(m)*45,l=d.z+Math.sin(m)*45}let h=Math.hypot(a-n.pos.x,l-n.pos.z),f=h>30?n.spec.maxSpeed*.95:h>12?Math.max(16,i.vehicle?i.vehicle.speed+7:14):i.vehicle&&i.vehicle.speed>6?i.vehicle.speed+6:0;if(!o&&c>25&&(f=Math.min(f,22)),!i.vehicle&&c<25&&(f=c>9?6:0),t.rev>0)return t.rev-=e,{throttle:-1,steer:t.revSteer,handbrake:!1};let u=W0(n,a,l,f,2.8);return Math.abs(u.diff)>.9&&n.speed>18&&(u.throttle=Math.min(u.throttle,-.4)),f>3&&n.speed<1.2?(t.stuck+=e,t.stuck>1&&(t.rev=1.1,t.revSteer=-u.steer||1,t.stuck=0)):t.stuck=0,f===0&&(u.handbrake=!0),u}function kw(n,e){return n.ai.a?w_(n,e):{throttle:0,steer:0,handbrake:!0}}function Hw(n,e){let t=n.ai,i=t.cps[Math.min(t.cp,t.cps.length-1)];if(Math.hypot(i.x-n.pos.x,i.z-n.pos.z)<14&&(t.cp++,t.cp>=t.cps.length&&(t.finished=!0,t.cp=t.cps.length)),_.freeze||t.finished)return{throttle:0,steer:0,handbrake:!0};let r=W0(n,i.x,i.z,n.spec.maxSpeed*t.skill,2.4);return Math.abs(r.diff)>.5&&n.speed>22&&(r.throttle=-.6),n.speed<1&&!_.freeze&&(t.stuck=(t.stuck||0)+e,t.stuck>1.5&&(t.rev=1.2,t.stuck=0)),t.rev>0?(t.rev-=e,{throttle:-1,steer:-r.steer,handbrake:!1}):r}var O0=0,F0=0,Ta=0,Gw=14,Vw=new si(.95,1.9),Ww=[16735631,3835647,16766474,3065014,16777215,16752412,10182117],Xw=Ww.map(n=>new Le({color:n,roughness:.95}));function qw(n,e,t){let i=_.player.getPos();for(let s=0;s<12;s++){let r=n+ue(-t,t);if(Math.abs(r-Ve.z)<12||Math.abs(r)>670)continue;let o=Math.random()<.55,a,l=0;if(o){let f=M0.filter(d=>Math.abs(d.z-r)<8),u=f.length?ai(f):null;a=u?u.x+ue(-1,1)*.6+(Math.random()<.5?2.2:-2.2):ue(452,484),l=Math.random()<.5?Math.PI/2:-Math.PI/2}else a=ue(474,488);let c=o&&M0.length?r+ue(-1.5,1.5):r,h=Math.hypot(a-i.x,c-i.z);if(!(h<e||h>t))return R_(a,c,o,l)}return null}function R_(n,e,t,i){let s=new Oi(n,e,{beach:!0,sun:t,line:n});if(s.z0=e,s.heading=i,s.speed=ue(.9,1.3),s.sunArms=Math.random()<.4?-2.9:0,t){let r=new oe(Vw,ai(Xw));r.rotation.set(-Math.PI/2,i,0,"YXZ"),r.position.set(n,Yt(n,e)+.03,e),r.receiveShadow=!0,r.position.x-=Math.sin(i)*.85,_.scene.add(r),s.towel=r}return s}function A_([n,e]){for(let t of _.peds.filter(i=>i.beach&&i.pos.z>n-10&&i.pos.z<e+10))t.remove();for(let t=n;t<e;t+=ue(5,8)){let i=Math.random()<.6,s=i?ue(458,470):ue(474,482);R_(s,t,i,Math.random()<.5?Math.PI/2:-Math.PI/2)}}var B0=0;function Yw(n,e){B0-=n;let t=e.x>300,i=0;for(let s=_.peds.length-1;s>=0;s--){let r=_.peds[s];if(!r.beach)continue;let o=Math.hypot(r.pos.x-e.x,r.pos.z-e.z);if(o>210||r.needRespawn&&o>50||r.dead&&r.deadTime>40&&o>30){r.remove();continue}i++}t&&B0<=0&&i<Gw&&(B0=.25,qw(e.z,i<4?20:60,150))}function C_(){_.spawnFleeingDriver=zw;let n=_.player;for(let e=0;e<S_;e++){let t=G0(n.pos.x,n.pos.z,15,200);t&&new Oi(t.x,t.z,t)}for(let e=0;e<b_;e++)wc(n.pos.x,n.pos.z,40,300,P_());for(let e of Vs)e.vehicle=null,Math.hypot(e.x-n.pos.x,e.z-n.pos.z)<130&&(e.vehicle=new wi(e.spec,e.x,e.z,e.h,{persistent:!0}),e.vehicle.spot=e)}function P_(){let n=Math.random();return n<.42?"sedan":n<.58?"taxi":n<.72?"tacona":n<.8?"rango":n<.85?"mustango":n<.89?"ferrino":n<.93?"aston":n<.96?"porsa":n<.985?"lambora":"veloce"}function Rc(n){let e=_.player,t=e.getPos();for(let r=_.peds.length-1;r>=0;r--){let o=_.peds[r],a=Math.hypot(o.pos.x-t.x,o.pos.z-t.z);if(o.root.visible=a<170||!!o.mission,(a<260||o.mission)&&o.update(n),o.mission||o.beach)continue;if(a>250||o.needRespawn&&a>50||o.dead&&o.deadTime>40&&a>30||o.dead&&o.deadTime>90){if(o.type!=="civ"){o.remove();continue}let c=G0(t.x,t.z,80,200);c&&(o.pos.set(c.x,0,c.z),o.axis=c.axis,o.line=c.line,o.dir=c.dir,o.type="civ",o.reset())}}O0-=n,Yw(n,t);let i=_.peds.filter(r=>r.type==="civ"&&!r.mission&&!r.beach).length;if(O0<=0&&i<S_){O0=.5;let r=G0(t.x,t.z,80,200);r&&new Oi(r.x,r.z,r)}for(let r of Vs){let o=Math.hypot(r.x-t.x,r.z-t.z);!r.vehicle&&o<130&&o>60?(r.vehicle=new wi(r.spec,r.x,r.z,r.h,{persistent:!0}),r.vehicle.spot=r):r.vehicle&&o>180&&r.vehicle.driver!=="player"&&!r.vehicle.mission?(r.vehicle.remove(),r.vehicle=null):r.vehicle&&(r.vehicle.removed||Math.hypot(r.vehicle.pos.x-r.x,r.vehicle.pos.z-r.z)>20)&&(r.vehicle.spot=null,r.vehicle=null)}let s=0;for(let r=_.vehicles.length-1;r>=0;r--){let o=_.vehicles[r];if(o.driver==="player")continue;let a=Math.hypot(o.pos.x-t.x,o.pos.z-t.z),l=o.ai;l&&l.mode==="traffic"&&s++;let c=null;l&&!o.dead&&(l.mode==="traffic"?c=w_(o,n):l.mode==="police"||l.mode==="roadblock"?c=Bw(o,n):l.mode==="race"&&(c=Hw(o,n))),(a<400||o.mission||l&&l.mode==="race")&&o.update(n,c),(a>(o.dead?120:330)||l&&l.mode==="roadblock"&&a>260)&&!o.mission&&!o.spot&&o!==_.plane&&!(l&&l.mode==="race")?l&&l.mode==="police"&&_.wanted>0&&a<500||o.remove():o.dead&&o.deadTime>60&&a>60&&!o.mission&&o.remove()}F0-=n,F0<=0&&s<b_&&(F0=.7,wc(t.x,t.z,120,300,P_())),Jw(n)}var ao=0,M_=0,k0=0,H0=0,$w=n=>n.ai&&(n.ai.mode==="police"||n.ai.mode==="roadblock")&&!n.dead,V0=class{constructor(e,t){this.parts=ny(),this.root=this.parts.root,this.root.userData.entity=this,this.pos=new I(e,70,t),this.vel=new I,this.heading=0,this.hp=700,this.dead=!1,this.shootCD=2,this.leave=0,this.spin=0,_.scene.add(this.root),_.helis.push(this)}damage(e,t){this.dead||(this.hp-=e,this.hp<=0&&(this.dead=!0,this.fallV=0,t==="player"&&Si(3),I_("\xA1Derribaste el helic\xF3ptero!")))}update(e){let t=_.player,i=t.getPos();if(this.parts.rotor.rotation.y+=e*28,this.dead){this.fallV+=18*e,this.pos.y-=this.fallV*e,this.spin+=e*4,this.root.rotation.y+=this.spin*e*3,Math.random()<.6&&D_(this.pos),this.pos.y<=Yt(this.pos.x,this.pos.z)+1&&(Nf(this.pos.clone(),"player",1.6),this.remove()),this.root.position.copy(this.pos);return}_.wanted<4||t.dead?this.leave+=e:this.leave=0;let s,r,o=34;if(this.leave>0){if(s=this.pos.x+300,r=this.pos.z+300,o=120,this.leave>25){this.remove();return}}else{let S=_.time*.35;s=i.x+Math.cos(S)*28,r=i.z+Math.sin(S)*28,o=Math.max(o,Yt(i.x,i.z)+30)}let a=s-this.pos.x,l=o-this.pos.y,c=r-this.pos.z,h=42;this.vel.x+=tt(a*.8-this.vel.x,-14,14)*e,this.vel.z+=tt(c*.8-this.vel.z,-14,14)*e;let f=Math.hypot(this.vel.x,this.vel.z);f>h&&(this.vel.x*=h/f,this.vel.z*=h/f),this.vel.y=tt(l,-8,8),this.pos.addScaledVector(this.vel,e);let u=Math.atan2(i.x-this.pos.x,i.z-this.pos.z);this.heading=un(this.heading+un(u-this.heading)*Math.min(1,e*2)),this.root.position.copy(this.pos),this.root.rotation.set(0,this.heading,0);let d=Math.sin(this.heading),m=Math.cos(this.heading),y=this.vel.x*d+this.vel.z*m,g=this.vel.x*-m+this.vel.z*d;this.parts.body.rotation.set(tt(y*.012,-.35,.35),0,tt(-g*.012,-.35,.35));let p=this.parts.beam;p.material.opacity=_.night>.4?.1:0,p.material.opacity>0&&(p.lookAt(i.x,i.y,i.z),p.rotateX(Math.PI/2));let v=Math.hypot(i.x-this.pos.x,i.z-this.pos.z);if(this.shootCD-=e,this.leave===0&&v<95&&this.shootCD<=0&&!t.dead){this.shootCD=ue(.35,.7);let S=new I(this.pos.x,this.pos.y-1,this.pos.z),x=t.vehicle&&t.vehicle.speed>25,b=Math.random()<(x?.1:.2);ur(S,new I(i.x+(b?0:ue(-3,3)),i.y+1,i.z+(b?0:ue(-3,3)))),Xe("smg",li(S.x,S.y,S.z,220)*.8),b&&(t.vehicle?t.vehicle.damage(40,"police"):t.damage(9,"police"))}}remove(){_.scene.remove(this.root);let e=_.helis.indexOf(this);e>=0&&_.helis.splice(e,1),this.removed=!0}},I_=()=>{},D_=()=>{};function L_(n,e){I_=n,D_=e}function Zw(n){let e=n.vehicle;if(!e||e.isBoat||e.isPlane||e.speed<10)return!1;let t=e.vel.x/e.speed,i=e.vel.z/e.speed,s=Math.abs(t)>Math.abs(i),r=Vt.reduce((h,f)=>Math.abs(f-(s?e.pos.z:e.pos.x))<Math.abs(h-(s?e.pos.z:e.pos.x))?f:h,Vt[0]);if(Math.abs(r-(s?e.pos.z:e.pos.x))>9)return!1;let o=150,a=s?e.pos.x+Math.sign(t)*o:r,l=s?r:e.pos.z+Math.sign(i)*o;for(let h of Vt)s&&Math.abs(a-h)<14&&(a+=Math.sign(t)*18),!s&&Math.abs(l-h)<14&&(l+=Math.sign(i)*18);if(a<Xn-5||a>Ti+5||l<Xn-5||l>Ti+5)return!1;let c=[];for(let h of[-3.6,3.6]){let f=s?a:r+h,u=s?r+h:l,d=new wi(_.wanted>=4?"policeSuv":"police",f,u,s?h>0?0:Math.PI:h>0?Math.PI/2:-Math.PI/2);d.ai={mode:"roadblock",shootCD:ue(.5,1.5),stuck:0,rev:0},c.push(d)}for(let h of[-1,1]){let f=s?a-Math.sign(t)*3:r+h*6.5,u=s?r+h*6.5:l-Math.sign(i)*3,d=new Oi(f,u,{type:"cop"});d.state="enemy",d.alert=!0,d.m.gun.visible=!0}return!0}function Jw(n){let e=_.player,t=e.getPos(),i=_.vehicles.filter($w);for(let u=_.helis.length-1;u>=0;u--)_.helis[u].update(n);M_+=n;let s=_.wanted>0,r=Math.floor(M_*6)%2;Tf.emissiveIntensity=s?r?3:.1:0,Ef.emissiveIntensity=s?r?.1:3:0;let o=1e9;for(let u of i)o=Math.min(o,Math.hypot(u.pos.x-t.x,u.pos.z-t.z));for(let u of _.helis)u.dead||(o=Math.min(o,Math.hypot(u.pos.x-t.x,u.pos.z-t.z)*1.5));if(py(s?tt(1-o/150,0,1):0,_.time),_.wanted<=0||e.dead){ao=0;return}let a=!1;for(let u of i)if(Math.hypot(u.pos.x-t.x,u.pos.z-t.z)<110&&zf(u.pos.x,u.pos.z,t.x,t.z,2)){a=!0;break}for(let u of _.peds)u.type==="cop"&&!u.dead&&u.pos.distanceTo(t)<70&&(a=!0);for(let u of _.helis)!u.dead&&u.leave===0&&Math.hypot(u.pos.x-t.x,u.pos.z-t.z)<140&&(a=!0);a?(_.lostTimer=0,_.lastSeen={x:t.x,z:t.z}):_.lostTimer+=n,_.lostTimer>12+_.wanted*5&&(_.wanted--,_.crime=vc[_.wanted],_.lostTimer=0);let l=[0,2,3,5,7,9][_.wanted];Ta-=n;let c=e.vehicle&&e.vehicle.isBoat;if(i.filter(u=>u.ai.mode==="police"&&!u.isBoat).length<l&&Ta<=0&&!c&&(Ta=2,wc(t.x,t.z,100,220,_.wanted>=4&&Math.random()<.5?"policeSuv":"police","police")||(Ta=.4)),c&&Ta<=0&&i.filter(u=>u.isBoat).length<Math.min(3,_.wanted)){Ta=4;let u=Math.random()*Math.PI*2,d=Math.max(Sr+20,t.x+Math.cos(u)*140),m=t.z+Math.sin(u)*140,y=new wi("lancha",d,m,Math.atan2(t.x-d,t.z-m),{color:736657});y.ai={mode:"police",shootCD:ue(1,2),stuck:0,rev:0}}if(k0-=n,_.wanted>=3&&k0<=0&&e.vehicle&&!c&&(k0=Zw(e)?28:3),H0-=n,_.wanted>=4&&_.helis.filter(u=>!u.dead&&u.leave===0).length<(_.wanted>=5?2:1)&&H0<=0){H0=20;let u=Math.random()*Math.PI*2;new V0(t.x+Math.cos(u)*250,t.z+Math.sin(u)*250)}if(!e.vehicle){for(let u of i)if(!(u.isBoat||u.ai.deployed||u.speed>2)&&!(Math.hypot(u.pos.x-t.x,u.pos.z-t.z)>40)&&(u.ai.deployed=!0,!(_.peds.filter(d=>d.type==="cop"&&!d.dead).length>10)))for(let d of[-1,1]){let m=Math.sin(u.heading),y=Math.cos(u.heading),g=new Oi(u.pos.x+y*d*2,u.pos.z-m*d*2,{type:"cop"});g.state="enemy",g.alert=!0,g.m.gun.visible=!0}}for(let u of i){let d=Math.hypot(u.pos.x-t.x,u.pos.z-t.z);if(u.ai.shootCD-=n,_.wanted>=2&&d<50&&u.ai.shootCD<=0&&zf(u.pos.x,u.pos.z,t.x,t.z,1.5)){u.ai.shootCD=ue(.5,1)*(_.wanted>=4?.55:1);let m=new I(u.pos.x,u.pos.y+1.3,u.pos.z);Qr(m);let y=e.vehicle&&e.vehicle.speed>22,g=Math.random()<(y?.14:.28)*(1+_.wanted*.08);ur(m,new I(t.x+(g?0:ue(-2,2)),t.y+1.2,t.z+(g?0:ue(-2,2)))),Xe(_.wanted>=4?"rifle":"shot",li(m.x,m.y,m.z)*.7),g&&(e.vehicle?e.vehicle.damage(28+_.wanted*4,"police"):e.damage(5+_.wanted,"police"))}}let h=!1;if(e.vehicle)for(let u of i)!u.isBoat&&Math.hypot(u.pos.x-t.x,u.pos.z-t.z)<7&&u.speed<4&&(h=!0);for(let u of _.peds)u.type==="cop"&&!u.dead&&u.pos.distanceTo(t)<2.5&&(h=!0);let f=!e.vehicle||e.vehicle.speed<1.5;h&&f?ao+=n:ao=Math.max(0,ao-n),ao>2.2&&(ao=0,_.busted=!0),_.bustProgress=ao/2.2}var Mn=(n,e,t)=>new I(n,e,t),jw=n=>n*n*(3-2*n),Ea=[{d:5,hour:17.3,focus:[470,40],cam:[Mn(560,60,-120),Mn(600,32,60)],look:[Mn(430,10,0),Mn(420,8,120)],text:"Una isla donde el sol nunca se apaga\u2026"},{d:4.5,hour:16.4,focus:[468,150],beachStage:[130,180],cam:[Mn(486,1.6,120),Mn(486,1.4,150)],look:[Mn(462,1,140),Mn(462,1,175)],text:"\u2026y todo el mundo vino a gozar."},{d:4.5,hour:17.7,focus:[150,-60],car:!0,text:"Pero en la calle\u2026"},{d:4,hour:21.5,focus:[-20,4],cam:[Mn(-75,3,-30),Mn(-62,6,30)],look:[Mn(-10,6,4),Mn(-10,5,4)],text:"\u2026todo se juega por el dinero."},{d:4,hour:23.2,focus:[345,96],cam:[Mn(380,2,70),Mn(372,3,118)],look:[Mn(340,5,96),Mn(340,5,96)],text:"Bancos. Joyer\xEDas. Discotecas."},{d:5.5,hour:17.4,focus:[452,60],hero:!0,name:!0},{d:4.5,hour:19.2,focus:[150,50],cam:[Mn(320,140,260),Mn(260,120,200)],look:[Mn(100,0,0),Mn(90,0,-20)],title:!0}],X0=Ea.reduce((n,e)=>n+e.d,0),di,Ac,td,nd,lo,Bt=null;function Kw(){let n=document.createElement("style");n.textContent=`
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
  #trailer .skip{position:absolute;right:18px;top:calc(11vh + 12px);color:#fff;font:700 14px sans-serif;background:#0008;padding:6px 12px;border-radius:14px;border:1px solid #fff5}`,document.head.appendChild(n),di=document.createElement("div"),di.id="trailer",di.innerHTML=`<div class="bar t"></div><div class="bar b"></div><div class="cap"></div>
    <div class="name"><b>MARCOS REYES</b><i>\xABEL TIGUERE\xBB</i></div>
    <div class="title"><b>PUNTA CANA</b><span>CALLE Y PLAYA</span><small>Juega solo o con tus amigos</small></div>
    <div class="fade"></div><div class="skip"></div>`,document.body.appendChild(di),Ac=di.querySelector(".cap"),td=di.querySelector(".name"),nd=di.querySelector(".title"),lo=di.querySelector(".fade"),di.querySelector(".skip").textContent=_.touch?"Toca para saltar \u25B8":"Cualquier tecla para saltar \u25B8";let e=t=>{Bt&&Bt.t>.6&&(t.preventDefault(),N_())};di.addEventListener("pointerdown",e),addEventListener("keydown",t=>{Bt&&e(t)})}_.trailerStep=(n,e)=>{for(let t=0;t<e;t++)Y0(n)};function q0(n){di||Kw();let e=_.player;Bt={t:0,shot:-1,onDone:n,stopMusic:vy(X0+1),saved:{pos:e.pos.clone(),heading:e.heading,hour:_.hour,visible:e.root.visible}},di.classList.add("on"),lo.style.opacity=1,di.querySelector(".skip").textContent=_.touch?"Toca para saltar \u25B8":"Cualquier tecla para saltar \u25B8",_.inTrailer=!0}function N_(){if(!Bt)return;let n=Bt;Bt=null,n.stopMusic(),n.car&&n.car.remove();let e=_.player;e.pos.copy(n.saved.pos),e.heading=n.saved.heading,e.root.visible=n.saved.visible,_.hour=n.saved.hour,e.root.position.set(e.pos.x,e.pos.y+.03,e.pos.z),e.root.rotation.set(0,e.heading,0),_.camera.fov=62,_.camera.updateProjectionMatrix(),di.classList.remove("on"),Ac.style.opacity=0,td.classList.remove("on"),nd.style.opacity=0,_.inTrailer=!1,e.updateCamera(.016),n.onDone&&n.onDone()}function Qw(n){let e=Ea[n],t=_.player;Bt.shot=n,Bt.st=0,_.hour=e.hour,t.pos.set(e.focus[0],0,e.focus[1]),t.root.visible=!!e.hero;for(let i=0;i<24;i++)Rc(.15);Ac.style.opacity=0,td.classList.remove("on"),nd.style.opacity=0,e.text&&setTimeout(()=>{Bt&&Bt.shot===n&&(Ac.textContent=e.text,Ac.style.opacity=1)},350),e.name&&setTimeout(()=>{Bt&&Bt.shot===n&&td.classList.add("on")},1200),e.title&&setTimeout(()=>{Bt&&Bt.shot===n&&(nd.style.opacity=1)},500),Bt.car&&(Bt.car.remove(),Bt.car=null),e.beachStage&&A_(e.beachStage),e.car&&(Bt.car=new wi("lambora",150+3.5,-180,0,{color:16765773}),Bt.car.driver="player"),_.camera.fov=e.hero?40:55,_.camera.updateProjectionMatrix(),lo.style.transition="none",lo.style.opacity=1,requestAnimationFrame(()=>{lo.style.transition="opacity .5s",lo.style.opacity=0})}function Y0(n){if(!Bt)return;Bt.t+=n;let e=0,t=0;for(;t<Ea.length-1&&Bt.t>e+Ea[t].d;)e+=Ea[t].d,t++;if(Bt.t>=X0){N_();return}t!==Bt.shot&&Qw(t);let i=Ea[t],s=(Bt.t-e)/i.d,r=jw(s);_.time+=n,Rc(n);let o=_.camera,a=_.player;if(i.car){let l=Bt.car;l.pos.z+=38*n,l.wheelSpin+=38*n/.34,l.vel.set(0,0,38),l.sync(),a.pos.set(l.pos.x,0,l.pos.z);let c=1-r;o.position.set(l.pos.x+4.5+c*3,.9+r*1.5,l.pos.z-9+r*13),o.lookAt(l.pos.x,l.pos.y+.7,l.pos.z+1)}else if(i.hero){let h=-Math.PI/2+.35;a.pos.set(452,0,60),a.heading=h,a.root.position.set(452,.03,60),a.root.rotation.set(0,h,0),Os(a.m,0,0,!1),a.m.armL.rotation.x=-.15,a.m.armR.rotation.x=-.15,a.m.torso.rotation.y=Math.sin(Bt.t*1.4)*.05;let f=h-.6+r*.9,u=2.8-r*1.3;o.position.set(452+Math.sin(f)*u,1.45+r*.2,60+Math.cos(f)*u),o.lookAt(452,1.4+r*.25,60)}else{o.position.lerpVectors(i.cam[0],i.cam[1],r);let l=new I().lerpVectors(i.look[0],i.look[1],r);o.lookAt(l)}Bt.t>X0-.6&&(lo.style.opacity=1)}var eR=new Ct(1,1,1,32,1,!0),Ri=class{constructor(e,t,i=1.6,s=16765773,r=3){this.x=e,this.z=t,this.r=i,this.mesh=new oe(eR,new Cn({color:s,transparent:!0,opacity:.4,side:pn,depthWrite:!1,blending:ri})),this.mesh.scale.set(i,r,i),this.mesh.position.set(e,Yt(e,t)+r/2,t),_.scene.add(this.mesh)}inside(e,t=0){return Math.hypot(e.x-this.x,e.z-this.z)<this.r+t}update(e){this.mesh.material.opacity=.3+Math.sin(e*4)*.12,this.mesh.rotation.y=e}remove(){_.scene.remove(this.mesh),this.mesh.material.dispose()}},$0=class{constructor(e,t,i,s,r=12){this.x=e,this.y=t,this.z=i,this.r=r,this.mesh=new oe(new Ii(r,.7,10,40),new Cn({color:16765773,transparent:!0,opacity:.85})),this.mesh.position.set(e,t,i),this.mesh.rotation.y=s,_.scene.add(this.mesh)}setActive(e){this.mesh.material.color.setHex(e?16765773:4172287),this.mesh.material.opacity=e?.9:.35}remove(){_.scene.remove(this.mesh),this.mesh.geometry.dispose(),this.mesh.material.dispose()}},ts=()=>_.player,Cc=(n,e)=>Math.hypot(n.x-e.x,n.z-e.z);function Pc(n,e,t,i,s){let r=new wi(n,e,t,i,{color:s});return r.mission=!0,r}var co=[{title:"Llegada a B\xE1varo",start:{x:175,z:115},reward:5e3,begin(n){te.say("<b>T\xEDo Ram\xF3n:</b> \xA1Klk, sobrino! Bienvenido a Punta Cana. Aqu\xED se vive bien, pero hay que moverse.",5),te.say("<b>T\xEDo Ram\xF3n:</b> Te dej\xE9 un Ferrino Rosso en el concesionario Supercarros. B\xFAscalo y ll\xE9valo a la Marina de Cap Cana.",6),n.car=Pc("ferrino",125,-76,Math.PI/2),n.step=0},update(n,e){let t=ts();if(n.car.dead)return{fail:"\xA1Destruiste el Ferrino!"};if(n.step===0)te.objective("Ve al <b>concesionario</b> y s\xFAbete al <b>Ferrino Rosso</b>"),_.objectivePos={x:n.car.pos.x,z:n.car.pos.z},t.vehicle===n.car&&(n.step=1,n.time=150,n.mk=new Ri(ut.marina.x,ut.marina.z,6),te.say("<b>T\xEDo Ram\xF3n:</b> \xA1Ese motor ruge! Tienes poco tiempo, el comprador est\xE1 esperando en la marina.",5));else{if(n.time-=e,te.timer(n.time),n.mk.update(_.time),n.time<=0)return{fail:"Se acab\xF3 el tiempo"};if(t.vehicle!==n.car)te.objective("Vuelve al <b>Ferrino</b>"),_.objectivePos={x:n.car.pos.x,z:n.car.pos.z};else if(te.objective("Lleva el Ferrino a la <b>Marina de Cap Cana</b> sin romperlo"),_.objectivePos={x:ut.marina.x,z:ut.marina.z},n.mk.inside(n.car.pos,1)&&n.car.speed<8)return{ok:!0,extra:n.car.hp<n.car.maxHp*.5?"El carro lleg\xF3 golpeado\u2026":"\xA1Lleg\xF3 impecable!"}}},end(n){n.mk&&n.mk.remove(),n.car&&!n.ok&&(n.car.mission=!1),n.car&&(n.car.mission=!1)}},{title:"Los Cuervos",start:{x:-462,z:210},reward:8e3,begin(n){te.say("<b>T\xEDo Ram\xF3n:</b> Una banda, Los Cuervos, le est\xE1 cobrando \u201Cpeaje\u201D a los turistas en los almacenes del oeste.",5),te.say("<b>T\xEDo Ram\xF3n:</b> Toma este subfusil. S\xE1calos de ah\xED. Cuidado, que ellos tambi\xE9n disparan.",5),ts().give(2,150),ts().give(1,48),te.big("SUBFUSIL","#7fd8ff",2.5,"Rueda del rat\xF3n o 1-5 para cambiar de arma"),n.gang=[[-570,195],[-565,212],[-580,216],[-552,200],[-575,172],[-545,228],[-590,240]].map(([e,t])=>new Oi(e,t,{type:"gang",mission:!0,hp:90}))},update(n){let e=n.gang.filter(i=>!i.dead).length;if(te.objective(`Elimina a <b>Los Cuervos</b> (${e} restantes)`),e===0)return{ok:!0};let t=n.gang.find(i=>!i.dead);_.objectivePos=Cc(ts().getPos(),ut.gang)>80?{x:ut.gang.x,z:ut.gang.z}:t?{x:t.pos.x,z:t.pos.z}:null},end(n){for(let e of n.gang||[])e.mission=!1,e.dead||e.remove()}},{title:"Vuelo Panor\xE1mico",start:{x:-380,z:-475},reward:15e3,begin(n){te.say("<b>Capitana Mena:</b> El aeropuerto quiere un video a\xE9reo de la costa. S\xFAbete a la avioneta y pasa por todos los aros.",6),te.say("<b>Controles de vuelo:</b> W/S motor \xB7 \u2191/\u2193 subir/bajar la nariz \xB7 A/D inclinar \xB7 Q/E tim\xF3n \xB7 Espacio frenos",7),(!_.plane||_.plane.dead||_.plane.removed)&&j0(),n.step=0;let e=[[-60,35,-600],[180,55,-560],[400,70,-420],[470,60,-120],[470,50,180],[420,45,450],[180,70,520],[-200,90,320],[-450,75,-60],[-560,45,-420]];n.rings=e.map((t,i)=>{let s=e[i+1]||[-370,0,-600],r=e[i-1]||[-640,0,-600],o=Math.atan2(s[0]-r[0],s[2]-r[2]);return new $0(t[0],t[1],t[2],o)}),n.idx=0,n.rings.forEach((t,i)=>t.setActive(i===0))},update(n){let e=ts(),t=_.plane;if(!t||t.dead)return{fail:"La avioneta se estrell\xF3"};if(n.step===0)te.objective("S\xFAbete a la <b>avioneta</b> en la pista"),_.objectivePos={x:t.pos.x,z:t.pos.z},e.vehicle===t&&(n.step=1,te.say("<b>Capitana Mena:</b> Acelera con W por la pista y cuando pases de ~90 km/h sube la nariz con \u2191.",6));else if(n.step===1){if(e.vehicle!==t){te.objective("Vuelve a la <b>avioneta</b>"),_.objectivePos={x:t.pos.x,z:t.pos.z};return}let i=n.rings[n.idx];te.objective(`Pasa por los <b>aros</b> (${n.idx}/${n.rings.length})`),_.objectivePos={x:i.x,z:i.z},Math.hypot(t.pos.x-i.x,t.pos.y+1.2-i.y,t.pos.z-i.z)<i.r+2&&(Xe("pickup"),i.remove(),n.idx++,n.idx>=n.rings.length?(n.step=2,te.say("<b>Capitana Mena:</b> \xA1Tremendas tomas! Ahora aterriza en la pista con cuidado.",5)):n.rings[n.idx].setActive(!0))}else if(te.objective("Aterriza en la <b>pista</b> y detente"),_.objectivePos={x:-370,z:-600},t.onGround&&t.airSpeed<5&&t.pos.x>an.x0&&t.pos.x<an.x1&&t.pos.z>an.z0-10&&t.pos.z<an.z1+10)return{ok:!0}},end(n){for(let e of n.rings||[])e.remove()},blips(n){return n.rings?n.rings.slice(n.idx,n.idx+1).map(e=>({x:e.x,z:e.z,c:"#ffd34d",s:6,edge:!0})):[]}},{title:"Carrera de la Costa",start:{x:366,z:300},reward:2e4,begin(n){te.say("<b>Yeimy:</b> \xBFT\xFA eres el sobrino de Ram\xF3n? Dicen que manejas duro. Te presto mi Lambora. G\xE1nales a estos dos y es tuyo el premio.",6),n.car=Pc("lambora",353.5,290,Math.PI);let e=[[350,100],[350,-100],[350,-300],[350,-450],[150,-450],[-50,-450],[-50,-250],[-50,-50],[-50,150],[150,150],[350,150],[350,280]].map(([t,i])=>({x:t,z:i}));n.cps=e,n.cp=0,n.rivals=[["ferrino",346.5,292,16734751],["aston",346.5,306,1710618]].map(([t,i,s,r],o)=>{let a=Pc(t,i,s,Math.PI,r);return a.ai={mode:"race",cps:e,cp:0,skill:o===0?.78:.72,finished:!1},a}),n.step=0,n.place=1},update(n,e){let t=ts();if(n.car.dead)return{fail:"Destruiste el Lambora"};if(n.step===0){te.objective("S\xFAbete al <b>Lambora Toro</b>"),_.objectivePos={x:n.car.pos.x,z:n.car.pos.z},_.freeze=!0,t.vehicle===n.car&&(n.step=1,n.count=3.99);return}if(n.step===1){n.count-=e,te.big(n.count>1?String(Math.floor(n.count)):"\xA1YA!","#ffd34d",.6),n.count<=1&&(n.step=2,_.freeze=!1,n.mks=null,Xe("pickup"));return}t.vehicle!==n.car&&(te.objective("\xA1Vuelve al Lambora!"),_.objectivePos={x:n.car.pos.x,z:n.car.pos.z});let i=n.cps[n.cp];if((!n.mk||n.mk.idx!==n.cp)&&(n.mk&&n.mk.remove(),n.mk=new Ri(i.x,i.z,9,16765773,6),n.mk.idx=n.cp),n.mk.update(_.time),t.vehicle===n.car&&(te.objective(`Carrera \xB7 punto de control <b>${n.cp+1}/${n.cps.length}</b>`),_.objectivePos={x:i.x,z:i.z},Cc(n.car.pos,i)<14&&(n.cp++,Xe("pickup",.7),n.cp>=n.cps.length))){let r=n.rivals.filter(o=>o.ai.finished).length;return r===0?{ok:!0}:{fail:`Llegaste de ${r+1}\xBA lugar`}}let s=1;for(let r of n.rivals){if(r.ai.finished){s++;continue}let o=r.ai.cp,a=Cc(r.pos,n.cps[Math.min(o,n.cps.length-1)]),l=Cc(n.car.pos,i);(o>n.cp||o===n.cp&&a<l)&&s++}if(te.race(`POSICI\xD3N ${s}/3`),n.rivals.every(r=>r.ai.finished))return{fail:"Llegaste de \xFAltimo"}},end(n){_.freeze=!1,te.race(""),n.mk&&n.mk.remove();for(let e of n.rivals||[])e.mission=!1,e.ai=null;n.car&&(n.car.mission=!1)},blips(n){return n.rivals?n.rivals.filter(e=>!e.dead).map(e=>({x:e.pos.x,z:e.pos.z,c:"#ff8800",s:4})):[]}},{title:"El Golpe del Casino",start:{x:368,z:-175},reward:5e4,begin(n){te.say("<b>T\xEDo Ram\xF3n:</b> Esta es la grande. El Casino Caribe guarda la plata de la temporada alta.",5),te.say("<b>T\xEDo Ram\xF3n:</b> P\xE1rate en la puerta hasta que saquemos el dinero, despu\xE9s corre a la casa. La polic\xEDa va a llegar r\xE1pido.",6),n.mk=new Ri(ut.casino.x,ut.casino.z,2.2,7143276),n.step=0,n.t=0},update(n,e){let t=ts();if(n.step===0)n.mk.update(_.time),te.objective("Qu\xE9date en la <b>puerta del casino</b> mientras sacan el dinero"),_.objectivePos={x:ut.casino.x,z:ut.casino.z},!t.vehicle&&n.mk.inside(t.pos)?(n.t+=e,te.progress(n.t/10),Math.floor(n.t*2)!==Math.floor((n.t-e)*2)&&Xe("cash",.5)):te.progress(n.t/10),n.t>=10&&(te.progress(null),n.mk.remove(),n.step=1,Wn(4),te.big("\xA1ALARMA!","#ff4444",2.5),n.mk=new Ri(ut.save.x,ut.save.z,3,4172287),te.say("<b>T\xEDo Ram\xF3n:</b> \xA1Tenemos el dinero! \xA1Corre a la casa, r\xE1pido!",4));else if(n.mk.update(_.time),te.objective("Escapa a la <b>casa de seguridad</b>"),_.objectivePos={x:ut.save.x,z:ut.save.z},n.mk.inside(t.getPos(),2))return Wn(0),{ok:!0}},end(n){te.progress(null),n.mk&&n.mk.remove()}},{title:"La B\xF3veda del Este",start:{x:-20,z:30},reward:6e4,allowRob:"banco",begin(n){te.say("<b>T\xEDo Ram\xF3n:</b> El Banco del Este recibe hoy el dinero de todos los hoteles. Entra, llena la bolsa y no te dejes agarrar.",6),te.say("<b>T\xEDo Ram\xF3n:</b> Despu\xE9s ve a la marina. Te dejo una lancha: por mar no te pueden seguir los carros.",6),n.step=0,n.t0=_.lastRob?_.lastRob.time:-1},update(n){let e=ts(),t=En.find(i=>i.id==="banco");if(n.step===0){let i=_.robbing&&_.robbing();te.objective(i?"":`Entra al <b>Banco del Este</b>, asalta la ventanilla (${_.touch?"bot\xF3n ROBAR":"tecla G"}, con un arma) y vac\xEDa la b\xF3veda`),i||(_.objectivePos={x:t.x,z:t.z}),_.time<t.cool&&!(_.lastRob&&_.lastRob.id==="banco"&&_.lastRob.time>n.t0)&&(t.cool=0),_.lastRob&&_.lastRob.id==="banco"&&_.lastRob.time>n.t0&&(n.step=1,Wn(5),n.boat=Pc("lancha",522,540,Math.PI/2,1118481),te.say("<b>T\xEDo Ram\xF3n:</b> \xA1Tienes la plata! Toda la polic\xEDa va para all\xE1. \xA1Corre a la lancha en la marina!",5))}else if(n.step===1){if(n.boat.dead)return{fail:"Destruyeron la lancha"};te.objective("Llega a la <b>lancha</b> en la marina"),_.objectivePos={x:n.boat.pos.x,z:n.boat.pos.z},e.vehicle===n.boat&&(n.step=2,n.mk=new Ri(780,300,14,4172287,6),n.mk.mesh.position.y=1,te.say("<b>T\xEDo Ram\xF3n:</b> Ahora mar adentro, al barco de pesca. All\xE1 nadie te va a buscar.",5))}else{if(n.boat.dead)return{fail:"Destruyeron la lancha"};if(n.mk.update(_.time),e.vehicle!==n.boat){te.objective("Vuelve a la <b>lancha</b>"),_.objectivePos={x:n.boat.pos.x,z:n.boat.pos.z};return}if(te.objective("Llega al <b>barco de pesca</b> mar adentro"),_.objectivePos={x:780,z:300},n.mk.inside(n.boat.pos,2))return Wn(0),{ok:!0,extra:"\xA1El bot\xEDn est\xE1 a salvo!"}}},end(n){n.mk&&n.mk.remove(),n.boat&&(n.boat.mission=!1)},blips(n){return n.step===2?[{x:780,z:300,c:"#3fa9ff",s:7,edge:!0}]:[]}},{title:"Cacer\xEDa del Cuervo",start:{x:160.5,z:40},reward:35e3,begin(n){te.say("<b>Yeimy:</b> El jefe de Los Cuervos, \u201CEl Pinto\u201D, anda por la ciudad en un Mustango negro. Viene a vengarse.",6),te.say("<b>Yeimy:</b> S\xE1calo de la calle: destruye su carro antes de que se escape. \xC9l y su gente disparan.",6);let e=ts().getPos();n.car=wc(e.x,e.z,90,200,"mustango","traffic"),n.car||(n.car=Pc("mustango",153.5,-40,0,1118481)),n.car.mission=!0,n.car.ai&&(n.car.ai.panic=1e9),n.car.hp=n.car.maxHp=2400,n.time=200,n.shoot=2},update(n,e){let t=ts(),i=n.car;if(i.dead)return{ok:!0,extra:"El Pinto no va a molestar m\xE1s"};if(i.removed)return{fail:"El Pinto se escap\xF3"};if(n.time-=e,te.timer(n.time),n.time<=0)return{fail:"El Pinto se escap\xF3"};let s=t.getPos(),r=Cc(s,i.pos);if(te.objective(`Destruye el <b>Mustango de El Pinto</b> \xB7 ${Math.round(i.hp/i.maxHp*100)}%`),_.objectivePos={x:i.pos.x,z:i.pos.z},r>420)return{fail:"El Pinto se escap\xF3"};if(n.shoot-=e,r<40&&n.shoot<=0){n.shoot=.8;let o=Math.random()<(t.vehicle&&t.vehicle.speed>20?.15:.3);Xe("smg",.6),o&&(t.vehicle?t.vehicle.damage(30,"enemy"):t.damage(7,"gang"))}},end(n){te.timer(null),n.car&&(n.car.mission=!1,n.car.ai&&(n.car.ai.panic=5))},blips(n){return n.car&&!n.car.dead?[{x:n.car.pos.x,z:n.car.pos.z,c:"#ff3030",s:6,edge:!0}]:[]}},{title:"Prueba de Fuego",start:{x:360.5,z:-100},reward:1e5,begin(n){te.say("<b>T\xEDo Ram\xF3n:</b> \xDAltima prueba, sobrino. Toda la polic\xEDa de Punta Cana te va a buscar: cinco estrellas.",6),te.say("<b>T\xEDo Ram\xF3n:</b> Aguanta vivo 90 segundos y despu\xE9s pi\xE9rdelos. Si lo logras, la ciudad es tuya.",6),Wn(5),n.t=90,n.step=0},update(n,e){if(n.step===0)n.t-=e,te.timer(n.t),_.wanted<5&&Wn(5),te.objective("\xA1Sobrevive con <b>5 estrellas</b>!"),n.t<=0&&(n.step=1,te.timer(null),te.say("<b>T\xEDo Ram\xF3n:</b> \xA1Aguantaste! Ahora pi\xE9rdete de la polic\xEDa.",5));else if(te.objective("Pierde a la <b>polic\xEDa</b>"),_.wanted===0)return{ok:!0,extra:"Eres una leyenda de Punta Cana"}},end(){te.timer(null)}}];function j0(){_.plane&&!_.plane.removed&&_.plane.remove(),_.plane=new wi("plane",ut.plane.x,ut.plane.z,ut.plane.h)}var Fi=null,Z0=null,J0=null,Ic=0;function U_(){_.refreshStart=()=>id(),Z0=new Ri(ut.shop.x,ut.shop.z,1.4,16732240),J0=new Ri(ut.save.x,ut.save.z,1.4,4172287),j0(),id()}function id(){if(Fi&&(Fi.remove(),Fi=null),_.nextMissionPos=null,_.progress<co.length&&!_.mission){let n=co[_.progress].start;Fi=new Ri(n.x,n.z,1.8,16765773,4),_.nextMissionPos={x:n.x,z:n.z}}}function K0(n){let e=_.mission;e&&(e.def.end(e),_.mission=null,_.objectivePos=null,te.objective(""),te.timer(null),te.clearSay(),te.big("MISI\xD3N FALLIDA","#ff4d4d",4,n||""),Xe("fail"),id())}function z_(n){let e=ts();if(Z0.update(_.time),J0.update(_.time),Fi&&Fi.update(_.time),_.plane&&_.plane.dead&&_.plane.deadTime>15&&!(_.mission&&_.mission.def===co[2])){let s=e.getPos();Math.hypot(s.x-ut.plane.x,s.z-ut.plane.z)>150&&j0()}if(Ic-=n,!e.vehicle&&!e.dead&&(Z0.inside(e.pos)&&!_.uiOpen&&Ic<=0&&(_.openShop(),Ic=3),J0.inside(e.pos)&&Ic<=0&&!_.mission&&(Ic=6,_.save(),e.hp=100,te.big("PARTIDA GUARDADA","#3fa9ff",2,"Salud restaurada"))),!_.mission){if(_.objectivePos=null,Fi&&!e.dead&&Fi.inside(e.getPos(),e.vehicle?1.5:0)&&_.wanted===0){let s=co[_.progress];Fi.remove(),Fi=null,_.nextMissionPos=null;let r={def:s};_.mission=r,te.big(s.title.toUpperCase(),"#ffd34d",3,`Misi\xF3n ${_.progress+1} de ${co.length}`),s.begin(r),r.blips=s.blips?()=>s.blips(r):null}else Fi&&Fi.inside(e.getPos(),2)&&_.wanted>0&&te.hint("Pierde a la polic\xEDa antes de empezar una misi\xF3n");return}let t=_.mission,i=t.def.update(t,n);i&&i.fail?K0(i.fail):i&&i.ok&&(t.ok=!0,t.def.end(t),_.mission=null,_.objectivePos=null,te.objective(""),te.timer(null),_.money+=t.def.reward,te.big("\xA1MISI\xD3N COMPLETADA!","#ffd34d",5,`+${on(t.def.reward)}${i.extra?" \xB7 "+i.extra:""}`),Xe("mission"),_.progress++,_.progress>=co.length&&setTimeout(()=>te.big("\xA1HISTORIA COMPLETADA!","#7CFC00",6,"Punta Cana es tuya. Sigue explorando libremente."),5500),_.save(),id())}var Q0=co.length;var ei=null,tR=300,nR=110,iR=170;function O_(){for(let n of En)n.cool=0,n.peds=[],n.robPos&&(n.marker=new Ri(n.robPos[0],n.robPos[1],.9,7143276,1.1)),n.vault&&(n.vaultMk=new Ri(n.vault.drillPos[0],n.vault.drillPos[1],1.1,16739133,1.1),n.vaultMk.mesh.visible=!1);_.robbing=()=>ei,_.robSites=En}function ho(n,e,t,i={}){let s=new Oi(n[0],n[1],{type:t,mission:!0,hp:t==="cop"?110:void 0});return s.state="idle",s.alert=!1,s.heading=e,s.root.position.set(n[0],.03,n[1]),s.root.rotation.y=e,s.m.gun.visible=t!=="civ",Object.assign(s,i),s}function sR(n){let e=[];if(n.clerkPos&&e.push(ho(n.clerkPos,n.clerkH,"civ",{clerk:!0})),n.guardPos&&e.push(ho(n.guardPos,n.guardH,"cop",{guard:!0})),n.tellers)for(let t of n.tellers)e.push(ho(t.p,t.h,"civ",{clerk:!0}));if(n.guards)for(let t of n.guards)e.push(ho(t.p,t.h,"cop",{guard:!0}));if(n.bartender&&e.push(ho(n.bartender.p,n.bartender.h,"civ",{clerk:!0})),n.bouncers)for(let t of n.bouncers)e.push(ho(t.p,t.h,"gang",{guard:!0}));if(n.dancers)for(let t of n.dancers)e.push(ho(t.p,t.h,"civ",{dance:!0}));n.peds=e}function rR(n){for(let e of n.peds)e.removed||e.remove();n.peds=[]}function oR(n){if(rR(n),n.vault){let e=n.vault;e.open=e.target=0,e.pivot.rotation.y=e.base,e.col.h=3.5}if(n.loot)for(let e of n.loot)e.taken=!1,e.g.visible=!0;if(n.cases)for(let e of n.cases)e.broken=!1,e.glass.visible=!0,e.loot.visible=!0;n.type==="safe"&&d0(!1),n.dirty=!1}function eg(n){for(let e of n.peds)!e.dead&&e.guard&&(e.state="enemy",e.alert=!0,e.m.gun.visible=!0)}function aR(n){for(let e of n.peds)!e.clerk||e.dead||e.state!=="idle"||(e.m.armL.rotation.x=e.m.armR.rotation.x=-2.9,e.m.foreL.rotation.x=e.m.foreR.rotation.x=-.3)}function F_(n){for(let e of n.peds)e.dance&&!e.dead&&e.startFlee(_.player.pos)}function tg(){return!xn[_.player.weapon].melee}function lR(n){if(!tg()){te.hint("Necesitas un arma de fuego para robar (compra una en la armer\xEDa)");return}ei={s:n,t:0,out:0,stage:0,cash:Math.round(ue(n.cash[0],n.cash[1])/10)*10,got:0,alarmT:0,fx:0},n.dirty=!0,Xe("reload",.8),eg(n),F_(n),n.type==="bank"?(Wn(Math.max(_.wanted,3)),ei.stage=1,ei.alarmT=8,te.big("\xA1ATRACO AL BANCO!","#ff4444",2.5,"Ve a la b\xF3veda y taladra la puerta"),n.vaultMk.mesh.visible=!0):n.type==="safe"?(Wn(Math.max(_.wanted,2)),d0(!0),ei.alarmT=4,te.big("\xA1LA CAJA FUERTE!","#ff4444",2,"\xC1brela antes de que lleguen los de seguridad")):(Wn(Math.max(_.wanted,n.guard?2:1)),te.big("\xA1ATRACO!","#ff4444",2,"Qu\xE9date en el local mientras llenan la bolsa \xB7 ap\xFAntale al cajero para que se apure"))}function uo(n,e){let t=ei;ei=null,te.progress(null),te.objective("");let i=t.s;if(i.vaultMk&&(i.vaultMk.mesh.visible=!1),n)i.type!=="bank"&&i.type!=="jewel"&&(_.money+=t.cash,t.got=t.cash),Wn(Math.max(_.wanted,i.stars)),te.big(`+${on(t.got)}`,"#7ee081",3,e||`Robaste ${i.name}. \xA1Huye!`),Xe("cash",1),i.cool=_.time+tR,_.lastRob={id:i.id,time:_.time,cash:t.got};else{let s=0;(i.type==="store"||i.type==="safe")&&(s=Math.round(t.cash*Math.min(1,t.t/i.time)*.5/10)*10),s>0?(_.money+=s,te.big("ATRACO INTERRUMPIDO","#ff9f1c",2.5,`Solo agarraste ${on(s)}`)):t.got>0?te.big("TE FUISTE CON LO QUE PUDISTE","#ff9f1c",2.5,`${on(t.got)}`):te.big("ATRACO FALLIDO","#ff4d4d",2.5,e||"Te alejaste demasiado"),i.cool=_.time+60}}var sd=(n,e,t)=>e&&Math.hypot(n.x-e[0],n.z-e[1])<t;function B_(n){let e=_.player;if(!e.aiming||!n||n.dead)return!1;let t=n.pos.x-e.pos.x,i=n.pos.z-e.pos.z;return Math.hypot(t,i)<11&&Math.abs(un(Math.atan2(t,i)-e.camYaw))<.22}function k_(n){let e=_.player,t=e.getPos();_.nearRob=null;let i=e.vehicle?null:ks(t.x,t.z);for(let r of En){let o=Math.hypot(t.x-r.x,t.z-r.z),a=_.time>=r.cool;if(r.marker&&(r.marker.mesh.visible=a&&!ei&&o<60,r.marker.mesh.visible&&r.marker.update(_.time)),r.vaultMk&&r.vaultMk.mesh.visible&&r.vaultMk.update(_.time),!(ei&&ei.s===r)){if(o>iR&&(r.peds.length||r.dirty)&&a?oR(r):o<nR&&!r.peds.length&&a&&!r.dirty&&sR(r),r.peds.length&&i===r.interior){for(let l of _.noises)if(_.time-l.t<.3&&ks(l.x,l.z)===r.interior){eg(r),F_(r),r.dirty=!0;break}}for(let l of r.peds)l.guard&&l.alert&&l.state==="idle"&&!l.dead&&(l.state="enemy")}}if(ei){cR(ei,n,i);return}if(e.vehicle||e.dead)return;let s=_.mission;for(let r of En){if(_.time<r.cool||i!==r.interior||!r.interior)continue;let o=s&&s.def.allowRob!==r.id;if(r.type==="jewel"){let f=r.cases.find(u=>!u.broken&&sd(e.pos,[u.x,u.z],1.5));if(!f)return;if(o){te.hint("Termina la misi\xF3n antes de robar");return}_.nearRob=r,te.hint(_.touch?"Toca ROBAR \xB7 romper vitrina":"G \xB7 Romper vitrina"),yn("KeyG")&&H_(r,f);return}let a=r.peds.find(f=>f.clerk),l=sd(e.pos,r.robPos,1.6),c=r.type==="store"&&B_(a)&&a.state==="idle";if(!l&&!c)continue;if(o){te.hint("Termina la misi\xF3n antes de robar");return}_.nearRob=r;let h=r.type==="bank"?"Asaltar el banco":r.type==="safe"?"Abrir la caja fuerte":`Robar ${r.name}`;te.hint(_.touch?`Toca ROBAR \xB7 ${h}`:`G \xB7 ${h}`),(yn("KeyG")||c&&tg())&&lR(r);return}}function H_(n,e){if(!tg()&&xn[_.player.weapon].id!=="fists")return;e.broken=!0,e.glass.visible=!1,e.loot.visible=!1,Xe("glass",1),ps({x:e.x,y:1.2,z:e.z},14);let t=Math.round(ue(n.cash[0],n.cash[1])/10)*10;_.money+=t,ei||(ei={s:n,t:0,out:0,stage:0,cash:0,got:0,alarmT:6,fx:0},n.dirty=!0,eg(n),Wn(Math.max(_.wanted,2)),te.big("\xA1SON\xD3 LA ALARMA!","#ff4444",2,"Rompe todas las vitrinas que puedas y vete")),ei.got+=t,te.big(`+${on(t)}`,"#7ee081",1.2),n.cases.every(i=>i.broken)&&uo(!0,"\xA1Vaciaste la joyer\xEDa! Ahora pi\xE9rdete")}function cR(n,e,t){let i=_.player,s=n.s;if(i.dead){uo(!1,"Te tumbaron");return}let r=t===s.interior;if(aR(s),n.alarmT>0&&(n.alarmT-=e,n.fx-=e,n.fx<=0&&(n.fx=.5,Xe("alarm",.5))),s.type==="jewel"){let l=s.cases.filter(c=>!c.broken).length;if(r){n.out=0,te.objective(`Rompe las vitrinas (${s.cases.length-l}/${s.cases.length}) \xB7 ${on(n.got)}`);let c=s.cases.find(h=>!h.broken&&sd(i.pos,[h.x,h.z],1.5));c&&(_.nearRob=s,te.hint(_.touch?"Toca ROBAR \xB7 romper vitrina":"G \xB7 Romper vitrina"),yn("KeyG")&&H_(s,c))}else n.out+=e,n.out>1.5&&uo(!0,`Te llevaste ${s.cases.length-l} vitrinas. \xA1Huye!`);return}if(s.type==="bank"){let l=s.vault;if(n.stage===1)!i.vehicle&&sd(i.pos,l.drillPos,1.4)?(n.t+=e,n.fx-=e,n.fx<=0&&(n.fx=.13,Xe("drill",.7),ps({x:l.sparkPos[0],y:1.6+Math.sin(_.time*9)*.3,z:l.sparkPos[1]},4)),te.objective(`Taladrando la b\xF3veda\u2026 ${Math.round(n.t/s.time*100)}%`)):te.objective(r?"Ve a la <b>puerta de la b\xF3veda</b> y taladra":"\xA1Vuelve al <b>banco</b>!"),te.progress(Math.min(1,n.t/s.time)),n.t>=s.time&&(n.stage=2,l.target=1,s.vaultMk.mesh.visible=!1,te.progress(null),Xe("vault",1),Wn(Math.max(_.wanted,4)),_.shake=.6,te.big("\xA1B\xD3VEDA ABIERTA!","#ffd34d",2.5,"Agarra el dinero y escapa"));else if(n.stage===2){let c=Math.round(n.cash/s.loot.length/10)*10;if(l.open>.5)for(let f of s.loot)f.taken||Math.hypot(i.pos.x-f.x,i.pos.z-f.z)>1.3||i.vehicle||(f.taken=!0,f.g.visible=!1,_.money+=c,n.got+=c,Xe("cash",.9),te.big(`+${on(c)}`,"#7ee081",1));let h=s.loot.filter(f=>f.taken).length;if(te.objective(h<s.loot.length?`Agarra el dinero (${h}/${s.loot.length}) \xB7 ${on(n.got)} \xB7 despu\xE9s escapa`:`\xA1Bolsa llena! ${on(n.got)} \xB7 <b>sal del banco</b>`),!r&&n.got>0){uo(!0,"\xA1Robaste el banco! Ahora pi\xE9rdete de la polic\xEDa");return}}r||Math.hypot(i.getPos().x-s.x,i.getPos().z-s.z)>70&&uo(!1,"Abandonaste el golpe");return}let o=s.peds.find(l=>l.clerk),a=s.type==="store"&&B_(o);if(r){n.out=0;let l=n.t;n.t+=e*(a?1.7:1),Math.floor(n.t*1.5)!==Math.floor(l*1.5)&&Xe(s.type==="safe"?"click":"cash",.35),te.objective(`${s.type==="safe"?"Abriendo la caja fuerte":"Robando <b>"+s.name+"</b>"} \xB7 ${on(Math.round(n.cash*Math.min(1,n.t/s.time)))}${a?" \xB7 <b>\xA1ap\xFArate!</b>":""}`),_.touch&&te.hint("")}else n.out+=e,te.objective(`\xA1Vuelve a <b>${s.name}</b>! (${Math.max(0,4-n.out).toFixed(1)} s)`);te.progress(Math.min(1,n.t/s.time)),n.t>=s.time?uo(!0):n.out>4&&uo(!1)}var G_=new I,rd=class{constructor(){this.m=Kr({shirt:2072201,pants:15326400,skin:9262372,hair:1118481,cap:16777215,female:!1,shades:!0,chain:!0,shoe:16777215}),this.root=this.m.root,this.root.userData.entity=this,this.pos=new I(ut.spawn.x,0,ut.spawn.z),this.heading=ut.spawn.h,this.vy=0,this.onGround=!0,this.hp=100,this.armor=0,this.dead=!1,this.vehicle=null,this.camYaw=this.heading,this.camPitch=-.18,this.camIdle=0,this.owned=[!0,!0,!1,!1,!1],this.clip=[0,12,0,0,0],this.ammo=[0,48,0,0,0],this.weapon=1,this.cool=0,this.reload=0,this.phase=0,this.aiming=!1,this.moving=!1,this.camPos=new I,this.hurtT=0,this.guns=sy();for(let e in this.guns)this.m.foreR.add(this.guns[e].mesh);this.swapT=0,_.scene.add(this.root)}getPos(){return this.vehicle?this.vehicle.pos:this.pos}damage(e,t){if(!(this.dead||_.godMode)){if(this.armor>0){let i=Math.min(this.armor,e*.7);this.armor-=i,e-=i}this.hp-=e,te.hurt(),this.hp<=0&&(this.hp=0,this.dead=!0)}}nearestVehicle(){let e=null,t=6;for(let i of _.vehicles){if(i.dead)continue;let s=Math.hypot(i.pos.x-this.pos.x,i.pos.z-this.pos.z)-(i.isPlane?1.5:0);s<t&&Math.abs(i.pos.y-this.pos.y)<3&&(t=s,e=i)}return e}enterVehicle(e){if(e.ai&&(e.ai.mode==="traffic"||e.ai.mode==="police"||e.ai.mode==="race")){if(e.ai.mode==="race")return;_.spawnFleeingDriver&&_.spawnFleeingDriver(e,e.ai.mode==="police"),e.ai.mode==="police"&&Si(3),e.ai=null}else e.spec.police&&Si(2);this.vehicle=e,e.driver="player",this.root.visible=!1,Xe("door",.8),this.camIdle=0}exitVehicle(){let e=this.vehicle;if(!e)return;if(e.isBoat){if(e.pos.x>Ve.x0-2&&e.pos.x<Ve.x1+2&&Math.abs(e.pos.z-Ve.z)<Ve.hw+5)this.pos.set(tt(e.pos.x,Ve.x0+2,Ve.x1-3),.8,Ve.z+Math.sign(e.pos.z-Ve.z||1)*(Ve.hw-1));else if(e.pos.x<Sr+14||e.dead){let o=Sr-16;this.pos.set(o,Yt(o,e.pos.z),tt(e.pos.z,Qi.minZ,Qi.maxZ))}else{te.hint("Ac\xE9rcate al muelle o a la orilla para bajarte");return}this.vy=0,this.heading=e.heading,e.driver=null,this.vehicle=null,this.root.visible=!0,e.parts.rider&&(e.parts.rider.visible=!1),Xe("door",.6),to(!1,0);return}let t=Math.sin(e.heading),i=Math.cos(e.heading),s=e.isPlane?3.2:e.spec.W/2+.9;this.pos.set(e.pos.x+i*s,e.pos.y,e.pos.z-t*s),gs(this.pos,.4,this.pos.y+.5);for(let r of oo(e)){let o=this.pos.x-r.x,a=this.pos.z-r.z,l=Math.hypot(o,a);l<r.r+.5&&(this.pos.x=r.x+o/(l||1)*(r.r+.6),this.pos.z=r.z+a/(l||1)*(r.r+.6))}this.vy=0,e.isPlane&&!e.onGround?(this.vy=0,this.pos.y=e.pos.y):this.pos.y=Yt(this.pos.x,this.pos.z),this.heading=e.heading,e.driver=null,this.vehicle=null,this.root.visible=!0,Xe("door",.8),to(!1,0)}update(e){if(this.dead)return;this.hurtT-=e;let t=.0023;if(ot.dx||ot.dy?this.camIdle=0:this.camIdle+=e,this.camYaw=un(this.camYaw-ot.dx*t),this.camPitch=tt(this.camPitch-ot.dy*t,-1.2,.6),yn("KeyF")||yn("Enter"))if(this.vehicle)this.vehicle.speed<12||this.vehicle.isPlane||this.vehicle.dead?this.exitVehicle():te.hint("Frena para bajarte");else{let i=this.nearestVehicle();i&&this.enterVehicle(i)}if(this.vehicle){this.driveUpdate(e);return}this.footUpdate(e)}driveUpdate(e){let t=this.vehicle;if(t.removed){this.vehicle=null,this.root.visible=!0;return}this.pos.copy(t.pos);let i;if(t.isPlane)i={throttle:(pt.KeyW?1:0)-(pt.KeyS?1:0),pitch:tt((pt.ArrowUp?1:0)-(pt.ArrowDown?1:0)-vn.y,-1,1),roll:tt((pt.KeyD?1:0)-(pt.KeyA?1:0)+vn.x,-1,1),yaw:(pt.KeyE?1:0)-(pt.KeyQ?1:0),brake:!!pt.Space},to(!t.dead,t.throttle,!0);else{i={throttle:tt((pt.KeyW||pt.ArrowUp?1:0)-(pt.KeyS||pt.ArrowDown?1:0)-vn.y*1.25,-1,1),steer:tt((pt.KeyD||pt.ArrowRight?1:0)-(pt.KeyA||pt.ArrowLeft?1:0)+vn.x*1.2,-1,1),handbrake:!!pt.Space,nitro:!!(pt.ShiftLeft||pt.ShiftRight)};let s=Math.min(1.2,Math.abs(t.fwdSpeed())/t.spec.maxSpeed)*(t.isBoat?3:6.2),r=Math.min(t.isBoat?2:5,Math.floor(s)),o=(t.isBoat?.3:.18)+Math.min(1,s-r)*.7+(i.throttle>0?.08:0)+(t.boosting?.1:0);to(!t.dead,Math.min(1.1,o)),yn("KeyH")&&(Xe("horn",1),_.honk=_.time)}_.freeze&&t.mission&&(i=t.isPlane?{throttle:0}:{throttle:0,steer:0,handbrake:!0}),t.update(e,i)}footUpdate(e){ot.wheel&&this.cycleWeapon(ot.wheel>0?1:-1);for(let g=0;g<5;g++)yn("Digit"+(g+1))&&this.owned[g]&&this.selectWeapon(g);yn("KeyQ")&&this.cycleWeapon(-1),yn("KeyE")&&this.cycleWeapon(1);let t=xn[this.weapon];if(this.aiming=ot.right&&!t.melee,this.cool-=e,this.reload>0&&(this.reload-=e,this.reload<=0)){let g=t.clip-this.clip[this.weapon],p=Math.min(g,this.ammo[this.weapon]);this.clip[this.weapon]+=p,this.ammo[this.weapon]-=p}yn("KeyR")&&!t.melee&&this.startReload(),(t.auto?ot.left:yn("Mouse0"))&&this.cool<=0&&this.reload<=0&&!_.uiOpen&&(t.melee?(b0(this),this.cool=t.rate,this.punchT=.25):this.clip[this.weapon]>0?(this.heading=this.camYaw,this.root.rotation.y=this.heading,this.root.updateMatrixWorld(!0),b0(this),this.clip[this.weapon]--,this.cool=t.rate,this.shootT=.6,this.clip[this.weapon]===0&&this.startReload()):(Xe("empty",.6),this.cool=.3,this.startReload())),this.shootT=(this.shootT||0)-e,this.punchT=(this.punchT||0)-e;let s=tt((pt.KeyW||pt.ArrowUp?1:0)-(pt.KeyS||pt.ArrowDown?1:0)-vn.y,-1,1),r=tt((pt.KeyD||pt.ArrowRight?1:0)-(pt.KeyA||pt.ArrowLeft?1:0)+vn.x,-1,1),o=Math.hypot(vn.x,vn.y),a=Math.sin(this.camYaw),l=Math.cos(this.camYaw),c=a*s-l*r,h=l*s+a*r,f=Math.hypot(c,h);this.moving=f>.01;let u=pt.ShiftLeft||pt.ShiftRight||o>.92;this.sprinting=u&&this.moving;let d=(this.aiming?2.6:u?8.5:4.2)*(o>.05&&o<.92?Math.max(.45,o):1);if(this.moving){if(c/=f,h/=f,this.pos.x+=c*d*e,this.pos.z+=h*d*e,!this.aiming&&this.shootT<=0){let g=Math.atan2(c,h);this.heading=un(this.heading+un(g-this.heading)*Math.min(1,e*12))}this.phase+=e*(u?13:9)}(this.aiming||this.shootT>0)&&(this.heading=this.camYaw);let m=Yt(this.pos.x,this.pos.z);yn("Space")&&this.onGround&&(this.vy=6.5,this.onGround=!1),this.vy-=22*e,this.pos.y+=this.vy*e,this.pos.y<=m?(this.vy<-16&&this.damage((-this.vy-16)*9,"fall"),this.pos.y=m,this.vy=0,this.onGround=!0):this.pos.y>m+.05&&(this.onGround=!1),gs(this.pos,.4,this.pos.y+.3);for(let g of _.vehicles)if(!(g.isPlane&&!g.onGround)&&!(Math.abs(g.pos.x-this.pos.x)>5||Math.abs(g.pos.z-this.pos.z)>5))for(let p of oo(g)){let v=this.pos.x-p.x,S=this.pos.z-p.z,x=p.r+.4,b=Math.hypot(v,S);if(b<x){let T=v/(b||1),M=S/(b||1);this.pos.x=p.x+T*x,this.pos.z=p.z+M*x;let E=g.speed;E>6&&this.hurtT<=0&&(this.damage(E*2.2,"car"),this.hurtT=.8,this.vy=5,this.pos.x+=T*1.5,this.pos.z+=M*1.5,Xe("hit",1))}}for(let g of _.peds){if(g.dead)continue;let p=this.pos.x-g.pos.x,v=this.pos.z-g.pos.z,S=Math.hypot(p,v);if(S<.75&&S>.001){let x=(.75-S)/2;this.pos.x+=p/S*x,this.pos.z+=v/S*x,g.pos.x-=p/S*x,g.pos.z-=v/S*x}}this.pos.x>Qi.maxX&&this.pos.x<Ve.x1&&Math.abs(this.pos.z-Ve.z)<Ve.hw+1.5&&(this.pos.z=tt(this.pos.z,Ve.z-Ve.hw+.5,Ve.z+Ve.hw-.5));let y=Fy(this.pos.x,this.pos.z);this.pos.x=tt(this.pos.x,Qi.minX,y?Ve.x1-2:Qi.maxX),this.pos.z=tt(this.pos.z,Qi.minZ,Qi.maxZ),this.root.position.set(this.pos.x,this.pos.y+.03,this.pos.z),this.root.rotation.y=this.heading,Os(this.m,this.phase,this.moving?u?.9:.6:0,(this.aiming||this.shootT>0)&&!t.melee),this.moving||(this.m.legL.rotation.x*=.8,this.m.legR.rotation.x*=.8),this.punchT>0&&(this.m.armR.rotation.x=-Math.PI/2*Math.sin(this.punchT/.25*Math.PI)),this.m.gun.visible=!1;for(let g in this.guns)this.guns[g].mesh.visible=g===t.id;this.guns[t.id]&&this.m.gun.position.set(0,-this.guns[t.id].muzzle,.05),this.swapT>0&&(this.swapT-=e,this.m.armR.rotation.x=-.4-Math.sin(this.swapT/.35*Math.PI)*.9)}startReload(){let e=xn[this.weapon];e.melee||this.reload>0||this.ammo[this.weapon]<=0||this.clip[this.weapon]>=e.clip||(this.reload=1.3,Xe("reload",.6))}selectWeapon(e){this.owned[e]&&e!==this.weapon&&(this.weapon=e,this.reload=0,this.cool=.3,this.swapT=.35,_.weaponFlash=1.6)}cycleWeapon(e){for(let t=1;t<=5;t++){let i=(this.weapon+e*t+50)%5;if(this.owned[i]){this.selectWeapon(i);return}}}give(e,t){if(this.owned[e]=!0,this.ammo[e]+=t,this.clip[e]===0){let i=Math.min(xn[e].clip,this.ammo[e]);this.clip[e]+=i,this.ammo[e]-=i}}updateCamera(e){let t=_.camera,i=this.vehicle,s,r,o,a,l=0;if(i){if(s=i.pos.x,r=i.pos.y+(i.isPlane?2.5:1.5),o=i.pos.z,a=i.isPlane?15:(i.isBoat?i.spec.L*.6+5:7.2)+i.speed*.025,this.camIdle>.9){let x=i.isPlane?i.heading:i.fwdSpeed()<-2?un(i.heading+Math.PI):i.heading;!i.isPlane&&i.speed>8&&i.fwdSpeed()>2&&(x=un(x+un(Math.atan2(i.vel.x,i.vel.z)-x)*.6)),this.camYaw=un(this.camYaw+un(x-this.camYaw)*Math.min(1,e*3.2));let b=i.isPlane?-.12-i.pitch*.5:-.16;this.camPitch+=(b-this.camPitch)*Math.min(1,e*2)}}else s=this.pos.x,r=this.pos.y+1.65,o=this.pos.z,a=this.aiming?2.4:4.6,l=this.aiming?.7:.35;let c=i?null:ks(this.pos.x,this.pos.z);c?(a=this.aiming?2:3,l=this.aiming?.7:.75,r+=.15,this.inRoom=c):this.inRoom=null;let h=Math.cos(this.camPitch),f=Math.sin(this.camPitch),u=Math.sin(this.camYaw)*h,d=f,m=Math.cos(this.camYaw)*h,y=-Math.cos(this.camYaw),g=Math.sin(this.camYaw);s+=y*l,o+=g*l;let p=a;for(let x=.12;x<=1.0001;x+=.06){let b=s-u*a*x,T=r-d*a*x,M=o-m*a*x;if(Uf(b,M,T)||c&&ks(b,M)!==c){p=Math.max(.3,a*(x-.08));break}}if(this.camPos.set(s-u*p,r-d*p,o-m*p),c&&this.camPos.y>c.ceil-.35&&(this.camPos.y=c.ceil-.35),i&&!i.isPlane&&this.camSm&&e>0){let x=Math.min(1,e*9);this.camSm.lerp(this.camPos,x),this.camSm.distanceTo(this.camPos)>6&&this.camSm.copy(this.camPos),this.camPos.copy(this.camSm)}else this.camSm?this.camSm.copy(this.camPos):this.camSm=this.camPos.clone();let v=Yt(this.camPos.x,this.camPos.z)+.4;this.camPos.y<v&&(this.camPos.y=v),t.position.copy(this.camPos),_.shake>0&&(t.position.x+=(Math.random()-.5)*_.shake*.5,t.position.y+=(Math.random()-.5)*_.shake*.5,_.shake=Math.max(0,_.shake-e*2.5)),G_.set(s+u*10,r+d*10,o+m*10),t.lookAt(G_);let S=i&&!i.isPlane?62+Math.min(18,i.speed*.2)+(i.boosting?8:0):this.aiming?50:62;t.fov+=(S-t.fov)*Math.min(1,e*4),t.updateProjectionMatrix()}respawn(e){this.vehicle&&(this.vehicle.driver=null,this.vehicle=null),this.pos.set(e.x,Yt(e.x,e.z),e.z),this.hp=100,this.dead=!1,this.vy=0,this.root.visible=!0,this.root.rotation.set(0,0,0),this.camPitch=-.18}};var V_=2.4,Dc,fo,sg,W_="",wa=null,ng=0,ig=0,Nc=new Map,Bi=null,Lc=0;function q_(){return typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches||(navigator.maxTouchPoints||0)>0&&"ontouchstart"in window}var hR=[["fire","\u{1F52B}","foot","fire"],["aim","\u25CE","foot","aim"],["jump","\u2912","foot","Space"],["wpn","\u21C4","foot","wheel"],["reload","R","foot","KeyR"],["enter","SUBIR","foot","KeyF"],["exit","BAJAR","car plane boat","KeyF"],["hbrake","FRENO","car boat","Space"],["horn","\u{1F4EF}","car","KeyH"],["nitro","NITRO","car","ShiftLeft"],["rob","ROBAR","foot","KeyG"],["thrUp","MOTOR +","plane","KeyW"],["thrDn","MOTOR \u2212","plane","KeyS"],["pbrake","FRENOS","plane","Space"],["map","MAPA","all","KeyM"],["pause","II","all","pause"]];function rg(){_.touch=!0,document.body.classList.add("touch"),Dc=document.getElementById("touch"),fo=document.getElementById("stick"),sg=document.getElementById("knob");let n=document.getElementById("tbtns");for(let[e,t,i,s]of hR){let r=document.createElement("div");r.className="tbtn",r.id="tb_"+e,r.textContent=t,r.dataset.modes=i,n.appendChild(r);let o=l=>{if(l.preventDefault(),l.stopPropagation(),r.classList.add("on"),s==="fire")ot.left=!0,io("Mouse0",!0);else if(s==="aim")ot.right=!ot.right,r.classList.toggle("lock",ot.right);else if(s==="pause")_.pauseGame&&_.pauseGame();else if(s==="wheel"){let c=l.changedTouches[0];Bi={id:c.identifier,x:c.clientX,y:c.clientY,t0:l.timeStamp,moved:!1},clearTimeout(Lc),Lc=setTimeout(()=>{Bi&&_.wheel&&(_.wheel.tx=_.wheel.ty=0,_.wheel.touchHold=!0)},220)}else io(s,!0)},a=l=>{if(l.preventDefault(),l.stopPropagation(),r.classList.remove("on"),s==="fire")ot.left=!1,io("Mouse0",!1);else if(s==="wheel"){clearTimeout(Lc);let c=Bi&&!Bi.moved&&l.timeStamp-Bi.t0<350;_.wheel&&_.wheel.touchHold&&(c&&(_.wheel.tx=_.wheel.ty=0),_.wheel.touchHold=!1),c&&(io("KeyE",!0),setTimeout(()=>io("KeyE",!1),50)),Bi=null}else s!=="aim"&&s!=="pause"&&io(s,!1)};s==="wheel"&&r.addEventListener("touchmove",l=>{if(l.preventDefault(),l.stopPropagation(),!!Bi)for(let c of l.changedTouches)c.identifier===Bi.id&&_.wheel&&(_.wheel.tx=(c.clientX-Bi.x)*1.6,_.wheel.ty=(c.clientY-Bi.y)*1.6,Math.hypot(_.wheel.tx,_.wheel.ty)>30&&(Bi.moved=!0),!_.wheel.touchHold&&Math.hypot(_.wheel.tx,_.wheel.ty)>30&&(clearTimeout(Lc),_.wheel.touchHold=!0))},{passive:!1}),r.addEventListener("touchstart",o,{passive:!1}),r.addEventListener("touchend",a,{passive:!1}),r.addEventListener("touchcancel",a,{passive:!1})}Dc.addEventListener("touchstart",uR,{passive:!1}),Dc.addEventListener("touchmove",fR,{passive:!1}),Dc.addEventListener("touchend",X_,{passive:!1}),Dc.addEventListener("touchcancel",X_,{passive:!1})}function uR(n){n.preventDefault();for(let e of n.changedTouches)e.clientX<innerWidth*.42&&wa===null?(wa=e.identifier,ng=e.clientX,ig=e.clientY,fo.style.left=ng+"px",fo.style.top=ig+"px",fo.classList.add("on"),document.getElementById("stickHint").classList.add("off"),sg.style.transform="translate(-50%,-50%)"):Nc.set(e.identifier,{x:e.clientX,y:e.clientY})}function fR(n){n.preventDefault();for(let e of n.changedTouches)if(e.identifier===wa){let i=e.clientX-ng,s=e.clientY-ig,r=Math.hypot(i,s);r>55&&(i*=55/r,s*=55/r),vn.x=i/55,vn.y=s/55,Math.abs(vn.x)<.12&&(vn.x=0),Math.abs(vn.y)<.12&&(vn.y=0),sg.style.transform=`translate(calc(-50% + ${i}px), calc(-50% + ${s}px))`}else if(Nc.has(e.identifier)){let t=Nc.get(e.identifier);ot.dx+=(e.clientX-t.x)*V_,ot.dy+=(e.clientY-t.y)*V_,t.x=e.clientX,t.y=e.clientY}}function X_(n){for(let e of n.changedTouches)e.identifier===wa&&(wa=null,vn.x=vn.y=0,fo.classList.remove("on")),Nc.delete(e.identifier)}function Uc(){wa=null,Nc.clear(),vr(),Bi=null,clearTimeout(Lc),_.wheel&&(_.wheel.touchHold=!1),fo&&fo.classList.remove("on"),document.querySelectorAll(".tbtn.on, .tbtn.lock").forEach(n=>n.classList.remove("on","lock"))}function Y_(){if(!_.touch)return;let n=_.player&&_.player.vehicle,e=n?n.isPlane?"plane":n.isBoat?"boat":"car":"foot";if(e!==W_&&(W_=e,e!=="foot"&&(ot.right=!1,ot.left=!1),document.querySelectorAll(".tbtn").forEach(t=>{let i=t.dataset.modes;t.style.display=i==="all"||i.split(" ").includes(e)?"":"none",t.classList.remove("lock")})),e==="foot"){let t=!_.player.dead&&_.player.nearestVehicle();document.getElementById("tb_enter").style.display=t?"":"none",document.getElementById("tb_rob").style.display=_.nearRob?"":"none"}}var vs={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var ti=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},dR=new Br(-1,1,1,-1,0,1),og=class extends At{constructor(){super(),this.setAttribute("position",new Ye([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ye([0,2,0,0,2,0],2))}},pR=new og,ys=class{constructor(e){this._mesh=new oe(pR,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,dR)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Ra=class extends ti{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Ht?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Un.clone(e.uniforms),this.material=new Ht({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new ys(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var zc=class extends ti{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},od=class extends ti{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var ad=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new se);this._width=i.width,this._height=i.height,t=new Kt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:rn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ra(vs),this.copyPass.material.blending=Pn,this.timer=new kr}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}zc!==void 0&&(o instanceof zc?i=!0:o instanceof od&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new se);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var ld=class extends ti{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Oe}render(e,t,i){let s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}};var $_={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Oe(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Aa=class n extends ti{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new se(e.x,e.y):new se(256,256),this.clearColor=new Oe(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Kt(r,o,{type:rn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let f=new Kt(r,o,{type:rn,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+h,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let u=new Kt(r,o,{type:rn,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),o=Math.round(o/2)}let a=$_;this.highPassUniforms=Un.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ht({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new se(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Un.clone(vs.uniforms),this.blendMaterial=new Ht({uniforms:this.copyUniforms,vertexShader:vs.vertexShader,fragmentShader:vs.fragmentShader,premultipliedAlpha:!0,blending:ri,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Oe,this._oldClearAlpha=1,this._basic=new Cn,this._fsQuad=new ys(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new se(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){let t=[],i=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(i*i))/i);let s=[],r=[];for(let o=1;o<e;o+=2){let a=t[o],l=o+1<e?t[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new Ht({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new se(.5,.5)},direction:{value:new se(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new Ht({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Aa.BlurDirectionX=new se(1,0);Aa.BlurDirectionY=new se(0,1);var Oc={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var cd=class extends ti{constructor(){super(),this.isOutputPass=!0,this.uniforms=Un.clone(Oc.uniforms),this.material=new Yo({name:Oc.name,uniforms:this.uniforms,vertexShader:Oc.vertexShader,fragmentShader:Oc.fragmentShader}),this._fsQuad=new ys(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},St.getTransfer(this._outputColorSpace)===Dt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Il?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Dl?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Ll?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Vr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ul?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===zl?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Nl&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Fc={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new se},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new it},cameraProjectionMatrixInverse:{value:new it},cameraWorldMatrix:{value:new it},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new I(-1,-1,-1)},sceneBoxMax:{value:new I(1,1,1)}},vertexShader:`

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
		}`},Bc={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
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

		}`},hd={name:"GTAOBlendShader",uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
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
		}`};function Z_(n=5){let e=Math.floor(n)%2===0?Math.floor(n)+1:Math.floor(n),t=mR(e),i=t.length,s=new Uint8Array(i*4);for(let o=0;o<i;++o){let a=t[o],l=2*Math.PI*a/i,c=new I(Math.cos(l),Math.sin(l),0).normalize();s[o*4]=(c.x*.5+.5)*255,s[o*4+1]=(c.y*.5+.5)*255,s[o*4+2]=127,s[o*4+3]=255}let r=new Ps(s,e,e);return r.wrapS=ii,r.wrapT=ii,r.needsUpdate=!0,r}function mR(n){let e=Math.floor(n)%2===0?Math.floor(n)+1:Math.floor(n),t=e*e,i=Array(t).fill(0),s=Math.floor(e/2),r=e-1;for(let o=1;o<=t;){if(s===-1&&r===e?(r=e-2,s=0):(r===e&&(r=0),s<0&&(s=e-1)),i[s*e+r]!==0){r-=2,s++;continue}else i[s*e+r]=o++;r++,s--}return i}var kc={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:ag(16,2,1),NORMAL_VECTOR_TYPE:1},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new se},cameraProjectionMatrixInverse:{value:new it},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`};function ag(n,e,t){let i=gR(n,e,t),s="vec3[SAMPLES](";for(let r=0;r<n;r++){let o=i[r];s+=`vec3(${o.x}, ${o.y}, ${o.z})${r<n-1?",":")"}`}return s}function gR(n,e,t){let i=[];for(let s=0;s<n;s++){let r=2*Math.PI*e*s/n,o=Math.pow(s/(n-1),t);i.push(new I(Math.cos(r),Math.sin(r),o))}return i}var ud=class{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let i,s,r,o=.5*(Math.sqrt(3)-1),a=(e+t)*o,l=Math.floor(e+a),c=Math.floor(t+a),h=(3-Math.sqrt(3))/6,f=(l+c)*h,u=l-f,d=c-f,m=e-u,y=t-d,g,p;m>y?(g=1,p=0):(g=0,p=1);let v=m-g+h,S=y-p+h,x=m-1+2*h,b=y-1+2*h,T=l&255,M=c&255,E=this.perm[T+this.perm[M]]%12,C=this.perm[T+g+this.perm[M+p]]%12,A=this.perm[T+1+this.perm[M+1]]%12,D=.5-m*m-y*y;D<0?i=0:(D*=D,i=D*D*this._dot(this.grad3[E],m,y));let N=.5-v*v-S*S;N<0?s=0:(N*=N,s=N*N*this._dot(this.grad3[C],v,S));let F=.5-x*x-b*b;return F<0?r=0:(F*=F,r=F*F*this._dot(this.grad3[A],x,b)),70*(i+s+r)}noise3d(e,t,i){let s,r,o,a,c=(e+t+i)*.3333333333333333,h=Math.floor(e+c),f=Math.floor(t+c),u=Math.floor(i+c),d=1/6,m=(h+f+u)*d,y=h-m,g=f-m,p=u-m,v=e-y,S=t-g,x=i-p,b,T,M,E,C,A;v>=S?S>=x?(b=1,T=0,M=0,E=1,C=1,A=0):v>=x?(b=1,T=0,M=0,E=1,C=0,A=1):(b=0,T=0,M=1,E=1,C=0,A=1):S<x?(b=0,T=0,M=1,E=0,C=1,A=1):v<x?(b=0,T=1,M=0,E=0,C=1,A=1):(b=0,T=1,M=0,E=1,C=1,A=0);let D=v-b+d,N=S-T+d,F=x-M+d,L=v-E+2*d,k=S-C+2*d,X=x-A+2*d,B=v-1+3*d,ee=S-1+3*d,H=x-1+3*d,$=h&255,Q=f&255,Se=u&255,Ne=this.perm[$+this.perm[Q+this.perm[Se]]]%12,Y=this.perm[$+b+this.perm[Q+T+this.perm[Se+M]]]%12,j=this.perm[$+E+this.perm[Q+C+this.perm[Se+A]]]%12,ae=this.perm[$+1+this.perm[Q+1+this.perm[Se+1]]]%12,de=.6-v*v-S*S-x*x;de<0?s=0:(de*=de,s=de*de*this._dot3(this.grad3[Ne],v,S,x));let le=.6-D*D-N*N-F*F;le<0?r=0:(le*=le,r=le*le*this._dot3(this.grad3[Y],D,N,F));let Re=.6-L*L-k*k-X*X;Re<0?o=0:(Re*=Re,o=Re*Re*this._dot3(this.grad3[j],L,k,X));let at=.6-B*B-ee*ee-H*H;return at<0?a=0:(at*=at,a=at*at*this._dot3(this.grad3[ae],B,ee,H)),32*(s+r+o+a)}noise4d(e,t,i,s){let r=this.grad4,o=this.simplex,a=this.perm,l=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20,h,f,u,d,m,y=(e+t+i+s)*l,g=Math.floor(e+y),p=Math.floor(t+y),v=Math.floor(i+y),S=Math.floor(s+y),x=(g+p+v+S)*c,b=g-x,T=p-x,M=v-x,E=S-x,C=e-b,A=t-T,D=i-M,N=s-E,F=C>A?32:0,L=C>D?16:0,k=A>D?8:0,X=C>N?4:0,B=A>N?2:0,ee=D>N?1:0,H=F+L+k+X+B+ee,$=o[H][0]>=3?1:0,Q=o[H][1]>=3?1:0,Se=o[H][2]>=3?1:0,Ne=o[H][3]>=3?1:0,Y=o[H][0]>=2?1:0,j=o[H][1]>=2?1:0,ae=o[H][2]>=2?1:0,de=o[H][3]>=2?1:0,le=o[H][0]>=1?1:0,Re=o[H][1]>=1?1:0,at=o[H][2]>=1?1:0,Ge=o[H][3]>=1?1:0,nt=C-$+c,ht=A-Q+c,re=D-Se+c,ve=N-Ne+c,ge=C-Y+2*c,De=A-j+2*c,be=D-ae+2*c,rt=N-de+2*c,He=C-le+3*c,mt=A-Re+3*c,xt=D-at+3*c,Tt=N-Ge+3*c,O=C-1+4*c,Jt=A-1+4*c,ft=D-1+4*c,Lt=N-1+4*c,ye=g&255,kt=p&255,qe=v&255,je=S&255,P=a[ye+a[kt+a[qe+a[je]]]]%32,w=a[ye+$+a[kt+Q+a[qe+Se+a[je+Ne]]]]%32,G=a[ye+Y+a[kt+j+a[qe+ae+a[je+de]]]]%32,he=a[ye+le+a[kt+Re+a[qe+at+a[je+Ge]]]]%32,ie=a[ye+1+a[kt+1+a[qe+1+a[je+1]]]]%32,pe=.6-C*C-A*A-D*D-N*N;pe<0?h=0:(pe*=pe,h=pe*pe*this._dot4(r[P],C,A,D,N));let _e=.6-nt*nt-ht*ht-re*re-ve*ve;_e<0?f=0:(_e*=_e,f=_e*_e*this._dot4(r[w],nt,ht,re,ve));let Z=.6-ge*ge-De*De-be*be-rt*rt;Z<0?u=0:(Z*=Z,u=Z*Z*this._dot4(r[G],ge,De,be,rt));let K=.6-He*He-mt*mt-xt*xt-Tt*Tt;K<0?d=0:(K*=K,d=K*K*this._dot4(r[he],He,mt,xt,Tt));let me=.6-O*O-Jt*Jt-ft*ft-Lt*Lt;return me<0?m=0:(me*=me,m=me*me*this._dot4(r[ie],O,Jt,ft,Lt)),27*(h+f+u+d+m)}_dot(e,t,i){return e[0]*t+e[1]*i}_dot3(e,t,i,s){return e[0]*t+e[1]*i+e[2]*s}_dot4(e,t,i,s,r){return e[0]*t+e[1]*i+e[2]*s+e[3]*r}};var Hc=class n extends ti{constructor(e,t,i=512,s=512,r,o,a){super(),this.width=i,this.height=s,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=Z_(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new Kt(this.width,this.height,{type:rn,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new Ht({defines:Object.assign({},Fc.defines),uniforms:Un.clone(Fc.uniforms),vertexShader:Fc.vertexShader,fragmentShader:Fc.fragmentShader,blending:Pn,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new Ml,this.normalMaterial.blending=Pn,this.pdMaterial=new Ht({defines:Object.assign({},kc.defines),uniforms:Un.clone(kc.uniforms),vertexShader:kc.vertexShader,fragmentShader:kc.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new Ht({defines:Object.assign({},Bc.defines),uniforms:Un.clone(Bc.uniforms),vertexShader:Bc.vertexShader,fragmentShader:Bc.fragmentShader,blending:Pn}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new Ht({uniforms:Un.clone(vs.uniforms),vertexShader:vs.vertexShader,fragmentShader:vs.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:Pl,blendDst:Gr,blendEquation:Di,blendSrcAlpha:Cl,blendDstAlpha:Gr,blendEquationAlpha:Di}),this.blendMaterial=new Ht({uniforms:Un.clone(hd.uniforms),vertexShader:hd.vertexShader,fragmentShader:hd.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:lu,blendSrc:Pl,blendDst:Gr,blendEquation:Di,blendSrcAlpha:Cl,blendDstAlpha:Gr,blendEquationAlpha:Di}),this._fsQuad=new ys(null),this._originalClearColor=new Oe,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),o!==void 0&&this.updateGtaoMaterial(o),a!==void 0&&this.updatePdMaterial(a)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget&&this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget&&this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){if(e!==void 0)this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1;else{if(this.normalRenderTarget===void 0){let s=new Xi;s.format=$i,s.type=Ns,this.normalRenderTarget=new Kt(this.width,this.height,{minFilter:cn,magFilter:cn,type:rn,depthTexture:s})}this.depthTexture=this.normalRenderTarget.depthTexture,this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0}let i=this.normalTexture?1:0;this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=i,this.gtaoMaterial.needsUpdate=!0,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=i,this.pdMaterial.needsUpdate=!0,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=ag(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,i){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case n.OUTPUT.Off:break;case n.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=Pn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case n.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=Pn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case n.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=Pn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case n.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case n.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalTexture||null,this.copyMaterial.blending=Pn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case n.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=Pn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(e,t,i,s,r){e.getClearColor(this._originalClearColor);let o=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(i),e.autoClear=!1,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=a,e.setClearColor(this._originalClearColor),e.setClearAlpha(o)}_renderOverride(e,t,i,s,r){e.getClearColor(this._originalClearColor);let o=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(i),e.autoClear=!1,s=t.clearColor||s,r=t.clearAlpha||r,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=a,e.setClearColor(this._originalClearColor),e.setClearAlpha(o)}_overrideVisibility(){let e=this.scene,t=this._visibilityCache;e.traverse(function(i){(i.isPoints||i.isLine||i.isLine2)&&i.visible&&(i.visible=!1,t.push(i))})}_restoreVisibility(){let e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){let t=new ud,i=e*e*4,s=new Uint8Array(i);for(let o=0;o<e;o++)for(let a=0;a<e;a++){let l=o,c=a;s[(o*e+a)*4]=(t.noise(l,c)*.5+.5)*255,s[(o*e+a)*4+1]=(t.noise(l+e,c)*.5+.5)*255,s[(o*e+a)*4+2]=(t.noise(l,c+e)*.5+.5)*255,s[(o*e+a)*4+3]=(t.noise(l+e,c+e)*.5+.5)*255}let r=new Ps(s,e,e,yi,kn);return r.wrapS=ii,r.wrapT=ii,r.needsUpdate=!0,r}};Hc.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var xR={uniforms:{tDiffuse:{value:null},sat:{value:1.12},contrast:{value:1.06},vig:{value:.32}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float sat, contrast, vig; varying vec2 vUv;
    void main(){
      vec4 c = texture2D(tDiffuse, vUv);
      float l = dot(c.rgb, vec3(0.2126, 0.7152, 0.0722));
      vec3 col = mix(vec3(l), c.rgb, sat);
      col = (col - 0.5) * contrast + 0.5;
      vec2 d = vUv - 0.5; col *= 1.0 - vig * dot(d, d) * 1.6;
      gl_FragColor = vec4(clamp(col, 0.0, 1.0), c.a);
    }`},br=document.getElementById("game"),Mt=n=>document.getElementById(n),cg="puntaCanaCalleYPlaya_v1";function vR(){try{return JSON.parse(localStorage.getItem(cg)||"null")}catch{return null}}_.save=()=>{let n=_.player;try{localStorage.setItem(cg,JSON.stringify({money:_.money,progress:_.progress,owned:n.owned,ammo:n.ammo,clip:n.clip,hour:_.hour}))}catch{}};var ni,K_,Wc,_s=null,pd=null,po=null,fd=q_();function yR(){let n=null;try{n=localStorage.getItem("pcQuality")}catch{}n||(n=fd?"media":"alta"),_.quality=n,ni=new Ku({canvas:br,antialias:n!=="baja",powerPreference:"high-performance"});let e={ultra:2,alta:1.75,media:fd?1.5:1.25,baja:fd?1:.85}[n]||1.5;ni.setPixelRatio(Math.min(window.devicePixelRatio,e)),ni.setSize(innerWidth,innerHeight),ni.shadowMap.enabled=n!=="baja",ni.shadowMap.type=Hr,ni.toneMapping=Vr,ni.outputColorSpace=ln,_.renderer=ni,_.scene=new Lr,_.camera=new Ln(62,innerWidth/innerHeight,.3,4e3),addEventListener("resize",MR)}function _R(){if(_.quality!=="ultra"&&_.quality!=="alta")return;let n=new Kt(innerWidth*ni.getPixelRatio(),innerHeight*ni.getPixelRatio(),{type:rn,samples:4});if(_s=new ad(ni,n),_s.addPass(new ld(_.scene,_.camera)),_.quality==="ultra"){let t=new Hc(_.scene,_.camera,innerWidth,innerHeight);t.updateGtaoMaterial({radius:1.2,distanceExponent:1,thickness:1,scale:1,samples:12}),t.blendIntensity=.85,_s.addPass(t)}let e=_.quality==="ultra"?.5:.35;pd=new Aa(new se(innerWidth*e,innerHeight*e),.4,.5,2.2),_s.addPass(pd),_s.addPass(new cd),_s.addPass(new Ra(xR))}function MR(){ni.setSize(innerWidth,innerHeight),_s&&_s.setSize(innerWidth,innerHeight),_.camera.aspect=innerWidth/innerHeight,_.camera.updateProjectionMatrix()}function SR(){_.quality!=="baja"&&(po=new El(16773590,0,70,.55,.45,1.2),_.scene.add(po,po.target))}function bR(){if(!po)return;let n=_.player.vehicle,e=n&&!n.dead&&!n.isPlane&&_.night>.35;if(po.intensity=e?260*Math.min(1,(_.night-.35)*3):0,!e)return;let t=Math.sin(n.heading),i=Math.cos(n.heading),s=n.spec.L/2;po.position.set(n.pos.x+t*s,n.pos.y+.9,n.pos.z+i*s),po.target.position.set(n.pos.x+t*(s+25),n.pos.y-1,n.pos.z+i*(s+25))}function md(){if(!(ot.free||_.touch))try{let n=br.requestPointerLock&&br.requestPointerLock();n&&n.catch&&n.catch(()=>{ot.free=!0}),br.requestPointerLock||(ot.free=!0)}catch{ot.free=!0}}function TR(){_.uiOpen||(_.uiOpen=!0,_.mapOpen=!0,vr(),Uc(),document.exitPointerLock&&document.exitPointerLock(),te.showMap(!0))}function Q_(){_.mapOpen&&(te.showMap(!1),_.mapOpen=!1,_.uiOpen=!1,vr(),md())}_.closeMap=Q_;function ER(){_.uiOpen=!0,vr(),Uc(),document.exitPointerLock&&document.exitPointerLock(),eM(),Mt("shop").classList.remove("hidden")}function J_(){Mt("shop").classList.add("hidden"),_.uiOpen=!1,md()}function eM(){let n=_.player,e=Mt("shopList");e.innerHTML="";let t=(i,s,r,o,a)=>{let l=document.createElement("div");l.className="shopRow",l.innerHTML=`<div><b>${i}</b><small>${s}</small></div>`;let c=document.createElement("button");c.textContent=r?on(r):"Gratis",c.disabled=!o||_.money<r,c.onclick=()=>{_.money>=r&&(_.money-=r,a(),Xe("cash"),eM())},l.appendChild(c),e.appendChild(l)};xn.forEach((i,s)=>{i.melee||(n.owned[s]?t(`Munici\xF3n: ${i.name}`,`+${i.ammoPack} balas (tienes ${n.clip[s]+n.ammo[s]})`,i.ammoPrice,!0,()=>n.give(s,i.ammoPack)):t(i.name,`Da\xF1o ${i.dmg}${i.pellets?"\xD7"+i.pellets:""} \xB7 cargador ${i.clip}`,i.price,!0,()=>n.give(s,i.ammoPack)))}),t("Chaleco antibalas",`Blindaje 100 (tienes ${Math.round(n.armor)})`,1500,n.armor<100,()=>{n.armor=100}),t("Botiqu\xEDn",`Salud al 100% (tienes ${Math.round(n.hp)})`,500,n.hp<100,()=>{n.hp=100}),Mt("shopMoney").textContent=on(_.money)}_.openShop=ER;var Vc=[],wR=new Ue(.4,.15,.25),RR=new Le({color:3050327,emissive:1924153,emissiveIntensity:.5});_.dropCash=(n,e)=>{let t=new oe(wR,RR);t.position.set(n.x,Yt(n.x,n.z)+.3,n.z),_.scene.add(t),Vc.push({m:t,amount:Math.round(e),t:0})};function AR(n){let e=_.player;for(let t=Vc.length-1;t>=0;t--){let i=Vc[t];i.t+=n,i.m.rotation.y+=n*3,i.m.position.y=Yt(i.m.position.x,i.m.position.z)+.35+Math.sin(i.t*4)*.1;let s=e.getPos();!e.dead&&Math.hypot(s.x-i.m.position.x,s.z-i.m.position.z)<1.6?(_.money+=i.amount,Xe("cash",.6),te.hint(`+${on(i.amount)}`),dd=1.2,_.scene.remove(i.m),Vc.splice(t,1)):i.t>60&&(_.scene.remove(i.m),Vc.splice(t,1))}}var Gc=0,dd=0;function CR(n){let e=_.player;if((e.dead||_.busted)&&Gc<=0){Gc=4.5;let t=_.busted&&!e.dead;e.lastFate=t?"busted":"dead",e.vehicle&&t&&e.exitVehicle(),e.dead&&(e.vehicle&&e.exitVehicle(),e.root.rotation.x=-Math.PI/2,e.root.position.y=e.pos.y+.2),te.big(t?"ARRESTADO":"ELIMINADO",t?"#5aa9ff":"#ff3030",4.5),Xe("fail"),_.mission&&K0(t?"Te arrestaron":"Te mataron"),to(!1,0),document.body.classList.add("dying")}if(Gc>0&&(Gc-=n,Gc<=0)){let t=e.lastFate==="busted",i=Math.min(Math.floor(_.money*.1),5e3);_.money-=i,e.respawn(t?ut.police:ut.hospital),t&&(e.ammo=e.ammo.map(s=>Math.floor(s/2))),Wn(0),_.busted=!1,document.body.classList.remove("dying"),te.big(t?"Comisar\xEDa":"Hospital","#fff",2.5,i?`-${on(i)} ${t?"de fianza":"de cuenta m\xE9dica"}`:"")}}function tM(){requestAnimationFrame(tM),Wc.update();let n=Math.min(Wc.getDelta(),.05);_.mapOpen&&(yn("KeyM")||yn("Escape"))&&Q_();let e=_.inTrailer?0:i_(n);_.inTrailer?Y0(n):_.started&&!_.paused&&!_.uiOpen?nM(n*e):_.started&&_.player.updateCamera(0);let t=_.player.vehicle?_.player.vehicle.pos:_.player.pos;K_.update(_.hour,t,_.time),_.pointScale.value=ni.domElement.height/(2*Math.tan(ea.degToRad(_.camera.fov)/2)),_.started&&bR(),_s?(pd.threshold=2.2-_.night*.7,pd.strength=.3+_.night*.2,_s.render()):ni.render(_.scene,_.camera),T0()}function nM(n){_.time+=n,_.hour=(_.hour+n*(24/900))%24;let e=_.player;if(yn("KeyM")&&TR(),yn("KeyN")){let r=xy();te.hint(r?"Sonido apagado":"Sonido encendido"),dd=1.5}if(yn("KeyT")&&(_.hour=(_.hour+3)%24),e.update(n),x_(n),Rc(n),y_(n),dy(n),z_(n),AR(n),CR(n),e.updateCamera(n),Y_(),dd-=n,dd<=0){let r="";if(!e.vehicle&&!e.dead){let o=e.nearestVehicle();o&&(r=_.touch?`Toca SUBIR \xB7 ${o.spec.name}`:`F \xB7 Subir al ${o.spec.name}`)}else e.vehicle&&e.vehicle.isPlane&&e.vehicle.onGround&&e.vehicle.airSpeed<2&&(r=_.touch?"Mant\xE9n MOTOR + \xB7 joystick arriba para despegar":"W acelera \xB7 \u2191 sube la nariz al despegar \xB7 F para bajar");te.hint(r)}k_(n),Ly(n),Gy();let t=e.getPos();gy(tt(1-Math.abs(t.x-495)/120,0,1));let i=e.vehicle;my(i&&!i.isPlane&&!i.isBoat&&i.skid||0);let s=Mt("nitroBar");i&&!i.isPlane&&!i.isBoat?(s.parentNode.style.display="block",s.style.width=Math.round((i.nitro??1)*100)+"%",s.style.background=i.boosting?"#ff9f1c":"#3fe0d0"):s.parentNode.style.display="none",_.boats&&_.boats.forEach((r,o)=>{r.position.y=-1.4+Math.sin(_.time*1.3+o)*.15,r.rotation.z=Math.sin(_.time+o)*.03}),te.update(n)}function lg(){if(i0(),_.touch)try{let e=document.documentElement,t=e.requestFullscreen&&e.requestFullscreen({navigationUI:"hide"});t&&t.then&&t.then(()=>screen.orientation&&screen.orientation.lock&&screen.orientation.lock("landscape").catch(()=>{})).catch(()=>{})}catch{}Mt("menu").classList.add("hidden");let n=!1;try{n=!!localStorage.getItem("pcTrailer")}catch{}if(navigator.webdriver&&!new URLSearchParams(location.search).has("trailer")&&(n=!0),!_.started&&!n){try{localStorage.setItem("pcTrailer","1")}catch{}q0(j_);return}j_()}function j_(){document.body.classList.add("playing"),_.touch&&Uc(),Mt("menu").classList.add("hidden"),Mt("hud").classList.remove("hidden"),_.started||(_.started=!0,te.big("PUNTA CANA","#ffd34d",4,"Calle y Playa"),_.progress===0&&te.say('Eres <b style="color:#ffd34d">Marcos \xABEl Tiguere\xBB Reyes</b>. Ve a la marca <b style="color:#ffd34d">amarilla</b> frente a la casa para empezar la historia. '+(_.touch?"Toca <b>MAPA</b> para ver el mapa.":"Pulsa <b>M</b> para ver el mapa."),7)),_.paused=!1,Mt("pause").classList.add("hidden"),md()}_.pauseGame=()=>{!_.started||_.uiOpen||(_.paused=!0,Mt("pause").classList.remove("hidden"),vr(),Uc(),iM())};function iM(){let n=Mt("pauseNet");if(!Pe.on){n.innerHTML="";return}let e=[Pe.name+" (t\xFA)"].concat([...Pe.remotes.values()].map(t=>t.name));n.innerHTML=`<div class="mpcode">Sala <b>${Pe.code}</b> \xB7 ${e.length} jugador${e.length>1?"es":""}</div><div class="mpnames">${e.map(t=>t.replace(/[<>&]/g,"")).join(" \xB7 ")}</div>
    <div class="row"><button id="mpGo" class="btn sec">Ir con mis amigos</button><button id="mpCopy" class="btn sec">Copiar invitaci\xF3n</button><button id="mpLeave" class="btn sec">Salir de la sala</button></div>`,Mt("mpGo").onclick=()=>{v_()?lg():Mt("mpGo").textContent="Todav\xEDa no hay nadie"},Mt("mpCopy").onclick=()=>{let t=location.origin+location.pathname+"?sala="+Pe.code;navigator.clipboard&&navigator.clipboard.writeText(t).then(()=>{Mt("mpCopy").textContent="\xA1Copiado!"},()=>{Mt("mpCopy").textContent=t})},Mt("mpLeave").onclick=()=>{ba(),iM()}}function PR(){let n=new URLSearchParams(location.search);try{Mt("mpName").value=localStorage.getItem("pcName")||""}catch{}n.get("sala")&&(Mt("mpCode").value=n.get("sala").toUpperCase().slice(0,4));let e=()=>{let t=Mt("mpName").value.trim()||"Jugador";try{localStorage.setItem("pcName",t)}catch{}return t};_.onNetStatus=t=>{Mt("mpStatus").textContent=t,Pe.on&&Pe.host&&(Mt("mpStatus").innerHTML=`Sala creada. C\xF3digo: <b class="mpbig">${Pe.code}</b> \u2014 d\xE1selo a tus amigos y dale a JUGAR`)},Mt("mpHost").onclick=()=>m_(e()),Mt("mpJoin").onclick=()=>g_(e(),Mt("mpCode").value)}document.addEventListener("pointerlockerror",()=>{ot.free=!0});document.addEventListener("pointerlockchange",()=>{let n=document.pointerLockElement===br;!n&&_.started&&!_.uiOpen&&!_.paused&&(_.paused=!0,Mt("pause").classList.remove("hidden"),vr()),n&&(_.paused=!1,Mt("pause").classList.add("hidden"))});br.addEventListener("click",()=>{_.started&&!_.uiOpen&&document.pointerLockElement!==br&&md()});function IR(){yR(),qy(br),fd&&rg(),addEventListener("touchstart",()=>{_.touch||rg()},{once:!0,passive:!0}),Hy(),K_=Vy(ni),_R(),SR(),cy(),te.init();let n=vR();_.player=new rd,n&&(_.money=n.money||0,_.progress=n.progress||0,n.owned&&(_.player.owned=n.owned),n.ammo&&(_.player.ammo=n.ammo),n.clip&&(_.player.clip=n.clip),typeof n.hour=="number"&&(_.hour=n.hour),Mt("continueInfo").textContent=`Partida guardada: ${on(_.money)} \xB7 Misi\xF3n ${Math.min(_.progress+1,Q0)} de ${Q0}`),_.player.camYaw=_.player.heading,C_(),U_(),O_(),t_(),L_(e=>te.big(e,"#ffd34d",2.5),e=>dc({x:e.x,y:e.y,z:e.z},1.5)),Wc=new kr,Wc.connect&&Wc.connect(document),_.player.updateCamera(.016),tM(),Mt("loading").classList.add("hidden"),Mt("playBtn").disabled=!1,Mt("playBtn").onclick=lg,Mt("resumeBtn").onclick=lg,Mt("trailerBtn").onclick=()=>{i0(),Mt("menu").classList.add("hidden"),q0(()=>{Mt("menu").classList.remove("hidden")})},Mt("shopClose").onclick=J_,PR(),Mt("newBtn").onclick=()=>{let e=Mt("newBtn");if(e.dataset.sure){try{localStorage.removeItem(cg)}catch{}location.reload()}else e.dataset.sure="1",e.textContent="\xBFSeguro? Click otra vez",setTimeout(()=>{delete e.dataset.sure,e.textContent="Nueva partida"},3e3)},document.querySelectorAll("[data-q]").forEach(e=>{e.dataset.q===_.quality&&e.classList.add("sel"),e.onclick=()=>{try{localStorage.setItem("pcQuality",e.dataset.q)}catch{}location.reload()}}),addEventListener("keydown",e=>{e.code==="Escape"&&_.uiOpen&&!_.mapOpen&&J_()}),window.__G=_,_.__net=Pe,window.__step=(e,t)=>{for(let i=0;i<t;i++)nM(e),T0()}}try{IR()}catch(n){console.error(n),Mt("loading").innerHTML="No se pudo iniciar el juego: "+(n&&n.message?n.message:n)+"<br><small>Tu navegador necesita WebGL. Prueba con Chrome, Edge o Firefox actualizados.</small>"}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
