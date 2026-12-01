import type {
  TopicMeta,
  SorterDeck,
  ComparisonRow,
  ClozeQuestion,
  OrderingChallenge,
  ExamQuestion,
  CheatCard,
} from "./types";

export const topicsMeta: TopicMeta[] = [
  {
    id: "jogalanyok",
    shortTitle: "Jogalanyok & Ptk.",
    title: "Jogalanyok, Jog- és Cselekvőképesség",
    subtitle:
      "Természetes és jogi személyek, belátási képesség, gondnokság, jognyilatkozatok, közjog vs. magánjog",
    lectureRef: "1–2. előadás (Ptk. alapfogalmak)",
    accentColor: "#1E40AF",
    weightLabel: "Alapfogalmak • Magas csapdakockázat",
  },
  {
    id: "vallalkozok",
    shortTitle: "Egyéni & Agrár",
    title: "Természetes Személyek Vállalkozási Formái",
    subtitle:
      "Egyéni vállalkozó (Evectv.), mezőgazdasági őstermelő, ŐCSG, CSMT és adószámos magánszemély",
    lectureRef: "4. előadás (Evectv. & Családi gazdaságok)",
    accentColor: "#0F766E",
    weightLabel: "EV fókusz • Szünetelés & Kizáró okok",
  },
  {
    id: "gt-alapitas",
    shortTitle: "Gt. Alapítás",
    title: "Gazdasági Társaságok Alapítása & Cégeljárás",
    subtitle:
      "Cégformák, cégnév-elvek, székhely/telephely/fióktelep, apport, előtársaság (b.a.), NAV adóregisztráció",
    lectureRef: "5. előadás I. rész (Ptk. & Ctv.)",
    accentColor: "#B45309",
    weightLabel: "Előtársaság • Okirati buktatók",
  },
  {
    id: "gt-szervezet",
    shortTitle: "Gt. Szervezet & VTV",
    title: "Társasági Szervezet, VTV & Ellenőrző Szervek",
    subtitle:
      "Legfőbb szerv, kizáró okok, összeférhetetlenség, VTV felelőssége (wrongful trading), FEB és könyvvizsgáló",
    lectureRef: "5. előadás II. rész",
    accentColor: "#6D28D9",
    weightLabel: "Kiemelt ZH-súly • Jogesetek & Számok",
  },
  {
    id: "kkt-bt",
    shortTitle: "Kkt. & Bt.",
    title: "Személyegyesítő Társaságok: Kkt. és Bt.",
    subtitle:
      "Korlátlan, egyetemleges és mögöttes felelősség, 5 éves kilépési felelősség, ügyvezetés, tagcsere, Bt. megszűnése",
    lectureRef: "9. előadás",
    accentColor: "#BE123C",
    weightLabel: "Számolós hitelezői jogesetek",
  },
  {
    id: "kft-rt",
    shortTitle: "Kft. & Rt.",
    title: "Kft., Zrt. és Nyrt. Működése & Szabályai",
    subtitle:
      "Törzstőke (3M/100e), feltőkésítés, üzletrész elővásárlás, pótbefizetés; Zrt. (5M) vs. Nyrt. (20M), dualista/monista",
    lectureRef: "10–11. előadás",
    accentColor: "#0369A1",
    weightLabel: "Kiemelt ZH-súly • Tőke & Határidők",
  },
  {
    id: "megszunes",
    shortTitle: "Megszűnés & Csőd",
    title: "Jogutódlás, Megszűnés & Fizetésképtelenség",
    subtitle:
      "Átalakulás, egyesülés, szétválás (leválás), végelszámolás, kényszertörlés, csőd és 7 lépcsős felszámolás",
    lectureRef: "12. előadás (Ctv. & Csődtv.)",
    accentColor: "#334155",
    weightLabel: "Kiemelt ZH-súly • 7-es sorrend",
  },
];

