{
const scan=(y,p)=>"scan:"+String(y).padStart(2,"0")+":"+p;
const MK="mk:";
const BANDS=[
 {n:"The thick of the jungle",g:"śraddhā to bhajana-kriyā",y:[770,990],mk:[1,2,3]},
 {n:"Glare and painted mangoes",g:"bhajana-kriyā to niṣṭhā",y:[580,770],mk:[4]},
 {n:"The thorn vine",g:"niṣṭhā to ruci",y:[480,580],mk:[5]},
 {n:"The last thorns",g:"ruci to prema",y:[250,480],mk:[6,7,8,9]}
];
// z: kind of growth. glare | fruit | thorn | under | elephant
const CARDS=[
{id:"four",b:0,z:"under",x:150,y:900,t:"Four kinds of jungle",
 mis:"“Once I take up bhakti, all my obstacles are gone at once.”",
 ans:[["q","At the beginning of this Third Shower of Nectar, Śrīla Viśvanātha Cakravartī Ṭhākura has given an elaborate description of anarthas. They are of four types: (1) those arising from impious activities, (2) those arising from pious activities, (3) those arising from offences and (4) those arising from bhakti."],
  ["q","The eradication of the four types of anarthas occurs in five stages: (1) partial (eka-deśa-vartinī), (2) extensive (bahu-deśa-vartinī), (3) almost complete (prāyikī), (4) complete (pūrṇā) and (5) absolute (ātyantikī)."]],
 src:[["Mādhurya-kādambinī 3.4a commentary and 3.4b, Gaudiya Vedanta Publications",MK+"s3-4b"]],mk:true},
{id:"thin",b:0,z:"under",x:330,y:840,t:"Why the jungle thins as the creeper climbs",
 mis:"“The jungle is cleared in one place on the path, and then it is over.”",
 ans:[["q","Upon engaging in the practice of bhakti [at the stage of bhajana-kriyā], there is a partial cessation (eka-deśa-vartinī-nivṛtti) of the anarthas that arise from the practice of bhakti. This is because this type of anartha manifests from bhajana-kriyā. At the stage of niṣṭhā, the cessation is complete (pūrṇā), and at the stage of ruci the cessation is absolute (ātyantikī)."],
  ["q","After commencing the practice of devotional service (bhajana-kriyā), the eradication of anarthas arising from past aparādhas is partial. Upon developing firm faith (niṣṭhā), the eradication is extensive. When one develops transcendental affection (rati) for Śrī Bhagavān, the eradication is almost complete. When the sun of love of Godhead (prema) rises, its destruction is complete."],
  ["n","So on this page the jungle is thickest at the roots, thins at niṣṭhā, and only the thorns born of offence reach up toward prema."]],
 src:[["Mādhurya-kādambinī 3.4f commentary and 3.4c Bhāvānuvāda",MK+"s3-4c"]],mk:true},

{id:"merge",b:1,z:"glare",x:70,y:700,t:"Merging is the highest goal",
 mis:"“The final aim is to merge into the light of brahman, where seer and seen are one.”",
 ans:[["q","In merging with the impersonal brahma, that which is relished, the person relishing and the act of relishing are one and the same. These jñānīs are thus deprived of the ecstatic taste, or innate bliss, of service to the Lord. Intelligent persons therefore prefer hell to brahma-sāyujya."],
  ["q","Who is more unfortunate than one who lives inside a storehouse of honey yet remains deprived of tasting even a drop of it?"]],
 src:[["Mādhurya-kādambinī 3.3g commentary",MK+"s3-3g"]],mk:true},
{id:"tail",b:1,z:"glare",x:120,y:630,t:"The light is higher than the Person",
 mis:"“Formless brahman is the real Absolute; Kṛṣṇa’s form comes after it.”",
 ans:[["q","In Taittirīya Upaniṣad (2.5.1) it is stated, “brahma pucchaṁ pratiṣṭhā – It is from the supremely blissful Personality of Godhead, Śrī Bhagavān, that brahma, the tail [metaphorically, of Śrī Bhagavān], obtains its substratum, or basis.” Therefore, Śrī Bhagavān is a far superior truth than brahma."],
  ["q","The peacock feather exists due to the existence of the peacock, not vice versa. … Similarly, the existence of Bhagavān’s impersonal aspect (brahma) is due to the existence of the personal aspect of Godhead, Śrī Bhagavān, not vice versa."]],
 src:[["Mādhurya-kādambinī 1.3a Bhāvānuvāda and footnote",MK+"s1-3a"]],mk:true},
{id:"restless",b:1,z:"glare",x:60,y:600,t:"Brahmānanda is enough",
 mis:"“The bliss of brahman is complete; nothing more is needed.”",
 ans:[["v","brahmānanda haite pūrṇānanda līlā-rasa\nbrahma-jñānī ākarṣiyā kare ātma-vaśa\nŚrī Caitanya-caritāmṛta (Madhya-līlā 17.137)"],
  ["q","The minds of those who have relished such bhakti-rasa (the mellows of devotion), or līlā-rasa (the mellows of Śrī Kṛṣṇa’s sweet pastimes), cannot be agitated even by the bliss of identifying with brahma (brahmānanda). On the other hand, by relishing bhakti, which is full of līlā-rasa, the jñānīs absorbed in brahmānanda become restless and a craving arises in them to relish bhakti-rasa, to which they are then drawn."]],
 src:[["Mādhurya-kādambinī 1.5k commentary",MK+"s1-5k"]],mk:true},

{id:"pratistha",b:1,z:"fruit",x:400,y:720,t:"Pratiṣṭhā, the parasitic creeper",
 mis:"“If my bhajana brings me respect and a following, that is a sign of my progress.”",
 ans:[["q","The desires for material enjoyment and liberation may have already been cut, but it is extremely difficult to remove the desire for recognition (pratiṣṭhā)."],
  ["q","Even if one has relinquished everything else, the desire for recognition, which is the root cause of all anarthas, is extremely difficult to give up."],
  ["q","When this desire for pratiṣṭhā finds a place in the heart, then pratiṣṭhā’s most beloved companion, envy (mātsarya), also takes shelter there."],
  ["q","The sādhaka should therefore not desire honour (amānī) but instead offer all respects to others (mānada), thus carefully abandoning the desire for honour forever."]],
 src:[["Mādhurya-kādambinī 3.4a commentary, quoting Hari-bhakti-vilāsa",MK+"s3-4a"]],mk:true},
{id:"bhai",b:1,z:"fruit",x:350,y:650,t:"“Brother Sahajiyā!”",
 mis:"“I can take up the moods of Vraja now, as I am: dress as a sakhī, sing of rasa, and I am a rasika.”",
 ans:[["w","You think you alone are a Vaiṣṇava. You think you alone are a bhāvuka. You think you alone are a rasika. You think Kṛṣṇa is caught in your material intelligence, and that the rasa of Kṛṣṇa-bhakti is bound in your material enjoying mind. You think you can fashion Kṛṣṇa, that you are expert in Kṛṣṇa-bhakti. Rūpa and Raghunātha could learn bhakti from you; among the rasikas of mundane rasa you are the best of all. You can make the transcendental Kṛṣṇa-līlā mundane. Full of anarthas, by the power of your rasikatā you have surpassed Jayadeva and Caṇḍīdāsa; Haridāsa Ṭhākura, devoted to the name, is your toy doll. Ṭhākura Narottama could not understand your rasikatā; he obstructed your pratiṣṭhā. The new party of rasikas who enjoy matter is your patron."],
  ["w","Brother Sahajiyā! Greedy for vraja-bhāva, you have brought the heart’s bhāva outside. To outside eyes everything has blossomed, and inside nothing of you is left. This body, food for dogs and jackals, you have made a transcendental gopa girl. Nourishing a man’s mood in the heart, outside you have become a veiled sakhī and put on a nose-ring. … Instead of a garland of transcendental forest flowers, decked in gold ornaments you go searching for a lover (nāgara)."]],
 src:[["Śrīla Bhaktisiddhānta Sarasvatī Prabhupāda, “Bhāi Sahajiyā!”, Śrī Gauḍīya Patrikā Yr 5 (1953–54) iss. 6, pp. 204–205 (author from the volume index)",scan(5,214)]],tr:true},
{id:"thirteen",b:1,z:"fruit",x:420,y:620,t:"The thirteen apasampradāyas",
 mis:"“Every group that sings Gaura’s name is following Mahāprabhu.”",
 ans:[["v","āula, bāula, kartābhajā, neḍā, darveśa, sā̃i\nsahajiyā, sakhībhekī, smārta, jāta-go̐sāi\nativāḍī, cūḍādhārī, gaurāṅga-nāgarī\ntotā kahe e terora saṅga nāhi kari"],
  ["w","Totārāma Dāsa Bābājī Mahārāja, whose name is seen in the verse above, is such a great soul following Vyāsa, of the Brahma sampradāya. … Out of the compassion for others’ suffering that came naturally to him, he made known the dramas of māyā to people wishing to enter the path of paramārtha, and so acted as their supreme friend and well-wisher."]],
 src:[["“Āulādi mata ki śuddha?” (letter and answer), Śrī Gauḍīya Patrikā Yr 16 (1964–65) iss. 9, pp. 348–349",scan(16,364)]],tr:true},
{id:"nagari",b:1,z:"fruit",x:300,y:600,t:"Gaurāṅga-nāgarī",
 mis:"“Gaurāṅga can be worshipped as the enjoyer of Navadvīpa’s women, as Kṛṣṇa is in Vraja.”",
 ans:[["w","Now some, giving up the bhajana-praṇālī of the old pure devotees and inventing new paths, have created an apasampradāya called “Nadīyā-nāgarī” or “Gaurāṅga-nāgarī”, opposed to the rūpānuga, pure-bhakti siddhānta. In the gaurāṅga-nāgarī mood, Gaurāṅga’s magnanimity is misused and He is distorted. Distorting or reversing the Lord’s pastimes is never bhakti."]],
 src:[["“‘Gauranāgarī’-apasampradāya”, Śrī Gauḍīya Patrikā Yr 46 (1994–95) iss. 10 (author not printed on the opening page)",scan(46,388)]],tr:true},

{id:"nirvisesa-veda",b:2,z:"thorn",x:290,y:560,t:"The Veda teaches emptiness",
 mis:"“In the Veda’s highest good there can be no distinctions at all; it must be advaita.”",
 ans:[["w","The Veda commands. That in which commands are arranged is śāstra, is the saviśeṣa principle, is guru, the instructor. … If the one who commands becomes nirviśeṣa, śāstra is harmed. … The kevalādvaitavādī may commit suicide, but śāstra can never commit suicide. If nirviśeṣa were the Veda’s view, the Veda itself would become nirviśeṣa and show its own non-existence. If I stand before the assembly and say “I do not exist”, that only proves my madness."]],
 src:[["Śrīla Bhakti Prajñāna Keśava Gosvāmī, “Advaitavāda-nirāsa” part 1, Śrī Gauḍīya Patrikā Yr 40 iss. 8, p. 295",scan(40,304)]],tr:true},
{id:"guru",b:2,z:"thorn",x:190,y:545,t:"The guru who must not know",
 mis:"“A realised teacher has become brahman, so only one still in ignorance can teach.”",
 ans:[["w","By the words “athānavagato brahmātma-bhāvaṁ syāt” Śaṅkara describes the guru’s nature as one who has not understood, foolish and ruled by ignorance. No intelligent person who wants his own good would take shelter of such a guru. … The Śrīmad-Bhāgavatam, in verses such as “andhā yathāndhair upanīyamānāḥ”, forbids us to take shelter of such a guru."]],
 src:[["“Advaitavāda-nirāsa” part 2, Yr 40 iss. 9, pp. 332–333",scan(40,342)]],tr:true},
{id:"isvara",b:2,z:"thorn",x:300,y:520,t:"God is only a larger jīva",
 mis:"“Īśvara is brahman seen through limitation: the bigger portion is God, the smaller is the jīva.”",
 ans:[["w","They call the limited or reflected state of Brahman both jīva and Īśvara: the larger portion of the limitation is named Īśvara and the smaller portion jīva. So it is seen that Īśvara too is jīva, and jīva is jīva. What intelligent person worships an Īśvara who belongs to the class of jīvas?"]],
 src:[["“Advaitavāda-nirāsa” part 2, Yr 40 iss. 9, p. 334",scan(40,343)]],tr:true},
{id:"moon",b:2,z:"thorn",x:180,y:500,t:"The moon in the water",
 mis:"“As the one moon looks like many in rippling water, the one brahman only appears as many souls.”",
 ans:[["w","Something all-pervading, something formless, something without limit, cannot have a reflection. Space itself has no reflection, though the reflections of limited luminaries in space, moon and sun, can be seen. So a reflection of unlimited, all-pervading, infinite Brahman is impossible."],
  ["w","The conscious jīva’s variety, distinctiveness, being a seer and a hearer, are perceived directly in every way. … So even if the reflected world is unconscious, the jīva does not belong to that class and will not become unconscious."]],
 src:[["“Advaitavāda-nirāsa” part 2, Yr 40 iss. 9, pp. 335–336",scan(40,344)]],tr:true},

{id:"falsity",b:3,z:"thorn",x:300,y:450,t:"The world is false",
 mis:"“Brahman alone is true; the world is false.”",
 ans:[["w","Ask them, “Is that falsity true or false?” and they cannot stand on either shore. If falsity is called true, there are two truths, and Brahman’s oneness is lost. And if falsity is called false, that too is inconsistent, for that whose falsity is false must be true. So whether falsity is true or false, the world is real."]],
 src:[["“Advaitavāda-nirāsa” part 3, Yr 40 iss. 10, p. 376",scan(40,385)]],tr:true},
{id:"pot",b:3,z:"thorn",x:180,y:400,t:"Pot-space",
 mis:"“The soul is like space inside a pot: break the pot and it is just the one space.”",
 ans:[["w","If a pot is carried from one place to another, the space enclosed in the first place is not the same as the space it encloses in the second. … Yet what I thought or did in the first place, I can remember on coming to the second. This establishes that the same self that was in the first place is present in the second. So pot-ness is not jīva-hood."]],
 src:[["“Advaitavāda-nirāsa” part 4, Yr 40 iss. 11, pp. 414–415",scan(40,423)]],tr:true},
{id:"bound",b:3,z:"thorn",x:290,y:350,t:"God cannot be bound",
 mis:"“If God had qualities, He could be bound; so He must be without qualities.”",
 ans:[["w","Even if there is boundness in Bhagavān, it is no fault; it is to be desired. Bhagavān, though liberated, is bound by the love of Nanda and Yaśodā because of His exclusive affection for His devotees. What a fountain of bliss there is in such boundness, how could the kevalādvaitavādī, afraid of qualities and properties, realise?"]],
 src:[["“Advaitavāda-nirāsa” part 4, Yr 40 iss. 11, pp. 415–416",scan(40,424)]],tr:true},
{id:"offence",b:3,z:"thorn",x:190,y:300,t:"The name is imaginary",
 mis:"“Names like Rāma and Kṛṣṇa were made up by sages; the Absolute has no name or form.”",
 ans:[["q","To think that the holy names of the Lord are imaginary is the sixth aparādha. Māyāvādīs and materialistic followers of karma consider the Supreme Truth to be impersonal brahma, devoid of form, potency and a name. … Harināma is not imaginary; it is eternal and spiritual."],
  ["q","Certainly, Māyāvādīs are offenders to the Supreme Lord. What do they know of the wonderful varieties of bliss relished by a devotee?"]],
 src:[["Mādhurya-kādambinī 3.3l and 6.2g commentary",MK+"s3-3l"]],mk:true},
{id:"nanda",b:3,z:"thorn",x:260,y:270,t:"Carrying Kṛṣṇa to Nanda’s house",
 mis:"“Kṛṣṇa’s appearance is only a story within māyā.”",
 ans:[["w","Vyāsa says “kṛṣṇas tu bhagavān svayam”: Kṛṣṇa alone is Svayam Bhagavān. So opposition to Kṛṣṇa is the Māyāvādī’s dharma. … But such is Bhagavān’s aiśvarya that the chains of Māyāvāda broke even before His appearance, and the door was flung open for Bhagavān and His devotees."],
  ["w","So today, on Janmāṣṭamī, Svayam Bhagavān Kṛṣṇa, possessing the properties of both being and absence, took birth without obstacle out of the hands of the asura Kaṁsa, who is kevalādvaitavāda, and was carried to Nanda’s house."],
  ["v","śrutim apare smṛtim itare bhāratam anye bhajantu bhava-bhītāḥ\naham iha nandaṁ vande yasyālinde paraṁ brahma"],
  ["n","Let others, afraid of worldly life, worship the Śruti, others the Smṛti, others the Mahābhārata. As for me, I worship Nanda, in whose courtyard the Supreme Brahman plays."]],
 src:[["“Advaitavāda-nirāsa” part 4, Yr 40 iss. 11, p. 416",scan(40,425)]],tr:true}
];
const LION={t:"The lion walks with you",
 ans:[["n","Śrīla Bhakti Prajñāna Keśava Gosvāmī Mahārāja is remembered as Ācārya Kesarī, the lion-like ācārya. Here the lion stands for the power of Śrī Guru, who stamps out Vaiṣṇava-aparādha wherever the elephant appears."],
  ["w","Refuting the opposing side and keeping far from conduct or teaching opposed to Kṛṣṇa-bhajana are one and the same thing. Yet history and the Purāṇas give no lack of examples of people who, in trying to stop the opposing side, became absorbed in it themselves. … My earnest request at the lotus feet of the servants who are friends of this tithi is that they always keep their merciful glance on me, so that in refuting the opposing side I do not become absorbed in it."],
  ["n","So each clearing on this page is cut with japa beads, not a blade: the aim is service, not victory."]],
 src:[["Śrīla Bhakti Prajñāna Keśava Gosvāmī, “Advaitavāda-nirāsa” part 1, Śrī Gauḍīya Patrikā Yr 40 iss. 8, pp. 292–293",scan(40,301)]],tr:true};
const ELEPHANT={t:"The mad elephant",
 ans:[["v","jadi vaiṣṇava-aparādha uṭhe hātī mātā\nupāḓe bā chiṇḍe, tāra śukhi’ jāya pātā\ntāte mālī jatna kori’ kare āvaraṇa\naparādha-hastīr jaiche nā haya udgama\nŚrī Caitanya-caritāmṛta (Madhya-līlā 19.156–157)"],
  ["q","When the mad elephant of vaiṣṇava-aparādha is born, it either uproots or tears to pieces the vine of devotion, the leaves of which dry up. Therefore, the gardener, or practising devotee, carefully erects a protective fence, so that the mad elephant of vaiṣṇava-aparādha cannot enter."],
  ["q","By an offence against Kṛṣṇa or Kṛṣṇa’s dearest devotee, even bhāva will disappear if the offence is serious. That bhāva will become a shadow of bhāva (bhāvābhāsa) if the offence is medium, and will become bhāva of a lesser category if the offence is slight."]],
 src:[["Mādhurya-kādambinī 3.2a commentary",MK+"s3-2a"],["Mādhurya-kādambinī 3.4c commentary, quoting Bhakti-rasāmṛta-sindhu 1.3.54",MK+"s3-4c"]],mk:true};
const VOLS={"05":"187-year-05-1953-1954","16":"604-year-16-1964-1965","40":"165-year-40-1988-1989","46":"163-year-46-1994-1995"};
const PB="https://www.purebhakti.com/resources/ebooks-magazines/library/bengali-lib/sri-gaudiya-patrika/";
const POS={four:[44,905],thin:[436,845],merge:[40,760],tail:[70,712],restless:[40,664],pratistha:[440,748],bhai:[410,700],thirteen:[440,652],nagari:[70,612],"nirvisesa-veda":[42,568],guru:[438,560],isvara:[64,512],moon:[420,500],falsity:[44,462],pot:[436,420],bound:[48,378],offence:[432,336],nanda:[58,292]};
const MANTRA="Hare Kṛṣṇa Hare Kṛṣṇa Kṛṣṇa Kṛṣṇa Hare Hare\nHare Rāma Hare Rāma Rāma Rāma Hare Hare";
const M=window.MK,NS="http://www.w3.org/2000/svg",svg=M.svg;
const el=(t,a={},p)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[c]));
const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const cleared=new Set(store.get("cj-done",[]));
let on=store.get("cj-on",true);
// styles
const css=document.createElement("style");css.textContent=`
#jungle .gr{cursor:pointer;outline:none}#jungle .gr .hit{fill:transparent}
#jungle .gr:focus-visible .ring,#jungle .gr:hover .ring{stroke:#fbf6e4;stroke-width:1.5}
#jungle .gr .body{transition:opacity 1.4s,transform 1.4s;transform-box:fill-box;transform-origin:center}
#jungle .gr.cleared .body{opacity:.12;transform:scale(.6)}
#jungle .tilak{opacity:0;transition:opacity 1s 0.8s}#jungle .gr.cleared .tilak{opacity:1}
#jungle .gr.chant .flash{animation:flash 1.6s ease-out}
@keyframes flash{0%{r:4;opacity:.95}100%{r:40;opacity:0}}
#jungle .gr .flash{opacity:0}
#jungle .bandlab{font:italic 12px "Noto Serif",serif;fill:#c9c4ee;opacity:.75}
#jungle .fog{transition:opacity 2s}#jungle .band.clear .fog{opacity:0}
#lionG{cursor:pointer;transition:transform 1.1s cubic-bezier(.4,.1,.3,1)}
#lionG:focus-visible circle.ring{stroke:#fbf6e4}
@keyframes drift{0%{transform:translateX(-80px)}50%{transform:translateX(320px)}100%{transform:translateX(-80px)}}
#eleG{animation:drift 50s ease-in-out infinite;cursor:pointer;transition:opacity 1.5s}
#eleG.fled{opacity:0;pointer-events:none}
.jhide #jungle,.jhide #lionG,.jhide #eleG{display:none}
#jbar{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin-top:12px}
#jbar .btn{border-color:#f3c969;color:#f3c969}
#jprog{color:#f3c969;font-size:15px}
.mis{font-style:italic;color:#ffd7e3;border-left:2px solid #ff9fd0;padding-left:12px}
.wtr{font-size:14px;color:#f3c969}
.w{margin:12px 0 12px 1.2em;border-left:2px solid #f3c969;padding-left:12px}
.scan{margin:12px 0;border:1px solid var(--line);border-radius:8px;overflow:hidden;background:#fff}
.scan img{display:block;width:100%;height:auto}
.scancap{font-size:14px;color:var(--dim);margin:6px 0 14px}
.mantra{white-space:pre-line;text-align:center;font:500 20px/1.7 "Noto Serif Display",serif;color:#fbf6e4;padding:14px;border-radius:12px;background:radial-gradient(circle,#f3c96933,transparent 70%);animation:glowin 1.2s ease-out}
@keyframes glowin{from{opacity:0;transform:scale(.96)}to{opacity:1}}
@media(prefers-reduced-motion:reduce){#eleG{animation:none}#lionG,#jungle .gr .body{transition:none}}
`;document.head.appendChild(css);
// defs
el("radialGradient",{id:"jgl"},svg.querySelector("defs")).innerHTML=`<stop offset="0" stop-color="#fff3c4"/><stop offset=".35" stop-color="#f3c969" stop-opacity=".75"/><stop offset="1" stop-color="#f3c969" stop-opacity="0"/>`;
el("linearGradient",{id:"jmg",x1:0,y1:0,x2:1,y2:1},svg.querySelector("defs")).innerHTML=`<stop offset="0" stop-color="#ffe066"/><stop offset=".55" stop-color="#ffa53a"/><stop offset="1" stop-color="#e4572e"/>`;
el("radialGradient",{id:"jfr",cx:".35",cy:".35"},svg.querySelector("defs")).innerHTML=`<stop offset="0" stop-color="#fff"/><stop offset=".25" stop-color="#ff9fd0"/><stop offset="1" stop-color="#a0306a"/>`;
el("linearGradient",{id:"jfog",x1:0,y1:0,x2:0,y2:1},svg.querySelector("defs")).innerHTML=`<stop offset="0" stop-color="#0f2a20" stop-opacity="0"/><stop offset=".5" stop-color="#0f2a20" stop-opacity=".5"/><stop offset="1" stop-color="#0f2a20" stop-opacity="0"/>`;
// jungle layer, under the stage labels
const J=el("g",{id:"jungle"});svg.insertBefore(J,svg.querySelector("#labels"));
const bandG=BANDS.map((b,i)=>{const g=el("g",{class:"band"},J);el("rect",{class:"fog",x:0,y:b.y[0],width:480,height:b.y[1]-b.y[0],fill:"url(#jfog)",opacity:(1-i*.22).toFixed(2)},g);return g});
function shape(z,g){
 if(z==="glare"){el("circle",{r:24,fill:"url(#jgl)"},g);for(let k=0;k<8;k++){const a=k*Math.PI/4;el("line",{x1:Math.cos(a)*7,y1:Math.sin(a)*7,x2:Math.cos(a)*19,y2:Math.sin(a)*19,stroke:"#fff3c4","stroke-width":1.2,opacity:.85},g)}}
 else if(z==="fruit"){g=el("g",{transform:"rotate(-18) scale(1.35)"},g);el("path",{d:"M0 -26 V-12",stroke:"#c9c4ee","stroke-width":.8,"stroke-dasharray":"2 2"},g);el("path",{d:"M-3 -12 h6",stroke:"#c9c4ee","stroke-width":1.2},g);
  el("path",{d:"M0 -12 C9 -13 13 -3 11 5 C9 12 1 14 -5 11 C-11 8 -12 -2 -8 -8 C-6 -11 -3 -12 0 -12Z",fill:"url(#jmg)",stroke:"#fff3c4","stroke-width":1,"stroke-dasharray":"3 2"},g);
  [["M-6 -4 q6 -3 12 1","#fff8"],["M-7 3 q7 -2 14 2","#ff7a3c99"],["M-4 9 q4 -1 7 1","#fff6"]].forEach(([d,s])=>el("path",{d,stroke:s,"stroke-width":2.2,fill:"none","stroke-linecap":"round"},g));
  el("path",{d:"M4 11 q1 5 0 8",stroke:"#ffb347","stroke-width":1.6,fill:"none","stroke-linecap":"round"},g);el("circle",{cx:4,cy:20,r:1.6,fill:"#ffb347"},g)}
 else if(z==="thorn"){el("path",{d:"M-20 8 C-11 -12 0 14 8 -5 S19 -11 20 3",stroke:"#d77588","stroke-width":2.6,fill:"none"},g);[[-14,-1],[-5,3],[5,1],[14,-6]].forEach(([x,y],k)=>el("path",{d:`M${x} ${y} l${k%2?4:-4} ${k%2?6:-6}`,stroke:"#d77588","stroke-width":1.8},g))}
 else{for(let k=-2;k<=2;k++)el("path",{d:`M${k*4} 12 Q${k*9} -3 ${k*11} -13`,stroke:"#6f9a80","stroke-width":2.6,fill:"none","stroke-linecap":"round"},g)}}
