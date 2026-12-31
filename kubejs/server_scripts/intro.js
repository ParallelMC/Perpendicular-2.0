// Opening sequence. Edit the tables at the top, run /reload, then /intro reset.
//
//   /intro build     build both caves and turn the intro on for this world. The sealed cutscene set goes
//                    below you; a normal copy of the cave is built around you, mouth to the south (+z),
//                    and where you stand is where players arrive after turning the PC on.
//   /intro reset     start over from the spawn point (wipes your team's quest progress)
//   /intro play      play the cutscene now
//   /intro shot <n>  preview one shot (numbers as in INTRO_SHOTS, starting at 1)
//   /intro skip      jump straight to waking up
//   /intro stop      stop the camera and cancel the timers
//   /intro leave     what turning the PC on runs
//   /intro on|off    turn the automatic intro on or off for this world

// ---- layout. Everything is relative to where /intro build was run.
// x and z are positions inside the box, y is height above the cave floor.
const INTRO_DEPTH = 12                              // cave floor this far below the builder's feet
const INTRO_BOX = { x0: -30, x1: 50, y0: -3, y1: 9, z0: -4, z1: 40 }
const INTRO_COPY = { A: 0, B: 14, C: 28, D: 42 }    // x of each cave copy. A is normal, B to D are corrupted
const INTRO_CORRUPTION = { A: 0, B: 0.1, C: 0.35, D: 0.8 }
const INTRO_LENGTH = 36
const INTRO_SPAWN_Z = 2.3
const INTRO_OUT_Z = 3.4                             // walking past here leaves the rift: it goes quiet and the chat starts
const INTRO_TRIGGER_Z = 10                          // walking past here starts the cutscene
const INTRO_ARRIVE_Z = 27                           // where along the real cave players arrive (where they fell)
const INTRO_HOLD = { x: -11.5, y: 0, z: 4.5 }       // the body waits here, in the dark, while the camera plays
const INTRO_BLACK = { x: -11.5, z: 9.5 }            // the camera's pitch black cell
const INTRO_WAKE = { x: -21.5, y: 0, z: 6.5 }       // sealed cave pocket

// how far the cave bends sideways at distance z
function introBend(z) { return 1.6 * Math.sin(z / 5) }

// ---- communicator chatter before the cutscene, and the hint after it
const INTRO_CHATTER = [
    'Hello? Can you hear us?',
    'Jess, I have a pulse, but no reply.',
    'Keep talking, Niall. The link is still settling.',
    'Are you all right? Say something if you can.',
    'Niall, their signal is drifting.',
    'I see it, Jess. Is everything okay over there?',
    'If you can hear us, try moving forward.'
]
const INTRO_CHATTER_FIRST = 60      // ticks
const INTRO_CHATTER_EVERY = 180
const INTRO_HINT = 'Turn on the PC'                     // subtitles are drawn large: keep it short
const INTRO_HINT_SMALL = 'Right click the Remnant'
const INTRO_HINT_EVERY = 160

// ---- the rift: fake nether portal blocks (display entities, so they never teleport or break) filling the cave.
// The player starts inside them and has to walk out.
const INTRO_PORTAL_Z = [2]                                // which block slices of the cave are portal
const INTRO_RIFT = { x: 0.5, y: 1.4, z: INTRO_SPAWN_Z }   // where its particles and sounds come from
// particles per burst, one burst every INTRO_RIFT_EVERY ticks. Lower these if it lags.
const INTRO_RIFT_EVERY = 2
const INTRO_RIFT_DENSITY = { swirl: 70, sparks: 30, body: 20, motes: 6 }

// ---- the camera follows ONE continuous path. Blinks pause it, so every shot picks up exactly where the last ended.
// time(ms), z along the cave, eye height, yaw (0 = along the path), pitch (+ down), roll, fov, head bob, side sway
const INTRO_PATH = [
    [0,     10,   1.62,   0,  0,  0, 70, 0.045, 1],
    [5000,  16,   1.62,   0,  0,  0, 70, 0.045, 1],
    [6400,  16,   1.62, -35,  0,  0, 70, 0.045, 1],    // look left
    [8400,  16,   1.62,  35,  0,  0, 70, 0.045, 1],    // look right
    [9600,  16,   1.62,   0,  0,  0, 70, 0.045, 1],
    [12600, 19,   1.62,   0,  0,  0, 70, 0.045, 1],
    [15600, 22,   1.62,   0,  0,  0, 70, 0.045, 1],
    [19100, 24,   1.62,   0,  0,  0, 80, 0.045, 4],    // unsteady
    [19600, 24,   1.62,   0,  0,  6, 82, 0.045, 4],
    [20600, 26,   1.62,   0, 35,  0, 85, 0.045, 1],    // look down
    [22100, 26,   1.62,   0, -5,  0, 88, 0.045, 1],
    [22800, 26.3, 1.05,   0, 20,  8, 88, 0, 0],        // knees give way
    [23100, 27,   0.55,   0, 15, 45, 86, 0, 0],
    [23400, 27.4, 0.20,   0,  5, 80, 85, 0, 0],        // hit the ground
    [23750, 27.4, 0.34,   0,  5, 80, 85, 0, 0],        // bounce
    [24100, 27.4, 0.22,   0,  5, 80, 85, 0, 0],
    [25400, 27.4, 0.22,   0,  5, 80, 85, 0, 0]
]
const INTRO_SAMPLE = 200    // ms between camera points. Smaller is smoother but more commands at the start
const INTRO_STEP = 1.2      // blocks per footstep

// smooth curve through column c of INTRO_PATH at time t: speed changes gradually and never overshoots a key
function introCurve(t, c) {
    let k = INTRO_PATH, i = 0
    while (i < k.length - 2 && t > k[i + 1][0]) i++
    let secant = j => (k[j + 1][c] - k[j][c]) / (k[j + 1][0] - k[j][0])
    let slope = j => {
        if (j === 0 || j === k.length - 1) return 0
        let a = secant(j - 1), b = secant(j)
        return a * b <= 0 ? 0 : 2 * a * b / (a + b)
    }
    let h = k[i + 1][0] - k[i][0], f = Math.max(0, Math.min(1, (t - k[i][0]) / h)), f2 = f * f, f3 = f2 * f
    return (2 * f3 - 3 * f2 + 1) * k[i][c] + (f3 - 2 * f2 + f) * h * slope(i) + (-2 * f3 + 3 * f2) * k[i + 1][c] + (f3 - f2) * h * slope(i + 1)
}
function introPose(copy, t) {
    let z = introCurve(t, 1), phase = z / INTRO_STEP * Math.PI
    let heading = -Math.atan2(introBend(z + 1) - introBend(z), 1) * 180 / Math.PI
    return {
        x: INTRO_COPY[copy] + 0.5 + introBend(z), y: introCurve(t, 2) + introCurve(t, 7) * Math.sin(2 * phase), z: z,
        yaw: heading + introCurve(t, 3), pitch: introCurve(t, 4), roll: introCurve(t, 5) + introCurve(t, 8) * Math.sin(phase), fov: introCurve(t, 6)
    }
}
// the stretch of the path from t0 to t1, seen in one of the cave copies. sounds: [ms into the shot, name]
function introSegment(copy, t0, t1, sounds) {
    let n = Math.max(1, Math.round((t1 - t0) / INTRO_SAMPLE)), step = (t1 - t0) / n
    let points = [], all = (sounds || []).slice()
    for (let i = 0; i <= n; i++) {
        points.push(introPose(copy, t0 + i * step))
        let walking = introCurve(t0 + i * step, 7) > 0.02
        if (i > 0 && walking && Math.floor(points[i].z / INTRO_STEP) > Math.floor(points[i - 1].z / INTRO_STEP)) all.push([i * step, 'minecraft:block.stone.step'])
    }
    // hold the last pose a moment so the path is complete before the next shot takes over
    points.push(points[n], points[n])
    return { ms: t1 - t0, hold: Math.round(2 * step), mode: 'hermite', points: points, sounds: all }
}
function introBlack(ms, sounds) {
    let p = { x: INTRO_BLACK.x, y: 1.62, z: INTRO_BLACK.z, yaw: 0, pitch: 0, roll: 0, fov: 70 }
    return { ms: ms, hold: 250, mode: 'linear', points: [p, p], sounds: (sounds || []).map(s => [0, s]) }
}