export const sorterDecks: SorterDeck[] = [
  {
    id: "deck-jogalanyok-alanyisag",
    topicId: "jogalanyok",
    title: "Jogalany vagy NEM jogalany?",
    description:
      "A 2. előadás 16. diájának teljes feladata és klasszikus Ptk.-s határesetek: döntsd el másodpercek alatt, mi bír jogképességgel!",
    buckets: [
      {
        id: "jogalany",
        label: "Jogalany",
        shortHint: "Van jogképessége (természetes vagy jogi személy)",
      },
      {
        id: "nem-jogalany",
        label: "NEM jogalany",
        shortHint: "Szervezeti egység vagy jogi személyiség nélküli csoport",
      },
    ],
    cards: [
      {
        id: "jgal-1",
        prompt: "3 éves kisgyerek",
        subtext: "2. ea – 16. dia",
        correctBucketId: "jogalany",
        explanation:
          "IGEN, jogalany: minden ember természetes személyként általános, egyenlő és feltétlen jogképességgel rendelkezik; a kora csak a cselekvőképességét zárja ki.",
        isOriginalSlide: true,
      },
      {
        id: "jgal-2",
        prompt: "Alapítvány",
        subtext: "2. ea – 16. dia",
        correctBucketId: "jogalany",
        explanation:
          "IGEN, jogalany: magánjogi, nonprofit jogi személy (a törvényszéki nyilvántartásba vétellel jön létre).",
        isOriginalSlide: true,
      },
      {
        id: "jgal-3",
        prompt: "DE GTK (Debreceni Egyetem Gazdaságtudományi Kar)",
        subtext: "2. ea – 16. dia",
        correctBucketId: "nem-jogalany",
        explanation:
          "NEM jogalany: a Kar csak a Debreceni Egyetem szervezeti egysége; önálló jogi személyiséggel maga a Debreceni Egyetem rendelkezik.",
        isOriginalSlide: true,
      },
      {
        id: "jgal-4",
        prompt: "Kft. (Korlátolt felelősségű társaság)",
        subtext: "2. ea – 16. dia",
        correctBucketId: "jogalany",
        explanation:
          "IGEN, jogalany: a cégjegyzékbe való bejegyzéssel létrejövő magánjogi, profitorientált jogi személy (gazdasági társaság).",
        isOriginalSlide: true,
      },
      {
        id: "jgal-5",
        prompt: "Iskolai szülői munkaközösség",
        subtext: "2. ea – 16. dia",
        correctBucketId: "nem-jogalany",
        explanation:
          "NEM jogalany: nincs bíróságon nyilvántartásba vett jogi személyisége, csupán szülők informális közössége.",
        isOriginalSlide: true,
      },
      {
        id: "jgal-6",
        prompt: "DE GTK kereskedelem-marketing alapszak 1. évfolyam",
        subtext: "2. ea – 16. dia",
        correctBucketId: "nem-jogalany",
        explanation:
          "NEM jogalany: a beiratkozott hallgatók egyenként természetes személyek és jogalanyok, de az 'évfolyam' mint csoport nem rendelkezik jogi személyiséggel.",
        isOriginalSlide: true,
      },
      {
        id: "jgal-7",
        prompt: "90 éves skizofrén, gondnokság alatt álló személy",
        subtext: "2. ea – 16. dia",
        correctBucketId: "jogalany",
        explanation:
          "IGEN, jogalany: a gondnokság kizárólag a cselekvőképességet érinti; a természetes személy jogképessége életkorától és elmeállapotától függetlenül feltétlen.",
        isOriginalSlide: true,
      },
      {
        id: "jgal-8",
        prompt: "Debrecen MJÖ (Megyei Jogú Város Önkormányzata)",
        subtext: "2. ea – 16. dia",
        correctBucketId: "jogalany",
        explanation:
          "IGEN, jogalany: közjogi jogi személy, amely önállóan vállalhat kötelezettségeket és szerezhet jogokat.",
        isOriginalSlide: true,
      },
      {
        id: "jgal-9",
        prompt: "Magzat élveszületés előtt (feltétellel: ha élve születik)",
        subtext: "2. ea – 3. dia (Ptk. 2:2. §)",
        correctBucketId: "jogalany",
        explanation:
          "IGEN (feltételes jogképesség): az ember a fogamzásától kezdve jogképes, ha élve születik. Halva születés esetén viszont úgy tekintendő, mintha meg sem fogant volna.",
      },
      {
        id: "jgal-10",
        prompt: "Egyéni vállalkozó (mint természetes személy)",
        subtext: "4. ea – Evectv.",
        correctBucketId: "jogalany",
        explanation:
          "IGEN, jogalany (de NEM új jogi személy!): az egyéni vállalkozó maga a természetes személy, aki teljes vagyonával korlátlanul felel — külön jogi személyisége nincs.",
      },
      {
        id: "jgal-11",
        prompt: "Bt. (Betéti társaság)",
        subtext: "5. & 9. ea (2013-as Ptk.)",
        correctBucketId: "jogalany",
        explanation:
          "IGEN, jogalany: a 2013-as Ptk. óta a Kkt. és a Bt. is teljes jogi személyiséggel rendelkező gazdasági társaság (instrumentális jogalany).",
      },
    ],
  },
  {
    id: "deck-jogalanyok-jognyilatkozat",
    topicId: "jogalanyok",
    title: "Jognyilatkozat Sorsa (Cselekvőképességi Triázs)",
    description:
      "Életkor és belátási képesség alapján döntsd el: érvényes-e önállóan, kell-e szülő/gondnok, kötelező-e a gyámhatóság, vagy eleve semmis!",
    buckets: [
      {
        id: "onallo",
        label: "Önállóan érvényes",
        shortHint: "Képviselő nélkül is megállja a helyét",
      },
      {
        id: "torvenyes",
        label: "Törvényes képviselő kell",
        shortHint: "Szülő / gondnok beleegyezése vagy eljárása szükséges",
      },
      {
        id: "gyamhatosag",
        label: "Gyámhatóság is kell",
        shortHint: "Képviselő + gyámhatósági jóváhagyás együttesen",
      },
      {
        id: "semmis",
        label: "Semmis",
        shortHint: "Cselekvőképtelen önállóan nem teheti (joghatás nélkül)",
      },
    ],
    cards: [
      {
        id: "jny-1",
        prompt: "15 éves középiskolás közvégrendeletet tesz",
        subtext: "Közjegyző előtt",
        correctBucketId: "onallo",
        explanation:
          "Önállóan érvényes: korlátozottan cselekvőképes kiskorú (14–18 év) olyan személyes nyilatkozatot, amire jogszabály feljogosítja — így közvégrendeletet — törvényes képviselő nélkül is tehet.",
      },
      {
        id: "jny-2",
        prompt: "16 éves diák a saját diákmunkás béréből vesz télikabátot",
        subtext: "Munkával szerzett keresmény",
        correctBucketId: "onallo",
        explanation:
          "Önállóan érvényes: a korlátozottan cselekvőképes személy a munkával szerzett keresményével önállóan rendelkezhet, és annak erejéig kötelezettséget vállalhat.",
      },
      {
        id: "jny-3",
        prompt: "15 éves örökölt lakását / telkét eladja",
        subtext: "Ingatlan átruházása",
        correctBucketId: "gyamhatosag",
        explanation:
          "Gyámhatóság jóváhagyása IS kell: ingatlan átruházásához és megterheléséhez a törvényes képviselő nyilatkozata mellett a gyámhatóság jóváhagyása kötelező.",
      },
      {
        id: "jny-4",
        prompt: "13 éves kisboltban 600 Ft-ért péksütit vesz",
        subtext: "Azonnal fizet és elviszi",
        correctBucketId: "onallo",
        explanation:
          "Önállóan érvényes (kivétel!): cselekvőképtelen (14 év alatti) is köthet csekély jelentőségű, mindennapi életben tömeges szerződést, ha mindkét fél azonnal teljesítette (teljesedésbe ment).",
      },
      {
        id: "jny-5",
        prompt: "13 éves 200.000 Ft-os arany nyakláncot vesz szülői tudta nélkül",
        subtext: "2. ea – 14. dia (Jogeset 1.)",
        correctBucketId: "semmis",
        explanation:
          "SEMMIS! 14 év alatt cselekvőképtelen, egy 200.000 Ft-os arany nyaklánc pedig nem csekély jelentőségű mindennapi szerződés — hiába nézett ki idősebbnek. A szülők visszakövetelhetik a pénzt.",
        isOriginalSlide: true,
      },
      {
        id: "jny-6",
        prompt: "16 éves kiskorú visszautasít egy örökséget",
        subtext: "Hagyatéki eljárásban",
        correctBucketId: "gyamhatosag",
        explanation:
          "Gyámhatóság jóváhagyása IS kell: az öröklés visszautasítása (és a tartásról való lemondás) a szülő/gondnok mellett gyámhatósági jóváhagyáshoz kötött.",
      },
      {
        id: "jny-7",
        prompt: "12 éves gyerekkel reklámfilmes munkaszerződést kötnek",
        subtext: "Művészeti / hirdetési tevékenység",
        correctBucketId: "gyamhatosag",
        explanation:
          "Gyámhatóság jóváhagyása IS kell: 14 év alatti kiskorú kulturális, művészeti, sport vagy hirdetési munkaszerződéséhez a törvényes képviselő mellett gyámhatósági engedély is szükséges.",
      },
      {
        id: "jny-8",
        prompt: "Súlyosan ittas nagykorú féláron aláírja autója adásvételét",
        subtext: "Nincs gondnokság alatt, de átmenetileg nem tudja, mit csinál",
        correctBucketId: "semmis",
        explanation:
          "SEMMIS: gondnokság nélküli átmeneti cselekvőképtelenség esetén a nyilatkozat semmis — kivéve, ha az cselekvőképes állapotban is indokolt lett volna (féláron eladás nyilván nem az).",
      },
      {
        id: "jny-9",
        prompt: "16 éves kiskorú 120.000 Ft-os telefon-előfizetést köt ajándékpénzből",
        subtext: "Nem munkabér, és tartós tehervállalás",
        correctBucketId: "torvenyes",
        explanation:
          "Törvényes képviselő beleegyezése vagy utólagos jóváhagyása kell: ez nem mindennapi kisösszegű ügylet és nem is a munkájával keresett bérből származik.",
      },
      {
        id: "jny-10",
        prompt: "Vagyoni ügycsoportban részlegesen gondnokolt üzlethelyiséget vesz",
        subtext: "A bíróság a vagyoni rendelkezést korlátozta",
        correctBucketId: "torvenyes",
        explanation:
          "Törvényes képviselő (gondnok) jóváhagyása kell: a bíróság által meghatározott érintett ügycsoportban a részlegesen korlátozott gondnokolt csak a gondnokkal érvényesen nyilatkozhat.",
      },
    ],
  },
  {
    id: "deck-tagsag-vtv-triasz",
    topicId: "kkt-bt",
    title: "Ki lehet Tag, Beltag, EV vagy VTV?",
    description:
      "10. ea 4. dia, felelősséghalmozódás, kiskorúság, büntetőjogi kizáró okok és külső nem-tag ügyvezetők tesztje.",
    buckets: [
      {
        id: "jogosult",
        label: "Jogszerű (Lehet)",
        shortHint: "A Ptk. és az Evectv. kifejezetten megengedi",
      },
      {
        id: "tilos",
        label: "Tilos / Kizárt",
        shortHint: "Felelősséghalmozódás, kiskorúság vagy kizáró ok tiltja",
      },
    ],
    cards: [
      {
        id: "kv-1",
        prompt: "10 éves kisgyerek Kft. tagja",
        subtext: "10. ea – 4. dia (törvényes képviselővel)",
        correctBucketId: "jogosult",
        explanation:
          "LEHET! Kiskorú személyek korlátozott felelősségű tagsági jogviszonyt létesíthetnek — így Kft. tagja (és Bt. kültagja) szülői képviselettel lehet.",
        isOriginalSlide: true,
      },
      {
        id: "kv-2",
        prompt: "16 éves gimnazista Bt. beltagja",
        subtext: "Korlátlan és mögöttes felelősséggel",
        correctBucketId: "tilos",
        explanation:
          "TILOS! Kiskorú csak korlátozott felelősségű tag lehet; Bt. beltagnak és Kkt.-tagnak korlátlan a felelőssége, így 18 év alatt (házasságkötés nélkül) kizárt.",
      },
      {
        id: "kv-3",
        prompt: "17 éves gimnazista Bt. kültagja nagykorú beltag mellett",
        subtext: "9. ea – 4. jogeset (Kiss Laura)",
        correctBucketId: "jogosult",
        explanation:
          "LEHET! A Bt. kültagja a hitelezőkkel szemben nem felel (korlátozott felelősség), így kiskorú szülői hozzájárulással jogszerűen lehet kültag.",
        isOriginalSlide: true,
      },
      {
        id: "kv-4",
        prompt: "Egyéni vállalkozó egy Kkt. tagja vagy Bt. beltagja",
        subtext: "5. ea 9. dia / 9. ea 4. jogeset (Minta Kata)",
        correctBucketId: "tilos",
        explanation:
          "TILOS! A felelősséghalmozódás tilalma miatt az egyéni vállalkozó (aki már eleve korlátlanul felel) nem lehet egyszerre Kkt. tagja vagy Bt. beltagja.",
        isOriginalSlide: true,
      },
      {
        id: "kv-5",
        prompt: "Bt. (Betéti társaság) egy Kft. tagja",
        subtext: "10. ea – 4. dia",
        correctBucketId: "jogosult",
        explanation:
          "LEHET! A Bt. jogi személy, és Kft.-ben a tag felelőssége korlátozott, ezért egy Bt. szabadon alapíthat vagy szerezhet Kft.-részesedést.",
        isOriginalSlide: true,
      },
      {
        id: "kv-6",
        prompt: "Bt. (Betéti társaság) egy másik Bt. beltagja",
        subtext: "Kettős korlátlan felelősség",
        correctBucketId: "tilos",
        explanation:
          "TILOS! Jogi személyisége ellenére Kkt. és Bt. nem lehet más Kkt. tagja, sem más Bt. beltagja (felelősséghalmozódás tilalma).",
      },
      {
        id: "kv-7",
        prompt: "Költségvetési szerv Kkt. tagja",
        subtext: "9. ea – 3. dia",
        correctBucketId: "tilos",
        explanation:
          "TILOS! Köztulajdonból működő szerv (önkormányzat, költségvetési szerv) közpénzvédelmi okból nem lehet Kkt. tagja és Bt. beltagja (Kft.-tag viszont lehet!).",
        isOriginalSlide: true,
      },
      {
        id: "kv-8",
        prompt: "Végrehajtandó szabadságvesztésre ítélt nagykorú Kft. tagja",
        subtext: "10. ea – 4. dia",
        correctBucketId: "jogosult",
        explanation:
          "LEHET! A büntetőjogi kizáró okok a VTV-tisztséget és az egyéni vállalkozást zárják ki, nem a tulajdonosi Kft.-tagságot (ha nincs vagyoni eltiltása).",
        isOriginalSlide: true,
      },
      {
        id: "kv-9",
        prompt: "Végrehajtandó szabadságvesztésre ítélt személy Kft. ügyvezetője",
        subtext: "5. ea Szervezet – 10. dia",
        correctBucketId: "tilos",
        explanation:
          "TILOS! Bármilyen bűncselekmény miatti jogerős végrehajtandó szabadságvesztés a mentesülésig kizárja a vezető tisztségviselői tisztséget (törvény erejénél fogva megszűnik).",
      },
      {
        id: "kv-10",
        prompt: "Külső (nem-tag) közgazdász Bt. ügyvezetője",
        subtext: "9. ea – 2. jogeset (Okos Róza)",
        correctBucketId: "tilos",
        explanation:
          "TILOS! Kkt.-ben és Bt.-ben az ügyvezetés szorosan a tagsági viszonyhoz kötődik — nem-tag külső személy nem választható ügyvezetővé!",
        isOriginalSlide: true,
      },
      {
        id: "kv-11",
        prompt: "Külső (nem-tag) szakember Kft. ügyvezetője",
        subtext: "10. ea – 12. dia",
        correctBucketId: "jogosult",
        explanation:
          "LEHET! A Kft.-nél az ügyvezetői tisztség nem kötött tagsági jogviszonyhoz, így kívülálló profi menedzser is megválasztható ügyvezetőnek.",
      },
    ],
  },
  {
    id: "deck-ceghelyszinek",
    topicId: "gt-alapitas",
    title: "Céghelyszínek: Székhely, Telephely, Fióktelep",
    description:
      "Az egyik leggyakoribb okirati jogeset-csapda Dr. Törő Emese előadásaiból: azonos vagy eltérő közigazgatási egység?",
    buckets: [
      {
        id: "szekhely",
        label: "Székhely",
        shortHint: "Bejegyzett iroda, levelezési cím, kötelező cégtábla",
      },
      {
        id: "telephely",
        label: "Telephely",
        shortHint: "Tevékenység helye a székhellyel AZONOS településen",
      },
      {
        id: "fioktelep",
        label: "Fióktelep",
        shortHint: "Tevékenység helye a székhelytől ELTÉRŐ településen",
      },
    ],
    cards: [
      {
        id: "ch-1",
        prompt: "A társaság bejegyzett irodája és hivatalos levelezési címe",
        subtext: "Minden Gt. és EV számára kötelező",
        correctBucketId: "szekhely",
        explanation:
          "Székhely: minden cégnek és EV-nek kötelezően rendelkeznie kell vele, ide érkeznek a hivatalos iratok, és kötelező cégtáblával megjelölni.",
      },
      {
        id: "ch-2",
        prompt: "Debreceni cég Debrecenben működő raktára vagy gyártócsarnoka",
        subtext: "Székhellyel azonos közigazgatási egység",
        correctBucketId: "telephely",
        explanation:
          "Telephely: a tevékenység végzésének olyan helye, amely a székhellyel azonos településen (közigazgatási egységben) található.",
      },
      {
        id: "ch-3",
        prompt: "Debreceni székhelyű KUFÁR Kft. helyszíne Hajdúszoboszlón",
        subtext: "5. ea Szervezet – 8. dia (Jogeset 1.)",
        correctBucketId: "fioktelep",
        explanation:
          "Fióktelep! A jogeset csapdája, hogy a taggyűlés 'telephelyként' szavazta meg, holott Hajdúszoboszló eltérő közigazgatási egység Debrecentől.",
        isOriginalSlide: true,
      },
      {
        id: "ch-4",
        prompt: "Debreceni cég vidéki irodája Ebes, Fő út 1. szám alatt",
        subtext: "5. ea Alapítás – 18. dia (1. feladat)",
        correctBucketId: "fioktelep",
        explanation:
          "Fióktelep! A feladat 'telephelyként' tüntette fel Ebest a debreceni székhely mellett, ami hibás — más település lévén fióktelep.",
        isOriginalSlide: true,
      },
      {
        id: "ch-5",
        prompt: "Maga a központi ügyintézés máshol van, de ez a cím van bejegyezve postai átvételre",
        subtext: "5. ea Alapítás – 8. dia",
        correctBucketId: "szekhely",
        explanation:
          "Székhely: a központi ügyintézés helye eltérhet tőle, a bejegyzett iroda/levelezési cím azonban maga a székhely (postafiók viszont tilos!).",
      },
      {
        id: "ch-6",
        prompt: "Szegedi székhelyű pékség második boltja Szeged belvárosában",
        subtext: "Ugyanazon város másik kerülete/utcája",
        correctBucketId: "telephely",
        explanation:
          "Telephely: mivel Szegeden belül helyezkedik el, a székhellyel azonos közigazgatási egységnek minősül.",
      },
      {
        id: "ch-7",
        prompt: "Győri székhelyű szoftvercég fejlesztőirodája Budapesten",
        subtext: "Eltérő közigazgatási egység",
        correctBucketId: "fioktelep",
        explanation:
          "Fióktelep: a székhelytől (Győr) eltérő közigazgatási egységben (Budapest) lévő működési helyszín.",
      },
      {
        id: "ch-8",
        prompt: "Bejegyzésnél az ingatlan tulajdonosának hozzájárulása kell hozzá, és cégtábla kötelező rajta",
        subtext: "Alapítási alapkövetelmény",
        correctBucketId: "szekhely",
        explanation:
          "Székhely: cégtáblával kötelező jelölni, és ennek hiányában (ismeretlen székhely) törvényességi felügyelet, majd kényszertörlés indulhat.",
      },
    ],
  },
  {
    id: "deck-cegnev-elvek",
    topicId: "gt-alapitas",
    title: "Cégnév-követelmények Triázs",
    description:
      "5. ea 7. és 18. dia: különböztesd meg gyorsan a cégnévre vonatkozó három alapkövetelményt!",
    buckets: [
      {
        id: "kizarolagossag",
        label: "Cégkizárólagosság",
        shortHint: "Írásban és hangzásban egyértelműen különbözzön",
      },
      {
        id: "valodisag",
        label: "Cégvalódiság",
        shortHint: "Ne legyen megtévesztő, tükrözze a valóságot",
      },
      {
        id: "szabatossag",
        label: "Cégszabatosság",
        shortHint: "Magyarul, a magyar helyesírás szabályai szerint",
      },
    ],
    cards: [
      {
        id: "cn-1",
        prompt: "A cégnév írásban és hangzásban egyértelműen különbözzön más cégek nevétől",
        subtext: "5. ea – 7. dia",
        correctBucketId: "kizarolagossag",
        explanation:
          "Cégkizárólagosság: az azonos vagy összetéveszthető nevekkel szembeni védelem; elsőbbségi elv érvényesül.",
      },
      {
        id: "cn-2",
        prompt: "'Karikás Szem Informatikai Bt.' főtevékenysége bőrruházat-gyártás",
        subtext: "5. ea – 18. dia (1. feladat)",
        correctBucketId: "valodisag",
        explanation:
          "Cégvalódiság sérül! A cégnévben szereplő tevékenység ('Informatikai') megtévesztő, ha a cég valójában bőrruházatot gyárt és papírral kereskedik.",
        isOriginalSlide: true,
      },
      {
        id: "cn-3",
        prompt: "A vezérszón kívüli nevet magyar nyelven, helyesírási szabályok szerint kell írni",
        subtext: "5. ea – 7. dia",
        correctBucketId: "szabatossag",
        explanation:
          "Cégszabatosság: idegen szavak legfeljebb a vezérszóban lehetnek, a többi névelemnek a magyar helyesíráshoz kell igazodnia.",
      },
      {
        id: "cn-4",
        prompt: "Tilos közhatalmi vagy közigazgatási szerv köznyelvi nevével összetéveszthető cégnév",
        subtext: "Pl. 'Adóhivatal Kft.' vagy 'Rendőrség Bt.'",
        correctBucketId: "kizarolagossag",
        explanation:
          "Cégkizárólagosság: nemcsak más cégek, hanem közhatalmi és közigazgatási szervek hivatalos és köznyelvi elnevezésétől is el kell különülnie.",
      },
      {
        id: "cn-5",
        prompt: "Egy kis pékség engedély nélkül 'Magyar Állami és Nemzeti Pékség Bt.' nevet kér",
        subtext: "5. ea – 6. dia",
        correctBucketId: "valodisag",
        explanation:
          "Cégvalódiság (és kötelező névelem-korlát): az 'állami' és 'nemzeti' kifejezés nem kelthet hamis tulajdonosi/közhatalmi látszatot.",
      },
      {
        id: "cn-6",
        prompt: "Két cég neve csak abban tér el, hogy az egyik 'Alfa Kft.', a másik 'Alpha Kft.'",
        subtext: "Hangzásbeli azonosság",
        correctBucketId: "kizarolagossag",
        explanation:
          "Cégkizárólagosság sérül! Nem elég az írásbeli eltérés, a hangzásban is egyértelműen különböznie kell.",
      },
      {
        id: "cn-7",
        prompt: "A rövidített cégnév elhagyja a kötelező cégforma-megjelölést ('Karikás Bt.' helyett 'Karikás')",
        subtext: "Cégforma feltüntetése",
        correctBucketId: "szabatossag",
        explanation:
          "Cégszabatosság: a teljes és a rövidített cégnévnek egyaránt tartalmaznia kell a vezérszót és a pontos magyar cégforma-megjelölést (pl. Bt., Kft.).",
      },
      {
        id: "cn-8",
        prompt: "Egy építőipari BT 'Európai Bankholding Bt.' néven próbál bejegyzést kérni",
        subtext: "Hamis cégkép keltése",
        correctBucketId: "valodisag",
        explanation:
          "Cégvalódiság sérül: a név nem lehet megtévesztő a valóságos tevékenységre és pénzügyi szerepre nézve.",
      },
    ],
  },
  {
    id: "deck-jogutodlas",
    topicId: "megszunes",
    title: "Jogutódlási Formák (Átalakulás, Egyesülés, Szétválás)",
    description:
      "12. ea 4. dia: mi marad fenn, mi szűnik meg, és mit tud a 2024-es LEVÁLÁS?",
    buckets: [
      {
        id: "atalakulas",
        label: "Átalakulás",
        shortHint: "Cégforma-váltás, 1 cégből 1 cég lesz",
      },
      {
        id: "beolvadas",
        label: "Beolvadás",
        shortHint: "Egyik megszűnik, vagyona az átvevőre száll",
      },
      {
        id: "osszeolvadas",
        label: "Összeolvadás",
        shortHint: "Mind megszűnik, új társaság jön létre",
      },
      {
        id: "szetvalas",
        label: "Kiválás / Különválás / Leválás",
        shortHint: "Vagyon szétosztása vagy leánycég alapítása",
      },
    ],
    cards: [
      {
        id: "ju-1",
        prompt: "Egy Kft. Zrt.-vé alakul; a társaságok száma (1) nem változik",
        subtext: "Cégformaváltás",
        correctBucketId: "atalakulas",
        explanation:
          "Átalakulás (szűkebb értelemben): kizárólag a cégforma változik meg, a jogelőd megszűnése mellett ugyanannyi jogutód jön létre.",
      },
      {
        id: "ju-2",
        prompt: "Az 'A' Bt. megszűnik, vagyona teljes egészében a fennmaradó 'B' Kft.-re száll",
        subtext: "Egyesülés egyik válfaja",
        correctBucketId: "beolvadas",
        explanation:
          "Beolvadás: a beolvadó társaság megszűnik, az átvevő társaság pedig megmarad és egyetemes jogutódjává válik.",
      },
      {
        id: "ju-3",
        prompt: "Az 'A' Kft. és a 'B' Kft. is megszűnik, és vagyonukból megalakul az új 'C' Zrt.",
        subtext: "Egyesülés másik válfaja",
        correctBucketId: "osszeolvadas",
        explanation:
          "Összeolvadás: valamennyi egyesülő jogelőd megszűnik, és helyettük egy teljesen új jogutód társaság jön létre.",
      },
      {
        id: "ju-4",
        prompt: "A jogelőd Kft. fennmarad, és vagyona egy részével új jogutód Kft. jön létre (Kiválás)",
        subtext: "12. ea – 4. dia",
        correctBucketId: "szetvalas",
        explanation:
          "Szétválás — Kiválás: a jogelőd nem szűnik meg, hanem tovább működik csökkentett vagyonnal, mellette pedig új jogutód alakul.",
      },
      {
        id: "ju-5",
        prompt: "A jogelőd Zrt. megszűnik, vagyona két újonnan létrejövő társaságra száll (Különválás)",
        subtext: "12. ea – 4. dia",
        correctBucketId: "szetvalas",
        explanation:
          "Szétválás — Különválás: a jogelőd jogi személy teljesen megszűnik, és vagyonát két vagy több újonnan létrejövő jogutód kapja meg.",
      },
      {
        id: "ju-6",
        prompt: "2024-es forma: a szétváló cég vagyona egy részével új céget alapít, melynek egyedüli tagja maga a szétváló cég (Leválás)",
        subtext: "12. ea – 4. dia (2024-től)",
        correctBucketId: "szetvalas",
        explanation:
          "Szétválás — Leválás (2024): a jogelőd fennmarad, és az új jogutód társaság egyedüli tagja maga a szétváló társaság lesz (tulajdonosi szerkezet nélkül alapít leányt vagyonátruházással).",
      },
      {
        id: "ju-7",
        prompt: "Kényszerátalakulás: 2 év mínuszos saját tőke miatt a Kft. Bt.-vé válik",
        subtext: "12. ea – 7. dia (60 napos döntés)",
        correctBucketId: "atalakulas",
        explanation:
          "Átalakulás: amikor a Kft. saját tőkéje két egymást követő évben nem éri el a 3M Ft-ot, választhatja a tőkeminimum nélküli Bt.-vé való átalakulást.",
      },
      {
        id: "ju-8",
        prompt: "Az anyavállalat bekebelezi 100%-os leányvállalatát, csak az anyacég marad meg",
        subtext: "Egyszerűsített egyesülés",
        correctBucketId: "beolvadas",
        explanation:
          "Beolvadás: a leánycég jogelődként megszűnik, jogutódja a változatlanul továbbélő anyavállalat.",
      },
      {
        id: "ju-9",
        prompt: "Két azonos méretű helyi pékség megszünteti régi cégét, és közösen alapítanak egy új nagyüzemi Kft.-t",
        subtext: "Mindkét régi cég törlődik",
        correctBucketId: "osszeolvadas",
        explanation:
          "Összeolvadás: mindkét elődcég megszűnik, az egyesült vagyon egy újonnan bejegyzett harmadik cégbe olvad össze.",
      },
    ],
  },
  {
    id: "deck-megszunes-eljarasok",
    topicId: "megszunes",
    title: "Melyik Megszűnési / Fizetésképtelenségi Eljárás?",
    description:
      "12. ea 9–18. dia: Végelszámolás, Kényszertörlés, Csődeljárás vagy Felszámolás? Toldatok, okok és határidők!",
    buckets: [
      {
        id: "vegelszamolas",
        label: "Végelszámolás (v.a.)",
        shortHint: "Fizetőképes cég önkéntes megszüntetése",
      },
      {
        id: "kenyszertorles",
        label: "Kényszertörlés",
        shortHint: "Szankciós cégbírósági törlési eljárás",
      },
      {
        id: "csodeljaras",
        label: "Csődeljárás (cs.a.)",
        shortHint: "Reorganizáció moratórium és egyezség útján",
      },
      {
        id: "felszamolas",
        label: "Felszámolás (f.a.)",
        shortHint: "Fizetésképtelen adós jogutód nélküli megszüntetése",
      },
    ],
    cards: [
      {
        id: "me-1",
        prompt: "Fizetőképes cég legfőbb szerve ¾-es szótöbbséggel úgy dönt, hogy befejezi a cég működését",
        subtext: "12. ea – 10. dia",
        correctBucketId: "vegelszamolas",
        explanation:
          "Végelszámolás (v.a.): kizárólag fizetőképes társaság önkéntes elhatározásával indul; a VTV helyét a végelszámoló veszi át.",
      },
      {
        id: "me-2",
        prompt: "A NAV törli a cég adószámát elmaradt bevallások vagy beszámolók miatt",
        subtext: "12. ea – 11. dia",
        correctBucketId: "kenyszertorles",
        explanation:
          "Kényszertörlési eljárás: az adószámtörlés a kényszertörlés leggyakoribb kiváltó oka (a cégbíróság rendeli el).",
      },
      {
        id: "me-3",
        prompt: "Automatikus fizetési haladék (moratórium) alatt a hitelezőkkel csődegyezséget próbálnak kötni",
        subtext: "12. ea – 14. dia",
        correctBucketId: "csodeljaras",
        explanation:
          "Csődeljárás (cs.a.): jellege reorganizációs (nem megszüntető!) eljárás, célja a fizetőképesség helyreállítása.",
      },
      {
        id: "me-4",
        prompt: "A cég a megkezdett végelszámolást 3 éven belül nem fejezte be",
        subtext: "Sikertelen végelszámolás után",
        correctBucketId: "kenyszertorles",
        explanation:
          "Kényszertörlési eljárás: a három éven túl elhúzódó, be nem fejezett végelszámolás törvényi következménye.",
      },
      {
        id: "me-5",
        prompt: "A jogerős végzés Cégközlönyben való közzétételével minden tartozás lejárttá válik; 40/180 napos határidők nyílnak",
        subtext: "12. ea – 17. dia",
        correctBucketId: "felszamolas",
        explanation:
          "Felszámolás (f.a.): a kezdő időponttól kizárólag a felszámoló tehet vagyoni jognyilatkozatot, minden tartozás lejárttá válik.",
      },
      {
        id: "me-6",
        prompt: "Ismeretlen székhely vagy lejárt megbízatású ügyvezető pótlásának elmaradása miatt sikertelen törvényességi felügyelet után indul",
        subtext: "12. ea – 11. dia",
        correctBucketId: "kenyszertorles",
        explanation:
          "Kényszertörlési eljárás: eredménytelen törvényességi felügyeleti eljárás után a cégbíróság elrendeli a kényszertörlést.",
      },
      {
        id: "me-7",
        prompt: "A hitelezők 40 napon belüli kielégítése után a tagok vagyoni hozzájárulásuk arányában megkapják a vagyonmaradványt",
        subtext: "Likvidációs hányad",
        correctBucketId: "vegelszamolas",
        explanation:
          "Végelszámolás (v.a.): mivel a cég fizetőképes, a hitelezők kifizetése után vagyonfelosztási javaslat alapján osztják szét a maradékot.",
      },
      {
        id: "me-8",
        prompt: "A csődegyezség megkötése meghiúsul, ezért a csődbíróság hivatalból új eljárást rendel el",
        subtext: "12. ea – 16. dia",
        correctBucketId: "felszamolas",
        explanation:
          "Felszámolás (f.a.): sikertelen csődeljárás után a törvényszék (csődbíróság) hivatalból elrendeli a felszámolást.",
      },
      {
        id: "me-9",
        prompt: "A cég nem szűnik meg benne automatikusan; a törvényszék hatáskörébe tartozó reorganizációs kísérlet",
        subtext: "12. ea – 14. dia",
        correctBucketId: "csodeljaras",
        explanation:
          "Csődeljárás: csak csődegyezség hiányában alakul át felszámolássá — maga a csődeljárás a cég megmentését célozza.",
      },
      {
        id: "me-10",
        prompt: "Kényszertörlés során 60 napon belül hitelezői bejelentés érkezik, ÉS a cég vagyona fedezi az eljárási költséget",
        subtext: "12. ea – 12. dia (4. kimenet)",
        correctBucketId: "felszamolas",
        explanation:
          "Felszámolási eljárásba fordul át! Ugyanez igaz akkor is, ha fedezetelvonó ügylet miatt nincs meg a cég vagyona.",
      },
    ],
  },
  {
    id: "deck-kogens-diszpozitiv",
    topicId: "jogalanyok",
    title: "Kógens vagy Diszpozitív? (Közjog vs. Magánjog & Gt.)",
    description:
      "1., 2., 5., 9., 10. és 11. előadás: melyik szabálytól térhetnek el a felek a társasági szerződésben, és mi az, ami szigorúan tilos?",
    buckets: [
      {
        id: "kogens",
        label: "Kógens (eltérést nem engedő)",
        shortHint: "Feltétlenül alkalmazandó, nem írható felül",
      },
      {
        id: "diszpozitiv",
        label: "Diszpozitív (eltérést engedő)",
        shortHint: "Csak eltérő megállapodás hiányában irányadó",
      },
    ],
    cards: [
      {
        id: "kd-1",
        prompt: "Kft. törzstőkéjének legalább 3.000.000 Ft-os minimuma",
        subtext: "Hitelezővédelmi szabály",
        correctBucketId: "kogens",
        explanation:
          "KÓGENS: a társasági jog ugyan magánjog, de a tőkeminimumtól lefelé a tagok hitelezővédelmi okból nem térhetnek el.",
      },
      {
        id: "kd-2",
        prompt: "Kkt.-ben a nyereség és a veszteség a vagyoni hozzájárulás arányában oszlik meg",
        subtext: "9. ea – 6. dia",
        correctBucketId: "diszpozitiv",
        explanation:
          "DISZPOZITÍV: a tagok a társasági szerződésben ettől szabadon eltérhetnek (pl. egyik tag többet dolgozik, ezért nagyobb nyereségrészt kap).",
      },
      {
        id: "kd-3",
        prompt: "Kft. megismételt taggyűlését 3–15 napon belül kell megtartani",
        subtext: "10. ea – 12. dia",
        correctBucketId: "diszpozitiv",
        explanation:
          "DISZPOZITÍV: a 10. előadás külön kiemeli, hogy a megismételt taggyűlés 3–15 napos tartamától a TSZ eltérhet (akár ugyanarra a napra is tehető).",
      },
      {
        id: "kd-4",
        prompt: "Gazdasági társaság formakényszere (csak törvényben meghatározott típus alapítható)",
        subtext: "2. & 5. ea – jogi személyek ismérve",
        correctBucketId: "kogens",
        explanation:
          "KÓGENS: típuskényszer (formakényszer) érvényesül — a felek nem találhatnak ki új társasági formát a Ptk.-n kívül.",
      },
      {
        id: "kd-5",
        prompt: "Adójogi, közigazgatási és büntetőjogi szabályok (közjog)",
        subtext: "1. előadás – közjog vs. magánjog",
        correctBucketId: "kogens",
        explanation:
          "KÓGENS: a közjog az állami közhatalom hierarchikus (alá-fölérendelt) szabályozása, ahol főszabály szerint nincs eltérési szabadság.",
      },
      {
        id: "kd-6",
        prompt: "Kft.-nél azonos mértékű üzletrészhez azonos tagsági jogok fűződnek",
        subtext: "10. ea – 7–8. dia",
        correctBucketId: "diszpozitiv",
        explanation:
          "DISZPOZITÍV: a tagok a társasági szerződésben szabadon hozhatnak létre eltérő (pl. szavazat- vagy osztalékelsőbbségi) üzletrészeket.",
      },
      {
        id: "kd-7",
        prompt: "Nyrt. 20 milliós alaptőke-minimuma és szigorú tőzsdei nyilvánossági szabályai",
        subtext: "11. ea – 2. & 15. dia",
        correctBucketId: "kogens",
        explanation:
          "KÓGENS: az Rt., különösen a tőzsdei Nyrt. befektetővédelmi okokból erősen kógens szabályozás alá esik.",
      },
      {
        id: "kd-8",
        prompt: "Kkt. tagok gyűlésén minden tagnak azonos mértékű (1-1) szavazata van",
        subtext: "9. ea – 10. dia",
        correctBucketId: "diszpozitiv",
        explanation:
          "DISZPOZITÍV: a 9. előadás 10. diáján kifejezetten szerepel: 'minden tagnak azonos mértékű szavazata van (TSZ ettől eltérhet)'.",
      },
      {
        id: "kd-9",
        prompt: "A jogi személyiség kizárólag a bírósági nyilvántartásba vétellel, ex nunc hatállyal jön létre",
        subtext: "2. ea – 15. dia (konstitutív hatály)",
        correctBucketId: "kogens",
        explanation:
          "KÓGENS: a cégbejegyzés kötelezettsége és ex nunc hatálya közérdekű kógens rendelkezés, attól a felek nem térhetnek el.",
      },
    ],
  },
];

