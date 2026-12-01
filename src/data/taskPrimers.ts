export interface TaskPrimerBullet {
  label: string;
  rule: string;
}

export interface TaskPrimer {
  heading: string;
  lectureTag: string;
  bullets: TaskPrimerBullet[];
}

/**
 * Feladat-specifikus, tömör Tananyag Gyorstalpalók
 * (a szabályt tanítja meg pontszerűen és spoilermentesen közvetlenül a kérdés előtt).
 */
export const taskPrimers: Record<string, TaskPrimer> = {
  // ==========================================
  // 1A. OKIRAT-HIBAVADÁSZ (6 OKIRAT)
  // ==========================================
  "doc-1-karikas-szem": {
    heading: "Alapítási kellékek: Cégnév, Céghelyszínek, Képviselet & Apport",
    lectureTag: "5. ea (Alapítás)",
    bullets: [
      {
        label: "Teljes vs. rövidített cégnév",
        rule: "A teljes cégnévben a cégformát ki kell írni (pl. Betéti Társaság). A rövidített cégnév KIZÁRÓLAG a teljes vezérszóból + a cégforma rövidítéséből állhat (vezérszó nem csonkolható, tevékenység nem maradhat benne!).",
      },
      {
        label: "Cégnév 3 elve",
        rule: "Cégkizárólagosság (különbözzön más cégtől), Cégvalódiság (ne legyen megtévesztő a tevékenységre nézve!), Cégszabatosság (magyar helyesírás).",
      },
      {
        label: "Székhely vs. Telephely vs. Fióktelep",
        rule: "Székhely = bejegyzett iroda (cégtáblával, Pf. tilos). Telephely = székhellyel AZONOS településen lévő egység. Fióktelep = székhelytől ELTÉRŐ településen lévő egység.",
      },
      {
        label: "Képviselet & Cégjegyzés",
        rule: "A vezető tisztségviselő (ügyvezető) törvényes képviseleti joga nem zárható ki cégvezetőkkel! Együttes cégjegyzésnél meg kell jelölni, kivel ír alá együttesen.",
      },
      {
        label: "Apport (nem pénzbeli hozzájárulás)",
        rule: "Csak forgalomképes, vagyoni értékű dolog, jog vagy elismert követelés lehet. A tag személyes munkavégzése / közreműködése SOHA nem lehet apport!",
      },
    ],
  },

  "doc-2-kufar-kft": {
    heading: "Legfőbb szerv (Taggyűlés) működése, határozatképesség & székhely",
    lectureTag: "5. ea (Szervezet & Alapítás)",
    bullets: [
      {
        label: "Határozatképesség",
        rule: "A legfőbb szerv akkor határozatképes, ha a leadható szavazatok több mint felét (>50%) képviselő tagok jelen vannak.",
      },
      {
        label: "Napirendhez kötöttség",
        rule: "Csak a meghívóban közölt napirendi pontokban hozható határozat! Napirenden kívüli kérdésben csak akkor dönthetnek, ha VALAMENNYI tag jelen van és a napirend kiegészítéséhez hozzájárul.",
      },
      {
        label: "Szótöbbségi szabályok",
        rule: "Éves beszámoló elfogadása, VTV megválasztása = egyszerű szótöbbség (>50%). Társasági szerződés módosítása = minősített, legalább 3/4-es (75%) szótöbbség!",
      },
      {
        label: "Székhely, telephely, fióktelep",
        rule: "Székhely csak valós ingatlancím lehet (postafiók / Pf. tilos!). Más településen nyitott egység nem telephely, hanem fióktelep.",
      },
    ],
  },

  "doc-3-debreceni-kft-okt6": {
    heading: "Kft. pótbefizetés, osztalékfizetés & taggyűlési szabályok",
    lectureTag: "10. ea (Kft.) & 5. ea",
    bullets: [
      {
        label: "Pótbefizetés szabályai",
        rule: "Kizárólag a VESZTESÉG pótlására szolgál (csak ha a TSZ előre lehetővé teszi); a törzsbetétbe és a törzstőkébe NEM számít bele, így tőkeemelésre nem használható!",
      },
      {
        label: "Szótöbbség minimuma",
        rule: "Még az egyszerű szótöbbséghez is több igen szavazat kell, mint a leadható szavazatok fele (>50%, szavazategyenlőségnél nincs elfogadott határozat); tőkeemeléshez 3/4 kell.",
      },
      {
        label: "Osztalék vs. Osztalékelőleg",
        rule: "Osztalékot kizárólag az ÉVES beszámoló elfogadásával egyidejűleg lehet megszavazni (év közben közbenső mérleg alapján csak osztalékelőleg fizethető).",
      },
      {
        label: "Osztalék felosztása & Napirend",
        rule: "Azonos üzletrészeknél minden tag arányosan jogosult osztalékra (nem hagyható ki önkényesen egy tag). Meghívón kívüli tisztségviselő-választáshoz valamennyi tag kifejezett napirend-kiegészítése kell.",
      },
    ],
  },

  "doc-4-haromtagu-kft": {
    heading: "Kft. alapításának személyi és tőkefeltételei",
    lectureTag: "10. ea (Kft.)",
    bullets: [
      {
        label: "Ki lehet Kft. tagja?",
        rule: "Mivel a Kft.-ben a tagok felelőssége korlátozott, BÁRMELY természetes személy (kiskorú is!) és jogi személy (pl. Bt., másik Kft., önkormányzat) lehet tag.",
      },
      {
        label: "Törzstőke és törzsbetét minimuma",
        rule: "A Kft. törzstőkéje (jegyzett tőkéje) minimum 3.000.000 Ft, az egyes tagok törzsbetétje pedig személyenként minimum 100.000 Ft!",
      },
      {
        label: "Szavazati jog elvonásának tilalma",
        rule: "Egyetlen tagot sem lehet kizárni a szavazati jogból! Cselekvőképtelen (14 év alatti) kiskorú tag nevében a törvényes képviselője gyakorolja a szavazati jogot.",
      },
    ],
  },

  "doc-5-minta-es-kiss-bt": {
    heading: "Betéti társaság (Bt.) alapítása, felelősséghalmozódás & cégnév",
    lectureTag: "9. ea (Kkt./Bt.) & 4–5. ea",
    bullets: [
      {
        label: "Felelősséghalmozódás tilalma",
        rule: "Senki nem lehet egyidejűleg két helyen korlátlanul felelős! Egyéni vállalkozó (EV) korlátlanul felel, ezért NEM lehet Kkt. tagja vagy Bt. beltagja (viszont Bt. kültagja vagy Kft. tagja lehet).",
      },
      {
        label: "Kiskorú személy társasági tagsága",
        rule: "Kiskorú korlátlanul felelős tag (Kkt. tag, Bt. beltag) SOHA nem lehet! Korlátozott felelősségű tag (Bt. kültag, Kft. tag) lehet, de 14–18 évesnél a törvényes képviselő beleegyezése szükséges.",
      },
      {
        label: "Rövidített cégnév képzése",
        rule: "Rövidített cégnév = a teljes vezérszó változtatás nélkül + a cégforma rövidítése (ha a vezérszó két névből áll, pl. „X és Y”, egyik sem hagyható le!).",
      },
    ],
  },

  "doc-6-kft-vezetes-kepviselet": {
    heading: "Vezető tisztségviselők (Ügyvezetők) megbízatása és képviseleti joga",
    lectureTag: "5. ea (Szervezet)",
    bullets: [
      {
        label: "Ügyvezetők száma és törvényes képviselet",
        rule: "Több ügyvezető is választható (akár minden tag), DE minden vezető tisztségviselő a törvény erejénél fogva a cég képviselője — olyan ügyvezető NINCS, akinek teljesen kizárják a képviseleti jogát!",
      },
      {
        label: "Önálló vs. együttes képviselet",
        rule: "Főszabály az önálló képviselet. Együttes cégjegyzés is kiköthető, de ahhoz legalább KÉT olyan személy kell, akik egymással együttesen tudnak aláírni!",
      },
      {
        label: "Megbízatás időtartama",
        rule: "Vezető tisztségviselő határozatlan időre, vagy határozott időre legfeljebb 5 ÉVRE választható (újraválasztható és bármikor indoklás nélkül visszahívható).",
      },
    ],
  },

  // ==========================================
  // 1B. LÉPCSŐS JOGESET-DÖNTŐBÍRÓ (22 JOGESET)
  // ==========================================
  "case-1-arany-nyaklanc": {
    heading: "Cselekvőképesség életkor szerint & 14 év alatti kiskorú szerződése",
    lectureTag: "2. ea (Jogalanyok)",
    bullets: [
      {
        label: "Életkori sávok",
        rule: "14 év alatt = cselekvőképtelen • 14–18 év = korlátozottan cselekvőképes • 18 év felett = cselekvőképes.",
      },
      {
        label: "Cselekvőképtelen jognyilatkozata",
        rule: "Főszabály szerint SEMMIS (nevében a törvényes képviselő jár el). A semmisség objektív: az sem teszi érvényessé, ha a kiskorú idősebbnek néz ki és a másik fél jóhiszemű volt!",
      },
      {
        label: "Egyetlen önálló kivétel (<14 év)",
        rule: "Csak a mindennapi életben tömegesen előforduló, csekély jelentőségű ÉS már teljesített szerződés érvényes (pl. pékáru, füzet — nagy értékű luxuscikk nem!).",
      },
      {
        label: "Jogkövetkezmény semmisségnél",
        rule: "Eredeti állapot helyreállítása: az árut vissza kell adni, a vételárat pedig vissza kell fizetni.",
      },
    ],
  },

  "case-2-kata-kft": {
    heading: "Ki lehet Kft. alapító tagja? (Kiskorúak és vagyoni feltételek)",
    lectureTag: "5. ea (Alapítás) & 10. ea",
    bullets: [
      {
        label: "Kiskorúak tagsága gazdasági társaságban",
        rule: "Kiskorú személy korlátlan felelősségű tag (Kkt. tag, Bt. beltag) NEM lehet, de korlátozott felelősségű tag (Kft. tag, Bt. kültag, Zrt. részvényes) IGEN!",
      },
      {
        label: "Korlátozottan cselekvőképes (14–18 év) eljárása",
        rule: "Társasági szerződést a törvényes képviselője (szülő) előzetes beleegyezésével / jóváhagyásával köthet.",
      },
      {
        label: "Jövedelem vs. Törzsbetét",
        rule: "A társaságalapításhoz a törvény NEM ír elő rendszeres jövedelmet vagy munkaviszonyt — kizárólag a vagyoni hozzájárulás (Kft.-nél min. 3M Ft törzstőke, min. 100e Ft törzsbetét; 2022 óta kp. fel is tőkésíthető) vállalása szükséges.",
      },
    ],
  },

  "case-3-bence-abel-bt": {
    heading: "Felelősséghalmozódás tilalma (EV + Személyegyesítő társaság)",
    lectureTag: "4. ea, 5. ea & 9. ea",
    bullets: [
      {
        label: "Egyéni vállalkozó (EV) felelőssége",
        rule: "Az egyéni vállalkozó a vállalkozásból eredő kötelezettségeiért a teljes magánvagyonával KORLÁTLANUL felel.",
      },
      {
        label: "Felelősséghalmozódás tilalma",
        rule: "Természetes személy egyidejűleg csak EGY gazdasági szervezetben lehet korlátlanul felelős! Ezért EV nem lehet Kkt. tagja és nem lehet Bt. beltagja.",
      },
      {
        label: "Hol vállalhat mégis tagságot egy EV?",
        rule: "Olyan pozícióban, ahol a felelőssége korlátozott: lehet Bt. KÜLTAGJA, Kft. tagja vagy Rt. részvényese!",
      },
    ],
  },

  "case-4-buntetett-elolet": {
    heading: "Büntetett előélet hatása: Tagi jogállás vs. Vezető tisztségviselő (VTV)",
    lectureTag: "5. ea (Alapítás & Szervezet) & 9. ea",
    bullets: [
      {
        label: "Tag lehet-e büntetett előéletű személy?",
        rule: "IGEN! Gazdasági társaság alapításánál pusztán a tulajdonosi/tagi részvételnél nincs általános büntetőjogi kizáró ok.",
      },
      {
        label: "Vezető tisztségviselő (VTV) kizáró okai",
        rule: "NEM lehet VTV (ügyvezető), akit bűncselekmény miatt jogerősen végrehajtandó szabadságvesztésre ítéltek (amíg nem mentesült), vagy akit a foglalkozástól / VTV tevékenységtől eltiltottak.",
      },
      {
        label: "Kft. vs. Bt. ügyvezetésének döntő különbsége!",
        rule: "Kft.-nél kívülálló (nem tag) személy is választható ügyvezetőnek, viszont Kkt. és Bt. esetén az ügyvezetés TAGSÁGI VISZONYHOZ KÖTÖTT (csak tag lehet ügyvezető)!",
      },
    ],
  },

  "case-5-minta-kkt-tartozas": {
    heading: "Kkt. hitelezői felelősségi szabályai (Belépő és Kilépő tag)",
    lectureTag: "9. ea (Kkt. & Bt.)",
    bullets: [
      {
        label: "1. lépcső: Elsődlegesen a Kkt. felel",
        rule: "A hitelezőnek először mindig a Kkt. saját társasági vagyonából kell kielégítést keresnie.",
      },
      {
        label: "2. lépcső: Mögöttes, korlátlan és egyetemleges tagi felelősség",
        rule: "A társasági vagyon által nem fedezett részért a tagok saját magánvagyonukkal korlátlanul és EGYETEMLEGESEN felelnek (a hitelező bármelyik tagtól követelheti a teljes fennmaradó összeget, nem vagyoni hozzájárulás arányában!).",
      },
      {
        label: "Kilépő tag felelőssége",
        rule: "A tagság megszűnésétől számított 5 ÉVES jogvesztő határidőn belül ugyanúgy felel a kilépése előtt keletkezett tartozásokért!",
      },
      {
        label: "Belépő új tag felelőssége",
        rule: "A belépése ELŐTT keletkezett társasági tartozásokért is a többi taggal azonos módon felel (az ettől eltérő TSZ-kikötés 3. személyekkel szemben hatálytalan!).",
      },
    ],
  },

  "case-6-minta-bt-tartozas": {
    heading: "Bt. kettős tagi felelőssége (Beltag vs. Kültagok)",
    lectureTag: "9. ea (Kkt. & Bt.)",
    bullets: [
      {
        label: "Elsődleges felelősség",
        rule: "Elsődlegesen maga a Betéti Társaság felel a hitelezők felé a teljes társasági vagyonával.",
      },
      {
        label: "Beltag felelőssége",
        rule: "A Bt. vagyona által nem fedezett tartozásokért a BELTAG mögöttesen, teljes magánvagyonával korlátlanul (több beltag esetén egyetemlegesen) köteles helytállni.",
      },
      {
        label: "Kültag felelőssége",
        rule: "A KÜLTAG csak a vagyoni betétje szolgáltatására köteles a Bt. felé — a társaság hitelezőivel szemben NEM felel (sem jelenlegi, sem kilépett, sem újonnan belépett kültagként)!",
      },
    ],
  },

  "case-7-bt-nulla-hozzajarulas": {
    heading: "Bt./Kkt. tőkeminimuma, vagyoni hozzájárulás & szavazati jog",
    lectureTag: "9. ea (Kkt. & Bt.)",
    bullets: [
      {
        label: "Jegyzett tőke minimuma Kkt./Bt. esetén",
        rule: "Kötelező jegyzett tőkével alakulniuk, DE törvényi tőkeminimum NINCS (akár néhány tízezer forinttal is alapítható).",
      },
      {
        label: "Minden tag vagyoni hozzájárulása KÖTELEZŐ",
        rule: "Egyetlen tagot (kültagot sem!) lehet felmenteni a vagyoni hozzájárulás teljesítése alól — minden alapítónak kötelező valamekkora vagyoni betétet teljesítenie.",
      },
      {
        label: "Szavazati jog védelme",
        rule: "Minden tagot megillet a szavazati jog a tagok gyűlésén; semmis az a kikötés, amely valamely tagot (pl. kültagot) kizár a szavazásból.",
      },
    ],
  },

  "case-8-kvota-bt-sorozes": {
    heading: "Kkt./Bt. tagok gyűlése és az ügyvezetés speciális szabályai",
    lectureTag: "9. ea (Kkt. & Bt.) & 5. ea",
    bullets: [
      {
        label: "Informális működés (Tagok gyűlése)",
        rule: "Kkt.-nál és Bt.-nél a tagok gyűlése informálisan is ülésezhet, ha minden tag részvétele biztosított.",
      },
      {
        label: "Ki lehet Kkt./Bt. ügyvezetője? (Nagy csapda!)",
        rule: "Szemben a Kft.-vel, Kkt. és Bt. esetén az ügyvezetés TAGSÁGI VISZONYHOZ KÖTÖTT: kívülálló (nem tag) személy SOHA nem választható ügyvezetővé!",
      },
      {
        label: "Ügyvezetői megbízatás hossza",
        rule: "Főszabály szerint mindegyik tag időbeli korlátozás nélkül jogosult az ügyvezetésre; ha határozott időre választanak ügyvezetőt, az a Ptk. általános szabálya szerint legfeljebb 5 ÉV lehet!",
      },
    ],
  },

  "case-9-kkt-reszesedes-eladas": {
    heading: "Kkt./Bt. társasági részesedés átruházása (Tagcsere)",
    lectureTag: "9. ea (Kkt. & Bt.)",
    bullets: [
      {
        label: "Személyegyesítő jelleg védelme",
        rule: "A Kkt. és Bt. szoros személyes bizalmi viszonyra épül, ezért idegen személy nem kényszeríthető be a társaságba a többi tag akarata ellenére.",
      },
      {
        label: "Átruházás hatályosulásának feltétele",
        rule: "A részesedés átruházásához TÁRSASÁGI SZERZŐDÉS MÓDOSÍTÁSA, ahhoz pedig VALAMENNYI TAG EGYHANGÚ határozata szükséges!",
      },
      {
        label: "Mi történik TSZ-módosítás nélkül?",
        rule: "Hiába írták alá az adásvételt és fizette ki a vevő a vételárat, a TSZ módosításáig az átruházás a társasággal szemben NEM HATÁLYOSUL (a vevő nem lesz tag)!",
      },
    ],
  },

  "case-10-bdt-2025-4939": {
    heading: "Taggyűlés összehívása, megismételt ülés & jóhiszeműség elve",
    lectureTag: "10. ea (Kft.) – BDT 2025. 4939.",
    bullets: [
      {
        label: "Megismételt taggyűlés főszabálya",
        rule: "Ha az 1. ülés határozatképtelen, a megismételt taggyűlés (3–15 napon belül) az eredeti napirenden a jelenlévők szavazati arányára tekintet nélkül határozatképes.",
      },
      {
        label: "Jóhiszeműség és tisztesség alapelve (Ptk.)",
        rule: "A formális szabályok (pl. székhelyre postázás) visszaélésszerű, rosszhiszemű kijátszása (amikor az összehívó tudja, hogy a másik tag külföldön van, és közben online kommunikálnak) jogszabálysértő!",
      },
      {
        label: "Jogorvoslat",
        rule: "Jogszabályba vagy létesítő okiratba ütköző társasági határozat bírósági hatályon kívül helyezését bármely tag / VTV / FB-tag kérheti peres eljárásban.",
      },
    ],
  },

  "case-11-hajra-zrt": {
    heading: "Dolgozói részvény kibocsátása & Egyenlő bánásmód elve",
    lectureTag: "11. ea (Rt.)",
    bullets: [
      {
        label: "Dolgozói részvény fogalma és fedezete",
        rule: "Az Rt. teljes vagy részmunkaidős munkavállalói részére ingyenesen vagy kedvezményesen kibocsátható részvény; fedezete az alaptőkén felüli vagyon (alaptőke-emeléssel).",
      },
      {
        label: "Jogosulti csoportok meghatározása",
        rule: "Az alapszabály/közgyűlés objektív, észszerű feltételeket (pl. próbaidő alatt állók kizárása) meghatározhat.",
      },
      {
        label: "Diszkrimináció tilalma (Részmunkaidősök!)",
        rule: "A részmunkaidős (és határozott idejű) munkavállalók pusztán foglalkoztatási formájuk miatti teljes kizárása sérti az egyenlő bánásmód követelményét!",
      },
    ],
  },

  "case-12-jatekszenvedely-vs-ittassag": {
    heading: "Gondnokság nélküli cselekvőképtelenség vs. Játékszenvedélyre adott kölcsön",
    lectureTag: "2. ea – 13. dia",
    bullets: [
      {
        label: "Gondnokság nélküli cselekvőképtelenség",
        rule: "Ha nagykorú személy belátási képessége ÁTMENETILEG TELJESEN hiányzik (pl. súlyos ittasság, bódultság), nyilatkozata SEMMIS — kivéve, ha cselekvőképesség esetén is indokolt lett volna.",
      },
      {
        label: "Játékszenvedély hatása alatt kapott kölcsön",
        rule: "Különös Ptk.-szabály: a szerződés ÉRVÉNYES, DE BÍRÓI ÚTON NEM KIKÉNYSZERÍTHETŐ (naturalis obligatio — nem perelhető be, de ha önként visszafizeti, nem követelheti vissza!).",
      },
    ],
  },

  "case-13-16eves-keresmeny-garazs": {
    heading: "Korlátozottan cselekvőképes kiskorú (14–18 év) jognyilatkozatai",
    lectureTag: "2. ea – 11. dia",
    bullets: [
      {
        label: "Főszabály (14–18 év)",
        rule: "Jognyilatkozatához a törvényes képviselő (szülő) előzetes beleegyezése vagy utólagos jóváhagyása kell.",
      },
      {
        label: "Amiben ÖNÁLLÓAN is eljárhat",
        rule: "Munkával szerzett keresményével önállóan rendelkezhet! Emellett: közvégrendelet, szokásos kisebb mindennapi szerződések, kizárólag előnyt jelentő ügyletek, szokásos mértékű ajándékozás.",
      },
      {
        label: "Amihez GYÁMHATÓSÁGI jóváhagyás IS kell",
        rule: "Kiskorú ingatlanának átruházása vagy megterhelése, öröklés visszautasítása, tartásról való lemondás — itt a szülő aláírása önmagában NEM elég!",
      },
    ],
  },

  "case-14-holtnak-nyilvanitas": {
    heading: "Jogképesség megszűnése & Holtnak nyilvánítás szabályai",
    lectureTag: "2. ea – 4. dia",
    bullets: [
      {
        label: "Holtnak nyilvánítás feltételei",
        rule: "Ha az eltűnt személy eltűnésétől 5 ÉV eltelt anélkül, hogy életben létére utaló adat merült volna fel, bírósági eljárásban holtnak nyilvánítható (halál megdönthető vélelme).",
      },
      {
        label: "Joghatásai",
        rule: "Beállnak a halál jogkövetkezményei: jogképessége megszűnik, házassága megszűnik, megnyílik az öröklés.",
      },
      {
        label: "Mi történik, ha előkerül?",
        rule: "A holtnak nyilvánító határozat hatálytalan, a jogkövetkezmények hatálytalanná válnak, és főszabály szerint helyreáll az eredeti állapot.",
      },
    ],
  },

  "case-15-ev-szuneteles-3ev": {
    heading: "Egyéni vállalkozó (EV) szünetelésének és megszűnésének szabályai",
    lectureTag: "4. ea – 8–9. dia",
    bullets: [
      {
        label: "Szünetelés időtartama",
        rule: "Bejelentéshez kötött (Webes ügysegéd), időtartama: minimum 1 HÓNAP, maximum 3 ÉV.",
      },
      {
        label: "Mit tehet és mit nem a szünetelés alatt?",
        rule: "Szünetelés alatt egyéni vállalkozói tevékenységet NEM végezhet, új jogokat és kötelezettségeket nem szerezhet (számlát nem állíthat ki!), a korábbi fizetési kötelezettségeket viszont teljesítenie kell.",
      },
      {
        label: "Mi történik 3 év szünetelés után?",
        rule: "Ha 3 éven belül nem jelenti be a tevékenység folytatását, az egyéni vállalkozói jogviszonya a törvény erejénél fogva MEGSZŰNIK!",
      },
    ],
  },

  "case-16-ozvegy-es-ostermelo": {
    heading: "EV halála utáni továbbfolytatás & Mezőgazdasági őstermelő korlátai",
    lectureTag: "4. ea – 9. & 12. dia",
    bullets: [
      {
        label: "EV halála / cselekvőképesség elvesztése",
        rule: "Az EV jogviszony a halál napján megszűnik, DE az özvegy vagy az örökös (cselekvőképesség elvesztésénél a törvényes képviselő) bejelentéssel folyamatosan TOVÁBBFOLYTATHATJA!",
      },
      {
        label: "Mezőgazdasági őstermelő feltételei",
        rule: "Minimum 16. életév betöltése + saját gazdaság + NAK őstermelői nyilvántartásba vétel (FELIR).",
      },
      {
        label: "Őstermelő kiegészítő tevékenységének korlátja",
        rule: "Végezhet kiegészítő tevékenységet (pl. falusi/agroturizmus, kézművesség), de ennek bevétele nem haladhatja meg az összes őstermelői bevétel 25%-ÁT! (CSMT-nél nincs 25%-os korlát.)",
      },
    ],
  },

  "case-17-elotarsasag-elutasitas": {
    heading: "Előtársaság (b.a.) és a cégbejegyzés elutasításának következményei",
    lectureTag: "5. ea (Alapítás 15., 17. dia & Szervezet 21. dia)",
    bullets: [
      {
        label: "Előtársaság szakaszai",
        rule: "Létesítő okirat ügyvédi/közjegyzői ellenjegyzésével jön létre („b.a.” toldat); gazdasági tevékenységet a tanúsítvány kiállításától folytathat.",
      },
      {
        label: "Ha a cégbíróság elutasítja a bejegyzést",
        rule: "Az előtársaságnak azonnal be kell szüntetnie a működését, a vállalt kötelezettségeket pedig először a rendelkezésre bocsátott társasági vagyonból kell kielégíteni.",
      },
      {
        label: "Ki felel a fennmaradó tartozásért?",
        rule: "Korlátlan tagi felelősségnél (Kkt., Bt.) a korlátlanul felelős tagok; korlátozott tagi felelősségnél (Kft., Rt.) pedig a VEZETŐ TISZTSÉGVISELŐK felelnek korlátlanul, OBJEKTÍV alapon (kimentés nélkül) a magánvagyonukkal!",
      },
    ],
  },

  "case-18-nav-adoregisztracio": {
    heading: "NAV adóregisztrációs eljárás (1–5 millió Ft vs. 5 millió Ft felett)",
    lectureTag: "5. ea (Alapítás) – 16. dia",
    bullets: [
      {
        label: "Kit vizsgál a NAV (1–8 munkanap)?",
        rule: "Alapításkor és személycserénél a NAV megvizsgálja a vezető tisztségviselő (VTV) és a többségi/minősített tulajdonos jelenlegi vagy korábbi cégeinek adótartozását.",
      },
      {
        label: "5 millió Ft FELETTI adótartozás",
        rule: "A NAV MEGTAGADJA az adószám megállapítását! Kivétel: sikeres KIMENTÉSI KÉRELEM (ha bizonyítja, hogy a tartozást fizetésképtelen üzletfelek nemfizetése okozta, és megtett mindent a behajtásért).",
      },
      {
        label: "1–5 millió Ft KÖZÖTTI adótartozás",
        rule: "A NAV nem tagadja meg az adószámot, hanem ADÓFIZETÉSI BIZTOSÍTÉKOT (1 évre szóló pénzbeli letétet) ír elő.",
      },
    ],
  },

  "case-19-felmentveny-wrongful-trading": {
    heading: "Vezető tisztségviselő (VTV) belső és külső felelőssége",
    lectureTag: "5. ea (Szervezet) – 18. & 20. dia",
    bullets: [
      {
        label: "Felmentvény (belső felelősség alóli mentesülés)",
        rule: "Az éves beszámolóval együtt adott felmentvény megvédi a VTV-t a társaság kártérítési igényétől — KIVÉVE, ha a felmentvény alapjául szolgáló adatok valótlanok vagy hiányosak voltak!",
      },
      {
        label: "Wrongful trading (hitelezőkkel szembeni felelősség)",
        rule: "3 konjunktív feltétel: 1) fizetésképtelenséggel fenyegető helyzet állt be, 2) a VTV nem a hitelezői érdekek elsődlegessége szerint járt el, ÉS 3) a cég FELSZÁMOLÁSSAL jogutód nélkül megszűnik -> a VTV saját vagyonával felel a hitelezőknek!",
      },
    ],
  },

  "case-20-bt-kulag-halala-7ho": {
    heading: "Mi történik, ha a Bt.-ből kiesik valamennyi beltag vagy valamennyi kültag?",
    lectureTag: "9. ea (Kkt./Bt.) – 15. dia",
    bullets: [
      {
        label: "6 hónapos mentőhatáridő",
        rule: "Ha a Bt.-ből minden beltag vagy minden kültag kiesik, az egyedül maradt tagnak 6 HÓNAPJA van a törvényes állapot helyreállítására.",
      },
      {
        label: "3 lehetséges megoldás 6 hónapon belül",
        rule: "1) Új beltag/kültag belépésének bejelentése, VAGY 2) Kkt.-vá alakulás TSZ-módosítással, VAGY 3) több maradó tagnál az egyik tag jogállásának módosítása.",
      },
      {
        label: "Átmeneti felelősség & Mulasztás következménye",
        rule: "Ha csak kültag maradt, az átmeneti időszakban ő is BELTAGKÉNT (korlátlanul!) felel! Ha a 6 hónap eredménytelenül telik el -> törvényességi felügyelet -> jogutód nélküli megszűnés.",
      },
    ],
  },

  "case-21-kft-feltokesites-uzletresz": {
    heading: "Kft. 2022-es feltőkésítési szabálya & Üzletrész átruházása kívülállóra",
    lectureTag: "10. ea (Kft.) – 6. & 9. dia",
    bullets: [
      {
        label: "Pénzbeli törzsbetét feltőkésítése nyereségből",
        rule: "Alapításkor 0 Ft készpénzzel is indulhat a Kft. (a 2. teljes üzleti év beszámolójától számított 3 hónapig fel kell tőkésíteni). DE addig: 1) TILOS osztalékot fizetni, 2) a tag a be nem fizetett összeg erejéig felel!",
      },
      {
        label: "Üzletrész eladása kívülállónak pénzért",
        rule: "Előfeltétel: a törzsbetét TELJES befizetése! Emellett kötelező betartani a törvényi ELŐVÁSÁRLÁSI SORRENDET: 1. Tagok -> 2. Maga a Kft. -> 3. Taggyűlés által kijelölt személy.",
      },
    ],
  },

  "case-22-sajat-toke-felszamolas": {
    heading: "Kényszerátalakulás (saját tőke vesztés) & Felszámolási hitelezői sorrend",
    lectureTag: "12. ea (Megszűnés) – 7. & 18. dia",
    bullets: [
      {
        label: "Saját tőke csökkenésének szabálya",
        rule: "Ha a beszámoló szerinti saját tőke 2 EGYMÁST KÖVETŐ üzleti évben nem éri el a jegyzett tőke minimumát (Kft.: 3M Ft), a tagoknak 3 hónapon belül tőkét kell pótolniuk, különben 60 napon belül átalakulásról/megszűnésről kell dönteniük!",
      },
      {
        label: "Felszámolási (f.a.) 7 lépcsős hitelezői sorrend",
        rule: "1. Felszámolási költségek (munkabér, végkielégítés!) -> 2. Tartásdíj/járadék -> 3. Magánszemély nem gazdasági igénye -> 4. Adók, közterhek -> 5. Egyéb (szállítói) követelések -> 6. Kamat, bírság -> 7. VTV / többségi tag követelése (tagi kölcsön a legvégén!).",
      },
    ],
  },

  // ==========================================
  // 2. VILLÁM-SZORTÍROZÓ PAKLIK (8 PAKLI)
  // ==========================================
  "deck-jogalanyok-alanyisag": {
    heading: "Ki minősül jogalanynak (jogképesnek)?",
    lectureTag: "2. ea – 2., 3., 15., 16. dia",
    bullets: [
      {
        label: "Jogalany = Jogképességgel rendelkező személy",
        rule: "Két fő csoportja van: 1) Természetes személyek (minden élő ember: 0 éves csecsemőtől a gondnokság alatt álló idős emberig, fogamzástól élveszületés feltételével), 2) Jogi személyek.",
      },
      {
        label: "Kik a jogi személyek?",
        rule: "Állam által elismert, ex nunc nyilvántartásba vett önálló szervezetek: pl. Kft., Bt., Zrt., alapítvány, egyesület, önkormányzat (MJÖ), maga az Egyetem.",
      },
      {
        label: "Mi NEM önálló jogalany? (Klasszikus csapda!)",
        rule: "Egy jogi személy belső szervezeti egysége (pl. egyetemi kar: DE GTK!) és a nyilvántartásba nem vett informális csoportok (évfolyam, szülői munkaközösség) NEM jogalanyok! (Az EV sem jogi személy, hanem természetes személy jogalany.)",
      },
    ],
  },

  "deck-jogalanyok-jognyilatkozat": {
    heading: "Jognyilatkozatok érvényessége cselekvőképesség szerint",
    lectureTag: "2. ea – 11–13. dia",
    bullets: [
      {
        label: "Önállóan érvényes",
        rule: "14–18 évesnél: saját munkával szerzett keresmény, közvégrendelet, kizárólag előnyt jelentő szerződés, kisebb szokásos ügylet. 14 év alattinál CSAK: már teljesített, csekély jelentőségű tömeges ügylet (pl. péksüti).",
      },
      {
        label: "Törvényes képviselő (szülő/gondnok) kell",
        rule: "14–18 éves általános szerződéseihez szülői beleegyezés/jóváhagyás kell; 14 év alatti nevében pedig a szülő jár el.",
      },
      {
        label: "Gyámhatóság jóváhagyása IS kell",
        rule: "Kiskorú ingatlanának eladása/megterhelése, öröklés visszautasítása, tartásról lemondás, valamint 14 év alatti munkaszerződése!",
      },
      {
        label: "Semmis",
        rule: "14 év alatti önálló nagy értékű ügylete, vagy súlyosan ittas (átmenetileg cselekvőképtelen) nagykorú indokolatlan ügylete.",
      },
    ],
  },

  "deck-tagsag-vtv-triasz": {
    heading: "Ki lehet Tag, Beltag, Egyéni vállalkozó vagy Ügyvezető (VTV)?",
    lectureTag: "4., 5., 9. & 10. ea",
    bullets: [
      {
        label: "Korlátozott felelősségű tagság (Kft. tag, Bt. kültag, Rt.)",
        rule: "Bármely jogképes természetes személy (10 éves kiskorú is!) és jogi személy (Bt., másik Kft., önkormányzat, költségvetési szerv), sőt büntetett előéletű személy is lehet!",
      },
      {
        label: "Korlátlanul felelős tagság (Kkt. tag, Bt. beltag, EV)",
        rule: "TILOS: kiskorú, EV (felelősséghalmozódás!), másik Kkt./Bt., valamint köztulajdonú szerv (önkormányzat, költségvetési szerv).",
      },
      {
        label: "Vezető tisztségviselő (VTV / Ügyvezető)",
        rule: "Csak cselekvőképes nagykorú, akinél nincs büntetőjogi kizáró ok (végrehajtandó szabadságvesztés, eltiltás). Kkt./Bt.-nél CSAK TAG lehet ügyvezető, Kft.-nél kívülálló is!",
      },
    ],
  },

  "deck-ceghelyszinek": {
    heading: "Székhely vs. Telephely vs. Fióktelep megkülönböztetése",
    lectureTag: "5. ea (Alapítás) – 8. dia",
    bullets: [
      {
        label: "Székhely",
        rule: "A cég bejegyzett irodája és levelezési címe (kötelező cégtáblával megjelölni; központi ügyintézés máshol is lehet; postafiók tilos!).",
      },
      {
        label: "Telephely",
        rule: "Tartós tevékenységvégzési hely, amely a székhellyel AZONOS közigazgatási egységben (ugyanazon a településen) található.",
      },
      {
        label: "Fióktelep",
        rule: "Tartós tevékenységvégzési hely, amely a székhelytől ELTÉRŐ közigazgatási egységben (másik városban/községben vagy külföldön) található.",
      },
    ],
  },

  "deck-cegnev-elvek": {
    heading: "A cégnévvel szembeni 3 törvényi követelmény",
    lectureTag: "5. ea (Alapítás) – 6–7. dia",
    bullets: [
      {
        label: "1. Cégkizárólagosság",
        rule: "Írásban és hangzásban is egyértelműen különböznie kell minden más bejegyzett cég és közhatalmi szerv elnevezésétől.",
      },
      {
        label: "2. Cégvalódiság",
        rule: "A cégnév nem lehet megtévesztő, a valóságos tevékenységet és cégformát kell tükröznie (állami/nemzeti vagy történelmi név csak engedéllyel).",
      },
      {
        label: "3. Cégszabatosság",
        rule: "A vezérszón kívül magyar nyelven, a magyar helyesírás szabályainak megfelelően kell képezni (önkényuralmi elnevezés tilos).",
      },
    ],
  },

  "deck-jogutodlas": {
    heading: "Jogutódlással történő megszűnés és átrendeződés formái",
    lectureTag: "12. ea – 4. dia",
    bullets: [
      {
        label: "Átalakulás (cégformaváltás)",
        rule: "1 cégből 1 cég lesz: csak a cégforma változik meg (pl. Bt.-ből Kft., Zrt.-ből Kft.).",
      },
      {
        label: "Egyesülés: Beolvadás vs. Összeolvadás",
        rule: "Beolvadás: a beolvadó cég megszűnik, vagyona a már létező átvevő cégre száll (A + B -> B). Összeolvadás: mindkét jogelőd megszűnik, és egy teljesen új jogutód cég jön létre (A + B -> C).",
      },
      {
        label: "Szétválás: Kiválás vs. Különválás vs. Leválás (2024)",
        rule: "Kiválás: a jogelőd FENNMARAD, vagyona egy részével új cég jön létre. Különválás: a jogelőd MEGSZŰNIK, vagyona 2+ új cégre száll. Leválás (2024-től): a fennmaradó szétváló cég maga lesz az új leánycég egyedüli tulajdonosa!",
      },
    ],
  },

  "deck-megszunes-eljarasok": {
    heading: "Jogutód nélküli megszüntetési és fizetésképtelenségi eljárások",
    lectureTag: "12. ea – 9–18. dia",
    bullets: [
      {
        label: "Végelszámolás („v.a.”)",
        rule: "FIZETŐKÉPES cég önkéntes (3/4-es döntés), jogutód nélküli megszüntetése; hitelezőknek 40 nap, max. 3 évig tarthat.",
      },
      {
        label: "Kényszertörlés",
        rule: "Cégbíróság rendeli el hivatalból: NAV adószámtörlés után, eredménytelen törvényességi felügyelet után, vagy 3 éven túl elhúzódó végelszámolásnál.",
      },
      {
        label: "Csődeljárás („cs.a.”) — Reorganizáció!",
        rule: "NEM megszüntetési eljárás! Célja fizetési haladék (moratórium) mellett csődegyezség kötése a cég megmentésére.",
      },
      {
        label: "Felszámolás („f.a.”)",
        rule: "FIZETÉSKÉPTELEN cég jogutód nélküli megszüntetése: minden tartozás lejárttá válik, 40/180 napos (jogvesztő!) hitelezői igénybejelentés, 7 lépcsős kielégítési sorrend.",
      },
    ],
  },

  "deck-kogens-diszpozitiv": {
    heading: "Közjog vs. Magánjog és Kógens vs. Diszpozitív normák",
    lectureTag: "1. ea & 5. ea",
    bullets: [
      {
        label: "Kógens szabály (eltérést nem engedő)",
        rule: "Kötelezően alkalmazandó, a felek megállapodással sem térhetnek el tőle. Tipikus a közjogban (adójog, büntetőjog), a társasági jogban pedig a hitelezővédelmi és formakényszer-szabályoknál (pl. tőkeminimum, cégbejegyzés, Rt. szabályok zöme).",
      },
      {
        label: "Diszpozitív szabály (eltérést engedő)",
        rule: "A magánjog (Ptk. szerződések, társasági belső viszonyok) főszabálya: a felek a társasági szerződésben szabadon eltérhetnek tőle, és a törvényi szabály csak akkor lép be, ha másképp nem állapodtak meg.",
      },
    ],
  },
};
