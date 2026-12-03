// words.js — the Wordwell wordbook and letter values.
// Every word a player can spell lives here. Only words in this list count.

export const LETTER_VALUES = {
  A: 1, B: 3, C: 3, D: 2, E: 1, F: 4, G: 2, H: 4, I: 1, J: 8, K: 5,
  L: 1, M: 3, N: 1, O: 1, P: 3, Q: 10, R: 1, S: 1, T: 1, U: 1,
  V: 4, W: 4, X: 8, Y: 4, Z: 10,
};

const WORDS_3 = `ace act add age ago aid aim air ale all and ant ape apt arc are arm art ash ask ate axe
bad bag ban bar bat bay bed bee beg bet bib bid big bin bit bow box boy bud bug bun bus but buy
cab can cap car cat cob cod cog cop cow coy cry cub cue cup cut dad dam day den dew did die dig
dim dip dog dot dry dub due dug ear eat eel egg ego elf elm end era eve ewe eye fan far fat fed
fee few fig fin fir fit fix fly fog for fox fry fun fur gag gal gap gas gem get gig gin got gum
gun gut guy gym ham has hat hay hen her hey hid him hip his hit hog hop hot how hub hue hug hut
ice icy ill ink inn ion its jam jar jaw jet job joy jug jut keg ken key kid kin kit lab lad lag
lam lap law lay leg let lid lie lip lit log lop lot low mad man map mar mat may men met mix mom
mud mug nap net new nil nod nor not now nut oak oar oat odd off oil old one opt orb ore our out
owl own pad pal pan par pat paw pay pea pen per pet pie pig pin pit ply pod pop pot pry pub pun
pup put rag ram ran rap rat raw ray red rib rid rig rim rip rob rod rot row rub rug rum run rut
sad sag sap sat saw say sea see set sew she shy sip sir sit six ski sky sly sob sod son sop sow
soy spa spy sty sub sue sum sun tab tag tan tap tar tea ten the tie tin tip toe ton top tow toy
try tub tug two use van vat vet via vow wad wag war was wax way web wed wet who why win wit wok
won yak yam yap yaw yen yes yet you zip zoo`;

