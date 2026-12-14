(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const a of r)if(a.type==="childList")for(const s of a.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&i(s)}).observe(document,{childList:!0,subtree:!0});function t(r){const a={};return r.integrity&&(a.integrity=r.integrity),r.referrerPolicy&&(a.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?a.credentials="include":r.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function i(r){if(r.ep)return;r.ep=!0;const a=t(r);fetch(r.href,a)}})();function Kl({WORLD_W:n,WORLD_H:e,T:t,SETTLEMENTS:i,BUILDINGS:r,hash2:a,smoothNoise:s,isBlockedByObject:l,getBuildingAt:f,getCell:u}){function d(o,c){if(o<0||o>=n||c<0||c>=e)return{tile:t.WATER,elev:0};const T=a(o,c),b=(s(o,c,18)-.5)*4;for(const I of["sumpf-lager","zentrum-stadt","ost-ruinen","frost-pass","vulkan-krater"]){const C=i.find(B=>B.id===I);if(!C)continue;const U=Math.hypot(o-C.cx,c-C.cz);if(U<=C.r)return Math.abs(o-C.cx)<=2||Math.abs(c-C.cz)<=2?{tile:t.PATH,elev:C.elev}:U>C.r-5&&T<.25?{tile:t.TALL_GRASS,elev:C.elev}:{tile:C.floor,elev:C.elev}}const R=768+b,w=786+b*.5;if(o>=460&&o<=535){if(c<R)return{tile:t.WATER,elev:0};if(c>=783&&c<=828&&o>=498&&o<=502)return{tile:t.PATH,elev:1};if(c<=w&&o>=472&&o<=528)return{tile:T<.045&&c<w-2?t.PALM:t.SAND,elev:1}}if(o>=496&&o<=504&&c>=786&&c<=828)return(o===497||o===503)&&c===827?{tile:t.TORCH,elev:1}:o===497||o===503?{tile:t.BUSH,elev:1}:p(o,c,T);if(o>=534&&o<=546&&(c===849||c===850))return{tile:t.PATH,elev:1};if(o===538&&c===848||o===544&&c===851)return{tile:t.TORCH,elev:1};if(o>=545&&o<=575&&c>=831&&c<=859)return o<=547&&(c===849||c===850)?{tile:t.PATH,elev:1}:o>=570&&c>=844&&c<=846?{tile:t.PATH,elev:1}:c<=835&&o>=554&&o<=556?{tile:t.PATH,elev:1}:Math.sin(o*.45)*Math.cos(c*.45)+Math.sin((o+c)*.28)*.5>.22&&!l(o,c)?{tile:t.TALL_GRASS,elev:1}:T<.05&&!l(o,c)?{tile:t.FLOWER,elev:1}:{tile:t.GRASS,elev:1};if(o>=554&&o<=556&&(c===829||c===830))return{tile:t.PATH,elev:1};if(o>=534&&o<=576&&c>=772&&c<=828){if(o===534||o===576||c===772||c===828&&(o<554||o>556))return{tile:t.BUSH,elev:2};const I=Math.hypot(o-555,c-798);if(I<=5.5)return{tile:t.LAVA,elev:4};const C=I<=8.5?6:I<=13?5:I<=18?4:I<=23?3:2;return o>=554&&o<=556&&c>=805?{tile:t.PATH,elev:C}:(o===553||o===557)&&(c===824||c===818||c===812||c===807)||I>6&&I<=8.2&&(o===550||o===560)&&(c===793||c===803)?{tile:t.TORCH,elev:C}:(o===548||o===562)&&c>=793&&c<=804&&I>6&&I<=15?{tile:t.LAVA,elev:C}:o>=540&&o<=546&&c>=809&&c<=815||o>=564&&o<=570&&c>=807&&c<=813||o>=563&&o<=569&&c>=785&&c<=791?{tile:T<.65?t.TALL_GRASS:t.ROCK,elev:C}:C>=3?{tile:t.ROCK,elev:C}:{tile:T<.4?t.ROCK:t.GRASS,elev:2}}if(o>=576&&o<=688&&c>=792&&c<=858){if(o>=666&&o<=686&&c>=794&&c<=824)return o===686||c===794||c===824||o===666&&(c<818||c>820)?{tile:t.BUSH,elev:2}:o>=674&&o<=682&&c>=799&&c<=808?(o===675||o===681)&&c===803?{tile:t.LANTERN,elev:2}:{tile:t.SHRINE_FLOOR,elev:2}:o>=666&&o<=679&&c>=818&&c<=820||o>=677&&o<=679&&c>=808&&c<=820?{tile:t.PATH,elev:2}:(o===676||o===680)&&(c===814||c===809)?{tile:t.TORCH,elev:2}:{tile:T<.08?t.FLOWER:t.GRASS,elev:2};if(o<=622)return c>=844&&c<=846?{tile:t.PATH,elev:1}:(c===843||c===847)&&(o===580||o===586||o===592||o===598||o===604||o===610||o===616)?{tile:t.TORCH,elev:1}:o>=585&&o<=595&&c>=834&&c<=842?{tile:T<.55?t.TALL_GRASS:t.GRASS,elev:1}:o>=600&&o<=612&&c>=848&&c<=856?{tile:T<.55?t.TALL_GRASS:t.GRASS,elev:1}:o>=606&&o<=616&&c>=834&&c<=842?{tile:T<.55?t.TALL_GRASS:t.GRASS,elev:1}:c<=831||c>=857?{tile:t.BUSH,elev:1}:{tile:t.BAMBOO,elev:1};if(o>=623&&o<=665&&c>=815&&c<=858)return o===665&&(c<818||c>820)?{tile:t.BUSH,elev:1}:c===815||c===858?{tile:t.BUSH,elev:1}:o>=639&&o<=649&&c>=831&&c<=841?(o===639||o===649)&&(c===831||c===841)?{tile:t.TORCH,elev:1}:{tile:t.GRASS,elev:1}:o>=652&&o<=657&&c>=833&&c<=839?o===652&&(c===833||c===839)?{tile:t.TORCH,elev:1}:{tile:t.GRASS,elev:1}:o>=623&&o<=634&&(c===845||c===846)?{tile:t.WOOD_BRIDGE,elev:1}:o>=633&&o<=634&&c>=854&&c<=855?o===634&&c===855?{tile:t.TORCH,elev:1}:{tile:t.WOOD_BRIDGE,elev:1}:o===638&&c>=845&&c<=854?{tile:t.WOOD_BRIDGE,elev:1}:o>=633&&o<=638&&c===854?{tile:t.WOOD_BRIDGE,elev:1}:o>=635&&o<=638&&c===845||o===638&&c>=841&&c<=845||o===639&&c===842?{tile:t.WOOD_BRIDGE,elev:1}:o>=643&&o<=644&&c>=822&&c<=830?{tile:t.WOOD_BRIDGE,elev:1}:o>=627&&o<=642&&c===825?{tile:t.WOOD_BRIDGE,elev:1}:o===627&&c===824?{tile:t.WOOD_BRIDGE,elev:1}:o===626&&c===825||o===642&&c===823||o===632&&c===854||o===624&&c===839||o===654&&c===853||o===657&&c===829?{tile:t.TORCH,elev:1}:o===625&&c>=838&&c<=844?{tile:t.WOOD_BRIDGE,elev:1}:o===655&&c>=840&&c<=845||o>=651&&o<=655&&c===845||o===651&&c>=845&&c<=852||o>=651&&o<=656&&c===852||o===655&&c===853?{tile:t.WOOD_BRIDGE,elev:1}:o>=654&&o<=657&&(c===829||c===830)?{tile:t.WOOD_BRIDGE,elev:1}:o>=650&&o<=651&&c>=835&&c<=837?{tile:t.WOOD_BRIDGE,elev:1}:o>=653&&o<=654&&c>=819&&c<=832||o>=654&&o<=665&&c>=818&&c<=820?{tile:t.WOOD_BRIDGE,elev:1}:o>=624&&o<=662&&c>=816&&c<=856?{tile:t.WATER,elev:0}:{tile:t.GRASS,elev:1}}if(o>=368&&o<=454&&c>=682&&c<=761){const I=c>=740?2:c>=714?3:c>=698?4:5;if(o===368||o===454||c===682||c===761&&(o<410||o>413))return{tile:t.BUSH,elev:I};if(o>=426&&o<=428&&c>=692&&c<=719){const U=c>=714?2:c>=698?3:4;return{tile:t.WATER,elev:U}}return o>=422&&o<=434&&c>=720&&c<=730?c===725&&o<=430?{tile:t.WOOD_BRIDGE,elev:3}:{tile:t.WATER,elev:2}:o>=426&&o<=428&&c>=731&&c<=758?c===735?{tile:t.WOOD_BRIDGE,elev:3}:{tile:t.WATER,elev:c>=740?1:2}:o>=424&&o<=430&&c>=752&&c<=758?{tile:t.WATER,elev:1}:f(o,c)?{tile:t.SNOW,elev:3}:o>=410&&o<=413&&c>=690?{tile:t.PATH,elev:I}:c>=725&&c<=727&&o>=396&&o<=421?{tile:t.PATH,elev:3}:(o===397||o===406)&&c===724?{tile:t.PATH,elev:3}:(o===409||o===414)&&(c===756||c===746||c===736||c===726||c===714||c===704||c===694)?{tile:t.TORCH,elev:I}:o>=428&&o<=438&&c>=732&&c<=738||o>=380&&o<=392&&c>=702&&c<=711||o>=430&&o<=442&&c>=698&&c<=708?{tile:T<.6?t.TALL_GRASS:I>=4?t.SNOW:t.GRASS,elev:I}:(o<=374||o>=448)&&T<.45?{tile:t.ROCK,elev:I}:(o&1)===0&&(c&1)===0&&Math.abs(o-411)>5&&a(o*19+5,c*31+11)<(I>=4?.12:.2)?{tile:t.TREE_PINE,elev:I}:I>=3?{tile:T<.06?t.ROCK:t.SNOW,elev:I}:{tile:T<.05?t.FLOWER:t.GRASS,elev:I}}if(o>=344&&o<=367&&c>=793&&c<=797)return c>=794&&c<=796?{tile:t.PATH,elev:1}:(o===348||o===356||o===364)&&(c===793||c===797)?{tile:t.TORCH,elev:1}:{tile:t.GRASS,elev:1};if(o>=277&&o<=343&&c>=740&&c<=806)return o<=280&&c>=765&&c<=767?{tile:t.WOOD_BRIDGE,elev:1}:o<=279?{tile:t.WATER,elev:0}:c===740||c===806||o===343&&(c<794||c>796)?{tile:t.BUSH,elev:1}:f(o,c)?{tile:t.COBBLE,elev:1}:o>=280&&o<=294&&c>=745&&c<=798?o===280&&(c===752||c===762||c===770||c===782||c===792)?{tile:t.LANTERN,elev:1}:{tile:t.COBBLE,elev:1}:c>=761&&c<=775&&o<=327||o>=324&&o<=327&&c>=761&&c<=796||c>=794&&c<=796&&o>=324?(o===300||o===314)&&c===761?{tile:t.TORCH,elev:1}:(o===323||o===328)&&(c===778||c===788)?{tile:t.TORCH,elev:1}:{tile:t.COBBLE,elev:1}:{tile:T<.06?t.FLOWER:t.GRASS,elev:1};if(o>=244&&o<=276&&c>=740&&c<=806)return{tile:t.WATER,elev:0};if(o>=194&&o<=243&&c>=742&&c<=792)return o>=239&&c>=765&&c<=767?{tile:t.WOOD_BRIDGE,elev:1}:o>=241||o===194||c===742||c===792?{tile:t.WATER,elev:0}:f(o,c)?{tile:t.COBBLE,elev:1}:o>=210&&o<=232&&c>=757&&c<=775||c>=765&&c<=767&&o>=205&&o<=238?(o===210||o===232)&&(c===757||c===775)?{tile:t.LANTERN,elev:1}:{tile:t.COBBLE,elev:1}:o>=200&&o<=232&&c>=776&&c<=784?{tile:T<.55?t.TALL_GRASS:t.GRASS,elev:1}:o<=198||c<=747||c>=787?(o&1)===0&&(c&1)===0&&a(o*13,c*19)<.14?{tile:t.PALM,elev:1}:{tile:t.SAND,elev:1}:{tile:T<.08?t.FLOWER:t.GRASS,elev:1};if(o>=455&&o<=480&&c>=848&&c<=851)return c===849||c===850?{tile:t.PATH,elev:1}:(o===458||o===464||o===470||o===476)&&(c===848||c===851)?{tile:t.TORCH,elev:1}:{tile:t.GRASS,elev:1};if(o>=368&&o<=454&&c>=762&&c<=864){if(c===762&&o>=410&&o<=413)return{tile:t.PATH,elev:1};if(o===368&&c>=794&&c<=796)return{tile:t.PATH,elev:1};if(o===368&&(c<794||c>796)||c===762||c===864||o===454&&c!==849&&c!==850)return{tile:t.BUSH,elev:1};if(o>=412&&c>=816){if(o>=432&&o<=433||c>=839&&c<=840)return{tile:t.PATH,elev:1};if(o>=434&&(c===849||c===850))return{tile:t.PATH,elev:1};if(o<=415&&c>=821&&c<=823)return{tile:t.PATH,elev:1};if(c===816&&o!==432&&o!==433)return{tile:t.FENCE,elev:1};const I=o>=416&&o<=429,C=o>=436&&o<=449,U=c>=819&&c<=836,B=c>=843&&c<=860;if((I||C)&&(U||B)){const V=o===416||o===429||o===436||o===449,D=c===819||c===836||c===843||c===860;return V||D?V&&D?{tile:t.TORCH,elev:1}:(o===429||o===436)&&(c===827||c===828||c===851||c===852)?{tile:t.PATH,elev:1}:{tile:t.FENCE,elev:1}:{tile:I?t.FARM_WHEAT:t.FARM_BERRY,elev:1}}return{tile:T<.05?t.FLOWER:t.GRASS,elev:1}}return o<=411&&c>=792?f(o,c)?{tile:t.GRASS,elev:1}:c===793&&o>=393?{tile:t.FENCE,elev:1}:o>=384&&o<=398&&c>=816&&c<=828?(o===384||o===398)&&(c===816||c===828)?{tile:t.LANTERN,elev:1}:{tile:t.COBBLE,elev:1}:o>=399&&c>=821&&c<=823?{tile:t.PATH,elev:1}:o>=389&&o<=391&&c<=815?{tile:t.PATH,elev:1}:o>=374&&o<=383&&c>=820&&c<=822?{tile:t.PATH,elev:1}:o>=399&&o<=405&&c>=820&&c<=822?{tile:t.PATH,elev:1}:o>=388&&o<=390&&c>=829&&c<=838?{tile:t.PATH,elev:1}:c>=794&&c<=796&&o<=388?{tile:t.PATH,elev:1}:o===388&&c===801||o===392&&c===801||o===405&&c===824||o===378&&c===824||o===387&&c===831||o===392&&c===831?{tile:t.TORCH,elev:1}:{tile:T<.06?t.FLOWER:t.GRASS,elev:1}:o>=400&&o<=410&&c>=780&&c<=790||o>=415&&o<=426&&c>=770&&c<=780||o>=437&&o<=447&&c>=787&&c<=797?{tile:T<.6?t.TALL_GRASS:t.GRASS,elev:1}:o>=374&&o<=448&&c>=766&&c<=806&&(o&1)===0&&(c&1)===0&&Math.hypot(o-430,c-784)>6&&Math.hypot(o-390,c-794)>5&&a(o*17+3,c*29+7)<.14?{tile:t.TREE_OAK,elev:1}:{tile:T<.05?t.FLOWER:t.GRASS,elev:1}}return o>=481&&o<=535&&c>=829&&c<=852?f(o,c)?{tile:t.GRASS,elev:1}:o>=497&&o<=503&&c>=842&&c<=848?{tile:t.COBBLE,elev:1}:o>=492&&o<=496&&c>=842&&c<=848?o===492||o===496||c===842||c===848?{tile:t.FENCE,elev:1}:{tile:t.FLOWER,elev:1}:o>=504&&o<=508&&c>=842&&c<=848?o===504||o===508||c===842||c===848?{tile:t.FENCE,elev:1}:{tile:t.FLOWER,elev:1}:o>=483&&o<=489&&c>=843&&c<=847?{tile:t.SAND,elev:1}:o>=498&&o<=502&&c>=829&&c<=841?{tile:t.PATH,elev:1}:c>=838&&c<=839&&o>=500&&o<=533?{tile:t.PATH,elev:1}:c>=849&&c<=850&&o>=481&&o<=535?{tile:t.PATH,elev:1}:o>=486&&o<=487&&c===848?{tile:t.PATH,elev:1}:(o===510||o===511||o===518||o===519)&&c>=838&&c<=850?{tile:t.PATH,elev:1}:r.some(V=>o===V.doorX&&c>=V.doorZ&&c<=V.doorZ+2)?{tile:t.PATH,elev:1}:o>=519&&o<=525&&c>=834&&c<=836?o===519||o===525||c===836&&o!==522?{tile:t.FENCE,elev:1}:o===522?{tile:t.PATH,elev:1}:{tile:t.FLOWER,elev:1}:o===522&&c===837?{tile:t.PATH,elev:1}:[[497,840],[503,840]].some(([V,D])=>o===V&&c===D)?{tile:t.LANTERN,elev:1}:[[497,832],[503,832],[497,837],[503,837],[508,837],[516,837],[524,837],[532,837],[512,840],[528,840],[486,848],[514,848],[524,848],[532,848],[491,851],[503,851],[518,851],[530,851]].some(([V,D])=>o===V&&c===D)?{tile:t.TORCH,elev:1}:T<.05&&!l(o,c)?{tile:t.FLOWER,elev:1}:{tile:t.GRASS,elev:1}:o>=479&&o<=537&&c>=827&&c<=854||o>=543&&o<=577&&c>=829&&c<=861||o>=534&&o<=546&&c>=846&&c<=853||o>=575&&o<=690&&c>=790&&c<=860||o>=470&&o<=530&&c>=764&&c<=790||o>=454&&o<=480&&c>=846&&c<=853||o>=532&&o<=577&&c>=770&&c<=830||o>=275&&o<=368&&c>=738&&c<=808||o>=366&&o<=456&&c>=680&&c<=866?{tile:t.BUSH,elev:1}:p(o,c,T)}function p(o,c,T){const b=Math.floor(o/2),R=Math.floor(c/2);if(a(b*31+7,R*37+13)<.62&&(o&1)===0&&(c&1)===0){const _=a(b*19+3,R*23+5);return _<.45?{tile:t.TREE_OAK,elev:1}:_<.78?{tile:t.TREE_PINE,elev:1}:{tile:t.TREE_JUNGLE,elev:1}}return T<.04?{tile:t.FLOWER,elev:1}:T<.08?{tile:t.SHRUB,elev:1}:{tile:t.GRASS,elev:1}}const h={"644,839":2,"643,839":3,"642,839":4,"641,839":5,"641,838":6,"641,837":7,"641,836":8,"641,835":9,"641,834":10,"641,833":11,"642,833":12,"643,833":13,"644,833":14,"645,833":15,"646,833":16,"647,833":17,"647,834":18,"647,835":18};function g(o,c){return o>=642&&o<=646&&c>=834&&c<=838?18:h[`${o},${c}`]}function M(o,c){const T=g(o,c);return T!==void 0?T:u(o,c).elev}function y(o,c){return o>=481&&o<=535&&c>=829&&c<=852?"Hanami-Dorf":o>=545&&o<=575&&c>=831&&c<=859?"Östliche Affen-Wiese":o>=666&&o<=686&&c>=794&&c<=824?"Grotten-Plateau":o>=623&&o<=665&&c>=815&&c<=858?"Moos-Dorf (Mori-Mura)":o>=576&&o<=622&&c>=830&&c<=858?"Bambus-Tal":o>=455&&o<=480&&c>=848&&c<=851?"Weststraße":o>=412&&o<=454&&c>=816&&c<=864?"Sonnen-Farmen":o>=368&&o<=411&&c>=792&&c<=864?"Wiesen-Stadt":o>=368&&o<=454&&c>=762&&c<=815?"Wilde Nordwiese":o>=368&&o<=454&&c>=682&&c<=713?"Schneegipfel (Konga-Alpen)":o>=368&&o<=454&&c>=714&&c<=739?"Alm-Tal (Konga-Alpen)":o>=368&&o<=454&&c>=740&&c<=761?"Alpen-Pass":o>=534&&o<=576&&c>=772&&c<=830?"Konga-Vulkan":o>=277&&o<=343&&c>=740&&c<=806?"West-Hafen (Werft)":o>=344&&o<=367&&c>=793&&c<=797?"Küstenstraße":o>=194&&o<=243&&c>=742&&c<=792?"Korallen-Stadt":o>=244&&o<=276&&c>=740&&c<=806?"Westmeer":c<=788?"Nordstrand":"Wald von Konga Kao"}function m(o,c){const T=y(o,c);return T==="Hanami-Dorf"?"sakura":T==="Östliche Affen-Wiese"||T==="Wilde Nordwiese"||T==="Weststraße"?"meadow":T==="Sonnen-Farmen"?"farm":T==="Wiesen-Stadt"?"city":T==="Schneegipfel (Konga-Alpen)"||T==="Alm-Tal (Konga-Alpen)"||T==="Alpen-Pass"?"snow":T==="Konga-Vulkan"?"volcano":T==="Moos-Dorf (Mori-Mura)"||T==="Bambus-Tal"?"bamboo":T==="Grotten-Plateau"?"grotto":T==="West-Hafen (Werft)"?"harbor":T==="Küstenstraße"||T==="Nordstrand"?"beach":T==="Westmeer"||T==="Korallen-Stadt"?"sea":"forest"}return{getBaseCell:d,getTreeWalkwayElev:g,getWalkElev:M,getRegionName:y,getBiome:m,TREE_WALKWAY_ELEV:h}}const jt={koko:{id:"koko",name:"Koko",type:"Pfadfinder",ability:"Klettern",texture:"monkey-brown",baseHp:28,baseAtk:9,catchRate:.45,moves:[{name:"Tackle",power:8,type:"Normal"},{name:"Bananenwurf",power:11,type:"Normal"},{name:"Kraulen",power:3,calmBonus:20,type:"Herz"}]},bambusbueffel:{id:"bambusbueffel",name:"Bambusbüffel",type:"Dschungel",ability:"Rasten",texture:"monkey-leaf",baseHp:32,baseAtk:9,catchRate:.42,moves:[{name:"Rankenhieb",power:8,type:"Dschungel"},{name:"Bambusstoß",power:11,type:"Dschungel"}]},nebelkapuziner:{id:"nebelkapuziner",name:"Nebelkapuziner",type:"Nebel",ability:"Nebel lösen",texture:"monkey-nebula",baseHp:28,baseAtk:9,catchRate:.38,moves:[{name:"Schattenhüpfer",power:8,type:"Nebel"},{name:"Nebelschleier",power:11,type:"Nebel"}]},glutmakak:{id:"glutmakak",name:"Glutmakak",type:"Glut",ability:"Fackel",texture:"monkey-ember",baseHp:30,baseAtk:11,catchRate:.35,moves:[{name:"Funkenflug",power:9,type:"Glut"},{name:"Glutpeitsche",power:12,type:"Glut"}]},welli:{id:"welli",name:"Welli",type:"Wasser",ability:"Floßsegeln",texture:"monkey-aqua",baseHp:27,baseAtk:8,catchRate:.44,moves:[{name:"Platscher",power:7,type:"Wasser"},{name:"Aquaknarre",power:11,type:"Wasser"}]},flatterkong:{id:"flatterkong",name:"Flatterkong",type:"Flug",ability:"Fliegen",texture:"monkey-sky",baseHp:30,baseAtk:10,catchRate:.85,moves:[{name:"Flügelschlag",power:9,type:"Normal"},{name:"Sturzflug",power:12,type:"Normal"},{name:"Rückenwind",power:4,calmBonus:25,type:"Herz"}]},moosruecken:{id:"moosruecken",name:"Moosrücken-Kong",type:"Legendär · Dschungel",ability:"Urwald-Ruf",texture:"legend-moss",legendary:!0,baseHp:56,baseAtk:12,catchRate:.28,moves:[{name:"Rankenbeben",power:12,type:"Dschungel"},{name:"Mooswand",power:10,type:"Dschungel"}]},nebelmandrill:{id:"nebelmandrill",name:"Nebelgeist-Mandrill",type:"Legendär · Nebel",ability:"Traumschleier",texture:"legend-mist",legendary:!0,baseHp:64,baseAtk:13,catchRate:.24,moves:[{name:"Geisterhauch",power:13,type:"Nebel"},{name:"Traumnebel",power:11,type:"Nebel"}]},aschegorilla:{id:"aschegorilla",name:"Aschekronen-Gorilla",type:"Legendär · Glut",ability:"Herzfeuer",texture:"legend-ember",legendary:!0,baseHp:76,baseAtk:15,catchRate:.2,moves:[{name:"Vulkanfaust",power:15,type:"Glut"},{name:"Kronenfeuer",power:13,type:"Glut"}]},infernokong:{id:"infernokong",name:"Infernokong",type:"Legendär · Glut",ability:"Flammenschweif",texture:"legend-inferno",legendary:!0,baseHp:82,baseAtk:16,catchRate:.18,moves:[{name:"Flammenpeitsche",power:15,type:"Glut"},{name:"Rauchmeteor",power:18,type:"Glut"},{name:"Inferno-Nova",power:22,type:"Glut"}]},donnerkaiser:{id:"donnerkaiser",name:"Donnerkaiser-Kong",type:"Legendär · Blitz",ability:"Sturmkrone",texture:"legend-volt",legendary:!0,baseHp:74,baseAtk:15,catchRate:.2,moves:[{name:"Donnerschlag",power:15,type:"Glut"},{name:"Sturmblitz",power:18,type:"Nebel"},{name:"Himmelsdonner",power:21,type:"Glut"}]},frosttitan:{id:"frosttitan",name:"Frosttitan-Kong",type:"Legendär · Eis",ability:"Gletscherpanzer",texture:"legend-ice",legendary:!0,baseHp:78,baseAtk:14,catchRate:.2,moves:[{name:"Gletscherstoß",power:15,type:"Wasser"},{name:"Eissturm",power:18,type:"Wasser"},{name:"Polarlicht",power:20,type:"Nebel"}]}},ql=[["kokonga","Kokonga","Pfadfinder","Klettern","monkey-brown",28,9,.5,"Tackle","Bananenwurf"],["kokonuss","Kokonuss-Affe","Pfadfinder","Klettern","monkey-brown",29,9,.52,"Tackle","Bananenwurf"],["holzmakak","Holzmakak","Pfadfinder","Sammeln","monkey-bamboo",31,10,.48,"Tackle","Bambusstoß"],["strohkong","Strohhut-Kong","Pfadfinder","Spähen","monkey-sand",28,9,.55,"Bananenwurf","Kraulen"],["trommelaffe","Trommelaffe","Pfadfinder","Rhythmus","monkey-gold",33,11,.45,"Tackle","Rankenbeben"],["baumlaeufer","Baumläufer","Pfadfinder","Sprint","monkey-brown",27,10,.52,"Tackle","Bananenwurf"],["wiesentamarin","Wiesentamarin","Pfadfinder","Flinkheit","monkey-berry",26,9,.56,"Kraulen","Tackle"],["huegelpavian","Hügelpavian","Pfadfinder","Wache","monkey-stone",35,11,.42,"Tackle","Bambusstoß"],["spechtmakak","Spechtmakak","Pfadfinder","Klopfen","monkey-copper",30,10,.48,"Tackle","Bananenwurf"],["wanderkong","Wanderkong","Pfadfinder","Ausdauer","monkey-sand",34,10,.45,"Tackle","Kraulen"],["meistergibbon","Meister-Gibbon","Pfadfinder","Balance","monkey-royal",36,12,.38,"Bananenwurf","Tackle"],["blattling","Blattling","Dschungel","Schwingen","monkey-leaf",30,9,.5,"Rankenhieb","Bambusstoß"],["rankenaffe","Rankenaffe","Dschungel","Schwingen","monkey-leaf",30,9,.5,"Rankenhieb","Tackle"],["moosgibbon","Moosgibbon","Dschungel","Tarnung","monkey-moss",32,10,.46,"Mooswand","Rankenhieb"],["farnkapuziner","Farnkapuziner","Dschungel","Heilblatt","monkey-leaf",29,9,.5,"Rankenhieb","Kraulen"],["lianenkong","Lianenkong","Dschungel","Greifen","monkey-jade",34,11,.44,"Rankenbeben","Bambusstoß"],["bambuspanda","Bambus-Affe","Dschungel","Rasten","monkey-bamboo",33,10,.46,"Bambusstoß","Rankenhieb"],["beerenmakak","Beerenmakak","Dschungel","Naschen","monkey-berry",28,8,.55,"Kraulen","Rankenhieb"],["kronentamarin","Kronentamarin","Dschungel","Wipfelruf","monkey-jade",31,11,.42,"Rankenhieb","Bambusstoß"],["wurzelgorilla","Wurzelgorilla","Dschungel","Bodenstoß","monkey-moss",38,12,.36,"Rankenbeben","Mooswand"],["orchideenaffe","Orchideenaffe","Dschungel","Duft","monkey-berry",27,9,.52,"Kraulen","Rankenhieb"],["dornenmakak","Dornenmakak","Dschungel","Stachelfell","monkey-leaf",32,11,.44,"Rankenhieb","Bambusstoß"],["urwaldorang","Urwald-Orang","Dschungel","Kraft","monkey-copper",39,12,.35,"Rankenbeben","Tackle"],["blattfluesterer","Blattflüsterer","Dschungel","Fotosynthese","monkey-jade",30,10,.48,"Mooswand","Kraulen"],["korallenaffe","Korallenaffe","Wasser","Tauchen","monkey-coral",29,9,.5,"Aquaknarre","Platscher"],["wellenmakak","Wellenmakak","Wasser","Surfen","monkey-aqua",31,10,.46,"Aquaknarre","Tackle"],["muschelkong","Muschelkong","Wasser","Panzer","monkey-coral",34,9,.45,"Platscher","Aquaknarre"],["lagunengibbon","Lagunengibbon","Wasser","Schwimmen","monkey-aqua",28,9,.52,"Platscher","Kraulen"],["gischtpavian","Gischtpavian","Wasser","Spritzer","monkey-ice",32,11,.44,"Aquaknarre","Tackle"],["perlenkapuziner","Perlenkapuziner","Wasser","Glanz","monkey-coral",30,10,.46,"Aquaknarre","Kraulen"],["rifftamarin","Rifftamarin","Wasser","Riffschutz","monkey-aqua",27,9,.54,"Platscher","Aquaknarre"],["flutgorilla","Flutgorilla","Wasser","Woge","monkey-aqua",37,12,.36,"Aquaknarre","Tackle"],["seetangaffe","Seetangaffe","Wasser","Wickeln","monkey-moss",31,10,.48,"Platscher","Rankenhieb"],["eiswellenaffe","Eiswellenaffe","Wasser","Frost","monkey-ice",33,11,.42,"Aquaknarre","Nebelschleier"],["schattenaffe","Schattenaffe","Nebel","Verbergen","monkey-shadow",29,10,.46,"Schattenhüpfer","Tackle"],["mondmakak","Mondmakak","Nebel","Mondlicht","monkey-nebula",31,11,.42,"Nebelschleier","Schattenhüpfer"],["traumtamarin","Traumtamarin","Nebel","Schlummer","monkey-nebula",28,9,.48,"Traumnebel","Kraulen"],["sternengibbon","Sternengibbon","Nebel","Sternenlicht","monkey-royal",33,12,.38,"Geisterhauch","Nebelschleier"],["spukpavian","Spukpavian","Nebel","Erschrecken","monkey-shadow",34,11,.4,"Schattenhüpfer","Geisterhauch"],["aurakong","Aurakong","Nebel","Hellsehen","monkey-nebula",35,12,.36,"Nebelschleier","Traumnebel"],["dunstkapuziner","Dunstkapuziner","Nebel","Nebelwand","monkey-ice",29,10,.46,"Nebelschleier","Tackle"],["nachtmandrill","Nachtmandrill","Nebel","Nachtsicht","monkey-shadow",36,13,.35,"Geisterhauch","Schattenhüpfer"],["glimmeraffe","Glimmeraffe","Nebel","Leuchten","monkey-gold",27,9,.5,"Traumnebel","Kraulen"],["kristallkong","Kristallkong","Nebel","Brechung","monkey-ice",37,12,.35,"Geisterhauch","Nebelschleier"],["aschenaffe","Aschenaffe","Glut","Hitzeschild","monkey-ember",30,11,.44,"Funkenflug","Tackle"],["magmagorilla","Magmagorilla","Glut","Lavafaust","monkey-magma",38,13,.34,"Glutpeitsche","Vulkanfaust"],["funkentamarin","Funkentamarin","Glut","Zünden","monkey-ember",27,10,.5,"Funkenflug","Kraulen"],["basaltpavian","Basaltpavian","Glut","Steinhaut","monkey-stone",36,11,.4,"Tackle","Funkenflug"],["lavakapuziner","Lavakapuziner","Glut","Glühen","monkey-magma",31,12,.42,"Glutpeitsche","Funkenflug"],["schwefelmakak","Schwefelmakak","Glut","Dampf","monkey-volt",32,11,.43,"Funkenflug","Nebelschleier"],["kohlengibbon","Kohlengibbon","Glut","Wärme","monkey-shadow",29,10,.46,"Funkenflug","Glutpeitsche"],["felsenorang","Felsenorang","Glut","Erdbeben","monkey-stone",39,12,.35,"Tackle","Glutpeitsche"],["rubinkong","Rubinkong","Glut","Funkeln","monkey-magma",34,12,.38,"Glutpeitsche","Funkenflug"],["blitzmakak","Blitzmakak","Glut","Donnerfunken","monkey-volt",31,12,.4,"Funkenflug","Tackle"],["donnergorilla","Donnergorilla","Glut","Sturmschlag","monkey-volt",37,13,.34,"Glutpeitsche","Tackle"],["wolkenaffe","Wolkenaffe","Flug","Fliegen","monkey-sky",29,10,.55,"Flügelschlag","Rückenwind"],["windgibbon","Windgibbon","Flug","Fliegen","monkey-sky",31,11,.48,"Sturzflug","Flügelschlag"],["sturmkapuziner","Sturmkapuziner","Flug","Fliegen","monkey-storm",33,12,.42,"Sturzflug","Funkenflug"],["segeltamarin","Segeltamarin","Flug","Fliegen","monkey-sky",27,9,.56,"Flügelschlag","Kraulen"],["adlerkong","Adlerkong","Flug","Fliegen","monkey-gold",35,12,.38,"Sturzflug","Flügelschlag"],["schwalbenmakak","Schwalbenmakak","Flug","Fliegen","monkey-storm",28,10,.5,"Flügelschlag","Tackle"],["zenitpavian","Zenitpavian","Flug","Fliegen","monkey-royal",34,12,.38,"Sturzflug","Nebelschleier"],["brisenaffe","Brisenaffe","Flug","Fliegen","monkey-ice",30,10,.48,"Flügelschlag","Rückenwind"]],ca={Tackle:{power:8,type:"Normal"},Bananenwurf:{power:11,type:"Normal"},Kraulen:{power:3,calmBonus:20,type:"Herz"},Rückenwind:{power:4,calmBonus:25,type:"Herz"},Flügelschlag:{power:9,type:"Normal"},Sturzflug:{power:12,type:"Normal"},Rankenhieb:{power:8,type:"Dschungel"},Bambusstoß:{power:11,type:"Dschungel"},Rankenbeben:{power:12,type:"Dschungel"},Mooswand:{power:10,type:"Dschungel"},Platscher:{power:7,type:"Wasser"},Aquaknarre:{power:11,type:"Wasser"},Schattenhüpfer:{power:8,type:"Nebel"},Nebelschleier:{power:11,type:"Nebel"},Geisterhauch:{power:13,type:"Nebel"},Traumnebel:{power:11,type:"Nebel"},Funkenflug:{power:9,type:"Glut"},Glutpeitsche:{power:12,type:"Glut"},Vulkanfaust:{power:14,type:"Glut"},Felswurf:{power:13,type:"Pfadfinder"},Dornenpeitsche:{power:13,type:"Dschungel"},Springflut:{power:14,type:"Wasser"},Wirbelflug:{power:14,type:"Flug"}};for(const[n,e,t,i,r,a,s,l,f,u]of ql)jt[n]={id:n,name:e,type:t,ability:i,texture:r,baseHp:a,baseAtk:s,catchRate:l,moves:[{name:f,...ca[f]??{power:8,type:"Normal"}},{name:u,...ca[u]??{power:10,type:"Normal"}}]};const fa=Object.values(jt).filter(n=>!n.legendary).map(n=>n.id);function F0(n,e,t=.5){let i=fa.filter(a=>{const s=jt[a].type;return n>=616?s==="Wasser"||s==="Flug":n>=514?s==="Dschungel"||s==="Pfadfinder"||s==="Nebel":s==="Pfadfinder"});if(i.length===0&&(i=fa),t>=.8||t<.2){const a=i.filter(s=>jt[s].type==="Nebel");a.length>0&&(i=[...a,...a,...i])}return i[Math.floor(Math.random()*i.length)]}const O0=[{id:"first-breed",icon:"🥚",name:"Erste Zucht",desc:"Züchte dein erstes Kongmon-Ei",check:n=>(n.breeds??0)>=1},{id:"dex-10",icon:"📕",name:"Sammler",desc:"10 Arten im Kongdex registriert",check:n=>(n.dexCaught?.size??0)>=10},{id:"dex-25",icon:"🖣️",name:"Kong-Forscher",desc:"25 Arten im Kongdex registriert",check:n=>(n.dexCaught?.size??0)>=25},{id:"dex-all",icon:"🏆",name:"Kongdex-Meister",desc:"Alle 75 Arten im Kongdex registriert",check:n=>(n.dexCaught?.size??0)>=Object.keys(jt).length},{id:"legends",icon:"🌟",name:"Legenden-Jäger",desc:"Alle 6 legendären Kongmon gezähmt",check:n=>Object.values(jt).filter(e=>e.legendary).every(e=>n.dexCaught?.has(e.id))},{id:"caps",icon:"🧢",name:"Hut-Sammler",desc:"Alle 7 Kappen im Shop gekauft",check:n=>da.every(e=>n.ownedCaps?.has(e.id))},{id:"quests",icon:"📜",name:"Held von Konga-Kao",desc:"Alle 12 Missionen abgeschlossen",check:n=>(n.completedQuests?.size??0)>=12}];function Go(n,e=5){const t=jt[n]??jt.koko,i=t.baseHp+(e-1)*4;return{uid:`${n}-${Date.now()}-${Math.random().toString(36).slice(2,6)}`,speciesId:t.id,name:t.name,type:t.type,ability:t.ability,texture:t.texture,legendary:!!t.legendary,level:e,xp:0,nextXp:e*20,maxHp:i,hp:i,atk:t.baseAtk+(e-1)*2,catchRate:t.catchRate,moves:t.moves}}const ua={"Dschungel+Pfadfinder":["blattling","bambuspanda","holzmakak","rankenaffe","moosgibbon"],"Pfadfinder+Wasser":["wellenmakak","lagunengibbon","korallenaffe","welli"],"Dschungel+Wasser":["seetangaffe","farnkapuziner","lianenkong"],"Flug+Pfadfinder":["wolkenaffe","segeltamarin","adlerkong","flatterkong"],"Dschungel+Flug":["kronentamarin","windgibbon","brisenaffe"],"Flug+Wasser":["gischtpavian","eiswellenaffe","brisenaffe"],"Glut+Nebel":["schwefelmakak","kohlengibbon","kristallkong"],"Glut+Pfadfinder":["aschenaffe","funkentamarin","blitzmakak"],"Dschungel+Glut":["lavakapuziner","rubinkong","funkentamarin"],"Glut+Wasser":["schwefelmakak","lavakapuziner","aschenaffe"],"Flug+Glut":["blitzmakak","donnergorilla","funkentamarin"],"Nebel+Pfadfinder":["mondmakak","traumtamarin","glimmeraffe"],"Dschungel+Nebel":["sternengibbon","aurakong","traumtamarin"],"Nebel+Wasser":["dunstkapuziner","kristallkong","mondmakak"],"Flug+Nebel":["sternengibbon","dunstkapuziner","aurakong"]};function k0(n,e){let t;if(n.speciesId===e.speciesId)t=[n.speciesId];else{const f=[n.type,e.type].sort().join("+");ua[f]?t=ua[f]:n.type===e.type?(t=fa.filter(u=>jt[u]?.type===n.type&&u!==n.speciesId&&u!==e.speciesId),t.length===0&&(t=[n.speciesId,e.speciesId])):t=[n.speciesId,e.speciesId]}const i=t.filter(f=>jt[f]);let r=i[Math.floor(Math.random()*i.length)]??n.speciesId;if(Math.random()<.15){const f=[n.type,e.type].join(" ");f.includes("Glut")?r=Math.random()<.65?"infernokong":"aschegorilla":f.includes("Wasser")?r="frosttitan":f.includes("Flug")?r="donnerkaiser":f.includes("Nebel")?r="nebelmandrill":r=Math.random()<.5?"infernokong":"moosruecken"}const a=Math.max(3,Math.min(10,Math.round((n.level+e.level)/3))),s=Go(r,a);s.maxHp+=4,s.hp=s.maxHp,s.atk+=1,s.bred=!0;const l=e.moves?.find(f=>!s.moves.some(u=>u.name===f.name));return l&&s.moves.length<3&&(s.moves=[...s.moves,{...l}]),s}function B0(n){for(const e of n)e.hp=e.maxHp}const da=[{id:"classic",name:"Klassik-Kappe",desc:"Rote Trainer-Kappe",price:0,main:14168626,stripe:16316666,visor:10230812,css:"#d83232"},{id:"ocean",name:"Ozean-Kappe",desc:"Frisches Strand-Blau",price:2,main:2658520,stripe:14219519,visor:1463436,css:"#2890d8"},{id:"bamboo",name:"Bambus-Kappe",desc:"Moos-Dorf-Style",price:2,main:3708988,stripe:14218424,visor:2121764,css:"#38983c"},{id:"sakura",name:"Sakura-Kappe",desc:"Hanami-Blütenrosa",price:3,main:15235240,stripe:16773366,visor:11550832,css:"#e878a8"},{id:"night",name:"Nacht-Kappe",desc:"Nebel-Violett & Neon",price:3,main:3024968,stripe:9988344,visor:1578024,css:"#524088"},{id:"inferno",name:"Inferno-Kappe",desc:"Mit kleiner Flamme!",price:4,main:2628638,stripe:16738328,visor:9183248,flame:!0,css:"#ff6818"},{id:"gold",name:"Gold-Krone-Kappe",desc:"Königliche Gold-Kappe",price:5,main:15777832,stripe:16775376,visor:12092432,crown:!0,css:"#f0c028"}],Yl={Pfadfinder:[{level:9,name:"Bananenwurf"},{level:15,name:"Felswurf"}],Dschungel:[{level:9,name:"Bambusstoß"},{level:15,name:"Dornenpeitsche"}],Wasser:[{level:9,name:"Aquaknarre"},{level:15,name:"Springflut"}],Nebel:[{level:9,name:"Nebelschleier"},{level:15,name:"Geisterhauch"}],Glut:[{level:9,name:"Glutpeitsche"},{level:15,name:"Vulkanfaust"}],Flug:[{level:9,name:"Sturzflug"},{level:15,name:"Wirbelflug"}]},Zl={koko:{to:"baumlaeufer",level:12},baumlaeufer:{to:"meistergibbon",level:20},bambusbueffel:{to:"bambuspanda",level:12},bambuspanda:{to:"wurzelgorilla",level:20},welli:{to:"wellenmakak",level:12},wellenmakak:{to:"flutgorilla",level:20},glutmakak:{to:"aschenaffe",level:12},aschenaffe:{to:"magmagorilla",level:20},nebelkapuziner:{to:"schattenaffe",level:12},schattenaffe:{to:"nachtmandrill",level:20},flatterkong:{to:"windgibbon",level:12},windgibbon:{to:"adlerkong",level:20}},$l=6,G0={Pfadfinder:"Hanami-Dorf & Wiesen (West)",Dschungel:"Bambus-Tal & Dschungel (Ost)",Wasser:"Küste & Westmeer",Nebel:"Nebelwälder (nachts)",Glut:"Konga-Vulkan",Flug:"Hügel & Küsten (Ost)"};function H0(n){return Object.keys(ua).filter(e=>e.split("+").includes(n)).map(e=>e.split("+").join(" + "))}function z0(n){const e=[];for(const i of Yl[n.type]??[])if(n.level>=i.level&&!n.moves.some(r=>r.name===i.name)){const r=ca[i.name]??{power:10,type:"Normal"};if(n.moves.length<4)n.moves.push({name:i.name,...r}),e.push(`${n.name} erlernt ${i.name}!`);else{const a=n.moves.map((s,l)=>({m:s,i:l})).filter(s=>!s.m.calmBonus);if(a.length>0){a.sort((l,f)=>l.m.power-f.m.power);const[s]=n.moves.splice(a[0].i,1);n.moves.push({name:i.name,...r}),e.push(`${n.name} erlernt ${i.name} und vergisst ${s.name}!`)}}}const t=Zl[n.speciesId];if(t&&n.level>=t.level){const i=jt[t.to];if(i){const r=n.name;n.speciesId=i.id,n.name=i.name,n.type=i.type,n.ability=i.ability,n.texture=i.texture,n.maxHp+=8,n.hp=Math.min(n.maxHp,n.hp+8),n.atk+=3,e.push(`✨ ${r} entwickelt sich zu ${i.name}!`)}}return e}function V0(n,e){return n.team.length<$l?(n.team.push(e),"team"):(n.box=n.box??[],n.box.push(e),"box")}const W0=[{id:"leckerli",name:"Leckerli",icon:"🍪",desc:"Weckt Vertrauen (+35)",price:2,kind:"treat",trust:35},{id:"festmahl",name:"Festmahl",icon:"🍱",desc:"Weckt großes Vertrauen (+70)",price:5,kind:"treat",trust:70},{id:"beerenbuendel",name:"Beeren-Bündel",icon:"🍓",desc:"3 Waldbeeren für den Kampf",price:2,kind:"bundle",berries:3},{id:"heilbanane",name:"Heil-Banane",icon:"🍌",desc:"Heilt 25 KP im Kampf",price:3,kind:"heal",healAmount:25}],X0={Normal:"#8a8a78",Glut:"#e05828",Wasser:"#3890e0",Dschungel:"#3aa03a",Nebel:"#8858d8",Flug:"#58a8e8",Herz:"#f068a8",Pfadfinder:"#b08848"},Jl={Wasser:{Glut:2,Dschungel:.5},Glut:{Dschungel:2,Wasser:.5},Dschungel:{Wasser:2,Glut:.5},Flug:{Dschungel:2},Nebel:{Pfadfinder:2,Wasser:.5},Pfadfinder:{Nebel:.5}};function Ho(n){return n?n.includes("·")?n.split("·")[1].trim():n:"Normal"}function K0(n,e,t,{rng:i=Math.random(),crit:r=!1,weatherMult:a=1}={}){const s=Ql(n.type,t.type);let l=Math.max(2,Math.round((n.power+e.atk*.6)*(.85+i*.3)));return s>1&&(l=Math.round(l*1.6)),s<1&&(l=Math.max(1,Math.round(l*.6))),r&&(l=Math.round(l*1.5)),a>1&&(l=Math.round(l*a)),{dmg:l,eff:s}}function Ql(n,e){return Jl[n]?.[Ho(e)]??1}function q0(n,e,t=!1){return t||e?.legendary?e.hp/e.maxHp<=.5?Math.round(n*.5):0:n}function Y0(n){return Math.max(0,Math.min(100,n))}function Z0(n){for(const[e,t]of Object.entries(jl()))t instanceof Set&&!(n[e]instanceof Set)&&(n[e]=Array.isArray(n[e])?new Set(n[e]):new Set(t));return n.kongballs!==void 0&&(n.leckerlis=(n.leckerlis??0)+n.kongballs,delete n.kongballs),n.superBalls!==void 0&&(n.festmahle=(n.festmahle??0)+n.superBalls,delete n.superBalls),n}function $0(n,e){if(n.tablets??=new Set,n.tablets.has(e.id))return{status:"already",text:e.decodedText};const t=n.heartSigns??0,i=e.cost??2;return t<i?{status:"locked",needed:i,have:t}:(n.tablets.add(e.id),{status:"unlocked",text:e.decodedText})}function J0(n=.35){return n>=.78||n<.22}function Q0(n=[],e,t){return n.some(i=>e&&Ho(i.type)===e||t&&i.ability===t)}function jl(){return{team:[Go("koko",5)],bananas:8,berries:0,heartSigns:0,leckerlis:12,festmahle:0,healBananas:0,box:[],favorites:new Set,dexSeen:new Set(["koko"]),dexCaught:new Set(["koko"]),ownedCaps:new Set(["classic"]),equippedCap:"classic",fibers:new Set,sunShards:new Set,storyEnding:null,tablets:new Set,collectedBerries:new Set,tamedMapMonkeys:new Set,talkedNpcs:new Set,defeatedBosses:new Set,completedQuests:new Set,visitedTowns:new Set(["start-dorf"]),clearedBlockades:new Set,hasLaundry:!1,laundryDelivered:!1,hasBackpack:!1,hasBoat:!1,profQuestStarted:!1,caughtProfMonkey:!1,profMonkeyFollowing:!1,profMonkeyReturned:!1,dayCount:1,timeOfDay:.35,weather:"sonne",breeds:0,achievements:new Set,visitedGlades:new Set,seenTutorials:new Set,tutorialsSkipped:!1,lastHutSpawnDay:1,introSeen:!1,settings:{pixelRatio:1.5,shadows:!0,particles:!0,joySize:1,joySens:1,volume:.6,muted:!1}}}const ec={},tc=[],nc=[],ic=[],rc=[],ac=[],sc=[],oc=[],lc=[],cc=[],fc=[],uc={tiles:ec,props:tc,removedProps:nc,buildings:ic,removedBuildings:rc,monkeys:ac,removedMonkeys:sc,npcs:oc,removedNpcs:lc,chests:cc,removedChests:fc};function zo(n){const e=n&&typeof n=="object"?n:{};return{version:1,tiles:e.tiles&&typeof e.tiles=="object"?{...e.tiles}:{},props:Array.isArray(e.props)?[...e.props]:[],removedProps:Array.isArray(e.removedProps)?[...e.removedProps]:[],buildings:Array.isArray(e.buildings)?[...e.buildings]:[],removedBuildings:Array.isArray(e.removedBuildings)?[...e.removedBuildings]:[],monkeys:Array.isArray(e.monkeys)?[...e.monkeys]:[],removedMonkeys:Array.isArray(e.removedMonkeys)?[...e.removedMonkeys]:[],npcs:Array.isArray(e.npcs)?[...e.npcs]:[],removedNpcs:Array.isArray(e.removedNpcs)?[...e.removedNpcs]:[],chests:Array.isArray(e.chests)?[...e.chests]:[],removedChests:Array.isArray(e.removedChests)?[...e.removedChests]:[]}}let Ot=zo(uc);function j0(){return Ot}function em(n){Ot=zo(n)}const Vo=1e3,Wo=1e3,tm=.65,Ze={WATER:0,SAND:1,GRASS:2,TALL_GRASS:3,PATH:4,WOOD_BRIDGE:5,ROCK:6,LAVA:7,TREE_OAK:8,PALM:9,BAMBOO:10,FLOWER:11,LANTERN:12,SHRINE_FLOOR:13,BUSH:14,SHRUB:15,TREE_JUNGLE:16,TREE_PINE:17,COBBLE:18,TREE_FRUIT:19,FENCE:20,FARM_WHEAT:21,FARM_BERRY:22,FEST_POLE:23,SNOW:24,SAKURA:25,TORCH:26},Us=new Set([Ze.WATER,Ze.LAVA,Ze.TREE_OAK,Ze.PALM,Ze.BAMBOO,Ze.BUSH,Ze.TREE_JUNGLE,Ze.TREE_PINE,Ze.TREE_FRUIT,Ze.SAKURA,Ze.FENCE,Ze.FEST_POLE]);function Ri(n,e){let t=n*374761393+e*668265263^1542469173;return t=(t^t>>13)*1274126177,((t^t>>16)>>>0)/4294967296}function dc(n,e,t){const i=n/t,r=e/t,a=Math.floor(i),s=Math.floor(r),l=i-a,f=r-s,u=l*l*(3-2*l),d=f*f*(3-2*f),p=Ri(a,s),h=Ri(a+1,s),g=Ri(a,s+1),M=Ri(a+1,s+1);return p+(h-p)*u+(g-p)*d+(p-h-g+M)*u*d}const Xo=[{id:"start-dorf",name:"Hanami-Dorf",cx:500,cz:845,r:28,elev:1,floor:Ze.GRASS,spawnX:500,spawnZ:848},{id:"bambus-dorf",name:"Moos-Dorf (Mori-Mura)",cx:644,cz:836,r:22,elev:1,floor:Ze.GRASS,spawnX:644,spawnZ:838},{id:"wiesen-stadt",name:"Wiesen-Stadt",cx:391,cz:822,r:24,elev:1,floor:Ze.GRASS,spawnX:391,spawnZ:824},{id:"alpen-huette",name:"Konga-Alpen",cx:408,cz:726,r:24,elev:3,floor:Ze.SNOW,spawnX:408,spawnZ:728},{id:"konga-vulkan",name:"Konga-Vulkan",cx:555,cz:822,r:20,elev:2,floor:Ze.ROCK,spawnX:555,spawnZ:824},{id:"west-hafen",name:"West-Hafen (Werft)",cx:304,cz:766,r:24,elev:1,floor:Ze.COBBLE,spawnX:304,spawnZ:766},{id:"korallen-stadt",name:"Korallen-Stadt",cx:222,cz:766,r:22,elev:1,floor:Ze.SAND,spawnX:222,spawnZ:766},{id:"sumpf-lager",name:"Glühwürmchen-Sumpf",cx:350,cz:868,r:22,elev:1,floor:Ze.GRASS,spawnX:350,spawnZ:870},{id:"zentrum-stadt",name:"Zentrum-Stadt",cx:495,cz:740,r:24,elev:1,floor:Ze.COBBLE,spawnX:495,spawnZ:742},{id:"ost-ruinen",name:"Ost-Ruinen",cx:650,cz:740,r:22,elev:2,floor:Ze.SHRINE_FLOOR,spawnX:650,spawnZ:742},{id:"frost-pass",name:"Frost-Pass",cx:418,cz:680,r:22,elev:3,floor:Ze.SNOW,spawnX:418,spawnZ:682},{id:"vulkan-krater",name:"Vulkan-Krater",cx:555,cz:785,r:22,elev:3,floor:Ze.ROCK,spawnX:555,spawnZ:788}],Ko=[{id:"lab",name:"Aethel-Labor",style:"edo",x1:512,z1:832,x2:517,z2:836,doorX:514,doorZ:836,exitSpawnX:514,exitSpawnZ:838},{id:"house",name:"Omas Haus",style:"edo",x1:520,z1:829,x2:525,z2:833,doorX:522,doorZ:833,exitSpawnX:522,exitSpawnZ:835},{id:"haus-nishi",name:"Wohnhaus Nishi",style:"edo",x1:528,z1:832,x2:533,z2:836,doorX:530,doorZ:836,exitSpawnX:530,exitSpawnZ:838},{id:"haus-hidamari",name:"Wohnhaus Hidamari",style:"edo",x1:512,z1:843,x2:517,z2:847,doorX:514,doorZ:847,exitSpawnX:514,exitSpawnZ:849},{id:"shop-ramen",name:"Ramen-Stube",style:"edo-shop",x1:520,z1:843,x2:525,z2:847,doorX:522,doorZ:847,exitSpawnX:522,exitSpawnZ:849},{id:"shop-obst",name:"Obstladen Yao",style:"edo-shop",x1:528,z1:843,x2:533,z2:847,doorX:530,doorZ:847,exitSpawnX:530,exitSpawnZ:849},{id:"bambus-aeltester",name:"Ältesten-Haus",style:"bamboo",x1:625,z1:819,x2:630,z2:823,doorX:627,doorZ:823,exitSpawnX:627,exitSpawnZ:825},{id:"bambus-heiler",name:"Heil-Hütte",style:"bamboo",x1:641,z1:817,x2:646,z2:821,doorX:643,doorZ:821,exitSpawnX:643,exitSpawnZ:823},{id:"bambus-werkstatt",name:"Bambus-Werkstatt",style:"bamboo",x1:631,z1:849,x2:636,z2:853,doorX:633,doorZ:853,exitSpawnX:633,exitSpawnZ:855},{id:"bambus-teehaus",name:"Teehaus am Wasserfall",style:"bamboo",x1:653,z1:847,x2:658,z2:851,doorX:655,doorZ:851,exitSpawnX:655,exitSpawnZ:853},{id:"bambus-gasthaus",name:"Stelzen-Gasthaus",style:"bamboo",x1:623,z1:833,x2:628,z2:837,doorX:625,doorZ:837,exitSpawnX:625,exitSpawnZ:839},{id:"wiesen-rathaus",name:"Rathaus & Heilstube",style:"stilt",x1:386,z1:806,x2:393,z2:810,doorX:389,doorZ:810,exitSpawnX:389,exitSpawnZ:812},{id:"wiesen-saatgut",name:"Saatgut-Laden",style:"edo-shop",x1:372,z1:816,x2:377,z2:820,doorX:374,doorZ:820,exitSpawnX:374,exitSpawnZ:822},{id:"wiesen-bauernhof",name:"Bauernhof-Haus",style:"stilt",x1:402,z1:816,x2:407,z2:820,doorX:404,doorZ:820,exitSpawnX:404,exitSpawnZ:822},{id:"wiesen-scheune",name:"Scheunen-Wohnhaus",style:"edo",x1:386,z1:832,x2:391,z2:836,doorX:388,doorZ:836,exitSpawnX:388,exitSpawnZ:838},{id:"alpen-huette",name:"Alpen-Hütte",style:"stilt",x1:394,z1:720,x2:400,z2:724,doorX:397,doorZ:724,exitSpawnX:397,exitSpawnZ:726},{id:"alpen-stadel",name:"Gipfel-Stadel",style:"cliff",x1:404,z1:720,x2:409,z2:724,doorX:406,doorZ:724,exitSpawnX:406,exitSpawnZ:726},{id:"werft-halle",name:"Bootswerft Goro",style:"harbor",x1:298,z1:756,x2:305,z2:760,doorX:301,doorZ:760,exitSpawnX:301,exitSpawnZ:762},{id:"werft-taverne",name:"Seemanns-Taverne",style:"harbor",x1:312,z1:756,x2:318,z2:760,doorX:315,doorZ:760,exitSpawnX:315,exitSpawnZ:762},{id:"korallen-rathaus",name:"Hafenamt Korallen-Stadt",style:"harbor",x1:216,z1:752,x2:223,z2:756,doorX:219,doorZ:756,exitSpawnX:219,exitSpawnZ:758},{id:"korallen-basar",name:"Korallen-Basar",style:"edo-shop",x1:204,z1:760,x2:209,z2:764,doorX:206,doorZ:764,exitSpawnX:206,exitSpawnZ:766}],qo=[{id:"bambus-grotte",name:"Bambus-Grotte",x:678,z:802,exitSpawnX:678,exitSpawnZ:805,color:5824656}],hc=[{kind:"fountain",x:500,z:845},{kind:"playground",x:486,z:845},{kind:"market",x:506,z:836,color:3901142},{kind:"laundry",x:526.5,z:834,scaleX:.62},{kind:"basket",x:527,z:835},{kind:"torii",x:500,z:826},{kind:"torii",x:500,z:823},{kind:"torii",x:500,z:820},{kind:"torii",x:500,z:817},{kind:"torii",x:500,z:814},{kind:"torii",x:500,z:811},{kind:"torii",x:500,z:808},{kind:"torii",x:500,z:805},{kind:"torii",x:500,z:802},{kind:"torii",x:500,z:799},{kind:"torii",x:500,z:796},{kind:"torii",x:500,z:793},{kind:"monkey_hut",x:551,z:836},{kind:"monkey_hut",x:568,z:836},{kind:"treehouse",x:569,z:854},{kind:"monkey_hut",x:550,z:855},{kind:"elder_tree",x:644,z:836},{kind:"waterfall",x:660,z:827},{kind:"koi_pond",x:653,z:836},{kind:"market",x:656,z:837},{kind:"laundry",x:627,z:823},{kind:"torii",x:667,z:819},{kind:"festival",x:391,z:822},{kind:"market",x:380,z:822},{kind:"market",x:401,z:822},{kind:"camp",x:430,z:782},{kind:"camp",x:414,z:726},{kind:"torii",x:411,z:713},{kind:"lighthouse",x:284,z:748},{kind:"market",x:290,z:774},{kind:"market",x:310,z:774},{kind:"boat",id:"boat-west-hafen",x:274,z:766,targetX:236,targetZ:766,townId:"korallen-stadt"},{kind:"festival",x:222,z:766},{kind:"market",x:212,z:770},{kind:"boat",id:"boat-korallen",x:246,z:766,targetX:281,targetZ:766,townId:"west-hafen"}],pc=[{id:"blk-frost-pass",questId:"q14-sonnensplitter",kind:"guard",x:418,z:692,halfW:2,clearMsg:"Die 3 Sonnen-Splitter schmelzen das ewige Eis! Der Weg zum Frost-Pass ist frei!",blockedMsg:["Pass-Wache: „Halt! Das ewige Eis versperrt den Frost-Pass. Erst wenn du alle 3 Sonnen-Splitter aus Sumpf, Zentrum-Stadt und Ost-Ruinen besitzt, schmilzt das Tor!“"]},{id:"blk-waldweg",questId:"q3-blauer-affe",kind:"guard",x:500,z:828,halfW:2,clearMsg:"Pfadfinder-Wache Ben tritt zur Seite! Der Torii-Waldweg zum Nordstrand ist jetzt frei!",blockedMsg:["Pfadfinder-Wache Ben: „Halt! Sprich zuerst mit Prof. Aethel am Brunnen, bevor du durch die 12 Toris zum Nordstrand gehst!“"]},{id:"blk-bambus",questId:"q4-nordstrand",kind:"guard",orient:"z",x:576,z:845,halfW:1,clearMsg:"Der Waldwächter nickt dir zu! „Welli kennt Rens Geruch – der Pfad ins Bambus-Tal ist frei!“",blockedMsg:["Waldwächter: „Halt! Welli schnuppert Richtung Norden – kläre zuerst, was es mit Rens Lager am Nordstrand auf sich hat!“"]},{id:"blk-kueste",questId:"q8-ernte-raeuber",kind:"guard",orient:"z",x:345,z:795,halfW:2,clearMsg:"Der Hafen-Wächter tippt an die Stirn: „Rens Passierschein! Die Küstenstraße zum West-Hafen ist frei!“",blockedMsg:["Hafen-Wächter: „Halt! Ohne Passierschein kommt hier niemand zur Werft durch. Der Ernte-Räuber-Kong blockiert seit Tagen alles – sprich mit Bürgermeisterin Kaede in Wiesen-Stadt!“"]},{id:"blk-wiesen",questId:"q6-bambus-grotte",kind:"guard",orient:"z",x:478,z:849,halfW:1,clearMsg:"Farm-Aufseher Matsuda winkt dich durch! Der Westweg zu den Sonnen-Farmen und nach Wiesen-Stadt ist jetzt frei!",blockedMsg:["Farm-Aufseher Matsuda: „Halt! Auf den Sonnen-Farmen im Westen treibt ein wilder Räuber-Kong sein Unwesen. Besiege zuerst den Bambus-Wächter in der Bambus-Grotte!“"]}];function nm(n,e,t){for(const i of pc){if(t?.completedQuests?.has(i.questId))continue;const r=i.halfW??1;if(Math.abs(n-i.x)<=r&&Math.abs(e-i.z)<=1||i.altX!==void 0&&Math.abs(n-i.altX)<=r&&Math.abs(e-i.altZ)<=1)return i}return null}function ns(){const n=new Set(Ot.removedBuildings);return[...Ko.filter(e=>!n.has(e.id)),...Ot.buildings]}function Yo(){const n=new Set(Ot.removedProps);return[...hc.filter(e=>!n.has(`${e.kind}:${e.x},${e.z}`)),...Ot.props]}function mc(n,e){for(const t of ns())if(n>=t.x1&&n<=t.x2&&e>=t.z1&&e<=t.z2)return!(n===t.doorX&&e===t.doorZ);for(const t of Yo())if(t.kind==="fountain"||t.kind==="lighthouse"||t.kind==="festival"||t.kind==="waterfall"){if(Math.abs(n-t.x)<=1&&Math.abs(e-t.z)<=1)return!0}else if(t.kind==="playground"){if(n>=t.x-1&&n<=t.x+1&&Math.abs(e-t.z)<=1)return!0}else if(t.kind==="market"){if(Math.abs(n-t.x)<=1&&e===t.z)return!0}else if(t.kind==="laundry"){if(Math.abs(n-t.x)<=1&&e===t.z)return!0}else if(t.kind==="basket"){if(n===t.x&&e===t.z)return!0}else if(t.kind==="koi_pond"){if(Math.abs(n-t.x)<=1&&Math.abs(e-t.z)<=1)return!0}else if(t.kind==="torii"){if(Math.abs(n-t.x)===1&&e===t.z)return!0}else if((t.kind==="camp"||t.kind==="monkey_hut"||t.kind==="treehouse")&&Math.abs(n-t.x)<=1&&Math.abs(e-t.z)<=1)return!0;for(const t of qo)if(Math.abs(n-t.x)<=2&&(e===t.z||e===t.z-1))return!(n===t.x&&e===t.z);return!1}function im(){const n=[{id:"prof-blau-affe",speciesId:"welli",level:4,wild:!0,name:"Blauer Affe",texture:"monkey-aqua",x:562,z:845},{id:"feld-affe-1",speciesId:"kokonga",level:3,wild:!0,name:"Kokonga",texture:"monkey-brown",x:552,z:842},{id:"feld-affe-2",speciesId:"blattling",level:4,wild:!0,name:"Blattling",texture:"monkey-leaf",x:557,z:837},{id:"feld-affe-3",speciesId:"beerenmakak",level:3,wild:!0,name:"Beerenmakak",texture:"monkey-berry",x:566,z:841},{id:"feld-affe-4",speciesId:"strohkong",level:4,wild:!0,name:"Strohhut-Kong",texture:"monkey-sand",x:555,z:851},{id:"feld-affe-5",speciesId:"trommelaffe",level:5,wild:!0,name:"Trommelaffe",texture:"monkey-gold",x:565,z:850},{id:"wiese-welli",speciesId:"welli",level:4,wild:!0,name:"Welli",texture:"monkey-aqua",x:498,z:774},{id:"strand-flatter",speciesId:"flatterkong",level:5,wild:!0,name:"Flatterkong",texture:"monkey-sky",x:512,z:777},{id:"bambus-affe-1",speciesId:"blattling",level:5,wild:!0,name:"Blattling",texture:"monkey-leaf",x:590,z:838},{id:"bambus-affe-2",speciesId:"kokonga",level:6,wild:!0,name:"Kokonga",texture:"monkey-brown",x:606,z:852},{id:"bambus-affe-3",speciesId:"beerenmakak",level:7,wild:!0,name:"Beerenmakak",texture:"monkey-berry",x:610,z:836},{id:"bambus-affe-4",speciesId:"blattling",level:7,wild:!0,name:"Blattling",texture:"monkey-leaf",x:658,z:845},{id:"wiesen-strohkong",speciesId:"strohkong",level:7,wild:!0,name:"Strohhut-Kong",texture:"monkey-sand",x:405,z:785},{id:"wiesen-beerenmakak",speciesId:"beerenmakak",level:8,wild:!0,name:"Beerenmakak",texture:"monkey-berry",x:420,z:775},{id:"wiesen-trommelaffe",speciesId:"trommelaffe",level:9,wild:!0,name:"Trommelaffe",texture:"monkey-gold",x:442,z:792},{id:"boss-golem",speciesId:"basaltpavian",level:21,wild:!0,bossId:"boss-golem",name:"Antiker Golem-Kong",texture:"monkey-stone",x:654,z:736},{id:"boss-schatten-kong",speciesId:"infernokong",level:28,wild:!0,bossId:"boss-schatten-kong",name:"Schatten-Kong",texture:"legend-inferno",x:555,z:780},{id:"sumpf-wild-1",speciesId:"schattenaffe",level:14,wild:!0,name:"Sumpf-Schattenaffe",texture:"monkey-shadow",x:356,z:866},{id:"ruinen-wild-1",speciesId:"trommelaffe",level:19,wild:!0,name:"Ruinen-Trommelaffe",texture:"monkey-gold",x:644,z:736},{id:"frost-wild-1",speciesId:"eiswellenaffe",level:22,wild:!0,name:"Frost-Eisaffe",texture:"monkey-ice",x:412,z:676},{id:"boss-ernte",speciesId:"huegelpavian",level:10,wild:!0,bossId:"boss-ernte",name:"Ernte-Räuber-Kong",texture:"monkey-stone",x:430,z:785},{id:"wild-infernokong",speciesId:"infernokong",level:12,wild:!0,name:"Infernokong",texture:"legend-inferno",x:376,z:774},{id:"alpen-eiswellenaffe",speciesId:"eiswellenaffe",level:10,wild:!0,name:"Eiswellenaffe",texture:"monkey-ice",x:432,z:734},{id:"alpen-brisenaffe",speciesId:"brisenaffe",level:10,wild:!0,name:"Brisenaffe",texture:"monkey-ice",x:386,z:706},{id:"alpen-adlerkong",speciesId:"adlerkong",level:11,wild:!0,name:"Adlerkong",texture:"monkey-gold",x:436,z:702},{id:"wild-frosttitan",speciesId:"frosttitan",level:13,wild:!0,name:"Frosttitan-Kong",texture:"legend-ice",x:411,z:690},{id:"vulkan-aschenaffe",speciesId:"aschenaffe",level:11,wild:!0,name:"Aschenaffe",texture:"monkey-ember",x:543,z:812},{id:"vulkan-magmagorilla",speciesId:"magmagorilla",level:12,wild:!0,name:"Magmagorilla",texture:"monkey-magma",x:567,z:810},{id:"vulkan-lavakapuziner",speciesId:"lavakapuziner",level:12,wild:!0,name:"Lavakapuziner",texture:"monkey-magma",x:566,z:788},{id:"wild-aschegorilla",speciesId:"aschegorilla",level:14,wild:!0,name:"Aschekronen-Gorilla",texture:"legend-ember",x:555,z:806},{id:"raid-affe-1",speciesId:"dornenmakak",level:10,wild:!0,wander:!0,name:"Plünderer-Makak",texture:"monkey-leaf",x:296,z:768},{id:"raid-affe-2",speciesId:"huegelpavian",level:11,wild:!0,wander:!0,name:"Plünderer-Pavian",texture:"monkey-stone",x:306,z:770},{id:"raid-affe-3",speciesId:"schwalbenmakak",level:11,wild:!0,wander:!0,name:"Plünderer-Flieger",texture:"monkey-storm",x:316,z:766},{id:"raid-anfuehrer",speciesId:"urwaldorang",level:12,wild:!0,wander:!0,name:"Plünderer-Boss Orang",texture:"monkey-copper",x:304,z:763},{id:"korallen-affe-1",speciesId:"korallenaffe",level:11,wild:!0,name:"Korallenaffe",texture:"monkey-coral",x:204,z:778},{id:"korallen-affe-2",speciesId:"muschelkong",level:12,wild:!0,name:"Muschelkong",texture:"monkey-coral",x:228,z:780}],e=[{id:"aeltester",name:"Prof. Aethel",style:"elder",x:498,z:847,wander:!1,heals:!0,dialog:["Prof. Aethel: „Hilfe! Mein blauer Affe ist in den Wald östlich des Dorfes entwischt! Im Osten führt ein zwei Felder breiter Weg auf eine Wiese.“","Prof. Aethel: „Sammle dort zuerst Beeren von den Beerenbüschen und biete sie ihm im Kampf an – kraule ihn, bis er dir vertraut! Ich habe dein Team geheilt.“"]},{id:"oma-yuki",name:"Oma Yuki",style:"grandma",x:526,z:835,rotationY:Math.PI,wander:!1,act:"wash",heals:!0,dialog:["Oma Yuki: „Ach, da bist du ja! Deine frische Wäsche hängt noch an der Leine in der Gasse zwischen den Häusern.“","Oma Yuki: „Sprich mich an, dann nehme ich sie ab und lege sie in den Korb – und danach bring ich dich ins Haus auf die Couch!“"]},{id:"opa-hideo",name:"Opa Hideo",style:"opa",x:502,z:842,ride:"bicycle",wander:!1,route:[[502,842],[502,848],[498,848],[498,842]],dialog:["Opa Hideo: „Ho ho! Gut, dass du vorbeischaust – hier ist dein eigener Wander-Rucksack für dein Abenteuer!“","Opa Hideo: „Jetzt kannst du Beeren und Schätze bequem verstauen. Rischa, rischa!“"]},{id:"hanami-kind",name:"Kleiner Kenji",style:"scout",x:488,z:848,wander:!1,dialog:["Kleiner Kenji: „Der Spielplatz gleich neben den Blumenbeeten ist super! Und im Osten führt ein Weg auf die Affen-Wiese!“"]},{id:"wald-momo",name:"Sammlerin Momo",style:"gardener",x:504,z:783,wander:!1,heals:!0,dialog:["Sammlerin Momo: „Ren? Dein Bruder lag drei Nächte lang in seinem Treibholz-Lager hier am Strand – und dein blauer Welli hat ihn die ganze Zeit gesucht!“","Sammlerin Momo: „Heute früh war Ren weg. Nur seine Truhe ist noch da, gleich hier östlich am Dünensaum. Öffne sie – vielleicht enthält sie Rens Karte!“"]},{id:"bambus-kaito",name:"Waldläufer Kaito",style:"scout",x:581,z:843,wander:!1,dialog:["Waldläufer Kaito: „Willkommen im Bambus-Tal! Dein Bruder Ren ist vor zwei Tagen diesen Pfad entlang nach Moos-Dorf gelaufen.“","Waldläufer Kaito: „Folge den Fackeln nach Osten – dort triffst du unseren Dorfältesten!“"]},{id:"bambus-dorf-aeltester",name:"Bambus-Ältester",style:"elder",x:644,z:835,wander:!1,heals:!0,dialog:["Bambus-Ältester (auf der Baumkrone): „Willkommen hoch oben auf unserem Weltenbaum! Dein Team habe ich mit Bambus-Tee geheilt.“","Bambus-Ältester: „Ren ist vor zwei Tagen hier vorbeigekommen. Doch oben auf dem Plateau im Osten tobt ein wilder Bambus-Wächter in der Grotte!“"]},{id:"bambus-zuhoerer-1",name:"Dorfbewohnerin Saki",style:"weaver",x:643,z:837,rotationY:Math.PI,wander:!1,dialog:["Dorfbewohnerin Saki: „Psst, der Älteste hält gerade eine wichtige Ansage über die Schatten im Norden!“"]},{id:"bambus-zuhoerer-2",name:"Bambus-Sammler Taro",style:"gardener",x:644,z:837,rotationY:Math.PI,wander:!1,dialog:["Bambus-Sammler Taro: „Von hier oben in der Krone sieht man das ganze Moos-Dorf und seine Seen!“"]},{id:"bambus-zuhoerer-3",name:"Wächterin Rin",style:"scout",x:645,z:837,rotationY:Math.PI,wander:!1,dialog:["Wächterin Rin: „Wir passen auf das Dorf auf, während du zum Grotten-Plateau im Osten gehst.“"]},{id:"bambus-daichi",name:"Angler Daichi",style:"fisher",x:656,z:829,rotationY:Math.PI/2,wander:!1,dialog:["Angler Daichi: „Der Wasserfall speist alle unsere Dorfseen mit frischem Bergwasser! Manchmal schwimmen sogar Welli vorbei.“"]},{id:"bambus-kiko",name:"Marktfrau Kiko",style:"merchant",x:656,z:839,wander:!1,heals:!0,dialog:["Marktfrau Kiko: „Frischer Fisch und Bambus-Snacks direkt am See! Ich habe dein Team gestärkt.“"]},{id:"hanami-klamotten",name:"Modeschöpferin Mira",style:"merchant",x:506,z:838,wander:!1,dialog:["Modeschöpferin Mira: „Willkommen in meinem Kappen-Shop! Schau dir meine neuesten Trainer-Kappen an!“"]},{id:"wiesen-aufseher",name:"Farm-Aufseher Matsuda",style:"scout",x:477,z:848,wander:!1,dialog:["Farm-Aufseher Matsuda: „Willkommen auf der Weststraße! Die Sonnen-Farmen und Wiesen-Stadt liegen direkt vor dir.“","Farm-Aufseher Matsuda: „Pass aber auf: Nördlich der Farmen treibt ein riesiger Ernte-Räuber-Kong sein Unwesen – er blockiert sogar die Küstenstraße zum West-Hafen!“"]},{id:"wiesen-haendlerin",name:"Markt-Händlerin Hana",style:"merchant",x:380,z:824,wander:!1,heals:!0,dialog:["Markt-Händlerin Hana: „Frische Sonnen-Beeren und Kräuter vom Marktplatz! Dein Team ist wieder topfit!“"]},{id:"wiesen-buergermeisterin",name:"Bürgermeisterin Kaede",style:"weaver",x:390,z:812,wander:!1,heals:!0,dialog:["Bürgermeisterin Kaede: „Endlich Hilfe! Dein Bruder Ren war hier – verletzt, aber voller Eifer. Er kaufte Vorräte für seine Reise zum West-Hafen, um mit einem Boot hinauszusegeln.“","Bürgermeisterin Kaede: „Doch der Ernte-Räuber-Kong versperrt die Küstenstraße! Vertreib ihn aus der wilden Nordwiese (nördlich der Farmen), dann gebe ich dir Rens Notiz mit seinem Passierschein.“"]},{id:"alpen-heidi",name:"Bergführerin Heidi",style:"scout",x:411,z:734,wander:!1,heals:!0,dialog:["Bergführerin Heidi: „Willkommen in den Konga-Alpen! Hier oben weht eine frische Bergbrise – ich habe dein Team geheilt.“","Bergführerin Heidi: „Ganz oben auf dem Schneegipfel wacht der legendäre Frosttitan-Kong!“"]},{id:"alpen-hans",name:"Jodler Hans",style:"gardener",x:416,z:726,wander:!1,dialog:["Jodler Hans: „Hollaröhdulliöh! Die Alpen-Hütte und der klare Bergsee sind der schönste Platz auf ganz Konga Kao!“"]},{id:"vulkan-kenta",name:"Vulkan-Forscher Dr. Kenta",style:"elder",x:553,z:824,wander:!1,heals:!0,dialog:["Dr. Kenta: „Vorsicht, hier brodelt der große Konga-Vulkan mitten auf der Insel! Dein Team habe ich gestärkt.“","Dr. Kenta: „Oben am Kraterrand wartet der legendäre Aschekronen-Gorilla!“"]},{id:"sumpf-heilerin",name:"Sumpf-Heilerin Mira",style:"scout",x:348,z:868,wander:!1,heals:!0,dialog:["Mira: „Willkommen im Glühwürmchen-Sumpf! Ich habe dein Team geheilt.“","Mira: „Man munkelt, ein alter Kolonist sammelt die Kronenfasern im Auftrag der Schifffahrtskompanie...“"]},{id:"kolonist-vane",name:"Kolonist Vane",style:"elder",x:499,z:742,wander:!1,dialog:["Kolonist Vane: „Haha! Du hast schon so viele Kronenfasern gefunden? Perfekt – die Schifffahrtskompanie zahlt ein Vermögen für die Kraft des Urwaldriesen!“","Kolonist Vane: „Warte nur, bis wir alle 8 Fasern vereinen – niemand kann uns aufhalten!“"]},{id:"zentrum-meister",name:"Zentrum-Meister Takeshi",style:"elder",x:493,z:742,wander:!1,heals:!0,dialog:["Meister Takeshi: „Willkommen in Zentrum-Stadt! Ich habe dein Team geheilt.“","Meister Takeshi: „Kolonist Vane will die Kronenfasern missbrauchen! Such die 3 Sonnen-Splitter im Sumpf, hier und in den Ost-Ruinen!“"]},{id:"ruinen-hana",name:"Archäologin Dr. Hana",style:"scout",x:648,z:740,wander:!1,heals:!0,dialog:["Dr. Hana: „Die Ost-Ruinen bergen uraltes Wissen! Dein Team ist geheilt.“","Dr. Hana: „Besiege den Antiken Golem-Kong dort drüben, um den dritten Sonnen-Splitter zu sichern!“"]},{id:"frost-kommandant",name:"Gipfel-Kommandant",style:"scout",x:416,z:680,wander:!1,heals:!0,dialog:["Gipfel-Kommandant: „Starke Leistung bis zum Frost-Pass! Dein Team ist wieder fit.“","Gipfel-Kommandant: „Ren ist weiter zum Vulkan-Krater gezogen. Mach dich bereit für Schatten-Kong!“"]},{id:"krater-ren",name:"Ren (Krater-Vorposten)",style:"scout",x:553,z:788,wander:!1,heals:!0,dialog:["Ren: „Endlich bist du da! Ich habe dein Team ein letztes Mal geheilt!“","Ren: „Schatten-Kong wartet direkt vor uns. Wenn du ihn besiegst, musst du über das Schicksal der 8 Kronenfasern entscheiden!“"]},{id:"werft-besitzer",name:"Werft-Besitzer Goro",style:"fisher",x:294,z:766,wander:!1,heals:!0,dialog:["Werft-Besitzer Goro: „Hilfe!! Wilde Plünderer-Affen überfallen unser Dorf und greifen alle Bewohner an!“","Werft-Besitzer Goro: „Dein Bruder Ren? Er segelte mit unserem letzten Boot los, kurz bevor die Plünderer kamen! Besiege alle 4 – dann schenke ich dir mein bestes Segelboot am Steg, damit du ihm folgst!“"]},{id:"werft-bewohner-1",name:"Bewohnerin Hana",style:"weaver",x:318,z:768,wander:!1,dialog:["Bewohnerin Hana: „Aaaah! Diese wilden Affen umzingeln unsere Häuser! Bitte vertreib sie!“"]},{id:"werft-bewohner-2",name:"Matrose Kaito",style:"scout",x:308,z:772,wander:!1,dialog:["Matrose Kaito: „Wir können nicht aufs Meer raus, solange die Plünderer-Affen die Werft angreifen!“"]},{id:"korallen-sora",name:"Hafenmeisterin Sora",style:"merchant",x:220,z:759,wander:!1,heals:!0,dialog:["Hafenmeisterin Sora: „Willkommen in Korallen-Stadt! Du bist also mit Goros geschenktem Segelboot über das Westmeer gekommen… warte – dieser Rucksack! Du suchst Ren!“","Hafenmeisterin Sora: „Gute Nachricht, Kind: Ren lebte! Er strandete verletzt bei uns, aber unsere Heiler haben ihn wieder auf die Beine gebracht. Er ist jeden Morgen am Hafenamt – such einfach die ganze Stadt ab!“","Hafenmeisterin Sora: „Und wenn ihr beide wieder zusammen seid: Oben in den Konga-Alpen und am Konga-Vulkan sollen legendäre Kong lauern. Ren schwärmt schon davon…“"]}],t=[{id:"cat-1",kind:"cat",x:497,z:843},{id:"chick-1",kind:"chicken",x:503,z:847}],i=[{id:"berry-1",kind:"berry_bush",x:548,z:840,amount:3,dialog:["Du pflückst 3 frische Waldbeeren vom Beerenbusch!"]},{id:"berry-2",kind:"berry_bush",x:554,z:834,amount:3,dialog:["Du pflückst 3 frische Waldbeeren vom Beerenbusch!"]},{id:"berry-3",kind:"berry_bush",x:562,z:835,amount:3,dialog:["Du pflückst 3 frische Waldbeeren vom Beerenbusch!"]},{id:"berry-4",kind:"berry_bush",x:572,z:842,amount:3,dialog:["Du pflückst 3 frische Waldbeeren vom Beerenbusch!"]},{id:"berry-5",kind:"berry_bush",x:564,z:855,amount:3,dialog:["Du pflückst 3 frische Waldbeeren vom Beerenbusch!"]},{id:"berry-6",kind:"berry_bush",x:555,z:856,amount:3,dialog:["Du pflückst 3 frische Waldbeeren vom Beerenbusch!"]},{id:"berry-7",kind:"berry_bush",x:549,z:852,amount:3,dialog:["Du pflückst 3 frische Waldbeeren vom Beerenbusch!"]},{id:"berry-8",kind:"berry_bush",x:560,z:846,amount:3,dialog:["Du pflückst 3 frische Waldbeeren vom Beerenbusch!"]},{id:"tablet-wald",kind:"tablet",x:544,z:842,cost:2,kongText:"ᚠᛟᚲ · ᚲᛟᚾᚷ-ᚲᚨᛟ · ᛖᚱᛋᛏᛖ ᚠᚨᛋᛖᚱ",decodedText:"Entschlüsselt: „Die erste Kronenfaser ruht tief im Bambus-Hain nahe Moos-Dorf – schwingt euch durch die Ranken!“"},{id:"tablet-moos",kind:"tablet",x:646,z:830,cost:4,kongText:"ᛗᛟᛟᛋ · ᚾᛖᛒᛖᛚ · ᚺᛖᚱᛉ-ᛒᚨᚾᛞ",decodedText:"Entschlüsselt: „Wenn Nebelkapuziner bei Nacht erwachen, zeigen ihre Lichtspuren zu den verborgenen Lichtungen der Insel.“"},{id:"tablet-wiesen",kind:"tablet",x:394,z:816,cost:6,kongText:"ᚹᛖᛋᛏ · ᚺᚨᚠᛖᚾ · ᚲᛟᛚᛟᚾᛁᛋᛏ",decodedText:"Entschlüsselt: „Hütet euch vor dem alten Kolonisten am West-Hafen – er sammelt die Kronenfasern nicht aus Freundschaft, sondern für die Schifffahrtskompanie!“"},{id:"tablet-alpen",kind:"tablet",x:410,z:722,cost:8,kongText:"ᚲᚱᛟᚾᛖ · ᚱᛁᛖᛋᛖ · ᛉᚹᛖᛁ ᚹᛖᚷᛖ",decodedText:"Entschlüsselt: „Acht Fasern wecken den schlafenden Urwaldriesen. Vereint sie in Frieden – oder vernichtet sie, um die Kolonien zu schützen.“"},{id:"spot-wasserfall",kind:"ability_spot",obstacleType:"wasserfall",x:638,z:845,needType:"Wasser",needAbility:"Floßsegeln",reward:{bananas:4,festmahle:2},dialog:["Dein Wasser-Kongmon gleitet mit dir sicher durch den rauschenden Wasserfall!","In der versteckten Grotte dahinter liegen +4 Gold-Bananen und 2 Festmähler!"],blockedMsg:["Ein tosender Wasserfall versperrt die Grotte!","Du brauchst ein Wasser-Kongmon (Fähigkeit: Floßsegeln), um hier durchzukommen."]},{id:"spot-klippe",kind:"ability_spot",obstacleType:"klippe",x:524,z:816,needType:"Pfadfinder",needAbility:"Klettern",reward:{bananas:5,heartSigns:2},dialog:["Dein Kletter-Kongmon zieht dich geschickt die steile Klippe hinauf!","Auf dem Ausguck über Hanami-Dorf findest du +5 Gold-Bananen und +2 Herzzeichen!"],blockedMsg:["Eine steile Felsklippe versperrt den Aufstieg!","Du brauchst ein Kongmon mit der Fähigkeit „Klettern“ (Pfadfinder), um hinaufzukommen."]},{id:"glade-wald",kind:"night_glade",name:"Mondlichtung im Wald",x:558,z:822,reward:{bananas:3,heartSigns:2,festmahle:1},dialog:["✨ Im Mondlicht öffnet sich die verborgene Wald-Lichtung!","Du findest +3 Gold-Bananen, +2 Herzzeichen und 1 Festmahl!"]},{id:"glade-nebel",kind:"night_glade",name:"Nebel-Schleierlichtung",x:612,z:822,reward:{bananas:4,heartSigns:2},dialog:["✨ Der nächtliche Nebel teilt sich vor dir auf der Schleierlichtung!","Du findest +4 Gold-Bananen und +2 Herzzeichen!"]},{id:"glade-alpen",kind:"night_glade",name:"Polarlicht-Lichtung",x:422,z:742,reward:{bananas:5,heartSigns:3},dialog:["✨ Unter dem Sternenhimmel schimmert die Polarlicht-Lichtung!","Du findest +5 Gold-Bananen und +3 Herzzeichen!"]},{id:"fiber-1",kind:"fiber",x:512,z:782,dialog:["Du findest Kronenfaser #1 (Nordstrand)! (1/8)"]},{id:"fiber-2",kind:"fiber",x:648,z:840,dialog:["Du findest Kronenfaser #2 (Moos-Dorf)!"]},{id:"fiber-3",kind:"fiber",x:395,z:828,dialog:["Du findest Kronenfaser #3 (Wiesen-Stadt)!"]},{id:"fiber-4",kind:"fiber",x:224,z:770,dialog:["Du findest Kronenfaser #4 (Korallen-Stadt)! Ein Gerücht über einen Kolonisten macht die Runde…"]},{id:"fiber-5",kind:"fiber",x:352,z:872,dialog:["Du findest Kronenfaser #5 (Glühwürmchen-Sumpf)!"]},{id:"fiber-6",kind:"fiber",x:492,z:738,dialog:["Du findest Kronenfaser #6 (Zentrum-Stadt)!"]},{id:"fiber-7",kind:"fiber",x:646,z:744,dialog:["Du findest Kronenfaser #7 (Ost-Ruinen)!"]},{id:"fiber-8",kind:"fiber",x:420,z:676,dialog:["Du findest Kronenfaser #8 (Frost-Pass)! Alle 8 Kronenfasern sind vereint!"]},{id:"splitter-1",kind:"sun_shard",x:354,z:866,dialog:["☀️ Du findest den 1. Sonnen-Splitter im Glühwürmchen-Sumpf!"]},{id:"splitter-2",kind:"sun_shard",x:498,z:736,dialog:["☀️ Du findest den 2. Sonnen-Splitter in Zentrum-Stadt!"]},{id:"splitter-3",kind:"sun_shard",x:654,z:734,dialog:["☀️ Du findest den 3. Sonnen-Splitter in den Ost-Ruinen!"]},{id:"spot-ranken",kind:"ability_spot",x:590,z:826,needType:"Dschungel",reward:{bananas:5},dialog:["Dein Dschungel-Kongmon schwingt dich mit kräftigen Ranken über das Dickicht!","Hinter den Lianen hängt ein Beutelnest: +5 Gold-Bananen!"],blockedMsg:["Dichtes Ranken-Dickicht blockiert den Weg!","Nur ein Dschungel-Kongmon kann dich hier mit seinen Ranken hochziehen."]},{id:"spot-nebel",kind:"ability_spot",x:455,z:688,needType:"Nebel",reward:{festmahle:2},dialog:["Dein Nebel-Kongmon lässt die Nebelwand für dich verschwimmen!","Im verborgenen Nebelhort findest du 2 Festmähler!"],blockedMsg:["Eine dichte Nebelwand verschluckt alles, was du siehst!","Nur ein Nebel-Kongmon kann sich hier sicher orientieren."]},{id:"spot-krater",kind:"ability_spot",x:575,z:812,needType:"Glut",reward:{berries:3,leckerlis:2},dialog:["Dein Glut-Kongmon geht ruhig durch die glühende Hitze des Kraterpfads!","In der Krater-Schmelze findest du 3 Beeren und 2 Leckerlis!"],blockedMsg:["Glühender Kraterboden! Ohne Hitzeschutz bist du hier verloren.","Nur ein Glut-Kongmon kann den Kraterpfad gefahrlos begehen."]}],r=[{id:"chest-1",x:484,z:841},{id:"chest-2",x:534,z:839},{id:"chest-3",x:515,z:775}],a=new Set(Ot.removedMonkeys),s=new Set(Ot.removedNpcs),l=new Set(Ot.removedChests),f={width:Vo,height:Wo,buildings:ns(),portals:qo,monkeys:[...n.filter(u=>!a.has(u.id)),...Ot.monkeys],npcs:[...e.filter(u=>!s.has(u.id)),...Ot.npcs],props:Yo(),animals:t,collectibles:i,chests:[...r.filter(u=>!l.has(u.id)),...Ot.chests]};return gc(f.buildings),f}const ha=new Map,Fs=new Set([Ze.PATH,Ze.COBBLE,Ze.WOOD_BRIDGE,Ze.SHRINE_FLOOR]);function gc(n){ha.clear();const e=new Set;for(const l of n)for(let f=l.z1;f<=l.z2;f++)for(let u=l.x1;u<=l.x2;u++)e.add(`${u},${f}`);const t=(l,f,u,d)=>{if(l<185||l>695||f<675||f>875||e.has(`${l},${f}`))return!1;const p=Ci(l,f);return Us.has(p.tile)?!1:Math.abs(Os(l,f)-Os(u,d))<=1},i=new Set,r=[],a=(l,f)=>{const u=`${l},${f}`;if(i.has(u))return;i.add(u);const d=[[l,f]];for(;d.length>0;){const[p,h]=d.shift(),g=Ci(p,h);Fs.has(g.tile)&&r.push([p,h,g.elev]);for(const[M,y]of[[p+1,h],[p-1,h],[p,h+1],[p,h-1]]){const m=`${M},${y}`;!i.has(m)&&t(M,y,p,h)&&(i.add(m),d.push([M,y]))}}};a(500,848),a(239,766);const s=(l,f)=>{if(i.has(`${l},${f}`)&&!Us.has(Ci(l,f).tile)||r.length===0)return;let u=r[0],d=1/0;for(const o of r){const c=Math.abs(o[0]-l)+Math.abs(o[1]-f);c<d&&(d=c,u=o)}const[p,h,g]=u,M=(o,c)=>{const T=`${o},${c}`;if(e.has(T))return;const b=Ci(o,c),R=Math.max(1,b.elev||g||1);Fs.has(b.tile)||ha.set(T,{tile:Ze.PATH,elev:R}),i.has(T)||(i.add(T),r.push([o,c,R]))},y=l>=p?1:-1;for(let o=p;o!==l+y;o+=y)M(o,h);const m=f>=h?1:-1;for(let o=h;o!==f+m;o+=m)M(l,o);a(l,f)};for(const l of Xo)s(l.spawnX,l.spawnZ);for(const l of n)s(l.exitSpawnX,l.exitSpawnZ)}function _c(n,e){for(const t of ns())if(n>=t.x1&&n<=t.x2&&e>=t.z1&&e<=t.z2)return t;return null}function Ci(n,e){const t=Ot.tiles[`${n},${e}`];if(t)return{tile:t.tile,elev:t.elev};const i=ha.get(`${n},${e}`);return i||xc(n,e)}const Rr=Kl({WORLD_W:Vo,WORLD_H:Wo,T:Ze,SETTLEMENTS:Xo,BUILDINGS:Ko,hash2:Ri,smoothNoise:dc,isBlockedByObject:mc,getBuildingAt:_c,getCell:Ci}),xc=Rr.getBaseCell,Os=Rr.getWalkElev,rm=Rr.getRegionName,am=Rr.getBiome;const is="187",vc=0,ks=1,Sc=2,hr=1,Mc=2,Pi=3,zn=0,It=1,gn=2,ci=0,Li=1,Bs=2,Gs=3,Hs=4,bc=5,li=100,yc=101,Ec=102,Ac=103,Tc=104,wc=200,Rc=201,Cc=202,Pc=203,Zo=204,$o=205,Dc=206,Lc=207,Ic=208,Nc=209,Uc=210,Fc=211,Oc=212,kc=213,Bc=214,pa=0,ma=1,ga=2,Ii=3,_a=4,xa=5,va=6,Sa=7,rs=0,Gc=1,Hc=2,xn=0,Jo=1,Qo=2,jo=3,el=4,tl=5,nl=6,il=7,rl=300,di=301,Ni=302,Nr=303,Ur=304,Vn=1e3,_n=1001,Ma=1002,lt=1003,zc=1004,Vi=1005,Lt=1006,Fr=1007,Dn=1008,kt=1009,al=1010,sl=1011,Ui=1012,as=1013,on=1014,Jt=1015,ln=1016,ss=1017,os=1018,hi=1020,ol=35902,ll=35899,cl=1021,fl=1022,an=1023,Nn=1026,Ln=1027,ls=1028,cs=1029,Wn=1030,fs=1031,us=1033,pr=33776,mr=33777,gr=33778,_r=33779,ba=35840,ya=35841,Ea=35842,Aa=35843,Ta=36196,wa=37492,Ra=37496,Ca=37488,Pa=37489,Sr=37490,Da=37491,La=37808,Ia=37809,Na=37810,Ua=37811,Fa=37812,Oa=37813,ka=37814,Ba=37815,Ga=37816,Ha=37817,za=37818,Va=37819,Wa=37820,Xa=37821,Ka=36492,qa=36494,Ya=36495,Za=36283,$a=36284,Mr=36285,Ja=36286,Vc=3200,br=0,Wc=1,Pn="",Wt="srgb",yr="srgb-linear",Er="linear",Qe="srgb",Or=7680,Xc=519,Kc=512,qc=513,Yc=514,ul=515,Zc=516,$c=517,dl=518,hl=519,Jc=35044,sm=35048,zs="300 es",Qt=2e3,Fi=2001;function Qc(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Ar(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function jc(){const n=Ar("canvas");return n.style.display="block",n}const Vs={};function Ws(...n){const e="THREE."+n.shift();console.log(e,...n)}function pl(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Pe(...n){n=pl(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function qe(...n){n=pl(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function xr(...n){const e=n.join(" ");e in Vs||(Vs[e]=!0,Pe(...n))}function ef(n,e,t){return new Promise(function(i,r){function a(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:i()}}setTimeout(a,t)})}const tf={[pa]:pa,[ga]:va,[_a]:_a,[Ii]:xa,[ma]:ma,[va]:ga,[Sa]:Sa,[xa]:Ii};class Kn{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let a=0,s=r.length;a<s;a++)r[a].call(this,e);e.target=null}}}const At=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],kr=Math.PI/180,Qa=180/Math.PI;function ki(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(At[n&255]+At[n>>8&255]+At[n>>16&255]+At[n>>24&255]+"-"+At[e&255]+At[e>>8&255]+"-"+At[e>>16&15|64]+At[e>>24&255]+"-"+At[t&63|128]+At[t>>8&255]+"-"+At[t>>16&255]+At[t>>24&255]+At[i&255]+At[i>>8&255]+At[i>>16&255]+At[i>>24&255]).toLowerCase()}function We(n,e,t){return Math.max(e,Math.min(t,n))}function nf(n,e){return(n%e+e)%e}function Br(n,e,t){return(1-t)*n+t*e}function rf(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function ds(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function af(n,e){if(e.constructor===Float32Array)return n;const t=ds(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function sf(n,e){if(e.constructor===Float32Array)return n;const t=ds(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const Ss=class Ss{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(We(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(We(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),a=this.x-e.x,s=this.y-e.y;return this.x=a*i-s*r+e.x,this.y=a*r+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ss.prototype.isVector2=!0;let Xe=Ss;class gi{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,s,l){let f=i[r+0],u=i[r+1],d=i[r+2],p=i[r+3],h=a[s+0],g=a[s+1],M=a[s+2],y=a[s+3];if(p!==y||f!==h||u!==g||d!==M){let m=f*h+u*g+d*M+p*y;m<0&&(h=-h,g=-g,M=-M,y=-y,m=-m);let o=1-l;if(m<.9995){const c=Math.acos(m),T=Math.sin(c);o=Math.sin(o*c)/T,l=Math.sin(l*c)/T,f=f*o+h*l,u=u*o+g*l,d=d*o+M*l,p=p*o+y*l}else{f=f*o+h*l,u=u*o+g*l,d=d*o+M*l,p=p*o+y*l;const c=1/Math.sqrt(f*f+u*u+d*d+p*p);f*=c,u*=c,d*=c,p*=c}}e[t]=f,e[t+1]=u,e[t+2]=d,e[t+3]=p}static multiplyQuaternionsFlat(e,t,i,r,a,s){const l=i[r],f=i[r+1],u=i[r+2],d=i[r+3],p=a[s],h=a[s+1],g=a[s+2],M=a[s+3];return e[t]=l*M+d*p+f*g-u*h,e[t+1]=f*M+d*h+u*p-l*g,e[t+2]=u*M+d*g+l*h-f*p,e[t+3]=d*M-l*p-f*h-u*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,a=e._z,s=e._order,l=Math.cos,f=Math.sin,u=l(i/2),d=l(r/2),p=l(a/2),h=f(i/2),g=f(r/2),M=f(a/2);switch(s){case"XYZ":this._x=h*d*p+u*g*M,this._y=u*g*p-h*d*M,this._z=u*d*M+h*g*p,this._w=u*d*p-h*g*M;break;case"YXZ":this._x=h*d*p+u*g*M,this._y=u*g*p-h*d*M,this._z=u*d*M-h*g*p,this._w=u*d*p+h*g*M;break;case"ZXY":this._x=h*d*p-u*g*M,this._y=u*g*p+h*d*M,this._z=u*d*M+h*g*p,this._w=u*d*p-h*g*M;break;case"ZYX":this._x=h*d*p-u*g*M,this._y=u*g*p+h*d*M,this._z=u*d*M-h*g*p,this._w=u*d*p+h*g*M;break;case"YZX":this._x=h*d*p+u*g*M,this._y=u*g*p+h*d*M,this._z=u*d*M-h*g*p,this._w=u*d*p-h*g*M;break;case"XZY":this._x=h*d*p-u*g*M,this._y=u*g*p-h*d*M,this._z=u*d*M+h*g*p,this._w=u*d*p+h*g*M;break;default:Pe("Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],a=t[8],s=t[1],l=t[5],f=t[9],u=t[2],d=t[6],p=t[10],h=i+l+p;if(h>0){const g=.5/Math.sqrt(h+1);this._w=.25/g,this._x=(d-f)*g,this._y=(a-u)*g,this._z=(s-r)*g}else if(i>l&&i>p){const g=2*Math.sqrt(1+i-l-p);this._w=(d-f)/g,this._x=.25*g,this._y=(r+s)/g,this._z=(a+u)/g}else if(l>p){const g=2*Math.sqrt(1+l-i-p);this._w=(a-u)/g,this._x=(r+s)/g,this._y=.25*g,this._z=(f+d)/g}else{const g=2*Math.sqrt(1+p-i-l);this._w=(s-r)/g,this._x=(a+u)/g,this._y=(f+d)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(We(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,a=e._z,s=e._w,l=t._x,f=t._y,u=t._z,d=t._w;return this._x=i*d+s*l+r*u-a*f,this._y=r*d+s*f+a*l-i*u,this._z=a*d+s*u+i*f-r*l,this._w=s*d-i*l-r*f-a*u,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,a=e._z,s=e._w,l=this.dot(e);l<0&&(i=-i,r=-r,a=-a,s=-s,l=-l);let f=1-t;if(l<.9995){const u=Math.acos(l),d=Math.sin(u);f=Math.sin(f*u)/d,t=Math.sin(t*u)/d,this._x=this._x*f+i*t,this._y=this._y*f+r*t,this._z=this._z*f+a*t,this._w=this._w*f+s*t,this._onChangeCallback()}else this._x=this._x*f+i*t,this._y=this._y*f+r*t,this._z=this._z*f+a*t,this._w=this._w*f+s*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Ms=class Ms{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Xs.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Xs.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*r,this.y=a[1]*t+a[4]*i+a[7]*r,this.z=a[2]*t+a[5]*i+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,a=e.elements,s=1/(a[3]*t+a[7]*i+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*r+a[12])*s,this.y=(a[1]*t+a[5]*i+a[9]*r+a[13])*s,this.z=(a[2]*t+a[6]*i+a[10]*r+a[14])*s,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,a=e.x,s=e.y,l=e.z,f=e.w,u=2*(s*r-l*i),d=2*(l*t-a*r),p=2*(a*i-s*t);return this.x=t+f*u+s*p-l*d,this.y=i+f*d+l*u-a*p,this.z=r+f*p+a*d-s*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r,this.y=a[1]*t+a[5]*i+a[9]*r,this.z=a[2]*t+a[6]*i+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this.z=We(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this.z=We(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(We(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,a=e.z,s=t.x,l=t.y,f=t.z;return this.x=r*f-a*l,this.y=a*s-i*f,this.z=i*l-r*s,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Gr.copy(this).projectOnVector(e),this.sub(Gr)}reflect(e){return this.sub(Gr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(We(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ms.prototype.isVector3=!0;let H=Ms;const Gr=new H,Xs=new gi,bs=class bs{constructor(e,t,i,r,a,s,l,f,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,l,f,u)}set(e,t,i,r,a,s,l,f,u){const d=this.elements;return d[0]=e,d[1]=r,d[2]=l,d[3]=t,d[4]=a,d[5]=f,d[6]=i,d[7]=s,d[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,a=this.elements,s=i[0],l=i[3],f=i[6],u=i[1],d=i[4],p=i[7],h=i[2],g=i[5],M=i[8],y=r[0],m=r[3],o=r[6],c=r[1],T=r[4],b=r[7],R=r[2],w=r[5],_=r[8];return a[0]=s*y+l*c+f*R,a[3]=s*m+l*T+f*w,a[6]=s*o+l*b+f*_,a[1]=u*y+d*c+p*R,a[4]=u*m+d*T+p*w,a[7]=u*o+d*b+p*_,a[2]=h*y+g*c+M*R,a[5]=h*m+g*T+M*w,a[8]=h*o+g*b+M*_,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],l=e[5],f=e[6],u=e[7],d=e[8];return t*s*d-t*l*u-i*a*d+i*l*f+r*a*u-r*s*f}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],l=e[5],f=e[6],u=e[7],d=e[8],p=d*s-l*u,h=l*f-d*a,g=u*a-s*f,M=t*p+i*h+r*g;if(M===0)return this.set(0,0,0,0,0,0,0,0,0);const y=1/M;return e[0]=p*y,e[1]=(r*u-d*i)*y,e[2]=(l*i-r*s)*y,e[3]=h*y,e[4]=(d*t-r*f)*y,e[5]=(r*a-l*t)*y,e[6]=g*y,e[7]=(i*f-u*t)*y,e[8]=(s*t-i*a)*y,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,a,s,l){const f=Math.cos(a),u=Math.sin(a);return this.set(i*f,i*u,-i*(f*s+u*l)+s+e,-r*u,r*f,-r*(-u*s+f*l)+l+t,0,0,1),this}scale(e,t){return xr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Hr.makeScale(e,t)),this}rotate(e){return xr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Hr.makeRotation(-e)),this}translate(e,t){return xr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Hr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};bs.prototype.isMatrix3=!0;let Le=bs;const Hr=new Le,Ks=new Le().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qs=new Le().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function of(){const n={enabled:!0,workingColorSpace:yr,spaces:{},convert:function(r,a,s){return this.enabled===!1||a===s||!a||!s||(this.spaces[a].transfer===Qe&&(r.r=vn(r.r),r.g=vn(r.g),r.b=vn(r.b)),this.spaces[a].primaries!==this.spaces[s].primaries&&(r.applyMatrix3(this.spaces[a].toXYZ),r.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===Qe&&(r.r=fi(r.r),r.g=fi(r.g),r.b=fi(r.b))),r},workingToColorSpace:function(r,a){return this.convert(r,this.workingColorSpace,a)},colorSpaceToWorking:function(r,a){return this.convert(r,a,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Pn?Er:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,a=this.workingColorSpace){return r.fromArray(this.spaces[a].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,a,s){return r.copy(this.spaces[s].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[yr]:{primaries:e,whitePoint:i,transfer:Er,toXYZ:Ks,fromXYZ:qs,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Wt},outputColorSpaceConfig:{drawingBufferColorSpace:Wt}},[Wt]:{primaries:e,whitePoint:i,transfer:Qe,toXYZ:Ks,fromXYZ:qs,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Wt}}}),n}const Ve=of();function vn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function fi(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Zn;class lf{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Zn===void 0&&(Zn=Ar("canvas")),Zn.width=e.width,Zn.height=e.height;const r=Zn.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Zn}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ar("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let s=0;s<a.length;s++)a[s]=vn(a[s]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(vn(t[i]/255)*255):t[i]=vn(t[i]);return{data:t,width:e.width,height:e.height}}else return Pe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let cf=0;class hs{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:cf++}),this.uuid=ki(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let s=0,l=r.length;s<l;s++)r[s].isDataTexture?a.push(zr(r[s].image)):a.push(zr(r[s]))}else a=zr(r);i.url=a}return t||(e.images[this.uuid]=i),i}}function zr(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?lf.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Pe("Texture: Unable to serialize Texture."),{})}let ff=0;const Vr=new H;class wt extends Kn{constructor(e=wt.DEFAULT_IMAGE,t=wt.DEFAULT_MAPPING,i=_n,r=_n,a=Lt,s=Dn,l=an,f=kt,u=wt.DEFAULT_ANISOTROPY,d=Pn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ff++}),this.uuid=ki(),this.name="",this.source=new hs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=a,this.minFilter=s,this.anisotropy=u,this.format=l,this.internalFormat=null,this.type=f,this.offset=new Xe(0,0),this.repeat=new Xe(1,1),this.center=new Xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Le,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Vr).x}get height(){return this.source.getSize(Vr).y}get depth(){return this.source.getSize(Vr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){Pe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Pe(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==rl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Vn:e.x=e.x-Math.floor(e.x);break;case _n:e.x=e.x<0?0:1;break;case Ma:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Vn:e.y=e.y-Math.floor(e.y);break;case _n:e.y=e.y<0?0:1;break;case Ma:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}wt.DEFAULT_IMAGE=null;wt.DEFAULT_MAPPING=rl;wt.DEFAULT_ANISOTROPY=1;const ys=class ys{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,a=this.w,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r+s[12]*a,this.y=s[1]*t+s[5]*i+s[9]*r+s[13]*a,this.z=s[2]*t+s[6]*i+s[10]*r+s[14]*a,this.w=s[3]*t+s[7]*i+s[11]*r+s[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,a;const f=e.elements,u=f[0],d=f[4],p=f[8],h=f[1],g=f[5],M=f[9],y=f[2],m=f[6],o=f[10];if(Math.abs(d-h)<.01&&Math.abs(p-y)<.01&&Math.abs(M-m)<.01){if(Math.abs(d+h)<.1&&Math.abs(p+y)<.1&&Math.abs(M+m)<.1&&Math.abs(u+g+o-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const T=(u+1)/2,b=(g+1)/2,R=(o+1)/2,w=(d+h)/4,_=(p+y)/4,E=(M+m)/4;return T>b&&T>R?T<.01?(i=0,r=.707106781,a=.707106781):(i=Math.sqrt(T),r=w/i,a=_/i):b>R?b<.01?(i=.707106781,r=0,a=.707106781):(r=Math.sqrt(b),i=w/r,a=E/r):R<.01?(i=.707106781,r=.707106781,a=0):(a=Math.sqrt(R),i=_/a,r=E/a),this.set(i,r,a,t),this}let c=Math.sqrt((m-M)*(m-M)+(p-y)*(p-y)+(h-d)*(h-d));return Math.abs(c)<.001&&(c=1),this.x=(m-M)/c,this.y=(p-y)/c,this.z=(h-d)/c,this.w=Math.acos((u+g+o-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this.z=We(this.z,e.z,t.z),this.w=We(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this.z=We(this.z,e,t),this.w=We(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(We(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ys.prototype.isVector4=!0;let ot=ys;class uf extends Kn{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Lt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new ot(0,0,e,t),this.scissorTest=!1,this.viewport=new ot(0,0,e,t),this.textures=[];const r=i.count;for(let a=0;a<r;a++)this.textures[a]=new wt({width:e,height:t,depth:i.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Lt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new hs(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class sn extends uf{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class ml extends wt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=lt,this.minFilter=lt,this.wrapR=_n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class df extends wt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=lt,this.minFilter=lt,this.wrapR=_n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const wr=class wr{constructor(e,t,i,r,a,s,l,f,u,d,p,h,g,M,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,l,f,u,d,p,h,g,M,y,m)}set(e,t,i,r,a,s,l,f,u,d,p,h,g,M,y,m){const o=this.elements;return o[0]=e,o[4]=t,o[8]=i,o[12]=r,o[1]=a,o[5]=s,o[9]=l,o[13]=f,o[2]=u,o[6]=d,o[10]=p,o[14]=h,o[3]=g,o[7]=M,o[11]=y,o[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new wr().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,r=1/$n.setFromMatrixColumn(e,0).length(),a=1/$n.setFromMatrixColumn(e,1).length(),s=1/$n.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*s,t[9]=i[9]*s,t[10]=i[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,a=e.z,s=Math.cos(i),l=Math.sin(i),f=Math.cos(r),u=Math.sin(r),d=Math.cos(a),p=Math.sin(a);if(e.order==="XYZ"){const h=s*d,g=s*p,M=l*d,y=l*p;t[0]=f*d,t[4]=-f*p,t[8]=u,t[1]=g+M*u,t[5]=h-y*u,t[9]=-l*f,t[2]=y-h*u,t[6]=M+g*u,t[10]=s*f}else if(e.order==="YXZ"){const h=f*d,g=f*p,M=u*d,y=u*p;t[0]=h+y*l,t[4]=M*l-g,t[8]=s*u,t[1]=s*p,t[5]=s*d,t[9]=-l,t[2]=g*l-M,t[6]=y+h*l,t[10]=s*f}else if(e.order==="ZXY"){const h=f*d,g=f*p,M=u*d,y=u*p;t[0]=h-y*l,t[4]=-s*p,t[8]=M+g*l,t[1]=g+M*l,t[5]=s*d,t[9]=y-h*l,t[2]=-s*u,t[6]=l,t[10]=s*f}else if(e.order==="ZYX"){const h=s*d,g=s*p,M=l*d,y=l*p;t[0]=f*d,t[4]=M*u-g,t[8]=h*u+y,t[1]=f*p,t[5]=y*u+h,t[9]=g*u-M,t[2]=-u,t[6]=l*f,t[10]=s*f}else if(e.order==="YZX"){const h=s*f,g=s*u,M=l*f,y=l*u;t[0]=f*d,t[4]=y-h*p,t[8]=M*p+g,t[1]=p,t[5]=s*d,t[9]=-l*d,t[2]=-u*d,t[6]=g*p+M,t[10]=h-y*p}else if(e.order==="XZY"){const h=s*f,g=s*u,M=l*f,y=l*u;t[0]=f*d,t[4]=-p,t[8]=u*d,t[1]=h*p+y,t[5]=s*d,t[9]=g*p-M,t[2]=M*p-g,t[6]=l*d,t[10]=y*p+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(hf,e,pf)}lookAt(e,t,i){const r=this.elements;return Nt.subVectors(e,t),Nt.lengthSq()===0&&(Nt.z=1),Nt.normalize(),En.crossVectors(i,Nt),En.lengthSq()===0&&(Math.abs(i.z)===1?Nt.x+=1e-4:Nt.z+=1e-4,Nt.normalize(),En.crossVectors(i,Nt)),En.normalize(),Wi.crossVectors(Nt,En),r[0]=En.x,r[4]=Wi.x,r[8]=Nt.x,r[1]=En.y,r[5]=Wi.y,r[9]=Nt.y,r[2]=En.z,r[6]=Wi.z,r[10]=Nt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,a=this.elements,s=i[0],l=i[4],f=i[8],u=i[12],d=i[1],p=i[5],h=i[9],g=i[13],M=i[2],y=i[6],m=i[10],o=i[14],c=i[3],T=i[7],b=i[11],R=i[15],w=r[0],_=r[4],E=r[8],I=r[12],C=r[1],U=r[5],B=r[9],V=r[13],D=r[2],W=r[6],J=r[10],z=r[14],ne=r[3],K=r[7],j=r[11],ee=r[15];return a[0]=s*w+l*C+f*D+u*ne,a[4]=s*_+l*U+f*W+u*K,a[8]=s*E+l*B+f*J+u*j,a[12]=s*I+l*V+f*z+u*ee,a[1]=d*w+p*C+h*D+g*ne,a[5]=d*_+p*U+h*W+g*K,a[9]=d*E+p*B+h*J+g*j,a[13]=d*I+p*V+h*z+g*ee,a[2]=M*w+y*C+m*D+o*ne,a[6]=M*_+y*U+m*W+o*K,a[10]=M*E+y*B+m*J+o*j,a[14]=M*I+y*V+m*z+o*ee,a[3]=c*w+T*C+b*D+R*ne,a[7]=c*_+T*U+b*W+R*K,a[11]=c*E+T*B+b*J+R*j,a[15]=c*I+T*V+b*z+R*ee,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],a=e[12],s=e[1],l=e[5],f=e[9],u=e[13],d=e[2],p=e[6],h=e[10],g=e[14],M=e[3],y=e[7],m=e[11],o=e[15],c=f*g-u*h,T=l*g-u*p,b=l*h-f*p,R=s*g-u*d,w=s*h-f*d,_=s*p-l*d;return t*(y*c-m*T+o*b)-i*(M*c-m*R+o*w)+r*(M*T-y*R+o*_)-a*(M*b-y*w+m*_)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],r=e[8],a=e[1],s=e[5],l=e[9],f=e[2],u=e[6],d=e[10];return t*(s*d-l*u)-i*(a*d-l*f)+r*(a*u-s*f)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],l=e[5],f=e[6],u=e[7],d=e[8],p=e[9],h=e[10],g=e[11],M=e[12],y=e[13],m=e[14],o=e[15],c=t*l-i*s,T=t*f-r*s,b=t*u-a*s,R=i*f-r*l,w=i*u-a*l,_=r*u-a*f,E=d*y-p*M,I=d*m-h*M,C=d*o-g*M,U=p*m-h*y,B=p*o-g*y,V=h*o-g*m,D=c*V-T*B+b*U+R*C-w*I+_*E;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const W=1/D;return e[0]=(l*V-f*B+u*U)*W,e[1]=(r*B-i*V-a*U)*W,e[2]=(y*_-m*w+o*R)*W,e[3]=(h*w-p*_-g*R)*W,e[4]=(f*C-s*V-u*I)*W,e[5]=(t*V-r*C+a*I)*W,e[6]=(m*b-M*_-o*T)*W,e[7]=(d*_-h*b+g*T)*W,e[8]=(s*B-l*C+u*E)*W,e[9]=(i*C-t*B-a*E)*W,e[10]=(M*w-y*b+o*c)*W,e[11]=(p*b-d*w-g*c)*W,e[12]=(l*I-s*U-f*E)*W,e[13]=(t*U-i*I+r*E)*W,e[14]=(y*T-M*R-m*c)*W,e[15]=(d*R-p*T+h*c)*W,this}scale(e){const t=this.elements,i=e.x,r=e.y,a=e.z;return t[0]*=i,t[4]*=r,t[8]*=a,t[1]*=i,t[5]*=r,t[9]*=a,t[2]*=i,t[6]*=r,t[10]*=a,t[3]*=i,t[7]*=r,t[11]*=a,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),a=1-i,s=e.x,l=e.y,f=e.z,u=a*s,d=a*l;return this.set(u*s+i,u*l-r*f,u*f+r*l,0,u*l+r*f,d*l+i,d*f-r*s,0,u*f-r*l,d*f+r*s,a*f*f+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,a,s){return this.set(1,i,a,0,e,1,s,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,a=t._x,s=t._y,l=t._z,f=t._w,u=a+a,d=s+s,p=l+l,h=a*u,g=a*d,M=a*p,y=s*d,m=s*p,o=l*p,c=f*u,T=f*d,b=f*p,R=i.x,w=i.y,_=i.z;return r[0]=(1-(y+o))*R,r[1]=(g+b)*R,r[2]=(M-T)*R,r[3]=0,r[4]=(g-b)*w,r[5]=(1-(h+o))*w,r[6]=(m+c)*w,r[7]=0,r[8]=(M+T)*_,r[9]=(m-c)*_,r[10]=(1-(h+y))*_,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const a=this.determinantAffine();if(a===0)return i.set(1,1,1),t.identity(),this;let s=$n.set(r[0],r[1],r[2]).length();const l=$n.set(r[4],r[5],r[6]).length(),f=$n.set(r[8],r[9],r[10]).length();a<0&&(s=-s),Kt.copy(this);const u=1/s,d=1/l,p=1/f;return Kt.elements[0]*=u,Kt.elements[1]*=u,Kt.elements[2]*=u,Kt.elements[4]*=d,Kt.elements[5]*=d,Kt.elements[6]*=d,Kt.elements[8]*=p,Kt.elements[9]*=p,Kt.elements[10]*=p,t.setFromRotationMatrix(Kt),i.x=s,i.y=l,i.z=f,this}makePerspective(e,t,i,r,a,s,l=Qt,f=!1){const u=this.elements,d=2*a/(t-e),p=2*a/(i-r),h=(t+e)/(t-e),g=(i+r)/(i-r);let M,y;if(f)M=a/(s-a),y=s*a/(s-a);else if(l===Qt)M=-(s+a)/(s-a),y=-2*s*a/(s-a);else if(l===Fi)M=-s/(s-a),y=-s*a/(s-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return u[0]=d,u[4]=0,u[8]=h,u[12]=0,u[1]=0,u[5]=p,u[9]=g,u[13]=0,u[2]=0,u[6]=0,u[10]=M,u[14]=y,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,i,r,a,s,l=Qt,f=!1){const u=this.elements,d=2/(t-e),p=2/(i-r),h=-(t+e)/(t-e),g=-(i+r)/(i-r);let M,y;if(f)M=1/(s-a),y=s/(s-a);else if(l===Qt)M=-2/(s-a),y=-(s+a)/(s-a);else if(l===Fi)M=-1/(s-a),y=-a/(s-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return u[0]=d,u[4]=0,u[8]=0,u[12]=h,u[1]=0,u[5]=p,u[9]=0,u[13]=g,u[2]=0,u[6]=0,u[10]=M,u[14]=y,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};wr.prototype.isMatrix4=!0;let tt=wr;const $n=new H,Kt=new tt,hf=new H(0,0,0),pf=new H(1,1,1),En=new H,Wi=new H,Nt=new H,Ys=new tt,Zs=new gi;class Mn{constructor(e=0,t=0,i=0,r=Mn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,a=r[0],s=r[4],l=r[8],f=r[1],u=r[5],d=r[9],p=r[2],h=r[6],g=r[10];switch(t){case"XYZ":this._y=Math.asin(We(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,g),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(h,u),this._z=0);break;case"YXZ":this._x=Math.asin(-We(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(l,g),this._z=Math.atan2(f,u)):(this._y=Math.atan2(-p,a),this._z=0);break;case"ZXY":this._x=Math.asin(We(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-p,g),this._z=Math.atan2(-s,u)):(this._y=0,this._z=Math.atan2(f,a));break;case"ZYX":this._y=Math.asin(-We(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(h,g),this._z=Math.atan2(f,a)):(this._x=0,this._z=Math.atan2(-s,u));break;case"YZX":this._z=Math.asin(We(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(-d,u),this._y=Math.atan2(-p,a)):(this._x=0,this._y=Math.atan2(l,g));break;case"XZY":this._z=Math.asin(-We(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(h,u),this._y=Math.atan2(l,a)):(this._x=Math.atan2(-d,g),this._y=0);break;default:Pe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Ys.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ys,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Zs.setFromEuler(this),this.setFromQuaternion(Zs,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Mn.DEFAULT_ORDER="XYZ";class ps{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let mf=0;const $s=new H,Jn=new gi,un=new tt,Xi=new H,Mi=new H,gf=new H,_f=new gi,Js=new H(1,0,0),Qs=new H(0,1,0),js=new H(0,0,1),eo={type:"added"},xf={type:"removed"},Qn={type:"childadded",child:null},Wr={type:"childremoved",child:null};class bt extends Kn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mf++}),this.uuid=ki(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=bt.DEFAULT_UP.clone();const e=new H,t=new Mn,i=new gi,r=new H(1,1,1);function a(){i.setFromEuler(t,!1)}function s(){t.setFromQuaternion(i,void 0,!1)}t._onChange(a),i._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new tt},normalMatrix:{value:new Le}}),this.matrix=new tt,this.matrixWorld=new tt,this.matrixAutoUpdate=bt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ps,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Jn.setFromAxisAngle(e,t),this.quaternion.multiply(Jn),this}rotateOnWorldAxis(e,t){return Jn.setFromAxisAngle(e,t),this.quaternion.premultiply(Jn),this}rotateX(e){return this.rotateOnAxis(Js,e)}rotateY(e){return this.rotateOnAxis(Qs,e)}rotateZ(e){return this.rotateOnAxis(js,e)}translateOnAxis(e,t){return $s.copy(e).applyQuaternion(this.quaternion),this.position.add($s.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Js,e)}translateY(e){return this.translateOnAxis(Qs,e)}translateZ(e){return this.translateOnAxis(js,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(un.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Xi.copy(e):Xi.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Mi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?un.lookAt(Mi,Xi,this.up):un.lookAt(Xi,Mi,this.up),this.quaternion.setFromRotationMatrix(un),r&&(un.extractRotation(r.matrixWorld),Jn.setFromRotationMatrix(un),this.quaternion.premultiply(Jn.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(eo),Qn.child=e,this.dispatchEvent(Qn),Qn.child=null):qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(xf),Wr.child=e,this.dispatchEvent(Wr),Wr.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),un.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),un.multiply(e.parent.matrixWorld)),e.applyMatrix4(un),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(eo),Qn.child=e,this.dispatchEvent(Qn),Qn.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const s=this.children[i].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mi,e,gf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mi,_f,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,r=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*i-a[8]*r,a[13]+=i-a[1]*t-a[5]*i-a[9]*r,a[14]+=r-a[2]*t-a[6]*i-a[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const a=this.children;for(let s=0,l=a.length;s<l;s++)a[s].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(l=>({...l})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function a(l,f){return l[f.uuid]===void 0&&(l[f.uuid]=f.toJSON(e)),f.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(e.geometries,this.geometry);const l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){const f=l.shapes;if(Array.isArray(f))for(let u=0,d=f.length;u<d;u++){const p=f[u];a(e.shapes,p)}else a(e.shapes,f)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const l=[];for(let f=0,u=this.material.length;f<u;f++)l.push(a(e.materials,this.material[f]));r.material=l}else r.material=a(e.materials,this.material);if(this.children.length>0){r.children=[];for(let l=0;l<this.children.length;l++)r.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let l=0;l<this.animations.length;l++){const f=this.animations[l];r.animations.push(a(e.animations,f))}}if(t){const l=s(e.geometries),f=s(e.materials),u=s(e.textures),d=s(e.images),p=s(e.shapes),h=s(e.skeletons),g=s(e.animations),M=s(e.nodes);l.length>0&&(i.geometries=l),f.length>0&&(i.materials=f),u.length>0&&(i.textures=u),d.length>0&&(i.images=d),p.length>0&&(i.shapes=p),h.length>0&&(i.skeletons=h),g.length>0&&(i.animations=g),M.length>0&&(i.nodes=M)}return i.object=r,i;function s(l){const f=[];for(const u in l){const d=l[u];delete d.metadata,f.push(d)}return f}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}bt.DEFAULT_UP=new H(0,1,0);bt.DEFAULT_MATRIX_AUTO_UPDATE=!0;bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Ae extends bt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const vf={type:"move"};class Xr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ae,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ae,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ae,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,a=null,s=null;const l=this._targetRay,f=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){s=!0;for(const y of e.hand.values()){const m=t.getJointPose(y,i),o=this._getHandJoint(u,y);m!==null&&(o.matrix.fromArray(m.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,o.jointRadius=m.radius),o.visible=m!==null}const d=u.joints["index-finger-tip"],p=u.joints["thumb-tip"],h=d.position.distanceTo(p.position),g=.02,M=.005;u.inputState.pinching&&h>g+M?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&h<=g-M&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else f!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(f.matrix.fromArray(a.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,a.linearVelocity?(f.hasLinearVelocity=!0,f.linearVelocity.copy(a.linearVelocity)):f.hasLinearVelocity=!1,a.angularVelocity?(f.hasAngularVelocity=!0,f.angularVelocity.copy(a.angularVelocity)):f.hasAngularVelocity=!1,f.eventsEnabled&&f.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(vf)))}return l!==null&&(l.visible=r!==null),f!==null&&(f.visible=a!==null),u!==null&&(u.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Ae;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const gl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},An={h:0,s:0,l:0},Ki={h:0,s:0,l:0};function Kr(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Be{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Wt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ve.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=Ve.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ve.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=Ve.workingColorSpace){if(e=nf(e,1),t=We(t,0,1),i=We(i,0,1),t===0)this.r=this.g=this.b=i;else{const a=i<=.5?i*(1+t):i+t-i*t,s=2*i-a;this.r=Kr(s,a,e+1/3),this.g=Kr(s,a,e),this.b=Kr(s,a,e-1/3)}return Ve.colorSpaceToWorking(this,r),this}setStyle(e,t=Wt){function i(a){a!==void 0&&parseFloat(a)<1&&Pe("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a;const s=r[1],l=r[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:Pe("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const a=r[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);Pe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Wt){const i=gl[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Pe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=vn(e.r),this.g=vn(e.g),this.b=vn(e.b),this}copyLinearToSRGB(e){return this.r=fi(e.r),this.g=fi(e.g),this.b=fi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Wt){return Ve.workingToColorSpace(Tt.copy(this),e),Math.round(We(Tt.r*255,0,255))*65536+Math.round(We(Tt.g*255,0,255))*256+Math.round(We(Tt.b*255,0,255))}getHexString(e=Wt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ve.workingColorSpace){Ve.workingToColorSpace(Tt.copy(this),t);const i=Tt.r,r=Tt.g,a=Tt.b,s=Math.max(i,r,a),l=Math.min(i,r,a);let f,u;const d=(l+s)/2;if(l===s)f=0,u=0;else{const p=s-l;switch(u=d<=.5?p/(s+l):p/(2-s-l),s){case i:f=(r-a)/p+(r<a?6:0);break;case r:f=(a-i)/p+2;break;case a:f=(i-r)/p+4;break}f/=6}return e.h=f,e.s=u,e.l=d,e}getRGB(e,t=Ve.workingColorSpace){return Ve.workingToColorSpace(Tt.copy(this),t),e.r=Tt.r,e.g=Tt.g,e.b=Tt.b,e}getStyle(e=Wt){Ve.workingToColorSpace(Tt.copy(this),e);const t=Tt.r,i=Tt.g,r=Tt.b;return e!==Wt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(An),this.setHSL(An.h+e,An.s+t,An.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(An),e.getHSL(Ki);const i=Br(An.h,Ki.h,t),r=Br(An.s,Ki.s,t),a=Br(An.l,Ki.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Tt=new Be;Be.NAMES=gl;class _l{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Be(e),this.near=t,this.far=i}clone(){return new _l(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class om extends bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mn,this.environmentIntensity=1,this.environmentRotation=new Mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const qt=new H,dn=new H,qr=new H,hn=new H,jn=new H,ei=new H,to=new H,Yr=new H,Zr=new H,$r=new H,Jr=new ot,Qr=new ot,jr=new ot;class $t{constructor(e=new H,t=new H,i=new H){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),qt.subVectors(e,t),r.cross(qt);const a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(e,t,i,r,a){qt.subVectors(r,t),dn.subVectors(i,t),qr.subVectors(e,t);const s=qt.dot(qt),l=qt.dot(dn),f=qt.dot(qr),u=dn.dot(dn),d=dn.dot(qr),p=s*u-l*l;if(p===0)return a.set(0,0,0),null;const h=1/p,g=(u*f-l*d)*h,M=(s*d-l*f)*h;return a.set(1-g-M,M,g)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,hn)===null?!1:hn.x>=0&&hn.y>=0&&hn.x+hn.y<=1}static getInterpolation(e,t,i,r,a,s,l,f){return this.getBarycoord(e,t,i,r,hn)===null?(f.x=0,f.y=0,"z"in f&&(f.z=0),"w"in f&&(f.w=0),null):(f.setScalar(0),f.addScaledVector(a,hn.x),f.addScaledVector(s,hn.y),f.addScaledVector(l,hn.z),f)}static getInterpolatedAttribute(e,t,i,r,a,s){return Jr.setScalar(0),Qr.setScalar(0),jr.setScalar(0),Jr.fromBufferAttribute(e,t),Qr.fromBufferAttribute(e,i),jr.fromBufferAttribute(e,r),s.setScalar(0),s.addScaledVector(Jr,a.x),s.addScaledVector(Qr,a.y),s.addScaledVector(jr,a.z),s}static isFrontFacing(e,t,i,r){return qt.subVectors(i,t),dn.subVectors(e,t),qt.cross(dn).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return qt.subVectors(this.c,this.b),dn.subVectors(this.a,this.b),qt.cross(dn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return $t.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return $t.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,a){return $t.getInterpolation(e,this.a,this.b,this.c,t,i,r,a)}containsPoint(e){return $t.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return $t.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,a=this.c;let s,l;jn.subVectors(r,i),ei.subVectors(a,i),Yr.subVectors(e,i);const f=jn.dot(Yr),u=ei.dot(Yr);if(f<=0&&u<=0)return t.copy(i);Zr.subVectors(e,r);const d=jn.dot(Zr),p=ei.dot(Zr);if(d>=0&&p<=d)return t.copy(r);const h=f*p-d*u;if(h<=0&&f>=0&&d<=0&&f-d>0)return s=f/(f-d),t.copy(i).addScaledVector(jn,s);$r.subVectors(e,a);const g=jn.dot($r),M=ei.dot($r);if(M>=0&&g<=M)return t.copy(a);const y=g*u-f*M;if(y<=0&&u>=0&&M<=0)return l=u/(u-M),t.copy(i).addScaledVector(ei,l);const m=d*M-g*p;if(m<=0&&p-d>=0&&g-M>=0)return to.subVectors(a,r),l=(p-d)/(p-d+(g-M)),t.copy(r).addScaledVector(to,l);const o=1/(m+y+h);return s=y*o,l=h*o,t.copy(i).addScaledVector(jn,s).addScaledVector(ei,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class qn{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Yt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Yt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Yt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let s=0,l=a.count;s<l;s++)e.isMesh===!0?e.getVertexPosition(s,Yt):Yt.fromBufferAttribute(a,s),Yt.applyMatrix4(e.matrixWorld),this.expandByPoint(Yt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),qi.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),qi.copy(i.boundingBox)),qi.applyMatrix4(e.matrixWorld),this.union(qi)}const r=e.children;for(let a=0,s=r.length;a<s;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Yt),Yt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(bi),Yi.subVectors(this.max,bi),ti.subVectors(e.a,bi),ni.subVectors(e.b,bi),ii.subVectors(e.c,bi),Tn.subVectors(ni,ti),wn.subVectors(ii,ni),kn.subVectors(ti,ii);let t=[0,-Tn.z,Tn.y,0,-wn.z,wn.y,0,-kn.z,kn.y,Tn.z,0,-Tn.x,wn.z,0,-wn.x,kn.z,0,-kn.x,-Tn.y,Tn.x,0,-wn.y,wn.x,0,-kn.y,kn.x,0];return!ea(t,ti,ni,ii,Yi)||(t=[1,0,0,0,1,0,0,0,1],!ea(t,ti,ni,ii,Yi))?!1:(Zi.crossVectors(Tn,wn),t=[Zi.x,Zi.y,Zi.z],ea(t,ti,ni,ii,Yi))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Yt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Yt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(pn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),pn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),pn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),pn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),pn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),pn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),pn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),pn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(pn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const pn=[new H,new H,new H,new H,new H,new H,new H,new H],Yt=new H,qi=new qn,ti=new H,ni=new H,ii=new H,Tn=new H,wn=new H,kn=new H,bi=new H,Yi=new H,Zi=new H,Bn=new H;function ea(n,e,t,i,r){for(let a=0,s=n.length-3;a<=s;a+=3){Bn.fromArray(n,a);const l=r.x*Math.abs(Bn.x)+r.y*Math.abs(Bn.y)+r.z*Math.abs(Bn.z),f=e.dot(Bn),u=t.dot(Bn),d=i.dot(Bn);if(Math.max(-Math.max(f,u,d),Math.min(f,u,d))>l)return!1}return!0}const ut=new H,$i=new Xe;let Sf=0;class In extends Kn{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Sf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Jc,this.updateRanges=[],this.gpuType=Jt,this.version=0,this._normalizationScale=e!==void 0?ds(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)$i.fromBufferAttribute(this,t),$i.applyMatrix3(e),this.setXY(t,$i.x,$i.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)ut.fromBufferAttribute(this,t),ut.applyMatrix3(e),this.setXYZ(t,ut.x,ut.y,ut.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)ut.fromBufferAttribute(this,t),ut.applyMatrix4(e),this.setXYZ(t,ut.x,ut.y,ut.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)ut.fromBufferAttribute(this,t),ut.applyNormalMatrix(e),this.setXYZ(t,ut.x,ut.y,ut.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)ut.fromBufferAttribute(this,t),ut.transformDirection(e),this.setXYZ(t,ut.x,ut.y,ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):af(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):sf(e,this.array)}}class xl extends In{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class vl extends In{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Sn extends In{constructor(e,t,i){super(new Float32Array(e),t,i)}}const Mf=new qn,yi=new H,ta=new H;class Bi{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Mf.setFromPoints(e).getCenter(i);let r=0;for(let a=0,s=e.length;a<s;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;yi.subVectors(e,this.center);const t=yi.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(yi,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ta.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(yi.copy(e.center).add(ta)),this.expandByPoint(yi.copy(e.center).sub(ta))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let bf=0;const Vt=new tt,na=new bt,ri=new H,Ut=new qn,Ei=new qn,vt=new H;class Yn extends Kn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bf++}),this.uuid=ki(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Qc(e)?vl:xl)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const a=new Le().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Vt.makeRotationFromQuaternion(e),this.applyMatrix4(Vt),this}rotateX(e){return Vt.makeRotationX(e),this.applyMatrix4(Vt),this}rotateY(e){return Vt.makeRotationY(e),this.applyMatrix4(Vt),this}rotateZ(e){return Vt.makeRotationZ(e),this.applyMatrix4(Vt),this}translate(e,t,i){return Vt.makeTranslation(e,t,i),this.applyMatrix4(Vt),this}scale(e,t,i){return Vt.makeScale(e,t,i),this.applyMatrix4(Vt),this}lookAt(e){return na.lookAt(e),na.updateMatrix(),this.applyMatrix4(na.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ri).negate(),this.translate(ri.x,ri.y,ri.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,a=e.length;r<a;r++){const s=e[r];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Sn(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const a=e[r];t.setXYZ(r,a.x,a.y,a.z||0)}e.length>t.count&&Pe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const a=t[i];Ut.setFromBufferAttribute(a),this.morphTargetsRelative?(vt.addVectors(this.boundingBox.min,Ut.min),this.boundingBox.expandByPoint(vt),vt.addVectors(this.boundingBox.max,Ut.max),this.boundingBox.expandByPoint(vt)):(this.boundingBox.expandByPoint(Ut.min),this.boundingBox.expandByPoint(Ut.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){const i=this.boundingSphere.center;if(Ut.setFromBufferAttribute(e),t)for(let a=0,s=t.length;a<s;a++){const l=t[a];Ei.setFromBufferAttribute(l),this.morphTargetsRelative?(vt.addVectors(Ut.min,Ei.min),Ut.expandByPoint(vt),vt.addVectors(Ut.max,Ei.max),Ut.expandByPoint(vt)):(Ut.expandByPoint(Ei.min),Ut.expandByPoint(Ei.max))}Ut.getCenter(i);let r=0;for(let a=0,s=e.count;a<s;a++)vt.fromBufferAttribute(e,a),r=Math.max(r,i.distanceToSquared(vt));if(t)for(let a=0,s=t.length;a<s;a++){const l=t[a],f=this.morphTargetsRelative;for(let u=0,d=l.count;u<d;u++)vt.fromBufferAttribute(l,u),f&&(ri.fromBufferAttribute(e,u),vt.add(ri)),r=Math.max(r,i.distanceToSquared(vt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,a=t.uv;let s=this.getAttribute("tangent");(s===void 0||s.count!==i.count)&&(s=new In(new Float32Array(4*i.count),4),this.setAttribute("tangent",s));const l=[],f=[],u=new Uint8Array(i.count);for(let I=0;I<i.count;I++)l[I]=new H,f[I]=new H;const d=new H,p=new H,h=new H,g=new Xe,M=new Xe,y=new Xe,m=new H,o=new H;function c(I,C,U){u[I]=u[C]=u[U]=1,d.fromBufferAttribute(i,I),p.fromBufferAttribute(i,C),h.fromBufferAttribute(i,U),g.fromBufferAttribute(a,I),M.fromBufferAttribute(a,C),y.fromBufferAttribute(a,U),p.sub(d),h.sub(d),M.sub(g),y.sub(g);const B=1/(M.x*y.y-y.x*M.y);isFinite(B)&&(m.copy(p).multiplyScalar(y.y).addScaledVector(h,-M.y).multiplyScalar(B),o.copy(h).multiplyScalar(M.x).addScaledVector(p,-y.x).multiplyScalar(B),l[I].add(m),l[C].add(m),l[U].add(m),f[I].add(o),f[C].add(o),f[U].add(o))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let I=0,C=T.length;I<C;++I){const U=T[I],B=U.start,V=U.count;for(let D=B,W=B+V;D<W;D+=3)c(e.getX(D+0),e.getX(D+1),e.getX(D+2))}const b=new H,R=new H,w=new H,_=new H;function E(I){w.fromBufferAttribute(r,I),_.copy(w);const C=l[I];b.copy(C),b.sub(w.multiplyScalar(w.dot(C))).normalize(),R.crossVectors(_,C);const B=R.dot(f[I])<0?-1:1;s.setXYZW(I,b.x,b.y,b.z,B)}for(let I=0,C=i.count;I<C;++I)u[I]&&E(I);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new In(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,g=i.count;h<g;h++)i.setXYZ(h,0,0,0);const r=new H,a=new H,s=new H,l=new H,f=new H,u=new H,d=new H,p=new H;if(e)for(let h=0,g=e.count;h<g;h+=3){const M=e.getX(h+0),y=e.getX(h+1),m=e.getX(h+2);r.fromBufferAttribute(t,M),a.fromBufferAttribute(t,y),s.fromBufferAttribute(t,m),d.subVectors(s,a),p.subVectors(r,a),d.cross(p),l.fromBufferAttribute(i,M),f.fromBufferAttribute(i,y),u.fromBufferAttribute(i,m),l.add(d),f.add(d),u.add(d),i.setXYZ(M,l.x,l.y,l.z),i.setXYZ(y,f.x,f.y,f.z),i.setXYZ(m,u.x,u.y,u.z)}else for(let h=0,g=t.count;h<g;h+=3)r.fromBufferAttribute(t,h+0),a.fromBufferAttribute(t,h+1),s.fromBufferAttribute(t,h+2),d.subVectors(s,a),p.subVectors(r,a),d.cross(p),i.setXYZ(h+0,d.x,d.y,d.z),i.setXYZ(h+1,d.x,d.y,d.z),i.setXYZ(h+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)vt.fromBufferAttribute(e,t),vt.normalize(),e.setXYZ(t,vt.x,vt.y,vt.z)}toNonIndexed(){function e(l,f){const u=l.array,d=l.itemSize,p=l.normalized,h=new u.constructor(f.length*d);let g=0,M=0;for(let y=0,m=f.length;y<m;y++){l.isInterleavedBufferAttribute?g=f[y]*l.data.stride+l.offset:g=f[y]*d;for(let o=0;o<d;o++)h[M++]=u[g++]}return new In(h,d,p)}if(this.index===null)return Pe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Yn,i=this.index.array,r=this.attributes;for(const l in r){const f=r[l],u=e(f,i);t.setAttribute(l,u)}const a=this.morphAttributes;for(const l in a){const f=[],u=a[l];for(let d=0,p=u.length;d<p;d++){const h=u[d],g=e(h,i);f.push(g)}t.morphAttributes[l]=f}t.morphTargetsRelative=this.morphTargetsRelative;const s=this.groups;for(let l=0,f=s.length;l<f;l++){const u=s[l];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const f=this.parameters;for(const u in f)f[u]!==void 0&&(e[u]=f[u]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const f in i){const u=i[f];e.data.attributes[f]=u.toJSON(e.data)}const r={};let a=!1;for(const f in this.morphAttributes){const u=this.morphAttributes[f],d=[];for(let p=0,h=u.length;p<h;p++){const g=u[p];d.push(g.toJSON(e.data))}d.length>0&&(r[f]=d,a=!0)}a&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));const l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const u in r){const d=r[u];this.setAttribute(u,d.clone(t))}const a=e.morphAttributes;for(const u in a){const d=[],p=a[u];for(let h=0,g=p.length;h<g;h++)d.push(p[h].clone(t));this.morphAttributes[u]=d}this.morphTargetsRelative=e.morphTargetsRelative;const s=e.groups;for(let u=0,d=s.length;u<d;u++){const p=s[u];this.addGroup(p.start,p.count,p.materialIndex)}const l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());const f=e.boundingSphere;return f!==null&&(this.boundingSphere=f.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ia=new H,yf=new H,Ef=new Le;class Cn{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=ia.subVectors(i,t).cross(yf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const r=e.delta(ia),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/a;return i===!0&&(s<0||s>1)?null:t.copy(e.start).addScaledVector(r,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Ef.getNormalMatrix(e),r=this.coplanarPoint(ia).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Af=0;class _i extends Kn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Af++}),this.uuid=ki(),this.name="",this.type="Material",this.blending=Li,this.side=zn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zo,this.blendDst=$o,this.blendEquation=li,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Be(0,0,0),this.blendAlpha=0,this.depthFunc=Ii,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Or,this.stencilZFail=Or,this.stencilZPass=Or,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){Pe(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Pe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(a){const s=[];for(const l in a){const f=a[l];delete f.metadata,s.push(f)}return s}if(t){const a=r(e.textures),s=r(e.images);a.length>0&&(i.textures=a),s.length>0&&(i.images=s)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Be().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Cn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Xe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Xe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const mn=new H,ra=new H,Ji=new H,Qi=new H;class Sl{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,mn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=mn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(mn.copy(this.origin).addScaledVector(this.direction,t),mn.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){ra.copy(e).add(t).multiplyScalar(.5),Ji.copy(t).sub(e).normalize(),Qi.copy(this.origin).sub(ra);const a=e.distanceTo(t)*.5,s=-this.direction.dot(Ji),l=Qi.dot(this.direction),f=-Qi.dot(Ji),u=Qi.lengthSq(),d=Math.abs(1-s*s);let p,h,g,M;if(d>0)if(p=s*f-l,h=s*l-f,M=a*d,p>=0)if(h>=-M)if(h<=M){const y=1/d;p*=y,h*=y,g=p*(p+s*h+2*l)+h*(s*p+h+2*f)+u}else h=a,p=Math.max(0,-(s*h+l)),g=-p*p+h*(h+2*f)+u;else h=-a,p=Math.max(0,-(s*h+l)),g=-p*p+h*(h+2*f)+u;else h<=-M?(p=Math.max(0,-(-s*a+l)),h=p>0?-a:Math.min(Math.max(-a,-f),a),g=-p*p+h*(h+2*f)+u):h<=M?(p=0,h=Math.min(Math.max(-a,-f),a),g=h*(h+2*f)+u):(p=Math.max(0,-(s*a+l)),h=p>0?a:Math.min(Math.max(-a,-f),a),g=-p*p+h*(h+2*f)+u);else h=s>0?-a:a,p=Math.max(0,-(s*h+l)),g=-p*p+h*(h+2*f)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,p),r&&r.copy(ra).addScaledVector(Ji,h),g}intersectSphere(e,t){if(e.radius<0)return null;mn.subVectors(e.center,this.origin);const i=mn.dot(this.direction),r=mn.dot(mn)-i*i,a=e.radius*e.radius;if(r>a)return null;const s=Math.sqrt(a-r),l=i-s,f=i+s;return f<0?null:l<0?this.at(f,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,s,l,f;const u=1/this.direction.x,d=1/this.direction.y,p=1/this.direction.z,h=this.origin;return u>=0?(i=(e.min.x-h.x)*u,r=(e.max.x-h.x)*u):(i=(e.max.x-h.x)*u,r=(e.min.x-h.x)*u),d>=0?(a=(e.min.y-h.y)*d,s=(e.max.y-h.y)*d):(a=(e.max.y-h.y)*d,s=(e.min.y-h.y)*d),i>s||a>r||((a>i||isNaN(i))&&(i=a),(s<r||isNaN(r))&&(r=s),p>=0?(l=(e.min.z-h.z)*p,f=(e.max.z-h.z)*p):(l=(e.max.z-h.z)*p,f=(e.min.z-h.z)*p),i>f||l>r)||((l>i||i!==i)&&(i=l),(f<r||r!==r)&&(r=f),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,mn)!==null}intersectTriangle(e,t,i,r,a){const s=this.origin,l=this.direction,f=l.x,u=l.y,d=l.z,p=e.x-s.x,h=e.y-s.y,g=e.z-s.z,M=t.x-s.x,y=t.y-s.y,m=t.z-s.z,o=i.x-s.x,c=i.y-s.y,T=i.z-s.z,b=Math.abs(f),R=Math.abs(u),w=Math.abs(d);let _,E,I,C,U,B,V,D,W,J,z,ne;if(b>=R&&b>=w?(I=f,B=p,W=M,ne=o,f>=0?(_=u,E=d,C=h,U=g,V=y,D=m,J=c,z=T):(_=d,E=u,C=g,U=h,V=m,D=y,J=T,z=c)):R>=w?(I=u,B=h,W=y,ne=c,u>=0?(_=d,E=f,C=g,U=p,V=m,D=M,J=T,z=o):(_=f,E=d,C=p,U=g,V=M,D=m,J=o,z=T)):(I=d,B=g,W=m,ne=T,d>=0?(_=f,E=u,C=p,U=h,V=M,D=y,J=o,z=c):(_=u,E=f,C=h,U=p,V=y,D=M,J=c,z=o)),I===0)return null;const K=_/I,j=E/I,ee=1/I,be=C-K*B,Ie=U-j*B,Z=V-K*W,me=D-j*W,ve=J-K*ne,we=z-j*ne,ge=ve*me-we*Z,Ue=be*we-Ie*ve,ct=Z*Ie-me*be;if(r){if(ge<0||Ue<0||ct<0)return null}else if((ge<0||Ue<0||ct<0)&&(ge>0||Ue>0||ct>0))return null;const Ce=ge+Ue+ct;if(Ce===0)return null;const $e=ee*(ge*B+Ue*W+ct*ne);return(Ce>0?$e<0:$e>0)?null:this.at($e/Ce,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Tf extends _i{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=rs,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const no=new tt,Gn=new Sl,ji=new Bi,io=new H,er=new H,tr=new H,nr=new H,aa=new H,ir=new H,ro=new H,rr=new H;class Rt extends bt{constructor(e=new Yn,t=new Tf){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,s=r.length;a<s;a++){const l=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=a}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,a=i.morphAttributes.position,s=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const l=this.morphTargetInfluences;if(a&&l){ir.set(0,0,0);for(let f=0,u=a.length;f<u;f++){const d=l[f],p=a[f];d!==0&&(aa.fromBufferAttribute(p,e),s?ir.addScaledVector(aa,d):ir.addScaledVector(aa.sub(t),d))}t.add(ir)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ji.copy(i.boundingSphere),ji.applyMatrix4(a),Gn.copy(e.ray).recast(e.near),!(ji.containsPoint(Gn.origin)===!1&&(Gn.intersectSphere(ji,io)===null||Gn.origin.distanceToSquared(io)>(e.far-e.near)**2))&&(no.copy(a).invert(),Gn.copy(e.ray).applyMatrix4(no),!(i.boundingBox!==null&&Gn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Gn)))}_computeIntersections(e,t,i){let r;const a=this.geometry,s=this.material,l=a.index,f=a.attributes.position,u=a.attributes.uv,d=a.attributes.uv1,p=a.attributes.normal,h=a.groups,g=a.drawRange;if(l!==null)if(Array.isArray(s))for(let M=0,y=h.length;M<y;M++){const m=h[M],o=s[m.materialIndex],c=Math.max(m.start,g.start),T=Math.min(l.count,Math.min(m.start+m.count,g.start+g.count));for(let b=c,R=T;b<R;b+=3){const w=l.getX(b),_=l.getX(b+1),E=l.getX(b+2);r=ar(this,o,e,i,u,d,p,w,_,E),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const M=Math.max(0,g.start),y=Math.min(l.count,g.start+g.count);for(let m=M,o=y;m<o;m+=3){const c=l.getX(m),T=l.getX(m+1),b=l.getX(m+2);r=ar(this,s,e,i,u,d,p,c,T,b),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(f!==void 0)if(Array.isArray(s))for(let M=0,y=h.length;M<y;M++){const m=h[M],o=s[m.materialIndex],c=Math.max(m.start,g.start),T=Math.min(f.count,Math.min(m.start+m.count,g.start+g.count));for(let b=c,R=T;b<R;b+=3){const w=b,_=b+1,E=b+2;r=ar(this,o,e,i,u,d,p,w,_,E),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const M=Math.max(0,g.start),y=Math.min(f.count,g.start+g.count);for(let m=M,o=y;m<o;m+=3){const c=m,T=m+1,b=m+2;r=ar(this,s,e,i,u,d,p,c,T,b),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}}function wf(n,e,t,i,r,a,s,l){let f;if(e.side===It?f=i.intersectTriangle(s,a,r,!0,l):f=i.intersectTriangle(r,a,s,e.side===zn,l),f===null)return null;rr.copy(l),rr.applyMatrix4(n.matrixWorld);const u=t.ray.origin.distanceTo(rr);return u<t.near||u>t.far?null:{distance:u,point:rr.clone(),object:n}}function ar(n,e,t,i,r,a,s,l,f,u){n.getVertexPosition(l,er),n.getVertexPosition(f,tr),n.getVertexPosition(u,nr);const d=wf(n,e,t,i,er,tr,nr,ro);if(d){const p=new H;$t.getBarycoord(ro,er,tr,nr,p),r&&(d.uv=$t.getInterpolatedAttribute(r,l,f,u,p,new Xe)),a&&(d.uv1=$t.getInterpolatedAttribute(a,l,f,u,p,new Xe)),s&&(d.normal=$t.getInterpolatedAttribute(s,l,f,u,p,new H),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));const h={a:l,b:f,c:u,normal:new H,materialIndex:0};$t.getNormal(er,tr,nr,h.normal),d.face=h,d.barycoord=p}return d}class Ml extends wt{constructor(e=null,t=1,i=1,r,a,s,l,f,u=lt,d=lt,p,h){super(null,s,l,f,u,d,r,a,p,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ao extends In{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ai=new tt,so=new tt,sr=[],oo=new qn,Rf=new tt,Ai=new Rt,Ti=new Bi;class lm extends Rt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ao(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Rf)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new qn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ai),oo.copy(e.boundingBox).applyMatrix4(ai),this.boundingBox.union(oo)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Bi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ai),Ti.copy(e.boundingSphere).applyMatrix4(ai),this.boundingSphere.union(Ti)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,a=i.length+1,s=e*a+1;for(let l=0;l<i.length;l++)i[l]=r[s+l]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(Ai.geometry=this.geometry,Ai.material=this.material,Ai.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ti.copy(this.boundingSphere),Ti.applyMatrix4(i),e.ray.intersectsSphere(Ti)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,ai),so.multiplyMatrices(i,ai),Ai.matrixWorld=so,Ai.raycast(e,sr);for(let s=0,l=sr.length;s<l;s++){const f=sr[s];f.instanceId=a,f.object=this,t.push(f)}sr.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ao(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ml(new Float32Array(r*this.count),r,this.count,ls,Jt));const a=this.morphTexture.source.data.data;let s=0;for(let u=0;u<i.length;u++)s+=i[u];const l=this.geometry.morphTargetsRelative?1:1-s,f=r*e;return a[f]=l,a.set(i,f+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Hn=new Bi,Cf=new Xe(.5,.5),or=new H;class Oi{constructor(e=new Cn,t=new Cn,i=new Cn,r=new Cn,a=new Cn,s=new Cn){this.planes=[e,t,i,r,a,s]}set(e,t,i,r,a,s){const l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(i),l[3].copy(r),l[4].copy(a),l[5].copy(s),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Qt,i=!1){const r=this.planes,a=e.elements,s=a[0],l=a[1],f=a[2],u=a[3],d=a[4],p=a[5],h=a[6],g=a[7],M=a[8],y=a[9],m=a[10],o=a[11],c=a[12],T=a[13],b=a[14],R=a[15];if(r[0].setComponents(u-s,g-d,o-M,R-c).normalize(),r[1].setComponents(u+s,g+d,o+M,R+c).normalize(),r[2].setComponents(u+l,g+p,o+y,R+T).normalize(),r[3].setComponents(u-l,g-p,o-y,R-T).normalize(),i)r[4].setComponents(f,h,m,b).normalize(),r[5].setComponents(u-f,g-h,o-m,R-b).normalize();else if(r[4].setComponents(u-f,g-h,o-m,R-b).normalize(),t===Qt)r[5].setComponents(u+f,g+h,o+m,R+b).normalize();else if(t===Fi)r[5].setComponents(f,h,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Hn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Hn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Hn)}intersectsSprite(e){Hn.center.set(0,0,0);const t=Cf.distanceTo(e.center);return Hn.radius=.7071067811865476+t,Hn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Hn)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(or.x=r.normal.x>0?e.max.x:e.min.x,or.y=r.normal.y>0?e.max.y:e.min.y,or.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(or)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const lo=new tt;class ms{constructor(){this.coordinateSystem=Qt,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){const a=t[r];lo.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),i[r]===void 0&&(i[r]=new Oi),i[r].setFromProjectionMatrix(lo,a.coordinateSystem,a.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Oi),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new ms().copy(this)}}class bl extends wt{constructor(e=[],t=di,i,r,a,s,l,f,u,d){super(e,t,i,r,a,s,l,f,u,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class gs extends wt{constructor(e,t,i,r,a,s,l,f,u){super(e,t,i,r,a,s,l,f,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class pi extends wt{constructor(e,t,i=on,r,a,s,l=lt,f=lt,u,d=Nn,p=1){if(d!==Nn&&d!==Ln)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:p};super(h,r,a,s,l,f,d,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new hs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class yl extends pi{constructor(e,t=on,i=di,r,a,s=lt,l=lt,f,u=Nn){const d={width:e,height:e,depth:1},p=[d,d,d,d,d,d];super(e,e,t,i,r,a,s,l,f,u),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class El extends wt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class cn extends Yn{constructor(e=1,t=1,i=1,r=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:a,depthSegments:s};const l=this;r=Math.floor(r),a=Math.floor(a),s=Math.floor(s);const f=[],u=[],d=[],p=[];let h=0,g=0;M("z","y","x",-1,-1,i,t,e,s,a,0),M("z","y","x",1,-1,i,t,-e,s,a,1),M("x","z","y",1,1,e,i,t,r,s,2),M("x","z","y",1,-1,e,i,-t,r,s,3),M("x","y","z",1,-1,e,t,i,r,a,4),M("x","y","z",-1,-1,e,t,-i,r,a,5),this.setIndex(f),this.setAttribute("position",new Sn(u,3)),this.setAttribute("normal",new Sn(d,3)),this.setAttribute("uv",new Sn(p,2));function M(y,m,o,c,T,b,R,w,_,E,I){const C=b/_,U=R/E,B=b/2,V=R/2,D=w/2,W=_+1,J=E+1;let z=0,ne=0;const K=new H;for(let j=0;j<J;j++){const ee=j*U-V;for(let be=0;be<W;be++){const Ie=be*C-B;K[y]=Ie*c,K[m]=ee*T,K[o]=D,u.push(K.x,K.y,K.z),K[y]=0,K[m]=0,K[o]=w>0?1:-1,d.push(K.x,K.y,K.z),p.push(be/_),p.push(1-j/E),z+=1}}for(let j=0;j<E;j++)for(let ee=0;ee<_;ee++){const be=h+ee+W*j,Ie=h+ee+W*(j+1),Z=h+(ee+1)+W*(j+1),me=h+(ee+1)+W*j;f.push(be,Ie,me),f.push(Ie,Z,me),ne+=6}l.addGroup(g,ne,I),g+=ne,h+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new cn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Cr extends Yn{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const a=e/2,s=t/2,l=Math.floor(i),f=Math.floor(r),u=l+1,d=f+1,p=e/l,h=t/f,g=[],M=[],y=[],m=[];for(let o=0;o<d;o++){const c=o*h-s;for(let T=0;T<u;T++){const b=T*p-a;M.push(b,-c,0),y.push(0,0,1),m.push(T/l),m.push(1-o/f)}}for(let o=0;o<f;o++)for(let c=0;c<l;c++){const T=c+u*o,b=c+u*(o+1),R=c+1+u*(o+1),w=c+1+u*o;g.push(T,b,w),g.push(b,R,w)}this.setIndex(g),this.setAttribute("position",new Sn(M,3)),this.setAttribute("normal",new Sn(y,3)),this.setAttribute("uv",new Sn(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Cr(e.width,e.height,e.widthSegments,e.heightSegments)}}function mi(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];if(co(r))r.isRenderTargetTexture?(Pe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(co(r[0])){const a=[];for(let s=0,l=r.length;s<l;s++)a[s]=r[s].clone();e[t][i]=a}else e[t][i]=r.slice();else e[t][i]=r}}return e}function Pt(n){const e={};for(let t=0;t<n.length;t++){const i=mi(n[t]);for(const r in i)e[r]=i[r]}return e}function co(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Pf(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Al(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ve.workingColorSpace}const Df={clone:mi,merge:Pt};var Lf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,If=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Xn extends _i{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Lf,this.fragmentShader=If,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=mi(e.uniforms),this.uniformsGroups=Pf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const s=this.uniforms[r].value;s&&s.isTexture?t.uniforms[r]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[r]={type:"m4",value:s.toArray()}:t.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new Be().setHex(r.value);break;case"v2":this.uniforms[i].value=new Xe().fromArray(r.value);break;case"v3":this.uniforms[i].value=new H().fromArray(r.value);break;case"v4":this.uniforms[i].value=new ot().fromArray(r.value);break;case"m3":this.uniforms[i].value=new Le().fromArray(r.value);break;case"m4":this.uniforms[i].value=new tt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Nf extends Xn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class lr extends _i{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=br,this.normalScale=new Xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class xi extends _i{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=br,this.normalScale=new Xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=rs,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Uf extends _i{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Vc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Ff extends _i{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class _s extends bt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Be(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class cm extends _s{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Be(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const sa=new tt,fo=new H,uo=new H;class Tl{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Xe(512,512),this.mapType=kt,this.map=null,this.mapPass=null,this.matrix=new tt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Oi,this._frameExtents=new Xe(1,1),this._viewportCount=1,this._viewports=[new ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;fo.setFromMatrixPosition(e.matrixWorld),t.position.copy(fo),uo.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(uo),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){sa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(sa,e.coordinateSystem,e.reversedDepth);const a=this._frameExtents,s=r?r.z/a.x:1,l=r?r.w/a.y:1,f=r?r.x/a.x:0,u=r?r.y/a.y:0;e.coordinateSystem===Fi||e.reversedDepth?t.set(.5*s,0,0,.5*s+f,0,.5*l,0,.5*l+u,0,0,1,0,0,0,0,1):t.set(.5*s,0,0,.5*s+f,0,.5*l,0,.5*l+u,0,0,.5,.5,0,0,0,1),t.multiply(sa)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const cr=new H,fr=new gi,tn=new H;class wl extends bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new tt,this.projectionMatrix=new tt,this.projectionMatrixInverse=new tt,this.coordinateSystem=Qt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(cr,fr,tn),tn.x===1&&tn.y===1&&tn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(cr,fr,tn.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(cr,fr,tn),tn.x===1&&tn.y===1&&tn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(cr,fr,tn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Rn=new H,ho=new Xe,po=new Xe;class Zt extends wl{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Qa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(kr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Qa*2*Math.atan(Math.tan(kr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Rn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Rn.x,Rn.y).multiplyScalar(-e/Rn.z),Rn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Rn.x,Rn.y).multiplyScalar(-e/Rn.z)}getViewSize(e,t){return this.getViewBounds(e,ho,po),t.subVectors(po,ho)}setViewOffset(e,t,i,r,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(kr*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,a=-.5*r;const s=this.view;if(this.view!==null&&this.view.enabled){const f=s.fullWidth,u=s.fullHeight;a+=s.offsetX*r/f,t-=s.offsetY*i/u,r*=s.width/f,i*=s.height/u}const l=this.filmOffset;l!==0&&(a+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Of extends Tl{constructor(){super(new Zt(90,1,.5,500)),this.isPointLightShadow=!0}}class fm extends _s{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Of}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Rl extends wl{constructor(e=-1,t=1,i=1,r=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let a=i-e,s=i+e,l=r+t,f=r-t;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=u*this.view.offsetX,s=a+u*this.view.width,l-=d*this.view.offsetY,f=l-d*this.view.height}this.projectionMatrix.makeOrthographic(a,s,l,f,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class kf extends Tl{constructor(){super(new Rl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class um extends _s{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.target=new bt,this.shadow=new kf}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const si=-90,oi=1;class ja extends bt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Zt(si,oi,e,t);r.layers=this.layers,this.add(r);const a=new Zt(si,oi,e,t);a.layers=this.layers,this.add(a);const s=new Zt(si,oi,e,t);s.layers=this.layers,this.add(s);const l=new Zt(si,oi,e,t);l.layers=this.layers,this.add(l);const f=new Zt(si,oi,e,t);f.layers=this.layers,this.add(f);const u=new Zt(si,oi,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,a,s,l,f]=t;for(const u of t)this.remove(u);if(e===Qt)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),f.up.set(0,1,0),f.lookAt(0,0,-1);else if(e===Fi)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),f.up.set(0,-1,0),f.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[a,s,l,f,u,d]=this.children,p=e.getRenderTarget(),h=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),M=e.xr.enabled;e.xr.enabled=!1;const y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,1,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,2,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,3,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(i,4,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),i.texture.mipmapsAutoUpdate=y,e.setRenderTarget(i,5,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(p,h,g),e.xr.enabled=M,i.texture.needsPMREMUpdate=!0}}class Bf extends Zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const mo=new tt;class dm{constructor(e,t,i=0,r=1/0){this.ray=new Sl(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new ps,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):qe("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return mo.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(mo),this}intersectObject(e,t=!0,i=[]){return es(e,this,i,t),i.sort(go),i}intersectObjects(e,t=!0,i=[]){for(let r=0,a=e.length;r<a;r++)es(e[r],this,i,t);return i.sort(go),i}}function go(n,e){return n.distance-e.distance}function es(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){const a=n.children;for(let s=0,l=a.length;s<l;s++)es(a[s],e,t,!0)}}function _o(n,e,t,i){const r=Gf(i);switch(t){case cl:return n*e;case ls:return n*e/r.components*r.byteLength;case cs:return n*e/r.components*r.byteLength;case Wn:return n*e*2/r.components*r.byteLength;case fs:return n*e*2/r.components*r.byteLength;case fl:return n*e*3/r.components*r.byteLength;case an:return n*e*4/r.components*r.byteLength;case us:return n*e*4/r.components*r.byteLength;case pr:case mr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case gr:case _r:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ya:case Aa:return Math.max(n,16)*Math.max(e,8)/4;case ba:case Ea:return Math.max(n,8)*Math.max(e,8)/2;case Ta:case wa:case Ca:case Pa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ra:case Sr:case Da:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case La:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ia:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Na:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Ua:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Fa:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Oa:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case ka:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Ba:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Ga:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Ha:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case za:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Va:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Wa:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Xa:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Ka:case qa:case Ya:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Za:case $a:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Mr:case Ja:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Gf(n){switch(n){case kt:case al:return{byteLength:1,components:1};case Ui:case sl:case ln:return{byteLength:2,components:1};case ss:case os:return{byteLength:2,components:4};case on:case as:case Jt:return{byteLength:4,components:1};case ol:case ll:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:is}}));typeof window<"u"&&(window.__THREE__?Pe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=is);function Cl(){let n=null,e=!1,t=null,i=null;function r(a,s){i=n.requestAnimationFrame(r),t(a,s)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){n=a}}}function Hf(n){const e=new WeakMap;function t(l,f){const u=l.array,d=l.usage,p=u.byteLength,h=n.createBuffer();n.bindBuffer(f,h),n.bufferData(f,u,d),l.onUploadCallback();let g;if(u instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)g=n.HALF_FLOAT;else if(u instanceof Uint16Array)l.isFloat16BufferAttribute?g=n.HALF_FLOAT:g=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)g=n.SHORT;else if(u instanceof Uint32Array)g=n.UNSIGNED_INT;else if(u instanceof Int32Array)g=n.INT;else if(u instanceof Int8Array)g=n.BYTE;else if(u instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:h,type:g,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:p}}function i(l,f,u){const d=f.array,p=f.updateRanges;if(n.bindBuffer(u,l),p.length===0)n.bufferSubData(u,0,d);else{p.sort((g,M)=>g.start-M.start);let h=0;for(let g=1;g<p.length;g++){const M=p[h],y=p[g];y.start<=M.start+M.count+1?M.count=Math.max(M.count,y.start+y.count-M.start):(++h,p[h]=y)}p.length=h+1;for(let g=0,M=p.length;g<M;g++){const y=p[g];n.bufferSubData(u,y.start*d.BYTES_PER_ELEMENT,d,y.start,y.count)}f.clearUpdateRanges()}f.onUploadCallback()}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);const f=e.get(l);f&&(n.deleteBuffer(f.buffer),e.delete(l))}function s(l,f){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const u=e.get(l);if(u===void 0)e.set(l,t(l,f));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,f),u.version=l.version}}return{get:r,remove:a,update:s}}var zf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Vf=`#ifdef USE_ALPHAHASH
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
#endif`,Wf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Kf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,qf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Yf=`#ifdef USE_AOMAP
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
#endif`,Zf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$f=`#ifdef USE_BATCHING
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
#endif`,Jf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Qf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,jf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,eu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,tu=`#ifdef USE_IRIDESCENCE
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
#endif`,nu=`#ifdef USE_BUMPMAP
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
#endif`,iu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ru=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,au=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,su=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ou=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,lu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,cu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,fu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,uu=`#define PI 3.141592653589793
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
} // validated`,du=`vec3 transformedNormal = objectNormal;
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
#endif`,hu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,pu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_u="gl_FragColor = linearToOutputTexel( gl_FragColor );",xu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vu=`#ifdef USE_ENVMAP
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
#endif`,Su=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Mu=`#ifdef USE_ENVMAP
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
#endif`,bu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,yu=`#ifdef USE_ENVMAP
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
#endif`,Eu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Au=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Tu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,wu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ru=`#ifdef USE_GRADIENTMAP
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
}`,Cu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Pu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Du=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Lu=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Iu=`#ifdef USE_ENVMAP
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
#endif`,Nu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Uu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Fu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ou=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ku=`PhysicalMaterial material;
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
#endif`,Bu=`uniform sampler2D dfgLUT;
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
}`,Gu=`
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
#endif`,Hu=`#if defined( RE_IndirectDiffuse )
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
#endif`,zu=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vu=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Wu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ku=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Yu=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Zu=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$u=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ju=`#if defined( USE_POINTS_UV )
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
#endif`,Qu=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ju=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ed=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,td=`#if defined( USE_MORPHCOLORS )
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
#endif`,nd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,id=`#ifdef USE_MORPHTARGETS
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
#endif`,rd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ad=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,sd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,od=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ld=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,fd=`#ifdef USE_NORMALMAP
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
#endif`,ud=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,dd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,hd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,pd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,md=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,gd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,_d=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,vd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Sd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Md=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,bd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,yd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ed=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ad=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Td=`float getShadowMask() {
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
}`,wd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Rd=`#ifdef USE_SKINNING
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
#endif`,Cd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Pd=`#ifdef USE_SKINNING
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
#endif`,Dd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ld=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Id=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Nd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ud=`#ifdef USE_TRANSMISSION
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
#endif`,Fd=`#ifdef USE_TRANSMISSION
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
#endif`,Od=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Hd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,zd=`uniform sampler2D t2D;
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
}`,Vd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wd=`uniform float backgroundBlurriness;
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
}`,Xd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kd=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qd=`#include <common>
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
}`,Yd=`#if DEPTH_PACKING == 3200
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
}`,Zd=`#define DISTANCE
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
}`,$d=`#define DISTANCE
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
}`,Jd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Qd=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jd=`uniform float scale;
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
}`,eh=`uniform vec3 diffuse;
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
}`,th=`#include <common>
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
}`,nh=`uniform vec3 diffuse;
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
}`,ih=`#define LAMBERT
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
}`,rh=`#define LAMBERT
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
}`,ah=`#define MATCAP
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
}`,sh=`#define MATCAP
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
}`,oh=`#define NORMAL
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
}`,lh=`#define NORMAL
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
}`,ch=`#define PHONG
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
}`,fh=`#define PHONG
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
}`,uh=`#define STANDARD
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
}`,dh=`#define STANDARD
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
}`,hh=`#define TOON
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
}`,ph=`#define TOON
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
}`,mh=`uniform float size;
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
}`,gh=`uniform vec3 diffuse;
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
}`,_h=`#include <common>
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
}`,xh=`uniform vec3 color;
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
}`,vh=`uniform float rotation;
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
}`,Sh=`uniform vec3 diffuse;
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
}`,ke={alphahash_fragment:zf,alphahash_pars_fragment:Vf,alphamap_fragment:Wf,alphamap_pars_fragment:Xf,alphatest_fragment:Kf,alphatest_pars_fragment:qf,aomap_fragment:Yf,aomap_pars_fragment:Zf,batching_pars_vertex:$f,batching_vertex:Jf,begin_vertex:Qf,beginnormal_vertex:jf,bsdfs:eu,iridescence_fragment:tu,bumpmap_pars_fragment:nu,clipping_planes_fragment:iu,clipping_planes_pars_fragment:ru,clipping_planes_pars_vertex:au,clipping_planes_vertex:su,color_fragment:ou,color_pars_fragment:lu,color_pars_vertex:cu,color_vertex:fu,common:uu,defaultnormal_vertex:du,displacementmap_pars_vertex:hu,displacementmap_vertex:pu,emissivemap_fragment:mu,emissivemap_pars_fragment:gu,colorspace_fragment:_u,colorspace_pars_fragment:xu,envmap_fragment:vu,envmap_common_pars_fragment:Su,envmap_pars_fragment:Mu,envmap_pars_vertex:bu,envmap_physical_pars_fragment:Iu,envmap_vertex:yu,fog_vertex:Eu,fog_pars_vertex:Au,fog_fragment:Tu,fog_pars_fragment:wu,gradientmap_pars_fragment:Ru,lightmap_pars_fragment:Cu,lights_lambert_fragment:Pu,lights_lambert_pars_fragment:Du,lights_pars_begin:Lu,lights_toon_fragment:Nu,lights_toon_pars_fragment:Uu,lights_phong_fragment:Fu,lights_phong_pars_fragment:Ou,lights_physical_fragment:ku,lights_physical_pars_fragment:Bu,lights_fragment_begin:Gu,lights_fragment_maps:Hu,lights_fragment_end:zu,lightprobes_pars_fragment:Vu,logdepthbuf_fragment:Wu,logdepthbuf_pars_fragment:Xu,logdepthbuf_pars_vertex:Ku,logdepthbuf_vertex:qu,map_fragment:Yu,map_pars_fragment:Zu,map_particle_fragment:$u,map_particle_pars_fragment:Ju,metalnessmap_fragment:Qu,metalnessmap_pars_fragment:ju,morphinstance_vertex:ed,morphcolor_vertex:td,morphnormal_vertex:nd,morphtarget_pars_vertex:id,morphtarget_vertex:rd,normal_fragment_begin:ad,normal_fragment_maps:sd,normal_pars_fragment:od,normal_pars_vertex:ld,normal_vertex:cd,normalmap_pars_fragment:fd,clearcoat_normal_fragment_begin:ud,clearcoat_normal_fragment_maps:dd,clearcoat_pars_fragment:hd,iridescence_pars_fragment:pd,opaque_fragment:md,packing:gd,premultiplied_alpha_fragment:_d,project_vertex:xd,dithering_fragment:vd,dithering_pars_fragment:Sd,roughnessmap_fragment:Md,roughnessmap_pars_fragment:bd,shadowmap_pars_fragment:yd,shadowmap_pars_vertex:Ed,shadowmap_vertex:Ad,shadowmask_pars_fragment:Td,skinbase_vertex:wd,skinning_pars_vertex:Rd,skinning_vertex:Cd,skinnormal_vertex:Pd,specularmap_fragment:Dd,specularmap_pars_fragment:Ld,tonemapping_fragment:Id,tonemapping_pars_fragment:Nd,transmission_fragment:Ud,transmission_pars_fragment:Fd,uv_pars_fragment:Od,uv_pars_vertex:kd,uv_vertex:Bd,worldpos_vertex:Gd,background_vert:Hd,background_frag:zd,backgroundCube_vert:Vd,backgroundCube_frag:Wd,cube_vert:Xd,cube_frag:Kd,depth_vert:qd,depth_frag:Yd,distance_vert:Zd,distance_frag:$d,equirect_vert:Jd,equirect_frag:Qd,linedashed_vert:jd,linedashed_frag:eh,meshbasic_vert:th,meshbasic_frag:nh,meshlambert_vert:ih,meshlambert_frag:rh,meshmatcap_vert:ah,meshmatcap_frag:sh,meshnormal_vert:oh,meshnormal_frag:lh,meshphong_vert:ch,meshphong_frag:fh,meshphysical_vert:uh,meshphysical_frag:dh,meshtoon_vert:hh,meshtoon_frag:ph,points_vert:mh,points_frag:gh,shadow_vert:_h,shadow_frag:xh,sprite_vert:vh,sprite_frag:Sh},pe={common:{diffuse:{value:new Be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Le},alphaMap:{value:null},alphaMapTransform:{value:new Le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Le}},envmap:{envMap:{value:null},envMapRotation:{value:new Le},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Le},normalScale:{value:new Xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Le},alphaTest:{value:0},uvTransform:{value:new Le}},sprite:{diffuse:{value:new Be(16777215)},opacity:{value:1},center:{value:new Xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Le},alphaMap:{value:null},alphaMapTransform:{value:new Le},alphaTest:{value:0}}},rn={basic:{uniforms:Pt([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.fog]),vertexShader:ke.meshbasic_vert,fragmentShader:ke.meshbasic_frag},lambert:{uniforms:Pt([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new Be(0)},envMapIntensity:{value:1}}]),vertexShader:ke.meshlambert_vert,fragmentShader:ke.meshlambert_frag},phong:{uniforms:Pt([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new Be(0)},specular:{value:new Be(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ke.meshphong_vert,fragmentShader:ke.meshphong_frag},standard:{uniforms:Pt([pe.common,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.roughnessmap,pe.metalnessmap,pe.fog,pe.lights,{emissive:{value:new Be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag},toon:{uniforms:Pt([pe.common,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.gradientmap,pe.fog,pe.lights,{emissive:{value:new Be(0)}}]),vertexShader:ke.meshtoon_vert,fragmentShader:ke.meshtoon_frag},matcap:{uniforms:Pt([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,{matcap:{value:null}}]),vertexShader:ke.meshmatcap_vert,fragmentShader:ke.meshmatcap_frag},points:{uniforms:Pt([pe.points,pe.fog]),vertexShader:ke.points_vert,fragmentShader:ke.points_frag},dashed:{uniforms:Pt([pe.common,pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ke.linedashed_vert,fragmentShader:ke.linedashed_frag},depth:{uniforms:Pt([pe.common,pe.displacementmap]),vertexShader:ke.depth_vert,fragmentShader:ke.depth_frag},normal:{uniforms:Pt([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,{opacity:{value:1}}]),vertexShader:ke.meshnormal_vert,fragmentShader:ke.meshnormal_frag},sprite:{uniforms:Pt([pe.sprite,pe.fog]),vertexShader:ke.sprite_vert,fragmentShader:ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ke.background_vert,fragmentShader:ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Le}},vertexShader:ke.backgroundCube_vert,fragmentShader:ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ke.cube_vert,fragmentShader:ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ke.equirect_vert,fragmentShader:ke.equirect_frag},distance:{uniforms:Pt([pe.common,pe.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ke.distance_vert,fragmentShader:ke.distance_frag},shadow:{uniforms:Pt([pe.lights,pe.fog,{color:{value:new Be(0)},opacity:{value:1}}]),vertexShader:ke.shadow_vert,fragmentShader:ke.shadow_frag}};rn.physical={uniforms:Pt([rn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Le},clearcoatNormalScale:{value:new Xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Le},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Le},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Le},sheen:{value:0},sheenColor:{value:new Be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Le},transmissionSamplerSize:{value:new Xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Le},attenuationDistance:{value:0},attenuationColor:{value:new Be(0)},specularColor:{value:new Be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Le},anisotropyVector:{value:new Xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Le}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag};const ur={r:0,b:0,g:0},Mh=new tt,Pl=new Le;Pl.set(-1,0,0,0,1,0,0,0,1);function bh(n,e,t,i,r,a){const s=new Be(0);let l=r===!0?0:1,f,u,d=null,p=0,h=null;function g(c){let T=c.isScene===!0?c.background:null;if(T&&T.isTexture){const b=c.backgroundBlurriness>0;T=e.get(T,b)}return T}function M(c){let T=!1;const b=g(c);b===null?m(s,l):b&&b.isColor&&(m(b,1),T=!0);const R=n.xr.getEnvironmentBlendMode();R==="additive"?t.buffers.color.setClear(0,0,0,1,a):R==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(n.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(c,T){const b=g(T);b&&b.isCubeTexture?(u===void 0&&(u=new Rt(new cn(1,1,1),new Xn({name:"BackgroundCubeMaterial",uniforms:mi(rn.backgroundCube.uniforms),vertexShader:rn.backgroundCube.vertexShader,fragmentShader:rn.backgroundCube.fragmentShader,side:It,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(R,w,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=b,u.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Mh.makeRotationFromEuler(T.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(Pl),u.material.toneMapped=Ve.getTransfer(b.colorSpace)!==Qe,(d!==b||p!==b.version||h!==n.toneMapping)&&(u.material.needsUpdate=!0,d=b,p=b.version,h=n.toneMapping),u.layers.enableAll(),c.unshift(u,u.geometry,u.material,0,0,null)):b&&b.isTexture&&(f===void 0&&(f=new Rt(new Cr(2,2),new Xn({name:"BackgroundMaterial",uniforms:mi(rn.background.uniforms),vertexShader:rn.background.vertexShader,fragmentShader:rn.background.fragmentShader,side:zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),Object.defineProperty(f.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(f)),f.material.uniforms.t2D.value=b,f.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,f.material.toneMapped=Ve.getTransfer(b.colorSpace)!==Qe,b.matrixAutoUpdate===!0&&b.updateMatrix(),f.material.uniforms.uvTransform.value.copy(b.matrix),(d!==b||p!==b.version||h!==n.toneMapping)&&(f.material.needsUpdate=!0,d=b,p=b.version,h=n.toneMapping),f.layers.enableAll(),c.unshift(f,f.geometry,f.material,0,0,null))}function m(c,T){c.getRGB(ur,Al(n)),t.buffers.color.setClear(ur.r,ur.g,ur.b,T,a)}function o(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0)}return{getClearColor:function(){return s},setClearColor:function(c,T=1){s.set(c),l=T,m(s,l)},getClearAlpha:function(){return l},setClearAlpha:function(c){l=c,m(s,l)},render:M,addToRenderList:y,dispose:o}}function yh(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=h(null);let a=r,s=!1;function l(U,B,V,D,W){let J=!1;const z=p(U,D,V,B);a!==z&&(a=z,u(a.object)),J=g(U,D,V,W),J&&M(U,D,V,W),W!==null&&e.update(W,n.ELEMENT_ARRAY_BUFFER),(J||s)&&(s=!1,b(U,B,V,D),W!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function f(){return n.createVertexArray()}function u(U){return n.bindVertexArray(U)}function d(U){return n.deleteVertexArray(U)}function p(U,B,V,D){const W=D.wireframe===!0;let J=i[B.id];J===void 0&&(J={},i[B.id]=J);const z=U.isInstancedMesh===!0?U.id:0;let ne=J[z];ne===void 0&&(ne={},J[z]=ne);let K=ne[V.id];K===void 0&&(K={},ne[V.id]=K);let j=K[W];return j===void 0&&(j=h(f()),K[W]=j),j}function h(U){const B=[],V=[],D=[];for(let W=0;W<t;W++)B[W]=0,V[W]=0,D[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:V,attributeDivisors:D,object:U,attributes:{},index:null}}function g(U,B,V,D){const W=a.attributes,J=B.attributes;let z=0;const ne=V.getAttributes();for(const K in ne)if(ne[K].location>=0){const ee=W[K];let be=J[K];if(be===void 0&&(K==="instanceMatrix"&&U.instanceMatrix&&(be=U.instanceMatrix),K==="instanceColor"&&U.instanceColor&&(be=U.instanceColor)),ee===void 0||ee.attribute!==be||be&&ee.data!==be.data)return!0;z++}return a.attributesNum!==z||a.index!==D}function M(U,B,V,D){const W={},J=B.attributes;let z=0;const ne=V.getAttributes();for(const K in ne)if(ne[K].location>=0){let ee=J[K];ee===void 0&&(K==="instanceMatrix"&&U.instanceMatrix&&(ee=U.instanceMatrix),K==="instanceColor"&&U.instanceColor&&(ee=U.instanceColor));const be={};be.attribute=ee,ee&&ee.data&&(be.data=ee.data),W[K]=be,z++}a.attributes=W,a.attributesNum=z,a.index=D}function y(){const U=a.newAttributes;for(let B=0,V=U.length;B<V;B++)U[B]=0}function m(U){o(U,0)}function o(U,B){const V=a.newAttributes,D=a.enabledAttributes,W=a.attributeDivisors;V[U]=1,D[U]===0&&(n.enableVertexAttribArray(U),D[U]=1),W[U]!==B&&(n.vertexAttribDivisor(U,B),W[U]=B)}function c(){const U=a.newAttributes,B=a.enabledAttributes;for(let V=0,D=B.length;V<D;V++)B[V]!==U[V]&&(n.disableVertexAttribArray(V),B[V]=0)}function T(U,B,V,D,W,J,z){z===!0?n.vertexAttribIPointer(U,B,V,W,J):n.vertexAttribPointer(U,B,V,D,W,J)}function b(U,B,V,D){y();const W=D.attributes,J=V.getAttributes(),z=B.defaultAttributeValues;for(const ne in J){const K=J[ne];if(K.location>=0){let j=W[ne];if(j===void 0&&(ne==="instanceMatrix"&&U.instanceMatrix&&(j=U.instanceMatrix),ne==="instanceColor"&&U.instanceColor&&(j=U.instanceColor)),j!==void 0){const ee=j.normalized,be=j.itemSize,Ie=e.get(j);if(Ie===void 0)continue;const Z=Ie.buffer,me=Ie.type,ve=Ie.bytesPerElement,we=me===n.INT||me===n.UNSIGNED_INT||j.gpuType===as;if(j.isInterleavedBufferAttribute){const ge=j.data,Ue=ge.isInterleavedBuffer===!0?ge.stride:ge.itemSize,ct=j.offset;if(ge.isInstancedInterleavedBuffer||ge.isInstancedBufferAttribute){for(let Ce=0;Ce<K.locationSize;Ce++)o(K.location+Ce,ge.meshPerAttribute);U.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let Ce=0;Ce<K.locationSize;Ce++)m(K.location+Ce);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let Ce=0;Ce<K.locationSize;Ce++)T(K.location+Ce,be/K.locationSize,me,ee,Ue*ve,(ct+be/K.locationSize*Ce)*ve,we)}else{if(j.isInstancedBufferAttribute){for(let ge=0;ge<K.locationSize;ge++)o(K.location+ge,j.meshPerAttribute);U.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let ge=0;ge<K.locationSize;ge++)m(K.location+ge);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let ge=0;ge<K.locationSize;ge++)T(K.location+ge,be/K.locationSize,me,ee,be*ve,be/K.locationSize*ge*ve,we)}}else if(z!==void 0){const ee=z[ne];if(ee!==void 0)switch(ee.length){case 2:n.vertexAttrib2fv(K.location,ee);break;case 3:n.vertexAttrib3fv(K.location,ee);break;case 4:n.vertexAttrib4fv(K.location,ee);break;default:n.vertexAttrib1fv(K.location,ee)}}}}c()}function R(){I();for(const U in i){const B=i[U];for(const V in B){const D=B[V];for(const W in D){const J=D[W];for(const z in J)d(J[z].object),delete J[z];delete D[W]}}delete i[U]}}function w(U){if(i[U.id]===void 0)return;const B=i[U.id];for(const V in B){const D=B[V];for(const W in D){const J=D[W];for(const z in J)d(J[z].object),delete J[z];delete D[W]}}delete i[U.id]}function _(U){for(const B in i){const V=i[B];for(const D in V){const W=V[D];if(W[U.id]===void 0)continue;const J=W[U.id];for(const z in J)d(J[z].object),delete J[z];delete W[U.id]}}}function E(U){for(const B in i){const V=i[B],D=U.isInstancedMesh===!0?U.id:0,W=V[D];if(W!==void 0){for(const J in W){const z=W[J];for(const ne in z)d(z[ne].object),delete z[ne];delete W[J]}delete V[D],Object.keys(V).length===0&&delete i[B]}}}function I(){C(),s=!0,a!==r&&(a=r,u(a.object))}function C(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:l,reset:I,resetDefaultState:C,dispose:R,releaseStatesOfGeometry:w,releaseStatesOfObject:E,releaseStatesOfProgram:_,initAttributes:y,enableAttribute:m,disableUnusedAttributes:c}}function Eh(n,e,t){let i;function r(f){i=f}function a(f,u){n.drawArrays(i,f,u),t.update(u,i,1)}function s(f,u,d){d!==0&&(n.drawArraysInstanced(i,f,u,d),t.update(u,i,d))}function l(f,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,f,0,u,0,d);let h=0;for(let g=0;g<d;g++)h+=u[g];t.update(h,i,1)}this.setMode=r,this.render=a,this.renderInstances=s,this.renderMultiDraw=l}function Ah(n,e,t,i){let r;function a(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const _=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function s(_){return!(_!==an&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(_){const E=_===ln&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==kt&&_!==Jt&&!E&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function f(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp";const d=f(u);d!==u&&(Pe("WebGLRenderer:",u,"not supported, using",d,"instead."),u=d);const p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&p===!1;t.reversedDepthBuffer===!0&&p===!1&&Pe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&p===!0&&Pe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const g=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),M=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),o=n.getParameter(n.MAX_VERTEX_ATTRIBS),c=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:f,textureFormatReadable:s,textureTypeReadable:l,precision:u,logarithmicDepthBuffer:h,reversedDepthBuffer:p,maxTextures:g,maxVertexTextures:M,maxTextureSize:y,maxCubemapSize:m,maxAttributes:o,maxVertexUniforms:c,maxVaryings:T,maxFragmentUniforms:b,maxSamples:R,samples:w}}function Th(n){const e=this;let t=null,i=0,r=!1,a=!1;const s=new Cn,l=new Le,f={value:null,needsUpdate:!1};this.uniform=f,this.numPlanes=0,this.numIntersection=0,this.init=function(p,h){const g=p.length!==0||h||i!==0||r;return r=h,i=p.length,g},this.beginShadows=function(){a=!0,d(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(p,h){t=d(p,h,0)},this.setState=function(p,h,g){const M=p.clippingPlanes,y=p.clipIntersection,m=p.clipShadows,o=n.get(p);if(!r||M===null||M.length===0||a&&!m)a?d(null):u();else{const c=a?0:i,T=c*4;let b=o.clippingState||null;f.value=b,b=d(M,h,T,g);for(let R=0;R!==T;++R)b[R]=t[R];o.clippingState=b,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=c}};function u(){f.value!==t&&(f.value=t,f.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(p,h,g,M){const y=p!==null?p.length:0;let m=null;if(y!==0){if(m=f.value,M!==!0||m===null){const o=g+y*4,c=h.matrixWorldInverse;l.getNormalMatrix(c),(m===null||m.length<o)&&(m=new Float32Array(o));for(let T=0,b=g;T!==y;++T,b+=4)s.copy(p[T]).applyMatrix4(c,l),s.normal.toArray(m,b),m[b+3]=s.constant}f.value=m,f.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}class xs extends sn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new bl(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new cn(5,5,5),a=new Xn({name:"CubemapFromEquirect",uniforms:mi(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:It,blending:ci});a.uniforms.tEquirect.value=t;const s=new Rt(r,a),l=t.minFilter;return t.minFilter===Dn&&(t.minFilter=Lt),new ja(1,10,this).update(e,s),t.minFilter=l,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,i,r);e.setRenderTarget(a)}}const xo=256,wh=3,Rh=20,Dl=256,Ll=16,Ch=3,Ph=new H,Dh=new Be;class Tr{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ja(1,10,null),this._boxMesh=new Rt(new cn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,a={}){const{size:s=256,position:l=Ph}=a,f=this._renderer;this._setSize(s);const u=this._allocateTarget(),d=this._getSourceTarget(!0);t>0&&(d.texture.mipmapsAutoUpdate=!1);const p=f.autoClear,h=f.autoClearColor,g=f.autoClearDepth,M=f.autoClearStencil,y=e.background;f.autoClear=!0,f.autoClearColor=!0,f.autoClearDepth=!0,f.autoClearStencil=!0,y===null&&(e.background=f.getClearColor(Dh));const m=new ja(i,r,d);return m.position.copy(l),m.update(f,e),f.autoClear=p,f.autoClearColor=h,f.autoClearDepth=g,f.autoClearStencil=M,e.background=y,t>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(u,t)),this._applyPMREM(u),u}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Mo(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=So(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(xo,rf(e))}_fromTexture(e,t){e.mapping===di||e.mapping===Ni?this._setSize(e.image.length===0?xo:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=vo(e,!1,!1),i=Math.log2(e)-wh;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=vo(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){const r=this._boxMesh,a=this._cubeCamera;r.material=i,a.renderTarget=e,a.activeMipmapLevel=t;const s=e.width>>t;e.viewport.set(0,0,s,s),a.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===di||e.mapping===Ni?(this._cubemapMaterial===null&&(this._cubemapMaterial=Mo()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=So()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Lh(),this._integrationMaterial=Ih());const t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/Ll);for(let s=0;s<=i;s++){const l=Tr.lodToRoughness(s,i);if(s>i-Ch)a.roughness.value=l,this._renderCube(e,s,this._integrationMaterial);else{const f=l>0?Math.log2(t)+.5*Math.log2(6/(Dl*Math.pow(l,4)))+.5:0;r.roughness.value=l,r.lodBias.value=f,this._renderCube(e,s,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Nh());const i=this._blurMaterial,r=i.uniforms,a=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=a.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(a,0,i)}}function vo(n,e,t){return new xs(n,{minFilter:Dn,generateMipmaps:e,type:ln,colorSpace:yr,depthBuffer:t})}function Gi(n,e,t){return new Xn({name:n,uniforms:e,vertexShader:ke.cube_vert,fragmentShader:t,side:It,blending:ci,depthTest:!1,depthWrite:!1})}function Lh(){return Gi("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Dl}u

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
	`)}function Ih(){return Gi("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ll}},`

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
	`)}function Nh(){return Gi("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Rh}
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
	`)}function So(){return Gi("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Mo(){return Gi("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Uh(n){let e=new WeakMap,t=new WeakMap,i=null;function r(h,g=!1){return h==null?null:g?s(h):a(h)}function a(h){if(h&&h.isTexture){const g=h.mapping;if(g===Nr||g===Ur)if(e.has(h)){const M=e.get(h).texture;return l(M,h.mapping)}else{const M=h.image;if(M&&M.height>0){const y=new xs(M.height);return y.fromEquirectangularTexture(n,h),e.set(h,y),h.addEventListener("dispose",u),l(y.texture,h.mapping)}else return null}}return h}function s(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){const g=h.mapping,M=g===Nr||g===Ur,y=g===di||g===Ni;if(M||y){let m=t.get(h);const o=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==o)return i===null&&(i=new Tr(n)),m=M?i.fromEquirectangular(h,m):i.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{const c=h.image;return M&&c&&c.height>0||y&&c&&f(c)?(i===null&&(i=new Tr(n)),m=M?i.fromEquirectangular(h):i.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",d),m.texture):null}}}return h}function l(h,g){return g===Nr?h.mapping=di:g===Ur&&(h.mapping=Ni),h}function f(h){let g=0;const M=6;for(let y=0;y<M;y++)h[y]!==void 0&&g++;return g===M}function u(h){const g=h.target;g.removeEventListener("dispose",u);const M=e.get(g);M!==void 0&&(e.delete(g),M.dispose())}function d(h){const g=h.target;g.removeEventListener("dispose",d);const M=t.get(g);M!==void 0&&(t.delete(g),M.dispose())}function p(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:p}}function Fh(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&xr("WebGLRenderer: "+i+" extension not supported."),r}}}function Oh(n,e,t,i){const r={},a=new WeakMap,s=new FinalizationRegistry(M=>delete r[M]);function l(M){f(M.target)}function f(M){M.index!==null&&e.remove(M.index);for(const m in M.attributes)e.remove(M.attributes[m]);M.removeEventListener("dispose",l),delete r[M.id],s.unregister(M);const y=a.get(M);y&&(e.remove(y),a.delete(M)),i.releaseStatesOfGeometry(M),M.isInstancedBufferGeometry===!0&&delete M._maxInstanceCount,t.memory.geometries--}function u(M,y){return r[y.id]!==void 0||(y.addEventListener("dispose",l),r[y.id]=new WeakRef(y),s.register(y,y.id,y),t.memory.geometries++),y}function d(M){const y=M.attributes;for(const m in y)e.update(y[m],n.ARRAY_BUFFER)}function p(M){const y=M.index,m=M.attributes.position;let o=0;if(m===void 0)return;const c=y!==null?y.array.length:m.array.length/3-1,T=m.count>=65535?vl:xl,b=new T(Math.ceil(c/3)*6,1),R=b.array;if(y!==null){const _=y.array;o=y.version;for(let E=0,I=0;E<c;E+=3){const C=_[E+0],U=_[E+1],B=_[E+2];R[I++]=C,R[I++]=U,R[I++]=U,R[I++]=B,R[I++]=B,R[I++]=C}}else{o=m.version;for(let _=0,E=0;_<c;_+=3){const I=_+0,C=_+1,U=_+2;R[E++]=I,R[E++]=C,R[E++]=C,R[E++]=U,R[E++]=U,R[E++]=I}}b.version=o;const w=a.get(M);w&&e.remove(w),a.set(M,b)}function h(M){const y=a.get(M);if(y){const m=M.index;m!==null&&y.version<m.version&&p(M)}else p(M);return a.get(M)}function g(){for(const M in r){const y=r[M].deref();y!==void 0&&f(y)}}return{get:u,update:d,getWireframeAttribute:h,dispose:g}}function kh(n,e,t){let i;function r(p){i=p}let a,s;function l(p){a=p.type,s=p.bytesPerElement}function f(p,h){n.drawElements(i,h,a,p*s),t.update(h,i,1)}function u(p,h,g){g!==0&&(n.drawElementsInstanced(i,h,a,p*s,g),t.update(h,i,g))}function d(p,h,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,a,p,0,g);let y=0;for(let m=0;m<g;m++)y+=h[m];t.update(y,i,1)}this.setMode=r,this.setIndex=l,this.render=f,this.renderInstances=u,this.renderMultiDraw=d}function Bh(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,s,l){switch(t.calls++,s){case n.TRIANGLES:t.triangles+=l*(a/3);break;case n.LINES:t.lines+=l*(a/2);break;case n.LINE_STRIP:t.lines+=l*(a-1);break;case n.LINE_LOOP:t.lines+=l*a;break;case n.POINTS:t.points+=l*a;break;default:qe("WebGLInfo: Unknown draw mode:",s);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Gh(n,e,t){const i=new WeakMap,r=new ot;function a(s,l,f){const u=s.morphTargetInfluences,d=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,p=d!==void 0?d.length:0;let h=i.get(l);if(h===void 0||h.count!==p){let I=function(){_.dispose(),i.delete(l),l.removeEventListener("dispose",I)};h!==void 0&&h.texture.dispose();const g=l.morphAttributes.position!==void 0,M=l.morphAttributes.normal!==void 0,y=l.morphAttributes.color!==void 0,m=l.morphAttributes.position||[],o=l.morphAttributes.normal||[],c=l.morphAttributes.color||[];let T=0;g===!0&&(T=1),M===!0&&(T=2),y===!0&&(T=3);let b=l.attributes.position.count*T,R=1;b>e.maxTextureSize&&(R=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);const w=new Float32Array(b*R*4*p),_=new ml(w,b,R,p);_.type=Jt,_.needsUpdate=!0;const E=T*4;for(let C=0;C<p;C++){const U=m[C],B=o[C],V=c[C],D=b*R*4*C;for(let W=0;W<U.count;W++){const J=W*E;g===!0&&(r.fromBufferAttribute(U,W),w[D+J+0]=r.x,w[D+J+1]=r.y,w[D+J+2]=r.z,w[D+J+3]=0),M===!0&&(r.fromBufferAttribute(B,W),w[D+J+4]=r.x,w[D+J+5]=r.y,w[D+J+6]=r.z,w[D+J+7]=0),y===!0&&(r.fromBufferAttribute(V,W),w[D+J+8]=r.x,w[D+J+9]=r.y,w[D+J+10]=r.z,w[D+J+11]=V.itemSize===4?r.w:1)}}h={count:p,texture:_,size:new Xe(b,R)},i.set(l,h),l.addEventListener("dispose",I)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)f.getUniforms().setValue(n,"morphTexture",s.morphTexture,t);else{let g=0;for(let y=0;y<u.length;y++)g+=u[y];const M=l.morphTargetsRelative?1:1-g;f.getUniforms().setValue(n,"morphTargetBaseInfluence",M),f.getUniforms().setValue(n,"morphTargetInfluences",u)}f.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),f.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:a}}function Hh(n,e,t,i,r){let a=new WeakMap;function s(u){const d=r.render.frame,p=u.geometry,h=e.get(u,p);if(a.get(h)!==d&&(e.update(h),a.set(h,d)),u.isInstancedMesh&&(u.hasEventListener("dispose",f)===!1&&u.addEventListener("dispose",f),a.get(u)!==d&&(t.update(u.instanceMatrix,n.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,n.ARRAY_BUFFER),a.set(u,d))),u.isSkinnedMesh){const g=u.skeleton;a.get(g)!==d&&(g.update(),a.set(g,d))}return h}function l(){a=new WeakMap}function f(u){const d=u.target;d.removeEventListener("dispose",f),i.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:s,dispose:l}}const zh={[Jo]:"LINEAR_TONE_MAPPING",[Qo]:"REINHARD_TONE_MAPPING",[jo]:"CINEON_TONE_MAPPING",[el]:"ACES_FILMIC_TONE_MAPPING",[nl]:"AGX_TONE_MAPPING",[il]:"NEUTRAL_TONE_MAPPING",[tl]:"CUSTOM_TONE_MAPPING"};function Vh(n,e,t,i,r,a){const s=new sn(e,t,{type:n,depthBuffer:r,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let l=null,f=null,u=null;const d=new Yn;d.setAttribute("position",new Sn([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new Sn([0,2,0,0,2,0],2));const p=new Nf({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Rt(d,p),g=new Rl(-1,1,1,-1,0,1);let M=null,y=null,m=!1,o,c=null,T=[],b=!1;this.setSize=function(R,w){s.setSize(R,w),l!==null&&l.setSize(R,w),f!==null&&f.setSize(R,w);for(let _=0;_<T.length;_++){const E=T[_];E.setSize&&E.setSize(R,w)}},this.setEffects=function(R){T=R,b=T.length>0&&T[0].isRenderPass===!0;const w=s.width,_=s.height;T.length>0&&l===null&&(l=new sn(w,_,{type:ln,depthBuffer:!1,stencilBuffer:!1}),f=new sn(w,_,{type:ln,depthBuffer:!1,stencilBuffer:!1}));const E=r===!0&&T.some(I=>I.needsDepthTexture===!0);E!==(s.depthTexture!==null)&&(E===!0&&u===null&&(u=new pi(w,_),a===!0&&(u.format=Ln,u.type=hi)),s.dispose(),s.depthTexture=E?u:null,s.resolveDepthBuffer=E,s.storeMultisampledDepthBuffer=E);for(let I=0;I<T.length;I++){const C=T[I];C.setSize&&C.setSize(w,_),E&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(u)}},this.begin=function(R,w){if(m||R.toneMapping===xn&&T.length===0)return!1;if(c=w,w!==null){const _=w.width,E=w.height;(s.width!==_||s.height!==E)&&this.setSize(_,E)}return b===!1&&R.setRenderTarget(s),o=R.toneMapping,R.toneMapping=xn,!0},this.hasRenderPass=function(){return b},this.end=function(R,w){R.toneMapping=o,m=!0;let _=s,E=l;for(let I=0;I<T.length;I++){const C=T[I];C.enabled!==!1&&(C.render(R,E,_,w),C.needsSwap!==!1&&(_=E,E=E===l?f:l))}if(M!==R.outputColorSpace||y!==R.toneMapping){M=R.outputColorSpace,y=R.toneMapping,p.defines={},Ve.getTransfer(M)===Qe&&(p.defines.SRGB_TRANSFER="");const I=zh[y];I&&(p.defines[I]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=_.texture,R.setRenderTarget(c),R.render(h,g),c=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){s.dispose(),l!==null&&l.dispose(),f!==null&&f.dispose(),d.dispose(),p.dispose()}}const Il=new wt,Nl=new pi(1,1),Ul=new yl(1),Fl=new ml,Ol=new df,kl=new bl,bo=[],yo=[],Eo=new Float32Array(16),Ao=new Float32Array(9),To=new Float32Array(4);function vi(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let a=bo[r];if(a===void 0&&(a=new Float32Array(r),bo[r]=a),e!==0){i.toArray(a,0);for(let s=1,l=0;s!==e;++s)l+=t,n[s].toArray(a,l)}return a}function pt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function mt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Pr(n,e){let t=yo[e];t===void 0&&(t=new Int32Array(e),yo[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Wh(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Xh(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pt(t,e))return;n.uniform2fv(this.addr,e),mt(t,e)}}function Kh(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(pt(t,e))return;n.uniform3fv(this.addr,e),mt(t,e)}}function qh(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pt(t,e))return;n.uniform4fv(this.addr,e),mt(t,e)}}function Yh(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(pt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),mt(t,e)}else{if(pt(t,i))return;To.set(i),n.uniformMatrix2fv(this.addr,!1,To),mt(t,i)}}function Zh(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(pt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),mt(t,e)}else{if(pt(t,i))return;Ao.set(i),n.uniformMatrix3fv(this.addr,!1,Ao),mt(t,i)}}function $h(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(pt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),mt(t,e)}else{if(pt(t,i))return;Eo.set(i),n.uniformMatrix4fv(this.addr,!1,Eo),mt(t,i)}}function Jh(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Qh(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pt(t,e))return;n.uniform2iv(this.addr,e),mt(t,e)}}function jh(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pt(t,e))return;n.uniform3iv(this.addr,e),mt(t,e)}}function ep(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pt(t,e))return;n.uniform4iv(this.addr,e),mt(t,e)}}function tp(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function np(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pt(t,e))return;n.uniform2uiv(this.addr,e),mt(t,e)}}function ip(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pt(t,e))return;n.uniform3uiv(this.addr,e),mt(t,e)}}function rp(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pt(t,e))return;n.uniform4uiv(this.addr,e),mt(t,e)}}function Dr(n){return n.version===0&&(n.compareFunction=hl,n.needsUpdate=!0),n}function ap(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let a;this.type===n.SAMPLER_2D_SHADOW?a=Dr(Nl):a=Il,t.setTexture2D(e||a,r)}function sp(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Ol,r)}function op(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Dr(Ul):a=kl,t.setTextureCube(e||a,r)}function lp(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Fl,r)}function cp(n){switch(n){case 5126:return Wh;case 35664:return Xh;case 35665:return Kh;case 35666:return qh;case 35674:return Yh;case 35675:return Zh;case 35676:return $h;case 5124:case 35670:return Jh;case 35667:case 35671:return Qh;case 35668:case 35672:return jh;case 35669:case 35673:return ep;case 5125:return tp;case 36294:return np;case 36295:return ip;case 36296:return rp;case 35678:case 36198:case 36298:case 36306:case 35682:return ap;case 35679:case 36299:case 36307:return sp;case 35680:case 36300:case 36308:case 36293:return op;case 36289:case 36303:case 36311:case 36292:return lp}}function fp(n,e){n.uniform1fv(this.addr,e)}function up(n,e){const t=vi(e,this.size,2);n.uniform2fv(this.addr,t)}function dp(n,e){const t=vi(e,this.size,3);n.uniform3fv(this.addr,t)}function hp(n,e){const t=vi(e,this.size,4);n.uniform4fv(this.addr,t)}function pp(n,e){const t=vi(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function mp(n,e){const t=vi(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function gp(n,e){const t=vi(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function _p(n,e){n.uniform1iv(this.addr,e)}function xp(n,e){n.uniform2iv(this.addr,e)}function vp(n,e){n.uniform3iv(this.addr,e)}function Sp(n,e){n.uniform4iv(this.addr,e)}function Mp(n,e){n.uniform1uiv(this.addr,e)}function bp(n,e){n.uniform2uiv(this.addr,e)}function yp(n,e){n.uniform3uiv(this.addr,e)}function Ep(n,e){n.uniform4uiv(this.addr,e)}function Ap(n,e,t){const i=this.cache,r=e.length,a=Pr(t,r);pt(i,a)||(n.uniform1iv(this.addr,a),mt(i,a));let s;this.type===n.SAMPLER_2D_SHADOW?s=Dr(Nl):s=Il;for(let l=0;l!==r;++l)t.setTexture2D(e[l]||s,a[l])}function Tp(n,e,t){const i=this.cache,r=e.length,a=Pr(t,r);pt(i,a)||(n.uniform1iv(this.addr,a),mt(i,a));for(let s=0;s!==r;++s)t.setTexture3D(e[s]||Ol,a[s])}function wp(n,e,t){const i=this.cache,r=e.length,a=Pr(t,r);pt(i,a)||(n.uniform1iv(this.addr,a),mt(i,a));let s;this.type===n.SAMPLER_CUBE_SHADOW?s=Dr(Ul):s=kl;for(let l=0;l!==r;++l)t.setTextureCube(e[l]||s,a[l])}function Rp(n,e,t){const i=this.cache,r=e.length,a=Pr(t,r);pt(i,a)||(n.uniform1iv(this.addr,a),mt(i,a));for(let s=0;s!==r;++s)t.setTexture2DArray(e[s]||Fl,a[s])}function Cp(n){switch(n){case 5126:return fp;case 35664:return up;case 35665:return dp;case 35666:return hp;case 35674:return pp;case 35675:return mp;case 35676:return gp;case 5124:case 35670:return _p;case 35667:case 35671:return xp;case 35668:case 35672:return vp;case 35669:case 35673:return Sp;case 5125:return Mp;case 36294:return bp;case 36295:return yp;case 36296:return Ep;case 35678:case 36198:case 36298:case 36306:case 35682:return Ap;case 35679:case 36299:case 36307:return Tp;case 35680:case 36300:case 36308:case 36293:return wp;case 36289:case 36303:case 36311:case 36292:return Rp}}class Pp{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=cp(t.type)}}class Dp{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Cp(t.type)}}class Lp{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let a=0,s=r.length;a!==s;++a){const l=r[a];l.setValue(e,t[l.id],i)}}}const oa=/(\w+)(\])?(\[|\.)?/g;function wo(n,e){n.seq.push(e),n.map[e.id]=e}function Ip(n,e,t){const i=n.name,r=i.length;for(oa.lastIndex=0;;){const a=oa.exec(i),s=oa.lastIndex;let l=a[1];const f=a[2]==="]",u=a[3];if(f&&(l=l|0),u===void 0||u==="["&&s+2===r){wo(t,u===void 0?new Pp(l,n,e):new Dp(l,n,e));break}else{let p=t.map[l];p===void 0&&(p=new Lp(l),wo(t,p)),t=p}}}class vr{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const l=e.getActiveUniform(t,s),f=e.getUniformLocation(t,l.name);Ip(l,f,this)}const r=[],a=[];for(const s of this.seq)s.type===e.SAMPLER_2D_SHADOW||s.type===e.SAMPLER_CUBE_SHADOW||s.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(s):a.push(s);r.length>0&&(this.seq=r.concat(a))}setValue(e,t,i,r){const a=this.map[t];a!==void 0&&a.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,s=t.length;a!==s;++a){const l=t[a],f=i[l.id];f.needsUpdate!==!1&&l.setValue(e,f.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,a=e.length;r!==a;++r){const s=e[r];s.id in t&&i.push(s)}return i}}function Ro(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const Np=37297;let Up=0;function Fp(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let s=r;s<a;s++){const l=s+1;i.push(`${l===e?">":" "} ${l}: ${t[s]}`)}return i.join(`
`)}const Co=new Le;function Op(n){Ve._getMatrix(Co,Ve.workingColorSpace,n);const e=`mat3( ${Co.elements.map(t=>t.toFixed(4))} )`;switch(Ve.getTransfer(n)){case Er:return[e,"LinearTransferOETF"];case Qe:return[e,"sRGBTransferOETF"];default:return Pe("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Po(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),a=(n.getShaderInfoLog(e)||"").trim();if(i&&a==="")return"";const s=/ERROR: 0:(\d+)/.exec(a);if(s){const l=parseInt(s[1]);return t.toUpperCase()+`

`+a+`

`+Fp(n.getShaderSource(e),l)}else return a}function kp(n,e){const t=Op(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Bp={[Jo]:"Linear",[Qo]:"Reinhard",[jo]:"Cineon",[el]:"ACESFilmic",[nl]:"AgX",[il]:"Neutral",[tl]:"Custom"};function Gp(n,e){const t=Bp[e];return t===void 0?(Pe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const dr=new H;function Hp(){Ve.getLuminanceCoefficients(dr);const n=dr.x.toFixed(4),e=dr.y.toFixed(4),t=dr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function zp(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Di).join(`
`)}function Vp(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Wp(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const a=n.getActiveAttrib(e,r),s=a.name;let l=1;a.type===n.FLOAT_MAT2&&(l=2),a.type===n.FLOAT_MAT3&&(l=3),a.type===n.FLOAT_MAT4&&(l=4),t[s]={type:a.type,location:n.getAttribLocation(e,s),locationSize:l}}return t}function Di(n){return n!==""}function Do(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Lo(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Xp=/^[ \t]*#include +<([\w\d./]+)>/gm;function ts(n){return n.replace(Xp,Kp)}function Kp(n,e){const t=ke[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ts(t)}const qp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Io(n){return n.replace(qp,Yp)}function Yp(n,e,t,i){let r="";for(let a=parseInt(e);a<parseInt(t);a++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function No(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}const Zp={[hr]:"SHADOWMAP_TYPE_PCF",[Pi]:"SHADOWMAP_TYPE_VSM"};function $p(n){return Zp[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Jp={[Ni]:"ENVMAP_MODE_REFRACTION"};function Qp(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Jp[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const jp={[rs]:"ENVMAP_BLENDING_MULTIPLY",[Gc]:"ENVMAP_BLENDING_MIX",[Hc]:"ENVMAP_BLENDING_ADD"};function e0(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":jp[n.combine]||"ENVMAP_BLENDING_NONE"}function t0(n,e,t,i){const r=n.getContext(),a=t.defines;let s=t.vertexShader,l=t.fragmentShader;const f=$p(t),u=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=Qp(t),p=e0(t),h=zp(t),g=Vp(a),M=r.createProgram();let y,m,o=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Di).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Di).join(`
`),m.length>0&&(m+=`
`)):(y=[No(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Di).join(`
`),m=[No(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMap?"#define "+p:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==xn?"#define TONE_MAPPING":"",t.toneMapping!==xn?ke.tonemapping_pars_fragment:"",t.toneMapping!==xn?Gp("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ke.colorspace_pars_fragment,kp("linearToOutputTexel",t.outputColorSpace),Hp(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Di).join(`
`)),s=ts(s),s=Do(s,t),s=Lo(s,t),l=ts(l),l=Do(l,t),l=Lo(l,t),s=Io(s),l=Io(l),t.isRawShaderMaterial!==!0&&(o=`#version 300 es
`,y=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",t.glslVersion===zs?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===zs?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const c=o+y+s,T=o+m+l,b=Ro(r,r.VERTEX_SHADER,c),R=Ro(r,r.FRAGMENT_SHADER,T);r.attachShader(M,b),r.attachShader(M,R),t.index0AttributeName!==void 0?r.bindAttribLocation(M,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(M,0,"position"),r.linkProgram(M);function w(C){if(n.debug.checkShaderErrors){const U=r.getProgramInfoLog(M)||"",B=r.getShaderInfoLog(b)||"",V=r.getShaderInfoLog(R)||"",D=U.trim(),W=B.trim(),J=V.trim();let z=!0,ne=!0;if(r.getProgramParameter(M,r.LINK_STATUS)===!1)if(z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,M,b,R);else{const K=Po(r,b,"vertex"),j=Po(r,R,"fragment");qe("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(M,r.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+D+`
`+K+`
`+j)}else D!==""?Pe("WebGLProgram: Program Info Log:",D):(W===""||J==="")&&(ne=!1);ne&&(C.diagnostics={runnable:z,programLog:D,vertexShader:{log:W,prefix:y},fragmentShader:{log:J,prefix:m}})}r.deleteShader(b),r.deleteShader(R),_=new vr(r,M),E=Wp(r,M)}let _;this.getUniforms=function(){return _===void 0&&w(this),_};let E;this.getAttributes=function(){return E===void 0&&w(this),E};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=r.getProgramParameter(M,Np)),I},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(M),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Up++,this.cacheKey=e,this.usedTimes=1,this.program=M,this.vertexShader=b,this.fragmentShader=R,this}let n0=0;class i0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new r0(e),t.set(e,i)),i}}class r0{constructor(e){this.id=n0++,this.code=e,this.usedTimes=0}}function a0(n){return n===Wn||n===Sr||n===Mr}function s0(n,e,t,i,r,a){const s=new ps,l=new i0,f=new Set,u=[],d=new Map,p=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(_){return f.add(_),_===0?"uv":`uv${_}`}function M(_,E,I,C,U,B){const V=C.fog,D=U.geometry,W=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?C.environment:null,J=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,z=e.get(_.envMap||W,J),ne=h[_.type];let K=i.precision;_.precision!==null&&(K=i.getMaxPrecision(_.precision),K!==_.precision&&Pe("WebGLProgram.getParameters:",_.precision,"not supported, using",K,"instead."));const j=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,ee=j!==void 0?j.length:0;let be=0;D.morphAttributes.position!==void 0&&(be=1),D.morphAttributes.normal!==void 0&&(be=2),D.morphAttributes.color!==void 0&&(be=3);let Ie,Z,me,ve;if(ne){const he=rn[ne];Ie=he.vertexShader,Z=he.fragmentShader}else{Ie=_.vertexShader,Z=_.fragmentShader;const he=l.getVertexShaderStage(_),Je=l.getFragmentShaderStage(_);l.update(_,he,Je),me=he.id,ve=Je.id}const we=n.getRenderTarget(),ge=n.state.buffers.depth.getReversed(),Ue=U.isInstancedMesh===!0,ct=U.isBatchedMesh===!0,Ce=!!_.map,$e=!!_.matcap,je=!!z,Ge=je&&z.isPMREMTexture===!0,St=!!_.aoMap,dt=!!_.lightMap,Dt=!!_.bumpMap&&_.wireframe===!1,at=!!_.normalMap,en=!!_.displacementMap,gt=!!_.emissiveMap,Bt=!!_.metalnessMap,Gt=!!_.roughnessMap,Ht=_.anisotropy>0,N=_.clearcoat>0,zt=_.diffuseRoughness>0,it=_.dispersion>0,rt=_.retroreflectivity>0,de=_.iridescence>0,ht=_.sheen>0,Re=_.transmission>0,De=Ht&&!!_.anisotropyMap,A=N&&!!_.clearcoatMap,x=N&&!!_.clearcoatNormalMap,O=N&&!!_.clearcoatRoughnessMap,te=zt&&!!_.diffuseRoughnessMap,Q=de&&!!_.iridescenceMap,ae=de&&!!_.iridescenceThicknessMap,fe=ht&&!!_.sheenColorMap,q=ht&&!!_.sheenRoughnessMap,Y=!!_.specularMap,oe=!!_.specularColorMap,P=!!_.specularIntensityMap,$=Re&&!!_.transmissionMap,X=Re&&!!_.thicknessMap,le=!!_.gradientMap,re=!!_.alphaMap,se=_.alphaTest>0,Ee=!!_.alphaHash,Oe=!!_.extensions;let ie=xn;_.toneMapped&&(we===null||we.isXRRenderTarget===!0)&&(ie=n.toneMapping);const Te=Ge?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Fe={shaderID:ne,shaderType:_.type,shaderName:_.name,vertexShader:Ie,fragmentShader:Z,defines:_.defines,customVertexShaderID:me,customFragmentShaderID:ve,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:K,batching:ct,batchingColor:ct&&U._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&U.instanceColor!==null,instancingMorph:Ue&&U.morphTexture!==null,outputColorSpace:we===null?n.outputColorSpace:we.isXRRenderTarget===!0?we.texture.colorSpace:Ve.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ce,matcap:$e,envMap:je,envMapMode:je&&z.mapping,envMapPMREM:Ge,envMapMaxLod:Ge?Te.length-1:null,envMapSize:Ge?Te[0].width:null,aoMap:St,lightMap:dt,bumpMap:Dt,normalMap:at,displacementMap:en,emissiveMap:gt,normalMapObjectSpace:at&&_.normalMapType===Wc,normalMapTangentSpace:at&&_.normalMapType===br,packedNormalMap:at&&_.normalMapType===br&&a0(_.normalMap.format),metalnessMap:Bt,roughnessMap:Gt,anisotropy:Ht,anisotropyMap:De,clearcoat:N,clearcoatMap:A,clearcoatNormalMap:x,clearcoatRoughnessMap:O,diffuseRoughness:zt,diffuseRoughnessMap:te,dispersion:it,retroreflection:rt,iridescence:de,iridescenceMap:Q,iridescenceThicknessMap:ae,sheen:ht,sheenColorMap:fe,sheenRoughnessMap:q,specularMap:Y,specularColorMap:oe,specularIntensityMap:P,transmission:Re,transmissionMap:$,thicknessMap:X,gradientMap:le,opaque:_.transparent===!1&&_.blending===Li&&_.alphaToCoverage===!1,alphaMap:re,alphaTest:se,alphaHash:Ee,combine:_.combine,mapUv:Ce&&g(_.map.channel),aoMapUv:St&&g(_.aoMap.channel),lightMapUv:dt&&g(_.lightMap.channel),bumpMapUv:Dt&&g(_.bumpMap.channel),normalMapUv:at&&g(_.normalMap.channel),displacementMapUv:en&&g(_.displacementMap.channel),emissiveMapUv:gt&&g(_.emissiveMap.channel),metalnessMapUv:Bt&&g(_.metalnessMap.channel),roughnessMapUv:Gt&&g(_.roughnessMap.channel),anisotropyMapUv:De&&g(_.anisotropyMap.channel),clearcoatMapUv:A&&g(_.clearcoatMap.channel),clearcoatNormalMapUv:x&&g(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:O&&g(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:te&&g(_.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&g(_.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&g(_.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&g(_.sheenColorMap.channel),sheenRoughnessMapUv:q&&g(_.sheenRoughnessMap.channel),specularMapUv:Y&&g(_.specularMap.channel),specularColorMapUv:oe&&g(_.specularColorMap.channel),specularIntensityMapUv:P&&g(_.specularIntensityMap.channel),transmissionMapUv:$&&g(_.transmissionMap.channel),thicknessMapUv:X&&g(_.thicknessMap.channel),alphaMapUv:re&&g(_.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(at||Ht),vertexNormals:!!D.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!D.attributes.uv&&(Ce||re),fog:!!V,useFog:_.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||D.attributes.normal===void 0&&at===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:ge,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:be,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:B.filter(he=>he.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:ie,decodeVideoTexture:Ce&&_.map.isVideoTexture===!0&&Ve.getTransfer(_.map.colorSpace)===Qe,decodeVideoTextureEmissive:gt&&_.emissiveMap.isVideoTexture===!0&&Ve.getTransfer(_.emissiveMap.colorSpace)===Qe,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===gn,flipSided:_.side===It,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Oe&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Oe&&_.extensions.multiDraw===!0||ct)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Fe.vertexUv1s=f.has(1),Fe.vertexUv2s=f.has(2),Fe.vertexUv3s=f.has(3),f.clear(),Fe}function y(_){const E=[];if(_.shaderID?E.push(_.shaderID):(E.push(_.customVertexShaderID),E.push(_.customFragmentShaderID)),_.defines!==void 0)for(const I in _.defines)E.push(I),E.push(_.defines[I]);return _.isRawShaderMaterial===!1&&(m(E,_),o(E,_),E.push(n.outputColorSpace)),E.push(_.customProgramCacheKey),E.join()}function m(_,E){_.push(E.precision),_.push(E.outputColorSpace),_.push(E.envMapMode),_.push(E.envMapPMREM),_.push(E.envMapMaxLod),_.push(E.envMapSize),_.push(E.mapUv),_.push(E.alphaMapUv),_.push(E.lightMapUv),_.push(E.aoMapUv),_.push(E.bumpMapUv),_.push(E.normalMapUv),_.push(E.displacementMapUv),_.push(E.emissiveMapUv),_.push(E.metalnessMapUv),_.push(E.roughnessMapUv),_.push(E.anisotropyMapUv),_.push(E.clearcoatMapUv),_.push(E.clearcoatNormalMapUv),_.push(E.clearcoatRoughnessMapUv),_.push(E.diffuseRoughnessMapUv),_.push(E.iridescenceMapUv),_.push(E.iridescenceThicknessMapUv),_.push(E.sheenColorMapUv),_.push(E.sheenRoughnessMapUv),_.push(E.specularMapUv),_.push(E.specularColorMapUv),_.push(E.specularIntensityMapUv),_.push(E.transmissionMapUv),_.push(E.thicknessMapUv),_.push(E.combine),_.push(E.fogExp2),_.push(E.sizeAttenuation),_.push(E.morphTargetsCount),_.push(E.numSunLights),_.push(E.numDirLights),_.push(E.numPointLights),_.push(E.numSpotLights),_.push(E.numSpotLightMaps),_.push(E.numHemiLights),_.push(E.numRectAreaLights),_.push(E.numSunLightShadows),_.push(E.numDirLightShadows),_.push(E.numPointLightShadows),_.push(E.numSpotLightShadows),_.push(E.numSpotLightShadowsWithMaps),_.push(E.numLightProbes),_.push(E.numLightProbeGrids),_.push(E.shadowMapType),_.push(E.toneMapping),_.push(E.numClippingPlanes),_.push(E.numClipIntersection),_.push(E.depthPacking)}function o(_,E){s.disableAll(),E.instancing&&s.enable(0),E.instancingColor&&s.enable(1),E.instancingMorph&&s.enable(2),E.matcap&&s.enable(3),E.envMap&&s.enable(4),E.normalMapObjectSpace&&s.enable(5),E.normalMapTangentSpace&&s.enable(6),E.clearcoat&&s.enable(7),E.iridescence&&s.enable(8),E.alphaTest&&s.enable(9),E.vertexColors&&s.enable(10),E.vertexAlphas&&s.enable(11),E.vertexUv1s&&s.enable(12),E.vertexUv2s&&s.enable(13),E.vertexUv3s&&s.enable(14),E.vertexTangents&&s.enable(15),E.anisotropy&&s.enable(16),E.alphaHash&&s.enable(17),E.batching&&s.enable(18),E.dispersion&&s.enable(19),E.retroreflection&&s.enable(24),E.diffuseRoughness&&s.enable(25),E.batchingColor&&s.enable(20),E.gradientMap&&s.enable(21),E.packedNormalMap&&s.enable(22),E.vertexNormals&&s.enable(23),_.push(s.mask),s.disableAll(),E.fog&&s.enable(0),E.useFog&&s.enable(1),E.flatShading&&s.enable(2),E.logarithmicDepthBuffer&&s.enable(3),E.reversedDepthBuffer&&s.enable(4),E.skinning&&s.enable(5),E.morphTargets&&s.enable(6),E.morphNormals&&s.enable(7),E.morphColors&&s.enable(8),E.premultipliedAlpha&&s.enable(9),E.shadowMapEnabled&&s.enable(10),E.doubleSided&&s.enable(11),E.flipSided&&s.enable(12),E.useDepthPacking&&s.enable(13),E.dithering&&s.enable(14),E.transmission&&s.enable(15),E.sheen&&s.enable(16),E.opaque&&s.enable(17),E.pointsUvs&&s.enable(18),E.decodeVideoTexture&&s.enable(19),E.decodeVideoTextureEmissive&&s.enable(20),E.alphaToCoverage&&s.enable(21),E.numLightProbeGrids>0&&s.enable(22),E.hasPositionAttribute&&s.enable(23),_.push(s.mask)}function c(_){const E=h[_.type];let I;if(E){const C=rn[E];I=Df.clone(C.uniforms)}else I=_.uniforms;return I}function T(_,E){let I=d.get(E);return I!==void 0?++I.usedTimes:(I=new t0(n,E,_,r),u.push(I),d.set(E,I)),I}function b(_){if(--_.usedTimes===0){const E=u.indexOf(_);u[E]=u[u.length-1],u.pop(),d.delete(_.cacheKey),_.destroy()}}function R(_){l.remove(_)}function w(){l.dispose()}return{getParameters:M,getProgramCacheKey:y,getUniforms:c,acquireProgram:T,releaseProgram:b,releaseShaderCache:R,programs:u,dispose:w}}function o0(){let n=new WeakMap;function e(s){return n.has(s)}function t(s){let l=n.get(s);return l===void 0&&(l={},n.set(s,l)),l}function i(s){n.delete(s)}function r(s,l,f){n.get(s)[l]=f}function a(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:a}}function l0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Uo(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Fo(){const n=[];let e=0;const t=[],i=[],r=[];function a(){e=0,t.length=0,i.length=0,r.length=0}function s(h){let g=0;return h.isInstancedMesh&&(g+=2),h.isSkinnedMesh&&(g+=1),g}function l(h,g,M,y,m,o){let c=n[e];return c===void 0?(c={id:h.id,object:h,geometry:g,material:M,materialVariant:s(h),groupOrder:y,renderOrder:h.renderOrder,z:m,group:o},n[e]=c):(c.id=h.id,c.object=h,c.geometry=g,c.material=M,c.materialVariant=s(h),c.groupOrder=y,c.renderOrder=h.renderOrder,c.z=m,c.group=o),e++,c}function f(h,g,M,y,m,o,c){c.reversedDepth===!0&&(m=-m);const T=l(h,g,M,y,m,o);M.transmission>0?i.push(T):M.transparent===!0?r.push(T):t.push(T)}function u(h,g,M,y,m,o){const c=l(h,g,M,y,m,o);M.transmission>0?i.unshift(c):M.transparent===!0?r.unshift(c):t.unshift(c)}function d(h,g){t.length>1&&t.sort(h||l0),i.length>1&&i.sort(g||Uo),r.length>1&&r.sort(g||Uo)}function p(){for(let h=e,g=n.length;h<g;h++){const M=n[h];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:t,transmissive:i,transparent:r,init:a,push:f,unshift:u,finish:p,sort:d}}function c0(){let n=new WeakMap;function e(i,r){const a=n.get(i);let s;return a===void 0?(s=new Fo,n.set(i,[s])):r>=a.length?(s=new Fo,a.push(s)):s=a[r],s}function t(){n=new WeakMap}return{get:e,dispose:t}}function f0(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new H,color:new Be};break;case"SpotLight":t={position:new H,direction:new H,color:new Be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new Be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new Be,groundColor:new Be};break;case"RectAreaLight":t={color:new Be,position:new H,halfWidth:new H,halfHeight:new H};break}return n[e.id]=t,t}}}function u0(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let d0=0;function h0(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function p0(n){const e=new f0,t=u0(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new H);const r=new H,a=new tt,s=new tt;function l(u){let d=0,p=0,h=0;for(let B=0;B<9;B++)i.probe[B].set(0,0,0);let g=0,M=0,y=0,m=0,o=0,c=0,T=0,b=0,R=0,w=0,_=0,E=0,I=0,C=0;u.sort(h0);for(let B=0,V=u.length;B<V;B++){const D=u[B],W=D.color,J=D.intensity,z=D.distance;let ne=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Wn?ne=D.shadow.map.texture:ne=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)d+=W.r*J,p+=W.g*J,h+=W.b*J;else if(D.isLightProbe){for(let K=0;K<9;K++)i.probe[K].addScaledVector(D.sh.coefficients[K],J);C++}else if(D.isSunLight){const K=e.get(D);if(K.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const j=D.shadow,ee=t.get(D);ee.shadowIntensity=j.intensity,ee.shadowBias=j.bias,ee.shadowNormalBias=j.normalBias,ee.shadowRadius=j.radius,ee.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),i.sunShadow[M]=ee,i.sunShadowMap[M]=ne;const be=j.getViewportCount();for(let Ie=0;Ie<be;Ie++)i.sunShadowMatrix[y+Ie]=j.getMatrix(Ie),i.sunShadowCascade[y+Ie]=j._cascadeData[Ie];y+=be,M++}i.sun[g]=K,g++}else if(D.isDirectionalLight){const K=e.get(D);if(K.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const j=D.shadow,ee=t.get(D);ee.shadowIntensity=j.intensity,ee.shadowBias=j.bias,ee.shadowNormalBias=j.normalBias,ee.shadowRadius=j.radius,ee.shadowMapSize=j.mapSize,i.directionalShadow[m]=ee,i.directionalShadowMap[m]=ne,i.directionalShadowMatrix[m]=D.shadow.matrix,R++}i.directional[m]=K,m++}else if(D.isSpotLight){const K=e.get(D);K.position.setFromMatrixPosition(D.matrixWorld),K.color.copy(W).multiplyScalar(J),K.distance=z,K.coneCos=Math.cos(D.angle),K.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),K.decay=D.decay,i.spot[c]=K;const j=D.shadow;if(D.map&&(i.spotLightMap[E]=D.map,E++,j.updateMatrices(D),D.castShadow&&I++),i.spotLightMatrix[c]=j.matrix,D.castShadow){const ee=t.get(D);ee.shadowIntensity=j.intensity,ee.shadowBias=j.bias,ee.shadowNormalBias=j.normalBias,ee.shadowRadius=j.radius,ee.shadowMapSize=j.mapSize,i.spotShadow[c]=ee,i.spotShadowMap[c]=ne,_++}c++}else if(D.isRectAreaLight){const K=e.get(D);K.color.copy(W).multiplyScalar(J),K.halfWidth.set(D.width*.5,0,0),K.halfHeight.set(0,D.height*.5,0),i.rectArea[T]=K,T++}else if(D.isPointLight){const K=e.get(D);if(K.color.copy(D.color).multiplyScalar(D.intensity),K.distance=D.distance,K.decay=D.decay,D.castShadow){const j=D.shadow,ee=t.get(D);ee.shadowIntensity=j.intensity,ee.shadowBias=j.bias,ee.shadowNormalBias=j.normalBias,ee.shadowRadius=j.radius,ee.shadowMapSize=j.mapSize,ee.shadowCameraNear=j.camera.near,ee.shadowCameraFar=j.camera.far,i.pointShadow[o]=ee,i.pointShadowMap[o]=ne,i.pointShadowMatrix[o]=D.shadow.matrix,w++}i.point[o]=K,o++}else if(D.isHemisphereLight){const K=e.get(D);K.skyColor.copy(D.color).multiplyScalar(J),K.groundColor.copy(D.groundColor).multiplyScalar(J),i.hemi[b]=K,b++}}T>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=pe.LTC_FLOAT_1,i.rectAreaLTC2=pe.LTC_FLOAT_2):(i.rectAreaLTC1=pe.LTC_HALF_1,i.rectAreaLTC2=pe.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=p,i.ambient[2]=h;const U=i.hash;(U.sunLength!==g||U.directionalLength!==m||U.pointLength!==o||U.spotLength!==c||U.rectAreaLength!==T||U.hemiLength!==b||U.numSunShadows!==M||U.numDirectionalShadows!==R||U.numPointShadows!==w||U.numSpotShadows!==_||U.numSpotMaps!==E||U.numLightProbes!==C)&&(i.sun.length=g,i.directional.length=m,i.spot.length=c,i.rectArea.length=T,i.point.length=o,i.hemi.length=b,i.sunShadow.length=M,i.sunShadowMap.length=M,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.directionalShadowMatrix.length=R,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+E-I,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=I,i.numLightProbes=C,U.sunLength=g,U.directionalLength=m,U.pointLength=o,U.spotLength=c,U.rectAreaLength=T,U.hemiLength=b,U.numSunShadows=M,U.numDirectionalShadows=R,U.numPointShadows=w,U.numSpotShadows=_,U.numSpotMaps=E,U.numLightProbes=C,i.version=d0++)}function f(u,d){let p=0,h=0,g=0,M=0,y=0,m=0;const o=d.matrixWorldInverse;for(let c=0,T=u.length;c<T;c++){const b=u[c];if(b.isSunLight){const R=i.sun[p];R.direction.setFromMatrixPosition(b.matrixWorld),R.direction.transformDirection(o),p++}else if(b.isDirectionalLight){const R=i.directional[h];R.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(o),h++}else if(b.isSpotLight){const R=i.spot[M];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(o),R.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(o),M++}else if(b.isRectAreaLight){const R=i.rectArea[y];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(o),s.identity(),a.copy(b.matrixWorld),a.premultiply(o),s.extractRotation(a),R.halfWidth.set(b.width*.5,0,0),R.halfHeight.set(0,b.height*.5,0),R.halfWidth.applyMatrix4(s),R.halfHeight.applyMatrix4(s),y++}else if(b.isPointLight){const R=i.point[g];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(o),g++}else if(b.isHemisphereLight){const R=i.hemi[m];R.direction.setFromMatrixPosition(b.matrixWorld),R.direction.transformDirection(o),m++}}}return{setup:l,setupView:f,state:i}}function Oo(n){const e=new p0(n),t=[],i=[],r=[];function a(p){d.camera=p,t.length=0,i.length=0,r.length=0}function s(p){p.isLightProbeGrid?r.push(p):t.push(p)}function l(p){i.push(p)}function f(){e.setup(t),r.sort((p,h)=>p.priority-h.priority||p.id-h.id)}function u(p){e.setupView(t,p)}const d={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:d,setupLights:f,setupLightsView:u,pushLight:s,pushShadow:l}}function m0(n){let e=new WeakMap;function t(r,a=0){const s=e.get(r);let l;return s===void 0?(l=new Oo(n),e.set(r,[l])):a>=s.length?(l=new Oo(n),s.push(l)):l=s[a],l}function i(){e=new WeakMap}return{get:t,dispose:i}}const g0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_0=`uniform sampler2D shadow_pass;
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
}`,x0=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],v0=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],ko=new tt,wi=new H,la=new H;function S0(n,e,t){let i=new Oi;const r=new Xe,a=new Xe,s=new ot,l=new Uf,f=new Ff,u={},d=t.maxTextureSize,p={[zn]:It,[It]:zn,[gn]:gn},h=new Xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Xe},radius:{value:4}},vertexShader:g0,fragmentShader:_0}),g=h.clone();g.defines.HORIZONTAL_PASS=1;const M=new Yn;M.setAttribute("position",new In(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new Rt(M,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=hr;let o=this.type;this.render=function(w,_,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===Mc&&(Pe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=hr);const I=n.getRenderTarget(),C=n.getActiveCubeFace(),U=n.getActiveMipmapLevel(),B=n.state;B.setBlending(ci),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);const V=o!==this.type;V&&_.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(W=>W.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,W=w.length;D<W;D++){const J=w[D],z=J.shadow;if(z===void 0){Pe("WebGLShadowMap:",J,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;r.copy(z.mapSize);const ne=z.getFrameExtents();r.multiply(ne),a.copy(z.mapSize),(r.x>d||r.y>d)&&(r.x>d&&(a.x=Math.floor(d/ne.x),r.x=a.x*ne.x,z.mapSize.x=a.x),r.y>d&&(a.y=Math.floor(d/ne.y),r.y=a.y*ne.y,z.mapSize.y=a.y));const K=n.state.buffers.depth.getReversed();if(z.camera._reversedDepth=K,z.map===null||V===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Pi){if(J.isPointLight){Pe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new sn(r.x,r.y,{format:Wn,type:ln,minFilter:Lt,magFilter:Lt,generateMipmaps:!1}),z.map.texture.name=J.name+".shadowMap",z.map.depthTexture=new pi(r.x,r.y,Jt),z.map.depthTexture.name=J.name+".shadowMapDepth",z.map.depthTexture.format=Nn,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=lt,z.map.depthTexture.magFilter=lt}else J.isPointLight?(z.map=new xs(r.x),z.map.depthTexture=new yl(r.x,on)):(z.map=new sn(r.x,r.y),z.map.depthTexture=new pi(r.x,r.y,on)),z.map.depthTexture.name=J.name+".shadowMap",z.map.depthTexture.format=Nn,this.type===hr?(z.map.depthTexture.compareFunction=K?dl:ul,z.map.depthTexture.minFilter=Lt,z.map.depthTexture.magFilter=Lt):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=lt,z.map.depthTexture.magFilter=lt);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==r.x||z.map.height!==r.y)&&z.map.setSize(r.x,r.y);const j=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();J.isPointLight!==!0&&z.updateMatrices(J,E);const ee=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:E.layers;for(let be=0;be<j;be++){const Ie=z.getCamera(be);if(J.isPointLight){const Z=z.camera,me=z.matrix,ve=J.distance||Z.far;ve!==Z.far&&(Z.far=ve,Z.updateProjectionMatrix()),wi.setFromMatrixPosition(J.matrixWorld),Z.position.copy(wi),la.copy(Z.position),la.add(x0[be]),Z.up.copy(v0[be]),Z.lookAt(la),Z.updateMatrixWorld(),me.makeTranslation(-wi.x,-wi.y,-wi.z),ko.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),z._frustum.setFromProjectionMatrix(ko,Z.coordinateSystem,Z.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)n.setRenderTarget(z.map,be),n.clear();else{be===0&&(n.setRenderTarget(z.map),n.clear());const Z=z.getViewport(be);s.set(a.x*Z.x,a.y*Z.y,a.x*Z.z,a.y*Z.w),B.viewport(s)}i=z.getFrustum(be),b(_,E,Ie,J,ee,this.type)}z.isPointLightShadow!==!0&&this.type===Pi&&c(z,E),z.needsUpdate=!1}o=this.type,m.needsUpdate=!1,n.setRenderTarget(I,C,U)};function c(w,_){const E=e.update(y);h.defines.VSM_SAMPLES!==w.blurSamples&&(h.defines.VSM_SAMPLES=w.blurSamples,g.defines.VSM_SAMPLES=w.blurSamples,h.needsUpdate=!0,g.needsUpdate=!0),w.mapPass===null?w.mapPass=new sn(r.x,r.y,{format:Wn,type:ln}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),h.uniforms.shadow_pass.value=w.map.depthTexture,h.uniforms.resolution.value.set(w.map.width,w.map.height),h.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(_,null,E,h,y,null),g.uniforms.shadow_pass.value=w.mapPass.texture,g.uniforms.resolution.value.set(w.map.width,w.map.height),g.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(_,null,E,g,y,null)}function T(w,_,E,I){let C=null;const U=E.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(U!==void 0)C=U;else if(C=E.isPointLight===!0?f:l,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const B=C.uuid,V=_.uuid;let D=u[B];D===void 0&&(D={},u[B]=D);let W=D[V];W===void 0&&(W=C.clone(),D[V]=W,_.addEventListener("dispose",R)),C=W}if(C.visible=_.visible,C.wireframe=_.wireframe,I===Pi?C.side=_.shadowSide!==null?_.shadowSide:_.side:C.side=_.shadowSide!==null?_.shadowSide:p[_.side],C.alphaMap=_.alphaMap,C.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,C.map=_.map,C.clipShadows=_.clipShadows,C.clippingPlanes=_.clippingPlanes,C.clipIntersection=_.clipIntersection,C.displacementMap=_.displacementMap,C.displacementScale=_.displacementScale,C.displacementBias=_.displacementBias,C.wireframeLinewidth=_.wireframeLinewidth,C.linewidth=_.linewidth,E.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const B=n.properties.get(C);B.light=E}return C}function b(w,_,E,I,C,U){if(w.visible===!1)return;if(w.layers.test(C)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&U===Pi)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,w.matrixWorld);const D=e.update(w),W=w.material;if(Array.isArray(W)){const J=D.groups;for(let z=0,ne=J.length;z<ne;z++){const K=J[z],j=W[K.materialIndex];if(j&&j.visible){const ee=T(w,j,I,U);w.onBeforeShadow(n,w,_,E,D,ee,K),n.renderBufferDirect(E,null,D,ee,w,K),w.onAfterShadow(n,w,_,E,D,ee,K)}}}else if(W.visible){const J=T(w,W,I,U);w.onBeforeShadow(n,w,_,E,D,J,null),n.renderBufferDirect(E,null,D,J,w,null),w.onAfterShadow(n,w,_,E,D,J,null)}}const V=w.children;for(let D=0,W=V.length;D<W;D++)b(V[D],_,E,I,C,U)}function R(w){w.target.removeEventListener("dispose",R);for(const E in u){const I=u[E],C=w.target.uuid;C in I&&(I[C].dispose(),delete I[C])}}}function M0(n,e){function t(){let P=!1;const $=new ot;let X=null;const le=new ot(0,0,0,0);return{setMask:function(re){X!==re&&!P&&(n.colorMask(re,re,re,re),X=re)},setLocked:function(re){P=re},setClear:function(re,se,Ee,Oe,ie){ie===!0&&(re*=Oe,se*=Oe,Ee*=Oe),$.set(re,se,Ee,Oe),le.equals($)===!1&&(n.clearColor(re,se,Ee,Oe),le.copy($))},reset:function(){P=!1,X=null,le.set(-1,0,0,0)}}}function i(){let P=!1,$=!1,X=null,le=null,re=null;return{setReversed:function(se){if($!==se){const Ee=e.get("EXT_clip_control");se?Ee.clipControlEXT(Ee.LOWER_LEFT_EXT,Ee.ZERO_TO_ONE_EXT):Ee.clipControlEXT(Ee.LOWER_LEFT_EXT,Ee.NEGATIVE_ONE_TO_ONE_EXT),$=se;const Oe=re;re=null,this.setClear(Oe)}},getReversed:function(){return $},setTest:function(se){se?ge(n.DEPTH_TEST):Ue(n.DEPTH_TEST)},setMask:function(se){X!==se&&!P&&(n.depthMask(se),X=se)},setFunc:function(se){if($&&(se=tf[se]),le!==se){switch(se){case pa:n.depthFunc(n.NEVER);break;case ma:n.depthFunc(n.ALWAYS);break;case ga:n.depthFunc(n.LESS);break;case Ii:n.depthFunc(n.LEQUAL);break;case _a:n.depthFunc(n.EQUAL);break;case xa:n.depthFunc(n.GEQUAL);break;case va:n.depthFunc(n.GREATER);break;case Sa:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}le=se}},setLocked:function(se){P=se},setClear:function(se){re!==se&&(re=se,$&&(se=1-se),n.clearDepth(se))},reset:function(){P=!1,X=null,le=null,re=null,$=!1}}}function r(){let P=!1,$=null,X=null,le=null,re=null,se=null,Ee=null,Oe=null,ie=null;return{setTest:function(Te){P||(Te?ge(n.STENCIL_TEST):Ue(n.STENCIL_TEST))},setMask:function(Te){$!==Te&&!P&&(n.stencilMask(Te),$=Te)},setFunc:function(Te,Fe,he){(X!==Te||le!==Fe||re!==he)&&(n.stencilFunc(Te,Fe,he),X=Te,le=Fe,re=he)},setOp:function(Te,Fe,he){(se!==Te||Ee!==Fe||Oe!==he)&&(n.stencilOp(Te,Fe,he),se=Te,Ee=Fe,Oe=he)},setLocked:function(Te){P=Te},setClear:function(Te){ie!==Te&&(n.clearStencil(Te),ie=Te)},reset:function(){P=!1,$=null,X=null,le=null,re=null,se=null,Ee=null,Oe=null,ie=null}}}const a=new t,s=new i,l=new r;let f={};const u=new WeakMap;let d={},p={},h={},g=new WeakMap,M=[],y=null,m=!1,o=null,c=null,T=null,b=null,R=null,w=null,_=null,E=new Be(0,0,0),I=0,C=!1,U=null,B=null,V=null,D=null,W=null;const J=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,ne=0;const K=n.getParameter(n.VERSION);K.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(K)[1]),z=ne>=1):K.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),z=ne>=2);let j=null,ee={};const be=n.getParameter(n.SCISSOR_BOX),Ie=n.getParameter(n.VIEWPORT),Z=new ot().fromArray(be),me=new ot().fromArray(Ie);function ve(P,$,X,le){const re=new Uint8Array(4),se=n.createTexture();n.bindTexture(P,se),n.texParameteri(P,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(P,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ee=0;Ee<X;Ee++)P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY?n.texImage3D($,0,n.RGBA,1,1,le,0,n.RGBA,n.UNSIGNED_BYTE,re):n.texImage2D($+Ee,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,re);return se}const we={};we[n.TEXTURE_2D]=ve(n.TEXTURE_2D,n.TEXTURE_2D,1),we[n.TEXTURE_CUBE_MAP]=ve(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),we[n.TEXTURE_2D_ARRAY]=ve(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),we[n.TEXTURE_3D]=ve(n.TEXTURE_3D,n.TEXTURE_3D,1,1),a.setClear(0,0,0,1),s.setClear(1),l.setClear(0),ge(n.DEPTH_TEST),s.setFunc(Ii),Dt(!1),at(ks),ge(n.CULL_FACE),St(ci);function ge(P){d[P]!==!0&&(n.enable(P),d[P]=!0)}function Ue(P){d[P]!==!1&&(n.disable(P),d[P]=!1)}function ct(P,$){return h[P]!==$?(n.bindFramebuffer(P,$),h[P]=$,P===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=$),P===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=$),!0):!1}function Ce(P,$){let X=M,le=!1;if(P){X=g.get($),X===void 0&&(X=[],g.set($,X));const re=P.textures;if(X.length!==re.length||X[0]!==n.COLOR_ATTACHMENT0){for(let se=0,Ee=re.length;se<Ee;se++)X[se]=n.COLOR_ATTACHMENT0+se;X.length=re.length,le=!0}}else X[0]!==n.BACK&&(X[0]=n.BACK,le=!0);le&&n.drawBuffers(X)}function $e(P){return y!==P?(n.useProgram(P),y=P,!0):!1}const je={[li]:n.FUNC_ADD,[yc]:n.FUNC_SUBTRACT,[Ec]:n.FUNC_REVERSE_SUBTRACT};je[Ac]=n.MIN,je[Tc]=n.MAX;const Ge={[wc]:n.ZERO,[Rc]:n.ONE,[Cc]:n.SRC_COLOR,[Zo]:n.SRC_ALPHA,[Uc]:n.SRC_ALPHA_SATURATE,[Ic]:n.DST_COLOR,[Dc]:n.DST_ALPHA,[Pc]:n.ONE_MINUS_SRC_COLOR,[$o]:n.ONE_MINUS_SRC_ALPHA,[Nc]:n.ONE_MINUS_DST_COLOR,[Lc]:n.ONE_MINUS_DST_ALPHA,[Fc]:n.CONSTANT_COLOR,[Oc]:n.ONE_MINUS_CONSTANT_COLOR,[kc]:n.CONSTANT_ALPHA,[Bc]:n.ONE_MINUS_CONSTANT_ALPHA};function St(P,$,X,le,re,se,Ee,Oe,ie,Te){if(P===ci){m===!0&&(Ue(n.BLEND),m=!1);return}if(m===!1&&(ge(n.BLEND),m=!0),P!==bc){if(P!==o||Te!==C){if((c!==li||R!==li)&&(n.blendEquation(n.FUNC_ADD),c=li,R=li),Te)switch(P){case Li:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Bs:n.blendFunc(n.ONE,n.ONE);break;case Gs:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Hs:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:qe("WebGLState: Invalid blending: ",P);break}else switch(P){case Li:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Bs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Gs:qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Hs:qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:qe("WebGLState: Invalid blending: ",P);break}T=null,b=null,w=null,_=null,E.set(0,0,0),I=0,o=P,C=Te}return}re=re||$,se=se||X,Ee=Ee||le,($!==c||re!==R)&&(n.blendEquationSeparate(je[$],je[re]),c=$,R=re),(X!==T||le!==b||se!==w||Ee!==_)&&(n.blendFuncSeparate(Ge[X],Ge[le],Ge[se],Ge[Ee]),T=X,b=le,w=se,_=Ee),(Oe.equals(E)===!1||ie!==I)&&(n.blendColor(Oe.r,Oe.g,Oe.b,ie),E.copy(Oe),I=ie),o=P,C=!1}function dt(P,$){P.side===gn?Ue(n.CULL_FACE):ge(n.CULL_FACE);let X=P.side===It;$&&(X=!X),Dt(X),P.blending===Li&&P.transparent===!1?St(ci):St(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),s.setFunc(P.depthFunc),s.setTest(P.depthTest),s.setMask(P.depthWrite),a.setMask(P.colorWrite);const le=P.stencilWrite;l.setTest(le),le&&(l.setMask(P.stencilWriteMask),l.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),l.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),gt(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?ge(n.SAMPLE_ALPHA_TO_COVERAGE):Ue(n.SAMPLE_ALPHA_TO_COVERAGE)}function Dt(P){U!==P&&(P?n.frontFace(n.CW):n.frontFace(n.CCW),U=P)}function at(P){P!==vc?(ge(n.CULL_FACE),P!==B&&(P===ks?n.cullFace(n.BACK):P===Sc?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ue(n.CULL_FACE),B=P}function en(P){P!==V&&(z&&n.lineWidth(P),V=P)}function gt(P,$,X){P?(ge(n.POLYGON_OFFSET_FILL),(D!==$||W!==X)&&(D=$,W=X,s.getReversed()&&($=-$,X=-X),n.polygonOffset($,X))):Ue(n.POLYGON_OFFSET_FILL)}function Bt(P){P?ge(n.SCISSOR_TEST):Ue(n.SCISSOR_TEST)}function Gt(P){P===void 0&&(P=n.TEXTURE0+J-1),j!==P&&(n.activeTexture(P),j=P)}function Ht(P,$,X){X===void 0&&(j===null?X=n.TEXTURE0+J-1:X=j);let le=ee[X];le===void 0&&(le={type:void 0,texture:void 0},ee[X]=le),(le.type!==P||le.texture!==$)&&(j!==X&&(n.activeTexture(X),j=X),n.bindTexture(P,$||we[P]),le.type=P,le.texture=$)}function N(){const P=ee[j];P!==void 0&&P.type!==void 0&&(n.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function zt(){try{n.compressedTexImage2D(...arguments)}catch(P){qe("WebGLState:",P)}}function it(){try{n.compressedTexImage3D(...arguments)}catch(P){qe("WebGLState:",P)}}function rt(){try{n.texSubImage2D(...arguments)}catch(P){qe("WebGLState:",P)}}function de(){try{n.texSubImage3D(...arguments)}catch(P){qe("WebGLState:",P)}}function ht(){try{n.compressedTexSubImage2D(...arguments)}catch(P){qe("WebGLState:",P)}}function Re(){try{n.compressedTexSubImage3D(...arguments)}catch(P){qe("WebGLState:",P)}}function De(){try{n.texStorage2D(...arguments)}catch(P){qe("WebGLState:",P)}}function A(){try{n.texStorage3D(...arguments)}catch(P){qe("WebGLState:",P)}}function x(){try{n.texImage2D(...arguments)}catch(P){qe("WebGLState:",P)}}function O(){try{n.texImage3D(...arguments)}catch(P){qe("WebGLState:",P)}}function te(P){return p[P]!==void 0?p[P]:n.getParameter(P)}function Q(P,$){p[P]!==$&&(n.pixelStorei(P,$),p[P]=$)}function ae(P){Z.equals(P)===!1&&(n.scissor(P.x,P.y,P.z,P.w),Z.copy(P))}function fe(P){me.equals(P)===!1&&(n.viewport(P.x,P.y,P.z,P.w),me.copy(P))}function q(P,$){let X=u.get($);X===void 0&&(X=new WeakMap,u.set($,X));let le=X.get(P);le===void 0&&(le=n.getUniformBlockIndex($,P.name),n.uniformBlockBinding($,le,le),X.set(P,le))}function Y(P,$,X){const re=u.get($).get(P);f[re]!==X&&(n.bindBufferBase(n.UNIFORM_BUFFER,re,X),f[re]=X)}function oe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),s.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),d={},p={},j=null,ee={},h={},f={},g=new WeakMap,M=[],y=null,m=!1,o=null,c=null,T=null,b=null,R=null,w=null,_=null,E=new Be(0,0,0),I=0,C=!1,U=null,B=null,V=null,D=null,W=null,Z.set(0,0,n.canvas.width,n.canvas.height),me.set(0,0,n.canvas.width,n.canvas.height),a.reset(),s.reset(),l.reset()}return{buffers:{color:a,depth:s,stencil:l},enable:ge,disable:Ue,bindFramebuffer:ct,drawBuffers:Ce,useProgram:$e,setBlending:St,setMaterial:dt,setFlipSided:Dt,setCullFace:at,setLineWidth:en,setPolygonOffset:gt,setScissorTest:Bt,activeTexture:Gt,bindTexture:Ht,unbindTexture:N,compressedTexImage2D:zt,compressedTexImage3D:it,texImage2D:x,texImage3D:O,pixelStorei:Q,getParameter:te,updateUBOMapping:q,uniformBlockBinding:Y,texStorage2D:De,texStorage3D:A,texSubImage2D:rt,texSubImage3D:de,compressedTexSubImage2D:ht,compressedTexSubImage3D:Re,scissor:ae,viewport:fe,reset:oe}}function b0(n,e,t,i,r,a,s){const l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,f=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Xe,d=new WeakMap,p=new Set;let h;const g=new WeakMap,M=new Set,y=new FinalizationRegistry(A=>M.delete(A));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function o(A,x){return m?new OffscreenCanvas(A,x):Ar("canvas")}function c(A,x,O){let te=1;const Q=De(A);if((Q.width>O||Q.height>O)&&(te=O/Math.max(Q.width,Q.height)),te<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const ae=Math.floor(te*Q.width),fe=Math.floor(te*Q.height);h===void 0&&(h=o(ae,fe));const q=x?o(ae,fe):h;return q.width=ae,q.height=fe,q.getContext("2d").drawImage(A,0,0,ae,fe),Pe("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+ae+"x"+fe+")."),q}else return"data"in A&&Pe("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),A;return A}function T(A){return A.generateMipmaps}function b(A){n.generateMipmap(A)}function R(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(A,x,O,te,Q,ae=!1){if(A!==null){if(n[A]!==void 0)return n[A];Pe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let fe;te&&(fe=e.get("EXT_texture_norm16"),fe||Pe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let q=x;if(x===n.RED&&(O===n.FLOAT&&(q=n.R32F),O===n.HALF_FLOAT&&(q=n.R16F),O===n.UNSIGNED_BYTE&&(q=n.R8),O===n.UNSIGNED_SHORT&&fe&&(q=fe.R16_EXT),O===n.SHORT&&fe&&(q=fe.R16_SNORM_EXT)),x===n.RED_INTEGER&&(O===n.UNSIGNED_BYTE&&(q=n.R8UI),O===n.UNSIGNED_SHORT&&(q=n.R16UI),O===n.UNSIGNED_INT&&(q=n.R32UI),O===n.BYTE&&(q=n.R8I),O===n.SHORT&&(q=n.R16I),O===n.INT&&(q=n.R32I)),x===n.RG&&(O===n.FLOAT&&(q=n.RG32F),O===n.HALF_FLOAT&&(q=n.RG16F),O===n.UNSIGNED_BYTE&&(q=n.RG8),O===n.UNSIGNED_SHORT&&fe&&(q=fe.RG16_EXT),O===n.SHORT&&fe&&(q=fe.RG16_SNORM_EXT)),x===n.RG_INTEGER&&(O===n.UNSIGNED_BYTE&&(q=n.RG8UI),O===n.UNSIGNED_SHORT&&(q=n.RG16UI),O===n.UNSIGNED_INT&&(q=n.RG32UI),O===n.BYTE&&(q=n.RG8I),O===n.SHORT&&(q=n.RG16I),O===n.INT&&(q=n.RG32I)),x===n.RGB_INTEGER&&(O===n.UNSIGNED_BYTE&&(q=n.RGB8UI),O===n.UNSIGNED_SHORT&&(q=n.RGB16UI),O===n.UNSIGNED_INT&&(q=n.RGB32UI),O===n.BYTE&&(q=n.RGB8I),O===n.SHORT&&(q=n.RGB16I),O===n.INT&&(q=n.RGB32I)),x===n.RGBA_INTEGER&&(O===n.UNSIGNED_BYTE&&(q=n.RGBA8UI),O===n.UNSIGNED_SHORT&&(q=n.RGBA16UI),O===n.UNSIGNED_INT&&(q=n.RGBA32UI),O===n.BYTE&&(q=n.RGBA8I),O===n.SHORT&&(q=n.RGBA16I),O===n.INT&&(q=n.RGBA32I)),x===n.RGB&&(O===n.UNSIGNED_SHORT&&fe&&(q=fe.RGB16_EXT),O===n.SHORT&&fe&&(q=fe.RGB16_SNORM_EXT),O===n.UNSIGNED_INT_5_9_9_9_REV&&(q=n.RGB9_E5),O===n.UNSIGNED_INT_10F_11F_11F_REV&&(q=n.R11F_G11F_B10F)),x===n.RGBA){const Y=ae?Er:Ve.getTransfer(Q);O===n.FLOAT&&(q=n.RGBA32F),O===n.HALF_FLOAT&&(q=n.RGBA16F),O===n.UNSIGNED_BYTE&&(q=Y===Qe?n.SRGB8_ALPHA8:n.RGBA8),O===n.UNSIGNED_SHORT&&fe&&(q=fe.RGBA16_EXT),O===n.SHORT&&fe&&(q=fe.RGBA16_SNORM_EXT),O===n.UNSIGNED_SHORT_4_4_4_4&&(q=n.RGBA4),O===n.UNSIGNED_SHORT_5_5_5_1&&(q=n.RGB5_A1)}return(q===n.R16F||q===n.R32F||q===n.RG16F||q===n.RG32F||q===n.RGBA16F||q===n.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function _(A,x){let O;return A?x===null||x===on||x===hi?O=n.DEPTH24_STENCIL8:x===Jt?O=n.DEPTH32F_STENCIL8:x===Ui&&(O=n.DEPTH24_STENCIL8,Pe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===on||x===hi?O=n.DEPTH_COMPONENT24:x===Jt?O=n.DEPTH_COMPONENT32F:x===Ui&&(O=n.DEPTH_COMPONENT16),O}function E(A,x){return T(A)===!0||A.isFramebufferTexture&&A.minFilter!==lt&&A.minFilter!==Lt?Math.log2(Math.max(x.width,x.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?x.mipmaps.length:1}function I(A){const x=new WeakRef(A);i.get(A).__ref=x,M.add(x),y.register(A,x,x)}function C(A){const x=i.get(A).__ref;x!==void 0&&(M.delete(x),y.unregister(x))}function U(A){V(A.target)}function B(A){D(A.target)}function V(A){A.removeEventListener("dispose",U),C(A),J(A),A.isVideoTexture&&d.delete(A),A.isHTMLTexture&&p.delete(A)}function D(A){A.removeEventListener("dispose",B),C(A),ne(A)}function W(){for(const A of M){const x=A.deref();x!==void 0&&(x.isRenderTarget===!0?D(x):V(x))}M.clear(),p.clear()}function J(A){const x=i.get(A);if(x.__webglInit===void 0)return;const O=A.source,te=g.get(O);if(te){const Q=te[x.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&z(A),Object.keys(te).length===0&&g.delete(O)}i.remove(A)}function z(A){const x=i.get(A);n.deleteTexture(x.__webglTexture);const O=A.source,te=g.get(O);delete te[x.__cacheKey],s.memory.textures--}function ne(A){const x=i.get(A);x.__depthDisposeCallback&&x.__depthDisposeCallback();const O=A.depthTexture;if(O&&O.renderTarget===A&&V(O),A.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(x.__webglFramebuffer[Q]))for(let ae=0;ae<x.__webglFramebuffer[Q].length;ae++)n.deleteFramebuffer(x.__webglFramebuffer[Q][ae]);else n.deleteFramebuffer(x.__webglFramebuffer[Q]);x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer[Q])}else{if(Array.isArray(x.__webglFramebuffer))for(let Q=0;Q<x.__webglFramebuffer.length;Q++)n.deleteFramebuffer(x.__webglFramebuffer[Q]);else n.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&n.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let Q=0;Q<x.__webglColorRenderbuffer.length;Q++)x.__webglColorRenderbuffer[Q]&&n.deleteRenderbuffer(x.__webglColorRenderbuffer[Q]);x.__webglDepthRenderbuffer&&n.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const te=A.textures;for(let Q=0,ae=te.length;Q<ae;Q++){const fe=i.get(te[Q]);fe.__webglTexture&&(n.deleteTexture(fe.__webglTexture),s.memory.textures--),i.remove(te[Q])}i.remove(A)}let K=0;function j(){K=0}function ee(){return K}function be(A){K=A}function Ie(){const A=K;return A>=r.maxTextures&&Pe("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+r.maxTextures),K+=1,A}function Z(A){const x=[];return x.push(A.wrapS),x.push(A.wrapT),x.push(A.wrapR||0),x.push(A.magFilter),x.push(A.minFilter),x.push(A.anisotropy),x.push(A.internalFormat),x.push(A.format),x.push(A.type),x.push(A.generateMipmaps),x.push(A.mipmapsAutoUpdate),x.push(A.premultiplyAlpha),x.push(A.flipY),x.push(A.unpackAlignment),x.push(A.colorSpace),x.join()}function me(A,x){const O=i.get(A);if(A.isVideoTexture&&ht(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&O.__version!==A.version){const te=A.image;if(te===null)Pe("WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)Pe("WebGLRenderer: Texture marked for update but image is incomplete");else{dt(O,A,x);return}}else A.isExternalTexture&&(O.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,O.__webglTexture,n.TEXTURE0+x)}function ve(A,x){const O=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&O.__version!==A.version){dt(O,A,x);return}else A.isExternalTexture&&(O.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,O.__webglTexture,n.TEXTURE0+x)}function we(A,x){const O=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&O.__version!==A.version){dt(O,A,x);return}t.bindTexture(n.TEXTURE_3D,O.__webglTexture,n.TEXTURE0+x)}function ge(A,x){const O=i.get(A);if(A.version>0&&O.__version!==A.version){Dt(O,A,x);return}t.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+x)}const Ue={[Vn]:n.REPEAT,[_n]:n.CLAMP_TO_EDGE,[Ma]:n.MIRRORED_REPEAT},ct={[lt]:n.NEAREST,[zc]:n.NEAREST_MIPMAP_NEAREST,[Vi]:n.NEAREST_MIPMAP_LINEAR,[Lt]:n.LINEAR,[Fr]:n.LINEAR_MIPMAP_NEAREST,[Dn]:n.LINEAR_MIPMAP_LINEAR},Ce={[Kc]:n.NEVER,[hl]:n.ALWAYS,[qc]:n.LESS,[ul]:n.LEQUAL,[Yc]:n.EQUAL,[dl]:n.GEQUAL,[Zc]:n.GREATER,[$c]:n.NOTEQUAL};function $e(A,x){if(x.type===Jt&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===Lt||x.magFilter===Fr||x.magFilter===Vi||x.magFilter===Dn||x.minFilter===Lt||x.minFilter===Fr||x.minFilter===Vi||x.minFilter===Dn)&&Pe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,Ue[x.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,Ue[x.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,Ue[x.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,ct[x.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,ct[x.minFilter]),x.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,Ce[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===lt||x.minFilter!==Vi&&x.minFilter!==Dn||x.type===Jt&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){const O=e.get("EXT_texture_filter_anisotropic");n.texParameterf(A,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,r.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function je(A,x){let O=!1;A.__webglInit===void 0&&(A.__webglInit=!0,x.addEventListener("dispose",U),I(x));const te=x.source;let Q=g.get(te);Q===void 0&&(Q={},g.set(te,Q));const ae=Z(x);if(ae!==A.__cacheKey){Q[ae]===void 0&&(Q[ae]={texture:n.createTexture(),usedTimes:0},s.memory.textures++,O=!0),Q[ae].usedTimes++;const fe=Q[A.__cacheKey];fe!==void 0&&(Q[A.__cacheKey].usedTimes--,fe.usedTimes===0&&z(x)),A.__cacheKey=ae,A.__webglTexture=Q[ae].texture}return O}function Ge(A,x,O){return Math.floor(Math.floor(A/O)/x)}function St(A,x,O,te){const ae=A.updateRanges;if(ae.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,x.width,x.height,O,te,x.data);else{ae.sort((P,$)=>P.start-$.start);let fe=0;for(let P=1;P<ae.length;P++){const $=ae[fe],X=ae[P],le=$.start+$.count,re=Ge(X.start,x.width,4),se=Ge($.start,x.width,4);X.start<=le+1&&re===se&&Ge(X.start+X.count-1,x.width,4)===re?$.count=Math.max($.count,X.start+X.count-$.start):(++fe,ae[fe]=X)}ae.length=fe+1;const q=t.getParameter(n.UNPACK_ROW_LENGTH),Y=t.getParameter(n.UNPACK_SKIP_PIXELS),oe=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,x.width);for(let P=0,$=ae.length;P<$;P++){const X=ae[P],le=Math.floor(X.start/4),re=Math.ceil(X.count/4),se=le%x.width,Ee=Math.floor(le/x.width),Oe=re,ie=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,se),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ee),t.texSubImage2D(n.TEXTURE_2D,0,se,Ee,Oe,ie,O,te,x.data)}A.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,q),t.pixelStorei(n.UNPACK_SKIP_PIXELS,Y),t.pixelStorei(n.UNPACK_SKIP_ROWS,oe)}}function dt(A,x,O){let te=n.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(te=n.TEXTURE_2D_ARRAY),x.isData3DTexture&&(te=n.TEXTURE_3D);const Q=je(A,x),ae=x.source;t.bindTexture(te,A.__webglTexture,n.TEXTURE0+O);const fe=i.get(ae);if(ae.version!==fe.__version||Q===!0){if(t.activeTexture(n.TEXTURE0+O),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){const ie=Ve.getPrimaries(Ve.workingColorSpace),Te=x.colorSpace===Pn?null:Ve.getPrimaries(x.colorSpace),Fe=x.colorSpace===Pn||ie===Te?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe)}t.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment);let Y=c(x.image,!1,r.maxTextureSize);Y=Re(x,Y);const oe=a.convert(x.format,x.colorSpace),P=a.convert(x.type);let $=w(x.internalFormat,oe,P,x.normalized,x.colorSpace,x.isVideoTexture);$e(te,x);let X;const le=x.mipmaps,re=x.isVideoTexture!==!0,se=fe.__version===void 0||Q===!0,Ee=ae.dataReady,Oe=E(x,Y);if(x.isDepthTexture)$=_(x.format===Ln,x.type),se&&(re?t.texStorage2D(n.TEXTURE_2D,1,$,Y.width,Y.height):t.texImage2D(n.TEXTURE_2D,0,$,Y.width,Y.height,0,oe,P,null));else if(x.isDataTexture)if(le.length>0){re&&se&&t.texStorage2D(n.TEXTURE_2D,Oe,$,le[0].width,le[0].height);for(let ie=0,Te=le.length;ie<Te;ie++)X=le[ie],re?Ee&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,X.width,X.height,oe,P,X.data):t.texImage2D(n.TEXTURE_2D,ie,$,X.width,X.height,0,oe,P,X.data);x.generateMipmaps=!1}else re?(se&&t.texStorage2D(n.TEXTURE_2D,Oe,$,Y.width,Y.height),Ee&&St(x,Y,oe,P)):t.texImage2D(n.TEXTURE_2D,0,$,Y.width,Y.height,0,oe,P,Y.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){re&&se&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Oe,$,le[0].width,le[0].height,Y.depth);for(let ie=0,Te=le.length;ie<Te;ie++)if(X=le[ie],x.format!==an)if(oe!==null)if(re){if(Ee)if(x.layerUpdates.size>0){const Fe=_o(X.width,X.height,x.format,x.type);for(const he of x.layerUpdates){const Je=X.data.subarray(he*Fe/X.data.BYTES_PER_ELEMENT,(he+1)*Fe/X.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,he,X.width,X.height,1,oe,Je)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,0,X.width,X.height,Y.depth,oe,X.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ie,$,X.width,X.height,Y.depth,0,X.data,0,0);else Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else re?Ee&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,0,X.width,X.height,Y.depth,oe,P,X.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ie,$,X.width,X.height,Y.depth,0,oe,P,X.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{re&&se&&t.texStorage2D(n.TEXTURE_2D,Oe,$,le[0].width,le[0].height);for(let ie=0,Te=le.length;ie<Te;ie++)X=le[ie],x.format!==an?oe!==null?re?Ee&&t.compressedTexSubImage2D(n.TEXTURE_2D,ie,0,0,X.width,X.height,oe,X.data):t.compressedTexImage2D(n.TEXTURE_2D,ie,$,X.width,X.height,0,X.data):Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):re?Ee&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,X.width,X.height,oe,P,X.data):t.texImage2D(n.TEXTURE_2D,ie,$,X.width,X.height,0,oe,P,X.data)}else if(x.isDataArrayTexture)if(re){if(se&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Oe,$,Y.width,Y.height,Y.depth),Ee)if(x.layerUpdates.size>0){const ie=_o(Y.width,Y.height,x.format,x.type);for(const Te of x.layerUpdates){const Fe=Y.data.subarray(Te*ie/Y.data.BYTES_PER_ELEMENT,(Te+1)*ie/Y.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Te,Y.width,Y.height,1,oe,P,Fe)}x.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,oe,P,Y.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,$,Y.width,Y.height,Y.depth,0,oe,P,Y.data);else if(x.isData3DTexture)re?(se&&t.texStorage3D(n.TEXTURE_3D,Oe,$,Y.width,Y.height,Y.depth),Ee&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,oe,P,Y.data)):t.texImage3D(n.TEXTURE_3D,0,$,Y.width,Y.height,Y.depth,0,oe,P,Y.data);else if(x.isFramebufferTexture){if(se)if(re)t.texStorage2D(n.TEXTURE_2D,Oe,$,Y.width,Y.height);else{let ie=Y.width,Te=Y.height;for(let Fe=0;Fe<Oe;Fe++)t.texImage2D(n.TEXTURE_2D,Fe,$,ie,Te,0,oe,P,null),ie>>=1,Te>>=1}}else if(x.isHTMLTexture){if("texElementImage2D"in n){const ie=n.canvas;if(ie.hasAttribute("layoutsubtree")||ie.setAttribute("layoutsubtree","true"),Y.parentNode!==ie){ie.appendChild(Y),p.add(x),ie.onpaint=Te=>{const Fe=Te.changedElements;for(const he of p)Fe.includes(he.image)&&(he.needsUpdate=!0)},ie.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,Y);else{const Fe=n.RGBA,he=n.RGBA,Je=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Fe,he,Je,Y)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(le.length>0){if(re&&se){const ie=De(le[0]);t.texStorage2D(n.TEXTURE_2D,Oe,$,ie.width,ie.height)}for(let ie=0,Te=le.length;ie<Te;ie++)X=le[ie],re?Ee&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,oe,P,X):t.texImage2D(n.TEXTURE_2D,ie,$,oe,P,X);x.generateMipmaps=!1}else if(re){if(se){const ie=De(Y);t.texStorage2D(n.TEXTURE_2D,Oe,$,ie.width,ie.height)}Ee&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,oe,P,Y)}else t.texImage2D(n.TEXTURE_2D,0,$,oe,P,Y);T(x)&&x.mipmapsAutoUpdate===!0&&b(te),fe.__version=ae.version,x.onUpdate&&x.onUpdate(x)}A.__version=x.version}function Dt(A,x,O){if(x.image.length!==6)return;const te=je(A,x),Q=x.source;t.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+O);const ae=i.get(Q);if(Q.version!==ae.__version||te===!0){t.activeTexture(n.TEXTURE0+O);const fe=Ve.getPrimaries(Ve.workingColorSpace),q=x.colorSpace===Pn?null:Ve.getPrimaries(x.colorSpace),Y=x.colorSpace===Pn||fe===q?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y);const oe=x.isCompressedTexture||x.image[0].isCompressedTexture,P=x.image[0]&&x.image[0].isDataTexture,$=[];for(let he=0;he<6;he++)!oe&&!P?$[he]=c(x.image[he],!0,r.maxCubemapSize):$[he]=P?x.image[he].image:x.image[he],$[he]=Re(x,$[he]);const X=$[0],le=a.convert(x.format,x.colorSpace),re=a.convert(x.type);let se=w(x.internalFormat,le,re,x.normalized,x.colorSpace);const Ee=x.isVideoTexture!==!0,Oe=ae.__version===void 0||te===!0,ie=Q.dataReady;let Te=E(x,X);$e(n.TEXTURE_CUBE_MAP,x);let Fe;if(x.isDepthTexture){if(se=_(x.format===Ln,x.type),Oe)if(Ee)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,se,X.width,X.height);else for(let he=0;he<6;he++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,se,X.width,X.height,0,le,re,null)}else if(oe){Ee&&Oe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Te,se,X.width,X.height);for(let he=0;he<6;he++){Fe=$[he].mipmaps;for(let Je=0;Je<Fe.length;Je++){const _t=Fe[Je];x.format!==an?le!==null?Ee?ie&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Je,0,0,_t.width,_t.height,le,_t.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Je,se,_t.width,_t.height,0,_t.data):Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ee?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Je,0,0,_t.width,_t.height,le,re,_t.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Je,se,_t.width,_t.height,0,le,re,_t.data)}}}else{if(Fe=x.mipmaps,Ee&&Oe){Fe.length>0&&Te++;const he=De($[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Te,se,he.width,he.height)}for(let he=0;he<6;he++)if(P){Ee?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,$[he].width,$[he].height,le,re,$[he].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,se,$[he].width,$[he].height,0,le,re,$[he].data);for(let Je=0;Je<Fe.length;Je++){const bn=Fe[Je].image[he].image;Ee?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Je+1,0,0,bn.width,bn.height,le,re,bn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Je+1,se,bn.width,bn.height,0,le,re,bn.data)}}else{Ee?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,le,re,$[he]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,se,le,re,$[he]);for(let Je=0;Je<Fe.length;Je++){const _t=Fe[Je];Ee?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Je+1,0,0,le,re,_t.image[he]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Je+1,se,le,re,_t.image[he])}}}T(x)&&x.mipmapsAutoUpdate===!0&&b(n.TEXTURE_CUBE_MAP),ae.__version=Q.version,x.onUpdate&&x.onUpdate(x)}A.__version=x.version}function at(A,x,O,te,Q,ae){const fe=a.convert(O.format,O.colorSpace),q=a.convert(O.type),Y=w(O.internalFormat,fe,q,O.normalized,O.colorSpace),oe=i.get(x),P=i.get(O);if(P.__renderTarget=x,!oe.__hasExternalTextures){const $=Math.max(1,x.width>>ae),X=Math.max(1,x.height>>ae);Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?t.texImage3D(Q,ae,Y,$,X,x.depth,0,fe,q,null):t.texImage2D(Q,ae,Y,$,X,0,fe,q,null)}t.bindFramebuffer(n.FRAMEBUFFER,A),de(x)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,te,Q,P.__webglTexture,0,rt(x)):(Q===n.TEXTURE_2D||Q>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,te,Q,P.__webglTexture,ae),t.bindFramebuffer(n.FRAMEBUFFER,null)}function en(A,x,O){if(n.bindRenderbuffer(n.RENDERBUFFER,A),x.depthBuffer){const te=x.depthTexture,Q=te&&te.isDepthTexture?te.type:null,ae=_(x.stencilBuffer,Q),fe=x.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;de(x)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,rt(x),ae,x.width,x.height):O?n.renderbufferStorageMultisample(n.RENDERBUFFER,rt(x),ae,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,ae,x.width,x.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,fe,n.RENDERBUFFER,A)}else{const te=x.textures;for(let Q=0;Q<te.length;Q++){const ae=te[Q],fe=a.convert(ae.format,ae.colorSpace),q=a.convert(ae.type),Y=w(ae.internalFormat,fe,q,ae.normalized,ae.colorSpace);de(x)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,rt(x),Y,x.width,x.height):O?n.renderbufferStorageMultisample(n.RENDERBUFFER,rt(x),Y,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,Y,x.width,x.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function gt(A,x,O){const te=x.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,A),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const Q=i.get(x.depthTexture);Q.__renderTarget=x;const ae=te?x.depthTexture.image[0]:x.depthTexture.image;(!Q.__webglTexture||ae.width!==x.width||ae.height!==x.height)&&(ae.width=x.width,ae.height=x.height,x.depthTexture.needsUpdate=!0),te?ge(x.depthTexture,0):me(x.depthTexture,0);const fe=Q.__webglTexture,q=rt(x),Y=te?n.TEXTURE_CUBE_MAP_POSITIVE_X+O:n.TEXTURE_2D,oe=x.depthTexture.format===Ln?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(x.depthTexture.format===Nn)de(x)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,oe,Y,fe,0,q):n.framebufferTexture2D(n.FRAMEBUFFER,oe,Y,fe,0);else if(x.depthTexture.format===Ln)de(x)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,oe,Y,fe,0,q):n.framebufferTexture2D(n.FRAMEBUFFER,oe,Y,fe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Bt(A){const x=i.get(A),O=A.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==A.depthTexture){const te=A.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),te){const Q=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,te.removeEventListener("dispose",Q)};te.addEventListener("dispose",Q),x.__depthDisposeCallback=Q}x.__boundDepthTexture=te}if(A.depthTexture&&!x.__autoAllocateDepthBuffer)if(O)for(let te=0;te<6;te++)gt(x.__webglFramebuffer[te],A,te);else A.texture.mipmaps.length>0?gt(x.__webglFramebuffer[0],A,0):gt(x.__webglFramebuffer,A,0);else if(O){x.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[te]),x.__webglDepthbuffer[te]===void 0)x.__webglDepthbuffer[te]=n.createRenderbuffer(),en(x.__webglDepthbuffer[te],A,!1);else{const Q=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ae=x.__webglDepthbuffer[te];n.bindRenderbuffer(n.RENDERBUFFER,ae),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,ae)}}else if(A.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=n.createRenderbuffer(),en(x.__webglDepthbuffer,A,!1);else{const Q=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ae=x.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ae),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,ae)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Gt(A,x,O){const te=i.get(A);x!==void 0&&at(te.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),O!==void 0&&Bt(A)}function Ht(A){const x=A.texture,O=i.get(A),te=i.get(x);A.addEventListener("dispose",B),I(A);const Q=A.textures,ae=A.isWebGLCubeRenderTarget===!0,fe=Q.length>1;if(fe||(te.__webglTexture===void 0&&(te.__webglTexture=n.createTexture()),te.__version=x.version,s.memory.textures++),ae){O.__webglFramebuffer=[];for(let q=0;q<6;q++)if(x.mipmaps.length>0){O.__webglFramebuffer[q]=[];for(let Y=0;Y<x.mipmaps.length;Y++)O.__webglFramebuffer[q][Y]=n.createFramebuffer()}else O.__webglFramebuffer[q]=n.createFramebuffer()}else{if(x.mipmaps.length>0){O.__webglFramebuffer=[];for(let q=0;q<x.mipmaps.length;q++)O.__webglFramebuffer[q]=n.createFramebuffer()}else O.__webglFramebuffer=n.createFramebuffer();if(fe)for(let q=0,Y=Q.length;q<Y;q++){const oe=i.get(Q[q]);oe.__webglTexture===void 0&&(oe.__webglTexture=n.createTexture(),s.memory.textures++)}if(A.samples>0&&de(A)===!1){O.__webglMultisampledFramebuffer=n.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let q=0;q<Q.length;q++){const Y=Q[q];O.__webglColorRenderbuffer[q]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,O.__webglColorRenderbuffer[q]);const oe=a.convert(Y.format,Y.colorSpace),P=a.convert(Y.type),$=w(Y.internalFormat,oe,P,Y.normalized,Y.colorSpace,A.isXRRenderTarget===!0),X=rt(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,X,$,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+q,n.RENDERBUFFER,O.__webglColorRenderbuffer[q])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(O.__webglDepthRenderbuffer=n.createRenderbuffer(),en(O.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ae){t.bindTexture(n.TEXTURE_CUBE_MAP,te.__webglTexture),$e(n.TEXTURE_CUBE_MAP,x);for(let q=0;q<6;q++)if(x.mipmaps.length>0)for(let Y=0;Y<x.mipmaps.length;Y++)at(O.__webglFramebuffer[q][Y],A,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+q,Y);else at(O.__webglFramebuffer[q],A,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);T(x)?b(n.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}else if(fe){for(let q=0,Y=Q.length;q<Y;q++){const oe=Q[q],P=i.get(oe);let $=n.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&($=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture($,P.__webglTexture),$e($,oe),at(O.__webglFramebuffer,A,oe,n.COLOR_ATTACHMENT0+q,$,0),T(oe)&&b($)}t.unbindTexture()}else{let q=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(q=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(q,te.__webglTexture),$e(q,x),x.mipmaps.length>0)for(let Y=0;Y<x.mipmaps.length;Y++)at(O.__webglFramebuffer[Y],A,x,n.COLOR_ATTACHMENT0,q,Y);else at(O.__webglFramebuffer,A,x,n.COLOR_ATTACHMENT0,q,0);T(x)?b(q):x.mipmaps.length>0&&n.texParameteri(q,n.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}A.depthBuffer&&Bt(A)}function N(A){const x=A.textures;for(let O=0,te=x.length;O<te;O++){const Q=x[O];if(T(Q)&&Q.mipmapsAutoUpdate===!0){const ae=R(A),fe=i.get(Q).__webglTexture;t.bindTexture(ae,fe),b(ae),t.unbindTexture()}}}const zt=[];function it(A){if(A.samples>0){if(de(A)===!1){const x=A.textures,O=A.width,te=A.height;let Q=n.COLOR_BUFFER_BIT;const ae=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=i.get(A),q=x.length>1;if(q)for(let oe=0;oe<x.length;oe++)t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+oe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+oe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,fe.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let oe=0;oe<x.length;oe++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(Q|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(Q|=n.STENCIL_BUFFER_BIT)),q){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,fe.__webglColorRenderbuffer[oe]);const P=i.get(x[oe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,P,0)}n.blitFramebuffer(0,0,O,te,0,0,O,te,Q,n.NEAREST),f===!0&&(zt.length=0,zt.push(n.COLOR_ATTACHMENT0+oe),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&zt.push(ae),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,zt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),q)for(let oe=0;oe<x.length;oe++){t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+oe,n.RENDERBUFFER,fe.__webglColorRenderbuffer[oe]);const P=i.get(x[oe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+oe,n.TEXTURE_2D,P,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&f){const x=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[x])}}}function rt(A){return Math.min(r.maxSamples,A.samples)}function de(A){const x=i.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function ht(A){const x=s.render.frame;d.get(A)!==x&&(d.set(A,x),A.update())}function Re(A,x){const O=A.colorSpace,te=A.format,Q=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||O!==yr&&O!==Pn&&(Ve.getTransfer(O)===Qe?(te!==an||Q!==kt)&&Pe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):qe("WebGLTextures: Unsupported texture color space:",O)),x}function De(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(u.width=A.naturalWidth||A.width,u.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(u.width=A.displayWidth,u.height=A.displayHeight):(u.width=A.width,u.height=A.height),u}this.allocateTextureUnit=Ie,this.resetTextureUnits=j,this.getTextureUnits=ee,this.setTextureUnits=be,this.setTexture2D=me,this.setTexture2DArray=ve,this.setTexture3D=we,this.setTextureCube=ge,this.rebindTextures=Gt,this.setupRenderTarget=Ht,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=it,this.setupDepthRenderbuffer=Bt,this.setupFrameBufferTexture=at,this.useMultisampledRTT=de,this.dispose=W}function y0(n,e){function t(i,r=Pn){let a;const s=Ve.getTransfer(r);if(i===kt)return n.UNSIGNED_BYTE;if(i===ss)return n.UNSIGNED_SHORT_4_4_4_4;if(i===os)return n.UNSIGNED_SHORT_5_5_5_1;if(i===ol)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===ll)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===al)return n.BYTE;if(i===sl)return n.SHORT;if(i===Ui)return n.UNSIGNED_SHORT;if(i===as)return n.INT;if(i===on)return n.UNSIGNED_INT;if(i===Jt)return n.FLOAT;if(i===ln)return n.HALF_FLOAT;if(i===cl)return n.ALPHA;if(i===fl)return n.RGB;if(i===an)return n.RGBA;if(i===Nn)return n.DEPTH_COMPONENT;if(i===Ln)return n.DEPTH_STENCIL;if(i===ls)return n.RED;if(i===cs)return n.RED_INTEGER;if(i===Wn)return n.RG;if(i===fs)return n.RG_INTEGER;if(i===us)return n.RGBA_INTEGER;if(i===pr||i===mr||i===gr||i===_r)if(s===Qe)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===pr)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===mr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===gr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===_r)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===pr)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===mr)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===gr)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===_r)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ba||i===ya||i===Ea||i===Aa)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===ba)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ya)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ea)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Aa)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ta||i===wa||i===Ra||i===Ca||i===Pa||i===Sr||i===Da)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(i===Ta||i===wa)return s===Qe?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===Ra)return s===Qe?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ca)return a.COMPRESSED_R11_EAC;if(i===Pa)return a.COMPRESSED_SIGNED_R11_EAC;if(i===Sr)return a.COMPRESSED_RG11_EAC;if(i===Da)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===La||i===Ia||i===Na||i===Ua||i===Fa||i===Oa||i===ka||i===Ba||i===Ga||i===Ha||i===za||i===Va||i===Wa||i===Xa)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(i===La)return s===Qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ia)return s===Qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Na)return s===Qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ua)return s===Qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Fa)return s===Qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Oa)return s===Qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ka)return s===Qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ba)return s===Qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ga)return s===Qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ha)return s===Qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===za)return s===Qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Va)return s===Qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Wa)return s===Qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Xa)return s===Qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ka||i===qa||i===Ya)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(i===Ka)return s===Qe?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===qa)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ya)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Za||i===$a||i===Mr||i===Ja)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(i===Za)return a.COMPRESSED_RED_RGTC1_EXT;if(i===$a)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Mr)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ja)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===hi?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const E0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,A0=`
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

}`;class T0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new El(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Xn({vertexShader:E0,fragmentShader:A0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Rt(new Cr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class w0 extends Kn{constructor(e,t){super();const i=this;let r=null,a=1,s=null,l="local-floor",f=1,u=null,d=null,p=null,h=null,g=null,M=null;const y=typeof XRWebGLBinding<"u",m=new T0,o={},c=t.getContextAttributes();let T=null,b=null;const R=[],w=[],_=new Xe;let E=null,I=null;const C=new Zt;C.viewport=new ot;const U=new Zt;U.viewport=new ot;const B=[C,U],V=new Bf;let D=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let me=R[Z];return me===void 0&&(me=new Xr,R[Z]=me),me.getTargetRaySpace()},this.getControllerGrip=function(Z){let me=R[Z];return me===void 0&&(me=new Xr,R[Z]=me),me.getGripSpace()},this.getHand=function(Z){let me=R[Z];return me===void 0&&(me=new Xr,R[Z]=me),me.getHandSpace()};function J(Z){const me=w.indexOf(Z.inputSource);if(me===-1)return;const ve=R[me];ve!==void 0&&(ve.update(Z.inputSource,Z.frame,u||s),ve.dispatchEvent({type:Z.type,data:Z.inputSource}))}function z(){r.removeEventListener("select",J),r.removeEventListener("selectstart",J),r.removeEventListener("selectend",J),r.removeEventListener("squeeze",J),r.removeEventListener("squeezestart",J),r.removeEventListener("squeezeend",J),r.removeEventListener("end",z),r.removeEventListener("inputsourceschange",ne);for(let Z=0;Z<R.length;Z++){const me=w[Z];me!==null&&(w[Z]=null,R[Z].disconnect(me))}D=null,W=null,m.reset();for(const Z in o)delete o[Z];if(e.setRenderTarget(T),g=null,h=null,p=null,r=null,b=null,Ie.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(_.width,_.height,!1),I!==null){const Z=I.camera;Z.fov=I.fov,Z.zoom=I.zoom,Z.updateProjectionMatrix(),I=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){a=Z,i.isPresenting===!0&&Pe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){l=Z,i.isPresenting===!0&&Pe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||s},this.setReferenceSpace=function(Z){u=Z},this.getBaseLayer=function(){return h!==null?h:g},this.getBinding=function(){return p===null&&y&&(p=new XRWebGLBinding(r,t)),p},this.getFrame=function(){return M},this.getSession=function(){return r},this.setSession=async function(Z){if(r=Z,r!==null){if(T=e.getRenderTarget(),r.addEventListener("select",J),r.addEventListener("selectstart",J),r.addEventListener("selectend",J),r.addEventListener("squeeze",J),r.addEventListener("squeezestart",J),r.addEventListener("squeezeend",J),r.addEventListener("end",z),r.addEventListener("inputsourceschange",ne),c.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(_),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let ve=null,we=null,ge=null;c.depth&&(ge=c.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ve=c.stencil?Ln:Nn,we=c.stencil?hi:on);const Ue={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:a};p=this.getBinding(),h=p.createProjectionLayer(Ue),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),b=new sn(h.textureWidth,h.textureHeight,{format:an,type:kt,depthTexture:new pi(h.textureWidth,h.textureHeight,we,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:c.stencil,colorSpace:e.outputColorSpace,samples:c.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{const ve={antialias:c.antialias,alpha:!0,depth:c.depth,stencil:c.stencil,framebufferScaleFactor:a};g=new XRWebGLLayer(r,t,ve),r.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),b=new sn(g.framebufferWidth,g.framebufferHeight,{format:an,type:kt,colorSpace:e.outputColorSpace,stencilBuffer:c.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(f),u=null,s=await r.requestReferenceSpace(l),Ie.setContext(r),Ie.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ne(Z){for(let me=0;me<Z.removed.length;me++){const ve=Z.removed[me],we=w.indexOf(ve);we>=0&&(w[we]=null,R[we].disconnect(ve))}for(let me=0;me<Z.added.length;me++){const ve=Z.added[me];let we=w.indexOf(ve);if(we===-1){for(let Ue=0;Ue<R.length;Ue++)if(Ue>=w.length){w.push(ve),we=Ue;break}else if(w[Ue]===null){w[Ue]=ve,we=Ue;break}if(we===-1)break}const ge=R[we];ge&&ge.connect(ve)}}function K(Z,me){me===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(me.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(r===null)return;let me=Z.near,ve=Z.far;m.texture!==null&&(m.depthNear>0&&(me=m.depthNear),m.depthFar>0&&(ve=m.depthFar)),V.near=U.near=C.near=me,V.far=U.far=C.far=ve,(D!==V.near||W!==V.far)&&(r.updateRenderState({depthNear:V.near,depthFar:V.far}),D=V.near,W=V.far),V.layers.mask=Z.layers.mask|6,C.layers.mask=V.layers.mask&-5,U.layers.mask=V.layers.mask&-3;const we=Z.parent,ge=V.cameras;K(V,we);for(let Ue=0;Ue<ge.length;Ue++)K(ge[Ue],we);V.projectionMatrix.copy(C.projectionMatrix),V.projectionMatrixInverse.copy(C.projectionMatrixInverse),I===null&&Z.isPerspectiveCamera&&(I={camera:Z,fov:Z.fov,zoom:Z.zoom}),j(Z,V,we)};function j(Z,me,ve){ve===null?Z.matrix.copy(me.matrixWorld):(Z.matrix.copy(ve.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(me.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(me.projectionMatrix),Z.projectionMatrixInverse.copy(me.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Qa*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(h===null&&g===null))return f},this.setFoveation=function(Z){f=Z,h!==null&&(h.fixedFoveation=Z),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(V)},this.getCameraTexture=function(Z){return o[Z]};let ee=null;function be(Z,me){if(d=me.getViewerPose(u||s),M=me,d!==null){const ve=d.views;g!==null&&(e.setRenderTargetFramebuffer(b,g.framebuffer),e.setRenderTarget(b));let we=!1;ve.length!==V.cameras.length&&(V.cameras.length=0,we=!0);for(let Ce=0;Ce<ve.length;Ce++){const $e=ve[Ce];let je=null;if(g!==null)je=g.getViewport($e);else{const St=p.getViewSubImage(h,$e);je=St.viewport,Ce===0&&(e.setRenderTargetTextures(b,St.colorTexture,St.depthStencilTexture),e.setRenderTarget(b))}let Ge=B[Ce];Ge===void 0&&(Ge=new Zt,Ge.layers.enable(Ce),Ge.viewport=new ot,B[Ce]=Ge),Ge.matrix.fromArray($e.transform.matrix),Ge.matrix.decompose(Ge.position,Ge.quaternion,Ge.scale),Ge.projectionMatrix.fromArray($e.projectionMatrix),Ge.projectionMatrixInverse.copy(Ge.projectionMatrix).invert(),Ge.viewport.set(je.x,je.y,je.width,je.height),Ce===0&&(V.matrix.copy(Ge.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),we===!0&&V.cameras.push(Ge)}const ge=r.enabledFeatures;if(ge&&ge.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&y){p=i.getBinding();const Ce=p.getDepthInformation(ve[0]);Ce&&Ce.isValid&&Ce.texture&&m.init(Ce,r.renderState)}if(ge&&ge.includes("camera-access")&&y){e.state.unbindTexture(),p=i.getBinding();for(let Ce=0;Ce<ve.length;Ce++){const $e=ve[Ce].camera;if($e){let je=o[$e];je||(je=new El,o[$e]=je);const Ge=p.getCameraImage($e);je.sourceTexture=Ge}}}}for(let ve=0;ve<R.length;ve++){const we=w[ve],ge=R[ve];we!==null&&ge!==void 0&&ge.update(we,me,u||s)}ee&&ee(Z,me),me.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:me}),M=null}const Ie=new Cl;Ie.setAnimationLoop(be),this.setAnimationLoop=function(Z){ee=Z},this.dispose=function(){}}}const R0=new tt,Bl=new Le;Bl.set(-1,0,0,0,1,0,0,0,1);function C0(n,e){function t(m,o){m.matrixAutoUpdate===!0&&m.updateMatrix(),o.value.copy(m.matrix)}function i(m,o){o.color.getRGB(m.fogColor.value,Al(n)),o.isFog?(m.fogNear.value=o.near,m.fogFar.value=o.far):o.isFogExp2&&(m.fogDensity.value=o.density)}function r(m,o,c,T,b){o.isNodeMaterial?o.uniformsNeedUpdate=!1:o.isMeshBasicMaterial?a(m,o):o.isMeshLambertMaterial?(a(m,o),o.envMap&&(m.envMapIntensity.value=o.envMapIntensity)):o.isMeshToonMaterial?(a(m,o),p(m,o)):o.isMeshPhongMaterial?(a(m,o),d(m,o),o.envMap&&(m.envMapIntensity.value=o.envMapIntensity)):o.isMeshStandardMaterial?(a(m,o),h(m,o),o.isMeshPhysicalMaterial&&g(m,o,b)):o.isMeshMatcapMaterial?(a(m,o),M(m,o)):o.isMeshDepthMaterial?a(m,o):o.isMeshDistanceMaterial?(a(m,o),y(m,o)):o.isMeshNormalMaterial?a(m,o):o.isLineBasicMaterial?(s(m,o),o.isLineDashedMaterial&&l(m,o)):o.isPointsMaterial?f(m,o,c,T):o.isSpriteMaterial?u(m,o):o.isShadowMaterial?(m.color.value.copy(o.color),m.opacity.value=o.opacity):o.isShaderMaterial&&(o.uniformsNeedUpdate=!1)}function a(m,o){m.opacity.value=o.opacity,o.color&&m.diffuse.value.copy(o.color),o.emissive&&m.emissive.value.copy(o.emissive).multiplyScalar(o.emissiveIntensity),o.map&&(m.map.value=o.map,t(o.map,m.mapTransform)),o.alphaMap&&(m.alphaMap.value=o.alphaMap,t(o.alphaMap,m.alphaMapTransform)),o.bumpMap&&(m.bumpMap.value=o.bumpMap,t(o.bumpMap,m.bumpMapTransform),m.bumpScale.value=o.bumpScale,o.side===It&&(m.bumpScale.value*=-1)),o.normalMap&&(m.normalMap.value=o.normalMap,t(o.normalMap,m.normalMapTransform),m.normalScale.value.copy(o.normalScale),o.side===It&&m.normalScale.value.negate()),o.displacementMap&&(m.displacementMap.value=o.displacementMap,t(o.displacementMap,m.displacementMapTransform),m.displacementScale.value=o.displacementScale,m.displacementBias.value=o.displacementBias),o.emissiveMap&&(m.emissiveMap.value=o.emissiveMap,t(o.emissiveMap,m.emissiveMapTransform)),o.specularMap&&(m.specularMap.value=o.specularMap,t(o.specularMap,m.specularMapTransform)),o.alphaTest>0&&(m.alphaTest.value=o.alphaTest);const c=e.get(o),T=c.envMap,b=c.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(R0.makeRotationFromEuler(b)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Bl),m.reflectivity.value=o.reflectivity,m.ior.value=o.ior,m.refractionRatio.value=o.refractionRatio),o.lightMap&&(m.lightMap.value=o.lightMap,m.lightMapIntensity.value=o.lightMapIntensity,t(o.lightMap,m.lightMapTransform)),o.aoMap&&(m.aoMap.value=o.aoMap,m.aoMapIntensity.value=o.aoMapIntensity,t(o.aoMap,m.aoMapTransform))}function s(m,o){m.diffuse.value.copy(o.color),m.opacity.value=o.opacity,o.map&&(m.map.value=o.map,t(o.map,m.mapTransform))}function l(m,o){m.dashSize.value=o.dashSize,m.totalSize.value=o.dashSize+o.gapSize,m.scale.value=o.scale}function f(m,o,c,T){m.diffuse.value.copy(o.color),m.opacity.value=o.opacity,m.size.value=o.size*c,m.scale.value=T*.5,o.map&&(m.map.value=o.map,t(o.map,m.uvTransform)),o.alphaMap&&(m.alphaMap.value=o.alphaMap,t(o.alphaMap,m.alphaMapTransform)),o.alphaTest>0&&(m.alphaTest.value=o.alphaTest)}function u(m,o){m.diffuse.value.copy(o.color),m.opacity.value=o.opacity,m.rotation.value=o.rotation,o.map&&(m.map.value=o.map,t(o.map,m.mapTransform)),o.alphaMap&&(m.alphaMap.value=o.alphaMap,t(o.alphaMap,m.alphaMapTransform)),o.alphaTest>0&&(m.alphaTest.value=o.alphaTest)}function d(m,o){m.specular.value.copy(o.specular),m.shininess.value=Math.max(o.shininess,1e-4)}function p(m,o){o.gradientMap&&(m.gradientMap.value=o.gradientMap)}function h(m,o){m.metalness.value=o.metalness,o.metalnessMap&&(m.metalnessMap.value=o.metalnessMap,t(o.metalnessMap,m.metalnessMapTransform)),m.roughness.value=o.roughness,o.roughnessMap&&(m.roughnessMap.value=o.roughnessMap,t(o.roughnessMap,m.roughnessMapTransform)),o.envMap&&(m.envMapIntensity.value=o.envMapIntensity)}function g(m,o,c){m.ior.value=o.ior,o.diffuseRoughness>0&&(m.diffuseRoughness.value=o.diffuseRoughness,o.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=o.diffuseRoughnessMap,t(o.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),o.sheen>0&&(m.sheenColor.value.copy(o.sheenColor).multiplyScalar(o.sheen),m.sheenRoughness.value=o.sheenRoughness,o.sheenColorMap&&(m.sheenColorMap.value=o.sheenColorMap,t(o.sheenColorMap,m.sheenColorMapTransform)),o.sheenRoughnessMap&&(m.sheenRoughnessMap.value=o.sheenRoughnessMap,t(o.sheenRoughnessMap,m.sheenRoughnessMapTransform))),o.clearcoat>0&&(m.clearcoat.value=o.clearcoat,m.clearcoatRoughness.value=o.clearcoatRoughness,o.clearcoatMap&&(m.clearcoatMap.value=o.clearcoatMap,t(o.clearcoatMap,m.clearcoatMapTransform)),o.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=o.clearcoatRoughnessMap,t(o.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),o.clearcoatNormalMap&&(m.clearcoatNormalMap.value=o.clearcoatNormalMap,t(o.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(o.clearcoatNormalScale),o.side===It&&m.clearcoatNormalScale.value.negate())),o.dispersion>0&&(m.dispersion.value=o.dispersion),o.retroreflectivity>0&&(m.retroreflectivity.value=o.retroreflectivity),o.iridescence>0&&(m.iridescence.value=o.iridescence,m.iridescenceIOR.value=o.iridescenceIOR,m.iridescenceThicknessMinimum.value=o.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=o.iridescenceThicknessMaximum,o.iridescenceMap&&(m.iridescenceMap.value=o.iridescenceMap,t(o.iridescenceMap,m.iridescenceMapTransform)),o.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=o.iridescenceThicknessMap,t(o.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),o.transmission>0&&(m.transmission.value=o.transmission,m.transmissionSamplerMap.value=c.texture,m.transmissionSamplerSize.value.set(c.width,c.height),o.transmissionMap&&(m.transmissionMap.value=o.transmissionMap,t(o.transmissionMap,m.transmissionMapTransform)),m.thickness.value=o.thickness,o.thicknessMap&&(m.thicknessMap.value=o.thicknessMap,t(o.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=o.attenuationDistance,m.attenuationColor.value.copy(o.attenuationColor)),o.anisotropy>0&&(m.anisotropyVector.value.set(o.anisotropy*Math.cos(o.anisotropyRotation),o.anisotropy*Math.sin(o.anisotropyRotation)),o.anisotropyMap&&(m.anisotropyMap.value=o.anisotropyMap,t(o.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=o.specularIntensity,m.specularColor.value.copy(o.specularColor),o.specularColorMap&&(m.specularColorMap.value=o.specularColorMap,t(o.specularColorMap,m.specularColorMapTransform)),o.specularIntensityMap&&(m.specularIntensityMap.value=o.specularIntensityMap,t(o.specularIntensityMap,m.specularIntensityMapTransform))}function M(m,o){o.matcap&&(m.matcap.value=o.matcap)}function y(m,o){const c=e.get(o).light;m.referencePosition.value.setFromMatrixPosition(c.matrixWorld),m.nearDistance.value=c.shadow.camera.near,m.farDistance.value=c.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function P0(n,e,t,i){let r={},a={};function s(c,T){const b=T.program;i.uniformBlockBinding(c,b,r[c.id])}function l(c,T){let b=r[c.id];b===void 0&&(M(c),b=f(c),r[c.id]=b,c.addEventListener("dispose",m));const R=T.program;i.updateUBOMapping(c,R);const w=e.render.frame;a[c.id]!==w&&(u(c),a[c.id]=w)}function f(c){const T=n.createBuffer(),b=c.__size,R=c.usage;return n.bindBuffer(n.UNIFORM_BUFFER,T),n.bufferData(n.UNIFORM_BUFFER,b,R),n.bindBuffer(n.UNIFORM_BUFFER,null),T}function u(c){const T=r[c.id],b=c.uniforms,R=c.__cache;n.bindBuffer(n.UNIFORM_BUFFER,T);for(let w=0,_=b.length;w<_;w++){const E=b[w];if(Array.isArray(E))for(let I=0,C=E.length;I<C;I++)d(E[I],w,I,R);else d(E,w,0,R)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(c,T,b,R){if(h(c,T,b,R)===!0){const w=c.__offset,_=c.value;if(Array.isArray(_)){let E=0;for(let I=0;I<_.length;I++){const C=_[I],U=y(C,!0);p(C,c.__data,E),E+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else p(_,c.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,w,c.__data)}}function p(c,T,b){typeof c=="number"||typeof c=="boolean"?T[b]=c:c.isMatrix3?(T[b]=c.elements[0],T[b+1]=c.elements[1],T[b+2]=c.elements[2],T[b+3]=0,T[b+4]=c.elements[3],T[b+5]=c.elements[4],T[b+6]=c.elements[5],T[b+7]=0,T[b+8]=c.elements[6],T[b+9]=c.elements[7],T[b+10]=c.elements[8],T[b+11]=0):ArrayBuffer.isView(c)?T.set(c.subarray(0,T.length-b),b):c.toArray(T,b)}function h(c,T,b,R){const w=c.value,_=T+"_"+b;if(Array.isArray(w)){R[_]===void 0&&(R[_]=[]);const E=R[_];let I=!1;for(let C=0;C<w.length;C++)g(w[C],E,C)===!0&&(I=!0);return I}return g(w,R,_)}function g(c,T,b){if(T[b]===void 0)return typeof c=="number"||typeof c=="boolean"?T[b]=c:ArrayBuffer.isView(c)?T[b]=c.slice():T[b]=c.clone(),!0;{const R=T[b];if(typeof c=="number"||typeof c=="boolean"){if(R!==c)return T[b]=c,!0}else{if(ArrayBuffer.isView(c))return!0;if(R.equals(c)===!1)return R.copy(c),!0}}return!1}function M(c){const T=c.uniforms;let b=0;const R=16;for(let _=0,E=T.length;_<E;_++){const I=Array.isArray(T[_])?T[_]:[T[_]];for(let C=0,U=I.length;C<U;C++){const B=I[C],V=Array.isArray(B.value)?B.value:[B.value],D=Array.isArray(T[_])||Array.isArray(B.value);let W=b;for(let z=0,ne=V.length;z<ne;z++){const K=V[z],j=y(K,D),ee=b%R,be=ee%j.boundary,Ie=ee+be;b+=be,Ie!==0&&R-Ie<j.storage&&(b+=R-Ie),z===0&&(W=b),b+=j.storage}const J=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new J((b-W)/Float32Array.BYTES_PER_ELEMENT),B.__offset=W}}const w=b%R;return w>0&&(b+=R-w),c.__size=b,c.__cache={},this}function y(c,T){const b={boundary:0,storage:0};return typeof c=="number"||typeof c=="boolean"?(b.boundary=4,b.storage=4):c.isVector2?(b.boundary=8,b.storage=8):c.isVector3||c.isColor?(b.boundary=16,b.storage=12):c.isVector4?(b.boundary=16,b.storage=16):c.isMatrix3?(b.boundary=16,b.storage=48):c.isMatrix4?(b.boundary=16,b.storage=64):c.isTexture?Pe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(c)?(b.boundary=16,b.storage=c.byteLength):Pe("WebGLRenderer: Unsupported uniform value type.",c),T===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(c){const T=c.target;T.removeEventListener("dispose",m),n.deleteBuffer(r[T.id]),delete r[T.id],delete a[T.id]}function o(){for(const c in r)n.deleteBuffer(r[c]);r={},a={}}return{bind:s,update:l,dispose:o}}const D0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let nn=null;function L0(){return nn===null&&(nn=new Ml(D0,16,16,Wn,ln),nn.name="DFG_LUT",nn.minFilter=Lt,nn.magFilter=Lt,nn.wrapS=_n,nn.wrapT=_n,nn.generateMipmaps=!1,nn.needsUpdate=!0),nn}class hm{constructor(e={}){const{canvas:t=jc(),context:i=null,depth:r=!0,stencil:a=!1,alpha:s=!1,antialias:l=!1,premultipliedAlpha:f=!0,preserveDrawingBuffer:u=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:g=kt}=e;this.isWebGLRenderer=!0;let M;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=i.getContextAttributes().alpha}else M=s;const y=g,m=new Set([us,fs,cs]),o=new Set([kt,on,Ui,hi,ss,os]),c=new Uint32Array(4),T=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]};let R=null,w=null;const _=[],E=[];let I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=xn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const C=this;let U=!1,B=null,V=null,D=null,W=null;this._outputColorSpace=Wt;let J=0,z=0,ne=null,K=-1,j=null;const ee=new ot,be=new ot;let Ie=null;const Z=new Be(0);let me=0,ve=t.width,we=t.height,ge=1,Ue=null,ct=null;const Ce=new ot(0,0,ve,we),$e=new ot(0,0,ve,we);let je=!1;const Ge=new Oi,St=new ms;let dt=!1,Dt=!1;const at=new tt,en=new H,gt=new ot,Bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Gt=!1;function Ht(){return ne===null?ge:1}let N=i;function zt(S,L){return t.getContext(S,L)}let it,rt,de,ht,Re,De,A,x,O,te,Q,ae,fe,q,Y,oe,P,$,X,le,re,se,Ee;try{const S={alpha:!0,depth:r,stencil:a,antialias:l,premultipliedAlpha:f,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${is}`),t.addEventListener("webglcontextlost",Te,!1),t.addEventListener("webglcontextrestored",Fe,!1),t.addEventListener("webglcontextcreationerror",he,!1),N===null){const L="webgl2";if(N=zt(L,S),N===null)throw zt(L)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Oe()}catch(S){throw t.removeEventListener("webglcontextlost",Te,!1),t.removeEventListener("webglcontextrestored",Fe,!1),t.removeEventListener("webglcontextcreationerror",he,!1),qe("WebGLRenderer: "+S.message),S}function Oe(){it=new Fh(N),it.init(),re=new y0(N,it),rt=new Ah(N,it,e,re),de=new M0(N,it),rt.reversedDepthBuffer&&h&&de.buffers.depth.setReversed(!0),V=N.createFramebuffer(),D=N.createFramebuffer(),W=N.createFramebuffer(),ht=new Bh(N),Re=new o0,De=new b0(N,it,de,Re,rt,re,ht),A=new Uh(C),x=new Hf(N),se=new yh(N,x),O=new Oh(N,x,ht,se),te=new Hh(N,O,x,se,ht),$=new Gh(N,rt,De),Y=new Th(Re),Q=new s0(C,A,it,rt,se,Y),ae=new C0(C,Re),fe=new c0,q=new m0(it),P=new bh(C,A,de,te,M,f),oe=new S0(C,te,rt),Ee=new P0(N,ht,rt,de),X=new Eh(N,it,ht),le=new kh(N,it,ht),ht.programs=Q.programs,C.capabilities=rt,C.extensions=it,C.properties=Re,C.renderLists=fe,C.shadowMap=oe,C.state=de,C.info=ht}y!==kt&&(I=new Vh(y,t.width,t.height,l,r,a));const ie=new w0(C,N);this.xr=ie,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const S=it.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=it.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return ge},this.setPixelRatio=function(S){S!==void 0&&(ge=S,this.setSize(ve,we,!1))},this.getSize=function(S){return S.set(ve,we)},this.setSize=function(S,L,G=!0){if(ie.isPresenting){Pe("WebGLRenderer: Can't change size while VR device is presenting.");return}ve=S,we=L,t.width=Math.floor(S*ge),t.height=Math.floor(L*ge),G===!0&&(t.style.width=S+"px",t.style.height=L+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,S,L)},this.getDrawingBufferSize=function(S){return S.set(ve*ge,we*ge).floor()},this.setDrawingBufferSize=function(S,L,G){ve=S,we=L,ge=G,t.width=Math.floor(S*G),t.height=Math.floor(L*G),this.setViewport(0,0,S,L)},this.setEffects=function(S){if(y===kt){qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let L=0;L<S.length;L++)if(S[L].isOutputPass===!0){Pe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(ee)},this.getViewport=function(S){return S.copy(Ce)},this.setViewport=function(S,L,G,F){S.isVector4?Ce.set(S.x,S.y,S.z,S.w):Ce.set(S,L,G,F),de.viewport(ee.copy(Ce).multiplyScalar(Ht()).round())},this.getScissor=function(S){return S.copy($e)},this.setScissor=function(S,L,G,F){S.isVector4?$e.set(S.x,S.y,S.z,S.w):$e.set(S,L,G,F),de.scissor(be.copy($e).multiplyScalar(Ht()).round())},this.getScissorTest=function(){return je},this.setScissorTest=function(S){de.setScissorTest(je=S)},this.setOpaqueSort=function(S){Ue=S},this.setTransparentSort=function(S){ct=S},this.getClearColor=function(S){return S.copy(P.getClearColor())},this.setClearColor=function(){P.setClearColor(...arguments)},this.getClearAlpha=function(){return P.getClearAlpha()},this.setClearAlpha=function(){P.setClearAlpha(...arguments)},this.clear=function(S=!0,L=!0,G=!0){let F=0;if(S){let k=!1;if(ne!==null){const ue=ne.texture.format;k=m.has(ue)}if(k){const ue=ne.texture.type,xe=o.has(ue),ce=P.getClearColor(),_e=P.getClearAlpha(),ye=ce.r,Ne=ce.g,He=ce.b;xe?(c[0]=ye,c[1]=Ne,c[2]=He,c[3]=_e,N.clearBufferuiv(N.COLOR,0,c)):(T[0]=ye,T[1]=Ne,T[2]=He,T[3]=_e,N.clearBufferiv(N.COLOR,0,T))}else F|=N.COLOR_BUFFER_BIT}L&&(F|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),G&&(F|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F!==0&&N.clear(F)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),B=S},this.dispose=function(){t.removeEventListener("webglcontextlost",Te,!1),t.removeEventListener("webglcontextrestored",Fe,!1),t.removeEventListener("webglcontextcreationerror",he,!1),P.dispose(),fe.dispose(),q.dispose(),De.dispose(),Re.dispose(),A.dispose(),te.dispose(),O.dispose(),se.dispose(),Ee.dispose(),Q.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",As),ie.removeEventListener("sessionend",Ts),Un.stop()};function Te(S){S.preventDefault(),Ws("WebGLRenderer: Context Lost."),U=!0}function Fe(){Ws("WebGLRenderer: Context Restored."),U=!1;const S=ht.autoReset,L=oe.enabled,G=oe.autoUpdate,F=oe.needsUpdate,k=oe.type;Oe(),ht.autoReset=S,oe.enabled=L,oe.autoUpdate=G,oe.needsUpdate=F,oe.type=k}function he(S){qe("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Je(S){const L=S.target;L.removeEventListener("dispose",Je),_t(L)}function _t(S){bn(S),Re.remove(S)}function bn(S){const L=Re.get(S).programs;L!==void 0&&(L.forEach(function(G){Q.releaseProgram(G)}),S.isShaderMaterial&&Q.releaseShaderCache(S))}this.renderBufferDirect=function(S,L,G,F,k,ue){L===null&&(L=Bt);const xe=k.isMesh&&k.matrixWorld.determinantAffine()<0,ce=Vl(S,L,G,F,k);de.setMaterial(F,xe);let _e=G.index,ye=1;if(F.wireframe===!0){if(_e=O.getWireframeAttribute(G),_e===void 0)return;ye=2}const Ne=G.drawRange,He=G.attributes.position;let Se=Ne.start*ye,ze=(Ne.start+Ne.count)*ye;ue!==null&&(Se=Math.max(Se,ue.start*ye),ze=Math.min(ze,(ue.start+ue.count)*ye)),_e!==null?(Se=Math.max(Se,0),ze=Math.min(ze,_e.count)):He!=null&&(Se=Math.max(Se,0),ze=Math.min(ze,He.count));const ft=ze-Se;if(ft<0||ft===1/0)return;se.setup(k,F,ce,G,_e);let nt,et=X;if(_e!==null&&(nt=x.get(_e),et=le,et.setIndex(nt)),k.isMesh)F.wireframe===!0?(de.setLineWidth(F.wireframeLinewidth*Ht()),et.setMode(N.LINES)):et.setMode(N.TRIANGLES);else if(k.isLine){let yt=F.linewidth;yt===void 0&&(yt=1),de.setLineWidth(yt*Ht()),k.isLineSegments?et.setMode(N.LINES):k.isLineLoop?et.setMode(N.LINE_LOOP):et.setMode(N.LINE_STRIP)}else k.isPoints?et.setMode(N.POINTS):k.isSprite&&et.setMode(N.TRIANGLES);if(k.isBatchedMesh)if(it.get("WEBGL_multi_draw"))et.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const yt=k._multiDrawStarts,Me=k._multiDrawCounts,Ct=k._multiDrawCount,Ye=_e?x.get(_e).bytesPerElement:1,Fn=Re.get(F).currentProgram.getUniforms();for(let Et=0;Et<Ct;Et++)Fn.setValue(N,"_gl_DrawID",Et),et.render(yt[Et]/Ye,Me[Et])}else if(k.isInstancedMesh)et.renderInstances(Se,ft,k.count);else if(G.isInstancedBufferGeometry){const yt=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Me=Math.min(G.instanceCount,yt);et.renderInstances(Se,ft,Me)}else et.render(Se,ft)};function Es(S,L,G,F){B!==null&&S.isNodeMaterial&&B.setObject(F,S),dt===!0&&Y.setState(S,G,!1),S.transparent===!0&&S.side===gn&&S.forceSinglePass===!1?(S.side=It,S.needsUpdate=!0,Si(S,L,F),S.side=zn,S.needsUpdate=!0,Si(S,L,F),S.side=gn):Si(S,L,F)}this.compile=function(S,L,G=null){G===null&&(G=S),B!==null&&B.renderStart(S,L,G),w=q.get(G),w.init(L),E.push(w),G.traverseVisible(function(k){k.isLight&&k.layers.test(L.layers)&&(w.pushLight(k),k.castShadow&&w.pushShadow(k))}),S!==G&&S.traverseVisible(function(k){k.isLight&&k.layers.test(L.layers)&&(w.pushLight(k),k.castShadow&&w.pushShadow(k))}),w.setupLights(),B!==null&&B.updateLights(w.state.lightsArray),Dt=this.localClippingEnabled,dt=Y.init(this.clippingPlanes,Dt),dt===!0&&Y.setGlobalState(this.clippingPlanes,L),B!==null&&oe.render(w.state.shadowsArray,G,L);const F=new Set;return S.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const ue=k.material;if(ue)if(Array.isArray(ue))for(let xe=0;xe<ue.length;xe++){const ce=ue[xe];Es(ce,G,L,k),F.add(ce)}else Es(ue,G,L,k),F.add(ue)}),w=E.pop(),B!==null&&B.renderEnd(),F},this.compileAsync=function(S,L,G=null){const F=this.compile(S,L,G);return new Promise(k=>{function ue(){if(F.forEach(function(xe){const _e=Re.get(xe).currentProgram;(_e===void 0||_e.isReady())&&F.delete(xe)}),F.size===0){k(S);return}setTimeout(ue,10)}it.get("KHR_parallel_shader_compile")!==null?ue():setTimeout(ue,10)})};let Lr=null;function Hl(S){Lr&&Lr(S)}function As(){Un.stop()}function Ts(){Un.start()}const Un=new Cl;Un.setAnimationLoop(Hl),typeof self<"u"&&Un.setContext(self),this.setAnimationLoop=function(S){Lr=S,ie.setAnimationLoop(S),S===null?Un.stop():Un.start()},ie.addEventListener("sessionstart",As),ie.addEventListener("sessionend",Ts),this.render=function(S,L){if(L!==void 0&&L.isCamera!==!0){qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;B!==null&&B.renderStart(S,L);const G=ie.enabled===!0&&ie.isPresenting===!0,F=I!==null&&(ne===null||G)&&I.begin(C,ne);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(L),L=ie.getCamera()),S.isScene===!0&&S.onBeforeRender(C,S,L,ne),w=q.get(S,E.length),w.init(L),w.state.textureUnits=De.getTextureUnits(),E.push(w),at.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera?St.setFromArrayCamera(L):Ge.setFromProjectionMatrix(at,Qt,L.reversedDepth),Dt=this.localClippingEnabled,dt=Y.init(this.clippingPlanes,Dt),R=fe.get(S,_.length),R.init(),_.push(R),this.info.render.frame++,ie.enabled===!0&&ie.isPresenting===!0){const xe=C.xr.getDepthSensingMesh();xe!==null&&Ir(xe,L,-1/0,C.sortObjects)}Ir(S,L,0,C.sortObjects),R.finish(),B!==null&&B.updateLights(w.state.lightsArray),C.sortObjects===!0&&R.sort(Ue,ct),Gt=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,Gt&&P.addToRenderList(R,S),this.info.autoReset===!0&&this.info.reset(),dt===!0&&Y.beginShadows();const k=w.state.shadowsArray;if(oe.render(k,S,L),dt===!0&&Y.endShadows(),(F&&I.hasRenderPass())===!1){const xe=R.opaque,ce=R.transmissive;if(w.setupLights(),L.isArrayCamera){const _e=L.cameras;if(ce.length>0)for(let ye=0,Ne=_e.length;ye<Ne;ye++){const He=_e[ye];Rs(xe,ce,S,He)}Gt&&P.render(S);for(let ye=0,Ne=_e.length;ye<Ne;ye++){const He=_e[ye];ws(R,S,He,He.viewport)}}else ce.length>0&&Rs(xe,ce,S,L),Gt&&P.render(S),ws(R,S,L)}ne!==null&&z===0&&(De.updateMultisampleRenderTarget(ne),De.updateRenderTargetMipmap(ne)),F&&I.end(C),S.isScene===!0&&S.onAfterRender(C,S,L),se.resetDefaultState(),K=-1,j=null,E.pop(),E.length>0?(w=E[E.length-1],De.setTextureUnits(w.state.textureUnits),dt===!0&&Y.setGlobalState(C.clippingPlanes,w.state.camera)):w=null,_.pop(),_.length>0?R=_[_.length-1]:R=null,B!==null&&B.renderEnd()};function Ir(S,L,G,F){if(S.visible===!1)return;if(S.layers.test(L.layers)){if(S.isGroup)G=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(L);else if(S.isLight)w.pushLight(S),S.castShadow&&w.pushShadow(S);else if(S.isSprite){const xe=L.isArrayCamera?St:Ge;if(!S.frustumCulled||S.intersectsFrustum(xe)){F&&gt.setFromMatrixPosition(S.matrixWorld).applyMatrix4(at);const ce=te.update(S),_e=S.material;_e.visible&&R.push(S,ce,_e,G,gt.z,null,L)}}else if(S.isMesh||S.isLine||S.isPoints){const xe=L.isArrayCamera?St:Ge;if(!S.frustumCulled||S.intersectsFrustum(xe)){const ce=te.update(S),_e=S.material;if(F&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),gt.copy(S.boundingSphere.center)):(ce.boundingSphere===null&&ce.computeBoundingSphere(),gt.copy(ce.boundingSphere.center)),gt.applyMatrix4(S.matrixWorld).applyMatrix4(at)),Array.isArray(_e)){const ye=ce.groups;for(let Ne=0,He=ye.length;Ne<He;Ne++){const Se=ye[Ne],ze=_e[Se.materialIndex];ze&&ze.visible&&R.push(S,ce,ze,G,gt.z,Se,L)}}else _e.visible&&R.push(S,ce,_e,G,gt.z,null,L)}}}const ue=S.children;for(let xe=0,ce=ue.length;xe<ce;xe++)Ir(ue[xe],L,G,F)}function ws(S,L,G,F){const{opaque:k,transmissive:ue,transparent:xe}=S;w.setupLightsView(G),dt===!0&&Y.setGlobalState(C.clippingPlanes,G),F&&de.viewport(ee.copy(F)),k.length>0&&Hi(k,L,G),ue.length>0&&Hi(ue,L,G),xe.length>0&&Hi(xe,L,G),de.buffers.depth.setTest(!0),de.buffers.depth.setMask(!0),de.buffers.color.setMask(!0),de.setPolygonOffset(!1)}function Rs(S,L,G,F){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[F.id]===void 0){const Se=it.has("EXT_color_buffer_half_float")||it.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[F.id]=new sn(1,1,{generateMipmaps:!0,type:Se?ln:kt,minFilter:Dn,samples:Math.max(4,rt.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ve.workingColorSpace})}const ue=w.state.transmissionRenderTarget[F.id],xe=F.viewport||ee;ue.setSize(xe.z*C.transmissionResolutionScale,xe.w*C.transmissionResolutionScale);const ce=C.getRenderTarget(),_e=C.getActiveCubeFace(),ye=C.getActiveMipmapLevel();C.setRenderTarget(ue),C.getClearColor(Z),me=C.getClearAlpha(),me<1&&C.setClearColor(16777215,.5),C.clear(),Gt&&P.render(G);const Ne=C.toneMapping;C.toneMapping=xn;const He=F.viewport;if(F.viewport!==void 0&&(F.viewport=void 0),w.setupLightsView(F),dt===!0&&Y.setGlobalState(C.clippingPlanes,F),Hi(S,G,F),De.updateMultisampleRenderTarget(ue),De.updateRenderTargetMipmap(ue),it.has("WEBGL_multisampled_render_to_texture")===!1){let Se=!1;for(let ze=0,ft=L.length;ze<ft;ze++){const nt=L[ze],{object:et,geometry:yt,material:Me,group:Ct}=nt;if(Me.side===gn&&et.layers.test(F.layers)){const Ye=Me.side;Me.side=It,Me.needsUpdate=!0,Cs(et,G,F,yt,Me,Ct),Me.side=Ye,Me.needsUpdate=!0,Se=!0}}Se===!0&&(De.updateMultisampleRenderTarget(ue),De.updateRenderTargetMipmap(ue))}C.setRenderTarget(ce,_e,ye),C.setClearColor(Z,me),He!==void 0&&(F.viewport=He),C.toneMapping=Ne}function Hi(S,L,G){const F=L.isScene===!0?L.overrideMaterial:null;for(let k=0,ue=S.length;k<ue;k++){const xe=S[k],{object:ce,geometry:_e,group:ye}=xe;let Ne=xe.material;Ne.allowOverride===!0&&F!==null&&(Ne=F),ce.layers.test(G.layers)&&Cs(ce,L,G,_e,Ne,ye)}}function Cs(S,L,G,F,k,ue){B!==null&&k.isNodeMaterial&&B.setObject(S,k),S.onBeforeRender(C,L,G,F,k,ue),S.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),k.onBeforeRender(C,L,G,F,S,ue),k.transparent===!0&&k.side===gn&&k.forceSinglePass===!1?(k.side=It,k.needsUpdate=!0,C.renderBufferDirect(G,L,F,k,S,ue),k.side=zn,k.needsUpdate=!0,C.renderBufferDirect(G,L,F,k,S,ue),k.side=gn):C.renderBufferDirect(G,L,F,k,S,ue),S.onAfterRender(C,L,G,F,k,ue)}function Ps(S){let L=0;for(const G of S)G.texture!==null&&L++;return L}function Si(S,L,G){L.isScene!==!0&&(L=Bt);const F=Re.get(S),k=w.state.lights,ue=w.state.shadowsArray,xe=k.state.version,ce=Q.getParameters(S,k.state,ue,L,G,w.state.lightProbeGridArray),_e=Q.getProgramCacheKey(ce);let ye=F.programs;F.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?L.environment:null,F.fog=L.fog;const Ne=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;F.envMap=A.get(S.envMap||F.environment,Ne),F.envMapRotation=F.environment!==null&&S.envMap===null?L.environmentRotation:S.envMapRotation,ye===void 0&&(S.addEventListener("dispose",Je),ye=new Map,F.programs=ye,F.programVariants=new Map);let He=ye.get(_e);if(He!==void 0){if(F.currentProgram===He&&F.lightsStateVersion===xe)return Ls(S,ce),He}else ce.uniforms=Q.getUniforms(S),B!==null&&S.isNodeMaterial&&B.build(S,G,ce),S.onBeforeCompile(ce,C),He=Q.acquireProgram(ce,_e),ye.set(_e,He),F.uniforms=ce.uniforms;const Se=F.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Se.clippingPlanes=Y.uniform),Ls(S,ce),F.needsLights=Xl(S),F.lightsStateVersion=xe,F.needsLights&&(Se.ambientLightColor.value=k.state.ambient,Se.lightProbe.value=k.state.probe,Se.sunLights.value=k.state.sun,Se.sunLightShadows.value=k.state.sunShadow,Se.directionalLights.value=k.state.directional,Se.directionalLightShadows.value=k.state.directionalShadow,Se.spotLights.value=k.state.spot,Se.spotLightShadows.value=k.state.spotShadow,Se.rectAreaLights.value=k.state.rectArea,Se.ltc_1.value=k.state.rectAreaLTC1,Se.ltc_2.value=k.state.rectAreaLTC2,Se.pointLights.value=k.state.point,Se.pointLightShadows.value=k.state.pointShadow,Se.hemisphereLights.value=k.state.hemi,Se.sunShadowMatrix.value=k.state.sunShadowMatrix,Se.sunShadowCascade.value=k.state.sunShadowCascade,Se.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Se.spotLightMatrix.value=k.state.spotLightMatrix,Se.spotLightMap.value=k.state.spotLightMap,Se.pointShadowMatrix.value=k.state.pointShadowMatrix),F.numLightProbeGrids=Ps(w.state.lightProbeGridArray),F.currentProgram=He,F.uniformsList=null,He}function zl(S,L,G,F,k){const ue=Re.get(S),xe=ue.currentProgram.id+","+F+","+k;let ce=ue.programVariants.get(xe);return ce===void 0?(ce=Si(S,L,G),ue.programVariants.set(xe,ce)):(ue.currentProgram=ce,ue.uniformsList=null,ue.outputColorSpace=F,ue.toneMapping=k),ce}function Ds(S){if(S.uniformsList===null){const L=S.currentProgram.getUniforms();S.uniformsList=vr.seqWithValue(L.seq,S.uniforms)}return S.uniformsList}function Ls(S,L){const G=Re.get(S);G.outputColorSpace=L.outputColorSpace,G.batching=L.batching,G.batchingColor=L.batchingColor,G.instancing=L.instancing,G.instancingColor=L.instancingColor,G.instancingMorph=L.instancingMorph,G.skinning=L.skinning,G.morphTargets=L.morphTargets,G.morphNormals=L.morphNormals,G.morphColors=L.morphColors,G.morphTargetsCount=L.morphTargetsCount,G.numClippingPlanes=L.numClippingPlanes,G.numIntersection=L.numClipIntersection,G.vertexAlphas=L.vertexAlphas,G.vertexTangents=L.vertexTangents,G.toneMapping=L.toneMapping}function Vl(S,L,G,F,k){L.isScene!==!0&&(L=Bt),De.resetTextureUnits();const ue=L.fog,xe=F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial?L.environment:null,ce=ne===null?C.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:Ve.workingColorSpace,_e=F.isMeshStandardMaterial||F.isMeshLambertMaterial&&!F.envMap||F.isMeshPhongMaterial&&!F.envMap,ye=A.get(F.envMap||xe,_e),Ne=F.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,He=!!G.attributes.tangent&&(!!F.normalMap||F.anisotropy>0),Se=!!G.morphAttributes.position,ze=!!G.morphAttributes.normal,ft=!!G.morphAttributes.color;let nt=xn;F.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(nt=C.toneMapping);const et=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,yt=et!==void 0?et.length:0,Me=Re.get(F),Ct=w.state.lights;if(dt===!0&&(Dt===!0||S!==j)){const st=S===j&&F.id===K;Y.setState(F,S,st)}let Ye=!1,Fn=!1;F.version===Me.__version?Me.needsLights&&Me.lightsStateVersion!==Ct.state.version||k.isBatchedMesh&&Me.batching===!1||!k.isBatchedMesh&&Me.batching===!0||k.isBatchedMesh&&Me.batchingColor===!0&&k._colorsTexture===null||k.isBatchedMesh&&Me.batchingColor===!1&&k._colorsTexture!==null||k.isInstancedMesh&&Me.instancing===!1||!k.isInstancedMesh&&Me.instancing===!0||k.isSkinnedMesh&&Me.skinning===!1||!k.isSkinnedMesh&&Me.skinning===!0||k.isInstancedMesh&&Me.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Me.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Me.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Me.instancingMorph===!1&&k.morphTexture!==null||Me.envMap!==ye||F.fog===!0&&Me.fog!==ue||Me.numClippingPlanes!==void 0&&(Me.numClippingPlanes!==Y.numPlanes||Me.numIntersection!==Y.numIntersection)||Me.vertexAlphas!==Ne||Me.vertexTangents!==He||Me.morphTargets!==Se||Me.morphNormals!==ze||Me.morphColors!==ft||Me.morphTargetsCount!==yt||Me.numLightProbeGrids!==Ps(w.state.lightProbeGridArray)?Ye=!0:(Me.outputColorSpace!==ce||Me.toneMapping!==nt)&&(Fn=!0):(Ye=!0,Me.__version=F.version);let Et=Me.currentProgram;(Ye===!0||Fn===!0)&&(Et=Fn===!0?zl(F,L,k,ce,nt):Si(F,L,k),B&&F.isNodeMaterial&&B.onUpdateProgram(F,Et,Me));let zi=!1,yn=!1,On=!1;const Ke=Et.getUniforms(),Mt=Me.uniforms;if(de.useProgram(Et.program)&&(zi=!0,yn=!0,On=!0),F.id!==K&&(K=F.id,yn=!0),zi||j!==S){de.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),Ke.setValue(N,"projectionMatrix",S.projectionMatrix),Ke.setValue(N,"viewMatrix",S.matrixWorldInverse);const xt=Ke.map.cameraPosition;xt!==void 0&&xt.setValue(N,en.setFromMatrixPosition(S.matrixWorld)),rt.logarithmicDepthBuffer&&Ke.setValue(N,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(F.isMeshPhongMaterial||F.isMeshToonMaterial||F.isMeshLambertMaterial||F.isMeshBasicMaterial||F.isMeshStandardMaterial||F.isShaderMaterial)&&Ke.setValue(N,"isOrthographic",S.isOrthographicCamera===!0),j!==S&&(j=S,yn=!0,On=!0)}if(Me.needsLights&&(Ct.state.sunShadowMap.length>0&&Ke.setValue(N,"sunShadowMap",Ct.state.sunShadowMap,De),Ct.state.directionalShadowMap.length>0&&Ke.setValue(N,"directionalShadowMap",Ct.state.directionalShadowMap,De),Ct.state.spotShadowMap.length>0&&Ke.setValue(N,"spotShadowMap",Ct.state.spotShadowMap,De),Ct.state.pointShadowMap.length>0&&Ke.setValue(N,"pointShadowMap",Ct.state.pointShadowMap,De)),k.isSkinnedMesh){Ke.setOptional(N,k,"bindMatrix"),Ke.setOptional(N,k,"bindMatrixInverse");const st=k.skeleton;st&&(st.boneTexture===null&&st.computeBoneTexture(),Ke.setValue(N,"boneTexture",st.boneTexture,De))}k.isBatchedMesh&&(Ke.setOptional(N,k,"batchingTexture"),Ke.setValue(N,"batchingTexture",k._matricesTexture,De),Ke.setOptional(N,k,"batchingIdTexture"),Ke.setValue(N,"batchingIdTexture",k._indirectTexture,De),Ke.setOptional(N,k,"batchingColorTexture"),k._colorsTexture!==null&&Ke.setValue(N,"batchingColorTexture",k._colorsTexture,De));const Xt=G.morphAttributes;if((Xt.position!==void 0||Xt.normal!==void 0||Xt.color!==void 0)&&$.update(k,G,Et),(yn||Me.receiveShadow!==k.receiveShadow)&&(Me.receiveShadow=k.receiveShadow,Ke.setValue(N,"receiveShadow",k.receiveShadow)),(F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial)&&F.envMap===null&&L.environment!==null&&(Mt.envMapIntensity.value=L.environmentIntensity),Mt.dfgLUT!==void 0&&(Mt.dfgLUT.value=L0()),yn){if(Ke.setValue(N,"toneMappingExposure",C.toneMappingExposure),Me.needsLights&&Wl(Mt,On),ue&&F.fog===!0&&ae.refreshFogUniforms(Mt,ue),ae.refreshMaterialUniforms(Mt,F,ge,we,w.state.transmissionRenderTarget[S.id]),Me.needsLights&&Me.numLightProbeGrids>0){const st=b;let xt=0;for(const fn of w.state.lightProbeGridArray)fn.texture!==null&&(st.textures[xt]=fn.texture,st.min[xt]=fn.boundingBox.min,st.max[xt]=fn.boundingBox.max,st.resolution[xt]=fn.resolution,xt++);for(const fn in st)st[fn].length=xt;Mt.probesSH.value=st.textures,Mt.probesMin.value=st.min,Mt.probesMax.value=st.max,Mt.probesResolution.value=st.resolution}vr.upload(N,Ds(Me),Mt,De)}if(F.isShaderMaterial&&F.uniformsNeedUpdate===!0&&(vr.upload(N,Ds(Me),Mt,De),F.uniformsNeedUpdate=!1),F.isSpriteMaterial&&Ke.setValue(N,"center",k.center),Ke.setValue(N,"modelViewMatrix",k.modelViewMatrix),Ke.setValue(N,"normalMatrix",k.normalMatrix),Ke.setValue(N,"modelMatrix",k.matrixWorld),F.uniformsGroups!==void 0){const st=F.uniformsGroups;for(let xt=0,fn=st.length;xt<fn;xt++){const Ns=st[xt];Ee.update(Ns,Et),Ee.bind(Ns,Et)}}return Et}function Wl(S,L){S.ambientLightColor.needsUpdate=L,S.lightProbe.needsUpdate=L,S.sunLights.needsUpdate=L,S.sunLightShadows.needsUpdate=L,S.directionalLights.needsUpdate=L,S.directionalLightShadows.needsUpdate=L,S.pointLights.needsUpdate=L,S.pointLightShadows.needsUpdate=L,S.spotLights.needsUpdate=L,S.spotLightShadows.needsUpdate=L,S.rectAreaLights.needsUpdate=L,S.hemisphereLights.needsUpdate=L}function Xl(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return ne},this.setRenderTargetTextures=function(S,L,G){const F=Re.get(S);F.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,F.__autoAllocateDepthBuffer===!1&&(F.__useRenderToTexture=!1),Re.get(S.texture).__webglTexture=L,Re.get(S.depthTexture).__webglTexture=F.__autoAllocateDepthBuffer?void 0:G,F.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,L){const G=Re.get(S);G.__webglFramebuffer=L,G.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(S,L=0,G=0){ne=S,J=L,z=G;let F=null,k=!1,ue=!1;if(S){const ce=Re.get(S);if(ce.__useDefaultFramebuffer!==void 0){de.bindFramebuffer(N.FRAMEBUFFER,ce.__webglFramebuffer),ee.copy(S.viewport),be.copy(S.scissor),Ie=S.scissorTest,de.viewport(ee),de.scissor(be),de.setScissorTest(Ie),K=-1;return}else if(ce.__webglFramebuffer===void 0)De.setupRenderTarget(S);else if(ce.__hasExternalTextures)De.rebindTextures(S,Re.get(S.texture).__webglTexture,Re.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const Ne=S.depthTexture;if(ce.__boundDepthTexture!==Ne){if(Ne!==null&&Re.has(Ne)&&(S.width!==Ne.image.width||S.height!==Ne.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");De.setupDepthRenderbuffer(S)}}const _e=S.texture;(_e.isData3DTexture||_e.isDataArrayTexture||_e.isCompressedArrayTexture)&&(ue=!0);const ye=Re.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(ye[L])?F=ye[L][G]:F=ye[L],k=!0):S.samples>0&&De.useMultisampledRTT(S)===!1?F=Re.get(S).__webglMultisampledFramebuffer:Array.isArray(ye)?F=ye[G]:F=ye,ee.copy(S.viewport),be.copy(S.scissor),Ie=S.scissorTest}else ee.copy(Ce).multiplyScalar(ge).floor(),be.copy($e).multiplyScalar(ge).floor(),Ie=je;if(G!==0&&(F=V),de.bindFramebuffer(N.FRAMEBUFFER,F)&&de.drawBuffers(S,F),de.viewport(ee),de.scissor(be),de.setScissorTest(Ie),k){const ce=Re.get(S.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+L,ce.__webglTexture,G)}else if(ue){const ce=L;for(let _e=0;_e<S.textures.length;_e++){const ye=Re.get(S.textures[_e]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+_e,ye.__webglTexture,G,ce)}}else if(S!==null&&G!==0){const ce=Re.get(S.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ce.__webglTexture,G)}K=-1};function Is(S){const L=Re.get(S);return(L.__readFormat!==S.format||L.__readType!==S.type)&&(L.__readFormat=S.format,L.__readType=S.type,L.__formatReadable=rt.textureFormatReadable(S.format),L.__typeReadable=rt.textureTypeReadable(S.type)),L}this.readRenderTargetPixels=function(S,L,G,F,k,ue,xe,ce=0){if(!(S&&S.isWebGLRenderTarget)){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _e=Re.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&xe!==void 0&&(_e=_e[xe],Array.isArray(_e)&&(_e=_e[0])),_e){de.bindFramebuffer(N.FRAMEBUFFER,_e);try{const ye=S.textures[ce],Ne=ye.format,He=ye.type;S.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+ce);const Se=Is(ye);if(Se.__formatReadable===!1){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Se.__typeReadable===!1){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=S.width-F&&G>=0&&G<=S.height-k&&N.readPixels(L,G,F,k,re.convert(Ne),re.convert(He),ue)}finally{const ye=ne!==null?Re.get(ne).__webglFramebuffer:null;de.bindFramebuffer(N.FRAMEBUFFER,ye)}}},this.readRenderTargetPixelsAsync=async function(S,L,G,F,k,ue,xe,ce=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _e=Re.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&xe!==void 0&&(_e=_e[xe],Array.isArray(_e)&&(_e=_e[0])),_e)if(L>=0&&L<=S.width-F&&G>=0&&G<=S.height-k){de.bindFramebuffer(N.FRAMEBUFFER,_e);const ye=S.textures[ce],Ne=ye.format,He=ye.type;S.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+ce);const Se=Is(ye);if(Se.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Se.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ze=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,ze),N.bufferData(N.PIXEL_PACK_BUFFER,ue.byteLength,N.STREAM_READ),N.readPixels(L,G,F,k,re.convert(Ne),re.convert(He),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null);const ft=ne!==null?Re.get(ne).__webglFramebuffer:null;de.bindFramebuffer(N.FRAMEBUFFER,ft);const nt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await ef(N,nt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,ze),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,ue),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(ze),N.deleteSync(nt),ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,L=null,G=0){const F=Math.pow(2,-G),k=Math.floor(S.image.width*F),ue=Math.floor(S.image.height*F),xe=L!==null?L.x:0,ce=L!==null?L.y:0;De.setTexture2D(S,0),N.copyTexSubImage2D(N.TEXTURE_2D,G,0,0,xe,ce,k,ue),de.unbindTexture()},this.copyTextureToTexture=function(S,L,G=null,F=null,k=0,ue=0){let xe,ce,_e,ye,Ne,He,Se,ze,ft;const nt=S.isCompressedTexture?S.mipmaps[ue]:S.image;if(G!==null)xe=G.max.x-G.min.x,ce=G.max.y-G.min.y,_e=G.isBox3?G.max.z-G.min.z:1,ye=G.min.x,Ne=G.min.y,He=G.isBox3?G.min.z:0;else{const Ke=Math.pow(2,-k);xe=Math.floor(nt.width*Ke),ce=Math.floor(nt.height*Ke),S.isDataArrayTexture?_e=nt.depth:S.isData3DTexture?_e=Math.floor(nt.depth*Ke):_e=1,ye=0,Ne=0,He=0}F!==null?(Se=F.x,ze=F.y,ft=F.z):(Se=0,ze=0,ft=0);const et=re.convert(L.format),yt=re.convert(L.type);let Me;L.isData3DTexture?(De.setTexture3D(L,0),Me=N.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(De.setTexture2DArray(L,0),Me=N.TEXTURE_2D_ARRAY):(De.setTexture2D(L,0),Me=N.TEXTURE_2D),de.activeTexture(N.TEXTURE0),de.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,L.flipY),de.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),de.pixelStorei(N.UNPACK_ALIGNMENT,L.unpackAlignment);const Ct=de.getParameter(N.UNPACK_ROW_LENGTH),Ye=de.getParameter(N.UNPACK_IMAGE_HEIGHT),Fn=de.getParameter(N.UNPACK_SKIP_PIXELS),Et=de.getParameter(N.UNPACK_SKIP_ROWS),zi=de.getParameter(N.UNPACK_SKIP_IMAGES);de.pixelStorei(N.UNPACK_ROW_LENGTH,nt.width),de.pixelStorei(N.UNPACK_IMAGE_HEIGHT,nt.height),de.pixelStorei(N.UNPACK_SKIP_PIXELS,ye),de.pixelStorei(N.UNPACK_SKIP_ROWS,Ne),de.pixelStorei(N.UNPACK_SKIP_IMAGES,He);const yn=S.isDataArrayTexture||S.isData3DTexture,On=L.isDataArrayTexture||L.isData3DTexture;if(S.isDepthTexture){const Ke=Re.get(S),Mt=Re.get(L),Xt=Re.get(Ke.__renderTarget),st=Re.get(Mt.__renderTarget);de.bindFramebuffer(N.READ_FRAMEBUFFER,Xt.__webglFramebuffer),de.bindFramebuffer(N.DRAW_FRAMEBUFFER,st.__webglFramebuffer);for(let xt=0;xt<_e;xt++)yn&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Re.get(S).__webglTexture,k,He+xt),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Re.get(L).__webglTexture,ue,ft+xt)),N.blitFramebuffer(ye,Ne,ye+xe,Ne+ce,Se,ze,Se+xe,ze+ce,N.DEPTH_BUFFER_BIT,N.NEAREST);de.bindFramebuffer(N.READ_FRAMEBUFFER,null),de.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(k!==0||S.isRenderTargetTexture||Re.has(S)){const Ke=Re.get(S),Mt=Re.get(L);de.bindFramebuffer(N.READ_FRAMEBUFFER,D),de.bindFramebuffer(N.DRAW_FRAMEBUFFER,W);for(let Xt=0;Xt<_e;Xt++)yn?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ke.__webglTexture,k,He+Xt):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Ke.__webglTexture,k),On?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Mt.__webglTexture,ue,ft+Xt):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Mt.__webglTexture,ue),k!==0?N.blitFramebuffer(ye,Ne,ye+xe,Ne+ce,Se,ze,Se+xe,ze+ce,N.COLOR_BUFFER_BIT,N.NEAREST):On?N.copyTexSubImage3D(Me,ue,Se,ze,ft+Xt,ye,Ne,xe,ce):N.copyTexSubImage2D(Me,ue,Se,ze,ye,Ne,xe,ce);de.bindFramebuffer(N.READ_FRAMEBUFFER,null),de.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else On?S.isDataTexture||S.isData3DTexture?N.texSubImage3D(Me,ue,Se,ze,ft,xe,ce,_e,et,yt,nt.data):L.isCompressedArrayTexture?N.compressedTexSubImage3D(Me,ue,Se,ze,ft,xe,ce,_e,et,nt.data):N.texSubImage3D(Me,ue,Se,ze,ft,xe,ce,_e,et,yt,nt):S.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,ue,Se,ze,xe,ce,et,yt,nt.data):S.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,ue,Se,ze,nt.width,nt.height,et,nt.data):N.texSubImage2D(N.TEXTURE_2D,ue,Se,ze,xe,ce,et,yt,nt);de.pixelStorei(N.UNPACK_ROW_LENGTH,Ct),de.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Ye),de.pixelStorei(N.UNPACK_SKIP_PIXELS,Fn),de.pixelStorei(N.UNPACK_SKIP_ROWS,Et),de.pixelStorei(N.UNPACK_SKIP_IMAGES,zi),ue===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0&&N.generateMipmap(Me),de.unbindTexture()},this.initRenderTarget=function(S){Re.get(S).__webglFramebuffer===void 0&&De.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?De.setTextureCube(S,0):S.isData3DTexture?De.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?De.setTexture2DArray(S,0):De.setTexture2D(S,0),de.unbindTexture()},this.resetState=function(){J=0,z=0,ne=null,de.reset(),se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Ve._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ve._getUnpackColorSpace()}}const Bo=new cn(1,1,1);function pm(){const n=new Ae;v(n,.14,1.5,.14,7095332,-1.6,.75,0),v(n,.14,1.5,.14,7095332,1.6,.75,0),v(n,3.3,.05,.05,15261904,0,1.44,0,!1);const e=[[-1.2,.5,4765928],[-.6,.64,16316664],[0,.46,16308296],[.6,.58,15235224],[1.2,.5,9234592]];n.userData.clothes=[];for(const[t,i,r]of e){const a=v(n,.44,i,.08,r,t,1.44-i/2,0,!1);n.userData.clothes.push(a),v(n,.46,.07,.1,14209216,t,1.44,0,!1)}return v(n,.62,.3,.5,7899296,-1.05,.15,.72),v(n,.5,.1,.4,9097456,-1.05,.3,.72,!1),v(n,.4,.42,.4,8015398,1.15,.21,.7),n}function mm(){const n=new Ae;v(n,.66,.36,.56,11569224,0,.18,0),v(n,.72,.1,.62,13147224,0,.38,0),v(n,.7,.06,.6,9201720,0,.05,0);const e=new Ae;return v(e,.34,.16,.12,4765928,-.1,.46,0,!1),v(e,.28,.14,.12,16316664,.14,.48,.06,!1),v(e,.3,.12,.12,16308296,.02,.54,-.05,!1),v(e,.26,.12,.12,15235224,-.06,.6,.04,!1),v(e,.24,.1,.12,9234592,.08,.64,-.02,!1),e.visible=!1,n.add(e),n.userData.pile=e,n}function gm(){const n=new Ae;return v(n,3.4,.24,2.7,9081502,0,.12,0),v(n,2.9,.18,2.2,2917584,0,.21,0,!1),v(n,.3,.1,.16,16283704,-.6,.31,-.4,!1),v(n,.26,.1,.15,16316664,.5,.31,.35,!1),v(n,.24,.1,.14,16308296,.1,.31,.7,!1),v(n,.4,.06,.4,4765784,-.8,.29,.6,!1),n}function _m(){const n=new Ae,e=3700920,t=2631728,i=l=>{const f=new Ae;return f.position.set(0,.38,l),v(f,.08,.1,.78,t,0,.3,0),v(f,.08,.1,.78,t,0,-.3,0),v(f,.08,.78,.1,t,0,0,.3),v(f,.08,.78,.1,t,0,0,-.3),v(f,.05,.6,.05,12107980,0,0,0,!1),v(f,.05,.05,.6,12107980,0,0,0,!1),f},r=i(-.52),a=i(.55);n.add(r,a),v(n,.1,.1,1.05,e,0,.5,0),v(n,.1,.5,.1,e,0,.72,-.42),v(n,.1,.42,.1,e,0,.64,.4),v(n,.34,.1,.3,4207660,0,.94,-.42),v(n,.72,.1,.1,6318192,0,1.06,.46),v(n,.1,.24,.1,6318192,0,.92,.46),v(n,.36,.24,.24,13149272,0,1,.62);const s=U0("opa");return s.position.set(0,.62,-.36),s.rotation.y=0,n.add(s),n.userData={...s.userData,wheels:[r,a],isBicycle:!0},n}function xm(){const n=new Ae;return v(n,.72,.44,.54,9196072,0,.22,0),v(n,.76,.16,.58,11562036,0,.48,0),v(n,.16,.2,.6,16308288,0,.38,0,!1),n}function vm(){const n=new Ae;return v(n,1.3,.7,1.4,14186552,-.8,.35,-.4),v(n,.8,.4,1.4,15767624,-.8,.9,-.4),v(n,.56,.14,.16,6043680,.6,.07,.3),v(n,.16,.14,.56,6043680,.6,.07,.3),v(n,.26,.36,.26,16742432,.6,.26,.3,!1),v(n,.14,.22,.14,16769096,.6,.48,.3,!1),n}function Sm(){const n=new Ae;return v(n,2.2,.2,2.2,9198640,0,.1,0),v(n,.24,1.2,1.8,13149272,-.88,.8,0),v(n,.24,1.2,1.8,13149272,.88,.8,0),v(n,1.8,1.2,.24,12096072,0,.8,-.88),v(n,.56,1.2,.24,13149272,-.68,.8,.88),v(n,.56,1.2,.24,13149272,.68,.8,.88),v(n,.72,1,.16,2365458,0,.7,.82,!1),v(n,1.1,.24,.32,15771696,0,1.32,.92),v(n,2.6,.36,2.6,3902526,0,1.56,0),v(n,2,.34,2,5154888,0,1.88,0),v(n,1.2,.28,1.2,7131224,0,2.16,0),v(n,.44,.28,.44,8015398,1.25,.14,.75),v(n,.3,.16,.3,16308280,1.25,.34,.75),n}function Mm(){const n=new Ae;v(n,.82,2.6,.82,7095332,0,1.3,0),v(n,1.15,.45,1.15,5912604,0,.22,0),v(n,.1,2.6,.1,11038776,-.24,1.3,.56),v(n,.1,2.6,.1,11038776,.24,1.3,.56);for(let e=.35;e<=2.45;e+=.35)v(n,.56,.08,.12,13143112,0,e,.56);return v(n,2.8,.24,2.8,10250292,0,2.65,0),v(n,2.8,.36,.12,8146468,0,2.95,-1.34),v(n,.12,.36,2.8,8146468,-1.34,2.95,0),v(n,.12,.36,2.8,8146468,1.34,2.95,0),v(n,.9,.36,.12,8146468,-.95,2.95,1.34),v(n,.9,.36,.12,8146468,.95,2.95,1.34),v(n,1.7,1.1,1.5,13146194,0,3.3,-.25),v(n,.56,.85,.14,2628628,0,3.2,.48,!1),v(n,2.6,.45,2.5,3047476,0,4.05,-.15),v(n,1.8,.4,1.7,4761670,0,4.45,-.15),v(n,1,.3,1,7131224,0,4.78,-.15),n}function bm(){const n=new Ae;v(n,.92,.65,.92,3443768,0,.32,0),v(n,.68,.3,.68,4761672,0,.72,0);const e=[[-.36,.5,.44],[.28,.56,.44],[.44,.45,-.22],[-.44,.42,-.25],[.05,.78,.28],[-.2,.76,-.2]];for(const[t,i,r]of e)v(n,.16,.16,.16,15216728,t,i,r,!1);return n}function ym(){const n=new Ae;for(const e of[-.34,.34])for(const t of[-.3,.3])v(n,.1,.48,.1,7095332,e,.24,t);return v(n,.92,.1,.82,11038780,0,.53,0),v(n,.18,.16,.18,14178376,-.14,.66,-.06,!1),v(n,.1,.1,.1,16051936,.14,.63,.1,!1),v(n,.1,.1,.1,16051936,-.1,.63,.18,!1),n}function Em(n=13129800){const e=new Ae;for(const t of[-.18,.18])for(const i of[-.18,.18])v(e,.08,.3,.08,7095332,t,.15,i);return v(e,.48,.08,.48,9198128,0,.33,0),v(e,.4,.06,.4,n,0,.39,.02,!1),v(e,.48,.44,.08,8145960,0,.58,-.2),e}function Am(){const n=new Ae;return v(n,.96,.68,.78,9198644,0,.34,0),v(n,.24,.06,.04,15257728,-.22,.48,.4,!1),v(n,.24,.06,.04,15257728,.22,.48,.4,!1),v(n,.98,.08,.82,14867664,0,.72,0),v(n,.32,.04,.36,5806280,-.24,.77,.04,!1),v(n,.06,.16,.08,12107976,-.24,.84,-.18,!1),v(n,.34,.04,.36,2895928,.22,.77,.04,!1),v(n,.22,.16,.22,13126712,.22,.87,.04),v(n,.26,.04,.26,14211296,.22,.96,.04,!1),n}function Tm(n=12078148){const e=new Ae;return v(e,1.32,.14,.76,7095332,0,.07,0),v(e,1.16,.22,.64,n,0,.25,.04),v(e,1.32,.44,.2,n,0,.52,-.28),v(e,.16,.32,.74,n,-.6,.4,0),v(e,.16,.32,.74,n,.6,.4,0),v(e,.22,.2,.14,15779936,-.38,.46,-.12,!1,0,.18),v(e,.22,.2,.14,6334616,.38,.46,-.12,!1,0,-.18),e}function wm(){const n=new Ae;return v(n,.9,.36,.56,7095332,0,.18,0),v(n,.74,.14,.58,4729880,0,.14,0),v(n,.76,.54,.4,2895928,0,.63,0),Ft(n,.6,.38,.05,7917823,4761840,.95,0,.65,.2,!1),Ft(n,.22,.16,.06,16770152,16762936,.9,-.12,.68,.2,!1),v(n,.04,.22,.04,11055292,-.12,.98,-.04,!1,0,.35),v(n,.04,.22,.04,11055292,.12,.98,-.04,!1,0,-.35),n}function Rm(){const n=new Ae;return v(n,.38,.3,.38,12871744,0,.15,0),v(n,.44,.08,.44,13924428,0,.32,0),v(n,.34,.04,.34,4468768,0,.35,0,!1),v(n,.1,.34,.1,5012532,0,.52,0),v(n,.48,.2,.48,3707960,0,.68,0),v(n,.36,.2,.36,5552200,.06,.84,-.04),v(n,.22,.16,.22,7393368,-.08,.96,.06),n}function Cm(){const n=new Ae;return v(n,.32,.08,.32,5781536,0,.04,0),v(n,.1,.86,.1,7095332,0,.48,0),Ft(n,.42,.34,.42,16771228,16762968,1.15,0,1.02,0,!1),n}function Pm(n=12077120,e=2.6,t=2.2){const i=new Ae;return v(i,e,.04,t,n,0,.02,0,!1),v(i,e-.3,.05,t-.3,15255672,0,.022,0,!1),v(i,e-.6,.06,t-.6,n,0,.024,0,!1),i}function Dm(){const n=new Ae,e=.65;v(n,4.8,4.2,4.8,5518362,0,2.1,0),v(n,4.4,4.2,4.4,6175518,0,6.1,0),v(n,4,3.2,4,6701090,0,9.4,0);for(let a=0;a<8;a++){const s=a*Math.PI/4;Math.abs(Math.sin(s)-1)<.2||(v(n,2.4,1.1,1.15,4861462,Math.cos(s)*3.1,.55,Math.sin(s)*3.1,!0,-s),v(n,1.6,.65,.9,4335636,Math.cos(s)*4.1,.32,Math.sin(s)*4.1,!0,-s))}const t=[[0,3,2],[-1,3,3],[-2,3,4],[-3,3,5],[-3,2,6],[-3,1,7],[-3,0,8],[-3,-1,9],[-3,-2,10],[-3,-3,11],[-2,-3,12],[-1,-3,13],[0,-3,14],[1,-3,15],[2,-3,16],[3,-3,17],[3,-2,18],[3,-1,18]];for(const[a,s,l]of t){const f=(l-1)*e;v(n,.98,.16,.98,10252860,a,f-.08,s),v(n,.24,.35,.24,6044190,a*.78,f-.28,s*.78,!1);const u=a===0?0:Math.sign(a)*(Math.abs(a)+.42),d=s===0?0:Math.sign(s)*(Math.abs(s)+.42);v(n,.12,.55,.12,7097380,u,f+.25,d,!1)}[.35,1.95,3.55,5.1].forEach((a,s)=>{const l=2.6+s*2.35,f=5.45,u=Math.cos(a)*f,d=Math.sin(a)*f;v(n,3.2,.22,3.2,9201202,u,l-.1,d,!0,-a),v(n,2.2,.35,.55,6833698,Math.cos(a)*(f-1.5),l-.35,Math.sin(a)*(f-1.5),!0,-a);for(let h=0;h<4;h++)v(n,2.75,1.55,1.65,13161624,u,l+.78,d,!0,-a+h*Math.PI/4),v(n,2.82,.16,1.72,5797940,u,l+1.56,d,!0,-a+h*Math.PI/4),v(n,3.35,.36,2.05,3831346,u,l+1.78,d,!0,-a+h*Math.PI/4),v(n,2.45,.36,1.5,5149250,u,l+2.12,d,!0,-a+h*Math.PI/4),v(n,1.4,.32,.9,6598740,u,l+2.44,d,!0,-a+h*Math.PI/4);for(const h of[-.55,.55]){const g=a+h;Ft(n,.42,.44,.42,16770188,16758840,1.2,u+Math.cos(g)*1.32,l+.88,d+Math.sin(g)*1.32,!1)}const p=a+.85;v(n,.16,.75,.16,6043676,u+Math.cos(p)*1.45,l+.38,d+Math.sin(p)*1.45,!1),Ft(n,.24,.26,.24,16754728,16740368,1.4,u+Math.cos(p)*1.45,l+.85,d+Math.sin(p)*1.45,!1)});const r=17*e;v(n,5.2,.28,5.2,10252860,0,r-.14,0),v(n,4.4,.08,4.4,12488270,0,r-.01,0,!1);for(const[a,s]of[[-2.2,-2.2],[2.2,-2.2],[-2.2,2.2],[2.2,2.2]])v(n,.16,.9,.16,6043676,a,r+.45,s,!1),Ft(n,.26,.28,.26,16754728,16740368,1.5,a,r+1,s,!1);for(let a=0;a<16;a++){const s=a*Math.PI*2/16;v(n,3.8,.8,1.1,5781534,Math.cos(s)*4.6,r-.65,Math.sin(s)*4.6,!0,-s),v(n,4.4,1.6,3.8,2913840,Math.cos(s)*6.5,r+.1,Math.sin(s)*6.5,!0,-s),v(n,3.4,1.25,3,4364862,Math.cos(s)*7.3,r+1,Math.sin(s)*7.3,!0,-s)}return n}function Lm(n){const e=new Ae;v(e,3.6,4.2,1.8,5660778,0,1.6,-.8),v(e,4.2,2.8,2.2,4739676,0,.9,-.7),v(e,3.4,.4,1.6,4622396,0,3.8,-.8),v(e,.9,3.4,1.4,6450294,-1.55,1.3,-.2),v(e,.9,3.4,1.4,6450294,1.55,1.3,-.2);const t=n??vs(4761840,{transparent:!0,opacity:.88}),i=new Rt(Bo,t);i.scale.set(2,.35,1.4),i.position.set(0,3.45,-.2),e.add(i);const r=new Rt(Bo,t);r.scale.set(1.95,3.7,.38),r.position.set(0,1.55,.35),e.add(r);for(const a of[-.65,0,.65])v(e,.42,.24,.42,15268095,a,3.35,.38,!1),v(e,.52,.28,.56,15268095,a,-.28,.62,!1);return v(e,2.4,.16,.9,13955839,0,-.35,.78,!1),e}function Im(){const n=new Ae;return v(n,2.4,.36,1.3,8146472,0,.08,0),v(n,2.8,.24,1,9329714,0,.28,0),v(n,.5,.34,.7,7094816,-1.35,.32,0),v(n,2.1,.08,1.05,12750674,0,.38,0),v(n,.32,.14,.9,10250296,.5,.46,0),v(n,.14,2.1,.14,6043676,-.1,1.4,0),v(n,.1,.1,1.35,7094816,-.1,2.1,0),v(n,.1,1.35,1.25,16185072,-.22,1.48,0),v(n,.12,.28,.45,15222856,-.1,2.38,.18,!1),v(n,.18,.22,.18,16770168,1.35,.56,0,!1),n}const Gl=new cn(1,1,1),ui=new Map;function Nm(){const n=document.createElement("canvas");n.width=16,n.height=16;const e=n.getContext("2d");e.fillStyle="#e8e8e8",e.fillRect(0,0,16,16);for(let i=0;i<16;i++)for(let r=0;r<16;r++){const a=r===0||i===0||r===15||i===15,s=(r*73+i*139)%17/17;a?(e.fillStyle="rgba(0,0,0,0.09)",e.fillRect(r,i,1,1)):s<.25?(e.fillStyle="rgba(255,255,255,0.12)",e.fillRect(r,i,1,1)):s>.78&&(e.fillStyle="rgba(0,0,0,0.10)",e.fillRect(r,i,1,1))}const t=new gs(n);return t.magFilter=lt,t.minFilter=lt,new xi({color:16777215,map:t})}function Um(n,e,t=.14){const i=new xi({color:n});return i.onBeforeCompile=r=>{r.uniforms.uTime=e,r.uniforms.uSwayAmp={value:t},r.vertexShader=`uniform float uTime;
uniform float uSwayAmp;
`+r.vertexShader,r.vertexShader=r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      float wx = position.x;
      float wz = position.z;
      #ifdef USE_INSTANCING
        wx += instanceMatrix[3][0];
        wz += instanceMatrix[3][2];
      #endif
      float hf = clamp(position.y + 0.5, 0.0, 1.0);
      transformed.x += sin(uTime * 2.3 + wx * 0.65 + wz * 0.5) * uSwayAmp * hf;
      transformed.z += cos(uTime * 1.9 + wx * 0.5 + wz * 0.65) * (uSwayAmp * 0.7) * hf;`)},i}function Fm(n){const e=document.createElement("canvas");e.width=16,e.height=16;const t=e.getContext("2d");t.fillStyle="#2c84d0",t.fillRect(0,0,16,16),t.fillStyle="#58b4f4",t.fillRect(2,3,5,1),t.fillRect(9,11,5,1),t.fillStyle="#a8e4ff",t.fillRect(3,2,3,1),t.fillRect(10,10,3,1);const i=new gs(e);i.wrapS=Vn,i.wrapT=Vn,i.magFilter=lt,i.minFilter=lt;const r=new xi({color:16777215,map:i,transparent:!0,opacity:.9});return r.userData.waterTex=i,r.onBeforeCompile=a=>{a.uniforms.uTime=n,a.vertexShader=`uniform float uTime;
varying float vWaveHeight;
`+a.vertexShader,a.vertexShader=a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      float wx = position.x;
      float wz = position.z;
      float scaleY = 1.0;
      #ifdef USE_INSTANCING
        wx += instanceMatrix[3][0];
        wz += instanceMatrix[3][2];
        scaleY = max(0.2, length(instanceMatrix[1].xyz));
      #endif
      float wave = 0.0;
      if (position.y > 0.0) {
        wave = sin(uTime * 2.5 + wz * 0.55 + wx * 0.25) * 0.14
             + cos(uTime * 3.2 + wx * 0.65 - wz * 0.35) * 0.07;
        transformed.y += wave / scaleY;
      }
      vWaveHeight = wave;`),a.fragmentShader=`varying float vWaveHeight;
`+a.fragmentShader,a.fragmentShader=a.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      float foam = smoothstep(0.11, 0.20, vWaveHeight);
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.88, 0.97, 1.0), foam * 0.72);`)},r}function Om(n){const e=document.createElement("canvas");e.width=32,e.height=32;const t=e.getContext("2d");t.fillStyle="#2494dc",t.fillRect(0,0,32,32),t.fillStyle="#52c2f8",t.fillRect(3,0,4,14),t.fillRect(15,8,5,16),t.fillRect(25,2,3,12),t.fillStyle="#c8f4ff",t.fillRect(4,2,2,10),t.fillRect(17,10,2,12),t.fillRect(26,18,2,9);const i=new gs(e);i.wrapS=Vn,i.wrapT=Vn,i.magFilter=lt,i.minFilter=lt;const r=new xi({color:16777215,map:i,transparent:!0,opacity:.92});return r.userData.waterTex=i,r.onBeforeCompile=a=>{a.uniforms.uTime=n,a.vertexShader=`uniform float uTime;
varying vec3 vRiverPos;
`+a.vertexShader,a.vertexShader=a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      float wx = position.x;
      float wz = position.z;
      float scaleY = 1.0;
      #ifdef USE_INSTANCING
        wx += instanceMatrix[3][0];
        wz += instanceMatrix[3][2];
        scaleY = max(0.2, length(instanceMatrix[1].xyz));
      #endif
      if (position.y > 0.0) {
        transformed.y += sin(uTime * 5.2 - wz * 1.7 + wx * 0.9) * 0.055 / scaleY;
      }
      vRiverPos = vec3(wx, position.y * scaleY, wz);`),a.fragmentShader=`uniform float uTime;
varying vec3 vRiverPos;
`+a.fragmentShader,a.fragmentShader=a.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      float streak1 = sin(vRiverPos.x * 5.5 + sin(vRiverPos.z * 0.8 - uTime * 3.0) * 1.4);
      float flow1 = smoothstep(0.62, 0.95, streak1) * smoothstep(0.0, 0.85, sin(vRiverPos.z * 1.4 - uTime * 5.8 + vRiverPos.x * 0.7));
      float flow2 = smoothstep(0.7, 0.98, sin(vRiverPos.z * 2.2 - uTime * 7.2 + vRiverPos.x * 2.1));
      float foam = clamp(flow1 * 0.75 + flow2 * 0.55, 0.0, 1.0);
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.88, 0.98, 1.0), foam);`)},r}function vs(n,e={}){const t=`${n}-${e.transparent?"t":"o"}-${e.opacity??1}`;return ui.has(t)||ui.set(t,new xi({color:n,...e})),ui.get(t)}function I0(n,e=n,t=1){const i=`em-${n}-${e}-${t}`;return ui.has(i)||ui.set(i,new xi({color:n,emissive:e,emissiveIntensity:t})),ui.get(i)}function v(n,e,t,i,r,a,s,l,f=!0,u=0,d=0){const p=new Rt(Gl,vs(r));return p.scale.set(e,t,i),p.position.set(a,s,l),(u!==0||d!==0)&&(p.rotation.order="YXZ",p.rotation.set(0,u,d)),p.castShadow=f,p.receiveShadow=f,n.add(p),p}function Ft(n,e,t,i,r,a,s,l,f,u,d=!1){const p=new Rt(Gl,I0(r,a,s));return p.scale.set(e,t,i),p.position.set(l,f,u),p.castShadow=d,p.receiveShadow=!1,n.add(p),p}function N0(n,e="classic"){const t=n?.userData?.capGroup;if(!t)return;t.clear();const i=da.find(r=>r.id===e)??da[0];v(t,.5,.2,.46,i.main,0,1.3,0),v(t,.34,.11,.47,i.stripe,0,1.32,.01),v(t,.48,.06,.22,i.visor,0,1.21,.24),i.flame?(v(t,.14,.16,.14,16734232,0,1.46,.02,!1),v(t,.08,.12,.08,16771144,0,1.56,.02,!1)):i.crown&&(v(t,.1,.12,.08,16771144,-.14,1.44,.14,!1),v(t,.1,.16,.08,16771144,0,1.46,.14,!1),v(t,.1,.12,.08,16771144,.14,1.44,.14,!1))}function km(n="classic"){const e=new Ae,t=new Ae;t.position.set(-.12,.34,0),v(t,.16,.2,.16,2766928,0,-.1,0),v(t,.18,.1,.22,14168626,0,-.25,.03),v(t,.19,.04,.23,16053496,0,-.32,.03),e.add(t);const i=new Ae;i.position.set(.12,.34,0),v(i,.16,.2,.16,2766928,0,-.1,0),v(i,.18,.1,.22,14168626,0,-.25,.03),v(i,.19,.04,.23,16053496,0,-.32,.03),e.add(i),v(e,.44,.44,.26,2385096,0,.56,0),v(e,.16,.44,.27,16185082,0,.56,.01),v(e,.05,.44,.28,14168112,0,.56,.01),v(e,.46,.06,.28,3876892,0,.37,0),v(e,.34,.07,.28,1723552,0,.78,0),v(e,.36,.36,.16,14189604,0,.56,-.19),v(e,.34,.12,.14,15771712,0,.78,-.19);const r=new Ae;r.position.set(-.29,.74,0),v(r,.13,.26,.14,2385096,0,-.11,0),v(r,.12,.1,.12,16306084,0,-.29,0),e.add(r);const a=new Ae;a.position.set(.29,.74,0),v(a,.13,.26,.14,2385096,0,-.11,0),v(a,.12,.1,.12,16306084,0,-.29,0),e.add(a),v(e,.18,.08,.18,15449228,0,.82,0),v(e,.46,.42,.42,16306084,0,1.04,0),v(e,.05,.12,.1,15777422,-.25,1.03,.01),v(e,.05,.12,.1,15777422,.25,1.03,.01),v(e,.48,.24,.18,3548186,0,1.08,-.14),v(e,.07,.16,.14,3548186,-.22,1.06,.1),v(e,.07,.16,.14,3548186,.22,1.06,.1),v(e,.07,.11,.04,1709600,-.1,1.03,.21,!1),v(e,.07,.11,.04,1709600,.1,1.03,.21,!1),v(e,.03,.04,.05,16777215,-.09,1.06,.21,!1),v(e,.03,.04,.05,16777215,.11,1.06,.21,!1);const s=new Ae;return e.add(s),e.userData={leftLeg:t,rightLeg:i,leftArm:r,rightArm:a,capGroup:s},N0(e,n),e}function Bm(n){const e={"monkey-brown":{fur:9393710,belly:16043936,accent:16305208},"monkey-leaf":{fur:3902530,belly:13693096,accent:7396434},"monkey-aqua":{fur:3046088,belly:13430527,accent:6084863},"monkey-nebula":{fur:6057656,belly:14477050,accent:8974591},"monkey-ember":{fur:12071972,belly:16300160,accent:16745504},"monkey-sky":{fur:4890344,belly:16054527,accent:16769104,wings:!0},"monkey-storm":{fur:3953800,belly:14215423,accent:16308280,wings:!0},"monkey-gold":{fur:13933092,belly:16773296,accent:16771144},"monkey-bamboo":{fur:7119940,belly:15267012,accent:4753456},"monkey-sand":{fur:13149288,belly:16312520,accent:14710840},"monkey-berry":{fur:12077176,belly:16306404,accent:16746680},"monkey-stone":{fur:7634056,belly:13685980,accent:15771712},"monkey-copper":{fur:11820076,belly:16042140,accent:4769960},"monkey-royal":{fur:6438044,belly:15786239,accent:16308288},"monkey-moss":{fur:3042872,belly:12904612,accent:8707144},"monkey-jade":{fur:2660464,belly:13170916,accent:6353080},"monkey-coral":{fur:14704720,belly:16769240,accent:4774120},"monkey-ice":{fur:8702184,belly:16055551,accent:12645631},"monkey-shadow":{fur:3157052,belly:10261684,accent:12081400},"monkey-magma":{fur:9184280,belly:16293968,accent:16736280},"monkey-volt":{fur:14202912,belly:16775368,accent:4774143},"legend-moss":{fur:2517040,belly:12380316,accent:16308296,legend:!0},"legend-mist":{fur:4478108,belly:14478079,accent:8452351,legend:!0},"legend-ember":{fur:6560792,belly:15766612,accent:16758824,legend:!0},"legend-inferno":{fur:2497052,belly:14178344,accent:16750624,legend:!0,inferno:!0},"legend-volt":{fur:15254568,belly:16775376,accent:4776191,legend:!0},"legend-ice":{fur:7125224,belly:16055551,accent:12122367,legend:!0}},t=e[n]??e["monkey-brown"],i=new Ae,r=new Ae;r.position.set(-.15,.2,-.02),v(r,.14,.14,.14,t.fur,0,-.05,0),v(r,.16,.09,.22,t.belly,0,-.155,.07),i.add(r);const a=new Ae;a.position.set(.15,.2,-.02),v(a,.14,.14,.14,t.fur,0,-.05,0),v(a,.16,.09,.22,t.belly,0,-.155,.07),i.add(a),v(i,.44,.38,.32,t.fur,0,.36,.02),v(i,.3,.28,.08,t.belly,0,.35,.16);const s=new Ae;s.position.set(-.28,.46,.06),v(s,.12,.28,.12,t.fur,0,-.12,0),v(s,.13,.09,.13,t.belly,-.01,-.29,.02),t.legend&&v(s,.22,.14,.24,t.accent,-.02,.08,-.04),i.add(s);const l=new Ae;l.position.set(.28,.46,.06),v(l,.12,.28,.12,t.fur,0,-.12,0),v(l,.13,.09,.13,t.belly,.01,-.29,.02),t.legend&&v(l,.22,.14,.24,t.accent,.02,.08,-.04),i.add(l);const f=new Ae;f.position.set(0,.28,-.16),v(f,.09,.12,.14,t.fur,0,0,-.02),v(f,.09,.22,.09,t.fur,0,.14,-.1),v(f,.09,.09,.14,t.fur,0,.28,-.06),v(f,.13,.13,.13,t.accent,0,.36,-.02);const u=[];if(t.inferno){const M=new lr({color:16730128,emissive:16726016,emissiveIntensity:.9,roughness:.4}),y=new lr({color:16750616,emissive:16740352,emissiveIntensity:.95,roughness:.3}),m=new lr({color:16771144,emissive:16764960,emissiveIntensity:1,roughness:.2}),o=[[.18,.22,.18,M,0,.44,-.02],[.14,.2,.14,y,-.05,.56,-.04],[.12,.18,.12,y,.06,.54,.01],[.1,.16,.1,m,0,.65,-.02]];for(const[c,T,b,R,w,_,E]of o){const I=new Rt(new cn(c,T,b),R);I.position.set(w,_,E),I._basePos=[w,_,E],f.add(I),u.push(I)}}i.add(f);const d=new Ae;d.position.set(0,.6,.04),v(d,.46,.4,.4,t.fur,0,.16,.01),v(d,.34,.26,.08,t.belly,0,.15,.19),v(d,.26,.16,.1,t.belly,0,.08,.23),v(d,.04,.04,.03,2890260,-.04,.12,.28,!1),v(d,.04,.04,.03,2890260,.04,.12,.28,!1),v(d,.14,.2,.08,t.fur,-.29,.18,0),v(d,.08,.12,.09,t.belly,-.29,.18,.01),v(d,.14,.2,.08,t.fur,.29,.18,0),v(d,.08,.12,.09,t.belly,.29,.18,.01);const p=[];if(t.legend){if(v(d,.4,.1,.38,16308288,0,.41,.01),v(d,.1,.18,.1,t.accent,-.14,.53,.12),v(d,.1,.22,.1,t.accent,0,.55,.12),v(d,.1,.18,.1,t.accent,.14,.53,.12),t.inferno){const M=[4472906,6446186,8551564];for(let y=0;y<5;y++){const m=new lr({color:M[y%M.length],roughness:.95,transparent:!0,opacity:.72}),o=.11+y%2*.04,c=new Rt(new cn(o,o,o),m);c._smokePhase=y*1.25,c._smokeOffsetX=(y%3-1)*.09,c._smokeOffsetZ=y%2===0?-.05:.05,c.position.set(c._smokeOffsetX,.46+y*.11,c._smokeOffsetZ),d.add(c),p.push(c)}}i.scale.setScalar(1.42)}else n==="monkey-aqua"?(v(d,.15,.09,.05,1054752,-.11,.21,.24,!1),v(d,.15,.09,.05,1054752,.11,.21,.24,!1),v(d,.1,.03,.05,2635848,0,.22,.24,!1),v(i,.46,.16,.34,15218744,0,.23,.02),v(d,.1,.18,.2,t.accent,0,.44,-.02)):n==="monkey-leaf"?(v(d,.5,.18,.44,7095332,0,.36,.01),v(d,.42,.1,.36,9197618,0,.48,.01),v(d,.12,.2,.12,t.accent,0,.58,.02)):n==="monkey-nebula"?(v(d,.72,.07,.68,15255656,0,.38,.01),v(d,.44,.18,.42,15916164,0,.49,.01),v(d,.46,.06,.44,3696824,0,.43,.01)):n==="monkey-ember"?(v(d,.12,.22,.3,16746528,0,.46,.01,!1),v(d,.08,.16,.16,16769096,0,.58,.01,!1),v(i,.44,.1,.34,3287598,0,.52,.02)):(v(d,.14,.16,.14,t.accent,0,.42,.03),v(i,.44,.1,.34,14170168,0,.52,.02),v(i,.1,.16,.06,14170168,.12,.42,.19));n!=="monkey-aqua"&&(v(d,.08,.11,.04,1971736,-.1,.21,.22,!1),v(d,.08,.11,.04,1971736,.1,.21,.22,!1),v(d,.035,.04,.05,16777215,-.11,.24,.22,!1),v(d,.035,.04,.05,16777215,.09,.24,.22,!1)),i.add(d);let h=null,g=null;return t.wings&&(v(d,.16,.14,.16,t.accent,0,.42,.02),h=new Ae,h.position.set(-.2,.46,-.14),v(h,.46,.14,.24,16777215,-.24,.04,-.04),v(h,.34,.12,.18,t.fur,-.52,.08,-.06),v(h,.22,.08,.14,t.accent,-.7,.11,-.06),i.add(h),g=new Ae,g.position.set(.2,.46,-.14),v(g,.46,.14,.24,16777215,.24,.04,-.04),v(g,.34,.12,.18,t.fur,.52,.08,-.06),v(g,.22,.08,.14,t.accent,.7,.11,-.06),i.add(g)),i.userData={isMonkey:!0,leftLeg:r,rightLeg:a,leftArm:s,rightArm:l,tail:f,head:d,leftWing:h,rightWing:g,flamePuffs:u,smokePuffs:p},i}function Gm(n,e){const t=n?.userData;if(t){if(t.flamePuffs?.length)for(let i=0;i<t.flamePuffs.length;i++){const r=t.flamePuffs[i];if(!r?._basePos)continue;const[a,s,l]=r._basePos,f=.85+Math.sin(e*18+i*2.1)*.25;r.scale.set(f,.8+Math.cos(e*22+i*1.7)*.35,f),r.position.set(a+Math.sin(e*14+i)*.025,s+Math.sin(e*16+i)*.03,l),r.rotation.y=e*4+i}if(t.smokePuffs?.length)for(let i=0;i<t.smokePuffs.length;i++){const r=t.smokePuffs[i];if(r?._smokePhase===void 0)continue;const a=(e*.75+r._smokePhase)%1;r.position.set(r._smokeOffsetX+Math.sin(e*3+i)*.05,.46+a*.55,r._smokeOffsetZ+Math.cos(e*2.5+i)*.04);const s=.65+a*.75;r.scale.setScalar(s),r.material.opacity=Math.max(.08,(1-a)*.78),r.rotation.y=e*1.5+i}}}function Hm(){const n=new Ae;return v(n,.9,1.15,.75,7358504,0,.575,0),v(n,.14,.26,.78,14698568,-.25,.85,0),v(n,.14,.26,.78,4753632,-.05,.85,0),v(n,.14,.26,.78,4765784,.15,.85,0),v(n,.16,.24,.78,15779904,.32,.45,0),n}function zm(n,e=0){const t=new Ae;t.position.y=e;const i=n.x2-n.x1+1,r=(n.z2??n.y2)-(n.z1??n.y1)+1,a=(n.x1+n.x2)/2,s=n.z1??n.y1,l=n.z2??n.y2,f=(s+l)/2,u=n.style??"stilt";if(u==="bamboo"){const R=Math.min(i,r)*.44;for(let C=0;C<8;C++){const U=C*Math.PI/4;v(t,.24,1.15,.24,5929524,a+Math.cos(U)*(R+.35),-.5,f+Math.sin(U)*(R+.35))}for(let C=0;C<4;C++)v(t,R*2.35,.18,R*1.45,10254400,a,.04,f,!0,C*Math.PI/4);const w=1.65;for(let C=0;C<4;C++)v(t,R*1.9,w,R*1.15,13161624,a,.04+w/2+.08,f,!0,C*Math.PI/4),v(t,R*1.96,.14,R*1.2,5797940,a,.04+w+.04,f,!0,C*Math.PI/4);for(const C of[Math.PI*.25,Math.PI*.75,-Math.PI*.15,Math.PI*1.15]){const U=a+Math.cos(C)*(R*.96),B=f+Math.sin(C)*(R*.96);v(t,.46,.48,.14,5007404,U,.04+.95,B,!1,-C+Math.PI/2),Ft(t,.34,.36,.17,16770188,16758840,1.15,U,.04+.95,B,!1)}const _=f+R*.96;v(t,.72,1.05,.18,4994076,n.doorX,.04+.58,_,!1),v(t,.54,.92,.2,8149036,n.doorX,.04+.52,_,!1),v(t,1.2,.14,.85,10254400,n.doorX,-.02,l+.45);const E=.04+w+.1,I=[[R*2.55,.34,R*1.6,3962932,.16],[R*2,.34,R*1.25,5017664,.48],[R*1.35,.32,R*.85,6598740,.78],[R*.65,.28,R*.45,8177764,1.04]];for(const[C,U,B,V,D]of I)for(let W=0;W<4;W++)v(t,C,U,B,V,a,E+D,f,!0,W*Math.PI/4);return t}const d=u==="stilt"?.55:0,p=u==="edo"||u==="edo-shop";if(u==="stilt"){for(const b of[n.x1-.3,n.x2+.3])for(const R of[s-.3,l+.3])v(t,.24,.6,.24,7095332,b,.3,R);v(t,i+.2,.16,r+.8,10250296,a,d,f+.35),v(t,1.2,.14,.5,8934444,n.doorX,.15,l+.9),v(t,1.2,.14,.4,10250296,n.doorX,.35,l+.72)}const h={stilt:14201980,harbor:15659766,bamboo:14213304,cliff:6976128,forge:4732988,edo:15919832,"edo-shop":15919832},g={stilt:[13147200,14463056,15519856],harbor:[2904208,3957932,5537996],bamboo:[3962932,5017664,6598740],cliff:[3949656,5003376,6583440],forge:[7874592,10236968,13125680],edo:[3950166,3029064,5003888],"edo-shop":[4607584,3554896,5661304]},[M,y,m]=g[u]??g.stilt,o=h[u]??16051418,c=u==="harbor"?2.4:1.75;v(t,i-.15,c,r-.15,o,a,d+c/2,f),v(t,i,.22,r,8156260,a,d+.11,f);for(const b of[n.x1-.4,n.x2+.4])for(const R of[s-.4,l+.4])v(t,.2,c,.2,u==="bamboo"?6072388:p?3943454:6307876,b,d+c/2,R);p&&v(t,i,.18,.18,3943454,a,d+c-.1,l+.05);for(let b=n.x1;b<=n.x2;b++){if(b===n.doorX)continue;const R=u==="forge"?16750640:p?16770188:16771228,w=u==="forge"?16740376:16758840;v(t,.56,.58,.12,p?3943454:3160136,b,d+.98,l+.46,!1),Ft(t,.42,.44,.15,R,w,1.15,b,d+.98,l+.46,!1),u==="harbor"&&(v(t,.64,.16,.24,14174280,b,d+1.4,l+.54),v(t,.54,.56,.12,3160136,b,d+1.9,l+.46,!1),Ft(t,.4,.42,.14,16771228,16758840,1.1,b,d+1.9,l+.46,!1)),u==="cliff"&&Ft(t,.18,.24,.18,16310360,16758840,1.1,b,d+1.42,l+.56,!1)}if(p)for(const b of[n.x1-.46,n.x2+.46])v(t,.12,.56,.56,3943454,b,d+.98,f,!1),Ft(t,.15,.42,.42,16770188,16758840,1.1,b,d+.98,f,!1);v(t,.78,1.08,.14,4992024,n.doorX,d+.54,l+.46,!1),v(t,.58,.94,.16,p?6045736:8934444,n.doorX,d+.47,l+.46,!1),v(t,.1,.1,.18,16308288,n.doorX+.16,d+.5,l+.47,!1),p&&v(t,1,.14,.7,10254408,n.doorX,.07,l+.75),u==="edo-shop"&&(v(t,1.7,.1,.16,11546664,n.doorX,d+1.24,l+.52),v(t,.38,.72,.06,14174280,n.doorX-.42,d+.86,l+.55,!1),v(t,.38,.72,.06,14174280,n.doorX+.42,d+.86,l+.55,!1),Ft(t,.24,.3,.24,16738376,16732200,1.1,n.x1+.3,d+1.34,l+.6,!1),Ft(t,.24,.3,.24,16738376,16732200,1.1,n.x2-.3,d+1.34,l+.6,!1));const T=d+c;return v(t,i+.4,.32,r+.4,M,a,T+.16,f),v(t,i-.25,.34,r-.35,y,a,T+.48,f),v(t,i-.95,.28,r-1,m,a,T+.78,f),(u==="harbor"||u==="forge")&&(v(t,.46,.9,.46,5785672,n.x2-.5,T+.75,s+.5),u==="forge"&&v(t,.28,.24,.28,16742440,n.x2-.5,T+1.25,s+.5,!1)),t}function Vm(){const n=new Ae;return v(n,.46,.14,.46,4769880,0,.45,0),v(n,.14,.24,.14,16310344,-.16,.62,.16),v(n,.14,.24,.14,16310344,.16,.62,.16),v(n,.14,.28,.14,16310344,0,.66,-.16),n}function Wm(){const n=new Ae;return v(n,.66,.9,.24,7239816,0,.45,0),v(n,.44,.1,.26,10023167,0,.68,0,!1),v(n,.36,.08,.26,10023167,0,.5,0,!1),v(n,.42,.08,.26,10023167,0,.34,0,!1),n}function U0(n="fisher",e={}){const t={fisher:{coat:3176624,pants:3688536,hat:15255632,hair:4730912,belt:7095332},researcher:{coat:16053496,pants:3424340,hat:null,hair:6045744,belt:3160136},scout:{coat:3968072,pants:5783592,hat:7383104,hair:2891288,belt:9197618},elder:{coat:9457816,pants:3681348,hat:null,hair:15263984,belt:15777856,beard:!0},ember:{coat:12073e3,pants:2892840,hat:15761456,hair:2103320,belt:4735048},gardener:{coat:6072388,pants:4996136,hat:14205032,hair:3680284,belt:7884848},merchant:{coat:2906264,pants:2634824,hat:13121592,hair:4732968,belt:16308288},monk:{coat:5004424,pants:2633800,hat:11061480,hair:2367528,belt:15786112},weaver:{coat:14186552,pants:4994084,hat:6862928,hair:2628632,belt:15257728},grandma:{coat:9201840,pants:6047864,hat:null,hair:14211296,belt:15257728,hairBun:!0},opa:{coat:9208952,pants:4999236,hat:7100988,hair:14211296,belt:5786688,beard:!0}},i=t[n]??t.fisher,r=new Ae,a=new Ae;a.position.set(-.12,.34,e.sitting?.06:0),v(a,.16,.22,.16,i.pants,0,-.11,0),v(a,.17,.1,.2,3680288,0,-.28,.02),e.sitting&&(a.rotation.x=-Math.PI/2),r.add(a);const s=new Ae;s.position.set(.12,.34,e.sitting?.06:0),v(s,.16,.22,.16,i.pants,0,-.11,0),v(s,.17,.1,.2,3680288,0,-.28,.02),e.sitting&&(s.rotation.x=-Math.PI/2),r.add(s),v(r,.44,.44,.28,i.coat,0,.56,0),v(r,.46,.07,.3,i.belt,0,.38,0);const l=new Ae;l.position.set(-.29,.74,0),v(l,.13,.26,.14,i.coat,0,-.11,0),v(l,.12,.1,.12,16306084,0,-.29,0),r.add(l);const f=new Ae;return f.position.set(.29,.74,0),v(f,.13,.26,.14,i.coat,0,-.11,0),v(f,.12,.1,.12,16306084,0,-.29,0),r.add(f),v(r,.18,.08,.18,15449228,0,.82,0),v(r,.44,.42,.42,16306084,0,1.03,0),v(r,.46,.22,.44,i.hair,0,1.18,-.02),v(r,.07,.1,.04,1972256,-.1,1.02,.21,!1),v(r,.07,.1,.04,1972256,.1,1.02,.21,!1),i.beard&&v(r,.22,.18,.08,i.hair,0,.87,.2),i.hairBun&&v(r,.2,.2,.2,i.hair,0,1.34,-.08),i.hat&&(v(r,.64,.08,.64,i.hat,0,1.27,0),v(r,.42,.16,.42,i.hat,0,1.38,0)),r.userData={leftLeg:a,rightLeg:s,leftArm:l,rightArm:f},r}function Xm(n=5824656){const e=new Ae;v(e,.45,2,.6,5265512,-.85,1,0),v(e,.45,2,.6,5265512,.85,1,0),v(e,2.3,.45,.65,6450300,0,2.1,0),v(e,1.4,.3,.5,n,0,2.42,0,!1);const t=new Rt(new cn(1.25,1.8,.18),vs(n,{transparent:!0,opacity:.72}));return t.position.set(0,.95,0),e.add(t),e}function Km(){const n=new Ae;return v(n,2.2,.34,2.2,9081502,0,.17,0),v(n,1.8,.24,1.8,4761840,0,.28,0,!1),v(n,.56,1.1,.56,7765642,0,.65,0),v(n,1,.2,1,9081502,0,1.15,0),v(n,.26,.5,.26,8443135,0,1.45,0,!1),n}function qm(){const n=new Ae;return v(n,.16,1.6,.16,9197618,-1,.8,0),v(n,.16,1.6,.16,9197618,.4,.8,0),v(n,1.65,.16,.18,7095332,-.3,1.58,0),v(n,.06,.9,.06,13160668,-.5,1.05,0),v(n,.06,.9,.06,13160668,-.1,1.05,0),v(n,.52,.08,.26,15222856,-.3,.58,0),v(n,.5,1.1,.5,3705056,1.2,.55,-.2),v(n,.44,.12,1.2,16308288,1.2,.55,.55),n}function Ym(n=15222856){const e=new Ae;return v(e,1.6,.62,.72,9197618,0,.31,0),v(e,.12,1.5,.12,7095332,-.72,.75,-.28),v(e,.12,1.5,.12,7095332,.72,.75,-.28),v(e,1.75,.18,.96,n,0,1.52,.08),v(e,.44,.18,.98,16316664,0,1.53,.08),v(e,.26,.22,.26,16308280,-.4,.72,.05),v(e,.26,.22,.26,15222856,.35,.72,.05),e}function Zm(){const n=new Ae;v(n,2.8,.36,2,10250296,0,.18,0),v(n,.14,1.8,.14,7095332,-1.2,.9,-.7),v(n,.14,1.8,.14,7095332,1.2,.9,-.7),v(n,2.6,.1,.1,4992024,0,1.75,-.7);for(const[e,t]of[[-.8,16271432],[-.25,16308288],[.25,4773992],[.8,4761848]])v(n,.24,.28,.24,t,e,1.56,-.7,!1);return n}function $m(n="chicken"){const e=new Ae;if(n==="chicken")v(e,.34,.3,.4,16316664,0,.25,0),v(e,.24,.24,.24,16316664,0,.48,.14),v(e,.12,.1,.1,15218744,0,.62,.14,!1),v(e,.1,.08,.12,16298016,0,.46,.3,!1),v(e,.06,.14,.06,16298016,-.08,.07,0),v(e,.06,.14,.06,16298016,.08,.07,0);else if(n==="pig"){v(e,.46,.38,.64,16032948,0,.32,0),v(e,.34,.3,.28,16032948,0,.4,.36),v(e,.18,.14,.1,14973072,0,.36,.52,!1);for(const[t,i]of[[-.14,-.2],[.14,-.2],[-.14,.2],[.14,.2]])v(e,.1,.16,.1,14973072,t,.08,i)}else if(n==="cat")v(e,.3,.24,.44,16315628,0,.2,0),v(e,.22,.2,.2,16315628,0,.38,.16),v(e,.06,.09,.05,3683384,-.06,.52,.16,!1),v(e,.06,.09,.05,3683384,.06,.52,.16,!1),v(e,.05,.05,.05,15235216,0,.42,.28,!1),v(e,.07,.26,.06,15261908,0,.32,-.26,!1),v(e,.2,.06,.2,15251568,0,.02,.02);else{v(e,.52,.44,.66,16052968,0,.36,0),v(e,.32,.28,.26,3683384,0,.46,.36);for(const[t,i]of[[-.15,-.22],[.15,-.22],[-.15,.22],[.15,.22]])v(e,.1,.18,.1,3683384,t,.09,i)}return e}function Jm(){const n=new Ae,e=14172212,t=2889752;return v(n,.44,2.7,.44,e,-1.5,1.35,0),v(n,.44,2.7,.44,e,1.5,1.35,0),v(n,.56,.18,.56,t,-1.5,.09,0),v(n,.56,.18,.56,t,1.5,.09,0),v(n,3.7,.28,.3,e,0,2.2,0),v(n,4.2,.26,.44,t,0,2.78,0),v(n,4.5,.14,.48,t,0,2.96,0),v(n,.52,.36,.12,16050898,0,2.52,0,!1),n}export{G0 as $,U0 as A,cn as B,Be as C,um as D,Bm as E,_l as F,Ae as G,cm as H,qn as I,H as J,fa as K,Vo as L,Rt as M,Wo as N,j0 as O,Zt as P,em as Q,dm as R,om as S,Ze as T,xc as U,Xe as V,hm as W,rm as X,jt as Y,Xo as Z,mc as _,tm as a,Ho as a0,H0 as a1,O0 as a2,$l as a3,k0 as a4,V0 as a5,da as a6,W0 as a7,Q0 as a8,J0 as a9,Em as aA,Am as aB,Tm as aC,wm as aD,Rm as aE,Cm as aF,Pm as aG,F0 as aH,Gm as aI,Ft as aJ,q0 as aK,Y0 as aL,X0 as aM,Ql as aN,K0 as aO,z0 as aP,hr as aQ,jl as aR,Z0 as aS,Tf as aa,bt as ab,lm as ac,sm as ad,tt as ae,I0 as af,Ri as ag,Us as ah,nm as ai,Os as aj,B0 as ak,am as al,$0 as am,Go as an,Nm as ao,Fm as ap,Om as aq,Um as ar,fm as as,xi as at,km as au,N0 as av,pc as aw,bm as ax,Hm as ay,ym as az,vs as b,v as c,im as d,zm as e,Km as f,Ci as g,qm as h,Ym as i,Zm as j,Jm as k,pm as l,mm as m,gm as n,vm as o,Sm as p,Mm as q,Dm as r,Lm as s,Im as t,Xm as u,xm as v,$m as w,Vm as x,Wm as y,_m as z};