const INTRO_SHOTS = [
    introSegment('A', 0, 9600),
    introBlack(250),
    introSegment('A', 9600, 12600),
    introBlack(250),
    introSegment('B', 12600, 15600),
    introBlack(400, ['minecraft:ambient.cave']),
    introSegment('C', 15600, 19100),
    introBlack(200),
    introSegment('C', 19100, 19600),
    introBlack(200),
    introSegment('D', 19600, 25400, [[0, 'minecraft:entity.warden.heartbeat'], [2500, 'minecraft:entity.warden.heartbeat'], [3800, 'minecraft:entity.player.big_fall']]),
    introBlack(4000, ['minecraft:entity.warden.heartbeat'])
]

// The supplies as they were before arriving (a picture only, the box holds nothing), and the husk left after waking:
// same label, breaking up towards the bottom. Placing the husk and breaking it gives a plain Item Vault back.
const INTRO_VAULT = `minecraft:shulker_box[minecraft:custom_name='{"text":"Starter Vault","color":"gold","italic":false}',minecraft:lore=['{"text":"Miniaturized energy vault. Keyed to one traveler.","color":"dark_aqua","italic":false}','{"text":"16x Enchanted Golden Apple","color":"white","italic":false}','{"text":"1x Netherite Helmet","color":"white","italic":false}','{"text":"1x Netherite Chestplate","color":"white","italic":false}','{"text":"1x Netherite Leggings","color":"white","italic":false}','{"text":"1x Netherite Boots","color":"white","italic":false}','{"text":"1x Netherite Sword","color":"white","italic":false}','{"text":"1x Netherite Pickaxe","color":"white","italic":false}','{"text":"1x Netherite Axe","color":"white","italic":false}','{"text":"1x Netherite Shovel","color":"white","italic":false}','{"text":"1x Netherite Hoe","color":"white","italic":false}','{"text":"1x Elytra","color":"white","italic":false}','{"text":"Building blocks:","color":"yellow","italic":false}','{"text":"389,182,122x Stone, 2,147,483,647x Cobblestone, 516,912,189x Deepslate","color":"gray","italic":false}','{"text":"306,944,949x Oak Planks, 448,699,478x Spruce Planks, 244,357,877x Birch Planks","color":"gray","italic":false}','{"text":"480,704,103x Dark Oak Planks, 7,285,241x Cherry Planks, 440,714,165x Bamboo Planks","color":"gray","italic":false}','{"text":"918,122,217x Stone Bricks, 707,206,253x Mud Bricks, 764,432,001x Bricks","color":"gray","italic":false}','{"text":"278,943,853x Sandstone, 256,398,793x Red Sandstone, 682,821,686x Smooth Quartz","color":"gray","italic":false}','{"text":"239,832,484x Calcite, 11,875,257x Tuff, 319,468,992x Andesite","color":"gray","italic":false}','{"text":"325,316,952x Diorite, 876,004,196x Granite, 360,771,530x Basalt","color":"gray","italic":false}','{"text":"716,879,854x Blackstone, 153,418,205x Prismarine, 799,234,969x Purpur Block","color":"gray","italic":false}','{"text":"647,508,477x End Stone, 333,976,201x Glass, 24,817,471x Terracotta","color":"gray","italic":false}','{"text":"848,442,139x White Concrete, 237,599,734x Black Concrete, 648,242,476x White Wool","color":"gray","italic":false}'],minecraft:enchantment_glint_override=true,minecraft:max_stack_size=1]`
const INTRO_HUSK = `create:item_vault[minecraft:custom_name='{"text":"Starter Vault","color":"gold","italic":false}',minecraft:lore=['{"text":"","color":"dark_aqua","italic":false,"extra":[{"text":"Miniaturized energy vault. Keyed to one traveler.","obfuscated":false}]}','{"text":"","color":"white","italic":false,"extra":[{"text":"16x Enchanted G","obfuscated":false},{"text":"o","obfuscated":true},{"text":"lden Appl","obfuscated":false},{"text":"e","obfuscated":true}]}','{"text":"","color":"white","italic":false,"extra":[{"text":"1x N","obfuscated":false},{"text":"e","obfuscated":true},{"text":"t","obfuscated":false},{"text":"h","obfuscated":true,"color":"dark_green"},{"text":"erite Helmet","obfuscated":false}]}','{"text":"","color":"white","italic":false,"extra":[{"text":"1x Netherite Chestplate","obfuscated":false}]}','{"text":"","color":"white","italic":false,"extra":[{"text":"1x Ne","obfuscated":false},{"text":"%","obfuscated":true},{"text":"he","obfuscated":false},{"text":"?","obfuscated":true},{"text":"ite Leggin","obfuscated":false},{"text":"#","obfuscated":true},{"text":"s","obfuscated":false}]}','{"text":"","color":"white","italic":false,"extra":[{"text":"1x Netherite Boots","obfuscated":false}]}','{"text":"","color":"white","italic":false,"extra":[{"text":"1x Ne","obfuscated":false},{"text":"t","obfuscated":true,"color":"red"},{"text":"her","obfuscated":false},{"text":"i","obfuscated":true},{"text":"t","obfuscated":false},{"text":"@","obfuscated":true},{"text":" S","obfuscated":false},{"text":"w","obfuscated":true},{"text":"or","obfuscated":false},{"text":"@","obfuscated":true}]}','{"text":"","color":"white","italic":false,"extra":[{"text":"1x ","obfuscated":false},{"text":"N+","obfuscated":true},{"text":"t","obfuscated":false},{"text":"=","obfuscated":true},{"text":"erite P","obfuscated":false},{"text":"i","obfuscated":true},{"text":"cka","obfuscated":false},{"text":"x","obfuscated":true,"color":"dark_purple"},{"text":"e","obfuscated":false}]}','{"text":"","color":"white","italic":false,"extra":[{"text":"1x ","obfuscated":false},{"text":"@","obfuscated":true},{"text":"ether","obfuscated":false},{"text":"i","obfuscated":true,"color":"dark_purple"},{"text":"te Ax","obfuscated":false},{"text":"e","obfuscated":true}]}','{"text":"","color":"white","italic":false,"extra":[{"text":"1x ","obfuscated":false},{"text":"N","obfuscated":true},{"text":"e","obfuscated":false},{"text":"t","obfuscated":true},{"text":"he","obfuscated":false},{"text":"ri","obfuscated":true},{"text":"te ","obfuscated":false},{"text":"S","obfuscated":true,"color":"white"},{"text":"h","obfuscated":false},{"text":"ov","obfuscated":true},{"text":"el","obfuscated":false}]}','{"text":"","color":"white","italic":false,"extra":[{"text":"?","obfuscated":true},{"text":"x Nether","obfuscated":false},{"text":"i","obfuscated":true,"color":"white"},{"text":"t","obfuscated":true,"color":"dark_green"},{"text":"e H","obfuscated":false},{"text":"o","obfuscated":true},{"text":"e","obfuscated":false}]}','{"text":"","color":"white","italic":false,"extra":[{"text":"1","obfuscated":false},{"text":"x","obfuscated":true,"color":"white"},{"text":" ","obfuscated":false},{"text":"E","obfuscated":true,"color":"red"},{"text":"l","obfuscated":false},{"text":"y","obfuscated":true},{"text":"&","obfuscated":true,"color":"dark_green"},{"text":"r","obfuscated":true},{"text":"a","obfuscated":true,"color":"dark_green"}]}','{"text":"","color":"yellow","italic":false,"extra":[{"text":"Bui","obfuscated":false},{"text":"l","obfuscated":true,"color":"red"},{"text":"di","obfuscated":true},{"text":"n","obfuscated":false},{"text":"g","obfuscated":true,"color":"yellow"},{"text":" b","obfuscated":false},{"text":"l","obfuscated":true,"color":"dark_green"},{"text":"+","obfuscated":true,"color":"red"},{"text":"ck","obfuscated":false},{"text":"s:","obfuscated":true}]}','{"text":"","color":"gray","italic":false,"extra":[{"text":"=","obfuscated":true},{"text":"89","obfuscated":false},{"text":",","obfuscated":true},{"text":"%","obfuscated":true,"color":"dark_green"},{"text":"8","obfuscated":false},{"text":"2","obfuscated":true,"color":"gray"},{"text":",#","obfuscated":true},{"text":"2","obfuscated":false},{"text":"2","obfuscated":true},{"text":"@","obfuscated":true,"color":"gray"},{"text":" S","obfuscated":false},{"text":"t","obfuscated":true,"color":"red"},{"text":"?n","obfuscated":true},{"text":"e","obfuscated":false},{"text":"@","obfuscated":true},{"text":" 2,1","obfuscated":false},{"text":"4","obfuscated":true,"color":"gray"},{"text":"7,4","obfuscated":false},{"text":"8","obfuscated":true,"color":"dark_green"},{"text":"3","obfuscated":false},{"text":",","obfuscated":true,"color":"dark_green"},{"text":"6","obfuscated":true,"color":"red"},{"text":"4","obfuscated":false},{"text":"7","obfuscated":true},{"text":"x C","obfuscated":false},{"text":"&","obfuscated":true},{"text":"b","obfuscated":false},{"text":"&le","obfuscated":true},{"text":"s","obfuscated":false},{"text":"t","obfuscated":true,"color":"dark_green"},{"text":"o","obfuscated":true},{"text":"n","obfuscated":true,"color":"gray"},{"text":"e","obfuscated":false},{"text":",","obfuscated":true},{"text":" 5","obfuscated":false},{"text":"@6,","obfuscated":true},{"text":"9","obfuscated":false},{"text":"1","obfuscated":true,"color":"red"},{"text":"2,","obfuscated":false},{"text":"1","obfuscated":true,"color":"dark_green"},{"text":"89x","obfuscated":true},{"text":" ","obfuscated":false},{"text":"D","obfuscated":true},{"text":"eep","obfuscated":false},{"text":"s?","obfuscated":true},{"text":"ate","obfuscated":false}]}','{"text":"","color":"gray","italic":false,"extra":[{"text":"3","obfuscated":false},{"text":"%6","obfuscated":true},{"text":",","obfuscated":true,"color":"red"},{"text":"94","obfuscated":false},{"text":"4","obfuscated":true},{"text":",9","obfuscated":false},{"text":"49x","obfuscated":true},{"text":" ","obfuscated":false},{"text":"O","obfuscated":true},{"text":"a","obfuscated":false},{"text":"+","obfuscated":true},{"text":" ","obfuscated":false},{"text":"P","obfuscated":true},{"text":"#","obfuscated":true,"color":"gray"},{"text":"a","obfuscated":false},{"text":"n","obfuscated":true},{"text":"ks","obfuscated":true,"color":"red"},{"text":",","obfuscated":true,"color":"dark_green"},{"text":" ","obfuscated":false},{"text":"4","obfuscated":true,"color":"dark_purple"},{"text":"48,","obfuscated":true},{"text":"699","obfuscated":false},{"text":"#","obfuscated":true},{"text":"47","obfuscated":false},{"text":"@","obfuscated":true,"color":"red"},{"text":"x","obfuscated":true},{"text":" ","obfuscated":false},{"text":"%p","obfuscated":true},{"text":"r","obfuscated":false},{"text":"u","obfuscated":true,"color":"dark_green"},{"text":"#=","obfuscated":true,"color":"dark_purple"},{"text":" ","obfuscated":false},{"text":"%","obfuscated":true,"color":"dark_green"},{"text":"la@","obfuscated":true},{"text":"k","obfuscated":false},{"text":"s,","obfuscated":true},{"text":" 244,3","obfuscated":false},{"text":"5","obfuscated":true},{"text":"7,","obfuscated":false},{"text":"&","obfuscated":true},{"text":"77","obfuscated":false},{"text":"x","obfuscated":true},{"text":" ","obfuscated":false},{"text":"B","obfuscated":true},{"text":"*","obfuscated":true,"color":"dark_purple"},{"text":"r","obfuscated":false},{"text":"c","obfuscated":true,"color":"red"},{"text":"h ","obfuscated":false},{"text":"+","obfuscated":true},{"text":"l","obfuscated":false},{"text":"an","obfuscated":true},{"text":"k","obfuscated":false},{"text":"s","obfuscated":true,"color":"red"}]}','{"text":"","color":"gray","italic":false,"extra":[{"text":"4","obfuscated":true},{"text":"8","obfuscated":true,"color":"dark_green"},{"text":"0","obfuscated":false},{"text":",","obfuscated":true},{"text":"7","obfuscated":true,"color":"dark_purple"},{"text":"04,1","obfuscated":false},{"text":"$","obfuscated":true},{"text":"3x D","obfuscated":false},{"text":"+","obfuscated":true},{"text":"r","obfuscated":false},{"text":"%","obfuscated":true,"color":"dark_purple"},{"text":" ","obfuscated":false},{"text":"Oa@","obfuscated":true},{"text":" ","obfuscated":false},{"text":"*@","obfuscated":true,"color":"dark_green"},{"text":"@","obfuscated":true,"color":"gray"},{"text":"n","obfuscated":false},{"text":"k","obfuscated":true,"color":"dark_green"},{"text":"s, 7","obfuscated":false},{"text":",","obfuscated":true},{"text":"2","obfuscated":true,"color":"gray"},{"text":"8","obfuscated":false},{"text":"5","obfuscated":true,"color":"red"},{"text":",2","obfuscated":false},{"text":"%","obfuscated":true},{"text":"1","obfuscated":false},{"text":"@","obfuscated":true},{"text":" ","obfuscated":false},{"text":"C","obfuscated":true},{"text":"h","obfuscated":false},{"text":"e","obfuscated":true},{"text":"r","obfuscated":false},{"text":"r","obfuscated":true,"color":"gray"},{"text":"%","obfuscated":true},{"text":" ","obfuscated":false},{"text":"Pla","obfuscated":true},{"text":"n","obfuscated":false},{"text":"k","obfuscated":true},{"text":"s","obfuscated":false},{"text":",","obfuscated":true,"color":"dark_green"},{"text":" ","obfuscated":false},{"text":"44","obfuscated":true},{"text":"0","obfuscated":false},{"text":",","obfuscated":true,"color":"dark_green"},{"text":"7","obfuscated":false},{"text":"14","obfuscated":true},{"text":",","obfuscated":false},{"text":"1","obfuscated":true,"color":"gray"},{"text":"6","obfuscated":true},{"text":"5x ","obfuscated":false},{"text":"B++b","obfuscated":true},{"text":"=","obfuscated":true,"color":"dark_green"},{"text":"#","obfuscated":true,"color":"dark_purple"},{"text":" Plank","obfuscated":false},{"text":"s","obfuscated":true}]}','{"text":"","color":"gray","italic":false,"extra":[{"text":"9","obfuscated":true,"color":"dark_purple"},{"text":"1","obfuscated":true,"color":"gray"},{"text":"8","obfuscated":false},{"text":"+","obfuscated":true,"color":"gray"},{"text":"1","obfuscated":false},{"text":"2","obfuscated":true},{"text":"*","obfuscated":true,"color":"dark_purple"},{"text":",21","obfuscated":true},{"text":"7","obfuscated":false},{"text":"x","obfuscated":true,"color":"red"},{"text":" St","obfuscated":false},{"text":"o","obfuscated":true,"color":"dark_purple"},{"text":"n","obfuscated":true},{"text":"e Br","obfuscated":false},{"text":"i","obfuscated":true},{"text":"c","obfuscated":true,"color":"dark_green"},{"text":"ks,","obfuscated":true},{"text":" ","obfuscated":false},{"text":"7","obfuscated":true,"color":"red"},{"text":"*","obfuscated":true,"color":"dark_green"},{"text":"7","obfuscated":true},{"text":",","obfuscated":false},{"text":"@0","obfuscated":true,"color":"dark_green"},{"text":"6","obfuscated":true},{"text":",","obfuscated":true,"color":"gray"},{"text":"253","obfuscated":false},{"text":"x","obfuscated":true},{"text":" ","obfuscated":false},{"text":"M","obfuscated":true,"color":"dark_green"},{"text":"u","obfuscated":false},{"text":"+","obfuscated":true},{"text":" ","obfuscated":false},{"text":"B","obfuscated":true,"color":"gray"},{"text":"r","obfuscated":false},{"text":"&","obfuscated":true,"color":"gray"},{"text":"c","obfuscated":false},{"text":"k","obfuscated":true},{"text":"s","obfuscated":false},{"text":",","obfuscated":true,"color":"dark_purple"},{"text":" 7","obfuscated":false},{"text":"64","obfuscated":true},{"text":",","obfuscated":false},{"text":"4","obfuscated":true},{"text":"@2","obfuscated":true,"color":"gray"},{"text":",","obfuscated":true},{"text":"0","obfuscated":true,"color":"dark_green"},{"text":"*1","obfuscated":true},{"text":"x ","obfuscated":false},{"text":"B","obfuscated":true,"color":"gray"},{"text":"r","obfuscated":false},{"text":"&","obfuscated":true,"color":"gray"},{"text":"c","obfuscated":true},{"text":"ks","obfuscated":false}]}','{"text":"","color":"gray","italic":false,"extra":[{"text":"27","obfuscated":false},{"text":"#","obfuscated":true,"color":"dark_green"},{"text":"$","obfuscated":true,"color":"red"},{"text":"943","obfuscated":false},{"text":",","obfuscated":true,"color":"red"},{"text":"8","obfuscated":true},{"text":"5","obfuscated":false},{"text":"3","obfuscated":true},{"text":"x","obfuscated":true,"color":"dark_purple"},{"text":" Sa","obfuscated":false},{"text":"n","obfuscated":true},{"text":"#","obfuscated":true,"color":"dark_purple"},{"text":"s","obfuscated":false},{"text":"to","obfuscated":true},{"text":"ne, ","obfuscated":false},{"text":"@","obfuscated":true,"color":"dark_purple"},{"text":"5","obfuscated":true,"color":"red"},{"text":"6","obfuscated":false},{"text":"?","obfuscated":true},{"text":"3","obfuscated":false},{"text":"98,","obfuscated":true},{"text":"7","obfuscated":false},{"text":"93","obfuscated":true},{"text":"x","obfuscated":true,"color":"red"},{"text":" ","obfuscated":false},{"text":"$e","obfuscated":true},{"text":"+","obfuscated":true,"color":"gray"},{"text":" ","obfuscated":false},{"text":"S","obfuscated":true,"color":"red"},{"text":"a","obfuscated":true},{"text":"n","obfuscated":true,"color":"dark_purple"},{"text":"d","obfuscated":false},{"text":"s","obfuscated":true,"color":"gray"},{"text":"t","obfuscated":true,"color":"dark_green"},{"text":"on","obfuscated":false},{"text":"e","obfuscated":true,"color":"gray"},{"text":",","obfuscated":true,"color":"dark_green"},{"text":" ","obfuscated":false},{"text":"6","obfuscated":true},{"text":"8","obfuscated":true,"color":"gray"},{"text":"#","obfuscated":true,"color":"dark_purple"},{"text":",8","obfuscated":false},{"text":"2","obfuscated":true,"color":"dark_purple"},{"text":"1=68","obfuscated":true},{"text":"6","obfuscated":true,"color":"dark_purple"},{"text":"x","obfuscated":true,"color":"gray"},{"text":" S","obfuscated":false},{"text":"m","obfuscated":true},{"text":"oo","obfuscated":false},{"text":"t","obfuscated":true},{"text":"h","obfuscated":true,"color":"red"},{"text":" ","obfuscated":false},{"text":"Q","obfuscated":true},{"text":"ua","obfuscated":false},{"text":"rt","obfuscated":true},{"text":"z","obfuscated":false}]}','{"text":"","color":"gray","italic":false,"extra":[{"text":"2","obfuscated":true},{"text":"3","obfuscated":true,"color":"dark_purple"},{"text":"9","obfuscated":true,"color":"red"},{"text":"*","obfuscated":true},{"text":"8","obfuscated":true,"color":"red"},{"text":"32","obfuscated":false},{"text":",","obfuscated":true,"color":"dark_purple"},{"text":"%","obfuscated":true},{"text":"8","obfuscated":true,"color":"dark_purple"},{"text":"4?","obfuscated":true},{"text":" ","obfuscated":false},{"text":"Ca","obfuscated":true},{"text":"lc","obfuscated":true,"color":"dark_purple"},{"text":"i","obfuscated":false},{"text":"t&*","obfuscated":true},{"text":" 11,87","obfuscated":false},{"text":"5","obfuscated":true,"color":"gray"},{"text":",","obfuscated":true},{"text":"2","obfuscated":true,"color":"dark_purple"},{"text":"5","obfuscated":true},{"text":"7","obfuscated":true,"color":"red"},{"text":"x ","obfuscated":false},{"text":"T","obfuscated":true,"color":"dark_green"},{"text":"uf","obfuscated":false},{"text":"f","obfuscated":true},{"text":"$","obfuscated":true,"color":"gray"},{"text":" ","obfuscated":false},{"text":"319","obfuscated":true},{"text":",=","obfuscated":true,"color":"red"},{"text":"@","obfuscated":true,"color":"dark_green"},{"text":"=+","obfuscated":true},{"text":"9","obfuscated":true,"color":"dark_green"},{"text":"9$x","obfuscated":true},{"text":" ","obfuscated":false},{"text":"A","obfuscated":true,"color":"dark_green"},{"text":"nde","obfuscated":false},{"text":"s","obfuscated":true,"color":"dark_green"},{"text":"*","obfuscated":true,"color":"gray"},{"text":"t","obfuscated":true},{"text":"e","obfuscated":false}]}','{"text":"","color":"gray","italic":false,"extra":[{"text":"3","obfuscated":true},{"text":"2","obfuscated":true,"color":"dark_purple"},{"text":"5,","obfuscated":false},{"text":"3","obfuscated":true,"color":"gray"},{"text":"?","obfuscated":true},{"text":"6","obfuscated":true,"color":"gray"},{"text":"$","obfuscated":true},{"text":"9","obfuscated":false},{"text":"5?x","obfuscated":true},{"text":" Di","obfuscated":false},{"text":"o?","obfuscated":true},{"text":"i","obfuscated":true,"color":"dark_green"},{"text":"t","obfuscated":true,"color":"dark_purple"},{"text":"*","obfuscated":true},{"text":", ","obfuscated":false},{"text":"8","obfuscated":true,"color":"gray"},{"text":"7","obfuscated":false},{"text":"6","obfuscated":true,"color":"dark_green"},{"text":",","obfuscated":true,"color":"gray"},{"text":"#*&","obfuscated":true},{"text":",1","obfuscated":false},{"text":"9","obfuscated":true,"color":"red"},{"text":"#x","obfuscated":true},{"text":" ","obfuscated":false},{"text":"G","obfuscated":true},{"text":"r","obfuscated":false},{"text":"a","obfuscated":true,"color":"red"},{"text":"ni","obfuscated":true,"color":"dark_purple"},{"text":"t","obfuscated":false},{"text":"e","obfuscated":true,"color":"red"},{"text":", ","obfuscated":false},{"text":"3","obfuscated":true},{"text":"*","obfuscated":true,"color":"dark_purple"},{"text":"0,7","obfuscated":false},{"text":"7","obfuscated":true,"color":"red"},{"text":"1","obfuscated":true,"color":"dark_green"},{"text":"=","obfuscated":true,"color":"gray"},{"text":"5","obfuscated":false},{"text":"%","obfuscated":true},{"text":"0x","obfuscated":true,"color":"red"},{"text":" ","obfuscated":false},{"text":"B","obfuscated":true},{"text":"a","obfuscated":false},{"text":"s=","obfuscated":true},{"text":"$","obfuscated":true,"color":"gray"},{"text":"t","obfuscated":false}]}','{"text":"","color":"gray","italic":false,"extra":[{"text":"7","obfuscated":true,"color":"gray"},{"text":"#6","obfuscated":true},{"text":"$","obfuscated":true,"color":"red"},{"text":"+79#","obfuscated":true},{"text":"8","obfuscated":true,"color":"dark_purple"},{"text":"&4x","obfuscated":true},{"text":" ","obfuscated":false},{"text":"B*","obfuscated":true},{"text":"a","obfuscated":false},{"text":"cks","obfuscated":true,"color":"dark_green"},{"text":"to%e","obfuscated":true},{"text":",","obfuscated":true,"color":"dark_purple"},{"text":" ","obfuscated":false},{"text":"1$3,4","obfuscated":true},{"text":"1","obfuscated":true,"color":"dark_purple"},{"text":"8,","obfuscated":true},{"text":"*","obfuscated":true,"color":"dark_purple"},{"text":"05%","obfuscated":true},{"text":" ","obfuscated":false},{"text":"P","obfuscated":true,"color":"gray"},{"text":"r","obfuscated":false},{"text":"is","obfuscated":true},{"text":"m","obfuscated":true,"color":"gray"},{"text":"a","obfuscated":true,"color":"dark_green"},{"text":"r","obfuscated":true,"color":"red"},{"text":"=","obfuscated":true},{"text":"n","obfuscated":true,"color":"dark_green"},{"text":"e","obfuscated":false},{"text":"?","obfuscated":true,"color":"red"},{"text":" ","obfuscated":false},{"text":"7","obfuscated":true},{"text":"9","obfuscated":false},{"text":"9","obfuscated":true,"color":"red"},{"text":",","obfuscated":true},{"text":"?","obfuscated":true,"color":"red"},{"text":"?","obfuscated":true,"color":"dark_purple"},{"text":"%","obfuscated":true},{"text":",","obfuscated":true,"color":"gray"},{"text":"?","obfuscated":true},{"text":"6","obfuscated":true,"color":"dark_purple"},{"text":"9=","obfuscated":true},{"text":" P","obfuscated":false},{"text":"u%#","obfuscated":true},{"text":"u","obfuscated":false},{"text":"r","obfuscated":true},{"text":" ","obfuscated":false},{"text":"B","obfuscated":true,"color":"dark_green"},{"text":"l=","obfuscated":true},{"text":"c","obfuscated":true,"color":"dark_purple"},{"text":"k","obfuscated":false}]}','{"text":"","color":"gray","italic":false,"extra":[{"text":"64$,508","obfuscated":true},{"text":",","obfuscated":true,"color":"dark_purple"},{"text":"4","obfuscated":false},{"text":"7","obfuscated":true},{"text":"7","obfuscated":true,"color":"gray"},{"text":"x","obfuscated":true},{"text":" ","obfuscated":false},{"text":"En","obfuscated":true},{"text":"d","obfuscated":true,"color":"gray"},{"text":" ","obfuscated":false},{"text":"?to","obfuscated":true},{"text":"n","obfuscated":false},{"text":"e","obfuscated":true,"color":"dark_green"},{"text":",","obfuscated":true},{"text":" ","obfuscated":false},{"text":"3","obfuscated":true,"color":"red"},{"text":"3","obfuscated":false},{"text":"3","obfuscated":true,"color":"dark_purple"},{"text":",9","obfuscated":true},{"text":"7","obfuscated":true,"color":"dark_purple"},{"text":"6","obfuscated":true},{"text":"=","obfuscated":true,"color":"gray"},{"text":"20@x","obfuscated":true},{"text":" ","obfuscated":false},{"text":"G","obfuscated":true,"color":"gray"},{"text":"lass","obfuscated":true},{"text":",","obfuscated":true,"color":"dark_purple"},{"text":" ","obfuscated":false},{"text":"2","obfuscated":true},{"text":"$","obfuscated":true,"color":"dark_green"},{"text":",","obfuscated":true,"color":"red"},{"text":"8","obfuscated":true},{"text":"+","obfuscated":true,"color":"dark_purple"},{"text":"%$471","obfuscated":true},{"text":"x","obfuscated":true,"color":"dark_purple"},{"text":" ","obfuscated":false},{"text":"@","obfuscated":true},{"text":"e","obfuscated":true,"color":"dark_purple"},{"text":"r","obfuscated":false},{"text":"r","obfuscated":true},{"text":"a","obfuscated":true,"color":"red"},{"text":"=","obfuscated":true,"color":"dark_purple"},{"text":"o","obfuscated":true,"color":"gray"},{"text":"$","obfuscated":true},{"text":"t","obfuscated":true,"color":"dark_purple"},{"text":"#","obfuscated":true,"color":"gray"}]}','{"text":"","color":"gray","italic":false,"extra":[{"text":"8","obfuscated":true},{"text":"@","obfuscated":true,"color":"dark_purple"},{"text":"8","obfuscated":true},{"text":",","obfuscated":true,"color":"red"},{"text":"4","obfuscated":true},{"text":"4","obfuscated":true,"color":"gray"},{"text":"@,","obfuscated":true,"color":"dark_purple"},{"text":"=3","obfuscated":true},{"text":"9","obfuscated":true,"color":"red"},{"text":"x","obfuscated":true,"color":"gray"},{"text":" ","obfuscated":false},{"text":"W","obfuscated":true,"color":"gray"},{"text":"hi","obfuscated":true},{"text":"t","obfuscated":false},{"text":"e","obfuscated":true,"color":"gray"},{"text":" ","obfuscated":false},{"text":"?","obfuscated":true},{"text":"o","obfuscated":true,"color":"gray"},{"text":"n","obfuscated":true},{"text":"c","obfuscated":true,"color":"red"},{"text":"@","obfuscated":true,"color":"dark_green"},{"text":"e","obfuscated":true,"color":"gray"},{"text":"t","obfuscated":true,"color":"dark_purple"},{"text":"e#","obfuscated":true},{"text":" ","obfuscated":false},{"text":"2","obfuscated":true,"color":"red"},{"text":"3","obfuscated":true},{"text":"7","obfuscated":false},{"text":",","obfuscated":true,"color":"gray"},{"text":"5##,=3","obfuscated":true},{"text":"4","obfuscated":false},{"text":"x","obfuscated":true,"color":"red"},{"text":" ","obfuscated":false},{"text":"B","obfuscated":true,"color":"gray"},{"text":"l","obfuscated":true,"color":"dark_purple"},{"text":"a","obfuscated":true,"color":"dark_green"},{"text":"c","obfuscated":true},{"text":"$","obfuscated":true,"color":"dark_purple"},{"text":" ","obfuscated":false},{"text":"C","obfuscated":true},{"text":"o","obfuscated":true,"color":"dark_green"},{"text":"*","obfuscated":true},{"text":"c","obfuscated":false},{"text":"&","obfuscated":true,"color":"dark_purple"},{"text":"e","obfuscated":true},{"text":"t","obfuscated":true,"color":"dark_green"},{"text":"e","obfuscated":true},{"text":",","obfuscated":true,"color":"red"},{"text":" ","obfuscated":false},{"text":"6","obfuscated":true,"color":"red"},{"text":"4","obfuscated":true,"color":"dark_green"},{"text":"8","obfuscated":true,"color":"red"},{"text":",","obfuscated":true,"color":"gray"},{"text":"&","obfuscated":true},{"text":"42","obfuscated":true,"color":"red"},{"text":",","obfuscated":true},{"text":"476","obfuscated":true,"color":"gray"},{"text":"x","obfuscated":true},{"text":" ","obfuscated":false},{"text":"$","obfuscated":true},{"text":"h","obfuscated":true,"color":"gray"},{"text":"i","obfuscated":true,"color":"dark_green"},{"text":"&","obfuscated":true,"color":"dark_purple"},{"text":"?","obfuscated":true},{"text":" ","obfuscated":false},{"text":"%","obfuscated":true,"color":"gray"},{"text":"o","obfuscated":true,"color":"dark_purple"},{"text":"=l","obfuscated":true,"color":"gray"}]}']]`
// pie with the wrong label
const INTRO_APPLES = `farmersdelight:apple_pie_slice[minecraft:custom_name='{"text":"Enchanted Golden Apple","color":"light_purple","italic":false}'] 16`