export const comparisonRows: ComparisonRow[] = [
  {
    id: "cmp-alapitas-modja",
    aspect: "Alapítás módja",
    category: "alapitas",
    values: {
      kkt: "Csak zártkörűen (szerződésmintával is, illetékmentes)",
      bt: "Csak zártkörűen (szerződésmintával is, illetékmentes)",
      kft: "Csak zártkörűen (nyilvános toborzás tilos, egyszerűsített eljárásban illetékmentes)",
      zrt: "Kizárólag zártkörűen (egyszerűsített eljárásban 100.000 Ft illeték + 5.000 Ft közzétételi díj)",
      nyrt: "Alapítása zártkörű, majd tőzsdei bevezetéssel lesz Nyrt. (nyilvános/zártkörű forgalomba hozatal)",
    },
    quizValues: {
      kkt: "Zártkörű (illetékmentes)",
      bt: "Zártkörű (illetékmentes)",
      kft: "Zártkörű (toborzás tilos)",
      zrt: "Zártkörű (100e Ft illeték)",
      nyrt: "Zártkörű alapítás + tőzsde",
    },
    trapNote:
      "Nyilvános részvénykibocsátással ma már közvetlenül nem alapítható Nyrt.: előbb zártkörben alakul, és a tőzsdei bevezetéssel válik Nyrt.-vé.",
  },
  {
    id: "cmp-letesito-okirat",
    aspect: "Létesítő okirat neve",
    category: "alapitas",
    values: {
      kkt: "Társasági szerződés (vagy szerződésminta)",
      bt: "Társasági szerződés (vagy szerződésminta)",
      kft: "Társasági szerződés (egyszemélyes Kft. esetén: Alapító okirat)",
      zrt: "Alapszabály (vagy alapszabályminta)",
      nyrt: "Alapszabály",
    },
    quizValues: {
      kkt: "Társasági szerződés",
      bt: "Társasági szerződés",
      kft: "TSZ / Alapító okirat",
      zrt: "Alapszabály",
      nyrt: "Alapszabály",
    },
    trapNote:
      "Kft.-nél 1 tag esetén Alapító okirat a neve; Zrt.-nél és Nyrt.-nél viszont 1 és több alapítónál is Alapszabály!",
  },
  {
    id: "cmp-tagok-szama",
    aspect: "Tagok minimális száma",
    category: "tagsag",
    values: {
      kkt: "Minimum 2 fő (egyszemélyes nem lehet)",
      bt: "Minimum 2 fő: legalább 1 beltag és legalább 1 kültag",
      kft: "Minimum 1 fő (lehet egyszemélyes Kft.)",
      zrt: "Minimum 1 fő (lehet egyszemélyes Zrt.)",
      nyrt: "Minimum 1 fő (tőzsdei közkézhányad miatt sok részvényes)",
    },
    quizValues: {
      kkt: "Min. 2 fő",
      bt: "Min. 2 (1 bel + 1 kül)",
      kft: "Min. 1 fő",
      zrt: "Min. 1 fő",
      nyrt: "Min. 1 fő (tőzsdei)",
    },
    trapNote:
      "Ha a Bt.-ből minden beltag vagy minden kültag kiesik, 6 hónap van új tag pótlására vagy Kkt.-vá alakulásra.",
  },
  {
    id: "cmp-tagok-kore",
    aspect: "Tagok köre / kizárások",
    category: "tagsag",
    values: {
      kkt: "Természetes/jogi személy, KIVÉVE: kiskorú, EV, költségvetési szerv/önkormányzat, másik Kkt./Bt.",
      bt: "Beltag: Kkt.-szabály (kiskorú/EV/Kkt./Bt./köztulajdonú szerv tilos); Kültag: bárki (kiskorú és Bt. is)",
      kft: "Bármely természetes és jogi személy (kiskorú, Bt., önkormányzat és büntetett előéletű is)",
      zrt: "Bármely természetes és jogi személy",
      nyrt: "Bármely természetes és jogi személy (tőzsdei befektetők)",
    },
    quizValues: {
      kkt: "Kiskorú, EV, Kkt./Bt. tilos",
      bt: "Beltag szigorú, kültag szabad",
      kft: "Bárki (kiskorú/Bt. is)",
      zrt: "Bárki",
      nyrt: "Bárki (tőzsdei)",
    },
    trapNote:
      "Felelősséghalmozódás tilalma: aki máshol korlátlanul felel (EV, Kkt.-tag, Bt.-beltag), nem lehet egyúttal Kkt. tagja vagy másik Bt. beltagja.",
  },
  {
    id: "cmp-tagok-felelossege",
    aspect: "Tagok felelőssége",
    category: "felelosseg",
    values: {
      kkt: "Mögöttes, korlátlan és egyetemleges (kilépő tag még 5 évig felel a kilépés előtti tartozásokért)",
      bt: "Beltag: mögöttes, korlátlan (több beltagnál egyetemleges); Kültag: korlátozott (hitelezők felé nem felel)",
      kft: "Korlátozott: a Kft. kötelezettségeiért nem felel (kiv. nem teljesített pénzbeli törzsbetét erejéig)",
      zrt: "Korlátozott: a részvényes az Rt. tartozásaiért nem felel",
      nyrt: "Korlátozott: a részvényes az Rt. tartozásaiért nem felel",
    },
    quizValues: {
      kkt: "Mögöttes, korlátlan, egyetemleges",
      bt: "Beltag korlátlan / Kültag nem",
      kft: "Korlátozott",
      zrt: "Korlátozott",
      nyrt: "Korlátozott",
    },
    trapNote:
      "Maga a társaság mindig elsődlegesen, teljes vagyonával felel! A Kkt.-tag és Bt.-beltag felelőssége mögöttes (csak ha a cég vagyona kevés).",
  },
  {
    id: "cmp-jegyzett-toke",
    aspect: "Jegyzett tőke neve és minimuma",
    category: "toke",
    values: {
      kkt: "Jegyzett tőke: kötelező, de törvényi minimum nincs",
      bt: "Jegyzett tőke: kötelező, de törvényi minimum nincs",
      kft: "Törzstőke: minimum 3.000.000 Ft",
      zrt: "Alaptőke: minimum 5.000.000 Ft",
      nyrt: "Alaptőke: minimum 20.000.000 Ft",
    },
    quizValues: {
      kkt: "Nincs minimum",
      bt: "Nincs minimum",
      kft: "Törzstőke min. 3M Ft",
      zrt: "Alaptőke min. 5M Ft",
      nyrt: "Alaptőke min. 20M Ft",
    },
    trapNote:
      "A 3M / 5M / 20M Ft-os limitek kógensek; Kkt.-nél és Bt.-nél is kell jegyzett tőke (pl. 10.000 Ft), csak alsó összeghatár nincs.",
  },
  {
    id: "cmp-penz-apport",
    aspect: "Pénzbeli és apport szabályok alapításkor",
    category: "toke",
    values: {
      kkt: "TSZ szerint; ha felszólításra sem teljesíti, tagsága ex lege megszűnik",
      bt: "TSZ szerint; minden tagnak (a kültagnak is!) kötelező vagyoni hozzájárulást adnia",
      kft: "Kp: 2022-től 0 Ft is lehet (feltőkésítés 2. év + 3 hó); Apport: ≥50% -> azonnal, <50% -> max. 3 év",
      zrt: "Kp: min. 25% azonnal (többi 1 év); Apport: ≥25% -> azonnal, <25% -> max. 3 év; arány: 30–70%",
      nyrt: "Kp: min. 25% azonnal (többi 1 év); Apport: könyvvizsgálói értékeléssel; arány: 30–70%",
    },
    quizValues: {
      kkt: "TSZ szerint (ex lege szankció)",
      bt: "TSZ szerint (kültag is)",
      kft: "Feltőkésítés / 50% apport",
      zrt: "25% kp (1 év) / apport 3 év",
      nyrt: "25% kp / könyvvizsgált apport",
    },
    trapNote:
      "Kft.-ben a kp alapításkor elhalasztható (de addig nincs osztalék!), Rt.-ben a kp 25%-a kötelező alapításkor! Apport nem lehet munkavégzés.",
  },
  {
    id: "cmp-vagyoni-hozzajarulas",
    aspect: "Vagyoni hozzájárulás elnevezése/minimuma",
    category: "toke",
    values: {
      kkt: "Vagyoni hozzájárulás (minimum nincs)",
      bt: "Vagyoni hozzájárulás (minimum nincs)",
      kft: "Törzsbetét: minimum 100.000 Ft (2022 óta 1 tagnak több is lehet)",
      zrt: "Részvény névértéke (meghatározott összeg, nincs 100e Ft-os alsó határ)",
      nyrt: "Részvény névértéke (tőzsdei árfolyamérték: standard 250M, prémium 5 Mrd Ft)",
    },
    quizValues: {
      kkt: "Vagyoni hozzájárulás",
      bt: "Vagyoni hozzájárulás",
      kft: "Törzsbetét (min. 100e Ft)",
      zrt: "Részvény névértéke",
      nyrt: "Részvény névértéke (tőzsdei)",
    },
    trapNote:
      "100.000 Ft-os egyéni minimum kizárólag a Kft. törzsbetétjénél létezik!",
  },
  {
    id: "cmp-reszesedes-jellege",
    aspect: "Tagsági részesedés neve és értékpapír jellege",
    category: "tagsag",
    values: {
      kkt: "Társasági részesedés — NEM értékpapír",
      bt: "Társasági részesedés — NEM értékpapír",
      kft: "Üzletrész — NEM értékpapír (elvont fogalom: jogok és kötelezettségek összessége)",
      zrt: "Részvény — névre szóló értékpapír (nyomdai VAGY dematerializált)",
      nyrt: "Részvény — névre szóló értékpapír (KIZÁRÓLAG dematerializált)",
    },
    quizValues: {
      kkt: "Társasági részesedés (nem ÉP)",
      bt: "Társasági részesedés (nem ÉP)",
      kft: "Üzletrész (nem ÉP)",
      zrt: "Részvény (nyomdai/demat.)",
      nyrt: "Részvény (csak demat.)",
    },
    trapNote:
      "A Kft. üzletrészéről tilos értékpapírt kiállítani! A Nyrt. részvényei pedig kizárólag dematerializált (elektronikus) formában létezhetnek.",
  },
  {
    id: "cmp-atruhazas",
    aspect: "Tagsági részesedés átruházása kívülállóra",
    category: "tagsag",
    values: {
      kkt: "TSZ módosításával és minden tag beleegyezésével (új tag átveszi a felelősséget)",
      bt: "TSZ módosításával és minden tag beleegyezésével",
      kft: "Pénzért: teljes törzsbetét befizetése + elővásárlási sor (Tagok -> Kft. -> Kijelölt); hatályos bejelentéssel",
      zrt: "Alapszabályban meghatározott módon korlátozható",
      nyrt: "Szabadon átruházható: nem korlátozható, nem köthető az Rt. beleegyezéséhez",
    },
    quizValues: {
      kkt: "Egyhangú TSZ-módosítás",
      bt: "Egyhangú TSZ-módosítás",
      kft: "Befizetés + elővásárlási jog",
      zrt: "Alapszabály korlátozhatja",
      nyrt: "Szabad (nem korlátozható)",
    },
    trapNote:
      "Kkt./Bt. esetén a többi tag hozzájárulása nélkül kötött adásvétel hatálytalan a társasággal szemben!",
  },
  {
    id: "cmp-kilepes",
    aspect: "Kilépés / rendes felmondás lehetősége",
    category: "tagsag",
    values: {
      kkt: "Igen: rendes felmondás (3 hónap, írásban, indoklás nélkül) + azonnali; 3 hónapon belül pénzbeli elszámolás",
      bt: "Igen: rendes felmondás (3 hónap, írásban, indoklás nélkül) + azonnali; 3 hónapon belül pénzbeli elszámolás",
      kft: "Nincs rendes felmondás/kilépés — csak az üzletrész átruházásával lehet megválni",
      zrt: "Nincs kilépés — csak a részvény eladásával/átruházásával",
      nyrt: "Nincs kilépés — csak a tőzsdei részvény eladásával",
    },
    quizValues: {
      kkt: "Igen (3 hó felmondás)",
      bt: "Igen (3 hó felmondás)",
      kft: "Nincs (csak átruházás)",
      zrt: "Nincs (csak eladás)",
      nyrt: "Nincs (tőzsdei eladás)",
    },
    trapNote:
      "Kft.-ből és Rt.-ből nincs 'kilépési jog' — tőkevédelmi okból csak eladni vagy átruházni lehet a részesedést.",
  },
  {
    id: "cmp-legfobb-szerv",
    aspect: "Legfőbb szerv elnevezése és jellege",
    category: "szervezet",
    values: {
      kkt: "Tagok gyűlése (informális, határozatképesség nem értelmezhető; ¾-es hatáskörelvonás)",
      bt: "Tagok gyűlése (informális, 1 tag = 1 szavazat főszabály, TSZ eltérhet)",
      kft: "Taggyűlés (formális; 1 tagnál nincs; megismételt 3–15 nap; jegyzőkönyv + határozatok könyve)",
      zrt: "Közgyűlés (meghívó 15 nap; megismételt 3–21 nap; levélszavazás is lehetséges)",
      nyrt: "Közgyűlés (honlapon 30 nap; megismételt 10–21 nap; levélszavazás nincs!)",
    },
    quizValues: {
      kkt: "Tagok gyűlése (informális)",
      bt: "Tagok gyűlése (informális)",
      kft: "Taggyűlés (3–15 nap)",
      zrt: "Közgyűlés (15 / 3–21 nap)",
      nyrt: "Közgyűlés (30 / 10–21 nap)",
    },
    trapNote:
      "Zrt. meghívó = 15 nap (megismételt 3–21 nap), Nyrt. = 30 nap (megismételt 10–21 nap), Kft. megismételt = 3–15 nap!",
  },
  {
    id: "cmp-ugyvezetes",
    aspect: "Ügyvezetés / VTV elnevezése és személye",
    category: "szervezet",
    values: {
      kkt: "Ügyvezető — kizárólag tag lehet (főszabály: minden tag, önállóan)",
      bt: "Ügyvezető — csak tag lehet (nem-tag külsős tilos; főszabály: minden tag)",
      kft: "Ügyvezető — egy vagy több személy, lehet tag vagy külső nem-tag is",
      zrt: "Igazgatóság (testületi vezetés / elnök-vezérigazgató) VAGY egyszemélyi vezérigazgató",
      nyrt: "Dualista (Igazgatóság + kötelező FEB) VAGY Monista (Igazgatótanács) + Auditbizottság + Könyvvizsgáló",
    },
    quizValues: {
      kkt: "Ügyvezető (csak tag)",
      bt: "Ügyvezető (csak tag)",
      kft: "Ügyvezető (külső is)",
      zrt: "Igazgatóság / vezérigazgató",
      nyrt: "Dualista vagy Monista",
    },
    trapNote:
      "Kkt.-nél és Bt.-nél a tagsági viszony nélküli külső ügyvezető érvénytelen! Kft.-nél viszont kifejezetten gyakori.",
  },
];