const WORDS_4 = `able acid acre aged also area army away baby back bake ball band bank bare bark barn base
bath beam bean bear beat beef been beer bell belt bend bent best bike bill bird bite blew blow blue
boat body boil bold bolt bond bone book boom boot bore born boss both bout bowl bulk bull bump burn
bush busy butt buzz cafe cage cake calm came camp cane cape card care carp cart case cash cast cave
cell chap chef chin chip chop cite city clad clam clan clap claw clay clip club clue coal coat code
coil coin cold colt comb come cone cook cool cope copy cord core cork corn cost cozy crab crew crib
crop crow cube cuff cull cult cure curl curb cute darn dart dash data date dawn daze dead deal dear
debt deck deed deem deep deer dell demo dent deny desk dial dice died diet dime dine ding dirt dish
dive dock does doll dome done doom door dose dove down drag draw drew drip drop drum duck dude dues
dull dumb dump dune dusk dust duty each earl earn ease east easy eats echo edge edit eels else emit
ends envy epic even ever evil exam exit face fact fade fail fair fall fame fare farm fast fate fear
feat feed feel feet fell felt fern file fill film find fine fire firm fish fist fits five fizz flag
flap flat flaw flea fled flee flex flip flow foam foes foil fold folk fond font food fool foot ford
fore fork form fort foul four fowl foxy free frog from fuel full fume fund funk furs fury gain gala
gale game gang gape gaps garb gasp gate gave gaze gear geek gems gene gent germ gift gill gird girl
give glad glam glee glen glow glue goal goat goes gold golf gone gong good gore gown grab gram gray
grid grin grip grit grog grow grub gulf gull gulp gums guns guru gush gust guts guys hack hail hair
half hall halo halt hand hang hard harm harp hash hate haul have hawk haze head heal heap hear heat
heel held hell helm help herb herd here hero hers hick hide high hike hill hint hire hiss hits hive
hoax hobo hogs hold hole holy home hone hood hoof hook hoop hope horn hose host hour howl huge hull
hump hung hunt hurl hurt hush hymn icon idea idle inch into ions iron isle itch item jack jade jail
jams jars jaws jazz jeans jeep jerk jets jobs jogs join joke jolt jots joy jugs jump junk jury just
keen keep kept keys kick kids kilo kind king kiss kite kits knee knew knit knob knot know labs lace
lack lads lady lags laid lake lamb lamp land lane laps lard lark lash last late lath lava lawn laws
lays laze lazy lead leaf leak lean leap leash left legs lend lens lent less lest lets liar lick lids
lied lies life lift like lily limb lime limp line link lion lips lisp list lite live load loaf loan
lock logs loin lone long look loom loop loot lord lore lose loss lost lots loud love luck lugs lull
lump lung lurk lush lust lute mace made mage maid mail maim main make male mall malt mama mane many
maps mare mark mars mart mash mask mass mast mate math matt maul maze mead meal mean meat meek meet
mega meld melt memo mend menu meow mere mesh mess meta mete mice mick midi miff mike mild mile milk
mill mime mind mine mint mips mire miry miss mist mite mitt moan moat mock mode mold mole molt monk
mono mood moon moor mope mops more morn moss most moth move much muck muff mugs mule mull murk muse
mush musk must mute mutt myth nada nags name naps narc navy neat necks need nerd nest nets news next
nice nick nigh nils nine nips nits node nods noel none nook noon norm nose note noun nova nows nude
null numb nuts oaks oars oath oats odds odes off oft ogle oils oily old ones only onto onyx oops ooze
opal open oral orbs ore org out outs oval oven over owe owls owns pace pack pact pads page paid pail
pain pair pale pall palm pals pane pang pans pant papa pare park pars part pass past path pats paws pays
peak peas peat peck peep peer pegs pens perk perm pest pets pics pies pigs pill pins pint pips pits pity
plan play plea plod plot plow ploy plug plum plus poem poet poke pole poll pond pool poor pope pops pore
pork port pose posh post pots pout pram pray prep prey prop pros prow pry pubs puck puff pull pulp puma
pump puns punt pups pure purr push puts putt quad quip quit quiz rack rage rags raid rail rain rake ramp
rang rant raps rare rats rave rays raze read real reap rear reds reed reel refs rely rent reps rest revs
ribs rice rich ride rife rigs rims rind ring riot ripe rips rise risk road roam roar robe robs rock rods
roll romp roof rook room root rope rose rosy rota rots rout rows rude rue rugs ruin rule rump rung runs runt
rush rust ruts safe saga sage said sail sake sale salt same sand sane sang sank sash save says scale scam
scan scar scum seal seam sear seas seat sect seed seek seem seen seep seer self sell send sent serf sets
sewn shad sham shed shin ship shoe shop shot show shun sick side sigh sign silk sill sing sink sins sips
sire sits site size skate skid skim skin skip slab slam slap sled slim slip slit slot slow slug smug snag
snap snip snug soak soap sock sofa soft soil sold sole solo some song sons soon sore sort soul soup sour
span spar spat spear speed spell spend spilt spin spit spot spout spry spun spur stab stag star stay stem
step stew stir stop store stow stub stud stun such suck sued sues sugar suit sums sung sunk suns sure surf
surge swap swat sway swim sync tabs tact tags tail take tale talk tall tame tang tank tape tare tarn tart
task taut tax teach teal team tear tease tech teem teen tell temp tend tent term tern test text than that
thaw thee them then they thin this thorn thou three threw thru thud thumb thump tick tide tidy ties tied
tier tiger tight tile till tilt time tine ting tint tiny tips tire toad toes toil told toll tomb tone tons
tool toot tops tore torn tort toss tote tots tour town toys trace track trade trail train trap tray tread
tree trek trend trial tribe trick trim trip troll troop trot trout true tube tuck tugs tulip tuna tune turf
turn twig twin type ugly undo unit until upon upper urge urn used user uses usual vain vale vase vast veal
veer vent verb very vest veto vial vice video view vile vine visa visit vivid wage wail wait wake walk wall
wand want ward ware warm warn warp wart wash wasp waste watch water watt wave ways weak wear weep weed week
well went were west whale what wheat wheel when whim whip whir white whole whom whose wick wide wife wild
will wind wine wing wink wins wipe wire wise wish wisp with woke wolf womb wont wood wool word wore work
world worm worn worry worth wove wrap wreck wren wrist write wrong yard yarn yawn year yell yew yield
yoga yoke yolk young your youth zeal zero zig zone`;