const INTRO_GATE = '4BBACB2DACAC81C6'   // hidden quest that shows the PC-off page while complete

// ---- where things are in this world
function introBuilt(server) { return server.persistentData.getBoolean('introBuilt') }
function introOrigin(server) {
    let d = server.persistentData
    let x = d.getInt('introX'), y = d.getInt('introY'), z = d.getInt('introZ')
    return { x: x, y: y, z: z, ox: x - 10, oz: z - 18, floor: y - INTRO_DEPTH }
}
// position inside the box -> position in the world
function introWorld(server, p) {
    let o = introOrigin(server)
    return { x: o.ox + p.x, y: o.floor + p.y, z: o.oz + p.z, yaw: p.yaw || 0 }
}

// ---- camera
function introAs(server, name, command) {
    server.runCommandSilent('execute as ' + name + ' at ' + name + ' run ' + command)
}
function introNum(n) { return Number(n).toFixed(3) }   // whole numbers would be shifted by half a block
function introDefine(server, name, i) {
    let shot = INTRO_SHOTS[i], scene = 'intro' + (i + 1)
    introAs(server, name, 'cam-server remove ' + scene)
    introAs(server, name, 'cam-server create ' + scene)
    shot.points.forEach(p => {
        let w = introWorld(server, p)
        introAs(server, name, 'cam-server get ' + scene + ' add ' + [w.x, w.y, w.z, p.yaw, p.pitch, p.roll, p.fov].map(introNum).join(' '))
    })
    // every point gets the same share of time, so speed comes from the spacing of the points
    introAs(server, name, 'cam-server get ' + scene + ' distance_timing false')
    introAs(server, name, 'cam-server get ' + scene + ' duration ' + (shot.ms + shot.hold) + 'ms')
    introAs(server, name, 'cam-server get ' + scene + ' interpolation ' + shot.mode)
    introAs(server, name, 'cam-server get ' + scene + ' smooth_start false')
}
function introShot(server, name, i) {
    // scene name first, then the player
    server.runCommandSilent('cam-server start intro' + (i + 1) + ' ' + name)
}
function introSound(server, name, sound) {
    introAs(server, name, 'playsound ' + sound + ' master @s ~ ~ ~ 4 1')
}