const nodes={};
CARDS.forEach(c=>{const [x,y]=POS[c.id];c.x=x;c.y=y;
 const g=el("g",{class:"gr",transform:`translate(${x} ${y})`,tabindex:0,role:"button","aria-label":c.t,"data-j":c.id},bandG[c.b]);
 el("circle",{class:"hit",r:22},g);el("circle",{class:"ring",r:21,fill:"none",stroke:"transparent"},g);
 shape(c.z,el("g",{class:"body"},g));
 el("circle",{class:"flash",r:4,fill:"none",stroke:"#fff3c4","stroke-width":3},g);
 el("path",{class:"tilak",d:"M-6 -10 L-2.5 10 M6 -10 L2.5 10 M0 -1 v8",stroke:"#fbf6e4","stroke-width":2.2,fill:"none","stroke-linecap":"round"},g);
 nodes[c.id]=g});
J.addEventListener("click",e=>{const g=e.target.closest(".gr");if(g)M.go("j-"+g.dataset.j)});
J.addEventListener("keydown",e=>{const g=e.target.closest(".gr");if(g&&(e.key==="Enter"||e.key===" ")){e.preventDefault();M.go("j-"+g.dataset.j)}});
// elephant shadow
const ele=el("g",{id:"eleG",tabindex:0,role:"button","aria-label":"The mad elephant of aparādha"},svg);const eIn=el("g",{},ele);
el("path",{d:"M0 0 c0 -18 14 -26 32 -26 c14 0 26 6 30 16 c6 -2 10 4 8 12 c-2 8 -2 18 -6 26 l-4 0 c0 -6 2 -14 0 -18 c-2 4 -4 6 -8 6 l0 14 l-8 0 l0 -12 l-22 0 l0 12 l-8 0 l0 -14 c-6 -2 -10 -6 -12 -16z",fill:"#141a38",stroke:"#5a648f","stroke-width":1.2,opacity:.9},eIn);
el("rect",{x:-10,y:-30,width:90,height:60,fill:"transparent"},eIn);
const eYs=[880,700,540,400];let ei=0;const placeE=()=>{eIn.setAttribute("transform",`translate(0 ${eYs[ei++%4]})`)};placeE();
ele.addEventListener("animationiteration",placeE);
ele.addEventListener("click",()=>M.go("j-elephant"));ele.addEventListener("keydown",e=>{if(e.key==="Enter")M.go("j-elephant")});
// the lion, Śrī Guru's power, walks up the creeper with you
const lion=el("g",{id:"lionG",tabindex:0,role:"button","aria-label":"The lion: the power of Śrī Guru"},svg);
el("circle",{r:30,fill:"url(#jgl)",opacity:.7},lion);
el("circle",{class:"ring",r:21,fill:"#1a1204",stroke:"#f3c969","stroke-width":1.6},lion);
const mane=el("g",{},lion);for(let k=0;k<14;k++){const a=k*2*Math.PI/14;el("path",{d:`M${Math.cos(a)*13} ${Math.sin(a)*13} L${Math.cos(a+.2)*19} ${Math.sin(a+.2)*19}`,stroke:"#f3c969","stroke-width":2,"stroke-linecap":"round"},mane)}
el("path",{d:"M-6 -3 q2 -2 4 0 M2 -3 q2 -2 4 0 M-3 5 q3 3 6 0 M0 2 v3 M-8 -9 l3 3 M8 -9 l-3 3",stroke:"#f3c969","stroke-width":1.6,fill:"none","stroke-linecap":"round"},lion);
el("text",{y:38,"text-anchor":"middle",fill:"#f3c969","font-size":"11","font-style":"italic"},lion).textContent="Śrī Guru";
lion.addEventListener("click",()=>M.go("j-lion"));lion.addEventListener("keydown",e=>{if(e.key==="Enter")M.go("j-lion")});
const LABY=M.ST.slice(1,9).map(s=>s.y);
function lionTo(y){y=Math.max(300,Math.min(985,y));
 const x=M.sx(Math.min(975,y))-128;lion.style.transform=`translate(${x}px,${y}px)`}
