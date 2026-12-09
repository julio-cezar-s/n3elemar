const initialHash=location.hash||"";
const initialTab=initialHash.match(/^#t(\d+)$/);
if(initialTab&&Number(initialTab[1])<TABS.length)go(Number(initialTab[1]));
else if(initialHash.startsWith("#grupo"))showGroup(Math.min(4,Math.max(0,Number(initialHash.replace("#grupo",""))||0)));
else showHome();
