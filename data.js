// ─────────────────────────────────────────────────────────────────────────────
// Everything on this site that you might want to change lives in this file.
// Save it, reload the page, and the change is there. HOW TO ADD TO THIS.md explains each part.
// Empty quotes ("") are spots for your own words. They stay hidden on the site until you fill them.
// ─────────────────────────────────────────────────────────────────────────────
window.PORTFOLIO = {

title: "A Portrait of Politics and Propaganda and Artists Painting the Picture",
subtitle: "A course portfolio for Portrait of the Arabs, HIST 2281, Fall 2026",

// The second half of the reflection: your visual choices. Write each paragraph as its own string.
visualChoices: ["I picked the pictures in this portfolio because they are more representative of different people and sides that we are not always shown, whether that means showing more genuinely who the people are, or showing people who were hidden for political reasons."],

// The picture at the top of each paper.
paperPictures: {"professor": "olive-harvest-1930.jpg", "reaction-2": "umm-al-fahm-1949.jpg", "reaction-3": "olive-planting-2010.jpg", "mini-paper": "falastin-front-page-1932.jpg", "research-paper": "jabotinsky-1926.jpg"},

sides: {
  tellers: {"name":"Writers and picture makers","short":"Writers","color":"#d98600"},
  arab:    {"name":"Palestinians and Arab states","short":"Palestinians, Arab states","color":"#00a37a"},
  zionist: {"name":"Zionist movement and Israel","short":"Zionists, Israel","color":"#4d95f5"},
  british: {"name":"Britain, the UN and peace talks","short":"Britain, UN","color":"#c95fd0"}
},

// THE STORY. One line per picture. "text" is your caption. "by" is a short line under the title.
scenes: [
  {"id":"s-1896","year":"1896","name":"Title page of Der Judenstaat, first edition, 1896","by":"","text":"","image":"herzl-1896.jpg","alt":"Title page of Der Judenstaat by Theodor Herzl, 1896","made":"The book’s publisher, Leipzig and Vienna.","field":"linen"},
  {"id":"s-1911","year":"1911","name":"Editors and journalists of the newspaper Falastin, 1913","by":"","text":"","image":"falastin-editors-1913.jpg","alt":"Men in suits and fezzes, the staff of the newspaper Falastin, pose in rows in 1913","made":"Photographer unknown.","field":"crimson","wide":true},
  {"id":"s-1917","year":"1917","name":"The Balfour Declaration, November 2, 1917","by":"","text":"","image":"balfour-1917.jpg","alt":"The typed and signed Balfour Declaration","made":"British Foreign Office, signed by Arthur Balfour.","field":"linen","second":{"image":"falastin-cartoon-1932.jpg","alt":"Front page of Falastin with Balfour’s portrait, his letter and a cartoon of a man in a suit standing over Palestine","made":"Falastin front page, November 2, 1932 (detail with cartoon). Falastin newspaper, Jaffa."}},
  {"id":"s-1923","year":"1923","name":"Ze’ev Jabotinsky, Paris, 1926","by":"","text":"","image":"jabotinsky-1926.jpg","alt":"Studio portrait of Ze’ev Jabotinsky in round glasses, 1926","made":"Photographer Britt, Paris (Israel Government Press Office).","field":"indigo"},
  {"id":"s-1937","year":"1937","name":"Olive harvest, 1930","by":"","text":"","image":"olive-harvest-1930.jpg","alt":"People on tall wooden ladders harvest olives from a large tree, 1930","made":"Khalil Raad.","field":"olive","paper":"professor"},
  {"id":"s-1948","year":"1948","name":"Arab residents forced out of Haifa, April 1948","by":"","text":"","image":"haifa-1948.jpg","alt":"Men push a cart loaded with rolled bedding through a Haifa street while armed men walk behind, April 1948","made":"Photographer unknown.","field":"black","full":true},
  {"id":"s-1949","year":"1949","name":"Umm al-Fahm, May 20, 1949","by":"","text":"","image":"umm-al-fahm-1949.jpg","alt":"Men in headscarves and an officer in uniform gather around a small table as a paper is signed, 1949","made":"Israel Government Press Office photographer.","field":"linen","wide":true},
  {"id":"s-1951","year":"1951","name":"Jewish immigrants from Iraq leaving Lod Airport, May 1951","by":"","text":"","image":"iraqi-jews-1951.jpg","alt":"Crowded trucks of Jewish immigrants from Iraq beside an airplane at Lod Airport, 1951","made":"Israel Government Press Office photographer.","field":"orange"},
  {"id":"s-1977","year":"1977","name":"Anwar Sadat speaks to the Knesset, November 20, 1977","by":"","text":"","image":"sadat-knesset-1977.jpg","alt":"Anwar Sadat speaks into microphones at the Knesset, 1977","made":"Photographer unknown.","field":"indigo","second":{"image":"begin-1978.jpg","alt":"Menachem Begin in a gray suit, 1978","made":"Menachem Begin, March 1978. MSgt Denham, U.S. Department of Defense."}},
  {"id":"s-1987","year":"1987","name":"The first intifada, Gaza, December 21, 1987","by":"","text":"","image":"intifada-gaza-1987.jpg","alt":"Israeli soldiers seen from behind face a large crowd with a Palestinian flag and smoke in Gaza, 1987","made":"Efi Sharir, Dan Hadani Archive.","field":"black","full":true},
  {"id":"s-1993","year":"1993","name":"Yitzhak Rabin, Bill Clinton and Yasser Arafat, September 13, 1993","by":"","text":"","image":"oslo-1993.jpg","alt":"Yitzhak Rabin and Yasser Arafat shake hands as Bill Clinton stands between them with open arms","made":"Vince Musi, The White House.","field":"linen","wide":true},
  {"id":"s-now","year":"Now","name":"A Palestinian farmer plants olive trees, Beit Ommar, 2010","by":"","text":"“For me, that starts with seeking out information about the Arab world directly from the real people who belong to those diverse cultures and communities.”","image":"olive-planting-2010.jpg","alt":"A Palestinian farmer kneels to plant a young olive tree, 2010","made":"Palestine Solidarity Project.","field":"olive","wide":true,"from":"From my course reflection"}
],

// THE DROP. Each picture and, if it has one, the person or event it flies to.
wall: [
  ["falastin-editors-1913.jpg"],
  ["herzl-1896.jpg"],
  ["balfour-1917.jpg"],
  ["haifa-1948.jpg"],
  ["jabotinsky-1926.jpg","jabotinsky"],
  ["olive-harvest-1930.jpg"],
  ["falastin-front-page-1932.jpg"],
  ["arab-higher-committee-1936.jpg"],
  ["intifada-gaza-1987.jpg"],
  ["king-david-hotel-1946.jpg","king-david"],
  ["partition-map-1947.jpg"],
  ["umm-al-fahm-1949.jpg"],
  ["iraqi-jews-1951.jpg"],
  ["begin-1978.jpg","begin"],
  ["sadat-knesset-1977.jpg"],
  ["oslo-1993.jpg"],
  ["territories-map-1967.jpg"],
  ["said-barenboim-2002.jpg"],
  ["netanyahu-1997.jpg","netanyahu"],
  ["olive-planting-2010.jpg"]
],

// PEOPLE AND GROUPS, from your spreadsheet. "about" is your blurb. "when" decides where they sit.
people: [
  {"id":"jabotinsky","name":"Ze’ev Jabotinsky","side":"zionist","kind":"person","when":1923,"years":"1880–1940","about":"","src":[],"image":"jabotinsky-1926.jpg","focus":"46% 39%","zoom":1.25},
  {"id":"stern","name":"Avraham Stern","side":"zionist","kind":"person","when":1940,"years":"1907–1942","about":"","src":[]},
  {"id":"begin","name":"Menachem Begin","side":"zionist","kind":"person","when":1977,"years":"1913–1992","about":"","src":[],"image":"begin-1978.jpg","focus":"48% 32%","zoom":1.4},
  {"id":"shamir","name":"Yitzhak Shamir","side":"zionist","kind":"person","when":1986,"years":"1915–2012","about":"","src":[]},
  {"id":"bengurion","name":"David Ben-Gurion","side":"zionist","kind":"person","when":1948,"years":"1886–1973","about":"","src":[]},
  {"id":"sadeh","name":"Yitzhak Sadeh","side":"zionist","kind":"person","when":1941,"years":"1890–1952","about":"","src":[]},
  {"id":"allon","name":"Yigal Allon","side":"zionist","kind":"person","when":1947,"years":"1918–1980","about":"","src":[]},
  {"id":"rabin","name":"Yitzhak Rabin","side":"zionist","kind":"person","when":1992,"years":"1922–1995","about":"","src":[],"image":"oslo-1993.jpg","focus":"33% 30%","zoom":4.2},
  {"id":"dayan","name":"Moshe Dayan","side":"zionist","kind":"person","when":1967,"years":"1915–1981","about":"","src":[]},
  {"id":"wingate","name":"Orde Wingate","side":"british","kind":"person","when":1938,"years":"1903–1944","about":"","src":[]},
  {"id":"netanyahu","name":"Benjamin Netanyahu","side":"zionist","kind":"person","when":1993,"years":"born 1949","about":"","src":[],"image":"netanyahu-1997.jpg","focus":"53% 15.5%","zoom":4.4},
  {"id":"haganah","name":"Haganah","side":"zionist","kind":"group","when":1936,"years":"1920–1948","about":"","src":[]},
  {"id":"palmach","name":"Palmach","side":"zionist","kind":"group","when":1941,"years":"1941–1948","about":"","src":[]},
  {"id":"irgun","name":"Irgun","side":"zionist","kind":"group","when":1938,"years":"1931/1937–1948","about":"","src":[]},
  {"id":"lehi","name":"Lehi","side":"zionist","kind":"group","when":1944,"years":"1940–1948","about":"","src":[]},
  {"id":"herut","name":"Herut","side":"zionist","kind":"group","when":1949,"years":"1948–1988","about":"","src":[]},
  {"id":"likud","name":"Likud","side":"zionist","kind":"group","when":1973,"years":"1973–present","about":"","src":[]},
  {"id":"sns","name":"Special Night Squads","side":"british","kind":"group","when":1938,"years":"1938–1939","about":"","src":[]}
],

// CONNECTIONS, from your spreadsheet. "text" is your explanation. Add "secret": "Secret at the time" to draw a red stitched line.
links: [
  {"from":"irgun","to":"haganah","label":"split from","text":"","src":["wikipedia-irgun"]},
  {"from":"lehi","to":"irgun","label":"split from","text":"","src":["wikipedia-lehi-militant-group"]},
  {"from":"palmach","to":"haganah","label":"was the strike force of","text":"","src":["wikipedia-palmach"]},
  {"from":"jabotinsky","to":"irgun","label":"was supreme commander of","text":"","src":["wikipedia-irgun"]},
  {"from":"stern","to":"irgun","label":"was a former member of","text":"","src":["wikipedia-avraham-stern"]},
  {"from":"stern","to":"lehi","label":"founded","text":"","src":["wikipedia-lehi-militant-group"]},
  {"from":"begin","to":"irgun","label":"commanded","text":"","src":["wikipedia-revisionist-zionism"]},
  {"from":"begin","to":"herut","label":"founded","text":"","src":["wikipedia-herut"]},
  {"from":"shamir","to":"irgun","label":"was a former member of","text":"","src":["wikipedia-yitzhak-shamir"]},
  {"from":"shamir","to":"lehi","label":"led it after Stern","text":"","src":["wikipedia-yitzhak-shamir"]},
  {"from":"shamir","to":"herut","label":"joined and later led","text":"","src":["wikipedia-yitzhak-shamir"]},
  {"from":"herut","to":"irgun","label":"was the successor party of","text":"","src":["wikipedia-herut"]},
  {"from":"herut","to":"likud","label":"merged into","text":"","src":["wikipedia-herut"]},
  {"from":"sadeh","to":"palmach","label":"commanded","text":"","src":["wikipedia-palmach"]},
  {"from":"allon","to":"palmach","label":"was a commander of","text":"","src":["wikipedia-palmach"]},
  {"from":"rabin","to":"palmach","label":"was a commander of","text":"","src":["wikipedia-palmach"]},
  {"from":"dayan","to":"palmach","label":"is listed as a commander of","text":"","src":["wikipedia-palmach"]},
  {"from":"bengurion","to":"palmach","label":"ordered cooperation with dissident groups (1945)","text":"","src":["wikipedia-palmach"]},
  {"from":"wingate","to":"sns","label":"created","text":"","src":["lim-the-prickly-thorn-small-wars-insurgencies"]},
  {"from":"netanyahu","to":"likud","label":"led it from 1993","text":"","src":["wikipedia-yitzhak-shamir"]},
  {"from":"netanyahu","to":"jabotinsky","label":"is the son of his secretary","text":"","src":["wikipedia-revisionist-zionism"]}
],

// EVENTS, from your spreadsheet. "text" is your blurb.
events: [
  {"id":"haganah-founded","date":[1920,6],"title":"Haganah founded","side":"zionist","text":"","src":["history-today-article-on-the-hebrew-insurgency-i"],"who":[["haganah","linked on my timeline"]]},
  {"id":"irgun-split","date":[1931],"title":"Irgun splits from Haganah","side":"zionist","text":"","src":["wikipedia-irgun"],"who":[["haganah","linked on my timeline"],["irgun","linked on my timeline"]]},
  {"id":"night-squads","date":[1938,6],"title":"Special Night Squads begin operating","side":"british","text":"","src":["wikipedia-special-night-squads"],"who":[["sns","linked on my timeline"]]},
  {"id":"lehi-split","date":[1940,8],"title":"Lehi splits from Irgun","side":"zionist","text":"","src":["wikipedia-lehi-militant-group"],"who":[["irgun","linked on my timeline"],["lehi","linked on my timeline"]]},
  {"id":"patria","date":[1940,11,25],"title":"Sinking of the SS Patria","side":"zionist","text":"","src":["wikipedia-patria-disaster"],"who":[["haganah","linked on my timeline"]]},
  {"id":"palmach-founded","date":[1941,5],"title":"Palmach established","side":"zionist","text":"","src":["wikipedia-palmach"],"who":[["palmach","linked on my timeline"]]},
  {"id":"stern-killed","date":[1942,2,12],"title":"Avraham Stern killed","side":"zionist","text":"","src":["wikipedia-avraham-stern"],"who":[["stern","linked on my timeline"],["lehi","linked on my timeline"]]},
  {"id":"begin-irgun","date":[1943],"title":"Begin takes command of the Irgun","side":"zionist","text":"","src":["avi-shlaim-the-fighting-family-london-review-of"],"who":[["begin","linked on my timeline"],["irgun","linked on my timeline"]]},
  {"id":"moyne-killed","date":[1944,11,6],"title":"Assassination of Lord Moyne","side":"zionist","text":"","src":["wikipedia-eliyahu-hakim"],"who":[["lehi","linked on my timeline"]]},
  {"id":"night-trains","date":[1945,11,1],"title":"Night of the Trains","side":"zionist","text":"","src":["wikipedia-night-of-the-trains"],"who":[]},
  {"id":"night-bridges","date":[1946,6,16],"title":"Night of the Bridges","side":"zionist","text":"","src":["wikipedia-jewish-resistance-movement"],"who":[]},
  {"id":"king-david","date":[1946,7,22],"title":"King David Hotel bombing","side":"zionist","text":"","src":["hoffman-the-bombing-of-the-king-david-hotel-smal"],"who":[["irgun","linked on my timeline"]],"image":"king-david-hotel-1946.jpg"},
  {"id":"deir-yassin","date":[1948,4,9],"title":"Deir Yassin massacre","side":"zionist","text":"","src":["wikiwand-irgun"],"who":[["irgun","linked on my timeline"],["lehi","linked on my timeline"]]},
  {"id":"herut-founded","date":[1948,6,15],"title":"Begin founds Herut","side":"zionist","text":"","src":["wikipedia-herut"],"who":[["begin","linked on my timeline"],["herut","linked on my timeline"]]},
  {"id":"bernadotte-killed","date":[1948,9,17],"title":"Assassination of Count Bernadotte","side":"zionist","text":"","src":["lawrence-bentley-part-ii-before-october-substack"],"who":[["lehi","linked on my timeline"]]},
  {"id":"begin-pm","date":[1977],"title":"Begin becomes prime minister","side":"zionist","text":"","src":["wikipedia-menachem-begin"],"who":[["begin","linked on my timeline"]]},
  {"id":"shamir-pm","date":[1983],"title":"Shamir succeeds Begin","side":"zionist","text":"","src":["wikipedia-yitzhak-shamir"],"who":[["begin","linked on my timeline"],["shamir","linked on my timeline"]]},
  {"id":"netanyahu-leader","date":[1993],"title":"Netanyahu replaces Shamir as Likud leader","side":"zionist","text":"","src":["wikipedia-yitzhak-shamir"],"who":[["shamir","linked on my timeline"],["netanyahu","linked on my timeline"],["likud","linked on my timeline"]],"image":"netanyahu-1997.jpg"}
],

// GUIDED THREADS. The menu appears on the board once there is one here.
threads: [],

// PICTURE CREDITS
images: [
  {"file":"falastin-editors-1913.jpg","title":"Editors and journalists of the newspaper Falastin, 1913","by":"Photographer unknown","license":"Public domain","link":"https://commons.wikimedia.org/wiki/File%3AFalastin_newspaper_editors_and_journalists%2C_1913.png"},
  {"file":"falastin-cartoon-1932.jpg","title":"Falastin front page, November 2, 1932 (detail with cartoon)","by":"Falastin newspaper, Jaffa","license":"Public domain","link":"https://commons.wikimedia.org/wiki/File%3AFalastin_newspaper_front_page_2_November_1932_on_the_anniversary_of_the_Balfour_Declaration.jpg"},
  {"file":"falastin-front-page-1932.jpg","title":"Falastin front page, November 2, 1932","by":"Falastin newspaper, Jaffa","license":"Public domain","link":"https://commons.wikimedia.org/wiki/File%3AFalastin_newspaper_front_page_2_November_1932_on_the_anniversary_of_the_Balfour_Declaration.jpg"},
  {"file":"herzl-1896.jpg","title":"Title page of Der Judenstaat, first edition, 1896","by":"The book’s publisher, Leipzig and Vienna","license":"Public domain","link":"https://commons.wikimedia.org/wiki/File%3ADE_Herzl_Judenstaat_01.jpg"},
  {"file":"balfour-1917.jpg","title":"The Balfour Declaration, November 2, 1917","by":"British Foreign Office, signed by Arthur Balfour","license":"Public domain","link":"https://commons.wikimedia.org/wiki/File%3ABalfour_declaration_unmarked.jpg"},
  {"file":"jabotinsky-1926.jpg","title":"Ze’ev Jabotinsky, Paris, 1926","by":"Photographer Britt, Paris (Israel Government Press Office)","license":"Public domain","link":"https://commons.wikimedia.org/wiki/File:PORTRAIT_OF_VLADIMIR_JABOTINSKY_TAKEN_BY_BRITT_IN_PARIS._%D7%A4%D7%95%D7%A8%D7%98%D7%A8%D7%98%2C_%D7%96%D7%90%D7%91_%D7%96%27%D7%91%D7%95%D7%98%D7%99%D7%A0%D7%A1%D7%A7%D7%99.D850-062_%28cropped%29.jpg"},
  {"file":"olive-harvest-1930.jpg","title":"Olive harvest, 1930","by":"Khalil Raad","license":"Public domain","link":"https://commons.wikimedia.org/wiki/File%3AKhalil_Raad%2C_Olive_harvest%2C_1930.jpg"},
  {"file":"arab-higher-committee-1936.jpg","title":"The Arab Higher Committee, 1936","by":"Matson Collection","license":"Public domain","link":"https://commons.wikimedia.org/wiki/File:Arab_Higher_Committee1b.jpg"},
  {"file":"king-david-hotel-1946.jpg","title":"The King David Hotel after the bombing, Jerusalem, 1946","by":"Photographer unknown","license":"Public domain","link":"https://commons.wikimedia.org/wiki/File%3AKing_David_Hotel_bombing%2C_Jerusalem_1946.jpg"},
  {"file":"partition-map-1947.jpg","title":"UN partition plan for Palestine, 1947","by":"Map by Zero0000, after UN Resolution 181 (II)","license":"Public domain","link":"https://commons.wikimedia.org/wiki/File:UN_Palestine_Partition_Versions_1947.jpg"},
  {"file":"haifa-1948.jpg","title":"Arab residents forced out of Haifa, April 1948","by":"Photographer unknown","license":"Public domain","link":"https://commons.wikimedia.org/wiki/File%3AHaifa_1948_expulsion.jpg"},
  {"file":"umm-al-fahm-1949.jpg","title":"Umm al-Fahm, May 20, 1949","by":"Israel Government Press Office photographer","license":"Public domain","link":"https://commons.wikimedia.org/wiki/File%3AUmm_Al_Fahm_1949.jpg"},
  {"file":"iraqi-jews-1951.jpg","title":"Jewish immigrants from Iraq leaving Lod Airport, May 1951","by":"Israel Government Press Office photographer","license":"Public domain","link":"https://commons.wikimedia.org/wiki/File%3AImmigrants_1951.jpg"},
  {"file":"territories-map-1967.jpg","title":"Territories taken in the 1967 war","by":"Map by Ling.Nut, derivative work by Rafy","license":"CC BY-SA 3.0","link":"https://commons.wikimedia.org/wiki/File%3ASix_Day_War_Territories.svg"},
  {"file":"sadat-knesset-1977.jpg","title":"Anwar Sadat speaks to the Knesset, November 20, 1977","by":"Photographer unknown","license":"Public domain","link":"https://commons.wikimedia.org/wiki/File%3ASadat_knesset_1977.jpg"},
  {"file":"begin-1978.jpg","title":"Menachem Begin, March 1978","by":"MSgt Denham, U.S. Department of Defense","license":"Public domain","link":"https://commons.wikimedia.org/wiki/File%3AMenachem_Begin_and_Cyrus_R._Vance_%28cropped%29_%282%29.JPEG"},
  {"file":"intifada-gaza-1987.jpg","title":"The first intifada, Gaza, December 21, 1987","by":"Efi Sharir, Dan Hadani Archive","license":"CC BY 4.0","link":"https://commons.wikimedia.org/wiki/File%3AIntifada_in_Gaza_Strip%2C_1987_V_Dan_Hadani_Archive.jpg"},
  {"file":"oslo-1993.jpg","title":"Yitzhak Rabin, Bill Clinton and Yasser Arafat, September 13, 1993","by":"Vince Musi, The White House","license":"Public domain","link":"https://commons.wikimedia.org/wiki/File%3ABill_Clinton%2C_Yitzhak_Rabin%2C_Yasser_Arafat_at_the_White_House_1993-09-13.jpg"},
  {"file":"netanyahu-1997.jpg","title":"Benjamin and Sara Netanyahu at a memorial service, Jerusalem, 1997","by":"Amos Ben Gershom, Israel Government Press Office","license":"CC BY-SA 3.0","link":"https://commons.wikimedia.org/wiki/File%3AFlickr_-_Government_Press_Office_%28GPO%29_-_P.M._Netanyahu_at_Memorial_Service_for_Yoni.jpg"},
  {"file":"said-barenboim-2002.jpg","title":"Edward Said and Daniel Barenboim, Seville, 2002","by":"Barenboim-Said Akademie gGmbH","license":"CC0","link":"https://commons.wikimedia.org/wiki/File%3AEdward_Said_and_Daniel_Barenboim_in_Sevilla%2C_2002.jpg"},
  {"file":"olive-planting-2010.jpg","title":"A Palestinian farmer plants olive trees, Beit Ommar, 2010","by":"Palestine Solidarity Project","license":"CC BY-SA 2.0","link":"https://commons.wikimedia.org/wiki/File:Palestinian_farmer_plants_olive_trees_in_Beit_Omman_(2010).jpg"}
],

// SOURCES, from your spreadsheet
sources: {
  "wikipedia-irgun": ["Wikipedia, “Irgun”","https://en.wikipedia.org/wiki/Irgun"],
  "wikipedia-lehi-militant-group": ["Wikipedia, “Lehi (militant group)”","https://en.wikipedia.org/wiki/Lehi_(militant_group)"],
  "wikipedia-palmach": ["Wikipedia, “Palmach”","https://en.wikipedia.org/wiki/Palmach"],
  "wikipedia-avraham-stern": ["Wikipedia, “Avraham Stern”","https://en.wikipedia.org/wiki/Avraham_Stern"],
  "wikipedia-revisionist-zionism": ["Wikipedia, “Revisionist Zionism”","https://en.wikipedia.org/wiki/Revisionist_Zionism"],
  "wikipedia-herut": ["Wikipedia, “Herut”","https://en.wikipedia.org/wiki/Herut"],
  "wikipedia-yitzhak-shamir": ["Wikipedia, “Yitzhak Shamir”","https://en.wikipedia.org/wiki/Yitzhak_Shamir"],
  "lim-the-prickly-thorn-small-wars-insurgencies": ["Lim, “The Prickly Thorn,” Small Wars & Insurgencies 29 (1)","https://doi.org/10.1080/09592318.2018.1403749"],
  "history-today-article-on-the-hebrew-insurgency-i": ["History Today, article on the Hebrew insurgency in Palestine","https://www.historytoday.com/archive/feature/hebrew-insurgency-palestine"],
  "wikipedia-special-night-squads": ["Wikipedia, “Special Night Squads”","https://en.wikipedia.org/wiki/Special_Night_Squads"],
  "wikipedia-patria-disaster": ["Wikipedia, “Patria disaster”","https://en.wikipedia.org/wiki/Patria_disaster"],
  "avi-shlaim-the-fighting-family-london-review-of": ["Avi Shlaim, “The Fighting Family,” London Review of Books","https://www.lrb.co.uk/the-paper/v18/n09/avi-shlaim/the-fighting-family"],
  "wikipedia-eliyahu-hakim": ["Wikipedia, “Eliyahu Hakim”","https://en.wikipedia.org/wiki/Eliyahu_Hakim"],
  "wikipedia-night-of-the-trains": ["Wikipedia, “Night of the Trains”","https://en.wikipedia.org/wiki/Night_of_the_Trains"],
  "wikipedia-jewish-resistance-movement": ["Wikipedia, “Jewish Resistance Movement”","https://en.wikipedia.org/wiki/Jewish_Resistance_Movement"],
  "hoffman-the-bombing-of-the-king-david-hotel-smal": ["Hoffman 2020, “The Bombing of the King David Hotel,” Small Wars & Insurgencies 31 (3)","https://doi.org/10.1080/09592318.2020.1726575"],
  "wikiwand-irgun": ["Wikiwand, “Irgun”","https://www.wikiwand.com/en/Irgun"],
  "lawrence-bentley-part-ii-before-october-substack": ["Lawrence Bentley, “Part II: Before October 7, 2023,” Substack","https://milesandmilesahead.substack.com/p/part-ii-before-october-7-2023"],
  "wikipedia-menachem-begin": ["Wikipedia, “Menachem Begin”","https://en.wikipedia.org/wiki/Menachem_Begin"]
}
};