let pinned=false;
function onScroll(){if(pinned)return;const r=svg.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;
 const cy=innerHeight*0.55;lionTo((cy-r.top)/r.height*1180)}
if(!window.LIGHT){addEventListener("scroll",()=>{pinned=false;requestAnimationFrame(onScroll)},{passive:true});setTimeout(onScroll,50)}
lionTo(985);
// switch and progress in the header
const bar=document.createElement("div");bar.id="jbar";
bar.innerHTML=`<button class="btn" type="button" id="jtog"></button><button class="btn" type="button" data-jh="j-intro">How the jungle works</button><span id="jprog"></span><a href="${window.LIGHT?"./":"light.html"}${location.hash}" id="jlight">${window.LIGHT?"Full version":"Light version for phones"}</a>`;
document.querySelector("header .attr").before(bar);
bar.addEventListener("click",e=>{if(e.target.id==="jtog"){on=!on;store.set("cj-on",on);apply()}else if(e.target.dataset.jh)M.go(e.target.dataset.jh)});
function apply(){document.body.classList.toggle("jhide",!on);document.getElementById("jtog").textContent=on?"Hide the jungle":"Show the jungle";document.getElementById("jtog").setAttribute("aria-pressed",on)}
function refresh(){CARDS.forEach(c=>nodes[c.id].classList.toggle("cleared",cleared.has(c.id)));
 BANDS.forEach((b,i)=>bandG[i].classList.toggle("clear",CARDS.filter(c=>c.b===i).every(c=>cleared.has(c.id))));
 const n=CARDS.filter(c=>cleared.has(c.id)).length;
 document.getElementById("jprog").textContent=n===CARDS.length?"The jungle is cleared. The creeper climbs free.":`${n} of ${CARDS.length} growths cleared`}
