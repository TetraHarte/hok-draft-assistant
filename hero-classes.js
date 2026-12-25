"use strict";
(function(root, factory) {
  const api = factory();
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.HOKHeroClasses = api;
})(typeof globalThis !== "undefined" ? globalThis : window, function() {
  // Ordered as primary, secondary, then tertiary class. Challenge legality checks only the first two.
  const CLASS_TAGS = Object.freeze({
    "Agudo":["Marksman"],"Alessio":["Marksman"],"Allain":["Fighter"],"Angela":["Mage"],"Annette":["Support"],
    "Ao'yin":["Marksman"],"Arke":["Assassin"],"Arli":["Marksman"],"Arthur":["Fighter","Tank"],"Ata":["Tank"],
    "Athena":["Assassin","Fighter"],"Augran":["Assassin","Fighter"],"Bai Qi":["Tank"],"Biron":["Fighter"],
    "Butterfly":["Assassin","Fighter"],"Cai Yan":["Support"],"Chano":["Marksman"],"Charlotte":["Fighter"],
    "Chicha":["Fighter"],"Cirrus":["Assassin"],"Consort Yu":["Marksman"],"Da Qiao":["Support"],"Daji":["Mage"],
    "Devara":["Fighter","Mage"],"Dharma":["Fighter","Tank"],"Di Renjie":["Marksman"],"Dian Wei":["Fighter"],
    "Diaochan":["Assassin","Mage"],"Dolia":["Support"],"Donghuang":["Tank","Support"],"Dr Bian":["Mage"],
    "Dun":["Fighter","Tank"],"Dunshan":["Tank","Support"],"Dyadia":["Support"],"Erin":["Marksman"],"Fang":["Marksman"],
    "Fatih":["Fighter"],"Feyd":["Assassin"],"Florentino":["Fighter"],"Flowborn (Assassin)":["Assassin"],
    "Flowborn (Mage)":["Mage"],"Flowborn (Marksman)":["Marksman"],"Flowborn (Roamer)":["Support"],
    "Flowborn (Tank)":["Tank"],"Fuzi":["Fighter"],"Gan & Mo":["Mage"],"Gao":["Mage"],"Gao Changgong":["Assassin"],
    "Garo":["Marksman"],"Garuda":["Mage"],"Guan Yu":["Fighter"],"Guiguzi":["Support"],"Han Xin":["Assassin"],
    "Haya":["Mage"],"Heino":["Mage"],"Hou Yi":["Marksman"],"Huang Zhong":["Marksman"],"Jing":["Assassin"],
    "Kaizer":["Fighter","Tank"],"Kongming":["Assassin","Mage"],"Kui":["Mage","Support"],"Lady Sun":["Marksman"],
    "Lady Zhen":["Mage"],"Lam":["Assassin"],"Lapulapu":["Fighter","Tank","Support"],"Li Bai":["Assassin"],
    "Li Xin":["Fighter"],"Lian Po":["Tank"],"Liang":["Mage"],"Liu Bang":["Tank","Mage"],"Liu Bei":["Fighter"],
    "Liu Shan":["Tank","Support"],"Lorion":["Mage"],"Lu Bu":["Fighter","Tank"],"Luara":["Marksman"],
    "Luban No.7":["Marksman"],"Luna":["Fighter","Mage"],"Mai Shiranui":["Assassin","Mage"],"Marco Polo":["Marksman"],
    "Mayene":["Fighter"],"Meng Ya":["Marksman"],"Menki":["Fighter","Tank"],"Meowsen":["Mage"],"Mi Yue":["Mage","Assassin"],
    "Milady":["Mage"],"Ming":["Support"],"Mozi":["Fighter","Mage"],"Mulan":["Fighter","Assassin"],
    "Musashi":["Assassin","Fighter"],"Nakoruru":["Assassin"],"Nezha":["Fighter"],"Nuwa":["Mage"],"Pei":["Assassin"],
    "Sakeer":["Mage","Support"],"Shangguan":["Assassin","Mage"],"Shi":["Mage"],"Shouyue":["Marksman","Assassin"],
    "Sima Yi":["Assassin","Mage"],"Sun Bin":["Mage","Support"],"Sun Ce":["Fighter","Tank"],"Ukyo Tachibana":["Assassin","Fighter"],
    "Umbrosa":["Fighter"],"Wang Wei":["Mage"],"Wang Zhaojun":["Mage"],"Wukong":["Assassin","Fighter"],"Wuyan":["Fighter","Tank"],
    "Xiang Yu":["Tank"],"Xiao Qiao":["Mage"],"Xuance":["Assassin"],"Yang Jian":["Fighter"],"Yango":["Assassin"],
    "Yao":["Assassin","Fighter"],"Yaria":["Support"],"Ying":["Assassin","Fighter"],"Yixing":["Mage"],"Yuhuan":["Mage"],
    "Zhang Fei":["Tank","Support"],"Zhou Yu":["Mage"],"Zhuangzi":["Tank","Support"],"Zilong":["Fighter","Assassin"],"Ziya":["Mage"]
  });

  function apply(heroDatabase) {
    if (!Array.isArray(heroDatabase)) throw new TypeError("Hero catalogue must be an array.");
    const missing = [];
    for (const hero of heroDatabase) {
      const tags = CLASS_TAGS[hero.n];
      hero.classes = tags ? [...tags] : [];
      if (!tags) missing.push(hero.n);
    }
    return { assigned: heroDatabase.length - missing.length, missing };
  }

  return Object.freeze({ CLASS_TAGS, apply });
});