const WORDS_5 = `about above abuse actor acute adapt admit adopt adult after again agent agree ahead alarm album
alert alike alive allow alloy alone aloud alpha altar alter amber amend ample amuse anchor anger angle
angry animal ankle apart apple apply apron arena argue arise armor aroma array arrow aside asset attic
audio audit avoid awake award aware awful bacon badge badly bagel baker balmy banjo barn baste batch
bathe batter battle beach bead beam beast beat beauty beef beg borrow beep beet before beg began
behave behind being belief bell below bench bend berry beside best betray better beyond bible bid bill
bingo bird birth bit bite bitter black blade blame blank blast blaze bleed blend bless blind bliss
block blood bloom blow board boast boat body boil bold bolt bomb bond bone bonus book boost boot border
bore born borrow boss both bottom bought bound bowel bowl boxer brace braid brain branch brand brave
bread break breath breeze brick bride brief bright bring broad broke bronze brook broom brother brown
brush bubble bucket budget buffer bug build built bulb bulk bull bump bunch bundle burden burn burst
bury bus bush busy butter button buyer cable cache cage cake call calm came camera camp canal cancel
candle candy cap cape capital captain car care career carry cart case cash cast cat catch cattle cause
cave cease cell cent center chain chair chalk champ chance change chaos chapter charge charm chart
chase cheap check cheese chef chest chief child chill chip choice choose chop chore chose chunk church
cinema circle cite city civil claim class clay clean clear clerk clever click cliff climb clinic clock
close cloth cloud club clue coach coast code coffee coin cold collar collect college colony color comb
come comic comma command comment common company compare compass compete complete complex compose
concert conduct confirm congress connect consent consider consist constant contact contain content
contest context control cook cool cope copy core corn corner correct cost cotton couch cough could count
county couple course court cover crack craft crash crazy cream create credit creek crew crime crisis
critic crop cross crowd crown crude cruel crush cry cube cue cult cup cure current curtain curve cute
cycle daily dairy damage damp dance dare dark data date dawn day dead deal dear death debate debt decade
decide deck declare decline deep deer defeat defect defend define degree delay delete delight deliver
demand demo dense deny depart depend deposit depth deputy derive describe desert design desire desk
despite detail detect develop device devote diagram dial diamond diary dice die diet differ difficult
dig dim dinner dip direct dirty disc discover discuss disease dish dismiss display distance distinct
divide dizzy do doc dog doll domain donate done door dose dot double doubt down dozen draft drag drain
drama draw dream dress drift drink drive drop drum dry duck due dull dump dust duty each eager eagle
ear earl early earn earth ease east easy eat echo edge edit effort egg eight either elbow elder elect
element elite else email empty end enemy energy engage engine enjoy enough enter entire entry equal
equip error escape essay even event every evidence evil exact exam example exceed except excess
exchange excite excuse exercise exist exit expect expense expert explain explode export expose express
extend extra eye face fact factor fail fair faith fall false fame family famous fan fancy far farm
fashion fast fat fate fault favor fear feast feat feed feel feet fell fellow felt fence fever few field
fierce fifth fifty fight figure file fill film final finance find fine finger finish fire firm first
fish fit fix flag flame flash flat flavor flee fleet flesh flex flight flip float flood floor flour flow
fluid fly focus fog foil fold folk follow fond food fool foot for force forest forget fork form fort
forth fortune forward found frame free freeze fresh friend frog from front frost fruit fuel full fun
fund funny fur gain game gap garden gas gate gather gave gaze gear gem gender gene general genius
gentle get gift girl give glad glance glass glide global glory glove goal goat god gold golf gone
good gorge govern grab grade grain grand grant grape graph grasp grass grateful grave gray great
green greet grey grid grief grin grip groan gross ground group grow growth guard guess guest guide
guilt guitar gun gut guy habit hair half hall hand handle hang happen happy hard harm harvest hat
hate have hawk hazard he head heal health hear heart heat heavy hedge height hello help hence her
herb here hero hers hey hidden hide high hike hill hint hire his history hit hobby hold hole holiday
hollow holy home honest honey honor hook hope horizon horn horse host hotel hour house how huge human
humor hunt hurry hurt hut ice icon idea ideal idle if ill image imagine impact import improve inch
income indeed index indoor infant info injury inner input insect inside insist inspect inspire install
instead insult intact intake integer intend intense intent intro invest invite involve iron island issue
it item its itself jacket jaguar jail jam jar jaw jazz jeans jeep jelly jet jewel job join joke jolly
journal journey joy judge juice jump jungle junior jury just keen keep kept key kick kid kill kind king
kiss kit kite knee knew knife knock knot know lab label labor lack ladder lady lake lamp land lane lap
large laser last late laugh launch law lawn lay layer lazy lead leaf leak lean leap learn least leather
leave lecture left leg legal lemon lend length lens less lesson let level liar liberty library license
lid lie life lift light like likely limb limit line link lion lip liquid list lit little live load loaf
loan local lock log long look loose lord lose loss lot loud love low luck luggage lump lunch lung luxury
machine mad magic mail main major make male mall man manage manner many map march margin marine mark
market marriage marry mask mass master match mate math matter may maybe mayor meal mean meat medal
media meet melt member memory men mend mental menu mere merit mess metal meter method middle might
mild mile milk mill mind mine minor mint minus minute mirror miss mission mix mode model modern modest
mom moment money monitor monkey month mood moon moral more morning most mother motion motor mount mouse
mouth move movie much mud mug mule multiple muscle museum music must my myth nail name nap narrow
nation native nature near neat neck need needle neighbor neither nerve nest net network neutral never
new news next nice night nine no nod noise none noon nor north nose note nothing notice notion novel
now nuclear number nurse nut oak oar oath object observe obtain obvious occasion occupy occur ocean
odd of off offer office officer often oil old olive on once one onion only open opera opinion oppose
option or orange order organ origin other ought our out outer outfit outline output outside oven over
owe own owner pace pack page pain paint pair palace pale pan panel panic paper parent park part party
pass past path patient pattern pause pay peace peach peak pen pencil people pepper per perfect perform
perhaps period permit person pet phase phone photo phrase pick picture piece pig pill pilot pin pink
pipe pit pitch place plain plan plane plant plastic plate play plaza please plenty plot plus pocket
poem poet point pole police policy polite pool poor pop popular port pose position possess possible
post pot potato pound pour power praise pray precise predict prefer prepare present press pressure
pretty prevent price pride priest prime prince print prior prison private prize probably problem
proceed process produce product profile profit program progress project promise prompt proof proper
propose protect proud prove provide public pull pulse pump punch pupil pure purpose push put quality
quarter queen question quick quiet quite race radio rail rain raise rally range rank rapid rare rate
rather raw reach read ready real realm rear reason rebel recall recent recipe record red reduce refer
reflect reform refuse regard region regret regular relate relax release relief remain remark remedy
remember remind remote remove rent repair repeat replace reply report represent request rescue
research reserve resist resolve resort resource respect respond rest result return reveal revenue
review reward rice rich ride right ring rise risk river road roar rock role roll roof room root rope
rose rough round route row royal rub rude rug rule run rural rush sad safe sail salad sale salt same
sample sand sane sat save say scale scan scar scare scene scheme school science score scout scrap
scream screen screw script sea seal search season seat second secret section sector secure see seed
seek seem seen seize select sell send senior sense sent sentence separate series serious serve set
settle seven several shade shadow shake shall shame shape share sharp she sheep sheet shelf shell
shift shine ship shirt shock shoe shoot shop shore short shot should shout show shut shy sick side
sigh sight sign signal silence silk silly silver similar simple since sing single sink sir sister
sit site six size skate ski skill skin skirt sky sleep slice slide slight slim slip slope slow small
smart smell smile smoke smooth snack snake snow so soap social sock soft soil solar sold sole solid
solve some son song soon sore sorry sort soul sound soup source south space spare speak special
speed spell spend sphere spill spin spirit split spoke sport spot spray spread spring square squeeze
stable staff stage stain stair stake stand star start state station stay steady steak steal steam
steel steep stem step stick still sting stir stock stomach stone stop store storm story stove
straight strange strap straw stream street stress stretch strict strike string strip stroke strong
struggle student studio study stuff style subject submit suburb such sudden suffer sugar suggest suit
summer sun super supply support suppose sure surface surge surprise surround survey survive suspect
swear sweat sweep sweet swim swing switch symbol symptom system table tackle tail take tale talk tall
tank tap tape target task taste tax tea teach team tear tech tell temp ten tend tennis tent term test
text than thank that the their theme then there these they thick thin thing think third this those
though thought thousand threat three throat through throw thumb thus ticket tide tie tight time tin
tiny tip tire title to toast today toe together toilet token told tomato tomorrow ton tone tongue
tonight too tool tooth top topic total touch tough tour toward tower town toy trace track trade
traffic trail train transfer trap travel tray tread treat tree trend trial tribe trick trip troop
trophy truck true trust truth try tube tune turn twelve twenty twice twin two type ugly uncle under
union unit united until up upon upper upset urban urge us use used useful usual valley value van
various vary vast vegetable vehicle vendor venture verb very vessel veteran via victim video view
village vine vintage violin virtual virus visible vision visit visual vital vivid vocal voice volume
vote wage wait wake walk wall want war warm warn wash waste watch water wave way weak wealth weapon
wear weather week weigh weird welcome well west wet what wheel when where which while white who
whole whom whose why wide wife wild will win wind window wine wing winner winter wipe wire wise
wish with within without witness wolf woman wonder wood word work world worry worth would wound
wrap wrist write writer wrong yard year yell yellow yes yet yield yoga young youth zone`;