// reader cards
const KIND={glare:"Golden glare · impersonalism",fruit:"Painted mango · prākṛta-sahajiyā",thorn:"Thorn vine · Māyāvāda",under:"Undergrowth · the anarthas"};
function paras(a){return a.map(([k,t])=>k==="v"?`<div class="v">${esc(t)}</div>`:k==="q"?`<p class="q">“${esc(t)}”</p>`:k==="w"?`<p class="w">${esc(t)}</p>`:`<p>${esc(t)}</p>`).join("")}
function srcs(list){return list.map(([t,u])=>{
 if(u.startsWith("mk:"))return `<p class="scancap">${esc(t)}.</p><div class="row" style="margin-top:0"><button class="btn" data-h="${u.slice(3)}">Read it in the book here →</button></div>`;
 const [,y,p]=u.split(":"),img=`scans/yr${y}-p${p}.jpg`;
 return `<a class="scan" href="${img}" target="_blank" rel="noopener"><img src="${img}" alt="Scanned page of Śrī Gauḍīya Patrikā, the source of this passage" loading="lazy"></a><p class="scancap">${esc(t)}. The scanned page above is the original. <a href="${PB}${VOLS[y]}/file#page=${p}" target="_blank" rel="noopener">The whole volume on purebhakti.com</a> (a large file).</p>`}).join("")}