// KubeJS's server.getPlayer reads a string as a UUID, so ask the player list for the name
function introFind(server, name) {
    return server.getPlayerList().getPlayerByName(name)
}

// run fn later, unless the sequence was stopped or restarted in the meantime
function introLater(server, name, run, ticks, fn) {
    server.scheduleInTicks(Math.max(1, ticks), () => {
        let p = introFind(server, name)
        if (p && p.persistentData.getInt('introRun') === run) fn(p)
    })
}
function introCancel(player) {
    let run = player.persistentData.getInt('introRun') + 1
    player.persistentData.putInt('introRun', run)
    return run
}
function introStage(player, stage) {
    if (stage !== undefined) player.persistentData.putString('introStage', stage)
    return player.persistentData.getString('introStage')
}
function introTp(server, name, at) {
    server.runCommandSilent('tp ' + name + ' ' + introNum(at.x) + ' ' + introNum(at.y) + ' ' + introNum(at.z) + ' ' + (at.yaw || 0) + ' 0')
}
function introRespawn(server, name, at) {
    server.runCommandSilent('spawnpoint ' + name + ' ' + Math.floor(at.x) + ' ' + Math.floor(at.y) + ' ' + Math.floor(at.z))
}

// ---- the rift
function introRiftAt(server) {
    return introWorld(server, { x: INTRO_COPY.A + INTRO_RIFT.x + introBend(INTRO_RIFT.z), y: INTRO_RIFT.y, z: INTRO_RIFT.z })
}
function introXyz(p) { return introNum(p.x) + ' ' + introNum(p.y) + ' ' + introNum(p.z) }
function introRiftSummon(server) {
    server.runCommandSilent('kill @e[type=minecraft:block_display,tag=intro_rift]')
    let cave = introCave()
    Object.keys(cave.air).map(k => cave.air[k]).filter(c => INTRO_PORTAL_Z.indexOf(c[2]) >= 0).forEach(c => {
        let at = introWorld(server, { x: INTRO_COPY.A + c[0], y: c[1], z: c[2] })
        server.runCommandSilent('summon minecraft:block_display ' + introXyz(at) + ' {Tags:["intro_rift"],block_state:{Name:"minecraft:nether_portal",Properties:{axis:"x"}},brightness:{block:15,sky:15}}')
    })
}
// hum, particles and the screen wobble, for as long as the player is inside
function introRiftLoop(server, name, run, beat) {
    introLater(server, name, run, INTRO_RIFT_EVERY, p => {
        let at = introXyz(introRiftAt(server))
        let n = INTRO_RIFT_DENSITY
        server.runCommandSilent('particle minecraft:portal ' + at + ' 0.7 1.0 0.7 0.6 ' + n.swirl + ' force ' + name)
        server.runCommandSilent('particle minecraft:reverse_portal ' + at + ' 0.6 0.9 0.6 0.04 ' + n.sparks + ' force ' + name)
        server.runCommandSilent('particle minecraft:witch ' + at + ' 0.8 1.1 0.8 0 ' + n.motes + ' force ' + name)
        introAs(server, name, 'particle minecraft:portal ~ ~1 ~ 0.3 0.7 0.3 0.8 ' + n.body + ' force @s')
        let ticks = beat * INTRO_RIFT_EVERY
        if (ticks % 60 === 0) {
            server.runCommandSilent('playsound minecraft:block.portal.ambient master ' + name + ' ' + at + ' 1 0.7')
            // keep the wobble going until they step out
            if (p.persistentData.getBoolean('introArrived')) server.runCommandSilent('effect give ' + name + ' minecraft:nausea 7 0 true')
        }
        introRiftLoop(server, name, run, beat + 1)
    })
}
// the moment of coming through, played once the player can see it
function introArrive(server, name) {
    let at = introXyz(introRiftAt(server))
    server.runCommandSilent('playsound minecraft:block.portal.travel master ' + name + ' ' + at + ' 0.6 1')
    server.runCommandSilent('particle minecraft:flash ' + at + ' 0 0 0 0 1 force ' + name)
    server.runCommandSilent('particle minecraft:end_rod ' + at + ' 0.3 0.6 0.2 0.25 60 force ' + name)
    server.runCommandSilent('effect give ' + name + ' minecraft:nausea 7 0 true')
}
// the player is at the start: run the rift and ask their game to say when it can see
function introAtRift(server, player) {
    let n = player.username
    let run = introCancel(player)
    introRiftLoop(server, n, run, 0)
    player.sendData('intro_wait', {})
}
function introWalkOut(server, player) {
    let n = player.username
    let run = introCancel(player)
    player.persistentData.putBoolean('introOut', true)
    server.runCommandSilent('effect clear ' + n + ' minecraft:nausea')
    server.runCommandSilent('playsound minecraft:block.beacon.deactivate master ' + n + ' ' + introXyz(introRiftAt(server)) + ' 1 0.8')
    introChatter(server, n, run, 0)
}

