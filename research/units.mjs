// The units of battle.yaml and their tracks through 12 September 1683, from
// notes/forces.md § 7 (who, how many, how wide: 56 units, after the merges it
// proposes), notes/chronology.md (when: the steps A1… before the day, B1… on
// it) and notes/topography.md (where). The clock is the one time-of-day.md § 3
// proposes, Vienna local mean time. Where a unit stood between the moments the
// sources describe is a sketch, and the notes say so; most of the day's
// positions are.
// Run by assemble.mjs; prints YAML, and warns on stderr of a point outside the
// view or a track out of time order.
import { readFileSync } from 'node:fs';
import YAML from 'yaml';
import { kx, ky } from './dem.mjs';

const { view } = YAML.parse(readFileSync(new URL('battle.in.yaml', import.meta.url), 'utf8').split('\n').find((l) => l.startsWith('view:')));
const half = [(view.size_km[0] * 500) / kx, (view.size_km[1] * 500) / ky];
const warn = (m) => process.stderr.write(m + '\n');
const minutes = (s) => { const [h, m] = s.split(':'); return +h * 60 + +m; };
const hhmm = (m) => `${String(m / 60 | 0).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;

const units = [];
/**
 * A unit; `pts` are [time "hh:mm", [lon, lat], facing, frontage_m, depth_m, state, note?, strength?]. A frontage or depth
 * left null carries the last one on (the format does not: each point falls back to the type's default).
 */
function U(id, side, name, short, type, echelon, strength, commander, pts) { units.push({ id, side, name, short, type, echelon, strength, commander, pts }); }
const col = (n = 1) => [60, 250 * n];   // a column on the march, n × 250 m long
/** A point `e` metres east and `n` north of p. */
const off = (p, e, n) => [p[0] + e / kx, p[1] + n / ky];
// The Polish wing's formation and its columns at dawn (used by the lent battalions too): see the right wing below.
const rad = (d) => (d * Math.PI) / 180;
const PL = [16.3000, 48.2335], ALONG = [Math.sin(rad(20)), Math.cos(rad(20))], FWD = [Math.sin(rad(110)), Math.cos(rad(110))];
const PP = (a, f) => off(PL, a * ALONG[0] + f * FWD[0], a * ALONG[1] + f * FWD[1]);
// Columns on the crest at dawn, facing 140°: `k` across (130 m apart), row 0 or 1 (600 m behind).
const DAWN = [16.2870, 48.2600];
const DP = (k, row) => off(DAWN, k * 130 * Math.sin(rad(50)) - row * 600 * Math.sin(rad(140)), k * 130 * Math.cos(rad(50)) - row * 600 * Math.cos(rad(140)));
const CAMP = [300, -2200];   // from where the charge struck to where the night found them

// ======================= The relief army: the left wing (Lorraine) =======================
// Imperials and Saxons on the Leopoldsberg (then the Kahlenberg) and the Kahlenberg (then the
// Josephsberg, with the Camaldolese hermitage) at dawn; down the Nussberg to Nussdorf and
// Heiligenstadt by noon (B2-B10); Döbling and the Türkenschanze after 15:30 (B14); along the
// Danube arm to the city at dusk (B17).

U('imp-inf-croy', 'hb', 'Imperial foot (Croÿ), 6 battalions', 'Croÿ', 'infantry', 'brigade', 3700, 'hermann-baden', [
  ['03:00', [16.3505, 48.2715], 150, 720, 10, 'formed', "Six Imperial battalions on the lower slopes of the Leopoldsberg above Kahlenbergerdorf, the left of the whole army, by the Danube (forces.md 7.1; Kriegsjahr p. 238)."],
  ['04:00', [16.3505, 48.2715], 150, null, null, 'engaged', "'Der Kampf begann noch vor Tagesanbruch' (the fight began before daybreak): the Ottoman outposts push up the slopes against the left as it forms (Kriegsjahr p. 249; B2)."],
  ['05:35', [16.3510, 48.2705], 150, null, null, 'moving', 'Five guns on the Leopoldsberg give the signal for the advance (Kriegsjahr p. 250; B3); time after sunrise, inferred.'],
  ['06:30', [16.3545, 48.2660], 150, null, null, 'engaged', "Prince Croÿ rushes Nussdorf with two battalions and is thrown back, wounded in the shoulder; his brother Moriz is killed (True Relation 1683, ll. 83-88; Malden pp. 96-97; B5)."],
  ['07:15', [16.3535, 48.2672], 150, null, null, 'engaged', "Louis of Baden's dismounted Saxon dragoons check the pursuit (Saxon relation p. 3; B5)."],
  ['08:00', [16.3555, 48.2640], 150, null, null, 'formed', "'Um 8 Uhr Morgens standen die Kaiserlichen in den Hohlwegen des Kahlenbergerbaches' (at 8 the Imperials stood in the hollow ways of the Kahlenberg brook): the left halts for the centre and right (Camesina p. 129; Kriegsjahr p. 252; B6)."],
  ['10:00', [16.3555, 48.2640], 150, null, null, 'engaged', 'The general engagement opens about ten (Brief Account 1683; Dalerac p. 92; B7).'],
  ['11:30', [16.3625, 48.2600], 160, null, null, 'engaged', "Nussdorf carried with Leslie's guns, Louis of Baden's dragoons and Heissler's men (Camesina p. 130; B8)."],
  ['12:00', [16.3625, 48.2600], 160, null, null, 'formed', "'Mittags hatte die Armee am linken Flügel ihre Stellung in Nussdorf und vor Heiligenstadt genommen' (by midday the left wing held Nussdorf and the ground before Heiligenstadt: Camesina p. 130; B10). The pause of more than an hour (B11)."],
  ['15:45', [16.3625, 48.2600], 175, null, null, 'moving', 'The left resumes the attack about 15:30 (en.wikipedia; B14), along the Danube arm.'],
  ['16:30', [16.3570, 48.2490], 185, null, null, 'engaged', 'Into the Ottoman right below Döbling (place a sketch).'],
  ['17:30', [16.3545, 48.2335], 190, null, null, 'engaged', 'Into the camp by the Danube arm (Kriegsjahr p. 258; place a sketch).'],
  ['18:30', [16.3615, 48.2250], 190, 300, 40, 'moving', 'On along the arm toward the Rossau, the northernmost suburb (Kriegsjahr p. 260; Camesina p. 132).'],
  ['19:30', [16.3615, 48.2185], 190, null, null, 'formed', "'Carl von Lothringen erreichte gegen halb 8 Uhr Abends die nördlichste Vorstadt und die Contrescarpe' (Lorraine reached the northernmost suburb and the counterscarp toward half past seven: Kriegsjahr p. 260; B17)."],
]);
U('imp-inf-salm', 'hb', 'Imperial foot (Salm), 2 battalions', 'Salm', 'infantry', 'regiment', 1200, null, [
  ['03:00', [16.3480, 48.2738], 150, 220, 10, 'formed', "Second line behind Croÿ (forces.md 7.1). Two Grana battalions were thrown back early (Kriegsjahr p. 251)."],
  ['05:35', [16.3480, 48.2738], 150, null, null, 'moving'],
  ['06:45', [16.3518, 48.2690], 150, null, null, 'engaged', 'Two battalions thrown back early in the morning (Kriegsjahr p. 251; place a sketch).'],
  ['08:00', [16.3530, 48.2662], 150, null, null, 'formed'],
  ['10:00', [16.3530, 48.2662], 150, null, null, 'moving'],
  ['12:00', [16.3613, 48.2625], 160, null, null, 'formed', 'Behind the foot at Nussdorf (sketch).'],
  ['15:30', [16.3613, 48.2625], 175, null, null, 'moving'],
  ['17:00', [16.3605, 48.2485], 185, null, null, 'formed', 'Second line, below Unterdöbling (sketch).'],
  ['19:00', [16.3590, 48.2330], 190, null, null, 'formed', 'In the camp by the Danube arm for the night (sketch).'],
]);
U('imp-inf-leslie', 'hb', 'Imperial foot (Leslie), 5 battalions', 'Leslie', 'infantry', 'brigade', 2500, null, [
  ['03:00', [16.3440, 48.2712], 150, 500, 10, 'formed', "Five Imperial battalions (3,100), less one lent to the Poles: about 2,500, beside Croÿ, on the right of the Imperial foot, below Leslie's battery on the Nussberg (forces.md 7.1)."],
  ['04:00', [16.3440, 48.2712], 150, null, null, 'engaged', 'Fighting at the battery before dawn (Kriegsjahr p. 249; B2).'],
  ['05:35', [16.3440, 48.2712], 150, null, null, 'moving'],
  ['06:30', [16.3470, 48.2635], 150, null, null, 'engaged', "Down the Nussberg; three Ottoman counter-attacks, the Imperial foot wavers and five Saxon battalions restore the line (Malden pp. 96-97; B5)."],
  ['08:00', [16.3479, 48.2611], 150, null, null, 'formed', 'In the hollow ways (B6).'],
  ['10:00', [16.3479, 48.2611], 160, null, null, 'engaged'],
  ['12:00', [16.3540, 48.2570], 170, null, null, 'formed', 'Before Heiligenstadt at noon (B10); the Ottoman right falls back on the fortified defiles of Döbling with a battery of ten guns (Malden p. 97).'],
  ['15:30', [16.3540, 48.2570], 180, null, null, 'moving'],
  ['16:30', [16.3520, 48.2470], 185, null, null, 'engaged', "Unterdöbling and Oberdöbling taken by about 17:00 (en.wikipedia; Camesina p. 132; B14)."],
  ['17:15', [16.3480, 48.2400], 190, null, null, 'engaged'],
  ['18:15', [16.3500, 48.2300], 190, null, null, 'formed', 'Over the Krottenbach into the camp (Kriegsjahr p. 258; place a sketch).'],
  ['19:30', [16.3530, 48.2240], 190, null, null, 'formed', 'Toward the city at dusk (sketch).'],
]);
U('sax-inf-goltz', 'hb', 'Saxon foot, first line (Goltz), 6 battalions', 'Goltz', 'infantry', 'brigade', 2700, 'goltz', [
  ['03:00', [16.3380, 48.2715], 150, 720, 10, 'formed', "The Saxons spent the night on the crest by the burnt Camaldolese convent (Saxon relation p. 2). Six battalions in the first line (Saxon relation; Kriegsjahr has five), less one lent to the Poles (forces.md 7.1): about 2,700."],
  ['05:35', [16.3380, 48.2715], 150, null, null, 'moving', "'Als aber der Tag anbrach' (but when day broke) down the slope to a fence on a bank a man high (Saxon relation p. 2; B2)."],
  ['06:00', [16.3395, 48.2685], 150, null, null, 'engaged', 'The fight in the hollow way, about 6 to 8 (Saxon relation pp. 2-3).'],
  ['08:00', [16.3420, 48.2640], 150, null, null, 'formed', 'The left halts at about 8 (B6).'],
  ['10:00', [16.3420, 48.2640], 150, null, null, 'moving'],
  ['11:00', [16.3480, 48.2575], 150, null, null, 'engaged', 'Down by the Nussberg and Grinzing.'],
  ['12:00', [16.3500, 48.2540], 165, null, null, 'formed', "'Gegen Mittag' (toward noon) the Saxons take Heiligenstadt (Kriegsjahr p. 254; B10). Lorraine asks Goltz whether to rest or push on; Goltz says the enemy is 'epouvantiret' (terrified) and should be followed: 'marchons donc' (Saxon relation p. 3)."],
  ['15:30', [16.3500, 48.2540], 190, null, null, 'moving'],
  ['16:15', [16.3430, 48.2420], 200, null, null, 'engaged', 'Through Oberdöbling (B14; place a sketch).'],
  ['16:50', [16.3388, 48.2345], 220, null, null, 'engaged', "The Türkenschanze stormed about 17:00 by the Saxons and Franconians (Camesina p. 132); its six metal guns fired too high (Saxon relation p. 4). Kriegsjahr gives it to the Imperials, Malden to Louis of Baden's dragoons (E5)."],
  ['17:30', [16.3395, 48.2300], 200, null, null, 'formed', 'The line wheels right into the camp (Kriegsjahr p. 258).'],
  ['18:30', [16.3420, 48.2220], 200, null, null, 'formed', 'Before Währing for the night; the armies stayed in battle order all night (Camesina p. 133; place a sketch).'],
]);
U('sax-inf-flemming', 'hb', 'Saxon foot, second line (Flemming), 4 battalions', 'Flemming', 'infantry', 'brigade', 2500, null, [
  ['03:00', [16.3360, 48.2738], 150, 470, 10, 'formed', 'Second line behind Goltz (forces.md 7.1).'],
  ['05:45', [16.3360, 48.2738], 150, null, null, 'moving'],
  ['06:30', [16.3380, 48.2705], 150, null, null, 'engaged', 'Moved into the hollow where the first line had stood, facing the ravine on its right flank (Saxon relation p. 2). Five Saxon battalions restore the Imperial line (Malden p. 97).'],
  ['08:00', [16.3400, 48.2665], 150, null, null, 'formed'],
  ['10:15', [16.3400, 48.2665], 150, null, null, 'moving'],
  ['12:00', [16.3470, 48.2565], 165, null, null, 'formed'],
  ['15:30', [16.3470, 48.2565], 190, null, null, 'moving'],
  ['17:15', [16.3420, 48.2390], 210, null, null, 'formed', 'Second line behind the Türkenschanze (sketch).'],
  ['18:45', [16.3445, 48.2290], 200, null, null, 'formed'],
]);
U('sax-inf-reserve', 'hb', "Saxon foot, third line, and Bose's grenadiers", 'Saxon reserve', 'infantry', 'regiment', 1300, null, [
  ['03:00', [16.3460, 48.2745], 150, 220, 10, 'formed', "Third line; the grenadiers at a plank fence with Imperial foot on the far left (Saxon relation p. 2). Loschge's prospect of 1683 has troops 'hinter einer Planque' (behind a fence) below the hill."],
  ['06:00', [16.3460, 48.2745], 150, null, null, 'moving'],
  ['07:00', [16.3492, 48.2700], 150, null, null, 'engaged'],
  ['08:00', [16.3492, 48.2700], 150, null, null, 'formed'],
  ['10:30', [16.3492, 48.2700], 150, null, null, 'moving'],
  ['12:30', [16.3570, 48.2622], 160, null, null, 'formed', 'Reserve behind Nussdorf (sketch).'],
  ['16:00', [16.3570, 48.2622], 180, null, null, 'moving'],
  ['18:00', [16.3510, 48.2515], 190, null, null, 'formed'],
]);
U('imp-cav-baden', 'hb', 'Imperial cuirassiers (Louis of Baden), 10 squadrons', 'Baden', 'cavalry', 'brigade', 1500, 'ludwig-baden', [
  ['03:00', [16.3460, 48.2770], 150, ...col(1.5), 'formed', 'Behind the foot on the Leopoldsberg road (forces.md 7.1), in column in the narrow ground.'],
  ['06:00', [16.3460, 48.2770], 150, null, null, 'moving'],
  ['07:00', [16.3525, 48.2735], 150, null, null, 'formed', 'Down to Kahlenbergerdorf (sketch).'],
  ['11:00', [16.3525, 48.2735], 160, null, null, 'moving'],
  ['12:15', [16.3560, 48.2655], 165, 390, 120, 'formed', 'Two lines of five squadrons behind Nussdorf (sketch).'],
  ['15:30', [16.3560, 48.2655], 180, null, null, 'moving'],
  ['17:00', [16.3540, 48.2470], 190, null, null, 'formed'],
  ['18:30', [16.3540, 48.2470], 190, null, null, 'moving'],
  ['19:30', [16.3560, 48.2420], 190, null, null, 'formed', 'Toward the Rossau with the left at dusk; Baden himself goes into the trenches with the dragoons (Kriegsjahr p. 260).'],
]);
U('sax-cav-left', 'hb', 'Saxon horse, 13 squadrons', 'Saxon horse', 'cavalry', 'brigade', 1600, 'johann-georg', [
  ['03:00', [16.3415, 48.2760], 150, ...col(2), 'formed', "Eight Saxon squadrons with Baden's group and five more in the second line of the left-wing horse (forces.md 7.1, merged): drawn as one. The elector 'bey dem lincken Flügel das Commando führeten' (held command on the left wing) with the horse (Saxon relation p. 3)."],
  ['06:30', [16.3415, 48.2760], 150, null, null, 'moving'],
  ['08:00', [16.3460, 48.2718], 150, null, null, 'formed', 'Behind the foot on the Nussberg (sketch).'],
  ['11:00', [16.3460, 48.2718], 160, null, null, 'moving'],
  ['12:30', [16.3480, 48.2610], 170, 600, 120, 'formed', 'Behind Heiligenstadt (sketch).'],
  ['15:45', [16.3480, 48.2610], 190, null, null, 'moving'],
  ['17:30', [16.3460, 48.2445], 200, null, null, 'formed', 'Behind the Saxon foot at Döbling (sketch).'],
  ['19:00', [16.3490, 48.2350], 200, null, null, 'formed'],
]);
U('imp-cav-lubomirski', 'hb', "Lubomirski's corps, with three hussar banners", 'Lubomirski', 'cavalry', 'brigade', 1950, 'lubomirski', [
  ['03:00', [16.3530, 48.2760], 150, ...col(1.5), 'formed', "Hieronim Lubomirski's corps in Imperial pay (two regiments of horse, one of dragoons, 400 Panzerreiter: Kriegsjahr p. 233) and three Polish hussar banners added (forces.md 2.4): the only Polish horse on the left, by the Danube, with Lorraine (Jabłonowski's relation; Sobieski)."],
  ['07:30', [16.3530, 48.2760], 150, null, null, 'moving'],
  ['09:00', [16.3560, 48.2718], 160, 400, 60, 'formed', 'Behind Croÿ toward Nussdorf (forces.md 7.1; place a sketch).'],
  ['09:30', [16.3560, 48.2718], 165, ...col(1.5), 'moving'],
  ['09:55', [16.3640, 48.2645], 170, null, null, 'moving'],
  ['10:20', [16.3655, 48.2560], 175, 400, 60, 'formed', 'By the Danube arm below Nussdorf (sketch).'],
  ['15:30', [16.3655, 48.2560], 180, null, null, 'moving'],
  ['16:00', [16.3640, 48.2480], 182, null, null, 'moving'],
  ['16:30', [16.3625, 48.2440], 185, null, null, 'engaged', 'Into the Ottoman right by the river (sketch).'],
  ['17:00', [16.3600, 48.2400], 185, null, null, 'engaged'],
  ['18:00', [16.3585, 48.2350], 185, null, null, 'formed'],
  ['19:00', [16.3580, 48.2290], 190, null, null, 'formed'],
]);
U('imp-cav-mercy', 'hb', 'Imperial cuirassiers (Mercy, Taaffe), 6 squadrons', 'Mercy', 'cavalry', 'regiment', 900, null, [
  ['03:00', [16.3335, 48.2800], 150, ...col(1), 'formed', 'Third line of the left-wing horse (forces.md 7.1).'],
  ['08:00', [16.3335, 48.2800], 150, null, null, 'moving'],
  ['09:30', [16.3405, 48.2760], 160, null, null, 'formed'],
  ['12:00', [16.3405, 48.2760], 165, null, null, 'moving'],
  ['13:30', [16.3480, 48.2640], 170, 230, 120, 'formed', 'Reserve of the left (sketch).'],
  ['16:00', [16.3480, 48.2640], 185, null, null, 'moving'],
  ['18:00', [16.3470, 48.2520], 190, null, null, 'formed'],
]);
U('sax-drag', 'hb', 'Saxon dragoons (Reuss, Minkwitz), 3 squadrons', 'Saxon dragoons', 'dragoons', 'regiment', 400, null, [
  ['03:00', [16.3370, 48.2772], 150, 170, 15, 'formed', 'Second line of the left (forces.md 7.1).'],
  ['06:50', [16.3370, 48.2772], 150, null, null, 'moving'],
  ['07:10', [16.3505, 48.2690], 150, 100, 8, 'engaged', "Louis of Baden takes them from the second line, dismounts them and drives the Turks off the hill above Croÿ's foot, about 7 to 8 (Saxon relation p. 3; B5)."],
  ['08:00', [16.3505, 48.2690], 150, null, null, 'formed'],
  ['11:00', [16.3505, 48.2690], 150, null, null, 'moving'],
  ['11:30', [16.3630, 48.2640], 160, null, null, 'engaged', "With Leslie's guns and Heissler's men at Nussdorf (Camesina p. 130; B8)."],
  ['12:00', [16.3630, 48.2650], 160, 170, 15, 'formed'],
  ['15:30', [16.3630, 48.2650], 180, null, null, 'moving'],
  ['17:30', [16.3600, 48.2380], 190, null, null, 'formed'],
  ['18:40', [16.3575, 48.2215], 200, null, null, 'moving', "'Zwischen Tag und Nacht' (between day and night) Lorraine sends Louis of Baden to the counterscarp (Renner p. 436; B17)."],
  ['19:00', [16.3575, 48.2135], 150, 100, 8, 'engaged', "Into the Ottoman trenches before the Löwel bastion, dismounted: 'ein gut Theil von den Dragonern geblieben' (a good part of the dragoons fell: Saxon relation p. 4).", 300],
  ['20:30', [16.3580, 48.2110], 150, null, null, 'formed'],
]);
U('imp-drag-heissler', 'hb', 'Imperial dragoons (Heissler, Schultz) and Croats', 'Heissler', 'dragoons', 'brigade', 1500, 'caprara', [
  ['03:00', [16.3355, 48.2752], 150, 330, 15, 'formed', "Heissler had held the Camaldolese convent since the 11th, reinforced by 300 men at 2 a.m. and a red flag with a white cross raised as a sign to the city (Kriegsjahr pp. 246-247; A2)."],
  ['06:00', [16.3355, 48.2752], 150, null, null, 'moving'],
  ['07:30', [16.3530, 48.2690], 150, null, null, 'formed', 'To the far left by the Danube, with Caprara (forces.md 7.1; place a sketch).'],
  ['10:30', [16.3530, 48.2690], 160, null, null, 'moving'],
  ['11:30', [16.3645, 48.2620], 165, null, null, 'engaged', "Heissler's men take a redoubt at Nussdorf (Camesina p. 130; B8)."],
  ['12:00', [16.3585, 48.2690], 165, null, null, 'formed'],
  ['15:30', [16.3585, 48.2690], 180, null, null, 'moving'],
  ['17:30', [16.3580, 48.2480], 190, null, null, 'formed'],
  ['18:40', [16.3590, 48.2195], 200, null, null, 'moving', 'With Baden through the Rossau (Camesina pp. 70, 132; B17).'],
  ['19:00', [16.3575, 48.2095], 150, 150, 10, 'engaged', "'Prince Lewis of Baden and Colonel Hersles entered their Trenches, at the same time Count Staremburgh sallied and seconded them, and repulsed the Janizaries' (True Relation 1683; B17)."],
  ['21:00', [16.3570, 48.2085], 150, null, null, 'engaged', "Firing in the trenches 'till Ten at Night' (Dalerac p. 99; B18)."],
  ['22:00', [16.3570, 48.2085], 150, null, null, 'formed'],
]);
U('imp-art-leslie', 'hb', "Leslie's battery, 12 guns", 'Leslie guns', 'artillery', 'company', 300, null, [
  ['03:00', [16.3438, 48.2690], 150, 180, 30, 'formed', 'Built on the Nussberg spur through the night (Kriegsjahr p. 248; A7); 12 guns is a guess at its share of the 28 guns that came over the hills (Kriegsjahr p. 246; forces.md 7.1).'],
  ['04:00', [16.3438, 48.2690], 150, null, null, 'engaged', 'Attacked before dawn (Kriegsjahr p. 249; B2).'],
  ['06:00', [16.3438, 48.2690], 150, null, null, 'engaged', "Leslie's guns disorder the Ottoman right (Malden pp. 96-97; B5)."],
  ['11:00', [16.3438, 48.2690], 150, null, null, 'formed'],
  ['11:10', [16.3438, 48.2690], 160, null, null, 'moving'],
  ['12:10', [16.3520, 48.2560], 180, null, null, 'formed', 'Brought down to Heiligenstadt (sketch).'],
  ['15:30', [16.3520, 48.2560], 190, null, null, 'engaged', 'Against the Döbling battery (sketch).'],
  ['17:00', [16.3520, 48.2560], 190, null, null, 'formed'],
]);
U('sax-art', 'hb', 'Saxon guns, 8', 'Saxon guns', 'artillery', 'company', 200, null, [
  ['03:00', [16.3352, 48.2722], 150, 120, 30, 'formed', 'Two Saxon and Imperial regimental guns on the convent hill (Saxon relation p. 2) and Goltz\'s battery (forces.md 7.1).'],
  ['05:30', [16.3352, 48.2722], 150, null, null, 'engaged', "The columns came down 'eingehüllt in dem Rauch' (wrapped in the smoke) of their batteries (Camesina p. 70; B4)."],
  ['09:00', [16.3352, 48.2722], 150, null, null, 'moving'],
  ['10:30', [16.3455, 48.2640], 160, null, null, 'engaged', 'Down behind the Saxon foot (forces.md 7.1; place a sketch).'],
  ['11:00', [16.3455, 48.2640], 160, null, null, 'moving'],
  ['12:00', [16.3445, 48.2585], 170, null, null, 'formed'],
  ['15:30', [16.3445, 48.2585], 190, null, null, 'engaged'],
  ['17:00', [16.3445, 48.2585], 190, null, null, 'formed'],
]);

// ======================= The relief army: the centre (Max Emanuel and Waldeck) =======================
// Bavarians, Franconians and Swabians on the Vogelsangberg and the Hermannskogel at dawn; down the
// valleys of the Grinzing brook and the Krottenbach toward Sievering and Neustift through the late
// morning (B9); on the line Grinzing-Sievering by about 13:00 (Renner: the allied line from
// Dornbach over Gersthof and Unter-Sievering to Heiligenstadt, B12); over Sievering toward Währing
// and Hernals in the afternoon (Camesina p. 132; B14).

U('reich-inf-1', 'hb', 'Franconian and Swabian foot, first line, 4 battalions', 'Franconians', 'infantry', 'brigade', 2700, 'waldeck', [
  ['03:00', [16.3170, 48.2680], 160, ...col(2), 'formed', "Four battalions of the Franconian and Swabian Circles (Kriegsjahr p. 239), less one lent to the Poles (forces.md 7.1): about 2,700, on the Vogelsangberg's slopes. Waldeck had 'auf das allerschärffste verboten' (most strictly forbidden) his general-major to move them without his order (Saxon relation pp. 2-3)."],
  ['09:00', [16.3170, 48.2680], 160, null, null, 'moving', "The centre came down through the valleys of the Grinzing brook and the Krottenbach (Malden p. 98; Kriegsjahr pp. 252-254; B9)."],
  ['13:00', [16.3300, 48.2530], 165, 520, 10, 'formed', 'On the line Grinzing-Sievering (Renner p. 435; B12; place a sketch).'],
  ['14:00', [16.3340, 48.2475], 170, null, null, 'formed'],
  ['15:30', [16.3340, 48.2475], 175, null, null, 'moving', 'The centre resumes with the left (en.wikipedia; B14).'],
  ['16:45', [16.3320, 48.2385], 170, null, null, 'engaged', 'Down the Krottenbach against the lanes before Weinhaus (sketch).'],
  ['17:10', [16.3335, 48.2350], 150, null, null, 'engaged', "The Türkenschanze stormed by the Saxons and Franconians about 17:00 (Camesina p. 132; B14). In the evening three of Waldeck's battalions fall on the janissaries' flank (Kriegsjahr p. 259)."],
  ['18:30', [16.3380, 48.2255], 180, null, null, 'formed', 'Before Währing for the night (sketch).'],
]);
U('reich-inf-2', 'hb', 'Franconian and Swabian foot, second line, 4 battalions', 'Franconians 2', 'infantry', 'brigade', 3300, null, [
  ['03:00', [16.3115, 48.2705], 160, ...col(2), 'formed', 'Second line of the centre (forces.md 7.2), on the Vogelsangberg.'],
  ['09:15', [16.3115, 48.2705], 160, null, null, 'moving'],
  ['13:15', [16.3280, 48.2555], 165, 520, 10, 'formed', 'Second line, about 250 m behind the first (sketch).'],
  ['14:15', [16.3320, 48.2500], 170, null, null, 'formed'],
  ['15:30', [16.3320, 48.2500], 175, null, null, 'moving'],
  ['17:20', [16.3300, 48.2400], 170, null, null, 'formed'],
  ['18:45', [16.3330, 48.2300], 180, null, null, 'formed'],
]);
U('bav-inf-1', 'hb', 'Bavarian foot, first line, 5 battalions', 'Bavarians', 'infantry', 'brigade', 1700, 'max-emanuel', [
  ['03:00', [16.3040, 48.2650], 160, ...col(2), 'formed', "Five Bavarian battalions (forces.md 7.2), less one lent to the Poles: about 1,700, on the right of the centre toward the Poles. Kriegsjahr's table puts the elector at the head of the first line of the centre (p. 239)."],
  ['09:00', [16.3040, 48.2650], 160, null, null, 'moving', 'Down by Sievering and Neustift (B9).'],
  ['13:00', [16.3180, 48.2470], 160, 490, 10, 'formed', 'Toward Pötzleinsdorf (sketch).'],
  ['14:00', [16.3180, 48.2415], 160, null, null, 'formed'],
  ['15:30', [16.3180, 48.2415], 165, null, null, 'moving'],
  ['16:30', [16.3215, 48.2370], 160, null, null, 'engaged', 'Toward Gersthof (sketch).'],
  ['17:30', [16.3260, 48.2350], 160, null, null, 'engaged', "'über Sievering gegen Währing und Hernals vor' (on over Sievering toward Währing and Hernals: Camesina p. 132; B14)."],
  ['18:30', [16.3300, 48.2240], 170, null, null, 'formed', 'Before Hernals for the night (sketch).'],
]);
U('bav-inf-2', 'hb', 'Bavarian foot, second line, 4 battalions', 'Bavarians 2', 'infantry', 'brigade', 1900, null, [
  ['03:00', [16.2995, 48.2680], 160, ...col(1.5), 'formed', 'Second line of the centre (forces.md 7.2).'],
  ['09:15', [16.2995, 48.2680], 160, null, null, 'moving'],
  ['13:15', [16.3150, 48.2500], 160, 390, 10, 'formed', 'About 250 m behind the first line (sketch).'],
  ['14:15', [16.3171, 48.2438], 160, null, null, 'formed'],
  ['18:00', [16.3171, 48.2438], 165, null, null, 'moving'],
  ['18:45', [16.3270, 48.2265], 170, null, null, 'formed'],
]);
U('bav-inf-3', 'hb', 'Bavarian foot, third line (Degenfeld), 3 battalions', 'Bavarians 3', 'infantry', 'regiment', 1400, null, [
  ['03:00', [16.3065, 48.2720], 160, ...col(1), 'formed', 'Third line of the centre (forces.md 7.2).'],
  ['09:30', [16.3065, 48.2720], 160, null, null, 'moving'],
  ['13:30', [16.3215, 48.2535], 165, 290, 10, 'formed', 'Reserve behind the centre (sketch).'],
  ['15:30', [16.3215, 48.2535], 165, null, null, 'moving'],
  ['17:45', [16.3225, 48.2420], 160, null, null, 'formed'],
  ['19:00', [16.3255, 48.2340], 170, null, null, 'formed'],
]);
U('reich-cav-1', 'hb', 'Circle horse, first line, 4 squadrons', 'Circle horse', 'cavalry', 'regiment', 1400, null, [
  ['03:00', [16.3215, 48.2700], 160, ...col(1.5), 'formed', 'First line of the centre horse (forces.md 7.2).'],
  ['09:30', [16.3215, 48.2700], 160, null, null, 'moving'],
  ['13:30', [16.3330, 48.2560], 170, 660, 15, 'formed', 'Behind the Franconian foot (sketch).'],
  ['15:30', [16.3330, 48.2560], 175, null, null, 'moving'],
  ['17:30', [16.3360, 48.2430], 175, null, null, 'formed'],
  ['19:00', [16.3400, 48.2340], 180, null, null, 'formed'],
]);
U('bav-cav-1', 'hb', 'Bavarian horse, first line, 7 squadrons', 'Bavarian horse', 'cavalry', 'regiment', 1300, null, [
  ['03:00', [16.3010, 48.2620], 160, ...col(1.5), 'formed', 'First line of the centre horse (forces.md 7.2).'],
  ['09:30', [16.3010, 48.2620], 160, null, null, 'moving'],
  ['13:30', [16.3155, 48.2464], 160, 590, 15, 'formed', 'Behind the Bavarian foot, toward Pötzleinsdorf (sketch).'],
  ['18:00', [16.3155, 48.2464], 160, null, null, 'moving'],
  ['19:00', [16.3240, 48.2300], 160, null, null, 'formed', 'Down behind the foot into the camp (sketch).'],
]);
U('imp-cav-centre-1', 'hb', 'Imperial cuirassiers (Sachsen-Lauenburg), 10 squadrons', 'Lauenburg', 'cavalry', 'brigade', 1500, null, [
  ['03:00', [16.2955, 48.2600], 150, ...col(1.5), 'formed', 'First line of the centre, between the Bavarians and the Poles, under Julius Franz of Sachsen-Lauenburg and Dünewald (Kriegsjahr p. 239; forces.md 7.2).'],
  ['09:30', [16.2955, 48.2600], 150, null, null, 'moving'],
  ['13:30', [16.3070, 48.2470], 150, 390, 120, 'formed', 'Between the Bavarians and the Poles (sketch).'],
  ['14:30', [16.3070, 48.2470], 150, null, null, 'formed', "A Polish regiment thrown back onto the reserves (Dünewald's dragoons; Rabatta reinforcing: Camesina p. 131; B13)."],
  ['17:00', [16.3070, 48.2470], 150, null, null, 'formed'],
  ['17:20', [16.3130, 48.2445], 150, null, null, 'moving', 'With the Poles in the general charge, on their left (Kriegsjahr p. 259; B15).'],
  ['17:45', [16.3240, 48.2375], 150, null, null, 'engaged'],
  ['18:30', [16.3290, 48.2190], 160, null, null, 'formed'],
]);
U('reich-cav-2', 'hb', 'Circle and Bavarian horse, second line, 8 squadrons', 'Circle horse 2', 'cavalry', 'regiment', 2050, null, [
  ['03:00', [16.3160, 48.2735], 160, ...col(2), 'formed', 'Second line of the centre horse: three Circle and five Bavarian squadrons (forces.md 7.2), drawn as one.'],
  ['09:45', [16.3160, 48.2735], 160, null, null, 'moving'],
  ['13:45', [16.3260, 48.2580], 165, 700, 15, 'formed', 'Second line (sketch).'],
  ['15:30', [16.3260, 48.2580], 170, null, null, 'moving'],
  ['17:45', [16.3290, 48.2450], 170, null, null, 'formed'],
  ['19:00', [16.3330, 48.2380], 180, null, null, 'formed'],
]);
U('imp-cav-centre-2', 'hb', 'Imperial cuirassiers (Rabatta), 8 squadrons', 'Rabatta', 'cavalry', 'brigade', 1200, null, [
  ['03:00', [16.2920, 48.2635], 150, ...col(1.5), 'formed', 'Second line of the centre (forces.md 7.2).'],
  ['09:45', [16.2920, 48.2635], 150, null, null, 'moving'],
  ['13:45', [16.3010, 48.2465], 150, 310, 120, 'formed', 'Second line, beside Sachsen-Lauenburg (sketch).'],
  ['14:45', [16.2990, 48.2440], 130, null, null, 'moving', 'Rabatta reinforces the Poles when a Polish regiment is thrown back (Camesina p. 131; B13).'],
  ['15:15', [16.2975, 48.2420], 120, null, null, 'formed'],
  ['17:00', [16.2975, 48.2420], 120, null, null, 'formed'],
  ['17:20', [16.3020, 48.2450], 120, null, null, 'moving', "Rabatta's and Bayreuth's horse came in left-rear of the Poles for the evening charge (Kriegsjahr p. 256)."],
  ['17:50', [16.3195, 48.2415], 130, null, null, 'engaged'],
  ['18:30', [16.3240, 48.2215], 160, null, null, 'formed'],
]);
U('cav-centre-3', 'hb', 'Imperial and Bavarian horse, third line, 9 squadrons', 'Gondola', 'cavalry', 'brigade', 1500, null, [
  ['03:00', [16.3030, 48.2700], 160, ...col(1.5), 'formed', 'Third line of the centre (Gondola, Buttler: forces.md 7.2).'],
  ['10:00', [16.3030, 48.2700], 160, null, null, 'moving'],
  ['14:00', [16.3135, 48.2530], 160, 390, 120, 'formed', 'Reserve (sketch).'],
  ['18:00', [16.3135, 48.2530], 160, null, null, 'moving'],
  ['19:00', [16.3200, 48.2400], 160, null, null, 'formed'],
]);
U('bav-art', 'hb', 'Bavarian and Circle guns, 24', 'Centre guns', 'artillery', 'battalion', 500, null, [
  ['03:00', [16.3100, 48.2675], 160, ...col(1), 'formed', 'The Bavarian regimental and field guns and the Circle guns (forces.md 7.2, merged): how many came over the hills is not known; only 28 of the whole army did (Kriegsjahr p. 246), so most of these were probably left behind.'],
  ['10:00', [16.3100, 48.2675], 160, null, null, 'moving'],
  ['14:00', [16.3245, 48.2470], 165, 360, 30, 'formed', 'Behind the centre foot (sketch).'],
  ['15:30', [16.3245, 48.2470], 170, null, null, 'engaged'],
  ['17:00', [16.3245, 48.2470], 170, null, null, 'formed'],
]);
U('det-4bn', 'hb', 'Four battalions lent to the king', 'Lent battalions', 'infantry', 'brigade', 2400, null, [
  ['03:00', DP(-4.6, 0), 140, ...col(2), 'formed', "One battalion each from the Imperial, Bavarian, Franconian and Saxon foot, lent to Sobieski (Saxon relation p. 3; forces.md 7.1)."],
  ['08:00', DP(-4.6, 0), 140, null, null, 'moving'],
  ['10:30', PP(-1400, 0), 90, 470, 10, 'formed', "On the height on the right bank of the Als by Dornbach (Kriegsjahr's 'Galizinberg', pp. 248, 255), covering the Poles' way out of the defile."],
  ['15:00', PP(-1400, 0), 90, null, null, 'engaged', 'The Polish horse sent ahead falls back on them about 15:00 (Kriegsjahr p. 256; B13).'],
  ['15:45', PP(-1400, 0), 90, null, null, 'formed'],
  ['18:00', PP(-1400, 0), 120, null, null, 'moving'],
  ['19:00', [16.3000, 48.2180], 120, null, null, 'formed', 'Down into the camp for the night (sketch).'],
]);

// ======================= The relief army: the right wing (the Poles under Sobieski) =======================
// On the Dreimarkstein, the Rosskopf and the Hermannskogel's west slopes at dawn; down by the Hameau
// and Neuwaldegg; out of the woods at Dornbach after 13:00 (B12); the probes about 15:00 (B13); the
// great charge about 17:30 (B15, time-of-day.md 3); through the camp to the Schmelz (B16).
// The wing is laid out as one formation from the centre hussars' place at Dornbach, facing 110°
// (east-south-east, toward Hernals): `a` metres along the line (north-north-east is +), `f` metres
// forward. The pancerni stand 130 m behind their hussars (forces.md 7.3: about 75 m between their lines).
const SPOTS = {};   // printed for people.md's events
const pole = (id, name, short, type, echelon, strength, commander, fr, dp, dawn, a, f, notes) => {
  const out = PP(a, f), charge = PP(a, f + 400), contact = PP(a, f + (notes.reach ?? 1300)), camp = off(contact, ...CAMP);
  SPOTS[id] = { out, charge, contact, camp };
  U(id, 'pl', name, short, type, echelon, strength, commander, [
    ['03:00', dawn, 140, ...col(fr > 500 ? 2 : 1.5), 'formed', notes.dawn],
    [notes.leave || '10:30', dawn, 140, null, null, 'moving', notes.down || "Down by the Hameau and Neuwaldegg; the Poles had the longest and steepest way (Kriegsjahr p. 255). At noon they halted and ate in the woods (Malden p. 98; B11)."],
    [notes.inCol || '13:20', PP(a, f - 300), 110, null, null, 'moving'],
    [notes.inLine || '13:30', out, 110, fr, dp, 'formed', notes.out || "'nach 1 Uhr bei Dornbach' (after 1 o'clock at Dornbach: Kriegsjahr p. 255); Camesina and Hammer say toward 2 (B12, E2). The cheers of the German foot as the hussars came out of the woods are in en.wikipedia, after Wheatcroft."],
    ['17:05', out, 110, null, null, 'formed'],
    ['17:25', charge, 110, null, null, 'moving', notes.charge || "The great charge: Sobieski leads the horse of the right and centre, Polish and German, at the vizier's position between Hernals and Breitensee (Kriegsjahr p. 259); about 17:30 here (time-of-day.md 3: Kriegsjahr after 17:00, the wikis 18:00; E4).", notes.strength],
    ['17:45', contact, 110, null, Math.min(dp, 20), 'engaged', notes.contact || "Into the Ottoman horse: 'wszystkie a wszystkie woyska na moie skrzydło prawe sprowadził' (he brought every one of his troops against my right wing: Sobieski, letter IX)."],
    ['18:30', camp, 130, null, dp, 'moving', notes.camp || "Through the camp: 'It was a little past half an hour after Six when the King of Poland pass'd through the midst of' it (Dalerac p. 98; B16)."],
    ['19:00', camp, 130, null, null, 'formed', notes.night || "'Noc nam ostatka przeszkodziła' (night kept us from finishing it: Sobieski, letter IX; B18)."],
  ]);
};
pole('pl-hus-centre', "The king's hussars, 6 banners", "King's hussars", 'cavalry', 'regiment', 750, 'sobieski', 650, 50, DP(0, 0), 0, 0,
  { dawn: "The king's own hussar banner, Prince Alexander's under lieutenant Zbierzchowski, Prince Jakub's and the Potockis' (forces.md 7.3), on the Dreimarkstein at dawn: about 750 here, as Prince Alexander's banner is drawn apart for its probe until 15:30. Sobieski spent the night 'na samym … skrzydle prawym przy piechotach' (on the very right wing by the infantry: letter VIII; A7).", strength: 840 });
pole('pl-panc-centre', "The king's and the Potockis' pancerni, 10 banners", 'Pancerni', 'cavalry', 'regiment', 1500, null, 500, 60, DP(0, 1), 0, -130,
  { dawn: 'Behind the hussars of the centre (forces.md 7.3).', inCol: '13:40', inLine: '13:50' });
pole('pl-hus-left', 'Hussars of the left (Sieniawski), 5 banners', 'Sieniawski', 'cavalry', 'regiment', 750, 'sieniawski', 540, 50, DP(2.6, 0), 675, 0,
  { dawn: 'The Field Hetman Sieniawski on the left of the Polish line, next to Waldeck (forces.md 7.3).', out: 'Left of the Polish line, touching the Germans, toward Dornbach and Hernals (forces.md 7.3; place a sketch).', contact: "Into the vizier's horse before Hernals (sketch)." });
pole('pl-panc-left', 'Pancerni of the left, 10 banners', 'Pancerni left', 'cavalry', 'regiment', 1500, null, 500, 60, DP(2.6, 1), 675, -130,
  { dawn: 'Behind the hussars of the left (forces.md 7.3).', inCol: '13:40', inLine: '13:50' });
pole('pl-hus-right', 'Hussars of the right (Jabłonowski), 6 banners', 'Jabłonowski', 'cavalry', 'regiment', 900, 'jablonowski', 650, 50, DP(-2.8, 0), -730, 0,
  { dawn: 'The Grand Hetman Jabłonowski on the right of the Polish line (forces.md 7.3).', out: 'Right of the Polish line, toward Ottakring and Hütteldorf (forces.md 7.3; place a sketch).', contact: "Into Ibrahim's horse (sketch)." });
pole('pl-panc-right', 'Pancerni of the right, 13 banners', 'Pancerni right', 'cavalry', 'regiment', 2000, null, 650, 60, DP(-2.8, 1), -730, -130,
  { dawn: 'Behind the hussars of the right (forces.md 7.3).', inCol: '13:40', inLine: '13:50' });
U('pl-guard', 'pl', "The king's guard horse and foot", 'Guard', 'cavalry', 'regiment', 1400, null, [
  ['03:00', DP(0, 2), 140, ...col(1.5), 'formed', "The royal guard horse, the king's Cossacks, and his janissaries and Hungarian foot, with the king throughout (Prusinowski: forces.md 7.3)."],
  ['10:30', DP(0, 2), 140, null, null, 'moving'],
  ['13:50', PP(0, -750), 110, null, null, 'moving'],
  ['14:00', PP(0, -300), 110, 300, 60, 'formed'],
  ['17:05', PP(0, -300), 110, null, null, 'formed'],
  ['17:25', PP(0, 100), 110, null, null, 'moving'],
  ['17:45', PP(0, 1000), 110, null, 20, 'engaged'],
  ['18:30', off(PP(0, 1000), ...CAMP), 130, null, 60, 'moving'],
  ['19:00', off(PP(0, 1000), ...CAMP), 130, null, null, 'formed'],
]);
U('pl-probe', 'pl', "Zbierzchowski's probe (hussars)", 'Probe', 'cavalry', 'company', 150, null, [
  ['14:40', PP(0, 60), 110, 65, 50, 'formed', "Prince Alexander's banner under lieutenant Zbierzchowski (Zwierchowski in Kriegsjahr, who thinks more than one banner went) sent ahead to try the Ottoman line (Kriegsjahr p. 256; Kluczycki p. 75; pl.wikipedia). en.wikipedia has 120 hussars at 16:00."],
  ['14:55', PP(0, 700), 110, null, null, 'moving'],
  ['15:05', PP(-150, 1150), 110, 65, 15, 'engaged', "Into the Ottoman left horse; Stanisław Potocki falls at the head of his banner with 17 companions (Kluczycki p. 76; Kriegsjahr p. 256 has him with his pancerni)."],
  ['15:20', PP(0, 500), 290, 65, 40, 'routed'],
  ['15:30', PP(0, 60), 110, 65, 50, 'gone', "Back into the king's banners.", 90],
]);
SPOTS['pl-probe'] = { contact: PP(-150, 1150) };
U('pl-light', 'pl', 'Polish light horse (Mieczyński)', 'Light horse', 'cavalry', 'brigade', 2500, null, [
  ['03:00', DP(-4.2, 1), 140, ...col(2), 'formed', 'Wallachian, Cossack and Tatar-style banners (forces.md 7.3).'],
  ['10:30', DP(-4.2, 1), 140, null, null, 'moving'],
  ['12:15', PP(-1300, -1500), 160, null, null, 'moving'],
  ['13:30', PP(-1000, -450), 110, 600, 20, 'formed', 'On the right, behind the hussars (sketch).'],
  ['14:40', PP(-1000, -450), 110, null, null, 'formed'],
  ['14:50', PP(-900, 200), 110, null, null, 'moving', "Sent forward: the Crown Equerry Mieczyński's 2,000 (Kriegsjahr p. 256)."],
  ['15:00', PP(-800, 1200), 110, null, null, 'engaged', 'Into the Ottoman left horse (B13).'],
  ['15:15', PP(-1600, 300), 290, null, null, 'routed', 'Thrown back onto the lent battalions (Kriegsjahr p. 256; B13).'],
  ['15:45', PP(-2000, 300), 110, null, null, 'formed', null, 2200],
  ['17:15', PP(-2000, 300), 110, null, null, 'formed'],
  ['17:35', PP(-2000, 700), 110, null, null, 'moving', 'In the general charge and the pursuit (forces.md 7.3; sketch).'],
  ['18:00', PP(-1600, 1300), 130, null, null, 'engaged'],
  ['18:45', [16.3080, 48.2010], 150, null, null, 'engaged', "The pursuit to the south, stopped by darkness: 'Noc nam ostatka przeszkodziła' (night kept us from finishing it: Sobieski, letter IX)."],
  ['19:30', [16.3080, 48.2010], 150, null, null, 'formed'],
]);
U('pl-drag', 'pl', 'Polish dragoons, 6 regiments (Maligny, Gorczyński)', 'Dragoons', 'dragoons', 'brigade', 5000, null, [
  ['03:00', DP(-6, 1), 140, ...col(2), 'formed', "Right-rear of the Polish horse; Kriegsjahr has '6,000 dragoons' (p. 256). Two bodies in forces.md 7.3, drawn as one."],
  ['11:30', DP(-6, 1), 140, null, null, 'moving'],
  ['14:00', PP(0, -1300), 110, 900, 15, 'formed', 'Dismounted along the edge of the woods (forces.md 7.3; place a sketch).'],
  ['17:30', PP(0, -1300), 120, null, null, 'moving'],
  ['18:30', [16.2900, 48.2160], 140, null, null, 'formed', 'Down to Ottakring behind the horse (sketch).'],
]);
U('pl-inf-right', 'pl', 'Polish foot of the right (Denhoff), 4 brigades', 'Polish foot', 'infantry', 'regiment', 1600, null, [
  ['03:00', DP(-1.4, 0), 140, ...col(1), 'formed', "Sobieski spent the night on the right wing by the foot (letter VIII; A7). His written order put the foot in the first line (Kriegsjahr p. 237)."],
  ['09:30', DP(-1.4, 0), 140, null, null, 'moving'],
  ['12:30', PP(-365, 250), 110, 250, 30, 'formed', 'Ahead of the horse in the vineyards and woods above Dornbach and Neuwaldegg (Kriegsjahr p. 255; forces.md 7.3).'],
  ['14:00', PP(-365, 250), 110, null, null, 'engaged'],
  ['16:00', PP(-365, 250), 110, null, null, 'formed'],
  ['18:00', PP(-365, 250), 110, null, null, 'moving'],
  ['19:00', [16.3050, 48.2230], 130, null, null, 'formed'],
]);
U('pl-inf-left', 'pl', 'Polish foot of the left (Butler), 4 brigades', 'Polish foot left', 'infantry', 'regiment', 1600, null, [
  ['03:00', DP(3.8, -1.8), 140, ...col(1), 'formed', "Toward the Polish left, beside Waldeck's men (forces.md 7.3)."],
  ['09:30', DP(3.8, -1.8), 140, null, null, 'moving'],
  ['12:45', PP(950, 260), 110, 250, 30, 'formed', 'In the vineyards above Pötzleinsdorf (sketch).'],
  ['14:00', PP(950, 260), 110, null, null, 'engaged'],
  ['16:00', PP(950, 260), 110, null, null, 'formed'],
  ['18:00', PP(950, 260), 120, null, null, 'moving'],
  ['19:00', [16.3130, 48.2320], 130, null, null, 'formed'],
]);
U('pl-art', 'pl', 'Polish guns (Kątski), 12', 'Polish guns', 'artillery', 'company', 300, 'katski', [
  ['03:00', DP(0, -1), 140, ...col(1), 'formed', "How many of Kątski's 28 guns got over the hills is not known (forces.md 7.3)."],
  ['09:30', DP(0, -1), 140, null, null, 'moving'],
  ['13:00', PP(0, 220), 110, 180, 30, 'formed', "On the height north of Dornbach facing Weinhaus, with some Polish foot (Kriegsjahr p. 255; place a sketch)."],
  ['14:30', PP(0, 220), 110, null, null, 'engaged'],
  ['17:30', PP(0, 220), 110, null, null, 'formed'],
]);
for (const [k, v] of Object.entries(SPOTS)) process.stderr.write(`spot ${k} ${Object.entries(v).map(([n, p]) => `${n} [${p.map((x) => x.toFixed(5)).join(', ')}]`).join(' ')}\n`);

// ======================= The garrison of Vienna =======================
U('gar-burg', 'hb', 'The garrison at the breaches (Starhemberg)', 'Garrison', 'infantry', 'brigade', 2500, 'starhemberg', [
  ['03:00', [16.3615, 48.2082], 250, 300, 20, 'engaged', "Regulars in the breaches of the Burg and Löwel bastions and the ravelin between them, after two months of siege (forces.md 7.4): the Ottoman trenches and the city's guns fired all day (True Relation 1683; Malden p. 98)."],
  ['18:50', [16.3615, 48.2082], 250, null, null, 'engaged', "Starhemberg's sortie into the approaches: 'Allein es war zu spät' (but it was too late); the trenches were nearly empty but for some miners and about 60 tons of powder (Camesina p. 71; B17)."],
  ['19:15', [16.3600, 48.2082], 250, null, null, 'engaged'],
  ['20:30', [16.3605, 48.2082], 250, null, null, 'formed'],
]);
U('militia', 'hb', 'The other regulars and the burgher companies', 'Burghers', 'infantry', 'brigade', 4500, null, [
  ['03:00', [16.3695, 48.2105], 250, 220, 120, 'formed', "Regulars on the other fronts and about 3,000 burghers, guildsmen, students and court servants in reserve (forces.md 7.4, merged). The mayor Liebenberg had died on 10 September (de.wikipedia)."],
  ['22:00', [16.3695, 48.2105], 250, null, null, 'formed'],
]);
U('gar-cuir', 'hb', "Dupigny's cuirassiers", 'Dupigny', 'cavalry', 'squadron', 300, null, [
  ['03:00', [16.3665, 48.2125], 270, 100, 15, 'formed', 'Six hundred in July, fewer now (forces.md 7.4).'],
  ['18:45', [16.3665, 48.2125], 270, null, null, 'moving', 'Out at evening (forces.md 7.4; route a sketch).'],
  ['19:15', [16.3560, 48.2175], 250, null, null, 'engaged'],
  ['20:30', [16.3560, 48.2175], 250, null, null, 'formed'],
]);

// ======================= The Ottoman army =======================
// Kara Mustafa's dispositions (A8): Kara Mehmed on the right against Lorraine, the vizier in the
// centre, Ibrahim of Buda on the left against the Poles, the Tatars beyond; the janissaries and most
// of the guns left in the trenches before the Burg and Löwel bastions, keeping up the siege.

// The trenches: two blocks on the attacked front, between the salients of the Löwel and Burg
// bastions (topography.md 7), 150 m out from the line joining them, facing the city.
const LOW = [16.36037, 48.20978], BURG = [16.36287, 48.20553];
const front = [(BURG[0] - LOW[0]) * kx, (BURG[1] - LOW[1]) * ky], fl = Math.hypot(...front);
const out = [front[1] / fl, -front[0] / fl];   // away from the city (to the west-south-west)
const along = (t, d) => off(LOW, front[0] * t + out[0] * d, front[1] * t + out[1] * d);
const towardCity = Math.round((Math.atan2(-out[0], -out[1]) * 180) / Math.PI + 360) % 360;
U('ott-trench-loebel', 'ot', 'Janissaries in the trenches before the Löwel bastion', 'Trenches (Löwel)', 'infantry', 'division', 10000, null, [
  ['03:00', along(0.22, 170), towardCity, 240, 150, 'engaged', "Janissaries, gunners and diggers in the approaches against the Löwel bastion, kept at the siege through the battle (True Relation 1683; Malden p. 97; A8). The Turks fired more bombs that Sunday morning than of late (True Relation 1683; B4)."],
  ['18:00', along(0.22, 170), towardCity, null, null, 'engaged', "Seeing the Christian horse in their camp, they turned two guns on it, then left their approaches and their guns (True Relation 1683, ll. 113-125; B16)."],
  ['18:30', along(-0.4, 450), 250, 300, 100, 'routed', null, 6000],
  ['19:00', [16.3480, 48.1990], 180, 300, 100, 'gone'],
]);
U('ott-trench-burg', 'ot', 'Janissaries in the trenches before the Burg bastion', 'Trenches (Burg)', 'infantry', 'division', 10000, 'kihaja', [
  ['03:00', along(0.72, 170), towardCity, 240, 150, 'engaged', "Janissaries and the Rumelians in the approaches against the Burg bastion and the ravelin, under the Kihaja, the vizier's lieutenant (Cantemir), or the Pasha of Damascus (Kriegsjahr) (forces.md 7.5; people.md)."],
  ['18:30', along(0.72, 170), towardCity, null, null, 'engaged', "Most leave 'of their own accord' (Cantemir § LXXVII); some stay.", 3000],
  ['19:00', along(0.72, 200), towardCity, 200, 120, 'engaged', "Louis of Baden comes in from the Rossau and Starhemberg sallies (True Relation 1683; B17).", 1500],
  ['22:00', along(0.72, 200), towardCity, null, null, 'engaged', "Firing 'till Ten at Night' (Dalerac p. 99). 'Janczarów swoim odbiegli w aproszach, których w nocy wyścinano' (they left their janissaries in the approaches, who were cut down in the night: Sobieski, letter IX; B18)."],
]);
U('ott-right-foot', 'ot', 'Janissaries and segbans of the right', 'Right foot', 'infantry', 'division', 4000, 'kara-mehmed', [
  ['03:00', [16.3500, 48.2655], 330, 800, 30, 'formed', "Some tens of banners with a few thousand janissaries, sent to the foot of the hills on the afternoon of the 11th (Sobieski, letter VIII; Kriegsjahr p. 248; A5), in the lanes and vineyards below the Nussberg."],
  ['03:50', [16.3480, 48.2680], 330, null, null, 'engaged', 'Pushing up against the left wing as it forms, before daybreak (Kriegsjahr p. 249; en.wikipedia "4:00 am", after Tucker; B2).'],
  ['06:30', [16.3530, 48.2650], 330, null, null, 'engaged', 'Three counter-attacks against the Imperial foot (Malden pp. 96-97; B5).'],
  ['08:00', [16.3575, 48.2615], 330, null, null, 'engaged', 'Driven back by about 8 (forces.md 7.5).'],
  ['11:30', [16.3610, 48.2585], 340, null, null, 'engaged', 'In Nussdorf (B8).'],
  ['12:00', [16.3545, 48.2510], 340, 700, 30, 'formed', 'Out of Nussdorf and Heiligenstadt to the fortified defiles of Döbling (Malden p. 97; B10).', 3200],
  ['15:30', [16.3545, 48.2510], 340, null, null, 'engaged'],
  ['16:30', [16.3490, 48.2440], 350, null, null, 'engaged'],
  ['17:15', [16.3510, 48.2370], 350, 600, 30, 'routed', null, 2400],
  ['18:00', [16.3480, 48.2150], 180, 300, 100, 'routed'],
  ['18:30', [16.3470, 48.1990], 180, 300, 100, 'gone'],
]);
U('ott-right-horse', 'ot', "Kara Mehmed's horse of the right", 'Kara Mehmed', 'cavalry', 'division', 8000, null, [
  ['03:00', [16.3565, 48.2575], 320, 800, 40, 'formed', "Kara Mehmed's provincial horse with the Rumelian sipahis, from Nussdorf to Heiligenstadt (forces.md 7.5; place a sketch)."],
  ['06:00', [16.3565, 48.2575], 320, null, null, 'engaged'],
  ['08:00', [16.3565, 48.2575], 320, null, null, 'formed'],
  ['10:30', [16.3600, 48.2555], 330, null, null, 'engaged'],
  ['12:00', [16.3555, 48.2465], 340, null, null, 'formed', 'Pushed back to Heiligenstadt and Döbling by midday (B10).'],
  ['15:30', [16.3555, 48.2465], 340, null, null, 'formed'],
  ['16:30', [16.3570, 48.2415], 345, null, null, 'engaged'],
  ['17:15', [16.3530, 48.2330], 160, null, null, 'routed', null, 6500],
  ['18:00', [16.3530, 48.2120], 180, 300, 120, 'routed'],
  ['18:30', [16.3530, 48.1990], 180, 300, 120, 'gone'],
]);
U('ott-wallachians', 'ot', 'Wallachians and Moldavians', 'Wallachians', 'cavalry', 'division', 6000, 'serban', [
  ['03:00', [16.3625, 48.2470], 330, 650, 40, 'formed', "Brought over the Danube; toward Heiligenstadt by the river (Kriegsjahr p. 152; forces.md 7.5, Wallachians and Moldavians merged). Şerban Cantacuzino sympathised with the Christians and is said to have kept out of the fight (en.wikipedia)."],
  ['15:15', [16.3625, 48.2470], 330, null, null, 'formed'],
  ['16:00', [16.3570, 48.2330], 180, 300, 120, 'moving', 'Off south through the camp, little engaged (sketch).'],
  ['16:45', [16.3480, 48.1990], 180, 300, 120, 'gone'],
]);
U('ott-centre-horse', 'ot', "The vizier's household and the sipahis of the Porte", 'Vizier', 'cavalry', 'division', 10000, 'kara-mustafa', [
  ['03:00', [16.3290, 48.2345], 330, 1000, 40, 'formed', "The centre, Gersthof-Währing-Weinhaus, before the camp, under Kara Mustafa himself, 'in einem rothen Palankin' (in a red palanquin: Camesina p. 125; A8)."],
  ['13:30', [16.3290, 48.2345], 330, null, null, 'moving', "The vizier 'wszystkie a wszystkie woyska na moie skrzydło prawe sprowadził' (brought every one of his troops against my right wing: Sobieski, letter IX; B12)."],
  ['14:30', [16.3195, 48.2290], 300, null, null, 'formed', 'Facing the Poles between Hernals and Gersthof (Kriegsjahr p. 256: the Turkish horse came on from Hernals on both banks of the Als; place a sketch).'],
  ['17:45', [16.3195, 48.2290], 300, null, null, 'engaged', 'About 20,000 Ottoman horse received the general charge here (Kriegsjahr p. 259; B15).'],
  ['18:05', [16.3260, 48.2170], 140, 800, 60, 'routed', null, 7000],
  ['18:30', [16.3330, 48.1990], 160, 400, 120, 'gone'],
]);
U('ott-centre-janissaries', 'ot', 'Janissaries of the centre and the Türkenschanze', 'Janissaries', 'infantry', 'division', 3000, null, [
  ['03:00', [16.3365, 48.2330], 340, 600, 30, 'formed', 'Janissaries under their Aga in the Türkenschanze and the lanes before Währing (forces.md 7.5).'],
  ['15:30', [16.3365, 48.2330], 340, null, null, 'engaged'],
  ['17:00', [16.3365, 48.2330], 340, null, null, 'engaged', 'The Türkenschanze stormed about 17:00 (Kriegsjahr p. 258; Camesina p. 132; B14).'],
  ['17:20', [16.3400, 48.2285], 160, 400, 40, 'routed', "Waldeck's battalions fall on their flank (Kriegsjahr p. 259).", 1800],
  ['18:00', [16.3420, 48.2130], 180, 300, 60, 'routed'],
  ['18:30', [16.3420, 48.1990], 180, 300, 60, 'gone'],
]);
U('ott-art-schanze', 'ot', 'Guns of the Türkenschanze, 6', 'Schanze guns', 'artillery', 'company', 150, null, [
  ['03:00', [16.3355, 48.2318], 340, 90, 30, 'formed', "A battery dug on the night of the 11th between Döbling and Weinhaus (Renner p. 434; A5): six metal guns (Saxon relation p. 4) or ten (Hammer)."],
  ['10:00', [16.3355, 48.2318], 340, null, null, 'engaged'],
  ['17:00', [16.3355, 48.2318], 340, null, null, 'destroyed', 'Taken, still firing too high (Saxon relation p. 4).'],
  ['17:30', [16.3355, 48.2318], 340, null, null, 'gone'],
]);
U('ott-art-field', 'ot', 'Ottoman field guns, 20', 'Field guns', 'artillery', 'battalion', 400, null, [
  ['03:00', [16.3310, 48.2250], 310, 300, 30, 'formed', 'In batteries before the camp, facing the woods, in the Währing-Hernals area; of about 60 field guns in all (pl.wikipedia; forces.md 7.5).'],
  ['13:30', [16.3310, 48.2250], 300, null, null, 'engaged'],
  ['17:50', [16.3310, 48.2250], 300, null, null, 'destroyed', "Taken in the charge: 'Działa wszystkie, Obóz wszystek … dostały się w ręce nasze' (all the guns, the whole camp … fell into our hands: Sobieski, letter IX). 117 guns were taken in all (Kriegsjahr p. 264)."],
  ['18:30', [16.3310, 48.2250], 300, null, null, 'gone'],
]);
U('ott-left-horse', 'ot', "Ibrahim of Buda's horse of the left", 'Ibrahim', 'cavalry', 'division', 8000, 'ibrahim', [
  ['03:00', [16.3150, 48.2250], 290, 800, 40, 'formed', "Ibrahim Pasha of Buda's horse and the Rumelians, from Hernals toward Dornbach against the Poles (Kriegsjahr p. 244; forces.md 7.5). At the council he had advised raising the siege (Cantemir § LXXII)."],
  ['13:15', [16.3150, 48.2250], 290, null, null, 'moving'],
  ['14:00', [16.3115, 48.2255], 290, null, null, 'formed'],
  ['15:00', [16.3125, 48.2255], 290, null, null, 'engaged', 'Throws back the Polish light horse and the probe (Kriegsjahr p. 256; B13).'],
  ['15:30', [16.3125, 48.2255], 290, null, null, 'formed'],
  ['17:45', [16.3125, 48.2255], 290, null, null, 'engaged', 'Broken at the general charge (B15).'],
  ['18:05', [16.3175, 48.2120], 140, 700, 60, 'routed', null, 6000],
  ['18:30', [16.3230, 48.1990], 160, 400, 120, 'gone'],
]);
U('ott-bosnia-anatolia', 'ot', 'Bosnians and Anatolians', 'Bosnians', 'cavalry', 'division', 8000, null, [
  ['03:00', [16.3085, 48.2135], 300, 800, 40, 'formed', 'Chidir of Bosnia (6,000) and Achmet of Anatolia (2,000), brought over the Danube (Kriegsjahr p. 242): the second line of the left, between Ottakring and Breitensee (forces.md 7.5; place a sketch).'],
  ['17:40', [16.3085, 48.2135], 300, null, null, 'formed'],
  ['17:50', [16.3060, 48.2150], 300, null, null, 'engaged'],
  ['18:15', [16.3100, 48.2030], 160, 600, 60, 'routed', null, 6500],
  ['18:40', [16.3130, 48.1990], 160, 400, 120, 'gone'],
]);
U('tatars', 'ot', 'Crimean Tatars (Murad Giray)', 'Tatars', 'cavalry', 'division', 15000, 'murad-giray', [
  ['03:00', [16.2860, 48.2105], 320, 1500, 100, 'formed', "The khan's Tatars on the far left, Breitensee and Hütteldorf (forces.md 7.5, two bodies merged). Sobieski: 'Tatarów prawie dotąd nie widać' (of the Tatars almost nothing is seen yet: letter VIII). They stayed largely out of the fight (Malden; pl.wikipedia)."],
  ['05:00', [16.2860, 48.2105], 320, null, null, 'moving', "Up onto the heights before the allied right: their task was to get round that wing (Kluczycki p. 63, his own reading); Dupont saw them the evening before 'haufenweise und ungeordnet' (in swarms, in no order) under the hills and woods (Kluczycki p. 62). Place a sketch."],
  ['07:00', [16.2790, 48.2170], 320, null, null, 'formed', "On the heights, as Jakub has it: the Polish right reached 'bis zu den Höhen, wo die Tataren standen' (to the heights where the Tatars stood: Jakub's diary, Kluczycki p. 70)."],
  ['12:40', [16.2790, 48.2170], 60, null, null, 'moving', "Down into the valley before the Polish right: 'ein tiefes Thal, in das die Türken und Tataren von dem rechten Flügel sich herabliessen' (a deep valley, into which the Turks and Tatars came down from the right wing: Jakub's diary, Kluczycki p. 70). Time and place a sketch."],
  ['13:00', [16.2860, 48.2220], 60, null, null, 'engaged', "Under the Polish guns: 'wobei wir sie aus unseren Kanonen beschossen' (and we fired on them with our cannon: Jakub's diary, Kluczycki p. 70). No charge followed."],
  ['13:40', [16.2860, 48.2220], 240, null, null, 'moving', 'Back up out of range (sketch). For the rest of the day they stood off: the Tatars stayed largely out of the fight (Malden; pl.wikipedia).'],
  ['14:10', [16.2790, 48.2170], 60, null, null, 'formed'],
  ['17:45', [16.2790, 48.2170], 60, null, null, 'moving', 'Off at the general charge (forces.md 7.5).'],
  ['18:30', [16.2900, 48.1990], 170, 600, 150, 'gone'],
]);

// ---- Print, carrying frontage and depth on, and checking each point lies in the view.
// A column turning into a line, or back, would swell through a great square between two points;
// so a column marches as a column and deploys in the last few minutes before the point where it
// stands in line (or forms column in the first few after leaving one): an extra point is put in.
const DEPLOY = 6;
const lines = [];
for (const u of units) {
  lines.push(`  - id: ${u.id}\n    side: ${u.side}\n    name: ${JSON.stringify(u.name)}\n    short: ${JSON.stringify(u.short)}\n    type: ${u.type}\n    echelon: ${u.echelon}${u.strength ? `\n    strength: ${u.strength}` : ''}${u.commander ? `\n    commander: ${u.commander}` : ''}\n    track:`);
  let fr = null, d = null;
  const pts = u.pts.map(([t, at, facing, f, dd, state, note, strength]) => { if (f != null) fr = f; if (dd != null) d = dd; return { m: minutes(t), at, facing, fr, d, state, note, strength }; });
  const all = [];
  pts.forEach((p, i) => {
    const q = pts[i - 1];
    if (q && (q.d > q.fr) !== (p.d > p.fr) && p.m - q.m > 2 * DEPLOY) {
      all.push(q.d > q.fr ? { ...q, m: p.m - DEPLOY, at: p.at, facing: p.facing, state: q.state === 'formed' ? 'moving' : q.state, note: null, strength: null }
        : { ...p, m: q.m + DEPLOY, at: q.at, facing: q.facing, state: q.state === 'formed' ? 'moving' : q.state, note: null, strength: null });
    }
    all.push(p);
  });
  // A unit 'formed' at one point and elsewhere at the next is on the move between them.
  all.forEach((p, i) => { const n = all[i + 1]; if (n && p.state === 'formed' && Math.hypot((n.at[0] - p.at[0]) * kx, (n.at[1] - p.at[1]) * ky) > 150) p.state = 'moving'; });
  let last = -1;
  for (const p of all) {
    if (p.m <= last) warn(`${u.id} ${hhmm(p.m)}: out of time order`);
    last = p.m;
    if (Math.abs(p.at[0] - view.center[0]) > half[0] || Math.abs(p.at[1] - view.center[1]) > half[1]) warn(`${u.id} ${hhmm(p.m)}: outside the view`);
    lines.push(`      - { t: "1683-09-12T${hhmm(p.m)}", at: [${p.at.map((v) => +v.toFixed(5)).join(', ')}], facing: ${p.facing}, frontage_m: ${p.fr}, depth_m: ${p.d}, state: ${p.state}${p.strength ? `, strength: ${p.strength}` : ''}${p.note ? `, note: ${JSON.stringify(p.note)}` : ''} }`);
  }
}
console.log(lines.join('\n'));
process.stderr.write(`${units.length} units\n`);
