/* V0.69.0.0 additional artwork registrations */
(function(){for(const id of NEW_HERO_IDS_V0690){if(typeof ART_V2==='undefined')continue;for(const type of ['full_body','upper_body','face_icons'])if(ART_V2[type])ART_V2[type][id]=`assets/ART_V2/${type}/${id}.webp?v=0.69.1.0`;}})();
// v1.09.1.13: 白い残りやフチが残っていた6人は、今の全身絵から上半身を切り直したので版を上げる
(function(){if(typeof ART_V2==='undefined')return;for(const id of ['subaru','nonoka','rise','sora','mikoto','ren'])if(ART_V2.upper_body)ART_V2.upper_body[id]='assets/ART_V2/upper_body/'+id+'.webp?v=1.09.1.13';})();