// ---- repeating messages
function introChatter(server, name, run, i) {
    introLater(server, name, run, i === 0 ? INTRO_CHATTER_FIRST : INTRO_CHATTER_EVERY, () => {
        let line = INTRO_CHATTER[i % INTRO_CHATTER.length]
        server.runCommandSilent('tellraw ' + name + ' ' + JSON.stringify(['', { text: '[Communicator] ', color: 'aqua' }, { text: line, color: 'white' }]))
        introSound(server, name, 'minecraft:block.note_block.bit')
        introChatter(server, name, run, i + 1)
    })
}
function introHint(server, name, run, delay) {
    introLater(server, name, run, delay, () => {
        server.runCommandSilent('title ' + name + ' times 10 100 20')
        server.runCommandSilent('title ' + name + ' subtitle ' + JSON.stringify({ text: INTRO_HINT, color: 'yellow' }))
        server.runCommandSilent('title ' + name + ' title ' + JSON.stringify({ text: '' }))
        server.runCommandSilent('title ' + name + ' actionbar ' + JSON.stringify({ text: INTRO_HINT_SMALL, color: 'gray' }))
        introHint(server, name, run, INTRO_HINT_EVERY)
    })
}

// ---- stages
function introStop(server, player) {
    introCancel(player)
    server.runCommandSilent('cam-server stop ' + player.username)
}