export const clozeQuestions: ClozeQuestion[] = [
  // 6 Original Slide Cloze Questions from 5. ea Szervezet – 2. dia
  {
    id: "clz-01",
    topicId: "gt-alapitas",
    category: "mondat",
    isOriginalSlide: true,
    sentence:
      "Az alakuló társaságok tekintetében a cégbejegyzés előtti időszakot ___ nevezzük.",
    options: [
      "előtársaságnak",
      "kényszertörlési szaknak",
      "csődszakasznak",
      "próbatársaságnak",
    ],
    correctAnswer: "előtársaságnak",
    explanation:
      "5. ea Szervezet – 2. dia: A létesítő okirat ellenjegyzésétől a cégbejegyzésig (vagy az elutasító végzésig) tartó szakaszban a cég előtársaságként ('b.a.' toldattal) létezik.",
  },
  {
    id: "clz-02",
    topicId: "gt-alapitas",
    category: "mondat",
    isOriginalSlide: true,
    sentence:
      "Kiskorú személyek csak ___ felelősségű tagsági jogviszonyt létesíthetnek.",
    options: ["korlátozott", "korlátlan", "egyetemleges", "mögöttes"],
    correctAnswer: "korlátozott",
    explanation:
      "5. ea Szervezet – 2. dia: Kiskorú csak Kft.-tag, Rt.-részvényes vagy Bt.-kültag lehet — Kkt.-tag és Bt.-beltag nem!",
  },
  {
    id: "clz-03",
    topicId: "gt-alapitas",
    category: "mondat",
    isOriginalSlide: true,
    sentence: "A Gt. jegyzett tőkéje ___ állhat.",
    options: [
      "pénzbeli hozzájárulásból és apportból",
      "kizárólag készpénzből",
      "munkavégzésből és hitelkeretből",
      "pótbefizetésből és tartalékból",
    ],
    correctAnswer: "pénzbeli hozzájárulásból és apportból",
    explanation:
      "5. ea Szervezet – 2. dia: Minden tag vagyoni hozzájárulása pénzbeli hozzájárulásból és/vagy nem pénzbeli hozzájárulásból (apportból) áll; a tag személyes közreműködése nem lehet apport.",
  },
  {
    id: "clz-04",
    topicId: "gt-alapitas",
    category: "szam-hatarido",
    isOriginalSlide: true,
    sentence:
      "A cégbejegyzési eljárás időtartama ___ attól függően, hogy a cég létesítő okirata általános vagy szerződésminta.",
    options: [
      "15 munkanap vagy 1 munkanap",
      "30 nap vagy 8 munkanap",
      "60 nap vagy 15 munkanap",
      "8 munkanap vagy 3 óra",
    ],
    correctAnswer: "15 munkanap vagy 1 munkanap",
    explanation:
      "5. ea Szervezet – 2. dia: Általános cégeljárásban 15 munkanap, egyszerűsített (szerződésmintás) cégeljárásban 1 munkanap (hiánypótlás nélkül).",
  },
  {
    id: "clz-05",
    topicId: "gt-alapitas",
    category: "mondat",
    isOriginalSlide: true,
    sentence:
      "Az adóregisztrációs eljárás vizsgálati hatósága és az ellenőrzött személyi kör a társaságban: ___.",
    options: [
      "NAV – VTV és többségi tulajdonos",
      "Cégbíróság – könyvvizsgáló és ügyvéd",
      "Járási hivatal – minden munkavállaló",
      "Törvényszék – kisebbségi kültagok",
    ],
    correctAnswer: "NAV – VTV és többségi tulajdonos",
    explanation:
      "5. ea Szervezet – 2. dia: Az adóregisztrációs eljárás során a NAV megvizsgálja, hogy a VTV és a többségi tulajdonos jelenlegi vagy korábbi cégeinek van-e jelentős adótartozása.",
  },
  {
    id: "clz-06",
    topicId: "gt-szervezet",
    category: "mondat",
    isOriginalSlide: true,
    sentence:
      "Minden Gt.-nél működő két kötelező szerv a(z) ___, valamint lehetőség van felügyelőbizottság és könyvvizsgáló megválasztására.",
    options: [
      "legfőbb szerv és ügyvezető",
      "igazgatótanács és auditbizottság",
      "felügyelőbizottság és cégvezető",
      "közgyűlés és felszámoló",
    ],
    correctAnswer: "legfőbb szerv és ügyvezető",
    explanation:
      "5. ea Szervezet – 2. dia: Minden Gt.-nél működik stratégiai legfőbb szerv (tagok gyűlése / taggyűlés / közgyűlés) és operatív VTV (ügyvezető / Rt.-nél testületi vezetés); a FEB és a könyvvizsgáló alapból opcionális (meghatározott feltételeknél kötelező).",
  },
  // Additional 36 High-Yield Cloze Questions (clz-07 .. clz-42)
  {
    id: "clz-07",
    topicId: "jogalanyok",
    category: "szam-hatarido",
    sentence:
      "A magzat fogamzása időpontjához kapcsolódó (megdönthető) Ptk.-s vélelem szerint a fogamzás a születés napjától visszafelé számított ___ nap.",
    options: ["300.", "270.", "280.", "365."],
    correctAnswer: "300.",
    explanation:
      "Ptk. 2:2. §: a fogamzás vélelmezett időpontja a születéstől visszafelé számított 300. nap; bizonyítható, hogy előbb vagy később történt.",
  },
  {
    id: "clz-08",
    topicId: "jogalanyok",
    category: "szam-hatarido",
    sentence:
      "Eltűnt személy bírósági holtnak nyilvánítására akkor kerülhet sor, ha az eltűnésétől számítva ___ eltelt életben létére utaló adat nélkül.",
    options: ["5 év", "3 év", "10 év", "1 év"],
    correctAnswer: "5 év",
    explanation:
      "2. ea – 4. dia: 5 év elteltével bírósági eljárásban állapítható meg a halál megdönthető vélelme; előkerülés esetén a határozat hatálytalanná válik.",
  },
  {
    id: "clz-09",
    topicId: "jogalanyok",
    category: "szam-hatarido",
    sentence:
      "A cselekvőképességet részlegesen korlátozó gondnokság bírósági felülvizsgálata ___ kötelező.",
    options: ["5 évente", "10 évente", "évente", "2 évente"],
    correctAnswer: "5 évente",
    explanation:
      "2. ea – 8–9. dia: Részlegesen korlátozó gondnokságnál 5 évente kötelező a felülvizsgálat (teljesen kizárónál legfeljebb 10 év, kivéve végleges és visszafordíthatatlan állapot).",
  },
  {
    id: "clz-10",
    topicId: "jogalanyok",
    category: "mondat",
    sentence:
      "Játékszenvedély hatása alatt álló személynek játék céljára adott kölcsön érvényes, de bírói úton nem kikényszeríthető, vagyis ___.",
    options: [
      "naturalis obligatio",
      "semmis szerződés",
      "konstitutív aktus",
      "ex nunc kötelem",
    ],
    correctAnswer: "naturalis obligatio",
    explanation:
      "2. ea – 13. dia: Természetes kötelem (naturalis obligatio): bíróság előtt nem perelhető be, viszont ha az adós önként visszafizeti, utóbb nem követelheti vissza.",
  },
  {
    id: "clz-11",
    topicId: "jogalanyok",
    category: "szam-hatarido",
    sentence:
      "A 18. életév betöltése előtt kiskorú személy nagykorúvá válik a ___ életév betöltését követő, gyámhatósági engedéllyel kötött házasságkötéssel.",
    options: ["16.", "14.", "15.", "17."],
    correctAnswer: "16.",
    explanation:
      "2. ea – 6. dia: 16 éves kor fölött gyámhatósági engedéllyel kötött házassággal a kiskorú nagykorúvá (és teljesen cselekvőképessé) válik.",
  },
  {
    id: "clz-12",
    topicId: "vallalkozok",
    category: "szam-hatarido",
    sentence:
      "Az egyéni vállalkozó tevékenységének bejelentett szünetelése legalább ___, legfeljebb ___ időtartamú lehet.",
    options: [
      "1 hónap – 3 év",
      "3 hónap – 5 év",
      "15 nap – 2 év",
      "6 hónap – 1 év",
    ],
    correctAnswer: "1 hónap – 3 év",
    explanation:
      "4. ea – 8. dia: Az EV szünetelése minimum 1 hónap, maximum 3 év lehet; a 3 év túllépése a tevékenység megszűnését/megtiltását vonja maga után.",
  },
  {
    id: "clz-13",
    topicId: "vallalkozok",
    category: "szam-hatarido",
    sentence:
      "Az egyéni vállalkozó jelenlegi kötelező kamarai hozzájárulása évi ___, amely az előadás szerint 2027-től megszűnik.",
    options: ["5.000 Ft", "10.000 Ft", "25.000 Ft", "50.000 Ft"],
    correctAnswer: "5.000 Ft",
    explanation:
      "4. ea – 6. dia: A kötelező kamarai hozzájárulás 5.000 Ft/év, mely 2027-től kivezetésre kerül.",
  },
  {
    id: "clz-14",
    topicId: "vallalkozok",
    category: "szam-hatarido",
    sentence:
      "Mezőgazdasági őstermelői nyilvántartásba az a természetes személy vehető fel, aki betöltötte a ___ életévét és saját gazdasággal rendelkezik.",
    options: ["16.", "18.", "14.", "21."],
    correctAnswer: "16.",
    explanation:
      "4. ea – 12. dia: Az őstermelői státusz feltétele a 16. életév betöltése, a saját gazdaság (tulajdon vagy bérlet) és a NAK/FELIR-nyilvántartás.",
  },
  {
    id: "clz-15",
    topicId: "vallalkozok",
    category: "szam-hatarido",
    sentence:
      "A mezőgazdasági őstermelő kiegészítő tevékenységből (pl. agroturizmus) származó bevétele nem haladhatja meg az összes bevétel ___ -át.",
    options: ["25%", "50%", "10%", "40%"],
    correctAnswer: "25%",
    explanation:
      "4. ea – 12. és 15. dia: Az őstermelőnél a kiegészítő tevékenység aránya max. 25% lehet (figyelem: a CSMT-nél nincs ez a 25%-os korlát!).",
  },
  {
    id: "clz-16",
    topicId: "vallalkozok",
    category: "mondat",
    sentence:
      "2020. július 1-től az Egyéni Vállalkozók Nyilvántartását a ___ vezeti, míg a hatósági ellenőrzést a megyei kormányhivatal járási hivatala látja el.",
    options: ["NAV", "Cégbíróság", "Agrárkamara", "Magyar Államkincstár"],
    correctAnswer: "NAV",
    explanation:
      "4. ea – 6. dia: A bejelentés elektronikusan (Webes ügysegéd) vagy a NAV ügyfélszolgálatán történik, a nyilvántartást a NAV vezeti.",
  },
  {
    id: "clz-17",
    topicId: "vallalkozok",
    category: "szam-hatarido",
    sentence:
      "Bármely szándékos bűncselekmény miatt kiszabott, ___ meghaladó végrehajtandó szabadságvesztés kizárja az egyéni vállalkozóvá válást.",
    options: ["1 évet", "6 hónapot", "3 évet", "5 évet"],
    correctAnswer: "1 évet",
    explanation:
      "4. ea – 4. dia: Vagyon elleni, gazdasági és közélet tisztasága elleni bűncselekménynél időtartamtól függetlenül bármilyen végrehajtandó szabadságvesztés, egyéb szándékos bűncselekménynél az 1 évet meghaladó szabadságvesztés kizáró ok.",
  },
  {
    id: "clz-18",
    topicId: "gt-alapitas",
    category: "szam-hatarido",
    sentence:
      "Az adóregisztrációs eljárás keretében a NAV ___ belül dönt az adószám megállapításáról vagy megtagadásáról.",
    options: [
      "1–8 munkanapon",
      "15–30 napon",
      "24 órán",
      "60 napon",
    ],
    correctAnswer: "1–8 munkanapon",
    explanation:
      "5. ea Alapítás – 16. dia: A NAV 1–8 munkanap alatt vizsgálja át az adótartozási múltat az egyablakos rendszerben.",
  },
  {
    id: "clz-19",
    topicId: "gt-alapitas",
    category: "szam-hatarido",
    sentence:
      "A NAV 1 évre adófizetési biztosítékot kér, ha a korábbi cég adótartozása ___, és megtagadja az adószámot, ha meghaladja az ___.",
    options: [
      "1–5 millió Ft; 5 millió Ft-ot",
      "500 ezer–3 millió Ft; 3 millió Ft-ot",
      "3–10 millió Ft; 10 millió Ft-ot",
      "1–20 millió Ft; 20 millió Ft-ot",
    ],
    correctAnswer: "1–5 millió Ft; 5 millió Ft-ot",
    explanation:
      "5. ea Alapítás – 16. dia: 1–5M Ft között 1 éves letéti biztosíték kérhető; 5M Ft felett megtagadás van (kimentési kérelemmel védhető ki).",
  },
  {
    id: "clz-20",
    topicId: "gt-alapitas",
    category: "szam-hatarido",
    sentence:
      "Az apportot a tagok értékelik fel (kiv. Nyrt.), és a túlértékelés miatt ___ kártérítési felelősséggel tartoznak a társasággal szemben.",
    options: ["5 évig", "3 évig", "1 évig", "10 évig"],
    correctAnswer: "5 évig",
    explanation:
      "5. ea Alapítás – 12. dia: Túlértékelési tilalom miatt a tagok 5 évig felelnek a társasággal szemben a valós és a felértékelt érték különbözetéért.",
  },
  {
    id: "clz-21",
    topicId: "gt-alapitas",
    category: "szam-hatarido",
    sentence:
      "Egyszerűsített (szerződésmintás) cégeljárás során a Kkt., Bt. és Kft. illetékmentes, míg a Zrt. alapítása ___ illetékkel és ___ közzétételi díjjal jár.",
    options: [
      "100.000 Ft; 5.000 Ft",
      "50.000 Ft; 15.000 Ft",
      "250.000 Ft; 25.000 Ft",
      "0 Ft; 5.000 Ft",
    ],
    correctAnswer: "100.000 Ft; 5.000 Ft",
    explanation:
      "5. ea Alapítás – 15. dia: Egyszerűsített eljárásban a Zrt. az egyetlen kivétel az illetékmentesség alól (100e Ft illeték + 5e Ft közzétételi díj).",
  },
  {
    id: "clz-22",
    topicId: "gt-szervezet",
    category: "szam-hatarido",
    sentence:
      "Határozott időtartamra választott vezető tisztségviselő megbízatása egyszerre legfeljebb ___ szólhat (újraválasztható).",
    options: ["5 évre", "3 évre", "8 évre", "10 évre"],
    correctAnswer: "5 évre",
    explanation:
      "5. ea Szervezet – 12. dia (és 9. ea 2. jogeset!): A VTV határozott időre max. 5 évre (vagy határozatlan időre) választható.",
  },
  {
    id: "clz-23",
    topicId: "gt-szervezet",
    category: "szam-hatarido",
    sentence:
      "A vezető tisztségviselő bármikor lemondhat, de ha a társaság működőképessége megkívánja, a lemondás csak a bejelentéstől számított ___ válik hatályossá.",
    options: ["60. napon", "30. napon", "15. napon", "90. napon"],
    correctAnswer: "60. napon",
    explanation:
      "5. ea Szervezet – 15. dia: Vészkapcsoló-szabály: ha a cégnek nincs más VTV-je, 60 napig még az új VTV megválasztásáig / a határidő leteltéig helyt kell állnia.",
  },
  {
    id: "clz-24",
    topicId: "gt-szervezet",
    category: "szam-hatarido",
    sentence:
      "Kötelező a felügyelőbizottság létrehozása (a tagok 1/3-át a munkavállalók közül választva), ha a teljes munkaidős foglalkoztatottak létszáma meghaladja a ___.",
    options: ["200 főt", "50 főt", "100 főt", "500 főt"],
    correctAnswer: "200 főt",
    explanation:
      "5. ea Szervezet – 23. dia: 200 fő feletti létszámnál kötelező a FEB és érvényesül a munkavállalói participáció (1/3 arány).",
  },
  {
    id: "clz-25",
    topicId: "gt-szervezet",
    category: "szam-hatarido",
    sentence:
      "A Számviteli törvény szerint állandó könyvvizsgáló választása kötelező, ha az éves nettó árbevétel ___ feletti ÉS a foglalkoztatottak száma ___ meghaladja.",
    options: [
      "600 millió Ft; 50 főt",
      "300 millió Ft; 200 főt",
      "1 milliárd Ft; 100 főt",
      "100 millió Ft; 10 főt",
    ],
    correctAnswer: "600 millió Ft; 50 főt",
    explanation:
      "5. ea Szervezet – 24. dia: Nyrt.-nél mindig kötelező, egyébként a 600M Ft árbevétel és 50 fős átlagos létszám felett (plusz köztulajdon esetén).",
  },
  {
    id: "clz-26",
    topicId: "gt-szervezet",
    category: "mondat",
    sentence:
      "Ha a legfőbb szerv az éves rendes ülésen megadja a ___ a VTV részére, vele szemben kártérítési igény nem érvényesíthető (kivéve valótlan/hiányos adat esetén).",
    options: [
      "felmentvényt",
      "elővásárlási jogot",
      "cégvezetést",
      "moratóriumot",
    ],
    correctAnswer: "felmentvényt",
    explanation:
      "5. ea Szervezet – 18. dia: A felmentvény az előző üzleti év ügyvezetésének megfelelőségét igazolja.",
  },
  {
    id: "clz-27",
    topicId: "kkt-bt",
    category: "szam-hatarido",
    sentence:
      "A Kkt.-ből kilépő tag (és a Bt.-ből kilépő beltag) a tagsági viszony megszűnése előtti társasági tartozásokért a kilépéstől számított ___ felel a hitelezőkkel szemben.",
    options: ["5 évig", "3 évig", "1 évig", "6 hónapig"],
    correctAnswer: "5 évig",
    explanation:
      "9. ea – 4. dia: A kilépő korlátlanul felelős tag 5 évig továbbra is felel a tagsága idején keletkezett tartozásokért (kivéve ha részesedését átruházta!).",
  },
  {
    id: "clz-28",
    topicId: "kkt-bt",
    category: "szam-hatarido",
    sentence:
      "Kkt. vagy Bt. tagja ___ felmondási idővel, írásban, indoklás nélkül rendes felmondással megszüntetheti tagságát, és vele ___ belül pénzben kell elszámolni.",
    options: [
      "3 hónapos; 3 hónapon",
      "60 napos; 30 napon",
      "6 hónapos; 1 éven",
      "1 hónapos; 6 hónapon",
    ],
    correctAnswer: "3 hónapos; 3 hónapon",
    explanation:
      "9. ea – 12–13. dia: Mind a rendes felmondási idő, mind a pénzbeli elszámolási határidő 3 hónap.",
  },
  {
    id: "clz-29",
    topicId: "kkt-bt",
    category: "szam-hatarido",
    sentence:
      "Ha a Bt. valamennyi beltagja vagy valamennyi kültagja kiesik, ___ áll rendelkezésre új tag bejelentésére vagy Kkt.-vá alakulásra.",
    options: ["6 hónap", "3 hónap", "60 nap", "1 év"],
    correctAnswer: "6 hónap",
    explanation:
      "9. ea – 15. dia: A 6 hónapos türelmi idő alatt a kültagok felelőssége a beltagéval azonos (korlátlan); eredménytelen eltelte után törvényességi felügyelet és megszűnés következik.",
  },
  {
    id: "clz-30",
    topicId: "kkt-bt",
    category: "szotobbseg",
    sentence:
      "Kkt. és Bt. esetén a tagok gyűlése az ügyvezetés hatáskörébe tartozó bármely kérdésben dönthet (hatáskörelvonás) a szavazatok ___ szótöbbségével.",
    options: ["¾-es", "egyszerű (50%+1)", "egyhangú", "2/3-os"],
    correctAnswer: "¾-es",
    explanation:
      "9. ea – 10. dia: Szemben a Kft./Rt. merevebb hatásköri elhatárolásával, Kkt.-nél és Bt.-nél a tagok gyűlése ¾-es szótöbbséggel elvonhat ügyeket az ügyvezetőtől.",
  },
  {
    id: "clz-31",
    topicId: "kkt-bt",
    category: "szotobbseg",
    sentence:
      "Kkt. és Bt. társasági szerződésének módosításához, átalakulásához és jogutód nélküli megszűnéséhez ___ határozat szükséges.",
    options: ["egyhangú", "¾-es", "egyszerű többségi", "50%-os"],
    correctAnswer: "egyhangú",
    explanation:
      "9. ea – 10. dia: A személyegyesítő bizalmi jelleg miatt a TSZ módosításához (így tagcseréhez is), átalakuláshoz és megszűnéshez valamennyi tag egyhangú döntése kell.",
  },
  {
    id: "clz-32",
    topicId: "kft-rt",
    category: "szam-hatarido",
    sentence:
      "Kft. törzstőkéje legalább ___, az egyes törzsbetétek mértéke pedig legalább ___ kell legyen.",
    options: [
      "3.000.000 Ft; 100.000 Ft",
      "5.000.000 Ft; 100.000 Ft",
      "3.000.000 Ft; 500.000 Ft",
      "1.000.000 Ft; 50.000 Ft",
    ],
    correctAnswer: "3.000.000 Ft; 100.000 Ft",
    explanation:
      "10. ea – 5. dia: A Kft. törzstőke-minimuma 3M Ft, törzsbetét-minimuma 100e Ft (2022-től egy tagnak több törzsbetétje is lehet).",
  },
  {
    id: "clz-33",
    topicId: "kft-rt",
    category: "szam-hatarido",
    sentence:
      "Kft. alapításakor (2022-től) a pénzbeli törzsbetét befizetése elhalasztható, de a ___ készült beszámoló elfogadásától számított 3 hónapon belül fel kell tőkésíteni.",
    options: [
      "2. teljes üzleti évről",
      "1. csonka üzleti évről",
      "3. teljes üzleti évről",
      "5. üzleti évről",
    ],
    correctAnswer: "2. teljes üzleti évről",
    explanation:
      "10. ea – 6. dia: Amíg nincs feltőkésítve, tilos osztalékot fizetni és a tag felel a nem teljesített összeg erejéig; határidő: 2. teljes üzleti évi beszámoló elfogadása + 3 hónap.",
  },
  {
    id: "clz-34",
    topicId: "kft-rt",
    category: "szam-hatarido",
    sentence:
      "Zártkörűen működő részvénytársaság (Zrt.) alaptőkéje minimum ___, míg a tőzsdei Nyrt. alaptőkéje minimum ___.",
    options: [
      "5 millió Ft; 20 millió Ft",
      "3 millió Ft; 20 millió Ft",
      "5 millió Ft; 50 millió Ft",
      "10 millió Ft; 100 millió Ft",
    ],
    correctAnswer: "5 millió Ft; 20 millió Ft",
    explanation:
      "11. ea – 3. dia: Zrt. alaptőke min. 5M Ft, Nyrt. alaptőke min. 20M Ft.",
  },
  {
    id: "clz-35",
    topicId: "kft-rt",
    category: "szam-hatarido",
    sentence:
      "Rt. alapításakor a pénzbeli hozzájárulás legalább ___-át azonnal be kell fizetni (a fennmaradó részt 1 éven belül), míg a Kft. megismételt taggyűlését ___ belül kell megtartani.",
    options: [
      "25%; 3–15 napon",
      "50%; 10–21 napon",
      "10%; 30 napon",
      "100%; 3–21 napon",
    ],
    correctAnswer: "25%; 3–15 napon",
    explanation:
      "11. ea – 4. dia & 10. ea – 12. dia: Rt.-nél alapításkor a készpénz min. 25%-a kötelező (többi 1 év); Kft. megismételt taggyűlése diszpozitív főszabályként 3–15 napon belül van.",
  },
  {
    id: "clz-36",
    topicId: "kft-rt",
    category: "szam-hatarido",
    sentence:
      "A Zrt. közgyűlését a meghívóval legalább ___ korábban, a Nyrt. közgyűlését pedig az Rt. honlapján ___ korábban kell összehívni.",
    options: [
      "15 nappal; 30 nappal",
      "8 nappal; 15 nappal",
      "30 nappal; 60 nappal",
      "3 nappal; 21 nappal",
    ],
    correctAnswer: "15 nappal; 30 nappal",
    explanation:
      "11. ea – 17–18. dia: Zrt. meghívó = 15 nap (megismételt 3–21 nap); Nyrt. = 30 nap a honlapon (megismételt 10–21 nap).",
  },
  {
    id: "clz-37",
    topicId: "kft-rt",
    category: "mondat",
    sentence:
      "Kft.-ben a veszteségek pótlására szolgáló, törzstőkébe be nem számító kötelezettség a ___, míg a tag személyes munkavégzése a mellékszolgáltatás.",
    options: [
      "pótbefizetés",
      "törzsbetét-emelés",
      "apport-kiegészítés",
      "osztalékelőleg",
    ],
    correctAnswer: "pótbefizetés",
    explanation:
      "10. ea – 11. és 17. dia: Pótbefizetésből NEM lehet törzstőkét emelni, kizárólag veszteség pótlására rendelhető el (ha a TSZ lehetővé teszi és meghatározza felső határát).",
  },
  {
    id: "clz-38",
    topicId: "megszunes",
    category: "szam-hatarido",
    sentence:
      "Kényszerátalakulás: ha a számviteli beszámoló szerinti saját tőke ___ nem éri el a jegyzett tőke minimumát, ___ belül dönteni kell átalakulásról vagy megszűnésről (vagy 3 hónapon belül új tőkéről).",
    options: [
      "2 egymást követő évben; 60 napon",
      "1 évben; 30 napon",
      "3 egymást követő évben; 90 napon",
      "2 egymást követő évben; 15 napon",
    ],
    correctAnswer: "2 egymást követő évben; 60 napon",
    explanation:
      "12. ea – 7. dia: A 2 egymást követő veszteséges év után 3 hónap a tőkepótlásra, vagy 60 nap a kötelező átalakulásról/egyesülésről/megszűnésről szóló döntésre.",
  },
  {
    id: "clz-39",
    topicId: "megszunes",
    category: "szotobbseg",
    sentence:
      "Fizetőképes cég végelszámolásáról a legfőbb szerv ___ határozatával dönt, és a cégnevet a 'v.a.' toldattal kell kiegészíteni.",
    options: [
      "¾-es szótöbbségű",
      "egyszerű többségi",
      "egyhangú",
      "50%-os",
    ],
    correctAnswer: "¾-es szótöbbségű",
    explanation:
      "12. ea – 10. dia: Végelszámoláshoz a legfőbb szerv ¾-es szótöbbsége szükséges, és a végelszámoló átveszi a VTV jogait.",
  },
  {
    id: "clz-40",
    topicId: "megszunes",
    category: "szam-hatarido",
    sentence:
      "A felszámolási eljárásban a hitelezők a közzétételtől számított ___ belül jelenthetik be követelésüket a felszámolónak; a jogvesztő határidő pedig ___.",
    options: [
      "40 napon; 180 nap",
      "30 napon; 90 nap",
      "60 napon; 3 év",
      "15 napon; 1 év",
    ],
    correctAnswer: "40 napon; 180 nap",
    explanation:
      "12. ea – 17. dia: 40 napon belül rendes bejelentés, 40–180 nap között késedelmesen még pótolható, 180 napon túl viszont jogvesztő!",
  },
  {
    id: "clz-41",
    topicId: "megszunes",
    category: "szam-hatarido",
    sentence:
      "Kényszertörlési eljárásban a cégbíróság ___ határidővel hívja fel a hitelezőket; sikertelen végelszámolás pedig akkor vezet ide, ha ___ belül nem fejeződött be.",
    options: [
      "60 napos; 3 éven",
      "40 napos; 5 éven",
      "30 napos; 1 éven",
      "15 napos; 2 éven",
    ],
    correctAnswer: "60 napos; 3 éven",
    explanation:
      "12. ea – 11–12. dia: A cégbírósági felhívás 60 napos; a 3 éven belül be nem fejezett végelszámolás kényszertörlést eredményez.",
  },
  {
    id: "clz-42",
    topicId: "megszunes",
    category: "szam-hatarido",
    sentence:
      "A cég jogutód nélküli törlése után a hitelezők a taggal (vagy wrongful trading miatt a VTV-vel) szembeni igényüket a törléstől számított ___ határidőn belül érvényesíthetik.",
    options: ["5 éves", "1 éves", "3 éves", "180 napos"],
    correctAnswer: "5 éves",
    explanation:
      "12. ea – 19. dia: A törléstől számított 5 éves határidőn belül érvényesíthető (korlátozott tagnál a felosztott vagyonmaradvány erejéig, korlátlannál korlátlanul).",
  },
];