const WORDS_6 = `absorb accent accept access accuse across action active actual advice advise affair affect
afford afraid after against agency agenda agent agree ahead alarm album alert alike alive allow almost
alone along aloud alpha altar alter always amber amount amuse anchor ancient anger angle angry animal
ankle announce annual another answer anxiety apart apology appeal appear apple apply appoint approve
april apron arcade arch argue arise armed armor around arrange arrest arrival arrive article
artist ashamed asleep aspect assault assert assess assign assist assume assure athlete attack attempt
attend attract auction audio audit august author autumn avenue average avoid awake award aware awful
awkward axis bacon badge badly bagel bake balance ball band bank bare bark barn base basic basket
bath battle bay beach beam bean bear beard beast beat beauty become bed beef been beer before
begin behalf behave behind being belief bell belong below belt bench bend beneath benefit berry
beside best betray better between beyond bible bid bike bill bind bird birth bit bite bitter
black blade blame blank blast blaze bleed blend bless blind bliss block blood bloom blow blue board
boast boat body boil bold bolt bomb bond bone bonus book boost boot border bore born borrow boss both
bottom bought bound bowl boxer brace braid brain branch brand brave bread break breath breeze brick
bride brief bright bring broad broke bronze brook broom brother brown brush bubble bucket budget buffer
bug build built bulb bulk bull bump bunch bundle burden burn burst bury bus bush busy butter button
buyer cable cache cage cake call calm came camera camp canal cancel candle candy cap cape capital
captain care career carry cart case cash cast catch cattle cause cave cease cell cent center
chain chair chalk champ chance change chaos chapter charge charm chart chase cheap check cheese chef
chest chief child chill chip choice choose chop chore chose chunk church cinema circle cite city civil
claim class clay clean clear clerk clever click cliff climb clinic clock close cloth cloud club clue
coach coast code coffee coin cold collar collect college colony color comb come comic comma command
comment common company compare compass compete complete complex compose concert conduct confirm
congress connect consent consider consist constant contact contain content contest context control cook
cool cope copy core corn corner correct cost cotton couch cough could count county couple course court
cover crack craft crash crazy cream create credit creek crew crime crisis critic crop cross crowd crown
crude cruel crush cry cube cue cult cup cure current curtain curve cute cycle daily dairy damage damp
dance dare dark data date dawn day dead deal dear death debate debt decade decide deck declare
decline deep deer defeat defect defend define degree delay delete delight deliver demand demo dense
deny depart depend deposit depth deputy derive describe desert design desire desk despite detail
detect develop device devote diagram dial diamond diary dice die diet differ difficult dig dinner
direct dirty disc discover discuss disease dish dismiss display distance distinct divide dizzy doc
doll domain donate done door dose dot double doubt down dozen draft drag drain drama draw dream
dress drift drink drive drop drum dry duck due dull dump dust duty each eager eagle early earn
earth ease east easy echo edge edit effort egg eight either elbow elder elect element elite else
email empty enemy energy engage engine enjoy enough enter entire entry equal equip error escape
essay event every evidence evil exact exam example exceed except excess exchange excite excuse
exercise exist exit expect expense expert explain explode export expose express extend extra face
factor fail fair faith fall false fame family famous fancy farm fashion fast fate fault
favor fear feast feat feed feel feet fellow felt fence fever field fierce fifth fifty fight
figure file fill film final finance find fine finger finish fire firm first fish flag flame
flash flat flavor flee fleet flesh flex flight flip float flood floor flour flow fluid focus foil
fold folk follow fond food fool foot force forest forget fork form forth fortune forward found
frame freeze fresh friend frog front frost fruit fuel funny gain garden gather gaze gear gender
general genius gentle gift glance glass glide global glory glove goal goat gold golf gone
gorge govern grab grade grain grand grant grape graph grasp grass grateful grave great green greet
grid grief grin grip groan gross ground group growth guard guess guest guide guilt guitar habit
harvest hazard head heal health hear heart heat heavy hedge height hello hence hidden high hike
history hobby hold holiday hollow holy honest honey honor hook horizon horn horse host hotel house
huge human humor hurry hurt icon ideal idle image imagine impact import improve income indeed index
indoor infant injury inner input insect inside insist inspect inspire install instead insult intact
intake integer intend intense intent intro invest invite involve iron island issue item itself jacket
jaguar jelly jewel join jolly journal journey judge juice jump jungle junior jury keen kick kill
killer kind king kiss kite knife knock knot label labor ladder lady lamp lane large laser laugh
launch layer lazy leaf leak lean leap learn least leather leave lecture legal lemon lend length lens
lesson level liberty library license light likely limb limit liquid little live local lock logic
lonely long look loose lord loss loud love luck luggage lump lunch luxury machine magic mail major
manage manner march margin marine market marriage marry master match matter maybe mayor meal medal
media member memory mental menu merit mess metal meter method middle might mild mill mind mine minor
minus minute mirror mission model modern modest moment money monitor monkey month mood moon moral
morning mother motion motor mount mouse mouth movie muscle museum music myth nail narrow nation
native nature near neat needle neighbor neither nerve nest network neutral never night nine noise
nominee noon north nose note nothing notice notion novel nuclear number nurse object observe obtain
obvious occasion occupy occur ocean offer office officer often olive once onion online only opera
opinion oppose option orange order organ origin other ought outer outfit outline output outside
oven owner pace pack page paint pair palace panic paper parent park party pass past path patient
pattern pause peace peach peak pencil people pepper perfect perform perhaps period permit person
phase phone photo phrase pick picture piece pilot pink pipe pitch place plain plane plant plastic
plate plaza please plenty plot pocket poem poet point police policy polite pool popular port pose
position possess possible post potato pound pour power praise pray precise predict prefer prepare
present press pressure pretty prevent price pride priest prime prince print prior prison private
prize probably problem proceed process produce product profile profit program progress project
promise prompt proof proper propose protect proud prove provide public pull pulse pump punch pupil
pure purpose push quality quarter queen question quick quiet quite race radio rail rain raise rally
range rank rapid rare rate rather reach ready realm rear reason rebel recall recent recipe record
reduce refer reflect reform refuse regard region regret regular relate relax release relief remain
remark remedy remember remind remote remove rent repair repeat replace reply report represent
request rescue research reserve resist resolve resort resource respect respond rest result return
reveal revenue review reward rich ride right ring rise risk river road roar rock role roll roof room
root rope rose rough round route royal rude rule rural rush safe sail salad sample sand save scale
scene scheme school science score scout scrap scream screen screw script search season second secret
section sector secure seed seek seem seize select sell send senior sense sentence separate series
serious serve settle several shade shadow shake shame shape share sharp sheep sheet shelf shell shift
shine shirt shock shoot shore short should shout show shut sick side sigh sight sign signal silence
silk silly silver similar simple since single sister site size skate skill skin skirt sleep slice
slide slight slim slip slope small smart smell smile smoke smooth snack snake snow soap social sock
soft solar solid solve song soon sorry sort soul sound soup source south space spare speak special
speed spell spend sphere spill spin spirit split spoke sport spot spray spread spring square squeeze
stable staff stage stain stair stake stand start state station stay steady steak steal steam steel
steep stem stick still sting stir stock stomach stone store storm story stove straight strange strap
straw stream street stress stretch strict strike string strip stroke strong struggle student studio
study stuff style subject submit suburb sudden suffer sugar suggest suit summer super supply support
suppose sure surface surge surprise surround survey survive suspect swear sweat sweep sweet swim
swing switch symbol symptom system table tackle tail tale talk tank tape target task taste teach team
tear tell temp tend tennis tent term test text thank theme there these thick thin thing think third
though thought thousand threat throat through throw thumb ticket tide tight time tiny title toast
today together toilet token told tomato tomorrow tone tongue tonight tool tooth topic total touch tough
tour toward tower town trace track trade traffic trail train transfer trap travel tray tread treat tree
trend trial tribe trick trip troop trophy truck trust truth tube tune turn twelve twenty twice twin
type uncle under union unit united until upon upper upset urban urge useful usual valley value
various vast vegetable vehicle vendor venture verb vessel veteran victim video view village vine
vintage violin virtual virus visible vision visit visual vital vivid vocal voice volume vote wage
wake walk wall want warm warn wash waste watch water wave weak wealth weapon wear weather week weigh
weird welcome west whale wheat wheel where which while white whole whose wide wife wild wind window
wine wing winner winter wipe wire wise wish within without witness wolf woman wonder wood word work
world worry worth wound wrap wrist write writer wrong yard year yell yellow yield yoga youth zone`;

export const WORDS = new Set(
  (WORDS_3 + ' ' + WORDS_4 + ' ' + WORDS_5 + ' ' + WORDS_6)
    .split(/\s+/)
    .map((w) => w.trim().toLowerCase())
    .filter((w) => w.length >= 3),
);

export function isWord(text) {
  return WORDS.has(String(text).toLowerCase());
}

export function scoreWord(word, depthBonus = 0) {
  let sum = 0;
  for (const ch of word.toUpperCase()) sum += LETTER_VALUES[ch] ?? 0;
  return sum * word.length + depthBonus;
}