function html(h){const id=h.slice(2);
 if(id==="intro")return `<p class="kick">Cutting Jungles</p><h2>The jungle around the creeper</h2>
 <p>This is the same vine of bhakti, from the field of the heart to the flower of prema. Around it grow the weeds that choke it, named as they appear in śāstra and answered by our ācāryas, Śrīla Bhaktisiddhānta Sarasvatī Ṭhākura’s line and Śrīla Bhakti Prajñāna Keśava Gosvāmī Mahārāja.</p>
 <p>The jungle is thickest at the roots and thins as the creeper climbs, as Mādhurya-kādambinī 3.4 describes. Only the thorns born of offence reach up toward prema.</p>
 <ul style="padding-left:1.2em;margin:0 0 14px">
 <li>Golden glare: impersonalism, the light without the Person.</li><li>Painted mango: prākṛta-sahajiyā, imitation of the highest moods. It hangs from a thread, not from any branch, and the paint is still dripping. It looks like ripe fruit and has no juice at all, like a flower in the sky.</li><li>Thorn vine: Māyāvāda, the arguments that strangle bhakti.</li><li>Undergrowth: the anarthas themselves.</li><li>The elephant’s shadow: vaiṣṇava-aparādha. It can appear at any stage.</li><li>The lion: the power of Śrī Guru. He walks up the creeper with you and drives the elephant off.</li></ul>
 <p>Tap a growth to read the misconception, the ācārya’s answer and the source page. Then chant Hare Kṛṣṇa to clear it. The leaves and flowers are still the book’s texts, as in the Mādhurya-kādambinī tree.</p>
 <div class="row"><button class="btn" data-h="j-${CARDS.find(c=>!cleared.has(c.id))?.id||CARDS[0].id}">Begin at the roots →</button><button class="btn" data-h="j-lion">Meet the lion</button></div>`;
 const c=CARDS.find(x=>x.id===id),d=c||(id==="lion"?LION:id==="elephant"?ELEPHANT:null);if(!d)return `<p>Not found.</p>`;
 const kind=c?KIND[c.z]+" · "+BANDS[c.b].g:(id==="lion"?"Ācārya Kesarī · always with you":"Vaiṣṇava-aparādha · at every stage");
 const tr=d.tr?`<p class="wtr">Working translation from the Bengali, not yet checked by a senior Vaiṣṇava. The original page is below.</p>`:"";
 const i=c?CARDS.indexOf(c):-1,nx=c?(CARDS.slice(i+1).find(x=>!cleared.has(x.id))||CARDS[(i+1)%CARDS.length]):null;
 return `<p class="kick">${esc(kind)}</p><h2>${esc(d.t)}</h2>
 ${d.mis?`<h3>The misconception</h3><p class="mis">${esc(d.mis)}</p>`:""}
 <h3>${c?"The ācārya’s answer":id==="lion"?"Śrī Guru’s power":"From śāstra"}</h3>${tr}${paras(d.ans)}
 ${id==="elephant"?`<p>The fence is the shelter of Śrī Guru and the Vaiṣṇavas. Call the lion and the elephant leaves.</p>`:""}
 <h3>Source</h3>${srcs(d.src)}
 <div id="jchant"></div>
 <div class="row">${c?`<button class="btn" id="jcut" style="border-color:#f3c969;color:#f3c969">${cleared.has(c.id)?"Cleared ✓ (tap to let it grow back)":"Chant Hare Kṛṣṇa"}</button><button class="btn" data-h="j-${nx.id}">Next growth →</button>`:""}${id==="elephant"?`<button class="btn" data-h="j-lion">Call the lion</button>`:""}<button class="btn" data-h="j-intro">How the jungle works</button></div>`}
function after(h){const id=h.slice(2),c=CARDS.find(x=>x.id===id);
 if(!on){on=true;store.set("cj-on",on);apply()}
 if(c){pinned=true;lionTo(c.y+(c.y>900?0:30));
  const b=document.getElementById("jcut");b.onclick=()=>{
   if(cleared.has(c.id)){cleared.delete(c.id);store.set("cj-done",[...cleared]);refresh();M.route();return}
   document.getElementById("jchant").innerHTML=`<div class="mantra">${esc(MANTRA)}</div>`;
   const g=nodes[c.id];g.classList.remove("chant");void g.getBBox();g.classList.add("chant");
   cleared.add(c.id);store.set("cj-done",[...cleared]);setTimeout(refresh,400);
   b.textContent="Cleared ✓ (tap to let it grow back)";b.onclick=()=>{cleared.delete(c.id);store.set("cj-done",[...cleared]);refresh();M.route()}}}
 if(id==="lion"){ele.classList.add("fled");clearTimeout(window._fl);window._fl=setTimeout(()=>ele.classList.remove("fled"),40000)}}
window.JUNGLE={html,after};
apply();refresh();
if(location.hash.startsWith("#j-"))M.route();
}