export const orderingChallenges: OrderingChallenge[] = [
  {
    id: "ord-felszamolasi-sorrend",
    topicId: "megszunes",
    title: "Felszámolási eljárás 7 lépcsős hitelezői kielégítési sorrendje",
    instruction:
      "Rakd pontos sorrendbe a 12. előadás 18. diája szerint, milyen sorrendben elégíti ki a felszámoló a hitelezőket az adós vagyonából!",
    itemsInCorrectOrder: [
      {
        id: "fs-1",
        label: "1. Felszámolási költségek",
        detail: "Pl. felszámoló díja, valamint a munkabér és végkielégítés.",
      },
      {
        id: "fs-2",
        label: "2. Tartásdíj, életjáradék, kártérítési járadék",
        detail: "Személyhez fűződő létfenntartási járadékkövetelések.",
      },
      {
        id: "fs-3",
        label: "3. Magánszemély nem gazdasági jellegű követelése",
        detail: "Fogyasztói követelések (pl. magánszemély hibás teljesítés miatti kára).",
      },
      {
        id: "fs-4",
        label: "4. Adók, járulékok (közterhek)",
        detail: "Állami és önkormányzati adó-, járulék- és vámtartozások.",
      },
      {
        id: "fs-5",
        label: "5. Egyéb követelések",
        detail: "Beszállítók, üzleti partnerek, hitelező vállalkozások tőkekövetelései.",
      },
      {
        id: "fs-6",
        label: "6. Kamat, pótlék, bírság",
        detail: "Késedelmi kamatok, adópótlékok és hatósági bírságok.",
      },
      {
        id: "fs-7",
        label: "7. VTV, vezető állású munkavállaló, többségi tag és közeli hozzátartozója",
        detail: "A céghez kötődő bennfentesek és tulajdonosok (pl. tagi kölcsön) követelése.",
      },
    ],
    explanation:
      "ZH-klasszikus! A 3. helyen álló magánszemélyi nem-gazdasági követelés még a 4. helyen álló adókat/közterheket is megelőzi, a tagi/VTV-követelések (pl. tagi kölcsön) pedig a legutolsó, 7. helyre szorulnak.",
  },
  {
    id: "ord-kft-elovasarlas",
    topicId: "kft-rt",
    title: "Kft. üzletrész kívülállóra eladásának sorrendje és előfeltétele",
    instruction:
      "10. előadás 9. dia: rendezd sorba a lépéseket a kötelező előfeltételtől az elővásárlásra jogosultak pontos sorrendjén át a hatályosulásig!",
    itemsInCorrectOrder: [
      {
        id: "kft-e1",
        label: "Előfeltétel: A törzsbetét teljes befizetése",
        detail: "Amíg nincs 100%-ban teljesítve, kívülállóra pénzért nem adható el.",
      },
      {
        id: "kft-e2",
        label: "1. elővásárlási hely: A Kft. többi tagja",
        detail: "Elsőként a meglévő tagok vásárolhatják meg az üzletrészt.",
      },
      {
        id: "kft-e3",
        label: "2. elővásárlási hely: Maga a Kft.",
        detail: "Ha a tagok nem élnek vele, a Kft. saját üzletrészként megszerezheti (max. 1 évig).",
      },
      {
        id: "kft-e4",
        label: "3. elővásárlási hely: A taggyűlés által kijelölt személy",
        detail: "Ha sem a tagok, sem a Kft. nem vásárol, a taggyűlés jelölhet ki vevőt.",
      },
      {
        id: "kft-e5",
        label: "Végső lépés: Kívülálló vevő és bejelentés a Kft.-nek",
        detail: "Írásbeli szerződés; az új tag a Kft.-nek való bejelentéstől gyakorolja tagsági jogait.",
      },
    ],
    explanation:
      "Tagok közötti átruházás szabad, de kívülállóra történő pénzbeli eladáskor a törzsbetét teljes befizetése után szigorúan a Tagok -> Kft. -> Taggyűlés által kijelölt személy sorrendet kell tartani!",
  },
  {
    id: "ord-atalakulasi-eljaras",
    topicId: "megszunes",
    title: "Átalakulási (egyesülési, szétválási) eljárás törvényi menete",
    instruction:
      "12. előadás 5. dia: állítsd időrendbe a jogutódlási eljárás négy fő törvényi szakaszát!",
    itemsInCorrectOrder: [
      {
        id: "at-1",
        label: "1. Legfőbb szerv első döntése",
        detail: "Átalakulási szándék elhatározása és a részt vevő tagok körének felmérése.",
      },
      {
        id: "at-2",
        label: "2. Legfőbb szerv második döntése",
        detail: "Tervezetek elfogadása: átalakulási terv, jogutód létesítő okirata, vagyonmérleg és vagyonleltár.",
      },
      {
        id: "at-3",
        label: "3. Közzététel a Cégközlönyben",
        detail: "Hitelezői felhívás megjelentetése; a hitelezők megfelelő biztosítékot követelhetnek.",
      },
      {
        id: "at-4",
        label: "4. Cégbírósági határozat",
        detail: "A jogelőd cég törlése a cégjegyzékből és a jogutód társaság bejegyzése.",
      },
    ],
    explanation:
      "Kétlépcsős taggyűlési/közgyűlési döntéshozatal után hitelezővédelmi közzététel következik a Cégközlönyben, és csak ezt követően dönt a cégbíróság a törlésről és bejegyzésről.",
  },
  {
    id: "ord-tarsasagalapitas",
    topicId: "gt-alapitas",
    title: "Társaságalapítás folyamata az okirattól a bejegyzésig",
    instruction:
      "5. előadás 14–16. dia: rendezd helyes sorrendbe a cégalapítás fázisait az előtársaság létrejöttétől az ex nunc bejegyzésig!",
    itemsInCorrectOrder: [
      {
        id: "al-1",
        label: "1. Létesítő okirat ellenjegyzése (Előtársaság 'b.a.' létrejötte)",
        detail: "Ügyvédi vagy közjegyzői ellenjegyzés, aláírási címpéldány/minta; üzletszerű tevékenység még NEM végezhető!",
      },
      {
        id: "al-2",
        label: "2. Tanúsítvány kiállítása egyablakos rendszerben",
        detail: "Megkapja a cégjegyzékszámot, adószámot és KSH-számot — innentől végezhet gazdasági tevékenységet.",
      },
      {
        id: "al-3",
        label: "3. NAV adóregisztrációs vizsgálat (1–8 munkanap)",
        detail: "VTV és többségi tulajdonos adómúltjának ellenőrzése (1–5M biztosíték / 5M felett megtagadás).",
      },
      {
        id: "al-4",
        label: "4. Cégbírósági bejegyző végzés (1 vagy 15 munkanap)",
        detail: "Egyszerűsített eljárásban 1, általánosban 15 munkanap; a társaság ex nunc hatállyal jön létre.",
      },
    ],
    explanation:
      "Kiemelt ZH-csapda: az előtársaság ('b.a.') már az ellenjegyzéssel létrejön, de üzletszerű gazdasági tevékenységet csak a tanúsítvány (adószám és cégjegyzékszám) kiállítása után folytathat!",
  },
];

