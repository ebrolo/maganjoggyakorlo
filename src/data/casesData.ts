import { DocumentInspectorChallenge, LegalCase } from "./types";

export const documentChallenges: DocumentInspectorChallenge[] = [
  {
    id: "doc-1-karikas-szem",
    topicId: "gt-alapitas",
    isOriginalSlide: true,
    slideSource: "5. ea (Alapítás) – 18. dia",
    title: "Karikás Szem Informatikai Bt. társasági szerződése",
    docType: "Társasági szerződés (alapítási tervezet)",
    intro:
      "A Karikás Szem Informatikai Bt. alapítói cégbejegyzésre nyújtják be az alábbi 7 pontos társasági szerződést. Vizsgáld át záradékonként, hogy a cégbíróság bejegyezné-e, vagy hiánypótlásra/elutasításra szorul!",
    clauses: [
      {
        id: "doc1-c1",
        label: "1. pont – Teljes cégnév",
        text: "A társaság cégneve: Karikás Szem Informatikai Bt.",
        isValid: false,
        reasonOptions: [
          {
            id: "doc1-c1-r1",
            text: "Kettős hiba: a teljes cégnévben a cégformát kötelező kiírni („Betéti Társaság”), továbbá az „Informatikai” szó sérti a cégvalódiság elvét az 5. pontbeli ruházati/papíripari tevékenységek mellett.",
            isCorrect: true,
          },
          {
            id: "doc1-c1-r2",
            text: "A „Karikás Szem” vezérszó sérti a cégszabatosságot, mert Bt. nevében kötelező legalább az egyik beltag családi nevét feltüntetni.",
            isCorrect: false,
          },
          {
            id: "doc1-c1-r3",
            text: "Teljes cégnévben egyáltalán nem szerepelhet tevékenységre utaló szó, kizárólag a vezérszó és a cégforma állhat benne.",
            isCorrect: false,
          },
        ],
        explanation:
          "A teljes cégnévben a cégformát nem lehet rövidíteni („Betéti Társaság” szükséges). Emellett az „Informatikai” utalás megtévesztő, így sérti a cégvalódiság elvét, hiszen a cég egyetlen informatikai tevékenységet sem vett fel az 5. pontban.",
        lawTrap: "Teljes cégnév (kiírt cégforma) + Cégvalódiság elve",
      },
      {
        id: "doc1-c2",
        label: "2. pont – Rövidített cégnév",
        text: "Rövidített cégnév: Karikás Inf. Bt.",
        isValid: false,
        reasonOptions: [
          {
            id: "doc1-c2-r1",
            text: "A rövidített cégnév kizárólag a teljes vezérszóból és a cégforma rövidítéséből állhat (helyesen: „Karikás Szem Bt.”); a vezérszó nem csonkolható és tevékenységre utalás sem maradhat benne.",
            isCorrect: true,
          },
          {
            id: "doc1-c2-r2",
            text: "A rövidített cégnévben az „Informatikai” szót teljes terjedelmében ki kell írni, az „Inf.” rövidítés helyesírási okból jogszerűtlen.",
            isCorrect: false,
          },
          {
            id: "doc1-c2-r3",
            text: "Bt. egyáltalán nem adhat meg rövidített cégnevet, ez kizárólag Kft. és Nyrt. alapításakor választható.",
            isCorrect: false,
          },
        ],
        explanation:
          "A rövidített cégnév szabálya szigorú: vezérszó + cégforma rövidített toldata. A „Karikás Szem” vezérszó nem csonkolható „Karikás”-ra, és tevékenységre utaló szó (sem „Informatikai”, sem „Inf.”) nem szerepelhet benne.",
        lawTrap: "Rövidített cégnév = Teljes vezérszó + Cégforma toldat",
      },
      {
        id: "doc1-c3",
        label: "3. pont – Székhely",
        text: "A társaság székhelye: 4032 Debrecen, Vezér u. 200.",
        isValid: true,
        explanation:
          "Jogszerű rendelkezés: a társaság pontos magyarországi közterületi címmel jelölte meg a székhelyét (bejegyzett irodáját), amelyet cégtáblával kell ellátni.",
        lawTrap: "Valós cím jogszerű; kizárólag a postafiók (Pf.) tiltott.",
      },
      {
        id: "doc1-c4",
        label: "4. pont – „Telephely” megjelölése",
        text: "A társaság telephelye: 4211 Ebes, Fő út 1. sz.",
        isValid: false,
        reasonOptions: [
          {
            id: "doc1-c4-r1",
            text: "Mivel a társaság székhelye Debrecenben van, a más településen (Ebesen) található tevékenységvégzési hely nem telephely, hanem fióktelep.",
            isCorrect: true,
          },
          {
            id: "doc1-c4-r2",
            text: "Egy Betéti Társaság csak a székhelyén működhet, sem telephelyet, sem fióktelepet nem létesíthet.",
            isCorrect: false,
          },
          {
            id: "doc1-c4-r3",
            text: "A telephelyet tilos beírni a társasági szerződésbe, azt utólag, külön okirat nélkül kell bejelenteni a NAV-hoz.",
            isCorrect: false,
          },
        ],
        explanation:
          "A székhellyel azonos közigazgatási egységben (Debrecen) lévő tevékenységvégzési hely a telephely; a székhelytől eltérő településen (Ebes) található egység viszont fióktelep!",
        lawTrap: "Azonos település = Telephely | Más település = Fióktelep",
      },
      {
        id: "doc1-c5",
        label: "5. pont – Tevékenységi körök",
        text: "A társaság főtevékenységi köre: 1411 bőrruházat gyártása. Egyéb tevékenységi köre: 1412 papírgyártás, 4765 játék-kiskereskedelem, 7410 divat-formatervezés.",
        isValid: true,
        explanation:
          "Önmagában ez a pont jogszerű: egy társaságnak kötelező megjelölnie egy főtevékenységet TEÁOR-kóddal, és mellette szabadon felvehet több, egymástól eltérő egyéb tevékenységi kört is (az 1. pont hibája volt, hogy a cégnévvel ez nem állt összhangban).",
        lawTrap: "Több eltérő TEÁOR-kód együttes felvétele teljesen megengedett.",
      },
      {
        id: "doc1-c6",
        label: "6. pont – Képviselet és cégjegyzés",
        text: "A társaság képviselete: kizárólag a két cégvezető rendelkezik képviseleti joggal. Szép Laura cégvezető cégjegyzési joga önálló, míg Katona Kálmán cégvezető cégjegyzési joga együttes.",
        isValid: false,
        reasonOptions: [
          {
            id: "doc1-c6-r1",
            text: "Kettős hiba: a cégvezető nem zárhatja ki a vezető tisztségviselő (ügyvezető) törvényes képviseleti jogát, továbbá az együttes cégjegyzésnél meg kell jelölni, kivel együttesen jogosult aláírni.",
            isCorrect: true,
          },
          {
            id: "doc1-c6-r2",
            text: "Bt.-ben cégvezető egyáltalán nem nevezhető ki, az kizárólag részvénytársaságoknál létező tisztség.",
            isCorrect: false,
          },
          {
            id: "doc1-c6-r3",
            text: "Egy cégben minden cégjegyzésre jogosult személynek kizárólag önálló vagy kizárólag együttes aláírási joga lehet, a kettő nem keverhető.",
            isCorrect: false,
          },
        ],
        explanation:
          "A vezető tisztségviselő (Bt.-nél az ügyvezető tag) törvényes képviseleti joga nem vonható el a cégvezetők javára. Emellett Katona Kálmán együttes cégjegyzése értelmezhetetlen társ-aláíró kijelölése nélkül.",
        lawTrap: "VTV képviselete nem zárható ki + Együttes cégjegyzéshez pár kell",
      },
      {
        id: "doc1-c7",
        label: "7. pont – Jegyzett tőke és apport",
        text: "A társaság jegyzett tőkéje 100.000 Ft, amely 50.000 Ft készpénzből és 50.000 Ft apportból áll. A nem pénzbeli hozzájárulást az egyik tag személyes közreműködése jelenti.",
        isValid: false,
        reasonOptions: [
          {
            id: "doc1-c7-r1",
            text: "A tag munkavégzésre vagy személyes közreműködésre irányuló kötelezettségvállalása nem lehet apport (nem pénzbeli vagyoni hozzájárulás).",
            isCorrect: true,
          },
          {
            id: "doc1-c7-r2",
            text: "A Bt. jegyzett tőkéjének legalább 500.000 Ft-nak kell lennie, így a 100.000 Ft-os össztőke eleve kevés.",
            isCorrect: false,
          },
          {
            id: "doc1-c7-r3",
            text: "Bt.-ben az apport aránya legfeljebb a jegyzett tőke 30%-a lehet, 50% nem pénzbeli hozzájárulás tilos.",
            isCorrect: false,
          },
        ],
        explanation:
          "Bár Bt.-nél nincs tőkeminimum (a 100.000 Ft rendben van), a tag személyes közreműködése / munkavégzése kifejezetten tiltott apporttárgy! Apport csak forgalomképes, vagyoni értékkel bíró dolog, vagyoni értékű jog vagy elismert követelés lehet.",
        lawTrap: "Személyes közreműködés / munkavégzés ≠ Apport!",
      },
    ],
    summaryTakeaway:
      "A 7 pontból csak kettő jogszerű (3. székhely és 5. TEÁOR-felsorolás). Az 5 hiba klasszikus ZH-csapda: teljes vs. rövidített cégnév, cégvalódiság, telephely vs. fióktelep, VTV kizárásának tilalma + pár nélküli együttes aláírás, valamint személyes közreműködés mint tiltott apport.",
  },
  {
    id: "doc-2-kufar-kft",
    topicId: "gt-szervezet",
    isOriginalSlide: true,
    slideSource: "5. ea (Szervezet) – 8. dia",
    title: "KUFÁR Kft. taggyűlési jegyzőkönyve",
    docType: "Taggyűlési jegyzőkönyv",
    intro:
      "Az azonos szavazati joggal rendelkező, 4 tagú debreceni KUFÁR Kft. taggyűlését Okos Márton ügyvezető írásbeli meghívóval hívta össze. Vizsgáld felül a jegyzőkönyv 5 elemét jogszerűségi szempontból!",
    clauses: [
      {
        id: "doc2-c1",
        label: "1. Összehívás és határozatképesség",
        text: "Okos Márton ügyvezető az ülést írásbeli meghívóval hívta össze (napirend: 1. Éves beszámoló elfogadása, 2. Telephely létesítése, 3. Székhely módosítása). A 4 egyenlő szavazati jogú tagból 3 fő van jelen (Okos Márton, Kiss Annabella, Nagy Ákos).",
        isValid: true,
        explanation:
          "Jogszerű: a taggyűlést az ügyvezető hívja össze írásbeli meghívóval, megjelölve a napirendi pontokat. A 4 egyenlő szavazati jogú tagból 3 fő jelenléte (75% > 50%) biztosítja a határozatképességet.",
        lawTrap: "Határozatképesség: leadható szavazatok több mint fele jelen van.",
      },
      {
        id: "doc2-c2",
        label: "2. 1. napirendi pont – Éves beszámoló",
        text: "A jelenlévő 3 tag egyhangúan elfogadta a KUFÁR Kft. éves számviteli beszámolóját.",
        isValid: true,
        explanation:
          "Jogszerű: az éves beszámoló elfogadása szerepelt a meghívó napirendjén, a taggyűlés határozatképes, és a jelenlévők egyhangú (egyszerű szótöbbséget bőven teljesítő) döntést hoztak.",
      },
      {
        id: "doc2-c3",
        label: "3. 1. napirendi pont – Ügyvezető újraválasztása",
        text: "A tagok egyúttal Okos Mártont újabb 5 évre megválasztották ügyvezetővé, aki a tisztséget köszönettel elfogadja.",
        isValid: false,
        reasonOptions: [
          {
            id: "doc2-c3-r1",
            text: "Az ügyvezető-választás nem szerepelt a meghívó napirendi pontjai között; napirenden kívül csak akkor lehet határozni, ha valamennyi tag jelen van és egyhangúlag hozzájárul.",
            isCorrect: true,
          },
          {
            id: "doc2-c3-r2",
            text: "Ügyvezető egy Kft.-ben legfeljebb 3 év határozott időre választható, és a korábbi ügyvezető nem választható újra.",
            isCorrect: false,
          },
          {
            id: "doc2-c3-r3",
            text: "Okos Márton összeférhetetlenség miatt nem szavazhat saját maga újraválasztásáról, emiatt a határozat érvénytelen.",
            isCorrect: false,
          },
        ],
        explanation:
          "Bár az 5 éves időtartam és az újraválasztás önmagában jogszerű, a meghívóban nem szereplő kérdést tilos tárgyalni, amíg nem minden tag (mind a 4 fő) van jelen és járul hozzá egyhangúan a napirend kiegészítéséhez.",
        lawTrap: "Napirendhez kötöttség (100%-os jelenlét hiányában tilos napirenden kívül dönteni)",
      },
      {
        id: "doc2-c4",
        label: "4. 2. napirendi pont – „Telephely” Hajdúszoboszlón",
        text: "A tagok egy tartózkodás mellett úgy döntöttek, hogy a debreceni Kft. új telephelye Hajdúszoboszló, Hősök tere 8. sz. alatt lesz.",
        isValid: false,
        reasonOptions: [
          {
            id: "doc2-c4-r1",
            text: "Kettős hiba: a székhelytől eltérő településen (Hajdúszoboszlón) fekvő hely fióktelep (nem telephely), ráadásul a TSZ-módosításhoz 3/4-es minősített többség kell, a tartózkodás mellett leadott 2 igen ezt nem éri el.",
            isCorrect: true,
          },
          {
            id: "doc2-c4-r2",
            text: "A tartózkodás igennel ér fel a taggyűlésen, ezért a szavazati arány jogszerű, csak az épület helyrajzi számát felejtették ki.",
            isCorrect: false,
          },
          {
            id: "doc2-c4-r3",
            text: "Hajdúszoboszló és Debrecen ugyanabban a vármegyében fekszik, ezért az ügyvezető egyedül is dönthetett volna taggyűlés nélkül.",
            isCorrect: false,
          },
        ],
        explanation:
          "Egyrészt a más településen (Hajdúszoboszlón) létesített egység fióktelep, másrészt a létesítő okirat módosításához legalább 3/4-es minősített szótöbbség szükséges (a 4 tagból legalább 3 igen szavazat kellett volna, a tartózkodás nem igen szavazat).",
        lawTrap: "Fióktelep ≠ Telephely + TSZ-módosítás 3/4-es küszöbe",
      },
      {
        id: "doc2-c5",
        label: "5. 3. napirendi pont – Székhely áthelyezése",
        text: "A társaság székhelyét a jelenlévő tagok egyhangúan az alábbi címre teszik át: Debrecen, Pf. 25.",
        isValid: false,
        reasonOptions: [
          {
            id: "doc2-c5-r1",
            text: "Postafiók (Pf. 25.) nem lehet gazdasági társaság székhelye; a székhelynek valós, cégtáblával jelölhető közterületi ingatlancímnek kell lennie.",
            isCorrect: true,
          },
          {
            id: "doc2-c5-r2",
            text: "Székhelymódosításhoz a Ptk. szerint egyhangú határozat kell az összes tagtól, a 3/4-es szavazatarány nem elegendő.",
            isCorrect: false,
          },
          {
            id: "doc2-c5-r3",
            text: "Debreceni Kft. székhelyét kizárólag másik településre lehet áthelyezni, városon belül nem módosítható.",
            isCorrect: false,
          },
        ],
        explanation:
          "Postafiók kizárólag postai kézbesítési címként működik a postán, nem alkalmas székhelynek: a cég székhelyének létező, cégtáblával megjelölt ingatlannak kell lennie.",
        lawTrap: "Postafiók (Pf.) sosem lehet székhely!",
      },
    ],
    summaryTakeaway:
      "A KUFÁR Kft. jegyzőkönyvéből csak az összehívás/határozatképesség és az éves beszámoló elfogadása jogszerű. Elhasalt az ügyvezető-választás (napirenden kívüli volt távollevő tag mellett), a hajdúszoboszlói „telephely” (fióktelep + hiányzó 3/4-es szótöbbség) és a postafiókos székhely.",
  },
  {
    id: "doc-3-debreceni-kft-okt6",
    topicId: "kft-rt",
    isOriginalSlide: true,
    slideSource: "10. ea (Kft.) – 17. dia",
    title: "4 fős debreceni Kft. október 6-i taggyűlése",
    docType: "Taggyűlési jegyzőkönyv és Határozatok könyve",
    intro:
      "Egy 4 fős, azonos törzsbetéttel és egyenlő tagsági jogokkal rendelkező debreceni Kft. (üzleti év = naptári év) 2024. október 6-án teljes létszámmal taggyűlést tartott. Vizsgáld meg az eljárás és a határozatok minden pontját!",
    clauses: [
      {
        id: "doc3-c1",
        label: "1. Meghívó és teljes részvétel",
        text: "A 2024. október 6-i taggyűlést írásbeli meghívóval hívták össze (1. pont: törzstőke-emelés pótbefizetésből; 2. pont: 3M Ft osztalék kifizetése 3 tagnak), és azon mind a 4 tag megjelent.",
        isValid: true,
        explanation:
          "Eljárásjogilag az írásbeli meghívó és mind a 4 tag jelenléte (100%-os határozatképesség) jogszerű – ez azonban nem gyógyítja meg a meghirdetett pontok tartalmi jogszabálysértéseit.",
      },
      {
        id: "doc3-c2",
        label: "2. 1. határozat – Törzstőke-emelés pótbefizetésből",
        text: "1. napirendi pont: 2 igen és 2 nem szavazat mellett a tagok megszavazzák a törzstőke 1 millió Ft-tal történő megemelését a tagok kötelező pótbefizetéséből.",
        isValid: false,
        reasonOptions: [
          {
            id: "doc3-c2-r1",
            text: "Kétszeresen jogszerűtlen: a pótbefizetés csak veszteség fedezésére szolgál (nem növelheti a törzstőkét), továbbá a 2 igen / 2 nem szavazatarány sem a 3/4-es TSZ-módosítási, sem az egyszerű többséget nem éri el.",
            isCorrect: true,
          },
          {
            id: "doc3-c2-r2",
            text: "Szavazategyenlőség esetén az idősebb tag szavazata dönt, így csak az a gond, hogy a pótbefizetés összegét nem osztották el napra pontosan.",
            isCorrect: false,
          },
          {
            id: "doc3-c2-r3",
            text: "Törzstőkét szabadon lehet pótbefizetésből emelni, de ehhez a 4 tagból legalább 3 igen szavazat lett volna szükséges.",
            isCorrect: false,
          },
        ],
        explanation:
          "A pótbefizetés kizárólag a társaság veszteségeinek pótlására rendelhető el (ha a TSZ előre szabályozza), és soha nem számít bele a törzsbetétbe vagy a törzstőkébe! Ráadásul a 2–2 arány még egyszerű szótöbbségnek sem minősül, nemhogy a törzstőke-emeléshez szükséges 3/4-nek.",
        lawTrap: "Pótbefizetés ≠ Törzstőke-emelés + 2:2 arány = Elutasított javaslat",
      },
      {
        id: "doc3-c3",
        label: "3. 2. határozat – Október 6-i osztalékfizetés",
        text: "2. napirendi pont: 2024. október 6-án (a naptári évvel azonos üzleti év közben) 3 igen és 1 nem szavazattal megszavazták 3 millió Ft osztalék kifizetését.",
        isValid: false,
        reasonOptions: [
          {
            id: "doc3-c3-r1",
            text: "Év közben (október 6-án) osztalék nem fizethető: osztalékról kizárólag az éves számviteli beszámoló elfogadásával egyidejűleg lehet dönteni; év közben legfeljebb osztalékelőleg fizethető közbenső mérleg alapján.",
            isCorrect: true,
          },
          {
            id: "doc3-c3-r2",
            text: "Osztalékról az üzleti év bármelyik hónapjában lehet dönteni, amíg legalább 3/4-es minősített szótöbbség támogatja.",
            isCorrect: false,
          },
          {
            id: "doc3-c3-r3",
            text: "Kft.-ben osztalék kifizetéséhez a taggyűlés valamennyi tagjának egyhangú szavazata kötelező.",
            isCorrect: false,
          },
        ],
        explanation:
          "Mivel a cég üzleti éve megegyezik a naptári évvel, október 6. évközi időpont. Év közben nem állapítható meg végleges osztalék – két éves beszámoló között csak osztalékelőleg adható, szigorúan közbenső mérleg alátámasztásával.",
        lawTrap: "Osztalék = Éves beszámolóval egyszerre | Év közben = csak osztalékelőleg közbenső mérleggel",
      },
      {
        id: "doc3-c4",
        label: "4. 2. határozat – Osztalék csak 3 tagnak",
        text: "Az egyenlő törzsbetéttel és azonos tagsági jogokkal rendelkező 4 tag közül a 3 millió Ft osztalék kifizetését egyenlő mértékben kizárólag 3 tag részére szavazták meg.",
        isValid: false,
        reasonOptions: [
          {
            id: "doc3-c4-r1",
            text: "Azonos törzsbetétek és egyenlő tagsági jogok mellett (eltérő TSZ-rendelkezés, elsőbbségi üzletrész hiányában) az osztalék minden tagot arányosan megillet, a 4. tagot nem lehet kizárni.",
            isCorrect: true,
          },
          {
            id: "doc3-c4-r2",
            text: "Aki a szavazáson nemmel szavaz az osztalékra, az automatikusan lemond a saját osztalékrészéről a többiek javára.",
            isCorrect: false,
          },
          {
            id: "doc3-c4-r3",
            text: "A többségi tulajdonosok egyszerű határozattal bármikor elvonhatják a kisebbségi tag az évi nyereségrészesedését.",
            isCorrect: false,
          },
        ],
        explanation:
          "Az osztalék a tagot az adózott eredményből a törzsbetétje arányában illeti meg (ha a TSZ nem hozott létre osztalékelsőbbségi üzletrészt). A 4. tag kihagyása súlyosan jogsértő.",
        lawTrap: "Egyenlő törzsbetét = Arányos osztalék minden tagnak",
      },
      {
        id: "doc3-c5",
        label: "5. Napirenden kívüli ügyvezető-választás és Határozatok könyve",
        text: "Emellett Fruska Kitti cselekvőképes tagot megválasztották ügyvezetővé (bár a meghívóban nem szerepelt), majd a határozatokat még a taggyűlés napján bevezették a Határozatok könyvébe.",
        isValid: false,
        reasonOptions: [
          {
            id: "doc3-c5-r1",
            text: "Bár a Határozatok könyvébe vezetés helyes, a meghívóban nem szereplő ügyvezető-választás napirendbe vételéhez a jelen lévő mind a 4 tag kifejezett, egyhangú hozzájárulása szükséges.",
            isCorrect: true,
          },
          {
            id: "doc3-c5-r2",
            text: "Fruska Kitti azért nem választható ügyvezetővé, mert egy Kft. saját tagja nem töltheti be az ügyvezetői tisztséget.",
            isCorrect: false,
          },
          {
            id: "doc3-c5-r3",
            text: "A Határozatok könyvébe kizárólag a cégbírósági jóváhagyást követően, 15 nap elteltével szabad bejegyezni a határozatokat.",
            isCorrect: false,
          },
        ],
        explanation:
          "A Határozatok könyvébe vezetés haladéktalanul kötelező és jogszerű, valamint az ügyvezető tag is lehet. Viszont a meghívón kívüli tárgyhoz 100%-os jelenlét esetén is igazoltan egyhangú napirend-kiegészítő döntés kell.",
        lawTrap: "100%-os jelenlét mellett is szükséges az egyhangú napirend-kiegészítés",
      },
    ],
    summaryTakeaway:
      "Klasszikus Kft.-s vizsgafeladat: a 2:2 szavazat nem szótöbbség, a pótbefizetésből nem lehet törzstőkét emelni, október 6-án nincs osztalék (csak előleg közbenső mérleggel), 4 egyenlő tagból nem zárható ki 1 az osztalékból, és a meghívón kívüli ügyvezető-választáshoz is egyhangú napirend-kiegészítés kell.",
  },
  {
    id: "doc-4-haromtagu-kft",
    topicId: "kft-rt",
    isOriginalSlide: true,
    slideSource: "10. ea (Kft.) – 16. dia",
    title: "3 tagú Kft. társasági szerződése (Ködös Idő Bt. & Kedves Róza)",
    docType: "Kft. társasági szerződés (tagjegyzék és törzstőke)",
    intro:
      "Három alapító közösen kíván létrehozni egy Kft.-t az alábbi személyi összetétellel és törzsbetétekkel. Elemezd mind az 5 rendelkezést!",
    clauses: [
      {
        id: "doc4-c1",
        label: "1. tag – Nagy Ramóna (20 éves)",
        text: "1. tag: Nagy Ramóna, 20 éves cselekvőképes személy; törzsbetét értéke 500.000 Ft, szavazatszám 5 db.",
        isValid: true,
        explanation:
          "Jogszerű: nagykorú, cselekvőképes természetes személy minden további feltétel nélkül lehet Kft. tagja, és az 500.000 Ft-os törzsbetét teljesíti a 100.000 Ft-os tagonkénti minimumot.",
      },
      {
        id: "doc4-c2",
        label: "2. tag – Ködös Idő Betéti Társaság",
        text: "2. tag: Ködös Idő Betéti Társaság; törzsbetét értéke 2.000.000 Ft, szavazatszám 20 db.",
        isValid: true,
        explanation:
          "Jogszerű! Gyakori ZH-csapda: a Kft. korlátolt felelősségű társaság, ezért egy Bt. (vagy másik Kft., Kkt.) jogi személyként akadálytalanul lehet Kft. tagja. (A tilalom csak fordítva él: jogi személy nem lehet Kkt. tagja vagy Bt. beltagja.)",
        lawTrap: "Bt. LEHET Kft. tagja!",
      },
      {
        id: "doc4-c3",
        label: "3. tag – Kedves Róza (13 éves) törzsbetéte",
        text: "3. tag: Kedves Róza, 13 éves kiskorú; törzsbetét értéke 20.000 Ft.",
        isValid: false,
        reasonOptions: [
          {
            id: "doc4-c3-r1",
            text: "Bár a 13 éves kiskorú lehet Kft. tagja (korlátozott felelőssége miatt), a Kft.-ben minden tag törzsbetétjének el kell érnie a legalább 100.000 Ft-os minimumot.",
            isCorrect: true,
          },
          {
            id: "doc4-c3-r2",
            text: "14 év alatti cselekvőképtelen kiskorú egyáltalán nem lehet Kft. tagja, még törvényes képviselő útján sem.",
            isCorrect: false,
          },
          {
            id: "doc4-c3-r3",
            text: "Kiskorú alapító tag törzsbetétjének minimuma a vagyonvédelem miatt 500.000 Ft.",
            isCorrect: false,
          },
        ],
        explanation:
          "Kiskorú személy korlátolt felelősségű társaság (Kft., Rt., Bt. kültag) tagja lehet a törvényes képviselője eljárásával! A hiba itt az összegben van: Kft.-ben a törzsbetét legkisebb mértéke 100.000 Ft.",
        lawTrap: "Kft. tagonkénti törzsbetét-minimum: 100.000 Ft",
      },
      {
        id: "doc4-c4",
        label: "4. záradék – Kedves Róza szavazati joga",
        text: "Kedves Róza (13 éves) tagnak a társaságban szavazati joga nincs, mivel kiskorú.",
        isValid: false,
        reasonOptions: [
          {
            id: "doc4-c4-r1",
            text: "Egyetlen tag sem zárható ki a szavazati jogból kiskorúság miatt; a 13 éves cselekvőképtelen tag helyett törvényes képviselője (szülő/gyám) gyakorolja a szavazati jogot.",
            isCorrect: true,
          },
          {
            id: "doc4-c4-r2",
            text: "Cselekvőképtelen kiskorúnak valóban szünetel a szavazati joga 14 éves koráig, utána kap 1 szavazatot.",
            isCorrect: false,
          },
          {
            id: "doc4-c4-r3",
            text: "Kiskorú helyett nem a szülő, hanem kizárólag a cégbíróság által kirendelt eseti ügygondnok szavazhat a taggyűlésen.",
            isCorrect: false,
          },
        ],
        explanation:
          "A szavazati jogból történő teljes kizárás minden gazdasági társaságban tilos. A 13 éves kiskorú tagsági és szavazati jogait a törvényes képviselője gyakorolja.",
        lawTrap: "Kiskorú tag szavazati jogát a törvényes képviselő gyakorolja",
      },
      {
        id: "doc4-c5",
        label: "5. záradék – Összesített törzstőke",
        text: "A társaság jegyzett törzstőkéje a három tag törzsbetétjének összegeként 2.520.000 Ft.",
        isValid: false,
        reasonOptions: [
          {
            id: "doc4-c5-r1",
            text: "A Kft. jegyzett törzstőkéjének kötelező minimuma 3.000.000 Ft; a 2.520.000 Ft-os tőkével a cégbíróság elutasítja az alapítást.",
            isCorrect: true,
          },
          {
            id: "doc4-c5-r2",
            text: "2022 óta a törzstőke-minimumot 2.000.000 Ft-ra csökkentették, így csak a 20.000 Ft-os törzsbetétet kell megemelni.",
            isCorrect: false,
          },
          {
            id: "doc4-c5-r3",
            text: "2.520.000 Ft-tal is bejegyezhető, feltéve, hogy a hiányzó 480.000 Ft-ot az első éves beszámolóig feltőkésítik.",
            isCorrect: false,
          },
        ],
        explanation:
          "A Kft. törzstőkéje nem lehet kevesebb 3.000.000 Ft-nál (500.000 + 2.000.000 + 20.000 = 2.520.000 Ft < 3.000.000 Ft). Feltőkésítésnél is legalább 3 millió Ft jegyzett tőkét kell vállalni a társasági szerződésben!",
        lawTrap: "Kft. törzstőke-minimum: 3.000.000 Ft",
      },
    ],
    summaryTakeaway:
      "Ködös Idő Bt. jogszerűen lehet Kft. tagja! Viszont Kedves Róza 20.000 Ft-os törzsbetétje (min. 100e Ft kell), a szavazati jogból való kizárása (törvényes képviselő szavaz helyette), valamint a 2.520.000 Ft-os össztörzstőke (min. 3M Ft kell) miatt a cég nem jegyezhető be.",
  },
  {
    id: "doc-5-minta-es-kiss-bt",
    topicId: "kkt-bt",
    isOriginalSlide: true,
    slideSource: "9. ea (Kkt./Bt.) – 19. dia",
    title: "MINTA és KISS Betéti Társaság alapítása",
    docType: "Bt. társasági szerződés (kivonat)",
    intro:
      "Minta Kata (22 éves, egyéni vállalkozó kozmetikus) és Kiss Laura (17 éves gimnazista) kozmetikai termékek értékesítésére alapítana betéti társaságot. Vizsgáld felül az 5 okirati elemet!",
    clauses: [
      {
        id: "doc5-c1",
        label: "1. Tevékenységi kör",
        text: "A társaság tevékenysége kozmetikai termékek üzletszerű értékesítése.",
        isValid: true,
        explanation:
          "Jogszerű: üzletszerű gazdasági tevékenység végzése a társaság alapvető célja (a megfelelő TEÁOR-kód feltüntetésével).",
      },
      {
        id: "doc5-c2",
        label: "2. Beltag – Minta Kata (egyéni vállalkozó)",
        text: "A társaság beltagja Minta Kata (22 éves), aki egyidejűleg aktív egyéni vállalkozóként kozmetikusi tevékenységet folytat.",
        isValid: false,
        reasonOptions: [
          {
            id: "doc5-c2-r1",
            text: "Sérti a felelősséghalmozódás tilalmát: egyéni vállalkozó (aki már korlátlanul felel teljes vagyonával) egyidejűleg nem lehet Bt. beltagja vagy Kkt. tagja.",
            isCorrect: true,
          },
          {
            id: "doc5-c2-r2",
            text: "Egyéni vállalkozó egyáltalán semmilyen gazdasági társaságnak nem lehet tagja (még kültag vagy Kft.-tag sem).",
            isCorrect: false,
          },
          {
            id: "doc5-c2-r3",
            text: "A kozmetikusi tevékenység és a kozmetikai termékek értékesítése között abszolút törvényi összeférhetetlenség áll fenn.",
            isCorrect: false,
          },
        ],
        explanation:
          "A felelősséghalmozódás tilalma tiltja, hogy ugyanazon személy több jogviszonyban is korlátlanul feleljen (egyéni vállalkozó + Kkt. tag / Bt. beltag). Minta Kata csak Bt. kültagja lehetne!",
        lawTrap: "EV nem lehet Bt. beltag (felelősséghalmozódás tilalma)",
      },
      {
        id: "doc5-c3",
        label: "3. Kültag – Kiss Laura (17 éves gimnazista)",
        text: "A társaság kültagja Kiss Laura 17 éves gimnazista, aki a társasági szerződést szülei hozzájárulása nélkül, önállóan írja alá.",
        isValid: false,
        reasonOptions: [
          {
            id: "doc5-c3-r1",
            text: "A 17 éves kiskorú korlátozott felelőssége miatt lehet ugyan Bt. kültag, de korlátozottan cselekvőképesként a társasági szerződés megkötéséhez törvényes képviselője (szülője) beleegyezése vagy jóváhagyása szükséges.",
            isCorrect: true,
          },
          {
            id: "doc5-c3-r2",
            text: "Kiskorú személy egyáltalán nem lehet betéti társaság tagja (sem beltag, sem kültag), csak Kft.-ben lehet tag.",
            isCorrect: false,
          },
          {
            id: "doc5-c3-r3",
            text: "17 éves gimnazista belépéséhez nem a szülői engedély, hanem a középiskolai igazgató és a gyámhatóság együttes jóváhagyása kell.",
            isCorrect: false,
          },
        ],
        explanation:
          "Kiskorú csak korlátozott felelősségű tag lehet – a Bt. kültagja korlátozott felelősségű, így Kiss Laura lehet kültag! Viszont 14–18 évesen korlátozottan cselekvőképes, ezért a társasági szerződés érvényességéhez törvényes képviselőjének hozzájárulása kell.",
        lawTrap: "17 éves kiskorú lehet Bt. kültag, de csak szülői hozzájárulással!",
      },
      {
        id: "doc5-c4",
        label: "4. Teljes cégnév",
        text: "A társaság teljes cégneve: MINTA és KISS Betéti Társaság.",
        isValid: true,
        explanation:
          "Jogszerű: tartalmazza a választott vezérszót („MINTA és KISS”) és a cégforma teljes megjelölését („Betéti Társaság”).",
      },
      {
        id: "doc5-c5",
        label: "5. Rövidített cégnév",
        text: "A társaság rövidített cégneve: MINTA Bt.",
        isValid: false,
        reasonOptions: [
          {
            id: "doc5-c5-r1",
            text: "A rövidített cégnévnek tartalmaznia kell a teljes vezérszót a cégforma rövidítésével együtt, tehát helyesen „MINTA és KISS Bt.”.",
            isCorrect: true,
          },
          {
            id: "doc5-c5-r2",
            text: "A rövidített cégnévben a cégformát tilos „Bt.”-re rövidíteni, csak a „Kft.” és a „Zrt.” rövidíthető.",
            isCorrect: false,
          },
          {
            id: "doc5-c5-r3",
            text: "A rövidített cégnévben legalább egy tevékenységre utaló szónak is szerepelnie kell (pl. „MINTA Kozmetikai Bt.”).",
            isCorrect: false,
          },
        ],
        explanation:
          "A rövidített cégnév mindig = teljes vezérszó + cégforma rövidítése. A „MINTA és KISS” vezérszóból a „és KISS” rész nem hagyható el önkényesen.",
        lawTrap: "Rövidített cégnévben a teljes vezérszót meg kell őrizni",
      },
    ],
    summaryTakeaway:
      "Három ponton is elhasal az alapítás: (1) Minta Kata EV-ként nem lehet beltag; (2) a 17 éves Kiss Laura csak szülői beleegyezéssel írhatja alá a szerződést kültagként; (3) a rövidített cégnévnek „MINTA és KISS Bt.”-nek kell lennie.",
  },
  {
    id: "doc-6-kft-vezetes-kepviselet",
    topicId: "gt-szervezet",
    isOriginalSlide: true,
    slideSource: "5. ea (Szervezet) – 14. dia",
    title: "4 fős Kft. ügyvezetői és képviseleti rendje",
    docType: "Kft. társasági szerződés (Ügyvezetés és cégjegyzés)",
    intro:
      "Egy 4 fős baráti társaság azonos mértékű törzsbetéttel alapít Kft.-t, egyenlő tagsági jogokat gyakorolnak, és mind a négyen betöltik az ügyvezetői tisztséget. Ellenőrizd az alábbi 5 záradékot!",
    clauses: [
      {
        id: "doc6-c1",
        label: "1. Törzsbetétek és tagsági jogok",
        text: "Mind a 4 alapító tag 750.000 Ft törzsbetétet teljesít (összesen 3.000.000 Ft törzstőke), és egyenlő mértékű tagsági jogokat gyakorolnak.",
        isValid: true,
        explanation:
          "Jogszerű: a 3.000.000 Ft törzstőke és a 750.000 Ft-os egyéni törzsbetétek teljesítik a minimumokat (3M Ft / 100e Ft), azonos törzsbetéthez pedig főszabály szerint egyenlő tagsági jogok kapcsolódnak.",
      },
      {
        id: "doc6-c2",
        label: "2. Kettő ügyvezető önálló képviselete",
        text: "Az 1. és a 2. számú ügyvezető önálló képviseleti és cégjegyzési joggal rendelkezik.",
        isValid: true,
        explanation:
          "Jogszerű: több ügyvezető kinevezése esetén a társasági szerződés szabadon adhat önálló képviseleti és cégjegyzési jogot két ügyvezetőnek.",
      },
      {
        id: "doc6-c3",
        label: "3. Harmadik ügyvezető együttes képviselete",
        text: "A 3. számú ügyvezető kizárólag együttes képviseleti joggal rendelkezik (egyéb társ-aláíró megjelölése nélkül).",
        isValid: false,
        reasonOptions: [
          {
            id: "doc6-c3-r1",
            text: "Az együttes képviseleti jog gyakorlásához legalább két együttesen aláíró jogosultra vagy a másik aláíró fél pontos megjelölésére van szükség, egyedül egy „együttes” jogosult nem tud aláírni.",
            isCorrect: true,
          },
          {
            id: "doc6-c3-r2",
            text: "Kft.-ben legfeljebb kettő ügyvezető működhet, a harmadik és negyedik ügyvezető kijelölése önmagában törvénysértő.",
            isCorrect: false,
          },
          {
            id: "doc6-c3-r3",
            text: "Együttes képviseleti jog kizárólag a cégvezetőkre írható elő, ügyvezetők esetében a képviselet mindig önálló.",
            isCorrect: false,
          },
        ],
        explanation:
          "Ha az 1. és 2. ügyvezető önálló, a 4. pedig egyáltalán nem rendelkezik képviseleti joggal, a 3. ügyvezető együttes képviselete pár nélkül értelmezhetetlen: pontosan rögzíteni kell, kivel együttesen írhat alá.",
        lawTrap: "Együttes cégjegyzésnél kötelező megadni az aláíró partnert",
      },
      {
        id: "doc6-c4",
        label: "4. Negyedik ügyvezető képviseletének kizárása",
        text: "A 4. számú ügyvezető tag képviseleti joggal egyáltalán nem rendelkezik, kizárólag belső ügyvezetési feladatokat lát el.",
        isValid: false,
        reasonOptions: [
          {
            id: "doc6-c4-r1",
            text: "A vezető tisztségviselő (ügyvezető) törvényes képviseleti joga nem zárható ki teljesen; legfeljebb együttes képviseletre korlátozható.",
            isCorrect: true,
          },
          {
            id: "doc6-c4-r2",
            text: "Teljesen jogszerű megoldás, mert a Ptk. szerint az ügyvezetés és a külső képviselet tetszőlegesen elválasztható egymástól.",
            isCorrect: false,
          },
          {
            id: "doc6-c4-r3",
            text: "Képviselet nélküli ügyvezető akkor lehet, ha egyúttal felügyelőbizottsági taggá is megválasztják.",
            isCorrect: false,
          },
        ],
        explanation:
          "A vezető tisztségviselő törvénynél fogva képviseli a társaságot. Bár a képviseleti jog gyakorlásának módja lehet önálló vagy együttes, a képviseleti jog teljes megvonása ügyvezetőtől törvénysértő!",
        lawTrap: "VTV törvényes képviseleti joga nem zárható ki!",
      },
      {
        id: "doc6-c5",
        label: "5. Ügyvezetői megbízatás tartama",
        text: "Mind a négy ügyvezető megbízatása a cégbejegyzéstől számított 8 év határozott időtartamra szól.",
        isValid: false,
        reasonOptions: [
          {
            id: "doc6-c5-r1",
            text: "A vezető tisztségviselő határozott idejű megbízatása legfeljebb 5 év lehet (ezt követően újraválasztható), a 8 éves határozott idő jogsértő.",
            isCorrect: true,
          },
          {
            id: "doc6-c5-r2",
            text: "Ügyvezetőt határozott időre csak akkor lehet választani, ha külön igazgatóság is működik a Kft.-ben.",
            isCorrect: false,
          },
          {
            id: "doc6-c5-r3",
            text: "A megbízatás legfeljebb 10 év lehet, a 8 év tehát teljesen megfelel a Ptk.-nak.",
            isCorrect: false,
          },
        ],
        explanation:
          "Vezető tisztségviselő határozatlan időre vagy legfeljebb 5 év határozott időre választható (és korlátlanul újraválasztható). A 8 éves határozott megbízatás sérti a Ptk. előírását.",
        lawTrap: "VTV határozott idejű megbízatása: max. 5 év",
      },
    ],
    summaryTakeaway:
      "Az 5. ea 14. dia fő tanulsága: egyetlen vezető tisztségviselő törvényes képviseleti joga sem zárható ki teljesen, együttes képviseletnél aláíró pár szükséges, és a határozott idejű ügyvezetői megbízatás maximuma 5 év.",
  },
];

