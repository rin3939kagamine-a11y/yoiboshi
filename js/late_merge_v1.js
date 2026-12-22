/* Ver.1.09.1.27 — 第6章以降の物語データを、起動後に裏で読み込んで合体させる。
   起動時は第5章まで＋幕間で始め、残りは最初の画面が出た後に順番に読み込む。 */
var LATE_CHAPTERS_READY=false;
const LATE_CHAPTER_FILES=["js/chapter6_v0370.js?v=1.08.3.19", "js/chapter7_v0380.js?v=1.08.3.19", "js/chapter8_v0390.js?v=1.08.3.19", "js/chapter9_v0400.js?v=1.07.6.3", "js/chapter10_v0410.js?v=1.07.4.1", "js/chapter11_v0430.js?v=1.07.5.0", "js/chapter12_v0440.js?v=1.09.3.29", "js/chapter13_v0450.js?v=1.07.5.0", "js/chapter14_v0460.js?v=0.49.2.0", "js/chapter15_v0470.js?v=1.07.2.1", "js/chapter16_v0480.js?v=1.07.5.0", "js/chapter17_v0490.js?v=0.49.2.0", "js/chapter18_v0520.js?v=1.07.2.1", "js/chapter19_v0530.js?v=1.07.5.1", "js/chapter20_v0540.js?v=1.07.5.0-ibuki-depth1", "js/chapter21_v0560.js?v=1.07.8.1", "js/chapter22_v0570.js?v=1.07.3.1-sakuya-depth1.2", "js/chapter23_v0580.js?v=0.65.7.1", "js/chapter24_v0590.js?v=0.65.7.0", "js/chapter25_v0600.js?v=0.60.0.1", "js/chapter26_v0610.js?v=0.61.0.1", "js/chapter27_v0620.js?v=0.65.7.0", "js/chapter28_v0630.js?v=0.65.7.1", "js/chapter29_v0640.js?v=0.64.0.2", "js/chapter30_v0650.js?v=0.65.7.1", "js/chapter33_v0710.js?v=1.07.8.0", "js/chapter34_v0720.js?v=1.07.8.0", "js/chapter35_v0730.js?v=1.07.8.0", "js/chapter36_v0740.js?v=0.74.0.1", "js/chapter37_v0750.js?v=0.75.0.0", "js/chapter38_v0760.js?v=0.76.0.1", "js/chapter39_v0770.js?v=0.77.0.0", "js/chapter40_v0780.js?v=0.78.0.0", "js/chapter41_v0790.js?v=0.79.0.0", "js/chapter42_v0800.js?v=1.07.7.2", "js/chapter43_v0810.js?v=1.07.7.0", "js/chapter44_v0820.js?v=1.07.7.0", "js/chapter45_v0830.js?v=0.83.0.0", "js/chapter46_v0840.js?v=0.84.0.0", "js/chapter47_v0850.js?v=1.07.3.0", "js/chapter48_v0860.js?v=0.86.0.0", "js/chapter49_v0870.js?v=0.87.0.2", "js/chapter50_v0880.js?v=1.07.7.2", "js/chapter51_v0890.js?v=1.07.6.0", "js/chapter52_v0900.js?v=0.90.0.0", "js/chapter53_v0910.js?v=0.91.0.0", "js/chapter54_v0920.js?v=0.92.0.0", "js/chapter55_v0930.js?v=0.99.0.0", "js/chapter56_v0940.js?v=0.94.0.0", "js/chapter57_v0950.js?v=0.95.0.0", "js/chapter58_v0960.js?v=0.99.0.0", "js/chapter59_v0970.js?v=0.97.0.0", "js/chapter60_v0980.js?v=0.98.3.0", "js/chapter61_v0990.js?v=1.07.7.0", "js/chapter62_v0990.js?v=0.99.0.0", "js/chapter63_v0990.js?v=0.99.0.0", "js/chapter64_v0990.js?v=0.99.0.0", "js/chapter65_v0990.js?v=0.99.0.0", "js/chapter66_v0990.js?v=0.99.0.0", "js/chapter67_v0990.js?v=0.99.0.0", "js/chapter68_v0990.js?v=0.99.0.0", "js/chapter69_v0990.js?v=0.99.0.0", "js/chapter70_v0990.js?v=0.99.0.0", "js/chapter71_v1000.js?v=1.00.0.0", "js/chapter72_v1000.js?v=1.00.0.0", "js/chapter73_v1000.js?v=1.00.0.0", "js/chapter74_v1000.js?v=1.00.0.0", "js/chapter75_v1000.js?v=1.00.0.0", "js/chapter76_v1000.js?v=1.01.1.0", "js/chapter77_v1000.js?v=1.00.0.0", "js/chapter78_v1000.js?v=1.00.0.0", "js/chapter79_v1000.js?v=1.00.0.0", "js/chapter80_v1000.js?v=1.00.0.0", "js/chapter81_v1010.js?v=1.01.0.0", "js/chapter82_v1010.js?v=1.01.0.0", "js/chapter83_v1010.js?v=1.01.0.0", "js/chapter84_v1010.js?v=1.07.8.0", "js/chapter85_v1010.js?v=1.01.0.0", "js/chapter86_v1010.js?v=1.01.0.0", "js/chapter87_v1010.js?v=1.01.0.0", "js/chapter88_v1010.js?v=1.01.0.0", "js/chapter89_v1010.js?v=1.01.0.0", "js/chapter90_v1010.js?v=1.01.0.0", "js/chapter91_v1020.js?v=1.02.0.1", "js/chapter92_v1020.js?v=1.02.0.0", "js/chapter93_v1020.js?v=1.02.0.0", "js/chapter94_v1020.js?v=1.02.0.0", "js/chapter95_v1020.js?v=1.02.0.1", "js/chapter96_v1020.js?v=1.02.0.2", "js/chapter97_v1020.js?v=1.02.0.0", "js/chapter98_v1020.js?v=1.02.0.1", "js/chapter99_v1020.js?v=1.02.0.0", "js/chapter100_v1020.js?v=1.02.0.2", "js/chapter101_v1030.js?v=1.03.0.0", "js/chapter102_v1030.js?v=1.03.0.0", "js/chapter103_v1030.js?v=1.03.0.0", "js/chapter104_v1030.js?v=1.03.0.0", "js/chapter105_v1030.js?v=1.03.0.0", "js/chapter106_v1030.js?v=1.03.0.0", "js/chapter107_v1030.js?v=1.03.0.0", "js/chapter108_v1030.js?v=1.03.0.0", "js/chapter109_v1030.js?v=1.03.0.0", "js/chapter110_v1030.js?v=1.03.0.0", "js/chapter111_v1040.js?v=1.07.6.0", "js/chapter112_v1040.js?v=1.07.6.0", "js/chapter113_v1040.js?v=1.07.3.0", "js/chapter114_v1040.js?v=1.04.0.0", "js/chapter115_v1040.js?v=1.04.0.0", "js/chapter116_v1040.js?v=1.04.0.0", "js/chapter117_v1040.js?v=1.04.0.0", "js/chapter118_v1040.js?v=1.04.0.0", "js/chapter119_v1040.js?v=1.04.0.0", "js/chapter120_v1040.js?v=1.04.0.0", "js/chapter121_v1050.js?v=1.05.0.0", "js/chapter122_v1050.js?v=1.05.0.0", "js/chapter123_v1050.js?v=1.05.0.0", "js/chapter124_v1050.js?v=1.05.0.0", "js/chapter125_v1050.js?v=1.07.3.0", "js/chapter126_v1050.js?v=1.05.0.0", "js/chapter127_v1050.js?v=1.05.0.0", "js/chapter128_v1050.js?v=1.05.0.0", "js/chapter129_v1050.js?v=1.05.0.0", "js/chapter130_v1050.js?v=1.05.0.0", "js/chapter131_v1060.js?v=1.06.0.0", "js/chapter132_v1060.js?v=1.06.0.0", "js/chapter133_v1060.js?v=1.06.0.0", "js/chapter134_v1060.js?v=1.06.0.0", "js/chapter135_v1060.js?v=1.06.0.0", "js/chapter136_v1060.js?v=1.06.0.0", "js/chapter137_v1060.js?v=1.06.0.0", "js/chapter138_v1060.js?v=1.06.0.0", "js/chapter139_v1060.js?v=1.06.0.0", "js/chapter140_v1060.js?v=1.07.7.0", "js/chapter141_v1070.js?v=1.07.0.0", "js/chapter142_v1070.js?v=1.07.8.0", "js/chapter143_v1070.js?v=1.07.6.0", "js/chapter144_v1070.js?v=1.07.0.1", "js/chapter145_v1070.js?v=1.07.8.0", "js/chapter146_v1070.js?v=1.09.1.47", "js/chapter147_v1070.js?v=1.07.0.2", "js/chapter148_v1070.js?v=1.09.1.47", "js/chapter149_v1070.js?v=1.09.1.47", "js/chapter150_v1070.js?v=1.07.8.0", "js/chapter31_v0690.js?v=1.07.8.1", "js/chapter32_v0700.js?v=0.70.0.1"];
function mergeLateChapters(){
 if(typeof CHAPTER_STORIES==='undefined'||typeof QUESTS==='undefined'||typeof QUEST_BY_ID==='undefined')return;
 if(typeof CHAPTER6_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER6_STORIES);
 if(typeof CHAPTER6_QUESTS!=='undefined')for(const q of CHAPTER6_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER6_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER6_INVESTIGATION_CASES);
 if(typeof CHAPTER7_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER7_STORIES);
 if(typeof CHAPTER7_QUESTS!=='undefined')for(const q of CHAPTER7_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER7_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER7_INVESTIGATION_CASES);
 if(typeof CHAPTER8_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER8_STORIES);
 if(typeof CHAPTER8_QUESTS!=='undefined')for(const q of CHAPTER8_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER8_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER8_INVESTIGATION_CASES);
 if(typeof CHAPTER9_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER9_STORIES);
 if(typeof CHAPTER9_QUESTS!=='undefined')for(const q of CHAPTER9_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER9_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER9_INVESTIGATION_CASES);
 if(typeof CHAPTER10_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER10_STORIES);
 if(typeof CHAPTER10_QUESTS!=='undefined')for(const q of CHAPTER10_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER10_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER10_INVESTIGATION_CASES);
 if(typeof CHAPTER11_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER11_STORIES);
 if(typeof CHAPTER11_QUESTS!=='undefined')for(const q of CHAPTER11_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER11_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER11_INVESTIGATION_CASES);
 if(typeof CHAPTER12_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER12_STORIES);
 if(typeof CHAPTER12_QUESTS!=='undefined')for(const q of CHAPTER12_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER12_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER12_INVESTIGATION_CASES);
 if(typeof CHAPTER13_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER13_STORIES);
 if(typeof CHAPTER13_QUESTS!=='undefined')for(const q of CHAPTER13_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER13_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER13_INVESTIGATION_CASES);
 if(typeof CHAPTER14_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER14_STORIES);
 if(typeof CHAPTER14_QUESTS!=='undefined')for(const q of CHAPTER14_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER14_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER14_INVESTIGATION_CASES);
 if(typeof CHAPTER15_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER15_STORIES);
 if(typeof CHAPTER15_QUESTS!=='undefined')for(const q of CHAPTER15_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER15_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER15_INVESTIGATION_CASES);
 if(typeof CHAPTER16_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER16_STORIES);
 if(typeof CHAPTER16_QUESTS!=='undefined')for(const q of CHAPTER16_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER16_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER16_INVESTIGATION_CASES);
 if(typeof CHAPTER17_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER17_STORIES);
 if(typeof CHAPTER17_QUESTS!=='undefined')for(const q of CHAPTER17_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER17_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER17_INVESTIGATION_CASES);
 if(typeof CHAPTER18_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER18_STORIES);
 if(typeof CHAPTER18_QUESTS!=='undefined')for(const q of CHAPTER18_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER18_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER18_INVESTIGATION_CASES);
 if(typeof CHAPTER19_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER19_STORIES);
 if(typeof CHAPTER19_QUESTS!=='undefined')for(const q of CHAPTER19_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER19_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER19_INVESTIGATION_CASES);
 if(typeof CHAPTER20_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER20_STORIES);
 if(typeof CHAPTER20_QUESTS!=='undefined')for(const q of CHAPTER20_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER20_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER20_INVESTIGATION_CASES);
 if(typeof CHAPTER21_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER21_STORIES);
 if(typeof CHAPTER21_QUESTS!=='undefined')for(const q of CHAPTER21_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER21_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER21_INVESTIGATION_CASES);
 if(typeof CHAPTER22_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER22_STORIES);
 if(typeof CHAPTER22_QUESTS!=='undefined')for(const q of CHAPTER22_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER22_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER22_INVESTIGATION_CASES);
 if(typeof CHAPTER23_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER23_STORIES);
 if(typeof CHAPTER23_QUESTS!=='undefined')for(const q of CHAPTER23_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER23_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER23_INVESTIGATION_CASES);
 if(typeof CHAPTER24_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER24_STORIES);
 if(typeof CHAPTER24_QUESTS!=='undefined')for(const q of CHAPTER24_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER24_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER24_INVESTIGATION_CASES);
 if(typeof CHAPTER25_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER25_STORIES);
 if(typeof CHAPTER25_QUESTS!=='undefined')for(const q of CHAPTER25_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER25_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER25_INVESTIGATION_CASES);
 if(typeof CHAPTER26_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER26_STORIES);
 if(typeof CHAPTER26_QUESTS!=='undefined')for(const q of CHAPTER26_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER26_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER26_INVESTIGATION_CASES);
 if(typeof CHAPTER27_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER27_STORIES);
 if(typeof CHAPTER27_QUESTS!=='undefined')for(const q of CHAPTER27_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER27_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER27_INVESTIGATION_CASES);
 if(typeof CHAPTER28_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER28_STORIES);
 if(typeof CHAPTER28_QUESTS!=='undefined')for(const q of CHAPTER28_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER28_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER28_INVESTIGATION_CASES);
 if(typeof CHAPTER29_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER29_STORIES);
 if(typeof CHAPTER29_QUESTS!=='undefined')for(const q of CHAPTER29_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER29_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER29_INVESTIGATION_CASES);
 if(typeof CHAPTER30_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER30_STORIES);
 if(typeof CHAPTER30_QUESTS!=='undefined')for(const q of CHAPTER30_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER30_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER30_INVESTIGATION_CASES);
 if(typeof CHAPTER31_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER31_STORIES);
 if(typeof CHAPTER31_QUESTS!=='undefined')for(const q of CHAPTER31_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER31_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER31_INVESTIGATION_CASES);
 if(typeof CHAPTER32_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER32_STORIES);
 if(typeof CHAPTER32_QUESTS!=='undefined')for(const q of CHAPTER32_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER32_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER32_INVESTIGATION_CASES);
 if(typeof CHAPTER33_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER33_STORIES);
 if(typeof CHAPTER33_QUESTS!=='undefined')for(const q of CHAPTER33_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER33_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER33_INVESTIGATION_CASES);
 if(typeof CHAPTER34_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER34_STORIES);
 if(typeof CHAPTER34_QUESTS!=='undefined')for(const q of CHAPTER34_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER34_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER34_INVESTIGATION_CASES);
 if(typeof CHAPTER35_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER35_STORIES);
 if(typeof CHAPTER35_QUESTS!=='undefined')for(const q of CHAPTER35_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER35_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER35_INVESTIGATION_CASES);
 if(typeof CHAPTER36_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER36_STORIES);
 if(typeof CHAPTER36_QUESTS!=='undefined')for(const q of CHAPTER36_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER36_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER36_INVESTIGATION_CASES);
 if(typeof CHAPTER37_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER37_STORIES);
 if(typeof CHAPTER37_QUESTS!=='undefined')for(const q of CHAPTER37_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER37_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER37_INVESTIGATION_CASES);
 if(typeof CHAPTER38_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER38_STORIES);
 if(typeof CHAPTER38_QUESTS!=='undefined')for(const q of CHAPTER38_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER38_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER38_INVESTIGATION_CASES);
 if(typeof CHAPTER39_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER39_STORIES);
 if(typeof CHAPTER39_QUESTS!=='undefined')for(const q of CHAPTER39_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER39_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER39_INVESTIGATION_CASES);
 if(typeof CHAPTER40_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER40_STORIES);
 if(typeof CHAPTER40_QUESTS!=='undefined')for(const q of CHAPTER40_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER40_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER40_INVESTIGATION_CASES);
 if(typeof CHAPTER41_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER41_STORIES);
 if(typeof CHAPTER41_QUESTS!=='undefined')for(const q of CHAPTER41_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER41_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER41_INVESTIGATION_CASES);
 if(typeof CHAPTER42_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER42_STORIES);
 if(typeof CHAPTER42_QUESTS!=='undefined')for(const q of CHAPTER42_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER42_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER42_INVESTIGATION_CASES);
 if(typeof CHAPTER43_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER43_STORIES);
 if(typeof CHAPTER43_QUESTS!=='undefined')for(const q of CHAPTER43_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER43_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER43_INVESTIGATION_CASES);
 if(typeof CHAPTER44_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER44_STORIES);
 if(typeof CHAPTER44_QUESTS!=='undefined')for(const q of CHAPTER44_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER44_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER44_INVESTIGATION_CASES);
 if(typeof CHAPTER45_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER45_STORIES);
 if(typeof CHAPTER45_QUESTS!=='undefined')for(const q of CHAPTER45_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER45_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER45_INVESTIGATION_CASES);
 if(typeof CHAPTER46_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER46_STORIES);
 if(typeof CHAPTER46_QUESTS!=='undefined')for(const q of CHAPTER46_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER46_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER46_INVESTIGATION_CASES);
 if(typeof CHAPTER47_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER47_STORIES);
 if(typeof CHAPTER47_QUESTS!=='undefined')for(const q of CHAPTER47_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER47_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER47_INVESTIGATION_CASES);
 if(typeof CHAPTER48_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER48_STORIES);
 if(typeof CHAPTER48_QUESTS!=='undefined')for(const q of CHAPTER48_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER48_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER48_INVESTIGATION_CASES);
 if(typeof CHAPTER49_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER49_STORIES);
 if(typeof CHAPTER49_QUESTS!=='undefined')for(const q of CHAPTER49_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER49_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER49_INVESTIGATION_CASES);
 if(typeof CHAPTER50_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER50_STORIES);
 if(typeof CHAPTER50_QUESTS!=='undefined')for(const q of CHAPTER50_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER50_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER50_INVESTIGATION_CASES);
 if(typeof CHAPTER51_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER51_STORIES);
 if(typeof CHAPTER51_QUESTS!=='undefined')for(const q of CHAPTER51_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER51_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER51_INVESTIGATION_CASES);
 if(typeof CHAPTER52_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER52_STORIES);
 if(typeof CHAPTER52_QUESTS!=='undefined')for(const q of CHAPTER52_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER52_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER52_INVESTIGATION_CASES);
 if(typeof CHAPTER53_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER53_STORIES);
 if(typeof CHAPTER53_QUESTS!=='undefined')for(const q of CHAPTER53_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER53_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER53_INVESTIGATION_CASES);
 if(typeof CHAPTER54_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER54_STORIES);
 if(typeof CHAPTER54_QUESTS!=='undefined')for(const q of CHAPTER54_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER54_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER54_INVESTIGATION_CASES);
 if(typeof CHAPTER55_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER55_STORIES);
 if(typeof CHAPTER55_QUESTS!=='undefined')for(const q of CHAPTER55_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER55_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER55_INVESTIGATION_CASES);
 if(typeof CHAPTER56_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER56_STORIES);
 if(typeof CHAPTER56_QUESTS!=='undefined')for(const q of CHAPTER56_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER56_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER56_INVESTIGATION_CASES);
 if(typeof CHAPTER57_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER57_STORIES);
 if(typeof CHAPTER57_QUESTS!=='undefined')for(const q of CHAPTER57_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER57_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER57_INVESTIGATION_CASES);
 if(typeof CHAPTER58_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER58_STORIES);
 if(typeof CHAPTER58_QUESTS!=='undefined')for(const q of CHAPTER58_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER58_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER58_INVESTIGATION_CASES);
 if(typeof CHAPTER59_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER59_STORIES);
 if(typeof CHAPTER59_QUESTS!=='undefined')for(const q of CHAPTER59_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER59_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER59_INVESTIGATION_CASES);
 if(typeof CHAPTER60_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER60_STORIES);
 if(typeof CHAPTER60_QUESTS!=='undefined')for(const q of CHAPTER60_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER60_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER60_INVESTIGATION_CASES);
 if(typeof CHAPTER61_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER61_STORIES);
 if(typeof CHAPTER61_QUESTS!=='undefined')for(const q of CHAPTER61_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER61_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER61_INVESTIGATION_CASES);
 if(typeof CHAPTER62_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER62_STORIES);
 if(typeof CHAPTER62_QUESTS!=='undefined')for(const q of CHAPTER62_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER62_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER62_INVESTIGATION_CASES);
 if(typeof CHAPTER63_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER63_STORIES);
 if(typeof CHAPTER63_QUESTS!=='undefined')for(const q of CHAPTER63_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER63_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER63_INVESTIGATION_CASES);
 if(typeof CHAPTER64_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER64_STORIES);
 if(typeof CHAPTER64_QUESTS!=='undefined')for(const q of CHAPTER64_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER64_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER64_INVESTIGATION_CASES);
 if(typeof CHAPTER65_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER65_STORIES);
 if(typeof CHAPTER65_QUESTS!=='undefined')for(const q of CHAPTER65_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER65_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER65_INVESTIGATION_CASES);
 if(typeof CHAPTER66_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER66_STORIES);
 if(typeof CHAPTER66_QUESTS!=='undefined')for(const q of CHAPTER66_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER66_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER66_INVESTIGATION_CASES);
 if(typeof CHAPTER67_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER67_STORIES);
 if(typeof CHAPTER67_QUESTS!=='undefined')for(const q of CHAPTER67_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER67_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER67_INVESTIGATION_CASES);
 if(typeof CHAPTER68_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER68_STORIES);
 if(typeof CHAPTER68_QUESTS!=='undefined')for(const q of CHAPTER68_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER68_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER68_INVESTIGATION_CASES);
 if(typeof CHAPTER69_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER69_STORIES);
 if(typeof CHAPTER69_QUESTS!=='undefined')for(const q of CHAPTER69_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER69_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER69_INVESTIGATION_CASES);
 if(typeof CHAPTER70_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER70_STORIES);
 if(typeof CHAPTER70_QUESTS!=='undefined')for(const q of CHAPTER70_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER70_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER70_INVESTIGATION_CASES);
 if(typeof CHAPTER71_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER71_STORIES);
 if(typeof CHAPTER71_QUESTS!=='undefined')for(const q of CHAPTER71_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER71_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER71_INVESTIGATION_CASES);
 if(typeof CHAPTER72_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER72_STORIES);
 if(typeof CHAPTER72_QUESTS!=='undefined')for(const q of CHAPTER72_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER72_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER72_INVESTIGATION_CASES);
 if(typeof CHAPTER73_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER73_STORIES);
 if(typeof CHAPTER73_QUESTS!=='undefined')for(const q of CHAPTER73_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER73_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER73_INVESTIGATION_CASES);
 if(typeof CHAPTER74_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER74_STORIES);
 if(typeof CHAPTER74_QUESTS!=='undefined')for(const q of CHAPTER74_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER74_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER74_INVESTIGATION_CASES);
 if(typeof CHAPTER75_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER75_STORIES);
 if(typeof CHAPTER75_QUESTS!=='undefined')for(const q of CHAPTER75_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER75_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER75_INVESTIGATION_CASES);
 if(typeof CHAPTER76_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER76_STORIES);
 if(typeof CHAPTER76_QUESTS!=='undefined')for(const q of CHAPTER76_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER76_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER76_INVESTIGATION_CASES);
 if(typeof CHAPTER77_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER77_STORIES);
 if(typeof CHAPTER77_QUESTS!=='undefined')for(const q of CHAPTER77_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER77_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER77_INVESTIGATION_CASES);
 if(typeof CHAPTER78_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER78_STORIES);
 if(typeof CHAPTER78_QUESTS!=='undefined')for(const q of CHAPTER78_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER78_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER78_INVESTIGATION_CASES);
 if(typeof CHAPTER79_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER79_STORIES);
 if(typeof CHAPTER79_QUESTS!=='undefined')for(const q of CHAPTER79_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER79_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER79_INVESTIGATION_CASES);
 if(typeof CHAPTER80_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER80_STORIES);
 if(typeof CHAPTER80_QUESTS!=='undefined')for(const q of CHAPTER80_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER80_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER80_INVESTIGATION_CASES);
 if(typeof CHAPTER81_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER81_STORIES);
 if(typeof CHAPTER81_QUESTS!=='undefined')for(const q of CHAPTER81_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER81_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER81_INVESTIGATION_CASES);
 if(typeof CHAPTER82_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER82_STORIES);
 if(typeof CHAPTER82_QUESTS!=='undefined')for(const q of CHAPTER82_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER82_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER82_INVESTIGATION_CASES);
 if(typeof CHAPTER83_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER83_STORIES);
 if(typeof CHAPTER83_QUESTS!=='undefined')for(const q of CHAPTER83_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER83_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER83_INVESTIGATION_CASES);
 if(typeof CHAPTER84_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER84_STORIES);
 if(typeof CHAPTER84_QUESTS!=='undefined')for(const q of CHAPTER84_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER84_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER84_INVESTIGATION_CASES);
 if(typeof CHAPTER85_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER85_STORIES);
 if(typeof CHAPTER85_QUESTS!=='undefined')for(const q of CHAPTER85_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER85_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER85_INVESTIGATION_CASES);
 if(typeof CHAPTER86_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER86_STORIES);
 if(typeof CHAPTER86_QUESTS!=='undefined')for(const q of CHAPTER86_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER86_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER86_INVESTIGATION_CASES);
 if(typeof CHAPTER87_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER87_STORIES);
 if(typeof CHAPTER87_QUESTS!=='undefined')for(const q of CHAPTER87_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER87_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER87_INVESTIGATION_CASES);
 if(typeof CHAPTER88_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER88_STORIES);
 if(typeof CHAPTER88_QUESTS!=='undefined')for(const q of CHAPTER88_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER88_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER88_INVESTIGATION_CASES);
 if(typeof CHAPTER89_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER89_STORIES);
 if(typeof CHAPTER89_QUESTS!=='undefined')for(const q of CHAPTER89_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER89_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER89_INVESTIGATION_CASES);
 if(typeof CHAPTER90_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER90_STORIES);
 if(typeof CHAPTER90_QUESTS!=='undefined')for(const q of CHAPTER90_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER90_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER90_INVESTIGATION_CASES);
 if(typeof CHAPTER91_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER91_STORIES);
 if(typeof CHAPTER91_QUESTS!=='undefined')for(const q of CHAPTER91_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER91_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER91_INVESTIGATION_CASES);
 if(typeof CHAPTER92_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER92_STORIES);
 if(typeof CHAPTER92_QUESTS!=='undefined')for(const q of CHAPTER92_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER92_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER92_INVESTIGATION_CASES);
 if(typeof CHAPTER93_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER93_STORIES);
 if(typeof CHAPTER93_QUESTS!=='undefined')for(const q of CHAPTER93_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER93_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER93_INVESTIGATION_CASES);
 if(typeof CHAPTER94_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER94_STORIES);
 if(typeof CHAPTER94_QUESTS!=='undefined')for(const q of CHAPTER94_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER94_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER94_INVESTIGATION_CASES);
 if(typeof CHAPTER95_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER95_STORIES);
 if(typeof CHAPTER95_QUESTS!=='undefined')for(const q of CHAPTER95_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER95_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER95_INVESTIGATION_CASES);
 if(typeof CHAPTER96_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER96_STORIES);
 if(typeof CHAPTER96_QUESTS!=='undefined')for(const q of CHAPTER96_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER96_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER96_INVESTIGATION_CASES);
 if(typeof CHAPTER97_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER97_STORIES);
 if(typeof CHAPTER97_QUESTS!=='undefined')for(const q of CHAPTER97_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER97_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER97_INVESTIGATION_CASES);
 if(typeof CHAPTER98_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER98_STORIES);
 if(typeof CHAPTER98_QUESTS!=='undefined')for(const q of CHAPTER98_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER98_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER98_INVESTIGATION_CASES);
 if(typeof CHAPTER99_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER99_STORIES);
 if(typeof CHAPTER99_QUESTS!=='undefined')for(const q of CHAPTER99_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER99_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER99_INVESTIGATION_CASES);
 if(typeof CHAPTER100_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER100_STORIES);
 if(typeof CHAPTER100_QUESTS!=='undefined')for(const q of CHAPTER100_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER100_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER100_INVESTIGATION_CASES);
 if(typeof CHAPTER101_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER101_STORIES);
 if(typeof CHAPTER101_QUESTS!=='undefined')for(const q of CHAPTER101_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER101_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER101_INVESTIGATION_CASES);
 if(typeof CHAPTER102_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER102_STORIES);
 if(typeof CHAPTER102_QUESTS!=='undefined')for(const q of CHAPTER102_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER102_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER102_INVESTIGATION_CASES);
 if(typeof CHAPTER103_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER103_STORIES);
 if(typeof CHAPTER103_QUESTS!=='undefined')for(const q of CHAPTER103_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER103_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER103_INVESTIGATION_CASES);
 if(typeof CHAPTER104_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER104_STORIES);
 if(typeof CHAPTER104_QUESTS!=='undefined')for(const q of CHAPTER104_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER104_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER104_INVESTIGATION_CASES);
 if(typeof CHAPTER105_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER105_STORIES);
 if(typeof CHAPTER105_QUESTS!=='undefined')for(const q of CHAPTER105_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER105_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER105_INVESTIGATION_CASES);
 if(typeof CHAPTER106_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER106_STORIES);
 if(typeof CHAPTER106_QUESTS!=='undefined')for(const q of CHAPTER106_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER106_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER106_INVESTIGATION_CASES);
 if(typeof CHAPTER107_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER107_STORIES);
 if(typeof CHAPTER107_QUESTS!=='undefined')for(const q of CHAPTER107_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER107_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER107_INVESTIGATION_CASES);
 if(typeof CHAPTER108_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER108_STORIES);
 if(typeof CHAPTER108_QUESTS!=='undefined')for(const q of CHAPTER108_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER108_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER108_INVESTIGATION_CASES);
 if(typeof CHAPTER109_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER109_STORIES);
 if(typeof CHAPTER109_QUESTS!=='undefined')for(const q of CHAPTER109_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER109_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER109_INVESTIGATION_CASES);
 if(typeof CHAPTER110_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER110_STORIES);
 if(typeof CHAPTER110_QUESTS!=='undefined')for(const q of CHAPTER110_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER110_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER110_INVESTIGATION_CASES);
 if(typeof CHAPTER111_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER111_STORIES);
 if(typeof CHAPTER111_QUESTS!=='undefined')for(const q of CHAPTER111_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER111_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER111_INVESTIGATION_CASES);
 if(typeof CHAPTER112_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER112_STORIES);
 if(typeof CHAPTER112_QUESTS!=='undefined')for(const q of CHAPTER112_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER112_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER112_INVESTIGATION_CASES);
 if(typeof CHAPTER113_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER113_STORIES);
 if(typeof CHAPTER113_QUESTS!=='undefined')for(const q of CHAPTER113_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER113_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER113_INVESTIGATION_CASES);
 if(typeof CHAPTER114_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER114_STORIES);
 if(typeof CHAPTER114_QUESTS!=='undefined')for(const q of CHAPTER114_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER114_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER114_INVESTIGATION_CASES);
 if(typeof CHAPTER115_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER115_STORIES);
 if(typeof CHAPTER115_QUESTS!=='undefined')for(const q of CHAPTER115_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER115_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER115_INVESTIGATION_CASES);
 if(typeof CHAPTER116_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER116_STORIES);
 if(typeof CHAPTER116_QUESTS!=='undefined')for(const q of CHAPTER116_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER116_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER116_INVESTIGATION_CASES);
 if(typeof CHAPTER117_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER117_STORIES);
 if(typeof CHAPTER117_QUESTS!=='undefined')for(const q of CHAPTER117_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER117_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER117_INVESTIGATION_CASES);
 if(typeof CHAPTER118_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER118_STORIES);
 if(typeof CHAPTER118_QUESTS!=='undefined')for(const q of CHAPTER118_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER118_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER118_INVESTIGATION_CASES);
 if(typeof CHAPTER119_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER119_STORIES);
 if(typeof CHAPTER119_QUESTS!=='undefined')for(const q of CHAPTER119_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER119_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER119_INVESTIGATION_CASES);
 if(typeof CHAPTER120_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER120_STORIES);
 if(typeof CHAPTER120_QUESTS!=='undefined')for(const q of CHAPTER120_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER120_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER120_INVESTIGATION_CASES);
 if(typeof CHAPTER121_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER121_STORIES);
 if(typeof CHAPTER121_QUESTS!=='undefined')for(const q of CHAPTER121_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER121_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER121_INVESTIGATION_CASES);
 if(typeof CHAPTER122_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER122_STORIES);
 if(typeof CHAPTER122_QUESTS!=='undefined')for(const q of CHAPTER122_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER122_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER122_INVESTIGATION_CASES);
 if(typeof CHAPTER123_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER123_STORIES);
 if(typeof CHAPTER123_QUESTS!=='undefined')for(const q of CHAPTER123_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER123_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER123_INVESTIGATION_CASES);
 if(typeof CHAPTER124_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER124_STORIES);
 if(typeof CHAPTER124_QUESTS!=='undefined')for(const q of CHAPTER124_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER124_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER124_INVESTIGATION_CASES);
 if(typeof CHAPTER125_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER125_STORIES);
 if(typeof CHAPTER125_QUESTS!=='undefined')for(const q of CHAPTER125_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER125_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER125_INVESTIGATION_CASES);
 if(typeof CHAPTER126_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER126_STORIES);
 if(typeof CHAPTER126_QUESTS!=='undefined')for(const q of CHAPTER126_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER126_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER126_INVESTIGATION_CASES);
 if(typeof CHAPTER127_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER127_STORIES);
 if(typeof CHAPTER127_QUESTS!=='undefined')for(const q of CHAPTER127_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER127_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER127_INVESTIGATION_CASES);
 if(typeof CHAPTER128_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER128_STORIES);
 if(typeof CHAPTER128_QUESTS!=='undefined')for(const q of CHAPTER128_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER128_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER128_INVESTIGATION_CASES);
 if(typeof CHAPTER129_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER129_STORIES);
 if(typeof CHAPTER129_QUESTS!=='undefined')for(const q of CHAPTER129_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER129_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER129_INVESTIGATION_CASES);
 if(typeof CHAPTER130_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER130_STORIES);
 if(typeof CHAPTER130_QUESTS!=='undefined')for(const q of CHAPTER130_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER130_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER130_INVESTIGATION_CASES);
 if(typeof CHAPTER131_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER131_STORIES);
 if(typeof CHAPTER131_QUESTS!=='undefined')for(const q of CHAPTER131_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER131_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER131_INVESTIGATION_CASES);
 if(typeof CHAPTER132_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER132_STORIES);
 if(typeof CHAPTER132_QUESTS!=='undefined')for(const q of CHAPTER132_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER132_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER132_INVESTIGATION_CASES);
 if(typeof CHAPTER133_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER133_STORIES);
 if(typeof CHAPTER133_QUESTS!=='undefined')for(const q of CHAPTER133_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER133_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER133_INVESTIGATION_CASES);
 if(typeof CHAPTER134_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER134_STORIES);
 if(typeof CHAPTER134_QUESTS!=='undefined')for(const q of CHAPTER134_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER134_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER134_INVESTIGATION_CASES);
 if(typeof CHAPTER135_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER135_STORIES);
 if(typeof CHAPTER135_QUESTS!=='undefined')for(const q of CHAPTER135_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER135_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER135_INVESTIGATION_CASES);
 if(typeof CHAPTER136_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER136_STORIES);
 if(typeof CHAPTER136_QUESTS!=='undefined')for(const q of CHAPTER136_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER136_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER136_INVESTIGATION_CASES);
 if(typeof CHAPTER137_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER137_STORIES);
 if(typeof CHAPTER137_QUESTS!=='undefined')for(const q of CHAPTER137_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER137_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER137_INVESTIGATION_CASES);
 if(typeof CHAPTER138_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER138_STORIES);
 if(typeof CHAPTER138_QUESTS!=='undefined')for(const q of CHAPTER138_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER138_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER138_INVESTIGATION_CASES);
 if(typeof CHAPTER139_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER139_STORIES);
 if(typeof CHAPTER139_QUESTS!=='undefined')for(const q of CHAPTER139_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER139_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER139_INVESTIGATION_CASES);
 if(typeof CHAPTER140_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER140_STORIES);
 if(typeof CHAPTER140_QUESTS!=='undefined')for(const q of CHAPTER140_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER140_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER140_INVESTIGATION_CASES);
 if(typeof CHAPTER141_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER141_STORIES);
 if(typeof CHAPTER141_QUESTS!=='undefined')for(const q of CHAPTER141_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER141_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER141_INVESTIGATION_CASES);
 if(typeof CHAPTER142_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER142_STORIES);
 if(typeof CHAPTER142_QUESTS!=='undefined')for(const q of CHAPTER142_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER142_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER142_INVESTIGATION_CASES);
 if(typeof CHAPTER143_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER143_STORIES);
 if(typeof CHAPTER143_QUESTS!=='undefined')for(const q of CHAPTER143_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER143_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER143_INVESTIGATION_CASES);
 if(typeof CHAPTER144_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER144_STORIES);
 if(typeof CHAPTER144_QUESTS!=='undefined')for(const q of CHAPTER144_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER144_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER144_INVESTIGATION_CASES);
 if(typeof CHAPTER145_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER145_STORIES);
 if(typeof CHAPTER145_QUESTS!=='undefined')for(const q of CHAPTER145_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER145_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER145_INVESTIGATION_CASES);
 if(typeof CHAPTER146_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER146_STORIES);
 if(typeof CHAPTER146_QUESTS!=='undefined')for(const q of CHAPTER146_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER146_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER146_INVESTIGATION_CASES);
 if(typeof CHAPTER147_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER147_STORIES);
 if(typeof CHAPTER147_QUESTS!=='undefined')for(const q of CHAPTER147_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER147_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER147_INVESTIGATION_CASES);
 if(typeof CHAPTER148_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER148_STORIES);
 if(typeof CHAPTER148_QUESTS!=='undefined')for(const q of CHAPTER148_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER148_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER148_INVESTIGATION_CASES);
 if(typeof CHAPTER149_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER149_STORIES);
 if(typeof CHAPTER149_QUESTS!=='undefined')for(const q of CHAPTER149_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER149_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER149_INVESTIGATION_CASES);
 if(typeof CHAPTER150_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER150_STORIES);
 if(typeof CHAPTER150_QUESTS!=='undefined')for(const q of CHAPTER150_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER150_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER150_INVESTIGATION_CASES);
 if(typeof CHAPTER151_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER151_STORIES);
 if(typeof CHAPTER151_QUESTS!=='undefined')for(const q of CHAPTER151_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER151_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER151_INVESTIGATION_CASES);
 if(typeof CHAPTER152_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER152_STORIES);
 if(typeof CHAPTER152_QUESTS!=='undefined')for(const q of CHAPTER152_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER152_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER152_INVESTIGATION_CASES);
 if(typeof CHAPTER153_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER153_STORIES);
 if(typeof CHAPTER153_QUESTS!=='undefined')for(const q of CHAPTER153_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER153_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER153_INVESTIGATION_CASES);
 if(typeof CHAPTER154_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER154_STORIES);
 if(typeof CHAPTER154_QUESTS!=='undefined')for(const q of CHAPTER154_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER154_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER154_INVESTIGATION_CASES);
 if(typeof CHAPTER155_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER155_STORIES);
 if(typeof CHAPTER155_QUESTS!=='undefined')for(const q of CHAPTER155_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER155_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER155_INVESTIGATION_CASES);
 if(typeof CHAPTER156_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER156_STORIES);
 if(typeof CHAPTER156_QUESTS!=='undefined')for(const q of CHAPTER156_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER156_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER156_INVESTIGATION_CASES);
 if(typeof CHAPTER157_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER157_STORIES);
 if(typeof CHAPTER157_QUESTS!=='undefined')for(const q of CHAPTER157_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER157_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER157_INVESTIGATION_CASES);
 /* Ver.1.09.4.0: 第3章「白い獣の面」（第158〜167章）。 */
 if(typeof CHAPTER158_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER158_STORIES);
 if(typeof CHAPTER158_QUESTS!=='undefined')for(const q of CHAPTER158_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER158_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER158_INVESTIGATION_CASES);
 if(typeof CHAPTER159_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER159_STORIES);
 if(typeof CHAPTER159_QUESTS!=='undefined')for(const q of CHAPTER159_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER159_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER159_INVESTIGATION_CASES);
 if(typeof CHAPTER160_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER160_STORIES);
 if(typeof CHAPTER160_QUESTS!=='undefined')for(const q of CHAPTER160_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER160_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER160_INVESTIGATION_CASES);
 if(typeof CHAPTER161_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER161_STORIES);
 if(typeof CHAPTER161_QUESTS!=='undefined')for(const q of CHAPTER161_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER161_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER161_INVESTIGATION_CASES);
 if(typeof CHAPTER162_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER162_STORIES);
 if(typeof CHAPTER162_QUESTS!=='undefined')for(const q of CHAPTER162_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER162_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER162_INVESTIGATION_CASES);
 if(typeof CHAPTER163_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER163_STORIES);
 if(typeof CHAPTER163_QUESTS!=='undefined')for(const q of CHAPTER163_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER163_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER163_INVESTIGATION_CASES);
 if(typeof CHAPTER164_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER164_STORIES);
 if(typeof CHAPTER164_QUESTS!=='undefined')for(const q of CHAPTER164_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER164_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER164_INVESTIGATION_CASES);
 if(typeof CHAPTER165_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER165_STORIES);
 if(typeof CHAPTER165_QUESTS!=='undefined')for(const q of CHAPTER165_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER165_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER165_INVESTIGATION_CASES);
 if(typeof CHAPTER166_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER166_STORIES);
 if(typeof CHAPTER166_QUESTS!=='undefined')for(const q of CHAPTER166_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER166_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER166_INVESTIGATION_CASES);
 if(typeof CHAPTER167_STORIES!=='undefined')Object.assign(CHAPTER_STORIES,CHAPTER167_STORIES);
 if(typeof CHAPTER167_QUESTS!=='undefined')for(const q of CHAPTER167_QUESTS){if(q&&q.id&&!QUEST_BY_ID[q.id]){QUESTS.push(q);QUEST_BY_ID[q.id]=q;}}
 if(typeof CHAPTER167_INVESTIGATION_CASES!=='undefined'&&typeof INVESTIGATION_CASES!=='undefined')Object.assign(INVESTIGATION_CASES,CHAPTER167_INVESTIGATION_CASES);
 /* Ver.1.09.4: 後から合体したケースにも、手がかり題名と地点名の重なり解消を適用する。 */
 if(typeof normalizeInvestigationClueTitles==='function'&&typeof INVESTIGATION_CASES!=='undefined')for(const cd of Object.values(INVESTIGATION_CASES))normalizeInvestigationClueTitles(cd);
}
function loadLateChapters(){
 let i=0;
 const next=()=>{
  if(i>=LATE_CHAPTER_FILES.length){mergeLateChapters();LATE_CHAPTERS_READY=true;if(typeof render==='function')render();return;}
  const sc=document.createElement('script');
  sc.src=LATE_CHAPTER_FILES[i++];sc.async=false;
  sc.onload=next;sc.onerror=next;
  document.head.appendChild(sc);
 };
 next();
}
if(document.readyState==='complete')loadLateChapters();
else window.addEventListener('load',loadLateChapters);