export const examQuestions: ExamQuestion[] = [
  // 1. JOGALANYOK (e01 - e07)
  {
    id: "exm-01",
    topicId: "jogalanyok",
    difficulty: "alap",
    question:
      "Melyik állítás írja le pontosan a természetes személy jogképességét és cselekvőképességét a Ptk. szerint?",
    options: [
      "Minden cselekvőképes ember jogképes, de nem minden jogképes ember cselekvőképes.",
      "Minden jogképes ember egyben korlátozás nélkül cselekvőképes is.",
      "A jogképesség 14 éves kortól, a cselekvőképesség 18 éves kortól illeti meg az embert.",
      "A természetes személy jogképességéről szerződésben részlegesen lemondhat.",
    ],
    correctIndex: 0,
    explanation:
      "2. ea – 3. és 5. dia: A jogképesség általános, egyenlő és feltétlen (lemondani sem lehet róla), míg a cselekvőképesség életkortól és belátási képességtől függ.",
  },
  {
    id: "exm-02",
    topicId: "jogalanyok",
    difficulty: "csapdas",
    question:
      "Hogyan alakul a magzat jogképessége a magyar polgári jogban, és mi a fogamzás vélelmezett időpontja?",
    options: [
      "Az ember a fogamzásától feltételesen jogképes, ha élve születik; a fogamzás vélelmezett időpontja a születéstől visszafelé számított 300. nap.",
      "A magzat csak a szülés (tolófájások) megindulásától jogképes, halva születés esetén pedig örökölhet.",
      "A magzat feltétlenül jogképes a fogamzás pillanatától, amely a születéstől visszafelé számított 270. nap.",
      "A magzat jogképessége a születési anyakönyvi kivonat kiállításával, ex nunc hatállyal kezdődik.",
    ],
    correctIndex: 0,
    explanation:
      "2. ea – 3. dia: A szülés megindulása a büntetőjogi életkezdet; a Ptk. szerint az ember a fogamzásától kezdve jogképes, ha élve születik (300. nap megdönthető vélelem).",
  },
  {
    id: "exm-03",
    topicId: "jogalanyok",
    difficulty: "csapdas",
    question:
      "Melyik ok alapozhat meg cselekvőképességet TELJESEN KIZÁRÓ gondnokságot a Ptk. szerint?",
    options: [
      "Tartósan teljes mértékben hiányzó belátási képesség kizárólag pszichés állapot vagy szellemi fogyatkozás miatt.",
      "Súlyos alkoholizmus vagy játékszenvedély (szenvedélybetegség) önmagában.",
      "14 év alatti kiskorúság bírósági peres eljárás útján.",
      "Bármilyen átmeneti bódult állapot vagy súlyos ittasság.",
    ],
    correctIndex: 0,
    explanation:
      "2. ea – 8–9. dia: Klasszikus ZH-csapda! Szenvedélybetegség önmagában csak cselekvőképességet *részlegesen korlátozó* gondnokságot alapozhat meg, teljesen kizárót nem!",
  },
  {
    id: "exm-04",
    topicId: "jogalanyok",
    difficulty: "csapdas",
    question:
      "Melyik állítás IGAZ a halálhoz, a holtnak nyilvánításhoz és az eutanáziához kapcsolódóan Magyarországon?",
    options: [
      "Eltűnés után 5 évvel kérhető a holtnak nyilvánítás; előkerülés esetén a határozat hatálytalan; Magyarországon csak a passzív eutanázia legális.",
      "Holtnak nyilvánítás 3 év eltűnés után kérhető; az aktív eutanázia közjegyzői okirattal megengedett.",
      "Ha a holtnak nyilvánított előkerül, az új házasság ellenére vagyona automatikusan elveszik.",
      "A cselekvőképesség és a jogképesség kizárólag halotti anyakönyvi kivonattal szűnhet meg.",
    ],
    correctIndex: 0,
    explanation:
      "2. ea – 4. dia: 5 év az eltűnés határideje (megdönthető vélelem), az aktív eutanázia Magyarországon tilos, csak a passzív eutanázia engedélyezett szigorú alaki feltételekkel.",
  },
  {
    id: "exm-05",
    topicId: "jogalanyok",
    difficulty: "csapdas",
    question:
      "Egy kaszinóban játék céljából adott kölcsönt a játékszenvedélye hatása alatt álló fél önként visszafizeti. Milyen joghatása van az ügyletnek?",
    options: [
      "A kölcsön érvényes, de naturalis obligatio: bíróságon nem követelhető ki, viszont ha önként visszafizette, nem követelheti vissza.",
      "A kölcsönszerződés semmis, ezért a kaszinó vagy a hitelező köteles visszafizetni a pénzt.",
      "A bíróság végrehajtással is kikényszerítheti a visszafizetést, mert a nagykorú teljesen cselekvőképes.",
      "Csak gyámhatósági utólagos jóváhagyással válik érvényessé.",
    ],
    correctIndex: 0,
    explanation:
      "2. ea – 13. dia: A játék céljára adott kölcsön tipikus naturalis obligatio (természetes kötelem).",
  },
  {
    id: "exm-06",
    topicId: "jogalanyok",
    difficulty: "alap",
    question:
      "Melyik szerv veszi nyilvántartásba a civil szervezeteket (egyesület, alapítvány) és a költségvetési szerveket, és milyen hatályú a nyilvántartásba vétel?",
    options: [
      "Egyesület/alapítvány: törvényszék; költségvetési szerv: MÁK; a bejegyzés konstitutív és ex nunc (jövőre néző) hatályú.",
      "Mindkettőt a cégbíróság jegyzi be, deklaratív és ex tunc (visszamenőleges) hatállyal.",
      "Egyesületet a NAV, alapítványt a járási hivatal jegyez be konstitutív hatállyal.",
      "Mindhárom típust (cég, alapítvány, költségvetési szerv) a cégbíróság tartja nyilván.",
    ],
    correctIndex: 0,
    explanation:
      "2. ea – 15. dia: Cégek -> cégbíróság; egyesület/alapítvány -> törvényszék; költségvetési szervek -> Magyar Államkincstár (MÁK). A nyilvántartásba vétel konstitutív és ex nunc hatályú.",
  },
  {
    id: "exm-07",
    topicId: "jogalanyok",
    difficulty: "alap",
    question:
      "Hogyan viszonyul a társasági jog a közjog–magánjog és a kógens–diszpozitív felosztáshoz?",
    options: [
      "A társasági jog magánjogi terület (mellérendelt jogalanyok), de keverten tartalmaz diszpozitív szabályokat és hitelezővédelmi/formakényszeri kógens szabályokat.",
      "A társasági jog kizárólag közjogi, mert a cégbíróság állami szervként jegyzi be a cégeket.",
      "Minden magánjogi norma — így a Kft. törzstőkéje és a cégbejegyzés is — korlátlanul diszpozitív.",
      "A közjog főszabály szerint diszpozitív, míg a magánjog főszabály szerint kógens.",
    ],
    correctIndex: 0,
    explanation:
      "1–2. ea alapok: A közjog hierarchikus és kógens, a magánjog mellérendelt és főszabályként diszpozitív — a társasági jogban azonban a cégforma, tőkeminimum és nyilvántartás miatt jelentős kógens réteg is van.",
  },

  // 2. VÁLLALKOZÓK (e08 - e13)
  {
    id: "exm-08",
    topicId: "vallalkozok",
    difficulty: "alap",
    question:
      "Mi a különbség a szűkebb (Evectv.) és a tágabb (Szja tv.) egyéni vállalkozói kategória között?",
    options: [
      "Az Evectv. alá a nyilvántartásban szereplő EV tartozik; az Szja tv. adózási szempontból ide sorolja az egyéni ügyvédet, közjegyzőt, állatorvost, szabadalmi ügyvivőt és bírósági végrehajtót is.",
      "Az Evectv. alá a mezőgazdasági őstermelő is tartozik, míg az Szja tv. csak a cégekre terjed ki.",
      "Az egyéni ügyvéd és közjegyző külön jogi személyként a Kft.-k adózása alá tartozik.",
      "A két kategória teljesen azonos, csupán az adószámos magánszemélyt különböztetik meg.",
    ],
    correctIndex: 0,
    explanation:
      "4. ea – 3. dia: A klasszikus kamarai szabadfoglalkozások (ügyvéd, közjegyző, állatorvos, szabadalmi ügyvivő, végrehajtó) adózásilag EV-nek számítanak, de jogállásukra külön törvény vonatkozik.",
  },
  {
    id: "exm-09",
    topicId: "vallalkozok",
    difficulty: "csapdas",
    question:
      "Melyik állítás IGAZ az egyéni vállalkozói jogviszony kizáró okaira és a felelősséghalmozódásra?",
    options: [
      "Egy természetes személynek egyszerre csak 1 EV-jogviszonya lehet; vagyoni/gazdasági/közélet tisztasága elleni bűncselekménynél bármilyen végrehajtandó szabadságvesztés, egyéb szándékosnál >1 év zár ki.",
      "Egy természetes személy egyszerre legfeljebb 2 különböző főtevékenységre alapíthat egyéni vállalkozást.",
      "A cselekvőképtelen személy szülői hozzájárulással alapíthat egyéni vállalkozást.",
      "Csak a 3 évet meghaladó szabadságvesztés minősül büntetőjogi kizáró oknak az Evectv. szerint.",
    ],
    correctIndex: 0,
    explanation:
      "4. ea – 4. dia: Az EV feltétele a teljes cselekvőképesség, nincs felelősséghalmozódás (max. 1 EV, és nem lehet mellette Kkt.-tag vagy Bt.-beltag!), és a két büntetőjogi kategória szigorúan kizáró ok.",
  },
  {
    id: "exm-10",
    topicId: "vallalkozok",
    difficulty: "alap",
    question:
      "Mikor szűnik meg az egyéni vállalkozói tevékenységre való jogosultság JOGUTÓDLÁSSAL, illetve mi történik az EV halálakor?",
    options: [
      "Ha egyéni céget vagy egyszemélyes Kft.-t alapít (jogutódlás); az EV halála napján megszűnik, de özvegye vagy örököse folyamatos tevékenységként tovább folytathatja.",
      "Az EV soha nem alakulhat át jogutódlással Kft.-vé; halálakor a tevékenységet kötelező végelszámolni.",
      "Csak Bt.-t alapítva szűnhet meg jogutódlással; cselekvőképesség elvesztésekor azonnal és visszafordíthatatlanul törlik.",
      "A szünetelés 1 év elteltével automatikusan jogutódlással Kft.-vé alakítja az EV-t.",
    ],
    correctIndex: 0,
    explanation:
      "4. ea – 9. dia: 2019 óta egyszemélyes Kft.-t vagy egyéni céget is alapíthat jogutódlással; halál esetén özvegy/örökös, cselekvőképesség elvesztésekor törvényes képviselő folytathatja.",
  },
  {
    id: "exm-11",
    topicId: "vallalkozok",
    difficulty: "csapdas",
    question:
      "Mi változott meg 2021-től a mezőgazdasági őstermelői szabályozásban a 2020. évi CXXIII. törvény nyomán?",
    options: [
      "Megszűnt az őstermelői igazolvány, az évenkénti értékesítési betétlap és a kistermelői kategória; az őstermelő kiegészítő tevékenységet is végezhet az összes bevétel max. 25%-áig.",
      "Bevezették a kötelező évenkénti betétlap-érvényesítést és az őstermelői alsó korhatárt 18 évre emelték.",
      "Az őstermelő 2021-től korlátlanul (100%-ban) végezhet falusi turizmust főtevékenységként.",
      "Az Agrárkamara helyett a cégbíróság vezeti az őstermelői nyilvántartást.",
    ],
    correctIndex: 0,
    explanation:
      "4. ea – 12. dia: A NAK a FELIR-rel összekapcsolt elektronikus nyilvántartást vezet; a kiegészítő tevékenység max. 25%-os bevételig folytatható.",
  },
  {
    id: "exm-12",
    topicId: "vallalkozok",
    difficulty: "csapdas",
    question:
      "Melyik állítás különbözteti meg helyesen az ŐCSG-t és a CSMT-t?",
    options: [
      "Az ŐCSG szerződéses termelési közösség (1 őstermelő csak 1 ŐCSG-ben lehet); a CSMT előzetesen alapított jogi személy (Gt., szövetkezet), amelyben nincs 25%-os kiegészítő bevételi korlát, de jogi személy nem lehet tagja.",
      "Mindkettő jogi személy, amelyeket a cégbíróság jegyez be, és egy Kft. is lehet a CSMT tagja.",
      "Az ŐCSG-nek kizárólag jogi személy tagjai lehetnek, míg a CSMT egyéni vállalkozói forma.",
      "A CSMT-nél szigorúbb, 10%-os kiegészítő tevékenységi korlát érvényesül.",
    ],
    correctIndex: 0,
    explanation:
      "4. ea – 13. és 15. dia: A CSMT már cégként (jogi személyként) működik, kizárólag min. 2 hozzátartozói láncolatban álló természetes személy taggal.",
  },
  {
    id: "exm-13",
    topicId: "vallalkozok",
    difficulty: "alap",
    question:
      "Milyen tevékenységekre használható az adószámos magánszemély forma, és mi jellemzi a jogi hátterét?",
    options: [
      "Nem üzletszerű, alkalmi adóköteles tevékenységre (pl. alkalmi fordítás, oktatás, művészeti megbízás) vállalkozás alapítása nélkül; jogilag rendezetlen, tipikus adózása pl. az ekho.",
      "Kizárólag üzletszerű kiskereskedelmi boltok üzemeltetésére szolgáló cégforma.",
      "Az Evectv. külön fejezete szabályozza, és 3.000.000 Ft jegyzett tőkét igényel.",
      "Csak munkanélküliek választhatják, főállás mellett tilos alkalmazni.",
    ],
    correctIndex: 0,
    explanation:
      "4. ea – 16. dia: Tipikus esete a főállás mellett végzett alkalomszerű szellemi, oktatói vagy művészeti tevékenység (ha rendszeressé és üzletszerűvé válik, már EV kell!).",
  },

  // 3. GT. ALAPÍTÁSA (e14 - e19)
  {
    id: "exm-14",
    topicId: "gt-alapitas",
    difficulty: "alap",
    question:
      "Melyik szervezet minősül CÉGNEK, de NEM gazdasági társaságnak az 5. előadás alapján?",
    options: [
      "Szövetkezet, egyéni cég, egyesülés, erdőbirtokossági társulat, közjegyzői iroda.",
      "Közkereseti társaság és betéti társaság.",
      "Egyesület és alapítvány.",
      "Zártkörűen működő részvénytársaság.",
    ],
    correctIndex: 0,
    explanation:
      "5. ea Alapítás – 3. dia: A 'cég' gyűjtőfogalom, amelybe a 4 gazdasági társaságon (Kkt., Bt., Kft., Rt.) túl az egyéb cégformák (szövetkezet, egyéni cég stb.) is beletartoznak; az egyesület és alapítvány pedig törvényszéki civilszervezet.",
  },
  {
    id: "exm-15",
    topicId: "gt-alapitas",
    difficulty: "csapdas",
    question:
      "Mikor kezdhet üzletszerű gazdasági tevékenységet az előtársaság ('b.a.'), és mi történik, ha a cégbíróság elutasítja a bejegyzést?",
    options: [
      "Csak a tanúsítvány (cégjegyzékszám, adószám) kiállítását követően végezhet tevékenységet; elutasítás esetén azonnal meg kell szüntetni a működést, Kft./Rt.-nél pedig a VTV objektíven felel a fedezetlen tartozásokért.",
      "Már a társasági szerződés ügyvédi ellenjegyzése napján megkezdheti a tevékenységet; elutasításkor a kötelezettségek automatikusan megszűnnek.",
      "Csak a jogerős bejegyző végzés kézhezvétele után köthet szerződést, előtársaságként semmit nem tehet.",
      "Elutasítás esetén Kft.-nél is a tagok korlátlan és egyetemleges felelőssége áll be a VTV helyett.",
    ],
    correctIndex: 0,
    explanation:
      "5. ea Alapítás – 15. és 17. dia: Két szakasza van az előtársaságnak! Elutasításkor Kkt./Bt.-nél a korlátlan tagok, Kft./Rt.-nél a VTV objektív, kimentés nélküli magánvagyoni felelőssége lép be.",
  },
  {
    id: "exm-16",
    topicId: "gt-alapitas",
    difficulty: "csapdas",
    question:
      "Melyik vagyoni érték adható be érvényesen APPORTKÉNT egy gazdasági társaság alapításakor?",
    options: [
      "Bármilyen forgalomképes, vagyoni értékkel bíró dolog, vagyoni értékű jog (pl. szoftverlicenc) vagy elismert követelés — a tag személyes munkavégzése azonban tilos.",
      "Kizárólag ingatlan és gépjármű; szellemi alkotás vagy követelés nem apportálható.",
      "A tag személyes munkavégzése, szakmai tudása és kapcsolatrendszere 50.000 Ft értékre becsülve.",
      "Csak könyvvizsgáló által előzetesen igazolt árukészlet minden társasági formánál.",
    ],
    correctIndex: 0,
    explanation:
      "5. ea Alapítás – 12. és 18. dia: A Karikás Szem Bt. feladatában pont az volt az egyik súlyos hiba, hogy az apportot az egyik tag személyes közreműködése jelentette!",
  },
  {
    id: "exm-17",
    topicId: "gt-alapitas",
    difficulty: "csapdas",
    question:
      "A Karikás Szem Bt. szerződésében (5. ea 18. dia) ez szerepel: 'A társaság képviselete: kizárólag a két cégvezető rendelkezik képviseleti joggal.' Miért hibás ez a kikötés?",
    options: [
      "A társaságnak kötelezően rendelkeznie kell vezető tisztségviselővel (ügyvezetővel), akinek a képviseletéből nem lehet kizárólag cégvezetőkre szorítkozni; cégvezető csak a VTV munkáját segítő munkavállaló.",
      "Mert Bt.-ben egyetlen személynek sem lehet önálló cégjegyzési joga.",
      "Mert a cégvezetőnek mindig legalább 25%-os tulajdonosnak kell lennie.",
      "Mert a cégjegyzési jog csak írásbeli meghatalmazással, aláírásminta nélkül érvényes.",
    ],
    correctIndex: 0,
    explanation:
      "5. ea Alapítás – 13. és 18. dia: Cégvezető választható a legfőbb szerv által (általános vagy korlátozott hatáskörrel), de a törvényes képviselet elsődleges letéteményese a kötelező VTV.",
  },
  {
    id: "exm-18",
    topicId: "gt-alapitas",
    difficulty: "csapdas",
    question:
      "Milyen feltétellel adhat be sikeres kimentési kérelmet az a VTV vagy többségi tulajdonos, akinek a korábbi cége 5 millió Ft feletti adótartozást hagyott hátra?",
    options: [
      "Ha bizonyítja, hogy az adótartozás azért alakult ki, mert üzletfelei nem fizették ki a teljesítés ellenértékét, és ő az igényérvényesítésért megfelelő módon eljárt.",
      "Ha nyilatkozik, hogy az új cégben ő már csak 10%-os kisebbségi tag lesz.",
      "Ha befizet 500.000 Ft pénzbeli letétet a cégbíróság számlájára.",
      "Nincs kimentési lehetőség: 5 millió Ft felett örökös eltiltás jár.",
    ],
    correctIndex: 0,
    explanation:
      "5. ea Alapítás – 16. dia: A körbetartozás áldozatait védi a kimentési kérelem, ha perrel/fizetési meghagyással/követelésbehajtással bizonyíthatóan megtett mindent a bevétel behajtásáért.",
  },
  {
    id: "exm-19",
    topicId: "gt-alapitas",
    difficulty: "alap",
    question:
      "Mely tevékenységek tartoznak a cégformához kötött, illetve a koncesszióköteles tevékenységek körébe az 5. előadás alapján?",
    options: [
      "Cégformához kötött (csak Rt.): banki és biztosítási tevékenység; Koncesszióköteles: kaszinó indítása és bányászat.",
      "Banki tevékenység Kft.-ként is végezhető; az időszaki lap kiadása koncesszióköteles.",
      "Mind a kaszinó, mind az élelmiszer-értékesítés kizárólag Nyrt.-ben folytatható.",
      "A tolmácsolás cégformához kötött, az ingatlanforgalmazás pedig engedély nélküli.",
    ],
    correctIndex: 0,
    explanation:
      "5. ea Alapítás – 11. dia: Bank/biztosító -> csak Rt.; kaszinó/bányászat -> koncesszió; utazásszervezés/tolmácsolás -> nyilvántartásba vétel; autójavítás/bútorgyártás -> képesítés.",
  },

  // 4. GT. SZERVEZET (e20 - e25)
  {
    id: "exm-20",
    topicId: "gt-szervezet",
    difficulty: "csapdas",
    question:
      "Az alábbi napirendi pontok közül MELYIKNÉL szavazhat érvényesen maga az érintett tag a legfőbb szerv ülésén?",
    options: [
      "Saját magának ügyvezetővé (VTV-vé) történő megválasztásakor.",
      "Amikor a társaság vele köt szerződést.",
      "Amikor őt felelősség vagy kötelezettség alól mentesítik (felmentvénynél).",
      "Amikor olyan ügyről döntenek, amely nem tag közeli hozzátartozóját érinti.",
    ],
    correctIndex: 0,
    explanation:
      "5. ea Szervezet – 6. és 8. dia (KUFÁR Kft.): A tag saját VTV-vé választásáról (és visszahívásáról) SZAVAZHAT! Kizárólag a 6 nevesített érdekellentétnél (szerződéskötés, perindítás, mentesítés, előnyben részesítés, nem-tag hozzátartozó stb.) nem szavazhat.",
  },
  {
    id: "exm-21",
    topicId: "gt-szervezet",
    difficulty: "csapdas",
    question:
      "A 4 egyenlő tagú KUFÁR Kft. taggyűlésén (5. ea 8. dia) 3 tag jelent meg. Napirendi pont: beszámoló, telephely, székhely. Melyik határozatuk jogszerű, és mi a fő hiba?",
    options: [
      "Határozatképes az ülés (3/4 > 50%), de a beszámolónál felvett ügyvezető-választás nem volt napirenden (csak 100%-os részvételnél vehető fel új pont!), Hajdúszoboszló nem telephely, hanem fióktelep, és a 'Pf. 25.' nem lehet székhely.",
      "A taggyűlés határozatképtelen volt, mert Kft.-nél 100%-os részvétel kell az első üléshez.",
      "Okos Márton nem szavazhatott a saját ügyvezetői megválasztásáról, emiatt lett hibás a döntés.",
      "Mindhárom döntés jogszerű, mert a taggyűlés egyhangúlag vagy szótöbbséggel szavazott.",
    ],
    correctIndex: 0,
    explanation:
      "5. ea Szervezet – 8. dia: Klasszikus 3-az-1-ben jogeset! 1) Napirenden nem szereplő ügyben csak valamennyi tag jelenlétében és beleegyezésével lehet dönteni; 2) Hajdúszoboszló -> fióktelep; 3) Postafiók -> érvénytelen székhely!",
  },
  {
    id: "exm-22",
    topicId: "gt-szervezet",
    difficulty: "csapdas",
    question:
      "Melyik összeférhetetlenségi és jogállási állítás IGAZ a vezető tisztségviselőre (VTV)?",
    options: [
      "Nem lehet tagja azonos főtevékenységű konkurens cégnek (KIVÉVE: Nyrt. részvényesként!), nem lehet saját cégénél FEB-tag vagy könyvvizsgáló, és a legfőbb szerv nem utasíthatja (kiv. egyszemélyes társaság egyedüli tagja írásban).",
      "Egy személy egyidejűleg legfeljebb 1 társaság VTV-je lehet, más cégben még eltérő tevékenységgel sem.",
      "A taggyűlés bármikor eseti határozattal utasíthatja az ügyvezetőt egy szerződés aláírására.",
      "A VTV jogviszonya csak munkaviszony lehet, megbízási szerződéssel nem látható el.",
    ],
    correctIndex: 0,
    explanation:
      "5. ea Szervezet – 11–12. dia: A nyrt.-beli részvényszerzés (tőzsdei befektetés) kivétel a konkurencia-tilalom alól; a VTV nagyfokú önállósággal működik (utasítási és hatáskörelvonási tilalom).",
  },
  {
    id: "exm-23",
    topicId: "gt-szervezet",
    difficulty: "csapdas",
    question:
      "Mikor tartozik a VTV egyetemleges kártérítési felelősséggel saját társaságával egy külső (nem szerződő) harmadik személlyel szemben a 2016-os szabály alapján?",
    options: [
      "Ha a VTV e minőségével összefüggésben SZÁNDÉKOSAN okoz kárt a kívülálló harmadik személynek (pl. hulladékot vitet a szomszéd telkére vagy versenytárs jó hírnevét sérti).",
      "Minden gondatlan szerződésszegés esetén automatikusan a társasággal együtt felel.",
      "Csak akkor, ha a cég ellen előzőleg felszámolási eljárást indítottak.",
      "Soha nem felel a VTV közvetlenül, minden esetben kizárólag a társaság vagyona áll helyt.",
    ],
    correctIndex: 0,
    explanation:
      "5. ea Szervezet – 19. és 22. dia: Főszabályként csak a társaság felel; 2016 óta azonban szándékos károkozás esetén a VTV és a társaság egyetemlegesen felel!",
  },
  {
    id: "exm-24",
    topicId: "gt-szervezet",
    difficulty: "csapdas",
    question:
      "4 fős baráti társaság Kft.-t alapít (5. ea Szervezet 14. dia): mind a négyen ügyvezetők, de a 4. ügyvezetőnek semmilyen képviseleti jogot nem adnak. Jogszerű ez?",
    options: [
      "NEM jogszerű: aki ügyvezető (VTV), annak törvényes képviseleti joggal (önálló vagy együttes) is rendelkeznie kell — képviselet nélküli ügyvezető nincs.",
      "IGEN jogszerű, mert az ügyvezetés belső, a képviselet külső dolog, így szabadon szétválasztható.",
      "IGEN jogszerű, ha a másik három ügyvezető írásban átvállalja a felelősségét.",
      "NEM jogszerű, mert Kft.-nél kizárólag 1 fő ügyvezető választható.",
    ],
    correctIndex: 0,
    explanation:
      "5. ea Szervezet – 13–14. dia: Vezető tisztségviselőből lehet több is, és megosztható az önálló/együttes képviselet, de képviseleti jog nélkül valaki nem tölthet be VTV-tisztséget (legfeljebb cégvezetőként vagy belső munkavállalóként).",
  },
  {
    id: "exm-25",
    topicId: "gt-szervezet",
    difficulty: "alap",
    question:
      "Mi a két opcionális ellenőrző szerv alapvető funkciókülönbsége a gazdasági társaságoknál?",
    options: [
      "A felügyelőbizottság (FEB) tulajdonosi ellenőrző szerv az ügyvezetés ellenőrzésére; a könyvvizsgáló közérdekvédelmi szerv a számviteli beszámoló ellenőrzésére.",
      "Mindkettőt az adóhatóság nevezi ki 5 évre, és az ügyvezető utasíthatja őket.",
      "A könyvvizsgáló kizárólag a munkavállalók érdekeit képviseli, míg a FEB adóbevallásokat készít.",
      "FEB csak Rt.-ben létesíthető, Kft.-ben kizárólag könyvvizsgáló választható.",
    ],
    correctIndex: 0,
    explanation:
      "5. ea Szervezet – 4., 23–24. dia: A FEB független tulajdonosi kontroll (200 fő fölött kötelező), a könyvvizsgáló független számviteli közérdek-ellenőr (600M Ft + 50 fő fölött és Nyrt.-nél kötelező).",
  },

  // 5. KKT. & BT. (e26 - e31)
  {
    id: "exm-26",
    topicId: "kkt-bt",
    difficulty: "csapdas",
    question:
      "9. ea 7. dia (Minta Kkt.): 2020-ban 3 alapító (Kiss Rozi, Varga Nándi, Nagy Apóka). 2025-ben Rozi felmond, de belép Barna Lili. 2024-es szerződésből 2026-ban 3M Ft tartozás esedékes, a Kkt. vagyona 500e Ft. Kitől követelheti a hitelező a fennmaradó 2,5M Ft-ot?",
    options: [
      "Mind a 4 személytől (Varga Nándi, Nagy Apóka, a belépő Barna Lili és az 5 éven belül kilépett Kiss Rozi) egyetemlegesen bármelyiktől akár a teljes 2,5M Ft-ot!",
      "Kizárólag Varga Nánditól és Nagy Apókától vagyoni hozzájárulásuk arányában (1M és 1,5M Ft).",
      "Kiss Rozi már 2025-ben kilépett, Barna Lili pedig a szerződés után lépett be, így egyikük sem felel.",
      "A hitelező csak a Kkt. 500e Ft-os vagyonáig juthat hozzá, a tagok magánvagyonához nem.",
    ],
    correctIndex: 0,
    explanation:
      "9. ea – 4. és 7. dia: Kiss Rozi a kilépés előtti (2024-es) tartozásért még 5 évig felel (2025->2026); Barna Lili mint belépő tag pedig a korábbi tartozásokért is ugyanúgy korlátlanul és egyetemlegesen felel!",
  },
  {
    id: "exm-27",
    topicId: "kkt-bt",
    difficulty: "csapdas",
    question:
      "9. ea 8. dia (Minta Bt.): A fenti tényállás mellett Kiss Rozi, Varga Nándi és a belépő Barna Lili KÜLTAGOK, kizárólag Nagy Apóka BELTAG. Kitől követelhető a 2,5M Ft-os fedezetlen tartozás?",
    options: [
      "A 500e Ft feletti 2,5M Ft-ot kizárólag Nagy Apóka beltagtól (teljes magánvagyonával); a kültagok a hitelezőkkel szemben nem felelnek!",
      "Mind a négyüktől egyetemlegesen, de a kültagok csak a 10–20e Ft-os hozzájárulásuk erejéig újra.",
      "Kiss Rozi a kilépése miatt még 5 évig felel a hitelezőnek kültagként is.",
      "A vagyoni hozzájárulások arányában Nagy Apóka csak a 2,5M Ft felét (1,25M Ft-ot) köteles megfizetni.",
    ],
    correctIndex: 0,
    explanation:
      "9. ea – 5. és 8. dia: A Bt. kültagja korlátozott felelősségű — a Bt. hitelezőivel szemben egyáltalán nem felel (a vagyoni hozzájárulását egyszer már átadta a Bt.-nek)! Így egyedül Nagy Apóka beltag felel teljes magánvagyonával.",
  },
  {
    id: "exm-28",
    topicId: "kkt-bt",
    difficulty: "csapdas",
    question:
      "Mi a különbség a Kkt.-tag tagsági viszonyának KILÉPÉSSEL és ÁTRUHÁZÁSSAL történő megszűnése között a hitelezői felelősség szempontjából?",
    options: [
      "Kilépés esetén a volt tag még 5 évig felel a korábbi tartozásokért; átruházás esetén viszont az új tag veszi át a jogállását, így az átruházó hitelezőkkel szembeni felelőssége megszűnik.",
      "Mindkét esetben pontosan 5 évig felel a távozó tag a hitelezők felé.",
      "Átruházás esetén az eladó még 5 évig felel, a vevő viszont sosem felel a régi tartozásokért.",
      "Kilépés esetén a 3 hónapos elszámolás napján azonnal megszűnik a volt tag felelőssége.",
    ],
    correctIndex: 0,
    explanation:
      "9. ea – 4., 13. és 14. dia: Rendkívül fontos megkülönböztetés! Kilépésnél a volt tag 5 évig felel, és a Kkt. elszámol vele; átruházásnál nincs cég általi elszámolás, és az új tag átveszi a felelősséget.",
  },
  {
    id: "exm-29",
    topicId: "kkt-bt",
    difficulty: "csapdas",
    question:
      "9. ea 1. jogeset: Egy Bt.-t 10.000 Ft jegyzett tőkével alapít 1 beltag és 1 kültag. A teljes tőkét a beltag adja, a kültag egyáltalán nem teljesít vagyoni hozzájárulást, cserébe lemond a szavazati jogáról. Bejegyzi-e a cégbíróság?",
    options: [
      "NEM jegyzi be: minden tagnak — így a Bt. kültagjának is — kötelező vagyoni hozzájárulást teljesítenie alapításkor.",
      "IGEN bejegyzi, mert a kültag lemondott a szavazati jogáról, a Bt.-nek pedig nincs tőkeminimuma.",
      "IGEN bejegyzi, mert a 10.000 Ft-os jegyzett tőke így is megvan.",
      "IGEN bejegyzi, de 3 hónapon belül Kkt.-vá kell alakulniuk.",
    ],
    correctIndex: 0,
    explanation:
      "9. ea – 6. és 16. dia: A gazdasági társaság fogalmi eleme és kógens szabálya, hogy alapításkor MINDEN tagnak kötelező vagyoni hozzájárulást teljesíteni!",
  },
  {
    id: "exm-30",
    topicId: "kkt-bt",
    difficulty: "csapdas",
    question:
      "9. ea 3. jogeset: A Kkt. egyik tagja a többiek tudta nélkül eladta és kifizettette társasági részesedését egy kívülálló vevőnek. Mit tehetnek a többi tagok a belépés megakadályozására?",
    options: [
      "Egyszerűen nem járulnak hozzá a társasági szerződés módosításához: minden tag beleegyezése nélkül az átruházási szerződés nem hatályosul a társasággal szemben.",
      "Semmit, mert Kkt.-ben 30 napon belül kellett volna élni az elővásárlási jogukkal.",
      "Csak bírósági perrel tudják megtámadni az adásvételt 1 éven belül.",
      "A többi tag köteles befogadni a vevőt, ha a vételárat már kifizette.",
    ],
    correctIndex: 0,
    explanation:
      "9. ea – 14. és 18. dia: Kkt.-ben és Bt.-ben nincs olyan 'automatikus' átruházás elővásárlási joggal, mint Kft.-ben — itt kötelező a TSZ módosítása minden tag egyhangú beleegyezésével!",
  },
  {
    id: "exm-31",
    topicId: "kkt-bt",
    difficulty: "csapdas",
    question:
      "Ha egy 2 tagú Bt. egyetlen beltagja meghal vagy kilép, milyen megoldási lehetőségek állnak rendelkezésre, és milyen kockázata van a kültagnak az átmeneti 6 hónapban?",
    options: [
      "6 hónap alatt új beltag belépése, a kültag beltaggá válása, vagy Kkt.-vá alakulás lehetséges; az átmeneti 6 hónapos időszakban azonban a kültag felelőssége a beltagéval azonos (korlátlan)!",
      "A Bt. azonnal, másodpercnyi átmenet nélkül megszűnik a beltag halála napján.",
      "A kültag felelőssége az átmeneti 6 hónap alatt is szigorúan korlátozott marad.",
      "12 hónap áll rendelkezésre, és Kft.-vé kell kötelezően átalakulni.",
    ],
    correctIndex: 0,
    explanation:
      "9. ea – 15. dia: Életveszélyes ZH-csapda a kültag számára! Ha egyedül marad beltag nélkül, a 6 hónapos türelmi idő alatt a hitelezők felé a beltagéhoz hasonló korlátlan felelősség terheli!",
  },

  // 6. KFT. & RT. (e32 - e39)
  {
    id: "exm-32",
    topicId: "kft-rt",
    difficulty: "csapdas",
    question:
      "10. ea 16. dia (Jogeset 1.): 3 tagú Kft. alapítása: Nagy Ramóna (20 éves) 500e Ft, Ködös Idő Bt. 2M Ft, Kedves Róza (13 éves) 20e Ft (szavazati jog nélkül). Jogszerű-e az alapítás?",
    options: [
      "NEM jogszerű: a törzstőke csak 2.520.000 Ft (< 3M Ft), és Róza törzsbetétje csak 20.000 Ft (< 100e Ft) — ráadásul kiskorúként szavazati jogát törvényes képviselővel gyakorolhatja (életkora és a Bt. tagsága nem akadály!).",
      "NEM jogszerű, kizárólag azért, mert Bt. és 13 éves kiskorú egyáltalán nem lehet Kft. tagja.",
      "IGEN jogszerű, mert a 2022-es szabályok óta a Kft.-nek nincs 3 millió Ft-os törzstőke-minimuma.",
      "NEM jogszerű, mert egy Bt. nem fektethet 2 millió Ft-ot egy Kft.-be.",
    ],
    correctIndex: 0,
    explanation:
      "10. ea – 4., 5. és 16. dia: Bt. és 13 éves kiskorú (törvényes képviselővel) lehet Kft.-tag! A két valós jogsértés a 3M Ft alatti törzstőke (2,52M) és a 100e Ft alatti törzsbetét (20e), valamint a szavazati jog téves megvonása.",
  },
  {
    id: "exm-33",
    topicId: "kft-rt",
    difficulty: "csapdas",
    question:
      "10. ea 17. dia (Jogeset 2.): A 4 egyenlő tagú Kft. 2024. okt. 6-i taggyűlésén: 1) pótbefizetésből történő 1M Ft-os törzstőke-emelést szavaznak meg 2 igen–2 nemmel; 2) 3M Ft osztalékot csak 3 tagnak (3–1-gyel); és ügyvezetőt választanak meghívón kívül. Mi a helyzet?",
    options: [
      "Mindegyik döntés súlyosan jogsértő: pótbefizetés nem számít a törzstőkébe és 2–2-nél nincs többség; éves beszámoló nélkül osztalék nem adható (csak osztalékelőleg), 1 tagot nem lehet önkényesen kizárni; új ügyvezető pedig napirendi pont nélkül 4/4 nélkül nem választható!",
      "Csak az 1. pont hibás a 2–2 szavazat miatt, az osztalékot 3–1-gyel szabadon odaadhatják három tagnak.",
      "Mindkét döntés érvényes, mert a határozatokat még aznap bevezették a Határozatok könyvébe.",
      "A pótbefizetésből szabályosan emelhető törzstőke, csak a 3 igen szavazat hiányzott hozzá.",
    ],
    correctIndex: 0,
    explanation:
      "10. ea – 11., 15. és 17. dia: Négy klasszikus Kft.-hiba egy jogesetben: pótbefizetés ≠ törzstőke; szavazategyenlőség = elutasított javaslat; osztalékhoz éves beszámoló és arányosság kell; napirenden kívül csak 100% jelenléttel lehet új tárgyat felvenni.",
  },
  {
    id: "exm-34",
    topicId: "kft-rt",
    difficulty: "csapdas",
    question:
      "Mi a jogkövetkezménye annak, ha a Kft. tagjai a 2022-es szabályok szerint alapításkor nem fizetik be a pénzbeli törzsbetétjüket?",
    options: [
      "A cég nyereségéből kell feltőkésíteni (addig tilos az osztalékfizetés!), a tag a be nem fizetett összeg erejéig felel a Kft. tartozásaiért, és a 2. teljes üzleti évről szóló beszámolótól számított 3 hónapon belül teljesíteni kell.",
      "A cégbíróság automatikusan elutasítja a Kft. bejegyzését, mert 50%-ot azonnal be kell fizetni.",
      "Csak 5 év elteltével kell megfizetni, és addig a nyereségből szabadon vehető fel osztalék.",
      "A feltőkésítés alatt a tagok korlátlanul és egyetemlegesen felelnek a Kft. minden tartozásáért.",
    ],
    correctIndex: 0,
    explanation:
      "10. ea – 6. dia: Feltőkésítés szabálya: osztalékfizetési tilalom + korlátozott helytállás a hátralék erejéig + 2. teljes üzleti évi beszámoló elfogadása + 3 hónap.",
  },
  {
    id: "exm-35",
    topicId: "kft-rt",
    difficulty: "csapdas",
    question:
      "Melyik állítás IGAZ a Kft. saját üzletrészére és az üzletrész öröklésére?",
    options: [
      "Saját üzletrészt legfeljebb 1 évig tarthat a Kft. (tagsági jogot nem biztosít); az örökös tagjegyzékbe vétele pedig 30 napon belül a forgalmi érték megfizetésével megtagadható, ha a TSZ erről rendelkezik.",
      "A Kft. korlátlan ideig tarthatja a saját üzletrészt, és azzal a taggyűlésen az ügyvezető szavazhat.",
      "Az örökös belépését semmilyen TSZ-kikötéssel nem lehet megtagadni vagy kiváltani.",
      "A közös tulajdonban lévő üzletrész tulajdonosai egyenként önállóan, külön-külön szavaznak a taggyűlésen.",
    ],
    correctIndex: 0,
    explanation:
      "10. ea – 8. és 10. dia: Saját üzletrész = max. 1 év, nincs szavazat/osztalék (egyszemélyes Kft.-nél tilos); közös tulajdonú üzletrész = 1 tagnak számít, közös képviselő útján, egyetemleges felelősséggel.",
  },
  {
    id: "exm-36",
    topicId: "kft-rt",
    difficulty: "csapdas",
    question:
      "Melyik speciális szabály NEM igaz az egyszemélyes Kft.-re a 10. előadás 14. diája alapján?",
    options: [
      "Az egyszemélyes Kft. szabadon szerezhet saját üzletrészt a tagtól 1 évre.",
      "Alapító okirattal jön létre, és taggyűlés nem működik benne.",
      "Az egyedüli tag és a Kft. közötti szerződést közokiratba vagy teljes bizonyító erejű magánokiratba kell foglalni.",
      "Az egyedüli tag saját maga is lehet a Kft. ügyvezetője (és írásban utasíthatja az ügyvezetést).",
    ],
    correctIndex: 0,
    explanation:
      "10. ea – 14. dia: Egyszemélyes Kft. NEM szerezhet saját üzletrészt (hiszen akkor nem maradna tagja a társaságnak)! A másik három állítás viszont kötelező szabály.",
  },
  {
    id: "exm-37",
    topicId: "kft-rt",
    difficulty: "alap",
    question:
      "Miben tér el lényegesen a Zrt. és a Nyrt. a részvények előállítási módja és átruházása terén?",
    options: [
      "Zrt.: nyomdai ÉS dematerializált részvény is lehet, átruházása alapszabályban korlátozható; Nyrt.: KIZÁRÓLAG dematerializált részvény, és átruházása nem korlátozható.",
      "Mindkettő csak dematerializált részvényt bocsáthat ki, de a Nyrt.-ben korlátozható az eladás.",
      "Zrt.-nél a részvény nem értékpapír; Nyrt.-nél nyomdai részvény is forgalmazható a tőzsdén.",
      "Nyrt. alapítása kizárólag nyilvános részvényjegyzéssel történhet.",
    ],
    correctIndex: 0,
    explanation:
      "11. ea – 15. dia: Nyrt. = tőzsdei Rt., ezért kötelező az elektronikus (dematerializált) forma és a szabad, nem korlátozható átruházhatóság.",
  },
  {
    id: "exm-38",
    topicId: "kft-rt",
    difficulty: "csapdas",
    question:
      "Hogyan működik a Nyrt. vezetési rendszere (dualista vs. monista), és mely szervek kötelezőek benne?",
    options: [
      "Dualista (német: Igazgatóság + kötelező FEB) VAGY Monista (angolszász: Igazgatótanács); továbbá Nyrt.-nél kötelező az Auditbizottság (min. 1 könyvvizsgálói képesítésű taggal) és az állandó könyvvizsgáló, és nincs levélszavazás.",
      "Nyrt.-ben kizárólag egyszemélyi vezérigazgató működhet, könyvvizsgáló pedig csak 600M Ft árbevétel felett kötelező.",
      "Nyrt. közgyűlése levélszavazással és 15 napos meghívóval bármikor összehívható.",
      "Monista irányítás mellett is kötelező külön felügyelőbizottságot működtetni a Nyrt.-nél.",
    ],
    correctIndex: 0,
    explanation:
      "11. ea – 17–21. dia: A monista igazgatótanács egyesíti a vezetési és ellenőrzési funkciót (nincs külön FEB); a dualistában van Igazgatóság + FEB. Nyrt.-ben a könyvvizsgáló és az Auditbizottság kötelező, a BÉT Ajánlás pedig a 'tartsd be vagy magyarázd' elven alapul.",
  },
  {
    id: "exm-39",
    topicId: "kft-rt",
    difficulty: "csapdas",
    question:
      "11. ea 12. dia (HAJRÁ Zrt. jogeset) és 15. dia: Jogszerű-e, ha a Zrt. nem ad dolgozói részvényt a próbaidős, határozott idejű vagy részmunkaidős dolgozóknak, illetve mely elsőbbségi részvény tilos a Nyrt.-ben?",
    options: [
      "A munkavállalói körön belüli feltételhez kötés az alapszabályban/közgyűlési döntésben jogszerű (nem diszkriminatív önmagában); Nyrt.-ben pedig tilos a VTV/FEB-tag kijelölésére és az elővásárlási jogra szóló részvény!",
      "Minden munkavállalónak — beleértve a próbaidősöket is — alanyi joga van a dolgozói részvényre; Nyrt.-ben minden részvényosztály szabadon kiadható.",
      "A dolgozói részvényt a dolgozó saját munkabéréből kell kötelezően befizetnie, és szabadon eladhatja a piacon.",
      "Nyrt.-ben többszörös szavazatelsőbbségnél legfeljebb 100-szoros szavazati jog köthető ki.",
    ],
    correctIndex: 0,
    explanation:
      "11. ea – 11–12. és 15. dia: A dolgozói részvény az alaptőkén felüli vagyon terhére bocsátható ki (korlátozottan forgalomképes), és a jogosultak köre szabályozható; Nyrt.-ben tilos a VTV/FB kijelölő és az elővásárlási részvény, a többszörös szavazati jog pedig max. tízszeres lehet!",
  },

  // 7. MEGSZŰNÉS & CSŐD (e40 - e45)
  {
    id: "exm-40",
    topicId: "megszunes",
    difficulty: "csapdas",
    question:
      "Melyik jogutódlási alakzatot jelenti a 2024-től bevezetett LEVÁLÁS a szétválás formái között?",
    options: [
      "A szétváló társaság fennmarad, és vagyonának egy részével új jogutód társaságot hoz létre, amelynek EGYEDÜLI tagja maga a szétváló cég lesz.",
      "A szétváló cég megszűnik, és vagyonát két meglévő másik társaságba olvasztja be.",
      "A szétváló cég fennmarad, és a régi tagok közvetlen személyes tulajdonaként jön létre egy új Kft. (ez a kiválás!).",
      "Két cég egybeolvad úgy, hogy az egyik törlődik a cégjegyzékből.",
    ],
    correctIndex: 0,
    explanation:
      "12. ea – 4. dia: Kiválásnál a régi tagok lesznek az új cég tagjai (jogelőd marad); Különválásnál a jogelőd megszűnik; Leválásnál (2024) az új leánycég egyedüli tagja maga a jogelőd társaság!",
  },
  {
    id: "exm-41",
    topicId: "megszunes",
    difficulty: "csapdas",
    question:
      "Mely esetekben TILOS egy gazdasági társaság átalakulása (egyesülése, szétválása) a 12. előadás 6. diája szerint?",
    options: [
      "Előtársasági időszak alatt; amíg a tagok vagyoni hozzájárulásukat nem teljesítették; valamint végelszámolás, felszámolás vagy csődeljárás alatt.",
      "Kizárólag akkor, ha a cégnek több mint 200 munkavállalója van.",
      "Kft.-ből Bt.-be való átalakulás mindig tilos, csak felfelé lehet alakulni.",
      "Ha a cég székhelye és fióktelepe eltérő megyében található.",
    ],
    correctIndex: 0,
    explanation:
      "12. ea – 6. dia: Mindhárom tilalmi kör klasszikus ZH-beugratós lista — különösen a 'be nem fizetett vagyoni hozzájárulás' (pl. feltőkésítés alatt lévő Kft. nem alakulhat át, amíg nincs teljesítve!).",
  },
  {
    id: "exm-42",
    topicId: "megszunes",
    difficulty: "csapdas",
    question:
      "Kényszertörlési eljárásban (60 napos felhívás után) mikor fordul át az eljárás FELSZÁMOLÁSBA a cég egyszerű törlése helyett?",
    options: [
      "Ha érkezett hitelezői bejelentés, ÉS a cég vagyona fedezi a felszámolás várható költségeit — vagy fedezetelvonó ügylet miatt vált vagyontalanná.",
      "Ha egyáltalán nincs bejelentés és nincs vagyon sem.",
      "Ha van bejelentett hitelező, de a cég teljesen vagyontalan (minden fedezetelvonás nélkül).",
      "Minden adószámtörlés utáni kényszertörlés automatikusan felszámolással zárul.",
    ],
    correctIndex: 0,
    explanation:
      "12. ea – 12. dia: A 4 kimenet közül az első 3 TÖRLÉSSEL zárul (vagyontalan bejelentésnél eltiltással); felszámolás csak akkor indul, ha van hitelezői bejelentés + költségfedezet (vagy fedezetelvonás).",
  },
  {
    id: "exm-43",
    topicId: "megszunes",
    difficulty: "alap",
    question:
      "Mi az alapvető különbség a csődeljárás (cs.a.) és a felszámolási eljárás (f.a.) között?",
    options: [
      "Mindkettő a törvényszék hatáskörébe tartozik, de a csődeljárás reorganizációs (moratórium alatti csődegyezségre törekvő), míg a felszámolás az adós jogutód nélküli megszüntetésére irányuló eljárás.",
      "A csődeljárást a cégbíróság folytatja le fizetőképes cégeknél, a felszámolást a NAV.",
      "Felszámolás alatt a VTV továbbra is aláírhat szerződéseket, csődeljárásban viszont azonnal megszűnik a cég.",
      "Csődeljárásban nincs moratórium, felszámolásban van.",
    ],
    correctIndex: 0,
    explanation:
      "12. ea – 14–17. dia: Felszámolás kezdő időpontja a jogerős végzés Cégközlönyben történő közzététele, ettől kezdve csak a felszámoló nyilatkozhat ('f.a.'), és minden tartozás lejárttá válik.",
  },
  {
    id: "exm-44",
    topicId: "megszunes",
    difficulty: "csapdas",
    question:
      "A felszámolási kielégítési sorrend (12. ea 18. dia) alapján MELYIK követelést kell kifizetni ELŐBB, mint az állami adókat és járulékokat (4. kategória)?",
    options: [
      "A magánszemély nem gazdasági jellegű követelését (3. kategória), a tartásdíjat/járadékokat (2.) és a felszámolási költségeket + munkabért (1.).",
      "A tagi kölcsönt nyújtó többségi tulajdonos követelését.",
      "A beszállító Kft.-k késedelmi kamatait és kötbéreit.",
      "Egyiket sem, az állami adóhatóság (NAV) mindig az 1. helyen áll.",
    ],
    correctIndex: 0,
    explanation:
      "12. ea – 18. dia: Nagyon gyakori vizsgacsapda! A magánszemély nem-gazdasági követelése (3.) megelőzi az adókat és járulékokat (4.); az egyéb beszállítói tőke (5.), a kamat/bírság (6.) és a VTV/többségi tag (7.) pedig mögöttük áll.",
  },
  {
    id: "exm-45",
    topicId: "megszunes",
    difficulty: "csapdas",
    question:
      "A cég jogutód nélküli törlése után kivel szemben és meddig érvényesíthető kielégítetlen hitelezői igény?",
    options: [
      "A törléstől számított 5 éven belül: korlátozott tagnál a felosztott vagyonmaradvány erejéig, korlátlan tagnál korlátlanul; a VTV-vel szemben pedig wrongful trading (fizetésképtelenséggel fenyegető helyzetben hitelezői érdekek mellőzése) miatt perben.",
      "A cég törlésével minden tartozás örökre elenyészik, senki sem perelhető tovább.",
      "Csak 180 napon belül perelhetők a tagok, kizárólag a felszámolási bírság erejéig.",
      "Korlátozott felelősségű Kft.-tagtól törlés után is teljes magánvagyonával követelhető a maradék adósság.",
    ],
    correctIndex: 0,
    explanation:
      "12. ea – 19–20. dia: Az 5 éves törlés utáni igényérvényesítés és a wrongful trading 3 konjunktív feltétele (fenyegető fizetésképtelenség + hitelezői érdekek figyelmen kívül hagyása + felszámolással történő megszűnés) zárja a tárgyat.",
  },
];