function introReset(server, player) {
    if (!introBuilt(server)) { player.tell('Run /intro build first.'); return }
    let n = player.username
    introStop(server, player)
    introStage(player, 'new')
    player.persistentData.putInt('mailTicks', 0)
    server.runCommandSilent('ftbquests locked true ' + n)
    server.runCommandSilent('ftbquests change_progress ' + n + ' reset 0000000000000001')
    server.runCommandSilent('effect clear ' + n)
    server.runCommandSilent('title ' + n + ' clear')
    server.runCommandSilent('gamemode adventure ' + n)
    let spawn = introWorld(server, { x: INTRO_COPY.A + 0.5 + introBend(INTRO_SPAWN_Z), y: 0, z: INTRO_SPAWN_Z })
    introTp(server, n, spawn)
    introRespawn(server, n, spawn)
    server.runCommandSilent('clear ' + n)
    server.runCommandSilent('give ' + n + ' prep:communicator')
    server.runCommandSilent('give ' + n + ' ' + INTRO_VAULT)
    player.persistentData.putBoolean('introOut', false)
    player.persistentData.putBoolean('introArrived', false)
    introAtRift(server, player)
}

function introPlay(server, player) {
    if (!introBuilt(server)) { player.tell('Run /intro build first.'); return }
    let n = player.username
    let run = introCancel(player)
    introStage(player, 'cutscene')
    introTp(server, n, introWorld(server, INTRO_HOLD))
    server.runCommandSilent('effect give ' + n + ' minecraft:invisibility infinite 0 true')
    INTRO_SHOTS.forEach((shot, i) => introDefine(server, n, i))
    let at = 10   // ticks, so the chunks around the body are there
    INTRO_SHOTS.forEach((shot, i) => {
        let ticks = Math.round(shot.ms / 50)
        introLater(server, n, run, at, () => introShot(server, n, i))
        shot.sounds.forEach(s => introLater(server, n, run, at + Math.round(s[0] / 50), () => introSound(server, n, s[1])))
        at += ticks
    })
    introLater(server, n, run, at, p => introWake(server, p))
}