export const legalCases: LegalCase[] = [
  // === 11 EREDETI ELŐADÁS-JOGESET (isOriginalSlide: true) ===
  {
    id: "case-1-arany-nyaklanc",
    topicId: "jogalanyok",
    isOriginalSlide: true,
    slideSource: "2. ea – 14. dia",
    title: "A 13 éves lány 200.000 Ft-os arany nyaklánca",
    story:
      "Egy 13 éves hetedik osztályos lány (aki a koránál jóval idősebbnek néz ki) a barátnőjével egy ékszerboltban 200.000 Ft-ért vásárolt egy arany nyakláncot. A pénzt a családi kasszából vette el a szülei tudta nélkül.",
    question:
      "Értékelje jogszerűségi szempontból a szerződéskötést! Tehetnek-e jogi lépéseket a szülők a pénzük visszaszerzésére?",
    verdictOptions: [
      {
        id: "c1-v1",
        label:
          "A szerződés SEMMIS – a szülők visszakövetelhetik a 200.000 Ft-ot az arany nyaklánc visszaadása mellett.",
        isCorrect: true,
      },
      {
        id: "c1-v2",
        label:
          "A szerződés ÉRVÉNYES, mert a lány idősebbnek nézett ki, az eladó jóhiszemű volt és a pénzt azonnal kifizették.",
        isCorrect: false,
      },
      {
        id: "c1-v3",
        label:
          "A szerződés csak függőben van: ha a szülők 8 napon belül nem tiltakoznak, érvényessé válik.",
        isCorrect: false,
      },
      {
        id: "c1-v4",
        label:
          "A nyakláncot a lány megtarthatja, mert csekély jelentőségű, azonnal teljesített bolti vásárlásról van szó.",
        isCorrect: false,
      },
    ],
    argumentPrompt: "Válaszd ki az ÖSSZES helytálló jogi érvet az esethez:",
    argumentChips: [
      {
        id: "c1-a1",
        text: "14 év alatti kiskorúként cselekvőképtelen, így jognyilatkozata főszabály szerint semmis.",
        isTrue: true,
      },
      {
        id: "c1-a2",
        text: "A 200.000 Ft-os arany ékszer nem minősül a mindennapi életben tömegesen előforduló, csekély jelentőségű szerződésnek.",
        isTrue: true,
      },
      {
        id: "c1-a3",
        text: "A semmisség miatt az eredeti állapot helyreállítása (restitúció) kérhető: pénz vissza, nyaklánc vissza.",
        isTrue: true,
      },
      {
        id: "c1-a4",
        text: "A testi érettség (hogy idősebbnek néz ki) felülírja az életkori cselekvőképtelenséget a jóhiszemű eladó védelmében.",
        isTrue: false,
      },
      {
        id: "c1-a5",
        text: "13 évesen korlátozottan cselekvőképes, így törvényes képviselő utólagos jóváhagyása nélkül is van némi mozgástere.",
        isTrue: false,
      },
    ],
    detailedSolution:
      "A 13 éves lány 14 év alatti kiskorú, tehát cselekvőképtelen (Ptk. életkori határ). Cselekvőképtelen személy jognyilatkozata főszabály szerint semmis (nevében a törvényes képviselője jár el). Az egyetlen kivétel (mindennapi életben tömegesen előforduló, csekély jelentőségű, teljesedésbe ment szerződés, pl. kifli, buszjegy) egy 200.000 Ft-os arany nyakláncnál kizárt. Az sem mentesíti a szerződést, hogy az eladó a lányt idősebbnek hitte. A semmisség miatt a szülők érvényesíthetik az eredeti állapot helyreállítását: visszaadják a nyakláncot és visszakövetelik a 200.000 Ft-ot.",
    keyRule:
      "14 év alatt = cselekvőképtelen -> jognyilatkozata semmis (kivétel: tömeges, csekély jelentőségű és már teljesedésbe ment ügylet).",
  },
  {
    id: "case-2-kata-kft",
    topicId: "gt-alapitas",
    isOriginalSlide: true,
    slideSource: "5. ea (Alapítás) – 9. dia",
    title: "Kata (20) és 16 éves testvére Kft.-t alapít jövedelem nélkül",
    story:
      "Kata 20 éves nappalis egyetemi hallgató és 16 éves gimnazista testvére kétszemélyes Kft.-t szeretnének alapítani. Önálló keresettel, rendszeres jövedelemmel egyikük sem rendelkezik.",
    question: "Jogszerű-e a két testvér által tervezett Kft.-alapítás?",
    verdictOptions: [
      {
        id: "c2-v1",
        label:
          "IGEN, jogszerű – a 16 éves testvér törvényes képviselője hozzájárulásával és a min. 3M Ft törzstőke teljesítésével/vállalásával.",
        isCorrect: true,
      },
      {
        id: "c2-v2",
        label:
          "NEM, mert kiskorú személy egyáltalán nem lehet gazdasági társaság alapítója és tagja.",
        isCorrect: false,
      },
      {
        id: "c2-v3",
        label:
          "NEM, mert a tagoknak igazolniuk kell legalább minimálbérnyi rendszeres havi jövedelmet.",
        isCorrect: false,
      },
      {
        id: "c2-v4",
        label:
          "NEM, mert nappalis egyetemi hallgató kizárólag egyéni vállalkozó lehet, társaságot nem alapíthat.",
        isCorrect: false,
      },
    ],
    argumentPrompt: "Jelöld be a helyes megállapításokat a Kft. alapításával kapcsolatban:",
    argumentChips: [
      {
        id: "c2-a1",
        text: "Kiskorú személy korlátolt felelősségű tagsági jogviszonyt (pl. Kft. tag, Rt. részvényes, Bt. kültag) létesíthet.",
        isTrue: true,
      },
      {
        id: "c2-a2",
        text: "A 16 éves korlátozottan cselekvőképes tag társasági szerződéshez adott nyilatkozatához törvényes képviselője hozzájárulása szükséges.",
        isTrue: true,
      },
      {
        id: "c2-a3",
        text: "Önálló kereset vagy munkaviszony megléte nem jogszabályi feltétele a cégalapításnak.",
        isTrue: true,
      },
      {
        id: "c2-a4",
        text: "Ügyvezető viszont csak nagykorú, cselekvőképes személy (tehát itt Kata) lehet, a 16 éves testvér nem.",
        isTrue: true,
      },
      {
        id: "c2-a5",
        text: "A Kft. törzstőke-minimuma kiskorú alapító esetén feleződik 1,5 millió Ft-ra.",
        isTrue: false,
      },
    ],
    detailedSolution:
      "A cégalapítás teljesen jogszerű. A Kft. tagjai korlátolt felelősséggel bírnak, ezért a 16 éves kiskorú testvér is lehet tag (törvényes képviselője hozzájárulásával). A rendszeres jövedelem hiánya nem akadály: a min. 3 millió Ft-os törzstőke (legalább 100-100 ezer Ft-os törzsbetétekkel) meglévő vagyonból, ajándékból vagy akár a 2022 óta lehetséges nyereségből való feltőkésítéssel is teljesíthető. Ügyvezető csak Kata lehet, mivel VTV csak nagykorú, cselekvőképes személy lehet.",
    keyRule:
      "Kiskorú = csak korlátolt felelősségű tag lehet (törvényes képviselő közreműködésével); önálló jövedelem nem előfeltétel.",
  },
  {
    id: "case-3-bence-abel-bt",
    topicId: "gt-alapitas",
    isOriginalSlide: true,
    slideSource: "5. ea (Alapítás) – 9. dia",
    title: "Bence (EV) és Ábel (munkavállaló) Bt.-t alapít",
    story:
      "Bence (egyéni vállalkozó) és barátja, Ábel (munkavállaló) – mindketten nagykorúak – közösen szeretnének vállalkozni. Mivel nincs 3 millió forintjuk egy Kft. alapításához, betéti társaságot kívánnak létrehozni: Bence lesz a beltag, Ábel a kültag.",
    question: "Jogszerű-e az alapítás ebben a szereposztásban?",
    verdictOptions: [
      {
        id: "c3-v1",
        label:
          "NEM – ebben a szereposztásban jogszerűtlen a felelősséghalmozódás tilalma miatt; fordított szereposztással (Ábel beltag, Bence kültag) viszont jogszerű lenne.",
        isCorrect: true,
      },
      {
        id: "c3-v2",
        label:
          "IGEN – mindketten nagykorúak és cselekvőképesek, így szabadon választhatnak beltag és kültag szerepet.",
        isCorrect: false,
      },
      {
        id: "c3-v3",
        label:
          "NEM – és fordított szereposztásban sem alapíthatnak Bt.-t, mert egyéni vállalkozó semmilyen társaságban nem lehet tag.",
        isCorrect: false,
      },
      {
        id: "c3-v4",
        label:
          "NEM – mert 3 millió Ft alatt egyáltalán semmilyen jogi személyiségű gazdasági társaság nem hozható létre.",
        isCorrect: false,
      },
    ],
    argumentPrompt: "Válaszd ki az igaz állításokat:",
    argumentChips: [
      {
        id: "c3-a1",
        text: "A felelősséghalmozódás tilalma miatt egyéni vállalkozó egyidejűleg nem lehet Bt. beltagja vagy Kkt. tagja.",
        isTrue: true,
      },
      {
        id: "c3-a2",
        text: "Ha Ábel lesz a beltag és Bence a kültag, az alapítás teljesen jogszerű, mert kültagként Bence korlátolt felelősségű.",
        isTrue: true,
      },
      {
        id: "c3-a3",
        text: "Bt. alapításának nincs törvényi tőkeminimuma, ezért 3 millió Ft hiányában valóban jó alternatíva a Kft. helyett.",
        isTrue: true,
      },
      {
        id: "c3-a4",
        text: "Munkavállaló (Ábel) csak a munkaviszonya megszüntetése után lehet beltag egy Bt.-ben.",
        isTrue: false,
      },
      {
        id: "c3-a5",
        text: "Ha nincs 3 millió Ft-juk, Bt. helyett 2022 óta 100.000 Ft-tal is alapíthatnak Kft.-t feltőkésítés nélkül.",
        isTrue: false,
      },
    ],
    detailedSolution:
      "Bence egyéni vállalkozóként már teljes magánvagyonával korlátlanul felel az EV-kötelezettségekért. A felelősséghalmozódás tilalma miatt ugyanaz a személy nem állhat fenn egyidejűleg két korlátlan felelősségű jogviszonyban (tehát nem lehet egyúttal Bt. beltag vagy Kkt. tag). Ugyanakkor a szerepek felcserélésével (Ábel beltag, Bence kültag) a probléma azonnal megoldódik, hiszen Ábel munkavállalóként korlátlanul vállalhat beltagi felelősséget, Bence pedig kültagként nem visel korlátlan helytállást a hitelezők felé.",
    keyRule:
      "Felelősséghalmozódás tilalma: egyéni vállalkozó lehet Bt. kültag vagy Kft./Rt. tag, de NEM lehet Bt. beltag vagy Kkt. tag!",
  },
  {
    id: "case-4-buntetett-elolet",
    topicId: "gt-alapitas",
    isOriginalSlide: true,
    slideSource: "5. ea (Alapítás) – 9. dia",
    title: "Két büntetett előéletű nagykorú Kft.-t vagy Bt.-t alapítana",
    story:
      "Két büntetett előéletű, nagykorú személy szeretne közösen Kft.-t vagy Bt.-t alapítani. Mindkettőjüket végrehajtandó szabadságvesztésre ítélték korábban, és a büntetett előélethez fűződő hátrányos jogkövetkezmények alól még nem mentesültek (illetve VTV-eltiltás hatálya alatt állnak).",
    question: "Alapíthatnak-e társaságot, és melyik cégforma működőképes számukra?",
    verdictOptions: [
      {
        id: "c4-v1",
        label:
          "Tagként alapíthatnak társaságot, de vezető tisztségviselői kizáró okuk miatt csak Kft.-t tudnak létrehozni külső ügyvezetővel (Bt.-ben csak tag lehet ügyvezető!).",
        isCorrect: true,
      },
      {
        id: "c4-v2",
        label:
          "Semmilyen gazdasági társaságnak nem lehetnek még tulajdonos tagjai sem, a cégbíróság eleve elutasítja őket.",
        isCorrect: false,
      },
      {
        id: "c4-v3",
        label:
          "Bt.-t könnyebben alapíthatnak, mert ott kijelölhetnek egy büntetlen előéletű külső közgazdászt ügyvezetőnek.",
        isCorrect: false,
      },
      {
        id: "c4-v4",
        label:
          "Kft.-ben és Bt.-ben is szabadon lehetnek ügyvezetők, mert a büntetett előélet csak a közszférában kizáró ok.",
        isCorrect: false,
      },
    ],
    argumentPrompt: "Jelöld be a helytálló jogi érveket:",
    argumentChips: [
      {
        id: "c4-a1",
        text: "A büntetett előélet önmagában nem zárja ki a tulajdonosi (tagi) részesedésszerzést.",
        isTrue: true,
      },
      {
        id: "c4-a2",
        text: "Bűncselekmény miatt kiszabott végrehajtandó szabadságvesztés vagy eltiltás alatt senki sem lehet vezető tisztségviselő (VTV).",
        isTrue: true,
      },
      {
        id: "c4-a3",
        text: "Kft.-nél az ügyvezetés nem kötött tagsági viszonyhoz, így megbízható egy büntetlen előéletű külső ügyvezető.",
        isTrue: true,
      },
      {
        id: "c4-a4",
        text: "Bt.-nél az ügyvezetés szigorúan tagsági viszonyhoz kötött, ezért ha egyik tag sem lehet VTV, a Bt. nem működőképes.",
        isTrue: true,
      },
      {
        id: "c4-a5",
        text: "Ha legalább egy felügyelőbizottságot választanak, az ügyvezetői kizáró ok figyelmen kívül hagyható.",
        isTrue: false,
      },
    ],
    detailedSolution:
      "A 5. előadás kiemelt összefüggése: a tagok körénél a büntetett előélet nem általános kizáró ok (tulajdonos lehet bárki), azonban a vezető tisztségviselői tisztségnél szigorú büntetőjogi kizáró okok érvényesülnek (végrehajtandó szabadságvesztés bűncselekmény miatt a mentesülésig, foglalkozástól eltiltás, VTV-től eltiltás). Mivel Kft.-ben külső személy is választható ügyvezetőnek, a két személy Kft.-t gond nélkül alapíthat külső VTV-vel. Bt.-ben viszont kizárólag tag lehet ügyvezető – így ha mindkét tag kizárt, a Bt. nem alapítható meg.",
    keyRule:
      "Büntetett előélet = tag lehet, de VTV nem! -> Kft. működik külső ügyvezetővel, Bt. nem (ott az ügyvezető csak tag lehet).",
  },
  {
    id: "case-5-minta-kkt-tartozas",
    topicId: "kkt-bt",
    isOriginalSlide: true,
    slideSource: "9. ea – 7. dia",
    title: "Minta Kkt. 3 millió Ft-os tartozása (kilépés és belépés mellett)",
    story:
      "A Minta Kkt.-t 2020-ban alapította 3 tag, 60.000 Ft jegyzett tőkével (Kiss Rozi: 10.000 Ft, Varga Nándi: 20.000 Ft, Nagy Apóka: 30.000 Ft). Kiss Rozi 2025-ben rendes felmondással kilépett, majd még abban az évben Barna Lili belépett 10.000 Ft-tal. Egy 2024-ben kötött szerződésből 2026. november 4-én 3 millió Ft tartozás válik esedékessé, de a Kkt. teljes vagyona csak 500.000 Ft.",
    question: "Kivel szemben érvényesíthet a hitelező igényt és milyen mértékben?",
    verdictOptions: [
      {
        id: "c5-v1",
        label:
          "Elsődlegesen a Kkt. 500.000 Ft vagyona felel; a maradék 2,5 millió Ft-ért Varga Nándi, Nagy Apóka, a kilépett Kiss Rozi ÉS a belépett Barna Lili egyaránt korlátlanul és egyetemlegesen felel.",
        isCorrect: true,
      },
      {
        id: "c5-v2",
        label:
          "Csak a Kkt. 500.000 Ft-ja, valamint a jelenlegi tagok felelnek a 60.000 Ft-os jegyzett tőkéhez mért arányukban; Kiss Rozi és Barna Lili nem felel.",
        isCorrect: false,
      },
      {
        id: "c5-v3",
        label:
          "Kiss Rozi a kilépés miatt mentesült, Barna Lili pedig csak a belépése (2025) után kötött szerződésekért felel, így csak Nándi és Apóka fizet.",
        isCorrect: false,
      },
      {
        id: "c5-v4",
        label:
          "A hitelező elsődlegesen közvetlenül Nagy Apókától (mint legnagyobb befizetőtől) követelheti a teljes 3 millió Ft-ot, a Kkt. vagyonától függetlenül.",
        isCorrect: false,
      },
    ],
    argumentPrompt: "Jelöld be a Kkt. helytállási szabályaira igaz állításokat:",
    argumentChips: [
      {
        id: "c5-a1",
        text: "Elsődlegesen maga a Kkt. felel a saját teljes vagyonával (500.000 Ft); a tagok felelőssége mögöttes (2.500.000 Ft).",
        isTrue: true,
      },
      {
        id: "c5-a2",
        text: "A kilépett Kiss Rozi még 5 évig korlátlanul felel a kilépése előtt (2024-ben) keletkezett tartozásokért.",
        isTrue: true,
      },
      {
        id: "c5-a3",
        text: "A belépő Barna Lili a belépése előtt keletkezett társasági tartozásokért is teljes vagyonával felel (az esetleges eltérő TSZ-kikötés 3. személyekkel szemben hatálytalan).",
        isTrue: true,
      },
      {
        id: "c5-a4",
        text: "Az egyetemlegesség miatt a hitelező bármelyiküktől követelheti a teljes 2,5 millió Ft megfizetését.",
        isTrue: true,
      },
      {
        id: "c5-a5",
        text: "Mivel Kiss Rozi 2025-ben kilépett, legfeljebb 10.000 Ft vagyoni hozzájárulása erejéig perelhető.",
        isTrue: false,
      },
    ],
    detailedSolution:
      "A Kkt.-nél a helytállás lépcsőzetes: 1. Elsődlegesen a Kkt. teljes vagyonával felel (500.000 Ft kifizethető). 2. A ki nem elégített 2.500.000 Ft-ért valamennyi tag mögöttesen, korlátlanul (saját magánvagyonával) és egyetemlegesen (bármelyiktől követelhető a teljes 2,5M Ft) felel. Fontos: Kiss Rozi a tagsága megszűnésétől számított 5 évig még felel a kilépés előtti (2024-es) tartozásokért (nem részesedés-átruházással vált meg, hanem felmondott!). Barna Lili belépő tagként a belépése előtti tartozásokért is azonos módon felel külső hitelezőkkel szemben.",
    keyRule:
      "Kkt.: 1. Társaság teljes vagyona -> 2. Jelenlegi tagok + 5 évig a kilépő tag + a belépő tag is (belépés előttiért is!) korlátlanul és egyetemlegesen.",
  },
  {
    id: "case-6-minta-bt-tartozas",
    topicId: "kkt-bt",
    isOriginalSlide: true,
    slideSource: "9. ea – 8. dia",
    title: "Minta Bt. 3 millió Ft-os tartozása (kültagok cseréje mellett)",
    story:
      "A Minta Bt.-t 2020-ban alapította 3 tag, 60.000 Ft jegyzett tőkével: Kiss Rozi kültag (10.000 Ft), Varga Nándi kültag (20.000 Ft), Nagy Apóka beltag (30.000 Ft). Kiss Rozi 2025-ben felmondta tagsági jogviszonyát, majd még abban az évben Barna Lili új kültagként lépett be 10.000 Ft-tal. Egy 2024-es szerződésből 2026. november 4-én 3 millió Ft tartozás esedékes, de a Bt. teljes vagyona csak 500.000 Ft.",
    question: "Kivel szemben érvényesíthet a hitelező igényt és milyen mértékben?",
    verdictOptions: [
      {
        id: "c6-v1",
        label:
          "Elsődlegesen a Bt. 500.000 Ft vagyona felel; a fennmaradó 2,5 millió Ft-ért KIZÁRÓLAG Nagy Apóka beltag felel korlátlanul magánvagyonával.",
        isCorrect: true,
      },
      {
        id: "c6-v2",
        label:
          "A Bt. 500.000 Ft-ja után Nagy Apóka mellett a kilépő Kiss Rozi és az új Barna Lili is felel 5 évig a 2024-es tartozásért.",
        isCorrect: false,
      },
      {
        id: "c6-v3",
        label:
          "A kültagok (Varga Nándi, Barna Lili) is kötelesek a hitelezőnek kifizetni még egyszer 10-20 ezer Ft-ot a saját zsebükből.",
        isCorrect: false,
      },
      {
        id: "c6-v4",
        label:
          "Nagy Apóka felelőssége is csak a vállalt 30.000 Ft-os betétre korlátozódik, hiszen a Bt. jogi személy.",
        isCorrect: false,
      },
    ],
    argumentPrompt: "Válaszd ki a Bt. felelősségi szabályaira igaz állításokat:",
    argumentChips: [
      {
        id: "c6-a1",
        text: "Elsődlegesen a Bt. felel saját társasági vagyonával (500.000 Ft) a hitelező felé.",
        isTrue: true,
      },
      {
        id: "c6-a2",
        text: "A Bt. vagyonával nem fedezett 2.500.000 Ft-ért mögöttesen és korlátlanul kizárólag a beltag (Nagy Apóka) köteles helytállni.",
        isTrue: true,
      },
      {
        id: "c6-a3",
        text: "A kültagok (sem a jelenlegi Varga Nándi, sem a kilépett Kiss Rozi, sem a belépett Barna Lili) nem felelnek a Bt. hitelezőivel szemben.",
        isTrue: true,
      },
      {
        id: "c6-a4",
        text: "Mivel Kiss Rozi kültag 2025-ben lépett ki, rá is vonatkozik a 5 éves utólagos hitelezői felelősség.",
        isTrue: false,
      },
      {
        id: "c6-a5",
        text: "A belépő új kültag (Barna Lili) a belépés előtti 2024-es tartozásért kivételesen teljes vagyonával felel.",
        isTrue: false,
      },
    ],
    detailedSolution:
      "A 9. ea 7. és 8. diája pontosan a Kkt. és a Bt. közötti éles különbségre mutat rá! A Bt.-nél kettős tagi jogállás van: a kültag felelőssége korlátozott, a Bt. hitelezőivel szemben egyáltalán nem felel (ha a vagyoni hozzájárulását befizette a cégnek). Így a Bt. 500.000 Ft vagyona felett a fennmaradó 2.500.000 Ft-ért egyedül Nagy Apóka beltag felel teljes magánvagyonával – sem Varga Nándi, sem Kiss Rozi, sem Barna Lili nem perelhető a hitelező által.",
    keyRule:
      "Bt.-nél kizárólag a beltag(ok) felelnek mögöttesen és korlátlanul; a kültagok (sem jelenlegi, sem kilépett, sem belépett) nem felelnek a hitelezők felé.",
  },
  {
    id: "case-7-bt-nulla-hozzajarulas",
    topicId: "kkt-bt",
    isOriginalSlide: true,
    slideSource: "9. ea – 16. dia",
    title: "Bt. alapítása 10.000 Ft-tal és 0 Ft-os, szavazat nélküli kültaggal",
    story:
      "Egy betéti társaságot 10.000 Ft-os jegyzett tőkével kíván 1 beltag és 1 kültag alapítani. A teljes 10.000 Ft-os tőkét egyedül a beltag fizeti be; a kültag nem teljesít vagyoni hozzájárulást (0 Ft), és ennek fejében lemond a szavazati jogáról.",
    question: "Bejegyzi-e a cégbíróság ilyen rendelkezések mellett a Bt.-t?",
    verdictOptions: [
      {
        id: "c7-v1",
        label:
          "NEM – a cégbíróság elutasítja, mert minden tagnak kötelező vagyoni hozzájárulást teljesítenie, és a szavazati jogból senki sem zárható ki.",
        isCorrect: true,
      },
      {
        id: "c7-v2",
        label:
          "IGEN – mert Bt.-nél nincs tőkeminimum és a társasági jog diszpozitív szabályai megengedik az önkéntes lemondást.",
        isCorrect: false,
      },
      {
        id: "c7-v3",
        label:
          "NEM, de kizárólag azért, mert Bt. legalább 100.000 Ft jegyzett tőkével alapítható.",
        isCorrect: false,
      },
      {
        id: "c7-v4",
        label:
          "IGEN, feltéve, hogy a beltag személyes közreműködéssel kiegészíti a kültag részét.",
        isCorrect: false,
      },
    ],
    argumentPrompt: "Válaszd ki a cégbírósági elutasítás valós jogi okait:",
    argumentChips: [
      {
        id: "c7-a1",
        text: "Bár Bt.-nél valóban nincs tőkeminimum, az alapításkor minden egyes tagnak kötelező valamekkora vagyoni hozzájárulást teljesíteni.",
        isTrue: true,
      },
      {
        id: "c7-a2",
        text: "Tagot a szavazati jogából egyetlen gazdasági társaságban sem lehet kizárni (az erre vonatkozó lemondás érvénytelen).",
        isTrue: true,
      },
      {
        id: "c7-a3",
        text: "Bt.-nél a törvényes jegyzett tőke minimuma 100.000 Ft, így a 10.000 Ft eleve törvénysértő.",
        isTrue: false,
      },
      {
        id: "c7-a4",
        text: "Ha a kültag egyben cégvezető lesz, eltekinthetnek a vagyoni hozzájárulástól.",
        isTrue: false,
      },
    ],
    detailedSolution:
      "A cégbíróság biztosan elutasítja a bejegyzést. Bár a Bt.-nél nincs meghatározott tőkeminimum (a 10.000 Ft önmagában elvileg lehetséges lenne, ha megoszlik a két tag között), két kógens alapelv sérül: (1) Alapításkor minden tagnak kötelező vagyoni hozzájárulást szolgáltatnia (0 Ft nem lehet!). (2) A tagot a társasági jogban nem lehet megfosztani a szavazati jogától (a tagsági részvétel alapvető joga).",
    keyRule:
      "Bt.-nél nincs tőkeminimum, DE minden tag vagyoni hozzájárulása kötelező, és a szavazati jogból való kizárás tilos.",
  },
  {
    id: "case-8-kvota-bt-sorozes",
    topicId: "kkt-bt",
    isOriginalSlide: true,
    slideSource: "9. ea – 17. dia",
    title: "Kvóta Bt. sörözés közben 8 évre választ külső ügyvezetőt",
    story:
      "A 3 tagú Kvóta Bt. egy közös sörözés alkalmával egyhangúan határozott arról, hogy ügyvezetővé a DE GTK-án idén jeles eredménnyel végzett közgazdászt, Okos Rózát választja meg 8 évre, aki nem tagja a Bt.-nek.",
    question: "Értékelje jogszerűségi szempontból a Kvóta Bt. döntését!",
    verdictOptions: [
      {
        id: "c8-v1",
        label:
          "Kétszeresen jogszabálysértő: Bt. ügyvezetője kizárólag tag lehet (külső személy nem!), és a határozott idejű megbízatás is legfeljebb 5 évre szólhat.",
        isCorrect: true,
      },
      {
        id: "c8-v2",
        label:
          "Teljesen jogszerű, hiszen a Bt. legfőbb szerve informális, és Okos Róza szakirányú egyetemi végzettséggel rendelkezik.",
        isCorrect: false,
      },
      {
        id: "c8-v3",
        label:
          "Csak a sörözés miatt érvénytelen: Bt. tagok gyűlése kizárólag írásbeli meghívóval a cég székhelyén hozhat döntést.",
        isCorrect: false,
      },
      {
        id: "c8-v4",
        label:
          "Külső személy lehet Bt. ügyvezetője, csak az 5 éves határidő miatt kell a megbízatást megrövidíteni.",
        isCorrect: false,
      },
    ],
    argumentPrompt: "Válaszd ki a pontos jogi megállapításokat:",
    argumentChips: [
      {
        id: "c8-a1",
        text: "Kkt.-ben és Bt.-ben az ügyvezetés tagsági viszonyhoz kötött – kizárólag a társaság tagja lehet ügyvezető (külső személy nem).",
        isTrue: true,
      },
      {
        id: "c8-a2",
        text: "A vezető tisztségviselő megbízatása határozott időre legfeljebb 5 évre szólhat (8 év törvénysértő).",
        isTrue: true,
      },
      {
        id: "c8-a3",
        text: "A tagok gyűlése Bt.-ben valóban informális (akár sörözésen is összejöhet minden tag részvételével), tehát nem a helyszín miatt jogszerűtlen.",
        isTrue: true,
      },
      {
        id: "c8-a4",
        text: "Ügyvezetői tisztséghez kötelező közgazdasági vagy jogi egyetemi diploma.",
        isTrue: false,
      },
      {
        id: "c8-a5",
        text: "Bt.-ben külső személy is lehet ügyvezető, ha a tagok egyhangúan szavaznak rá.",
        isTrue: false,
      },
    ],
    detailedSolution:
      "Figyelem, kettős ZH-csapda! Sokan a sörözés helyszínét támadják meg – pedig a Kkt./Bt. tagok gyűlése informálisan működik (ha minden tag részt vesz rajta). A döntés mégis két okból érvénytelen: (1) Személyegyesítő társaságként Kkt.-ben és Bt.-ben az ügyvezetői tisztség tagsági viszonyhoz kötött, így kívülálló személy (Okos Róza) nem lehet ügyvezető (legfeljebb cégvezetőként alkalmazható!). (2) A vezető tisztségviselő határozott idejű megbízatása maximum 5 év lehet, nem 8 év.",
    keyRule:
      "Kkt./Bt. ügyvezetője = kizárólag tag lehet | VTV határozott ideje = max. 5 év (Kft./Rt.-nél viszont lehet külső ügyvezető is!).",
  },
  {
    id: "case-9-kkt-reszesedes-eladas",
    topicId: "kkt-bt",
    isOriginalSlide: true,
    slideSource: "9. ea – 18. dia",
    title: "Kkt. tag kívülállónak adja el részesedését (vételár már kifizetve)",
    story:
      "A Kkt. egyik tagja társasági részesedését eladta egy olyan kívülálló személynek, akivel a többi tag nem szeretne közös gazdasági tevékenységet folytatni, valamint sérelmezik, hogy az átruházó tag előzetesen nem értesítette őket az eladási szándékáról (pedig egyikük szívesen megvette volna). Az adásvételi szerződést már aláírták, a vevő a vételárat kifizette.",
    question:
      "Mit tehetnek a Kkt. többi tagjai, hogy megakadályozzák az új tag belépését?",
    verdictOptions: [
      {
        id: "c9-v1",
        label:
          "Megtagadják a társasági szerződés egyhangú módosítását – TSZ-módosítás nélkül a részesedés-átruházás nem hatályosul a társasággal szemben!",
        isCorrect: true,
      },
      {
        id: "c9-v2",
        label:
          "Semmit, mert a vételár kifizetésével a vevő a Ptk. alapján automatikusan a Kkt. teljes jogú tagjává vált.",
        isCorrect: false,
      },
      {
        id: "c9-v3",
        label:
          "30 napon belül peres úton érvénytelenítik az adásvételt a törvényes elővásárlási jog megsértése miatt (mint a Kft.-nél).",
        isCorrect: false,
      },
      {
        id: "c9-v4",
        label:
          "3/4-es szótöbbséggel kizárják a belépő vevőt, miután az bejegyeztette magát a cégbíróságon.",
        isCorrect: false,
      },
    ],
    argumentPrompt: "Jelöld be a Kkt. részesedés-átruházására vonatkozó helyes tételeket:",
    argumentChips: [
      {
        id: "c9-a1",
        text: "Kkt.-ben (és Bt.-ben) a társasági részesedés átruházása a társasági szerződés módosítását igényli.",
        isTrue: true,
      },
      {
        id: "c9-a2",
        text: "A társasági szerződés módosításához valamennyi tag egyhangú beleegyezése szükséges.",
        isTrue: true,
      },
      {
        id: "c9-a3",
        text: "Ha a többi tag nem módosítja a TSZ-t, az aláírt és kifizetett adásvételi szerződés sem hatályosul a társasággal szemben.",
        isTrue: true,
      },
      {
        id: "c9-a4",
        text: "Kkt.-ben a Ptk. alapján a Kft. üzletrészéhez hasonlóan automatikus, 3 lépeses törvényes elővásárlási jog érvényesül.",
        isTrue: false,
      },
      {
        id: "c9-a5",
        text: "A többi tag köteles megtéríteni a kívülálló vevőnek a vételárat, ha elutasítják a belépését.",
        isTrue: false,
      },
    ],
    detailedSolution:
      "A Kkt. (és a Bt.) szoros bizalmi viszonyon alapuló személyegyesítő társaság, ezért itt nem lehet a többiek akarata ellenére kívülállót „behozni”. A társasági részesedés átruházása ugyan nincs eltiltva, de hatályosulásához a társasági szerződés módosítása kell – amihez pedig Kkt.-ben minden tag egyhangú beleegyezése szükséges! Ha a többi tag megtagadja a TSZ-módosítást, a vevő nem válik taggá (a kifizetett vételár elszámolása pedig az eladó és a vevő belső polgári jogi ügye marad).",
    keyRule:
      "Kkt./Bt. tagcsere = TSZ-módosítás kell (100% egyhangúság) -> Enélkül az átruházás nem hatályosul!",
  },
  {
    id: "case-10-bdt-2025-4939",
    topicId: "kft-rt",
    isOriginalSlide: true,
    slideSource: "10. ea – 13. dia (BDT 2025. 4939.)",
    title: "Rosszhiszeműen összehívott taggyűlés 2 tagú Kft.-ben",
    story:
      "Két házastárs egy Kft. 50–50%-os tulajdonosa és ügyvezetője; a cég székhelye a közös lakásuk. Kapcsolatuk megromlott. Miközben az egyik tag külföldre utazott – és ebben az időben online formában rendszeresen kommunikáltak egymással –, a másik ügyvezető a közös lakás címére postai úton küldött taggyűlési meghívót a távollévő ügyvezető visszahívása napirenddel. A levél „nem kereste” jelzéssel visszajött, az 1. ülés határozatképtelen volt, majd a megismételt ülésen a jelenlévő tag visszahívta külföldön lévő társát.",
    question:
      "Érvényes marad-e a megismételt taggyűlésen hozott visszahívó határozat?",
    verdictOptions: [
      {
        id: "c10-v1",
        label:
          "NEM – a bíróság megtámadásra hatályon kívül helyezi a határozatot, mert a meghívó postázása sértette a jóhiszeműség és tisztesség elvét (BDT 2025. 4939.).",
        isCorrect: true,
      },
      {
        id: "c10-v2",
        label:
          "IGEN – mert a megismételt taggyűlés a jelenlévők számára tekintet nélkül határozatképes, a postázás pedig a székhelyre történt.",
        isCorrect: false,
      },
      {
        id: "c10-v3",
        label:
          "IGEN – de csak akkor, ha a visszahívott ügyvezető 15 napon belül írásban nem kér újabb megismételt ülést.",
        isCorrect: false,
      },
      {
        id: "c10-v4",
        label:
          "A határozat érvényes, de a cégbíróság a visszahívás helyett hivatalból átalakítja a céget egyszemélyessé.",
        isCorrect: false,
      },
    ],
    argumentPrompt: "Jelöld be az ítélőtáblai döntés lényegi érveit:",
    argumentChips: [
      {
        id: "c10-a1",
        text: "A megismételt ülés általános határozatképessége nem ad alapot visszaélésszerű, kijátszó magatartásra.",
        isTrue: true,
      },
      {
        id: "c10-a2",
        text: "Mivel a felek online kommunikáltak és az egyik fél tudta, hogy a másik külföldön van, a közös lakásra küldött postai meghívó sértette a jóhiszeműség és tisztesség alapelvét.",
        isTrue: true,
      },
      {
        id: "c10-a3",
        text: "A sérelmet szenvedett tag a társasági határozat bírósági felülvizsgálata (megtámadása) iránti perben kérheti a határozat hatályon kívül helyezését.",
        isTrue: true,
      },
      {
        id: "c10-a4",
        text: "Házastársak közötti 50–50%-os Kft.-ben sosem lehet a másik felet visszahívni az ügyvezetői tisztségből.",
        isTrue: false,
      },
      {
        id: "c10-a5",
        text: "A „nem kereste” jelzésű tértivevény abszolút bizonyítéka a szabályszerű kézbesítésnek minden körülmények között.",
        isTrue: false,
      },
    ],
    detailedSolution:
      "A BDT 2025. 4939. számú friss ítélőtáblai határozat klasszikus példája a polgári jogi alapelvek érvényesülésének a társasági jogban. Formálisan ugyan a megismételt taggyűlés a jelenlévők számára tekintet nélkül határozatképes, és a székhelyre ment a postai meghívó. Ám az összehívó pontosan tudta, hogy a másik tag külföldön van (miközben online leveleztek is), így a „nem kereste” kézbesítési fikcióra építve szándékosan kizárta társát a döntéshozatalból. Ez sérti a jóhiszeműség és tisztesség követelményét -> a bíróság hatályon kívül helyezi a határozatot.",
    keyRule:
      "Formális szabályosság (megismételt ülés + székhelyre postázás) sem véd meg a jóhiszeműség és tisztesség elvét sértő visszaéléstől (BDT 2025. 4939.).",
  },
  {
    id: "case-11-hajra-zrt",
    topicId: "kft-rt",
    isOriginalSlide: true,
    slideSource: "11. ea – 12. dia",
    title: "HAJRÁ Zrt. 5 millió Ft-os dolgozói részvény kibocsátása",
    story:
      "A HAJRÁ Zrt. közgyűlése elhatározza, hogy az alaptőkét 500 db 10.000 Ft névértékű dolgozói részvény kibocsátásával 5 millió forinttal megemeli. Nem kaphatnak dolgozói részvényt: (1) a próbaidő alatt állók, (2) a határozott idejű munkaszerződéssel rendelkezők és (3) a részmunkaidőben dolgozók. Az érintettek diszkriminatívnak tartják a döntést, mondván minden munkavállalónak egyformán jár.",
    question: "Mi a helyes jogi álláspont a felmerült jogvitáról?",
    verdictOptions: [
      {
        id: "c11-v1",
        label:
          "Egyik félnek sincs teljes mértékben igaza: a jogosultak köre szűkíthető (pl. próbaidősek kizárása védhető), DE a részmunkaidősök puszta munkaidő miatti kizárása sérti az egyenlő bánásmód követelményét.",
        isCorrect: true,
      },
      {
        id: "c11-v2",
        label:
          "A munkavállalóknak van igazuk: a Ptk. szerint ha a Zrt. dolgozói részvényt bocsát ki, abból kötelező minden aktív alkalmazottnak adni.",
        isCorrect: false,
      },
      {
        id: "c11-v3",
        label:
          "A Zrt.-nek van teljes mértékben igaza: bármely csoportot indoklás nélkül kizárhat, így a részmunkaidősöket is.",
        isCorrect: false,
      },
      {
        id: "c11-v4",
        label:
          "A közgyűlési határozat azért érvénytelen, mert dolgozói részvénnyel tilos az alaptőkét megemelni.",
        isCorrect: false,
      },
    ],
    argumentPrompt: "Jelöld be a dolgozói részvényre és a vitára igaz megállapításokat:",
    argumentChips: [
      {
        id: "c11-a1",
        text: "A dolgozói részvény az Rt. munkavállalói részére bocsátható ki ingyenesen vagy kedvezményesen, az alaptőkén felüli vagyonból (ez az alaptőke-emelés egyik esete).",
        isTrue: true,
      },
      {
        id: "c11-a2",
        text: "A társaság meghatározhat objektíven indokolt jogosulti feltételeket (pl. próbaidő vagy határozott jogviszony kizárása a tartós kötődés hiánya miatt).",
        isTrue: true,
      },
      {
        id: "c11-a3",
        text: "A részmunkaidős munkavállalók puszta részmunkaidős jellege miatti teljes kizárása indokolatlan hátrányos megkülönböztetés (sérti az egyenlő bánásmódot).",
        isTrue: true,
      },
      {
        id: "c11-a4",
        text: "Dolgozói részvény kizárólag tőzsdei Nyrt.-ben létezik, Zrt. nem bocsáthat ki ilyet.",
        isTrue: false,
      },
      {
        id: "c11-a5",
        text: "A dolgozói részvény korlátlanul forgalomképes, a tőzsdén bárkinek szabadon eladható.",
        isTrue: false,
      },
    ],
    detailedSolution:
      "A dolgozói részvény kibocsátása az alaptőke-emelés egyik sajátos esete, amelynek fedezete az alaptőkén felüli vagyon. Nem alanyi joga minden egyes munkavállalónak, tehát az alapszabály vagy a közgyűlés felállíthat észszerű szempontokon alapuló szűkítéseket (így a próbaidő alatti vagy a rövid határozott idejű szerződéssel dolgozók kizárása a tartós kötődés ösztönzése miatt jogszerű lehet). Ezzel szemben a részmunkaidős munkavállalók kizárása kizárólag a munkaidő mértékére tekintettel sérti az egyenlő bánásmód követelményét (számukra legfeljebb munkaidő-arányos juttatás indokolható).",
    keyRule:
      "Dolgozói részvény: alaptőkén felüli vagyonból -> objektív csoport-kizárás (próbaidő) rendben, de részmunkaidősök önkényes kizárása diszkriminatív!",
  },

  // === 11 ÚJ, MAGAS HOZAMÚ ZH-CSAPDA JOGESET (isOriginalSlide: false) ===
  {
    id: "case-12-jatekszenvedely-vs-ittassag",
    topicId: "jogalanyok",
    isOriginalSlide: false,
    slideSource: "2. ea – 13. dia (Ptk. gondnokság nélküli cselekvőképtelenség + kaszinókölcsön)",
    title: "Kaszinókölcsön játékszenvedéllyel vs. súlyos ittasság alatti autóeladás",
    story:
      "Gábor egy kaszinóban rulett közben, súlyos játékszenvedélye hatása alatt 1.500.000 Ft kölcsönt vesz fel Pétertől kifejezetten a játék folytatására (írásbeli elismervénnyel). Ugyanazon az éjszakán Gábor – immár súlyosan ittas, gondnokság nélküli átmenetileg teljesen cselekvőképtelen állapotban – 800.000 Ft-ért aláírja 3 millió Ft-ot érő autója adásvételi szerződését.",
    question: "Hogyan minősül jogilag a két szerződés a Ptk. szabályai szerint?",
    verdictOptions: [
      {
        id: "c12-v1",
        label:
          "A kaszinókölcsön ÉRVÉNYES, de bíróságon nem kikényszeríthető (naturalis obligatio); az ittasság alatti autóeladás viszont SEMMIS.",
        isCorrect: true,
      },
      {
        id: "c12-v2",
        label:
          "Mindkét szerződés érvényes, mert Gábor nagykorú és nem állt bírósági gondnokság alatt.",
        isCorrect: false,
      },
      {
        id: "c12-v3",
        label:
          "Mindkét szerződés semmis, ezért Péter köteles elengedni a 1,5 milliós tartozást, és ha Gábor önként kifizette volna, visszakövetelhetné.",
        isCorrect: false,
      },
      {
        id: "c12-v4",
        label:
          "Az autóeladás érvényes, mert az aláíráskor Gábor beszámítható volt, a kaszinókölcsön viszont semmis.",
        isCorrect: false,
      },
    ],
    argumentPrompt: "Válaszd ki az ÖSSZES pontos jogi megállapítást:",
    argumentChips: [
      {
        id: "c12-a1",
        text: "Játékszenvedély hatása alatt lévőnek játék céljára adott kölcsön érvényes, de bírósági úton nem érvényesíthető (naturalis obligatio).",
        isTrue: true,
      },
      {
        id: "c12-a2",
        text: "Gondnokság nélküli átmeneti teljes cselekvőképtelenség (súlyos ittasság) esetén a jognyilatkozat semmis.",
        isTrue: true,
      },
      {
        id: "c12-a3",
        text: "Gondnokság nélküli cselekvőképtelenségnél csak az a nyilatkozat maradna érvényes, amely cselekvőképesség esetén is nyilvánvalóan indokolt lett volna (a 3 milliós autó 800 ezerért eladása nem ilyen).",
        isTrue: true,
      },
      {
        id: "c12-a4",
        text: "A játékszenvedély önmagában megalapozza a cselekvőképességet teljesen kizáró gondnokságot is.",
        isTrue: false,
      },
      {
        id: "c12-a5",
        text: "Ha Gábor önként visszafizetné a kaszinókölcsönt, később a bíróságon visszakövetelhetné Pétertől.",
        isTrue: false,
      },
    ],
    detailedSolution:
      "A 2. előadás 13. diája két finom kivételt állít párhuzamba: (1) Játékszenvedély hatása alatt játék céljára adott kölcsön érvényes ugyan (tehát ha az adós önként megfizeti, nem követelheti vissza jogalap nélküli gazdagodásként), viszont állami kényszerrel / bíróságon nem hajtható be (naturalis obligatio). (2) A súlyosan ittas állapot gondnokság nélküli átmeneti cselekvőképtelenség -> az ilyenkor tett nyilatkozat semmis, kivéve ha a fél józanon is indokoltan tette volna (nyilván senki nem ad el egy 3M-s autót 800e Ft-ért). Figyelem ZH-csapda: szenvedélybetegség miatt csak részlegesen korlátozó gondnokság rendelhető el, teljesen kizáró NEM!",
    keyRule:
      "Kaszinókölcsön = érvényes, de nem perelhető (naturalis obligatio) | Súlyos ittasság = semmis (kiv. ha józanon is indokolt lett volna).",
  },
  {
    id: "case-13-16eves-keresmeny-garazs",
    topicId: "jogalanyok",
    isOriginalSlide: false,
    slideSource: "2. ea – 11. dia (Korlátozottan cselekvőképes kivételei)",
    title: "16 éves diák telefonvásárlása saját keresetből vs. garázs eladása",
    story:
      "Bálint (16 éves középiskolás) nyári diákmunkájával 420.000 Ft-ot keresett, amiből szülei megkérdezése nélkül 350.000 Ft-ért okostelefont vásárolt. Néhány héttel később Bálint a nagymamájától örökölt garázsát is eladja 6 millió Ft-ért: a szerződést Bálint és mindkét szülője aláírta, de a gyámhatóság jóváhagyását nem kérték ki.",
    question: "Érvényes-e a telefonvásárlás és a garázs adásvétele?",
    verdictOptions: [
      {
        id: "c13-v1",
        label:
          "A telefonvásárlás ÉRVÉNYES (saját munkával szerzett keresmény); a garázs eladása ÉRVÉNYTELEN a gyámhatóság jóváhagyásának hiánya miatt.",
        isCorrect: true,
      },
      {
        id: "c13-v2",
        label:
          "Mindkettő érvénytelen: 350.000 Ft-os telefonhoz is kellett volna szülői engedély, a garázs viszont érvényes.",
        isCorrect: false,
      },
      {
        id: "c13-v3",
        label:
          "Mindkettő érvényes: 16 évesen a keresményből szabadon vehet telefont, a garázsnál pedig elég a két szülő aláírása.",
        isCorrect: false,
      },
      {
        id: "c13-v4",
        label:
          "A telefonvásárlás csak akkor érvényes, ha a szülők 15 napon belül írásban jóváhagyják.",
        isCorrect: false,
      },
    ],
    argumentPrompt: "Jelöld be a 2. ea 11. diája alapján helytálló állításokat:",
    argumentChips: [
      {
        id: "c13-a1",
        text: "A 14–18 éves korlátozottan cselekvőképes kiskorú munkával szerzett keresményével önállóan rendelkezhet (350e Ft-os telefon OK).",
        isTrue: true,
      },
      {
        id: "c13-a2",
        text: "Kiskorú ingatlanának (pl. garázs) átruházásához és megterheléséhez a törvényes képviselő nyilatkozatán túl a gyámhatóság jóváhagyása IS szükséges.",
        isTrue: true,
      },
      {
        id: "c13-a3",
        text: "Gyámhatósági jóváhagyás szükséges továbbá az öröklés visszautasításához és a tartásról való lemondáshoz is.",
        isTrue: true,
      },
      {
        id: "c13-a4",
        text: "Ha mindkét szülő egyetért és aláírja az adásvételi szerződést, nincs szükség gyámhatósági engedélyre.",
        isTrue: false,
      },
      {
        id: "c13-a5",
        text: "Kiskorú 100.000 Ft felett még a saját munkával keresett pénzéből sem vásárolhat szülői aláírás nélkül.",
        isTrue: false,
      },
    ],
    detailedSolution:
      "Bálint 16 évesen korlátozottan cselekvőképes. Főszabály szerint ugyan szülői beleegyezés kellene a jognyilatkozataihoz, ám a Ptk. külön kivételt tesz a munkával szerzett keresményre: azzal önállóan rendelkezhet, és annak erejéig kötelezettséget vállalhat – tehát a 350.000 Ft-os telefonvétel teljes mértékben érvényes. Ezzel szemben az ingatlan (garázs) eladása a kiemelten védett ügyletek közé tartozik, ahol a szülői nyilatkozat önmagában kevés: a gyámhatóság jóváhagyása nélkül a szerződés érvénytelen!",
    keyRule:
      "Korlátozottan cselekvőképes (14–18): munkával szerzett keresmény = teljesen önálló | Ingatlan / öröklés visszautasítása / tartásról lemondás = szülő + gyámhatóság!",
  },
  {
    id: "case-14-holtnak-nyilvanitas",
    topicId: "jogalanyok",
    isOriginalSlide: false,
    slideSource: "2. ea – 4. dia (Jogképesség megszűnése)",
    title: "7 éve eltűnt személy holtnak nyilvánítása és váratlan előkerülése",
    story:
      "Tamás 7 éve nyomtalanul eltűnt egy tengeri vitorlástúrán, életben létére azóta semmilyen adat nem merült fel. Felesége kérelmére a bíróság jogerősen holtnak nyilvánította, a házasság megszűnt, gyermekei megörökölték a lakását. Fél évvel később azonban Tamás élve hazatér.",
    question: "Mi a holtnak nyilvánítás jogi természete, és mi történik Tamás előkerülésekor?",
    verdictOptions: [
      {
        id: "c14-v1",
        label:
          "Az 5 év elteltével kimondott holtnak nyilvánítás megdönthető halálvélelem; előkerülésekor a határozat hatálytalan és helyreáll az eredeti állapot (kiv. jóhiszemű új házasság).",
        isCorrect: true,
      },
      {
        id: "c14-v2",
        label:
          "A holtnak nyilvánítás megdönthetetlen: Tamás jogképessége véglegesen megszűnt, új személyazonosságot kell kérnie.",
        isCorrect: false,
      },
      {
        id: "c14-v3",
        label:
          "A bíróság jogsértően járt el, mert holtnak nyilvánításra csak az eltűnéstől számított 10 év után kerülhet sor.",
        isCorrect: false,
      },
      {
        id: "c14-v4",
        label:
          "Előkerülése esetén a jogképessége visszatér, de az örökléssel elszállt lakását már semmiképp nem kaphatja vissza.",
        isCorrect: false,
      },
    ],
    argumentPrompt: "Jelöld be a 2. ea 4. diája szerinti helyes tételeket:",
    argumentChips: [
      {
        id: "c14-a1",
        text: "Eltűnésétől számítva 5 évnek kell eltelnie úgy, hogy közben nem merült fel életben létére utaló adat.",
        isTrue: true,
      },
      {
        id: "c14-a2",
        text: "A holtnak nyilvánítás megdönthető vélelem: a halálhoz fűződő jogkövetkezmények (jogképesség megszűnése, házasság megszűnése, öröklés megnyílása) beállnak.",
        isTrue: true,
      },
      {
        id: "c14-a3",
        text: "Ha a holtnak nyilvánított előkerül, a határozat hatálytalan, a jogkövetkezmények hatálytalanná válnak és az eredeti állapotot helyre kell állítani.",
        isTrue: true,
      },
      {
        id: "c14-a4",
        text: "Kivételt képez, ha a házastárs jóhiszeműen időközben új házasságot kötött – az érvényben marad.",
        isTrue: true,
      },
      {
        id: "c14-a5",
        text: "A holtnak nyilvánítást az anyakönyvvezető automatikusan végzi bírósági eljárás nélkül.",
        isTrue: false,
      },
    ],
    detailedSolution:
      "A természetes személy jogképessége halállal (halotti anyakönyvi kivonat) vagy holtnak nyilvánítással szűnik meg. A holtnak nyilvánítás bírósági eljárásban, az eltűnéstől számított 5 év eredménytelen eltelte után történik, és megdönthető vélelmet keletkeztet. Beállnak a halál jogkövetkezményei (öröklés, házasság megszűnése). Ha azonban az érintett élve előkerül, a határozat hatálytalanná válik, és az eredeti állapotot helyre kell állítani (a lakás/vagyon visszajár; egyedül a volt házastárs jóhiszemű új házassága marad fenn).",
    keyRule:
      "Holtnak nyilvánítás = 5 év eltűnés után, megdönthető halálvélelem; előkerüléskor hatálytalan + eredeti állapot helyreállítása.",
  },
  {
    id: "case-15-ev-szuneteles-3ev",
    topicId: "vallalkozok",
    isOriginalSlide: false,
    slideSource: "4. ea – 8–9. dia (EV szünetelés és megszűnés)",
    title: "Egyéni vállalkozó 3 év 2 hónapos szünetelése és közbeni számlázása",
    story:
      "Dániel egyéni vállalkozó 2023. január 10-én bejelentette tevékenysége szüneteltetését. A szünetelés ideje alatt, 2024 nyarán egy régi ügyfelének azért kiállított egy 400.000 Ft-os számlát egy új tanácsadásról, majd egészen 2026. március végéig (3 év 2 hónapig) nem jelentette be a tevékenység folytatását.",
    question: "Milyen jogsértések történtek, és mi lett az egyéni vállalkozói jogviszony sorsa?",
    verdictOptions: [
      {
        id: "c15-v1",
        label:
          "Szünetelés alatt tilos új tevékenységet végezni és számlázni; ráadásul a 3 évet meghaladó szünetelés miatt az egyéni vállalkozása megszűnik (a hatóság megtiltja a folytatást).",
        isCorrect: true,
      },
      {
        id: "c15-v2",
        label:
          "A szünetelés felső határa 5 év, és évente egyszer megengedett egy alkalmi számla kiállítása.",
        isCorrect: false,
      },
      {
        id: "c15-v3",
        label:
          "A 2024-es számlakiállítással automatikusan újraindult az egyéni vállalkozása, így a 3 év nem telt le.",
        isCorrect: false,
      },
      {
        id: "c15-v4",
        label:
          "A szünetelés alatt csak az új ügyfeleknek tilos számlázni, régi ügyfélnek bármikor lehet.",
        isCorrect: false,
      },
    ],
    argumentPrompt: "Válaszd ki az Evectv. szerinti igaz állításokat:",
    argumentChips: [
      {
        id: "c15-a1",
        text: "Az egyéni vállalkozói szünetelés tartama minimum 1 hónap, maximum 3 év lehet.",
        isTrue: true,
      },
      {
        id: "c15-a2",
        text: "Szünetelés alatt az egyéni vállalkozó tevékenységet nem végezhet, új jogokat és kötelezettségeket (számlát) nem szerezhet.",
        isTrue: true,
      },
      {
        id: "c15-a3",
        text: "Szünetelés alatt kizárólag a szünetelés előtt keletkezett korábbi fizetési kötelezettségek teljesíthetők.",
        isTrue: true,
      },
      {
        id: "c15-a4",
        text: "Ha a szünetelés a 3 évet meghaladja, a hatóság a tevékenység folytatását megtiltja / az EV megszűnik.",
        isTrue: true,
      },
      {
        id: "c15-a5",
        text: "Szünetelés alatt a kamarai hozzájárulást (5.000 Ft) duplán kell fizetni.",
        isTrue: false,
      },
    ],
    detailedSolution:
      "Az Evectv. (2009. évi CXV. tv.) alapján az egyéni vállalkozó szüneteltetése bejelentéshez kötött, időtartama 1 hónaptól legfeljebb 3 évig terjedhet. A szünetelés alatt gazdasági tevékenység nem végezhető, új jogok és kötelezettségek nem szerezhetők (így új munkáról szóló számla kibocsátása is jogsértő; legfeljebb a szünetelés előtti tartozások rendezhetők). Amennyiben a vállalkozó a 3 év letelte előtt nem jelenti be a folytatást, a 3 év túllépése miatt az EV tevékenység megszűnik (hatósági tiltással/törléssel).",
    keyRule:
      "EV szünetelés = 1 hónap – 3 év; alatta tilos az új munka/számlázás; 3 év felett az EV megszűnik!",
  },
  {
    id: "case-16-ozvegy-es-ostermelo",
    topicId: "vallalkozok",
    isOriginalSlide: false,
    slideSource: "4. ea – 9. és 12. dia (EV halála + Őstermelő)",
    title: "Elhunyt EV özvegyének folytatási joga & 17 éves őstermelő turizmus-korlátja",
    story:
      "Egy idős egyéni vállalkozó elhunyt, ám özvegye szeretné továbbvinni a jól működő pékséget (folyamatos tevékenységként). Ugyanekkor 17 éves unokájuk, aki saját tulajdonú szántófölddel rendelkezik, mezőgazdasági őstermelőként kíván működni úgy, hogy bevétele 65%-a zöldségtermesztésből, 35%-a pedig falusi turizmusból származna.",
    question: "Jogszerű-e az özvegy továbbfolytatási terve, illetve a 17 éves unoka őstermelői terve?",
    verdictOptions: [
      {
        id: "c16-v1",
        label:
          "Az özvegy továbbfolytathatja az EV-t; a 17 éves unoka lehet őstermelő, DE kiegészítő tevékenységből (falusi turizmus) max. 25% lehet a bevétele (a 35% túllépi a korlátot!).",
        isCorrect: true,
      },
      {
        id: "c16-v2",
        label:
          "Az özvegy nem folytathatja, mert az EV halálával öröklés nélkül megszűnik; az unoka pedig 18 éves kor alatt nem lehet őstermelő.",
        isCorrect: false,
      },
      {
        id: "c16-v3",
        label:
          "Mindkét terv teljes mértékben jogszerű: 2021 óta az őstermelők korlátozás nélkül végezhetnek falusi turizmust.",
        isCorrect: false,
      },
      {
        id: "c16-v4",
        label:
          "Az özvegy csak akkor folytathatja, ha előbb egyszemélyes Kft.-vé alakítja az elhunyt EV-t, és az unoka csak az őcsg keretében dolgozhat.",
        isCorrect: false,
      },
    ],
    argumentPrompt: "Válaszd ki a 4. ea alapján helyes jogi tételeket:",
    argumentChips: [
      {
        id: "c16-a1",
        text: "Az egyéni vállalkozó halála napján az EV megszűnik, kivéve, ha az özvegy vagy az örökös továbbfolytatja (folyamatos tevékenységként).",
        isTrue: true,
      },
      {
        id: "c16-a2",
        text: "Mezőgazdasági őstermelő az lehet, aki betöltötte a 16. életévét, saját gazdasággal rendelkezik (tulajdon/bérlet) és szerepel a NAK/FELIR nyilvántartásában.",
        isTrue: true,
      },
      {
        id: "c16-a3",
        text: "2021-től az őstermelő folytathat kiegészítő tevékenységet (falusi/agroturizmus, kézművesség, élelmiszer), de annak bevétele nem haladhatja meg az összes bevétel 25%-át.",
        isTrue: true,
      },
      {
        id: "c16-a4",
        text: "2021 óta megszűnt az őstermelői igazolvány és az értékesítési betétlap évenkénti érvényesítése (valamint a kistermelői kategória is).",
        isTrue: true,
      },
      {
        id: "c16-a5",
        text: "A családi mezőgazdasági társaságban (csmt) is érvényes a 25%-os kiegészítő bevételi korlát.",
        isTrue: false,
      },
    ],
    detailedSolution:
      "Kettős vizsgakérdés a 4. előadásból: (1) Egyéni vállalkozó halála esetén – akárcsak cselekvőképesség elvesztésekor a törvényes képviselő – az özvegy vagy az örökös folyamatosan továbbfolytathatja a tevékenységet. (2) Mezőgazdasági őstermelő (2020. évi CXXIII. tv.) már a 16. életévét betöltött, saját gazdasággal rendelkező személy is lehet. 2021-től kiegészítő tevékenységként végezhető falusi és agroturizmus is, de szigorú korláttal: a kiegészítő bevétel legfeljebb az összes bevétel 25%-a lehet (ez a korlát a jogi személyű csmt-re már nem vonatkozik!).",
    keyRule:
      "EV halála: özvegy/örökös folytathatja | Őstermelő: 16 év felett + kiegészítő tevékenység max. 25%-os bevételi korláttal!",
  },
  {
    id: "case-17-elotarsasag-elutasitas",
    topicId: "gt-alapitas",
    isOriginalSlide: false,
    slideSource: "5. ea (Alapítás 17. dia + Szervezet 21. dia)",
    title: "Előtársaság (Kft. b.a.) bejegyzésének elutasítása és VTV-felelősség",
    story:
      "Az újonnan alakuló „Alfa Építő Kft. b.a.” a társasági szerződés ügyvédi ellenjegyzése után, de még a cégbejegyzés előtt megrendel 4 millió Ft értékű építőanyagot. A cégbíróság azonban jogerősen elutasítja a cég bejegyzését. A tagok addig összesen 1,5 millió Ft-ot fizettek be a társaság javára.",
    question: "Mi a teendő az elutasítás után, és ki felel a fennmaradó 2,5 millió Ft-ért?",
    verdictOptions: [
      {
        id: "c17-v1",
        label:
          "Azonnali működés-megszüntetés kötelező; a 1,5M Ft feletti 2,5M Ft-os tartozásért a Kft. ügyvezetője (VTV) OBJEKTÍV felelősséggel, kimentés nélkül felel saját magánvagyonával.",
        isCorrect: true,
      },
      {
        id: "c17-v2",
        label:
          "Mivel a Kft. sosem jött létre, a 4 milliós szerződés semmis, így a szállítónak semmi sem jár vissza.",
        isCorrect: false,
      },
      {
        id: "c17-v3",
        label:
          "A fennmaradó 2,5 millió Ft-ért a két Kft.-tag egyetemlegesen és korlátlanul felel, az ügyvezető nem vonható felelősségre.",
        isCorrect: false,
      },
      {
        id: "c17-v4",
        label:
          "A társaság 6 hónapig még folytathatja az építkezést az elutasítás után, hátha addig kigazdálkodja a tartozást.",
        isCorrect: false,
      },
    ],
    argumentPrompt: "Válaszd ki az előtársaság elutasítására igaz szabályokat:",
    argumentChips: [
      {
        id: "c17-a1",
        text: "A cégbejegyzés elutasítása esetén az előtársaság működését haladéktalanul (azonnal) meg kell szüntetni.",
        isTrue: true,
      },
      {
        id: "c17-a2",
        text: "Az előtársasági szakaszban vállalt kötelezettségeket teljesíteni kell: először a társaság befizetett vagyonából (itt 1,5 millió Ft).",
        isTrue: true,
      },
      {
        id: "c17-a3",
        text: "Ha a vagyon nem elég, korlátozott tagi felelősségű társaság (Kft., Rt.) esetén a VTV objektív felelősséggel, kimentés nélkül felel a hitelezői igényekért magánvagyonából.",
        isTrue: true,
      },
      {
        id: "c17-a4",
        text: "Korlátlan tagi felelősségű társaságnál (Kkt., Bt.) a fedezetlen tartozásokért a korlátlanul felelős tagok is helytállnak.",
        isTrue: true,
      },
      {
        id: "c17-a5",
        text: "A VTV mentesül a felelősség alól, ha bizonyítja, hogy az elutasítást az ügyvéd hibája okozta.",
        isTrue: false,
      },
    ],
    detailedSolution:
      "Az előtársaság („b.a.” toldat) a létesítő okirat ellenjegyzésétől a cégbejegyzésig (vagy elutasításig) működik. Ha a cégbíróság elutasítja a bejegyzést, a gazdasági tevékenységet azonnal abba kell hagyni, de a már megkötött szerződéseket teljesíteni kell! Első körben a befizetett vagyon szolgál fedezetül (1,5M Ft). Mivel Kft.-ről van szó (korlátozott tagi felelősség), a hiányzó 2,5 millió Ft-ot a vezető tisztségviselő (VTV) köteles megfizetni saját magánvagyonából – ez objektív felelősség, nincs kimentési lehetőség!",
    keyRule:
      "Előtársasági bejegyzés elutasítása = azonnali leállás + vagyonból fizetés -> hiány esetén Kft./Rt.-nél VTV objektív, kimentés nélküli magánvagyoni felelőssége!",
  },
  {
    id: "case-18-nav-adoregisztracio",
    topicId: "gt-alapitas",
    isOriginalSlide: false,
    slideSource: "5. ea (Alapítás) – 16. dia (Adóregisztrációs eljárás)",
    title: "NAV adóregisztráció: 6,2 millió Ft-os előző céges adótartozás",
    story:
      "Tamás új Kft.-t alapít és ő lesz az ügyvezetője. Az adóregisztrációs eljárásban kiderül, hogy Tamás előző, megszűnt cége 6,2 millió Ft adótartozást hagyott hátra – ugyanakkor Tamás hitelt érdemlően igazolja, hogy a vevői nem fizették ki a számláit, ő pedig mindent megtett (fizetési meghagyás, per, felszámolás) a behajtás érdekében.",
    question: "Mi a NAV döntése az adószám megállapításáról, és mit tehet Tamás?",
    verdictOptions: [
      {
        id: "c18-v1",
        label:
          "5 millió Ft feletti tartozás miatt a NAV megtagadja az adószámot, DE Tamás sikeres kimentési kérelmet terjeszthet elő a behajtatlan vevőkövetelések igazolásával.",
        isCorrect: true,
      },
      {
        id: "c18-v2",
        label:
          "Az 5 millió Ft feletti adótartozás abszolút eltiltást jelent, semmilyen kimentési kérelemnek nincs helye.",
        isCorrect: false,
      },
      {
        id: "c18-v3",
        label:
          "A NAV nem tagadhatja meg az adószámot, csupán 1 évre adófizetési biztosítékot (pénzbeli letétet) kell letennie.",
        isCorrect: false,
      },
      {
        id: "c18-v4",
        label:
          "A NAV-nak nincs jogosultsága a korábbi cégek tartozásait vizsgálni alapításkor, csak 1 év működés után.",
        isCorrect: false,
      },
    ],
    argumentPrompt: "Válaszd ki az adóregisztrációs eljárás helyes szabályait:",
    argumentChips: [
      {
        id: "c18-a1",
        text: "A NAV alapításkor és személyi kör változásakor vizsgálja a VTV és a többségi tulajdonos jelenlegi vagy korábbi cégeit (1–8 munkanapos döntés).",
        isTrue: true,
      },
      {
        id: "c18-a2",
        text: "5 millió Ft-ot meghaladó adótartozás esetén a NAV főszabály szerint megtagadja az adószám megállapítását.",
        isTrue: true,
      },
      {
        id: "c18-a3",
        text: "Kimentési kérelemnek van helye, ha a tartozás oka, hogy a teljesítés ellenértékét az üzletfelek nem egyenlítették ki, és a VTV az igényérvényesítésben megfelelően járt el.",
        isTrue: true,
      },
      {
        id: "c18-a4",
        text: "1–5 millió Ft közötti korábbi adótartozásnál a NAV nem megtagadja az adószámot, hanem 1 évig tartó adófizetési biztosítékot (pénzbeli letétet) kér.",
        isTrue: true,
      },
      {
        id: "c18-a5",
        text: "A cégbíróság akkor is bejegyzi a Kft.-t, ha a NAV jogerősen megtagadta az adószámot.",
        isTrue: false,
      },
    ],
    detailedSolution:
      "A 2012 óta működő adóregisztrációs eljárás célja a „fantomcégek” kiszűrése. A NAV 1–8 munkanapon belül megvizsgálja a VTV és a többségi tulajdonos korábbi/jelenlegi cégeit: (1) 1–5M Ft közötti adótartozásnál 1 évre szóló adófizetési biztosítékot (letétet) kér (jogszerű működés esetén 1 év után visszajár). (2) 5M Ft feletti tartozásnál megtagadja az adószámot – kivéve, ha a kérelmező kimentési kérelemben bizonyítja, hogy üzletfelei nem fizettek neki, és ő minden jogi lépést megtett a követelés behajtására.",
    keyRule:
      "NAV adóregisztráció: 1–5M Ft = 1 éves pénzbeli biztosíték | >5M Ft = adószám megtagadása (DE kimentési kérelem lehetséges!).",
  },
  {
    id: "case-19-felmentveny-wrongful-trading",
    topicId: "gt-szervezet",
    isOriginalSlide: false,
    slideSource: "5. ea (Szervezet) – 18. és 20. dia",
    title: "Valótlan adatokkal szerzett felmentvény és Wrongful Trading",
    story:
      "Egy Kft. éves rendes taggyűlése megadja a felmentvényt az ügyvezetőnek. Később kiderül, hogy az ügyvezető kozmetikázott, valótlan adatokkal terjesztette elő a beszámolót. Továbbá a cég már fizetésképtelenséggel fenyegető helyzetben volt, amikor az ügyvezető az egyik baráti hitelezőt kifizette a többi hitelező kárára, majd a Kft. felszámolással jogutód nélkül megszűnt.",
    question: "Védi-e a felmentvény az ügyvezetőt, és perelhetik-e őt a károsult hitelezők?",
    verdictOptions: [
      {
        id: "c19-v1",
        label:
          "A felmentvény NEM védi a valótlan adatok miatt a Kft.-vel szemben, ÉS a felszámolás után a hitelezők a wrongful trading szabályai alapján perelhetik az ügyvezetőt.",
        isCorrect: true,
      },
      {
        id: "c19-v2",
        label:
          "A megadott felmentvény véglegesen mentesíti az ügyvezetőt mind a tagok, mind a külső hitelezők követeléseivel szemben.",
        isCorrect: false,
      },
      {
        id: "c19-v3",
        label:
          "A felmentvény megdől, de a hitelezők kizárólag a tagokat perelhetik, mivel a Kft. vagyonából kellett volna kielégíteni őket.",
        isCorrect: false,
      },
      {
        id: "c19-v4",
        label:
          "Wrongful trading csak akkor alkalmazható, ha a cég még nem szűnt meg és végelszámolás alatt áll.",
        isCorrect: false,
      },
    ],
    argumentPrompt: "Jelöld be a VTV belső és külső felelősségére igaz állításokat:",
    argumentChips: [
      {
        id: "c19-a1",
        text: "A felmentvény főszabály szerint kizárja a kártérítési igényt a VTV-vel szemben – kivéve, ha valótlan vagy hiányos adatok alapján kapta.",
        isTrue: true,
      },
      {
        id: "c19-a2",
        text: "A wrongful trading 3 konjunktív feltétele itt teljesült: (1) fizetésképtelenséggel fenyegető helyzet, (2) hitelezői érdekek figyelmen kívül hagyása, (3) felszámolással való jogutód nélküli megszűnés.",
        isTrue: true,
      },
      {
        id: "c19-a3",
        text: "Wrongful trading esetén a kielégítetlen hitelezők peres eljárásban követelhetnek kártérítést a VTV-től.",
        isTrue: true,
      },
      {
        id: "c19-a4",
        text: "A VTV saját társaságával szembeni belső kártérítési igénye 1 év alatt elévül.",
        isTrue: false,
      },
      {
        id: "c19-a5",
        text: "A felmentvényt a felügyelőbizottság adja meg évente egyszer.",
        isTrue: false,
      },
    ],
    detailedSolution:
      "Két vizsgakulcs találkozik ebben a tényállásban: (1) A felmentvényt a legfőbb szerv (taggyűlés) adja az éves rendes ülésen a VTV előző évi munkájáról; joghatása, hogy a társaság nem érvényesíthet kártérítési igényt ellene (5 éven belül sem) – KIVÉVE, ha valótlan vagy hiányos adatok alapján adták meg! (2) A wrongful trading (2006-tól) három együttes feltétele: fizetésképtelenséggel fenyegető helyzetben a hitelezői érdekek figyelmen kívül hagyása (pl. egyes hitelezők előnyben részesítése), és a cég felszámolással történő jogutód nélküli megszűnése -> a kielégítetlen hitelezők perben érvényesíthetik követelésüket a VTV-vel szemben.",
    keyRule:
      "Felmentvény megdől = valótlan/hiányos adatok | Wrongful trading = fenyegető fizetésképtelenség + hitelezői érdek mellőzése + felszámolás.",
  },
  {
    id: "case-20-bt-kulag-halala-7ho",
    topicId: "kkt-bt",
    isOriginalSlide: false,
    slideSource: "9. ea – 15. dia (Bt. jogutód nélküli megszűnése)",
    title: "Bt. egyetlen kültagja elhunyt, 7 hónapja nincs új tag",
    story:
      "Egy kétszemélyes Bt. (1 beltag, 1 kültag) egyetlen kültagja elhunyt, örököse nem akar belépni, elszámolást kér. A megmaradt egyedüli beltag 7 hónapon keresztül nem jelent be új kültagot és a társasági szerződést sem módosítja. (Vizsgáld azt a párhuzamos esetet is, ha csak egyetlen kültag maradt volna egyedül az átmenet alatt!)",
    question: "Mi történik a Bt.-vel a 7. hónapban, és mi a szabály a magára maradt kültagra?",
    verdictOptions: [
      {
        id: "c20-v1",
        label:
          "A 6 hónapos határidő elmulasztása miatt törvényességi felügyeleti eljárásban a Bt. jogutód nélkül megszűnik; ha csak kültag maradt volna, a 6 hónapos átmenetben a beltagéval azonos korlátlan felelősség terhelné!",
        isCorrect: true,
      },
      {
        id: "c20-v2",
        label:
          "A Bt. a kültag halálának napján azonnal megszűnt, 6 hónapos türelmi idő csak Kft.-nél létezik.",
        isCorrect: false,
      },
      {
        id: "c20-v3",
        label:
          "A megmaradt beltag korlátlan ideig működtetheti a társaságot egyszemélyes betéti társaságként.",
        isCorrect: false,
      },
      {
        id: "c20-v4",
        label:
          "Ha csak egy kültag maradt volna egyedül, az átmeneti időszakban továbbra is korlátozott maradna a felelőssége.",
        isCorrect: false,
      },
    ],
    argumentPrompt: "Jelöld be a Bt. megszűnésének és átmenetének pontos szabályait:",
    argumentChips: [
      {
        id: "c20-a1",
        text: "Valamennyi beltag vagy valamennyi kültag tagságának megszűnése esetén 6 hónap áll rendelkezésre az orvoslásra (új tag, Kkt.-vá alakulás vagy tagi jogállás-váltás).",
        isTrue: true,
      },
      {
        id: "c20-a2",
        text: "A 6 hónap eredménytelen eltelte után a cégbíróság törvényességi felügyeleti eljárást indít, amelynek végén a Bt. megszűnik.",
        isTrue: true,
      },
      {
        id: "c20-a3",
        text: "A 6 hónapos átmeneti időszak alatt a magára maradt kültag(ok) felelőssége a beltagéval azonos (korlátlan)! ",
        isTrue: true,
      },
      {
        id: "c20-a4",
        text: "A be nem lépő örökössel 3 hónapon belül pénzben kell elszámolni a megszűnéskori vagyon arányos részével.",
        isTrue: true,
      },
      {
        id: "c20-a5",
        text: "A Bt. automatikusan egyszemélyes Kft.-vé alakul át a 6. hónap végén cégbírósági eljárás nélkül.",
        isTrue: false,
      },
    ],
    detailedSolution:
      "A Bt. alapvető fogalmi eleme, hogy legalább 1 beltag és legalább 1 kültag legyen benne. Ha valamennyi kültag vagy valamennyi beltag kiesik, a társaság 6 hónapig még fennmaradhat, hogy (1) új beltagot/kültagot jelentsenek be, (2) Kkt.-vá alakuljanak (ehhez legalább 2 tag kell!), vagy (3) több meglévő tag esetén valamelyikük jogállást váltson. A 6 hónap elteltével (itt a 7. hónapban) a törvényességi felügyeleti eljárás eredménytelensége miatt a Bt. megszűnik! Kritikus ZH-csapda: ha beltag nélkül csak kültag(ok) maradtak, az átmeneti időszakban a kültag felelőssége korlátlan, akárcsak a beltagé!",
    keyRule:
      "Bt. beltag vagy kültag nélkül: 6 hónap rendezésre -> utána törvényességi felügyelet és megszűnés; átmenetben a kültag is korlátlanul felel!",
  },
  {
    id: "case-21-kft-feltokesites-uzletresz",
    topicId: "kft-rt",
    isOriginalSlide: false,
    slideSource: "10. ea – 6. és 9. dia (Feltőkésítés + Üzletrész átruházása)",
    title: "Kft. feltőkésítése 0 Ft kezdő befizetéssel és üzletrész-eladás kívülállónak",
    story:
      "Három tag 2024-ben alapított egy Kft.-t 3 millió Ft jegyzett törzstőkével, de a 2022 óta hatályos szabályra hivatkozva alapításkor 0 Ft készpénzt fizettek be (nyereségből való feltőkésítéssel). Az 1. teljes üzleti év végén 2 millió Ft adózott nyereségük lett, amiből osztalékot akarnak kivenni. Közben egyikük el akarja adni az üzletrészét egy kívülállónak a többi tag és a Kft. értesítése nélkül.",
    question: "Kivehetnek-e osztalékot, és érvényesen átruházható-e így az üzletrész kívülállóra?",
    verdictOptions: [
      {
        id: "c21-v1",
        label:
          "NEM és NEM – amíg a pénzbeli törzsbetét nincs teljesítve, tilos osztalékot fizetni; ÉS kívülállóra pénzért csak teljes befizetés és az elővásárlási jog tiszteletben tartása mellett adható el üzletrész.",
        isCorrect: true,
      },
      {
        id: "c21-v2",
        label:
          "Osztalékot kivehetnek a 2 millió Ft feléből, de az üzletrészt csak a többi tag egyhangú engedélyével adhatják el.",
        isCorrect: false,
      },
      {
        id: "c21-v3",
        label:
          "Osztalék tilos, de a Kft. üzletrésze bármikor szabadon eladható kívülállónak a befizetéstől függetlenül.",
        isCorrect: false,
      },
      {
        id: "c21-v4",
        label:
          "A 0 Ft kezdő befizetésű Kft. eleve törvénytelen, 2022 óta kötelező legalább 50%-ot alapításkor befizetni.",
        isCorrect: false,
      },
    ],
    argumentPrompt: "Válaszd ki a 10. ea alapján igaz szabályokat:",
    argumentChips: [
      {
        id: "c21-a1",
        text: "2022-től a tagok pénzbeli hozzájárulása alapításkor 0 Ft is lehet, egészben vagy részben a társaság nyereségéből teljesíthető (feltőkésítés).",
        isTrue: true,
      },
      {
        id: "c21-a2",
        text: "A feltőkésítés alatt (a pénzbeli törzsbetétek teljes befizetéséig) TILOS osztalékot kifizetni, és a tagok a be nem fizetett rész erejéig saját vagyonukkal helytállnak.",
        isTrue: true,
      },
      {
        id: "c21-a3",
        text: "A feltőkésítést a 2. teljes üzleti évről szóló beszámoló elfogadásától számított 3 hónapon belül kell teljesíteni (különben a tagoknak kell befizetniük).",
        isTrue: true,
      },
      {
        id: "c21-a4",
        text: "Kívülálló személyre pénz ellenében történő üzletrész-átruházás feltétele: a törzsbetét teljes befizetése + az elővásárlási jog jogosultjai (1. tagok, 2. Kft., 3. taggyűlés által kijelölt személy) ne éljenek vele.",
        isTrue: true,
      },
      {
        id: "c21-a5",
        text: "Kívülállónak eladott üzletrésznél az új tag az adásvételi szerződés aláírásától gyakorolhatja jogait, bejelentés nélkül is.",
        isTrue: false,
      },
    ],
    detailedSolution:
      "A 2022-es szabályozás megengedi a „feltőkésítéses” Kft.-alapítást (induláskor 0 Ft készpénz), de szigorú hitelezővédelmi fékekkel: (1) Amíg a törzsbetétek nincsenek teljesen befizetve/feltőkésítve, tilos osztalékot kivenni (a nyereséget a törzstőke feltöltésére kell fordítani), és a tagok helytállnak a nem teljesített hozzájárulás erejéig! Határidő: a 2. teljes üzleti évről készült beszámoló elfogadásától számított 3 hónap. (2) Kívülállóra pénzért csak akkor ruházható át üzletrész, ha a törzsbetétet már teljes egészében befizették, és érvényesült az elővásárlási sorrend (1. tagok, 2. Kft., 3. kijelölt személy).",
    keyRule:
      "Feltőkésítés: nincs osztalék a teljes befizetésig (határidő: 2. év beszámoló + 3 hó) | Kívülállóra eladás = teljes befizetés + elővásárlási jog (Tag -> Kft. -> Kijelölt).",
  },
  {
    id: "case-22-sajat-toke-felszamolas",
    topicId: "megszunes",
    isOriginalSlide: false,
    slideSource: "12. ea – 7., 17. és 18. dia (Kényszerátalakulás + Felszámolás)",
    title: "2 évnyi alacsony saját tőke és felszámolási hitelezői sorrend",
    story:
      "Egy 3 millió Ft jegyzett tőkéjű Kft. saját tőkéje két egymást követő üzleti évben 1,8 millió Ft-ra csökkent, de a tagok nem tettek semmit. Később a Kft. fizetésképtelenné vált és elrendelték a felszámolását („f.a.”). A hitelezői igények között van: (A) az alkalmazottak elmaradt munkabére és végkielégítése, (B) a NAV elmaradt ÁFA-tartozása, és (C) a 60%-os többségi tulajdonos tag korábbi tagi kölcsöne.",
    question:
      "Mi lett volna a teendő a 2 évnyi alacsony saját tőke miatt, és milyen sorrendben részesül a 3 hitelező a felszámolásban?",
    verdictOptions: [
      {
        id: "c22-v1",
        label:
          "3 hónapon belül új tőkét kellett volna biztosítani (vagy 60 napon belül átalakulásról/megszűnésről dönteni); a felszámolási sorrend: 1. munkabér (1. kategória), 2. NAV ÁFA (4. kategória), 3. többségi tag kölcsöne (7. kategória).",
        isCorrect: true,
      },
      {
        id: "c22-v2",
        label:
          "A felszámolási sorrendben mindig a NAV áll az 1. helyen (közterhek), őt követi a munkabér és végül a tagi kölcsön.",
        isCorrect: false,
      },
      {
        id: "c22-v3",
        label:
          "A többségi tag kölcsöne a munkabérrel azonos 1. kategóriába kerül, mert ő mentette meg korábban a céget.",
        isCorrect: false,
      },
      {
        id: "c22-v4",
        label:
          "Csak akkor kell tőkét rendezni, ha 5 egymást követő évben csökken a saját tőke 1 millió Ft alá.",
        isCorrect: false,
      },
    ],
    argumentPrompt: "Jelöld be a 12. előadás szerinti pontos szabályokat:",
    argumentChips: [
      {
        id: "c22-a1",
        text: "Ha a saját tőke 2 egymást követő évben nem éri el a jegyzett tőke minimumát (3M Ft), 3 hónapon belül új tőke biztosítása (tagi kölcsön, pótbefizetés) vagy 60 napon belül átalakulás/megszűnés szükséges.",
        isTrue: true,
      },
      {
        id: "c22-a2",
        text: "A munkabér és végkielégítés a felszámolási költségek körében az 1. kielégítési kategóriában áll.",
        isTrue: true,
      },
      {
        id: "c22-a3",
        text: "Az adók és járulékok (közterhek) a 7 lépcsős hitelezői sorrend 4. helyén szerepelnek.",
        isTrue: true,
      },
      {
        id: "c22-a4",
        text: "A VTV, vezető állású munkavállaló és többségi befolyással rendelkező tag követelése a legutolsó, 7. helyre kerül.",
        isTrue: true,
      },
      {
        id: "c22-a5",
        text: "A felszámolás kezdő időpontja (Cégközlöny) után minden tartozás lejárttá válik, és a hitelezők 40 napon belül (180 napos jogvesztő határidőig) jelenthetik be igényüket.",
        isTrue: true,
      },
      {
        id: "c22-a6",
        text: "Felszámolás alatt a cégnevet „v.a.” toldattal kell használni.",
        isTrue: false,
      },
    ],
    detailedSolution:
      "A 12. előadás két kulcstémája egy esetben: (1) Kényszerátalakulás esete: ha a beszámoló szerinti saját tőke 2 egymást követő évben nem éri el a jegyzett tőke minimumát (Kft.-nél 3M Ft), a társaságnak 3 hónapon belül új tőke biztosításáról (pótbefizetés, tőkeemelés) kell gondoskodnia, vagy 60 napon belül döntenie kell az átalakulásról (pl. Bt.-vé, ahol nincs tőkeminimum) / egyesülésről / jogutód nélküli megszűnésről. (2) Felszámolás („f.a.” – nem „v.a.”, az a végelszámolás!): a 7-es hitelezői kielégítési sorrend: 1. Felszámolási költségek (munkabér, végkielégítés), 2. Tartásdíj, járadékok, 3. Magánszemély nem gazdasági követelése, 4. Adók, járulékok (közterhek), 5. Egyéb követelések, 6. Kamat, pótlék, bírság, 7. VTV / vezető állású / többségi tag / közeli hozzátartozó követelése.",
    keyRule:
      "2 év alacsony saját tőke -> 3 hó tőkerendezés / 60 nap átalakulás | Felszámolás („f.a.”) sorrend: 1. Munkabér -> 4. Adó -> 7. Többségi tag.",
  },
];