export const cheatCards: CheatCard[] = [
  {
    topicId: "jogalanyok",
    title: "Jogalanyok, Jogképesség & Cselekvőképesség",
    oneLiner:
      "Jogalany = jogképességgel bíró személy (ember vagy jogi személy). Minden cselekvőképes ember jogképes, de nem minden jogképes ember cselekvőképes.",
    sections: [
      {
        heading: "Alapfogalmak & Jogágak (Ptk.)",
        bullets: [
          "Természetes személy = maga az élő ember; Jogalany = jogok és kötelezettségek hordozója (ember, jogi személy, polgári jogviszonyban az állam).",
          "Jogképesség: általános, egyenlő, feltétlen (nem korlátozható, lemondani nem lehet). Magzat: feltételes (ha élve születik), vélelem: születéstől visszafelé 300. nap.",
          "Közjog (közérdek, hierarchia, kógens: adó-, büntető-, közigazgatási jog) vs. Magánjog (magánérdek, mellérendelt, főszabályként diszpozitív; Gt.-ben vegyesen kógens + diszpozitív).",
        ],
      },
      {
        heading: "Cselekvőképesség & Gondnokság",
        bullets: [
          "18+ (vagy 16+ gyámhatósági házasság): cselekvőképes; 14–18: korlátozottan cselekvőképes; 14 év alatt: cselekvőképtelen.",
          "Részlegesen korlátozó gondnokság: tartósan nagymértékben csökkent belátás (pszichés, szellemi VAGY szenvedélybetegség), csak meghatározott ügycsoportokra, 5 évente felülvizsgálat.",
          "Teljesen kizáró gondnokság: teljesen hiányzó belátás (pszichés vagy szellemi ok — szenvedélybetegség önmagában NEM elég!), max. 10 év felülvizsgálat (kiv. végleges).",
        ],
      },
      {
        heading: "Jognyilatkozatok & Jogi személyek",
        bullets: [
          "14–18 önálló: közvégrendelet, munkabérrel rendelkezés, csak előnyt jelentő, mindennapi kis ügylet. 14 alatt önálló: tömeges mindennapi + azonnal teljesedésbe ment (péksüti).",
          "Gyámhatóság IS kell: ingatlan eladás/terhelés, öröklés visszautasítása, tartásról lemondás, 14 alatti művészeti/sport munkaszerződés.",
          "Jogi személy 7 ismérve: formakényszer, állami elismerés, konstitutív ex nunc nyilvántartás (cégbíróság / törvényszék / MÁK), létesítő okirat, név/székhely, elkülönült vagyon, állandósult szervezet/képviselet.",
        ],
      },
    ],
    zhTraps: [
      "Szenvedélybetegség önmagában NEM alapozhat meg teljesen kizáró gondnokságot!",
      "DE GTK, iskolai szülői munkaközösség, szakos évfolyam NEM jogalany; a 90 éves skizofrén és a 3 éves gyerek IGEN!",
      "Játék céljára adott kölcsön = naturalis obligatio (érvényes, de bíróságon nem kikényszeríthető).",
      "Magyarországon csak a passzív eutanázia legális, az aktív tilos.",
    ],
    mustKnowNumbers: [
      { label: "Fogamzás vélelme", value: "300. nap" },
      { label: "Holtnak nyilvánítás", value: "5 év eltűnés" },
      { label: "Részleges gondnokság felülvizsgálat", value: "5 évente" },
      { label: "Teljes gondnokság felülvizsgálat", value: "max. 10 év" },
      { label: "Házassággal nagykorú", value: "16+ év (engedéllyel)" },
    ],
  },
  {
    topicId: "vallalkozok",
    title: "Egyéni Vállalkozó & Mezőgazdasági Formák",
    oneLiner:
      "Az egyéni vállalkozó (Evectv.) nem jogi személy, teljes vagyonával korlátlanul felel, egyszerre max. 1 EV-jogviszonya lehet.",
    sections: [
      {
        heading: "Egyéni vállalkozó (2009. évi CXV. tv. – Evectv.)",
        bullets: [
          "Szűkebb (Evectv. nyilvántartás) vs. Tágabb Szja-kategória (egyéni ügyvéd, közjegyző, állatorvos, szabadalmi ügyvivő, bírósági végrehajtó).",
          "Feltételek: teljes cselekvőképesség, büntetőjogi kizárók hiánya, felelősséghalmozódás tilalma (1 EV, nem lehet Kkt.-tag / Bt.-beltag).",
          "NAV vezeti a nyilvántartást (2020.07.01-től), díj- és illetékmentes, jegyzett tőke nincs; hatósági ellenőrzés: járási hivatal; személyes közreműködés kötelező.",
        ],
      },
      {
        heading: "EV Szünetelés & Megszűnés",
        bullets: [
          "Szünetelés: bejelentésre 1 hónap – 3 év között (ezalatt nincs új tevékenység/jog/kötelezettség).",
          "Megszűnés 5 oka: önkéntes bejelentés; halál (özvegy/örökös folytathatja); cselekvőképesség elvesztése (törvényes képviselő folytathatja); jogutódlás egyéni céggé vagy egyszemélyes Kft.-vé; hatósági megtiltás (kizáró ok vagy >3 év szünetelés).",
        ],
      },
      {
        heading: "Őstermelő, ŐCSG, CSMT & Adószámos Magánszemély",
        bullets: [
          "Őstermelő (2021-től): 16. életév, saját gazdaság, NAK/FELIR; megszűnt az igazolvány, betétlap és kistermelő; kiegészítő tevékenység max. 25% bevétel.",
          "ŐCSG: min. 2 hozzátartozói láncolatban álló őstermelő szerződéses közössége (1 őstermelő = max. 1 ŐCSG).",
          "CSMT: előzetes cégalapítás (jogi személy: Gt., szövetkezet), min. 2 hozzátartozó természetes személy (jogi személy NEM lehet tagja!), nincs 25%-os korlát.",
          "Adószámos magánszemély: nem vállalkozás, nem üzletszerű/alkalmi (pl. oktatás, fordítás, művészet), tipikusan ekho.",
        ],
      },
    ],
    zhTraps: [
      "Gazdasági/vagyoni/közélet tisztasága elleni bűncselekménynél BÁRMILYEN tartamú, egyéb szándékosnál >1 év végrehajtandó szabadságvesztés kizárja az EV-t.",
      "EV nem alapíthat mellette Bt. beltagságot vagy Kkt.-tagságot (felelősséghalmozódás!).",
      "Kamarai hozzájárulás 5.000 Ft/év, amely 2027-től megszűnik.",
      "2021-től NINCS őstermelői betétlap és kistermelői kategória.",
    ],
    mustKnowNumbers: [
      { label: "EV szünetelés időtartama", value: "1 hónap – 3 év" },
      { label: "EV kamarai díj", value: "5.000 Ft/év (2027-ig)" },
      { label: "EV büntetőjogi határ (szándékos)", value: "> 1 év szabadságvesztés" },
      { label: "Őstermelő korhatár", value: "16. életév" },
      { label: "Őstermelő kiegészítő plafon", value: "25% (CSMT-nél nincs!)" },
    ],
  },
  {
    topicId: "gt-alapitas",
    title: "Gazdasági Társaságok Alapítása & Cégeljárás",
    oneLiner:
      "A társaság az ellenjegyzéssel előtársaságként ('b.a.') jön létre, tevékenységet a tanúsítványtól végezhet, és a bejegyzéssel ex nunc születik meg.",
    sections: [
      {
        heading: "Cégnév-elvek & Helyszínek",
        bullets: [
          "Cégkizárólagosság (írásban + hangzásban különbözzön cégektől, szervektől), Cégvalódiság (ne tévesszen meg), Cégszabatosság (vezérszón kívül magyarul, helyesen).",
          "Székhely: bejegyzett iroda/levelezési cím (kötelező cégtábla; postafiók tilos!). Telephely: AZONOS településen; Fióktelep: ELTÉRŐ településen.",
        ],
      },
      {
        heading: "Apport, Tevékenységek & Képviselet",
        bullets: [
          "Vagyoni hozzájárulás = pénz + apport (dolog, vagyoni értékű jog, elismert követelés). Tag munkavégzése NEM lehet apport! Túlértékelésért 5 évig kártérítési felelősség.",
          "Főtevékenység kötelező (TEÁOR); bank/biztosító csak Rt.; kaszinó/bányászat koncesszióköteles.",
          "Cégjegyzés: önálló vagy együttes; jogosultak: VTV, cégvezető, feljogosított munkavállaló (cím-példány = közjegyző, aláírásminta = ügyvéd).",
        ],
      },
      {
        heading: "Előtársaság, NAV Adóregisztráció & Bejegyzés",
        bullets: [
          "1. szakasz: ellenjegyzés (jogászi képviselet kötelező) -> tanúsítvány (adószám + cégjegyzékszám); csak a tanúsítványtól végezhet gazdasági tevékenységet!",
          "NAV adóregisztráció (1–8 munkanap): VTV + többségi tulajdonos múltja; 1–5M Ft tartozásnál 1 év biztosíték, >5M Ft-nál megtagadás (kimentés: kifizetetlen számlák megfelelő behajtása).",
          "Bejegyzés: általános eljárás 15 munkanap; egyszerűsített (szerződésminta) 1 munkanap (hiánypótlás nincs). Illetékmentes Kkt./Bt./Kft., Zrt.: 100e Ft + 5e Ft.",
        ],
      },
    ],
    zhTraps: [
      "Postafiók (Pf.) SOHA nem lehet cég székhelye!",
      "Más településen lévő üzem/iroda = FIÓKTELEP, nem telephely!",
      "Elutasító végzés esetén Kft./Rt.-nél a VTV objektíven, kimentés nélkül felel magánvagyonával a fedezetlen hitelezői igényekért.",
      "Cégvezető (munkavállaló) nem pótolhatja a kötelező VTV-t!",
    ],
    mustKnowNumbers: [
      { label: "Egyszerűsített vs. Általános cégeljárás", value: "1 vs. 15 munkanap" },
      { label: "NAV adóregisztrációs döntés", value: "1–8 munkanap" },
      { label: "Adófizetési biztosíték (1 év)", value: "1–5 millió Ft tartozás" },
      { label: "Adószám megtagadás", value: "> 5 millió Ft tartozás" },
      { label: "Zrt. egyszerűsített díj", value: "100e + 5e Ft" },
      { label: "Apport túlértékelési felelősség", value: "5 év" },
    ],
  },
  {
    topicId: "gt-szervezet",
    title: "Gt. Szervezeti Felépítése, VTV & Ellenőrzés",
    oneLiner:
      "Minden Gt.-ben van legfőbb szerv + VTV (max. 5 év, utasítási tilalom); a VTV 2016 óta szándékos károkozásért a céggel egyetemlegesen felel.",
    sections: [
      {
        heading: "Legfőbb szerv & Szavazás",
        bullets: [
          "Kkt./Bt.: tagok gyűlése; Kft.: taggyűlés; Rt.: közgyűlés. Összehívó: VTV; hagyományos, konferencia vagy levélszavazás (Nyrt.-ben nincs!).",
          "1. ülés: szavazatok >50%-a jelen; megismételt: jelenlévők számára tekintet nélkül határozatképes.",
          "Nem szavazhat a tag: mentesítésnél, előnyben részesítésnél, vele kötendő szerződésnél, ellene indított pernél, nem-tag hozzátartozó ügyénél (saját VTV-választásáról SZAVAZHAT!).",
        ],
      },
      {
        heading: "VTV Jogállása, Kizáró Okok & Összeférhetetlenség",
        bullets: [
          "Nagykorú, cselekvőképes, max. 5 évre (vagy határozatlanra), személyesen látja el; munkaviszony vagy megbízás.",
          "Büntetőjogi kizáró ok: bármilyen bűncselekmény miatti végrehajtandó szabadságvesztés, foglalkozástól/VTV-től eltiltás -> tv. erejénél fogva megszűnik.",
          "Összeférhetetlenség: nincs konkurens cégbeli tagság (KIVÉVE Nyrt.!) vagy VTV-tisztség, nincs konkurens saját ügylet, és VTV/közeli hozzátartozó nem lehet saját cégében FEB vagy könyvvizsgáló.",
          "Lemondás: vészhelyzetben a 60. napon hatályosul; utasítási és hatáskörelvonási tilalom (kiv. egyszemélyes írásbeli utasítás / Kkt.-Bt. ¾).",
        ],
      },
      {
        heading: "VTV Felelőssége & Ellenőrző Szervek",
        bullets: [
          "Belső (feléjük): szerződésszegéses dologi kár, felmentvény mentesít (kiv. valótlan adat). Külső: előtársasági objektív felelősség; wrongful trading; szándékos kárért egyetemleges (2016).",
          "FEB (tulajdonosi): >200 főnél kötelező (1/3 munkavállaló) és dualista Nyrt.-ben. Könyvvizsgáló (közérdek): Nyrt.-nél mindig + 600M Ft árbevétel ÉS >50 fő felett kötelező.",
        ],
      },
    ],
    zhTraps: [
      "Napirenden nem szereplő ügyben (pl. új ügyvezető) csak VALAMENNYI tag jelenlétében és beleegyezésével lehet dönteni!",
      "A tag saját magának VTV-vé választásáról SZAVAZHAT!",
      "Képviseleti jog nélküli ügyvezető (VTV) kinevezése jogszerűtlen!",
      "Wrongful trading 3 feltétele konjunktív: fenyegető fizetésképtelenség + hitelezői érdekek sérelme + felszámolással megszűnés.",
    ],
    mustKnowNumbers: [
      { label: "VTV max. határozott ideje", value: "5 év" },
      { label: "VTV kényszer-lemondás hatálya", value: "60. nap" },
      { label: "Belső kárigény elévülése", value: "5 év" },
      { label: "Kötelező FEB (1/3 dolgozó)", value: "> 200 fő" },
      { label: "Kötelező könyvvizsgáló", value: "> 600M Ft ÉS > 50 fő" },
    ],
  },
  {
    topicId: "kkt-bt",
    title: "Közkereseti Társaság (Kkt.) & Betéti Társaság (Bt.)",
    oneLiner:
      "Jogi személyiségű személyegyesítő cégek (min. 2 fő, tőkeminimum nincs); a Kkt.-tag és Bt.-beltag mögöttesen, korlátlanul és egyetemlegesen felel.",
    sections: [
      {
        heading: "Tagok köre & Felelősségi szabályok",
        bullets: [
          "Felelősséghalmozódás tilalma: kiskorú, EV, köztulajdonú szerv (önkormányzat/költségvetési szerv) és másik Kkt./Bt. NEM lehet Kkt.-tag vagy Bt.-beltag! (Kültag viszont bárki lehet.)",
          "Elsődlegesen maga a cég felel teljes vagyonával! Mögöttes felelősség = Kkt.-tagok és Bt.-beltagok korlátlanul és egyetemlegesen; Bt.-kültag a hitelezőknek nem felel.",
          "Belépő tag: minden korábbi tartozásért is felel (belső TSZ-korlátozás 3. féllel szemben hatálytalan). Kilépő tag: 5 évig felel a kilépés előtti tartozásokért!",
        ],
      },
      {
        heading: "Szervezet, Ügyvezetés & Vagyon",
        bullets: [
          "Jegyzett tőke kötelező (nincs minimum), minden tagnak (kültagnak is!) kötelező hozzájárulást teljesíteni; ha felszólításra sem adja, tagsága ex lege megszűnik.",
          "Tagok gyűlése: informális, ¾-es szótöbbséggel bármiben elvonhat hatáskört; TSZ-módosítás, átalakulás, megszűnés = egyhangú!",
          "Ügyvezető KIZÁRÓLAG tag lehet (külső nem-tag tilos!); főszabály szerint minden tag önállóan ügyvezető.",
        ],
      },
      {
        heading: "Kilépés, Átruházás & Bt. Megszűnése",
        bullets: [
          "Rendes felmondás: 3 hónap, írásban, indoklás nélkül; elszámolás: megszűnéskori vagyonból arányosan, 3 hónapon belül pénzben.",
          "Részesedés átruházása: minden tag beleegyezése (egyhangú TSZ-módosítás) kell! Az új tag átveszi a felelősséget -> az átruházó felelőssége megszűnik.",
          "Bt. beltag/kültag hiánya: 6 hónap pótlásra vagy Kkt.-vá alakulásra; az átmeneti 6 hónap alatt a kültagok felelőssége a beltagéval azonos (korlátlan)!",
        ],
      },
    ],
    zhTraps: [
      "Kültagot NEM lehet vagyoni hozzájárulás nélkül felvenni (cégbíróság elutasítja).",
      "Külső szakember (nem-tag) NEM lehet Kkt./Bt. ügyvezetője (és VTV max. 5 év lehet, 8 év nem).",
      "Kkt.-ből kilépett tag 5 évig felel a régi tartozásokért, átruházónál viszont az új tag átveszi!",
      "Ha eltűnik a Bt. egyetlen beltagja, az átmeneti 6 hónapban a kültag korlátlanul felel!",
    ],
    mustKnowNumbers: [
      { label: "Kilépő tag utófelelőssége", value: "5 év" },
      { label: "Rendes felmondási idő", value: "3 hónap" },
      { label: "Pénzbeli elszámolási határidő", value: "3 hónap" },
      { label: "Bt. beltag/kültag pótlás", value: "6 hónap" },
      { label: "Hatáskörelvonási többség", value: "¾-es szótöbbség" },
    ],
  },
  {
    topicId: "kft-rt",
    title: "Kft., Zrt. és Nyrt. Működése & Kulcsszabályai",
    oneLiner:
      "Korlátozott felelősségű tőkés formák: Kft. (3M Ft / 100e Ft üzletrész, nem értékpapír), Zrt. (5M Ft) és Nyrt. (20M Ft tőzsdei részvény).",
    sections: [
      {
        heading: "Kft. Alapítás, Feltőkésítés & Üzletrész",
        bullets: [
          "Zártkörű (toborzás tilos); Alapító okirat (1 fő) vagy TSZ (2+ fő); min. 3M Ft törzstőke, min. 100e Ft törzsbetét (2022 óta 1 tagnak több is lehet; kiskorú/Bt. is lehet tag).",
          "Feltőkésítés (2022): kp 0 Ft is lehet alapításkor (addig tilos az osztalék, és a tag felel a hátralék erejéig!), határidő: 2. teljes üzleti évi beszámolótól + 3 hó. Apport ≥50% -> azonnal, <50% -> max. 3 év.",
          "Üzletrész NEM értékpapír; tagok közt szabadon átruházható. Kívülállóra pénzért: teljes törzsbetét befizetése + elővásárlás (1. Tagok -> 2. Kft. -> 3. Taggyűlés kijelöltje).",
          "Pótbefizetés = veszteségpótlás (nem törzstőke!), mellékszolgáltatás = személyes munkavégzés; saját üzletrész max. 1 év (egyszemélyesnél tilos!).",
        ],
      },
      {
        heading: "Kft. Taggyűlés, Osztalék & Egyszemélyes Kft.",
        bullets: [
          "Taggyűlés formális (jegyzőkönyv, határozatok könyve), megismételt ülés 3–15 napon belül (diszpozitív); ügyvezető külső személy is lehet.",
          "Osztalék = éves beszámolóval együtt (tárgyévi eredmény + szabad eredménytartalék); év közben közbenső mérleggel osztalékelőleg (visszafizetési kötelezettséggel).",
          "Egyszemélyes Kft.: nincs taggyűlés, nincs saját üzletrész; tag és Kft. közti szerződés kötelezően közokirat vagy teljes bizonyító erejű magánokirat.",
        ],
      },
      {
        heading: "Zrt. vs. Nyrt. — Alapítás, Közgyűlés & Irányítás",
        bullets: [
          "Csak zártkörű alapítás; Zrt. min. 5M Ft, Nyrt. min. 20M Ft. Kp min. 25% alapításkor (többi 1 év); apport <25% -> max. 3 év; arány 30–70%.",
          "Zrt.: nyomdai v. dematerializált, átruházás korlátozható, közgyűlés meghívó 15 nap (megismételt 3–21 nap), levélszavazás is lehet, igazgatóság v. vezérigazgató.",
          "Nyrt. (tőzsdei): CSAK dematerializált, átruházás NEM korlátozható, honlapon 30 napos meghívó (megismételt 10–21 nap), levélszavazás nincs. Dualista (Igazgatóság + FEB) v. Monista (Igazgatótanács) + kötelező Auditbizottság & Könyvvizsgáló; BÉT 'tartsd be vagy magyarázd' elv.",
        ],
      },
    ],
    zhTraps: [
      "Pótbefizetésből SOHA nem emelhető törzstőke, és szavazategyenlőségnél (2–2) elbukik a határozat!",
      "Egyszemélyes Kft. NEM szerezhet saját üzletrészt!",
      "Nyrt.-ben tilos VTV/FEB-tag kijelölő és elővásárlási elsőbbségi részvény; többszörös szavazat max. 10x.",
      "Figyelj a 3 megismételt ülésre: Kft. 3–15 nap, Zrt. 3–21 nap (meghívó 15 nap), Nyrt. 10–21 nap (meghívó 30 nap)!",
    ],
    mustKnowNumbers: [
      { label: "Kft. törzstőke / törzsbetét min.", value: "3M Ft / 100e Ft" },
      { label: "Kft. feltőkésítési véghatáridő", value: "2. teljes év + 3 hó" },
      { label: "Zrt. vs. Nyrt. alaptőke min.", value: "5M Ft vs. 20M Ft" },
      { label: "Rt. alapítási kp minimum", value: "25% (többi 1 év)" },
      { label: "Közgyűlési meghívó (Zrt. / Nyrt.)", value: "15 nap / 30 nap" },
      { label: "Saját üzletrész / öröklés megváltás", value: "max. 1 év / 30 nap" },
    ],
  },
  {
    topicId: "megszunes",
    title: "Jogutódlás, Megszűnés, Csőd & Felszámolás",
    oneLiner:
      "Jogutódlással (átalakulás, egyesülés, szétválás — 2024: leválás!) a cég átörökíti vagyonát; jogutód nélkül végelszámolás, kényszertörlés vagy felszámolás zárja le.",
    sections: [
      {
        heading: "Jogutódlás (Átalakulás, Egyesülés, Szétválás)",
        bullets: [
          "Átalakulás = formaváltás (1->1). Egyesülés = Beolvadás (egyik marad) vagy Összeolvadás (új jön létre).",
          "Szétválás = Kiválás (jogelőd marad, új tagok/rész), Különválás (jogelőd megszűnik, több új cég), Leválás (2024: jogelőd marad, új jogutód egyedüli tagja maga a szétváló cég!).",
          "Tilos átalakulni: előtársaságként, nem teljesített vagyoni hozzájárulással, végelszámolás/felszámolás/csőd alatt. Kényszerátalakulás: 2 egymást követő mínuszos saját tőke-év után 60 nap döntésre (v. 3 hó tőkepótlásra).",
        ],
      },
      {
        heading: "Végelszámolás (v.a.) & Kényszertörlés",
        bullets: [
          "Végelszámolás: fizetőképes cég ¾-es szótöbbséggel (40 napos hitelezői felhívás, likvidációs hányad, max. 3 év).",
          "Kényszertörlés 3 oka: NAV adószámtörlés; eredménytelen törvényességi felügyelet; 3 éven túl elhúzódott végelszámolás.",
          "Kényszertörlés 60 napos felhívása: nincs bejelentés (törlés / vagyonfelosztás); van bejelentés + vagyontalan (törlés + eltiltás); van bejelentés + költségfedezet vagy fedezetelvonás -> FELSZÁMOLÁS!",
        ],
      },
      {
        heading: "Csőd (cs.a.), Felszámolás (f.a.) & 7-es Hitelezői Sorrend",
        bullets: [
          "Csőd (Törvényszék): reorganizáció moratóriummal és csődegyezséggel (ha meghiúsul -> hivatalból felszámolás).",
          "Felszámolás: 1. bírósági szakasz (45 napos fizetési haladék kérhető); 2. Cégközlöny közzététel -> 'f.a.', tulajdonosok jogai megszűnnek, csak a felszámoló nyilatkozik, minden tartozás lejárttá válik; 40 nap / 180 nap jogvesztő bejelentés.",
          "7-es sorrend: 1. Felszámolási költség (munkabér/végkielégítés) -> 2. Tartásdíj/járadék -> 3. Magánszemély nem gazdasági követelése -> 4. Adók, járulékok -> 5. Egyéb követelések -> 6. Kamat, pótlék, bírság -> 7. VTV, vezető állású, többségi tag & hozzátartozó.",
        ],
      },
    ],
    zhTraps: [
      "A 3. helyen álló magánszemélyi nem-gazdasági követelés MEGELŐZI a 4. helyen álló állami adókat!",
      "2024-es LEVÁLÁS: a szétváló cég vagyonával úgy alapít új céget, hogy annak EGYEDÜLI tagja maga a szétváló cég lesz.",
      "Törlés után 5 évig még perelhető a tag (korlátozottnál felosztott vagyonmaradványig, korlátlannál korlátlanul) és a VTV (wrongful trading).",
      "Ha még nincs befizetve minden törzsbetét, a cég TILOSAN alakulna át!",
    ],
    mustKnowNumbers: [
      { label: "Végelszámolás többség / max. idő", value: "¾-es / max. 3 év" },
      { label: "Végelszámolási / felszámolási bejelentés", value: "40 nap (jogvesztő: 180 nap)" },
      { label: "Kényszertörlési felhívás", value: "60 nap" },
      { label: "Kényszerátalakulás", value: "2 év -> 60 nap / 3 hó" },
      { label: "Adós fizetési haladéka", value: "45 nap" },
      { label: "Törlés utáni igényérvényesítés", value: "5 év" },
    ],
  },
];