function introWake(server, player) {
    if (!introBuilt(server)) { player.tell('Run /intro build first.'); return }
    let n = player.username
    let run = introCancel(player)
    introStage(player, 'woke')
    let wake = introWorld(server, INTRO_WAKE)
    introTp(server, n, wake)
    introRespawn(server, n, wake)
    server.runCommandSilent('effect clear ' + n)
    server.runCommandSilent('clear ' + n)
    server.runCommandSilent('give ' + n + ' ' + INTRO_HUSK)
    server.runCommandSilent('give ' + n + ' ftbquests:book[minecraft:custom_name=\'"Communicator Remnant"\',minecraft:lore=[\'"An empty shell."\',\'"The real thing is part of you now."\']]')
    player.give(Item.of('eccentrictome:tome', global.ECCENTRIC_TOME_DATA))
    server.runCommandSilent('give ' + n + ' ' + INTRO_APPLES)
    player.give(Item.of('netherman:azazel_guide_book'))
    server.runCommandSilent('ftbquests locked false ' + n)
    server.runCommandSilent('ftbquests change_progress ' + n + ' complete ' + INTRO_GATE)
    // keep the screen black until the room has loaded, then give the view back
    introLater(server, n, run, 10, () => server.runCommandSilent('cam-server stop ' + n))
    introHint(server, n, run, 40)
}

// The PC-off page stays up after "Turn on" to show the linking screen. It is hidden (gate reset)
// once the player closes the book, which only the client can tell us.
function introLinked(player) {
    player.persistentData.putBoolean('introLinked', true)
    player.sendData('intro_linked', {})
}

function introLeave(server, player) {
    introLinked(player)
    if (!introBuilt(server)) return
    let n = player.username
    introCancel(player)
    introStage(player, 'done')
    server.runCommandSilent('title ' + n + ' clear')
    let o = introOrigin(server)
    let safe = { x: o.x + 0.5, y: o.y, z: o.z + 0.5 }   // the same spot in the real cave
    introTp(server, n, safe)
    introRespawn(server, n, safe)
    server.runCommandSilent('gamemode survival ' + n)
}

// ---- building the set
function introRandom(seed) { return () => (seed = (seed * 16807) % 2147483647) / 2147483647 }

// one cave shape in local coordinates, shared by all copies: air cells and the rock around them
function introCave() {
    let random = introRandom(11)
    let air = {}
    for (let z = 0; z <= INTRO_LENGTH; z++) {
        let left = 2.6 + 0.6 * Math.sin(z * 0.7) + 0.5 * Math.sin(z * 0.31 + 2)
        let right = 2.6 + 0.6 * Math.sin(z * 0.53 + 4) + 0.5 * Math.sin(z * 0.37)
        let height = 4 + 0.8 * Math.sin(z * 0.43 + 1) + 0.5 * Math.sin(z * 0.9)
        let middle = Math.round(introBend(z))
        for (let dx = -6; dx <= 6; dx++) {
            let d = dx - middle
            if (Math.abs(d) > (d < 0 ? left : right)) continue
            let top = Math.floor(height - Math.max(0, Math.abs(d) - 1) * 0.9 + random() * 0.9)
            if (Math.abs(d) <= 1) top = Math.max(top, 3)      // keep the camera path clear
            top = Math.max(1, Math.min(top, 5))
            for (let y = 0; y <= top; y++) air[dx + ',' + y + ',' + z] = [dx, y, z, d]
        }
    }
    let rock = {}
    Object.keys(air).forEach(key => {
        let c = air[key]
        ;[[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]].forEach(s => {
            let x = c[0] + s[0], y = c[1] + s[1], z = c[2] + s[2]
            let k = x + ',' + y + ',' + z
            if (!air[k]) rock[k] = [x, y, z]
        })
    })
    return { air: air, rock: rock }
}

// fill/setblock with positions counted from (X, B, Z)
function introPen(server, X, B, Z) {
    let run = c => server.runCommandSilent(c)
    return {
        fill: (x0, y0, z0, x1, y1, z1, block) => run('fill ' + [X + x0, B + y0, Z + z0, X + x1, B + y1, Z + z1].join(' ') + ' ' + block),
        set: (x, y, z, block) => run('setblock ' + [X + x, B + y, Z + z].join(' ') + ' ' + block)
    }
}
// one fill per straight run of cells
function introRuns(pen, cells, cx, block) {
    let rows = {}
    cells.forEach(c => { let k = c[1] + ',' + c[2]; (rows[k] = rows[k] || []).push(c[0]) })
    Object.keys(rows).forEach(k => {
        let xs = rows[k].sort((a, b) => a - b), y = +k.split(',')[0], z = +k.split(',')[1]
        let start = xs[0]
        for (let i = 1; i <= xs.length; i++) {
            if (i === xs.length || xs[i] !== xs[i - 1] + 1) {
                pen.fill(cx + start, y, z, cx + xs[i - 1], y, z, block)
                start = xs[i]
            }
        }
    })
}
function introCarve(pen, cave, cx, corruption, open) {
    let look = introRandom(23)            // same rock and decoration every time
    let rot = introRandom(101)            // corruption
    let junk = ['netherrack', 'crying_obsidian', 'sculk', 'amethyst_block', 'purpur_block', 'magma_block', 'bone_block', 'dark_prismarine']
    let air = Object.keys(cave.air).map(k => cave.air[k])
    introRuns(pen, air, cx, 'air')
    // natural variety, then corruption
    Object.keys(cave.rock).map(k => cave.rock[k]).forEach(c => {
        let r = look(), block = null
        if (c[1] < 0) block = r < 0.2 ? 'gravel' : r < 0.35 ? 'coarse_dirt' : r < 0.5 ? 'tuff' : r < 0.58 ? 'mossy_cobblestone' : null
        else block = r < 0.14 ? 'andesite' : r < 0.26 ? 'tuff' : r < 0.32 ? 'cobblestone' : r < 0.36 ? 'mossy_cobblestone' : null
        if (rot() < corruption) block = junk[Math.floor(rot() * junk.length)]
        if (block && !(open && c[2] > INTRO_LENGTH)) pen.set(cx + c[0], c[1], c[2], block)
    })
    // stalactites, moss and mushrooms, away from the path
    air.forEach(c => {
        let r = look(), d = c[3], x = c[0], y = c[1], z = c[2]
        if (Math.abs(d) < 2) return
        if (y >= 2 && !cave.air[x + ',' + (y + 1) + ',' + z] && r < 0.12) pen.set(cx + x, y, z, 'pointed_dripstone[vertical_direction=down]')
        else if (y === 0 && r < 0.1) pen.set(cx + x, y, z, r < 0.07 ? 'moss_carpet' : 'brown_mushroom')
    })
    // invisible lights so the cave can be seen
    for (let z = 2; z <= INTRO_LENGTH; z += 4) pen.set(cx + Math.round(introBend(z)), 3, z, 'light[level=11]')
}

// the real cave: the same shape in ordinary rock, open at the far end
function introRealCave(server, cave) {
    let o = introOrigin(server)
    let pen = introPen(server, o.x - Math.round(introBend(INTRO_ARRIVE_Z)), o.y, o.z - INTRO_ARRIVE_Z)
    let shell = {}
    Object.keys(cave.air).forEach(key => {
        let c = cave.air[key]
        for (let dx = -2; dx <= 2; dx++) for (let dy = -2; dy <= 2; dy++) for (let dz = -2; dz <= 2; dz++) {
            let x = c[0] + dx, y = c[1] + dy, z = c[2] + dz, k = x + ',' + y + ',' + z
            if (Math.abs(dx) + Math.abs(dy) + Math.abs(dz) <= 3 && z <= INTRO_LENGTH && !cave.air[k]) shell[k] = [x, y, z]
        }
    })
    introRuns(pen, Object.keys(shell).map(k => shell[k]), 0, 'stone')
    introCarve(pen, cave, 0, 0, true)
}

function introBuild(server) {
    let o = introOrigin(server)
    let pen = introPen(server, o.ox, o.floor, o.oz)
    let fill = pen.fill, set = pen.set
    let box = INTRO_BOX

    // solid stone (in slices, fill has a size limit), then a bedrock shell
    for (let x = box.x0; x <= box.x1; x += 16) fill(x, box.y0, box.z0, Math.min(x + 15, box.x1), box.y1, box.z1, 'stone')
    fill(box.x0, box.y0, box.z0, box.x1, box.y0, box.z1, 'bedrock')
    fill(box.x0, box.y1, box.z0, box.x1, box.y1, box.z1, 'bedrock')
    fill(box.x0, box.y0, box.z0, box.x0, box.y1, box.z1, 'bedrock')
    fill(box.x1, box.y0, box.z0, box.x1, box.y1, box.z1, 'bedrock')
    fill(box.x0, box.y0, box.z0, box.x1, box.y1, box.z0, 'bedrock')
    fill(box.x0, box.y0, box.z1, box.x1, box.y1, box.z1, 'bedrock')

    let cave = introCave()
    Object.keys(INTRO_COPY).forEach(copy => introCarve(pen, cave, INTRO_COPY[copy], INTRO_CORRUPTION[copy], false))

    // dark pocket: the body's cell and the camera's cell
    fill(-15, -1, 2, -9, 3, 12, 'black_concrete')
    fill(-12, 0, 4, -12, 1, 4, 'air')
    fill(-12, 0, 9, -12, 1, 9, 'air')

    // wake pocket: a small closed cave, already a little corrupted
    let random = introRandom(5)
    let wx = Math.floor(INTRO_WAKE.x), wz = Math.floor(INTRO_WAKE.z)
    for (let dx = -5; dx <= 5; dx++) {
        for (let dz = -5; dz <= 5; dz++) {
            let dist = Math.sqrt(dx * dx + dz * dz)
            if (dist > 4.4) continue
            let top = Math.max(1, Math.floor(4.2 - dist * 0.6 + random() * 0.8))
            fill(wx + dx, 0, wz + dz, wx + dx, top, wz + dz, 'air')
            set(wx + dx, -1, wz + dz, random() < 0.2 ? 'sculk' : random() < 0.4 ? 'gravel' : 'tuff')
            set(wx + dx, top + 1, wz + dz, random() < 0.15 ? 'crying_obsidian' : random() < 0.4 ? 'andesite' : 'stone')
        }
    }
    set(wx, 3, wz, 'light[level=11]')


    introRealCave(server, cave)
    introRiftSummon(server)
}

ServerEvents.commandRegistry(event => {
    let Commands = event.commands
    let Arguments = event.arguments
    let sub = (name, fn) => Commands.literal(name).executes(ctx => {
        let player = ctx.source.player
        if (!player) return 0
        fn(ctx.source.server, player)
        return 1
    })
    event.register(Commands.literal('intro').requires(source => source.hasPermission(2))
        .then(sub('build', (server, player) => {
            let x = Math.floor(player.x), y = Math.floor(player.y), z = Math.floor(player.z)
            if (String(player.level.dimension) !== 'minecraft:overworld') { player.tell('Build the intro in the overworld.'); return }
            let lowest = y - INTRO_DEPTH + INTRO_BOX.y0
            if (lowest < -63) { player.tell('Not enough room below you. Stand at y ' + (y + (-63 - lowest)) + ' or higher and run it again.'); return }
            let data = server.persistentData
            data.putBoolean('introEnabled', true)
            data.putBoolean('introBuilt', false)
            data.putInt('introX', x)
            data.putInt('introY', y)
            data.putInt('introZ', z)
            let o = introOrigin(server)
            // covers the box below and the real cave around the builder
            let area = [o.ox + INTRO_BOX.x0, Math.min(o.oz + INTRO_BOX.z0, o.z - INTRO_ARRIVE_Z - 3), o.ox + INTRO_BOX.x1, Math.max(o.oz + INTRO_BOX.z1, o.z + INTRO_LENGTH)].join(' ')
            server.runCommandSilent('forceload add ' + area)
            server.scheduleInTicks(40, () => {
                introBuild(server)
                data.putBoolean('introBuilt', true)
                server.runCommandSilent('forceload remove ' + area)
                player.tell('Intro built: sealed set below you, real cave around you. /intro reset to run it.')
            })
            player.tell('Building the intro cave...')
        }))
        .then(sub('reset', introReset))
        .then(sub('play', introPlay))
        .then(sub('skip', introWake))
        .then(sub('stop', introStop))
        .then(sub('leave', introLeave))
        .then(sub('on', (server, player) => { server.persistentData.putBoolean('introEnabled', true); player.tell('Intro on.') }))
        .then(sub('off', (server, player) => { server.persistentData.putBoolean('introEnabled', false); player.tell('Intro off.') }))
        .then(Commands.literal('shot').then(Commands.argument('n', Arguments.INTEGER.create(event)).executes(ctx => {
            let player = ctx.source.player, server = ctx.source.server
            let i = Arguments.INTEGER.getResult(ctx, 'n') - 1
            if (!player || !introBuilt(server) || i < 0 || i >= INTRO_SHOTS.length) return 0
            introCancel(player)
            introDefine(server, player.username, i)
            introShot(server, player.username, i)
            return 1
        }))))
})

PlayerEvents.loggedIn(event => {
    let server = event.server, name = event.player.username
    // wait for the team data to be ready
    server.scheduleInTicks(40, () => {
        let player = introFind(server, name)
        if (!player) return
        if (player.persistentData.getBoolean('introLinked')) introLinked(player)   // quit with the book open
        if (!server.persistentData.getBoolean('introEnabled') || !introBuilt(server)) {
            // worlds without the intro still need the PC-off page once
            if (!player.persistentData.getBoolean('introGate')) {
                player.persistentData.putBoolean('introGate', true)
                server.runCommandSilent('ftbquests change_progress ' + name + ' complete ' + INTRO_GATE)
            }
            return
        }
        let stage = introStage(player)
        if (!stage) introReset(server, player)
        else if (stage === 'cutscene') introPlay(server, player)   // left in the middle of it
        else if (stage === 'new') {
            if (player.persistentData.getBoolean('introOut')) introChatter(server, name, introCancel(player), 0)
            else introAtRift(server, player)
        }
        else if (stage === 'woke') introHint(server, name, introCancel(player), 40)
    })
})

PlayerEvents.tick(event => {
    let player = event.player
    if (player.tickCount % 5 !== 0) return
    if (player.persistentData.getString('introStage') !== 'new') return
    let server = player.server
    if (!server.persistentData.getBoolean('introEnabled') || !introBuilt(server)) return
    let o = introOrigin(server)
    let x = player.x - o.ox, y = player.y - o.floor, z = player.z - o.oz
    if (x < INTRO_COPY.A - 6 || x > INTRO_COPY.A + 7 || y < -1 || y > 6 || z > INTRO_LENGTH) return
    if (z >= INTRO_OUT_Z && !player.persistentData.getBoolean('introOut')) introWalkOut(server, player)
    if (z < INTRO_TRIGGER_Z) return
    introPlay(server, player)
})

NetworkEvents.dataReceived('intro_ready', event => {
    let player = event.player, server = player.server
    let data = player.persistentData
    if (data.getString('introStage') !== 'new' || data.getBoolean('introOut') || data.getBoolean('introArrived')) return
    data.putBoolean('introArrived', true)
    introArrive(server, player.username)
})

NetworkEvents.dataReceived('intro_closed', event => {
    let player = event.player
    if (!player.persistentData.getBoolean('introLinked')) return
    player.persistentData.putBoolean('introLinked', false)
    player.server.runCommandSilent('ftbquests change_progress ' + player.username + ' reset ' + INTRO_GATE)
})

ServerEvents.recipes(event => {
    event.remove({ output: 'ftbquests:book' })
})
