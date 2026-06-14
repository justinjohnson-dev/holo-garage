import React, { useRef, useEffect, useState, useCallback } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

/* ============================================================
   CHOPPER // ANATOMY — LEGENDS EDITION
   Knucklehead · Panhead · Shovelhead | 27 parts
   Builder tributes: Indian Larry (Gasoline Alley, NYC)
                     Billy Lane (Choppers Inc, FL)
   Paint shop · X-ray mode · Exploded view · Engine start
   ============================================================ */

const ERAS = {
  knuckle: {
    label: "KNUCKLEHEAD",
    years: "1936 – 1947",
    accent: 0xffb347,
    accentCss: "#ffb347",
    spec: "61ci (1000cc) OHV V-TWIN · ~40 HP · 4-SPEED · 74ci FL FROM 1941",
    tagline: "The fist that saved Harley-Davidson",
    history:
      "Developed in the depths of the Great Depression, the 61-cubic-inch 'EL' was Harley's first production overhead-valve V-twin — about 40 horsepower when rivals made far less. Riders thought the bulbous rocker covers and their shaft nuts looked like the knuckles of a clenched fist, and the name stuck. It pioneered recirculating dry-sump oiling (earlier bikes literally dripped oil onto the road), and in 1937 a modified Knucklehead set a 136 mph world record at Daytona Beach. A 74-inch version arrived in 1941. Every chopper that followed traces its DNA here.",
  },
  pan: {
    label: "PANHEAD",
    years: "1948 – 1965",
    accent: 0x5ce1ff,
    accentCss: "#5ce1ff",
    spec: "61 & 74ci OHV V-TWIN · ~50–55 HP · ALUMINUM HEADS · HYDRAULIC LIFTERS",
    tagline: "The engine that rode through Easy Rider",
    history:
      "In 1948 Harley bolted brand-new aluminum cylinder heads onto the Knucklehead's bottom end. Aluminum sheds heat far better than iron, the messy external oil lines moved inside, and new hydraulic lifters adjusted the valves automatically — less wrenching, more riding. The stamped-steel covers sealing it all looked like upside-down roasting pans. 1948 was the only springer-fork year; the telescopic Hydra-Glide fork came in 1949, rear suspension made it the Duo-Glide in 1958, and push-button electric start created the Electra Glide in 1965 — the Pan's final year. This is the engine in Captain America, the star-spangled Easy Rider chopper — and it was Indian Larry's engine of choice.",
  },
  shovel: {
    label: "SHOVELHEAD",
    years: "1966 – 1984",
    accent: 0xff5cd0,
    accentCss: "#ff5cd0",
    spec: "74ci, THEN 80ci FROM 1978 · ~60–66 HP · 'CONE' ALTERNATOR FROM 1970",
    tagline: "The workhorse of the 1970s chopper boom",
    history:
      "Heavier touring bikes needed more muscle, so for 1966 Harley topped the Panhead bottom end with new aluminum heads derived from the Sportster — straighter ports, bigger valves, roughly 10% more power. Flip a rocker cover over and it looks like the back of a coal shovel. Early '66–'69 'generator Shovels' kept the old electrics; in 1970 a crankshaft-mounted alternator created the 'cone Shovel.' AMF owned Harley from 1969 to 1981 — quality wobbled, but this was the golden age of the chopper: long springers, ape hangers, and metalflake paint from every garage in America. The Evolution engine replaced it in 1984.",
  },
};

const BUILDERS = {
  legends: {
    label: "LEGENDS",
    sub: "Larry steel · Lane hubless",
    defaultPaint: "greaseMonkey",
    bio: "A holographic tribute build that blends the strongest readable signatures from both masters: Indian Larry's twisted steel and Grease Monkey attitude with Billy Lane's hollow hubless rear wheel and rim drive. It is the teaching bike for the garage tour — not a single historical motorcycle, but a greatest-hits machine built to make the parts unforgettable.",
  },
  stock: {
    label: "STOCK",
    sub: "Classic hardtail",
    defaultPaint: null,
    bio: null,
  },
  larry: {
    label: "INDIAN LARRY",
    sub: "Grease Monkey tribute",
    defaultPaint: "greaseMonkey",
    bio: "Lawrence 'Indian Larry' DeSmedt (1949–2004) built bikes at Gasoline Alley in Brooklyn and became the soul of old-school chopper culture on Biker Build-Off. This version now aims at Grease Monkey: compact old-school stance, Panhead attitude, spoked wheels, red/cream flake paint, black leather, exposed rear oil filter, jockey shift, and visible craft over hidden polish.",
  },
  lane: {
    label: "BILLY LANE",
    sub: "Psycho Billy Cadillac",
    defaultPaint: "cadillac",
    bio: "Billy Lane founded Choppers Inc in Florida — a degreed mechanical engineer who hammers sheet steel by hand like a 1940s metal shaper and builds show bikes out of swap-meet iron. This build is pointed at Psycho Billy Cadillac: long front end, hollow hubless rear wheel, red Cadillac-like bodywork, black and ivory scallops, tooled solo saddle, tall bars, and a show-bike stance with menace.",
  },
};

const BUILDER_NOTES = {
  legends: {
    frame:
      "This training build uses Indian Larry-style twisted square stock so the frame is not just structure — it is sculpture.",
    rearWheel:
      "Billy Lane's hubless idea is baked into this holo build: the tire spins around a bearing carrier with open space where the hub should be.",
    chain:
      "Because there is no hub, the final drive runs to a sprocket ring on the rim itself — the Billy Lane trick that makes the wheel feel impossible.",
    fender:
      "The ribbed rear fender nods to Billy Lane's hand-pounded sheet-metal work.",
    jockeyShift:
      "The hand shift keeps the old-school Larry/Lane posture: foot clutch, hand gear change, nothing modern hiding the mechanics.",
    oilTank:
      "The exposed rear oil filter is pure Indian Larry: useful, visible, and proud of the wrenching.",
  },
  larry: {
    frame:
      "This downtube began as solid 1.75-inch SQUARE steel bar. Larry's crew welded it to the bench, torched sections cherry-red, and twisted — alternating direction — until plain stock became sculpture. He built the famous Wild Child frame this way during a Biker Build-Off, facing off against… Billy Lane.",
    jockeyShift:
      "Larry ran jockey shifts on nearly everything. On Grease Monkey even the shifter was nickel-plated, topped with a white ball knob wearing a red spiral — reproduced here.",
    oilTank:
      "A Larry trademark hid back here: he mounted the oil FILTER behind the transmission, hanging out in the open near the rear tire, where mechanics could spin it off in seconds.",
  },
  lane: {
    rearWheel:
      "Psycho Billy Cadillac plants the bike on Billy Lane's hollow hubless rear look: tire and polished rim orbiting an empty center.",
    chain:
      "The drive runs to a sprocket ring at the rim because there is no normal hub to receive it.",
    fender:
      "The close rear fender keeps the fat tire framed like a hot rod body line. Lane's metalwork vocabulary is all hammers, curves, ribs, and nerve.",
    jockeyShift:
      "The hand-shift posture stays old-school, but the rest of this build leans show bike: tall controls, long fork, fat rear, and bright Cadillac attitude.",
  },
};

/* ================= GARAGE SCHOOL — guided mobile curriculum ================= */

const CHAPTERS = [
  {
    badge: "🦴",
    title: "MEET THE MACHINE",
    intro:
      "Five parts give a chopper its unmistakable silhouette. Learn the bones first — everything else hangs on them.",
    steps: [
      {
        part: "frame",
        t: "THE SKELETON",
        x: "Everything bolts to these welded steel tubes. No rear suspension — a rigid 'hardtail.' Cutting and raking this frame is literally what made a chopper a chopper.",
      },
      {
        part: "fork",
        t: "THE LONG FRONT END",
        x: "A springer fork: rigid rear legs, sprung front legs, springs out in the open. Builders stretched these way past stock for the raked-out chopper stance.",
      },
      {
        part: "handlebars",
        t: "APE HANGERS",
        x: "Fists at shoulder height. The right grip twists for throttle. Part rebellion, part genuinely relaxed arms on a long haul — some states wrote laws against them.",
      },
      {
        part: "tank",
        t: "THE PEANUT TANK",
        x: "Barely two gallons, and small on purpose: a tiny tank shows off the engine. It's also the builder's canvas — flames, flake, gold leaf, stars.",
      },
      {
        part: "seat",
        t: "THE SPRUNG SADDLE",
        x: "A solo seat on pogo springs. On a hardtail these springs are the ONLY cushion between your spine and every pothole in America.",
      },
      {
        quiz: {
          prompt: "TAP the part that makes this bike a 'hardtail.'",
          answer: "frame",
          hint: "It's the welded steel skeleton everything hangs on.",
        },
      },
    ],
  },
  {
    badge: "🔥",
    title: "THE BEATING HEART",
    intro:
      "Forty-five degrees of thunder. Meet the V-twin — and learn to tell all three legendary engines apart at a glance.",
    steps: [
      {
        part: "cylinders",
        t: "THE JUGS",
        x: "Two finned barrels at 45° — the V-twin. Gasoline explodes inside about 20 times a second at cruise; the fins ARE the cooling system. That 45° angle creates the famous uneven idle.",
      },
      {
        part: "crankcase",
        t: "THE BOTTOM END",
        x: "Heavy flywheels in here turn the pistons' punches into smooth spin. This same foundation carried Harley from 1936 into the 1980s.",
      },
      {
        part: "rockers",
        era: "knuckle",
        t: "1936 · KNUCKLEHEAD",
        x: "Covers like a clenched fist — see the row of knuckles? This is the engine that saved Harley in the Depression and set a 136 mph record at Daytona.",
      },
      {
        part: "rockers",
        era: "pan",
        t: "1948 · PANHEAD",
        x: "Now the covers are upside-down roasting pans. Aluminum heads, oil lines moved inside — way less leaking. This is the Easy Rider engine, and Indian Larry's favorite.",
      },
      {
        part: "rockers",
        era: "shovel",
        t: "1966 · SHOVELHEAD",
        x: "Long scooped covers like coal shovels. More muscle for heavy bikes — and the workhorse of the 1970s chopper boom.",
      },
      {
        part: "primary",
        t: "PRIMARY DRIVE",
        x: "First link in the power chain: a heavy chain inside this case carries spin from the engine to the clutch and gearbox.",
      },
      {
        part: "kicker",
        t: "THE KICKER",
        x: "No electric start until 1965 — you leap on this pedal until she fires. Mistime it and the lever kicks back into your shin. First-kick starts are a badge of honor.",
      },
      {
        quiz: {
          prompt: "TAP the part all three engines are NAMED after.",
          answer: "rockers",
          hint: "Look on top of the engine — fist, pan, or shovel.",
        },
      },
    ],
  },
  {
    badge: "⚡",
    title: "FIRE & FUEL",
    intro:
      "Follow a drop of gasoline from the tank to open pipes. No pumps, no computers — just gravity, brass, and spark.",
    steps: [
      {
        part: "tank",
        t: "START: THE TANK",
        x: "The journey begins here. Gravity feeds the gas downward — there is no fuel pump anywhere on this motorcycle.",
      },
      {
        part: "fuelLine",
        t: "THE PETCOCK",
        x: "The hand-turned fuel tap. 'Reserve' is your only fuel gauge: when the engine coughs, flip it and start hunting for a gas station.",
      },
      {
        part: "carb",
        t: "THE LUNGS",
        x: "The carburetor mixes air and gas mist at about 14.7 to 1 using brass floats and pure physics. Twisting the throttle literally opens a valve in here.",
      },
      {
        part: "timer",
        t: "THE SPARK CONDUCTOR",
        x: "Mechanical points decide the exact millisecond each plug fires — thousands of times a minute. Old-timers set it with a cigarette paper.",
      },
      {
        part: "generator",
        t: "THE POWER PLANT",
        x: "The engine spins this little generator and it makes all the electricity: spark, lights, horn. No spin, no power, no ride.",
      },
      {
        part: "battery",
        t: "BOTTLED LIGHTNING",
        x: "Stores the juice for that first spark. These bikes ran dim 6-volt systems for decades — 12 volts didn't arrive until 1965.",
      },
      {
        part: "exhaust",
        t: "THE EXIT",
        x: "Spent fire leaves through straight open drag pipes: maximum flow, maximum thunder. The roar you hear IS this part working.",
      },
      {
        quiz: {
          prompt: "TAP where air and gasoline get mixed.",
          answer: "carb",
          hint: "It hides behind the round chrome air cleaner on the right side.",
        },
      },
    ],
  },
  {
    badge: "🛞",
    title: "ROLLING IRON",
    intro:
      "Power means nothing until rubber meets road. The drivetrain, the wheels, and the bare-minimum bodywork.",
    steps: [
      {
        part: "chain",
        t: "FINAL DRIVE",
        x: "Every horsepower reaches the pavement through this roller chain. Swap sprocket sizes and you trade top speed for harder launches.",
      },
      {
        part: "rearWheel",
        t: "THE DRIVE WHEEL",
        x: "A fat 16-incher. All that fire in the cylinders ends as a palm-sized patch of rubber gripping the planet — and the drum brake hides in its hub.",
      },
      {
        part: "frontWheel",
        t: "THE SKINNY 21",
        x: "Tall and narrow: light, quick-steering, pure chopper silhouette. Plenty of builders deleted the front brake entirely. Gorgeous — and genuinely dangerous.",
      },
      {
        part: "fender",
        t: "THE BOBBED FENDER",
        x: "Cut down to the bare minimum. Postwar riders 'bobbed' heavy factory fenders for speed and attitude — the bobber was the chopper's direct ancestor.",
      },
      {
        part: "footPegs",
        t: "FORWARD CONTROLS",
        x: "Pegs stretched forward into the laid-back highway position. You steer with peg pressure as much as with the bars.",
      },
      {
        part: "headlight",
        t: "THE EYE",
        x: "A 6-volt sealed beam that glowed amber at idle and brightened with revs — the one light the law made every builder keep.",
      },
      {
        quiz: {
          prompt: "TAP the only brake many choppers had.",
          answer: "rearWheel",
          hint: "The drum hides inside the rear hub.",
        },
      },
    ],
  },
  {
    badge: "👑",
    title: "RIDE WITH THE LEGENDS",
    intro:
      "Two builders turned all this iron into art: Indian Larry and Billy Lane. Graduate by riding with them.",
    steps: [
      {
        part: "jockeyShift",
        t: "THE OUTLAW SHIFT",
        x: "Shift with your hand, clutch with your foot — the 'suicide clutch.' Backwards from a modern bike, and nothing said outlaw like reaching down for a gear at 70 mph.",
      },
      {
        builder: "larry",
        part: "frame",
        t: "INDIAN LARRY · TWISTED STEEL",
        x: "Brooklyn's Gasoline Alley. Larry's crew torched solid 1.75-inch square steel cherry-red and TWISTED it, alternating directions, until bar stock became sculpture.",
      },
      {
        part: "oilTank",
        t: "VISIBLE MECHANICS",
        x: "Grease Monkey energy is honest hardware: the rear-mounted oil filter hangs out in the open, useful and proud of the wrenching.",
      },
      {
        part: "jockeyShift",
        t: "GREASE MONKEY'S KNOB",
        x: "On Grease Monkey even the shifter was nickel-plated, topped with a white ball knob wearing a red spiral — reproduced right here.",
      },
      {
        builder: "lane",
        part: "rearWheel",
        t: "BILLY LANE · PSYCHO BILLY CADILLAC",
        x: "Choppers Inc, Florida. This build leans into Lane's Psycho Billy Cadillac look: long front end, hollow hubless rear wheel, red bodywork, black/ivory scallops, and a bike that feels part hot rod, part sculpture.",
      },
      {
        part: "fender",
        t: "HAND-POUNDED RIBS",
        x: "Lane shapes steel with hammers, dollies, and an English wheel — 1940s coachbuilding craft, applied to two wheels and swap-meet iron.",
      },
      {
        quiz: {
          prompt: "TAP Billy Lane's hollow hubless rear wheel.",
          answer: "rearWheel",
          hint: "Look for the rear tire with open space where a hub would normally be.",
        },
      },
      {
        builder: "stock",
        era: "pan",
        paint: "stars",
        part: "tank",
        t: "ONE LAST ICON",
        x: "The Captain America Panhead from Easy Rider (1969) — the most famous chopper ever filmed. Stars on the tank, Panhead underneath. The tank is always the canvas.",
      },
      {
        builder: "larry",
        paint: "greaseMonkey",
        run: true,
        t: "GRADUATION DAY",
        x: "Feel it: the 45° V-twin's uneven potato-potato idle — two close hits, a gap, forever. You now know all 27 parts, three engines, and two legends. Class dismissed.",
      },
    ],
  },
];

const PART_ORDER = [
  "rockers",
  "cylinders",
  "crankcase",
  "carb",
  "fuelLine",
  "exhaust",
  "generator",
  "timer",
  "tank",
  "oilTank",
  "battery",
  "frame",
  "fork",
  "handlebars",
  "headlight",
  "taillight",
  "seat",
  "jockeyShift",
  "primary",
  "kicker",
  "footPegs",
  "chain",
  "frontWheel",
  "rearWheel",
  "fender",
  "sissyBar",
  "kickstand",
];

const PART_INFO = {
  rockers: {
    name: "Rocker Covers",
    aka: "The engine's 'face' — and the source of every nickname",
    what: "Metal lids sealing the rocker arms — small levers on top of the engine that open and close the valves thousands of times a minute, letting fuel mixture in and burnt exhaust out.",
    why: "Without them, hot oil sprays everywhere and airborne grit grinds the valvetrain to death — the first 1936 engines ran exposed valve gear and oiled the rider's pants until Harley enclosed it. Their shape is how riders identify these three engines at a glance.",
    eraText: {
      knuckle:
        "On this Knucklehead, the covers are bulbous castings with big domed shaft nuts in a row — clench your fist and look at the back of your hand. Spot the knuckles and you've identified 1936–47 iron.",
      pan: "On this Panhead, each cover is one smooth piece of stamped sheet steel — riders said it looked like a roasting pan flipped upside down. It sealed the new internal oil lines that cured the Knuckle's leaks.",
      shovel:
        "On this Shovelhead, the covers are long and scooped with a raised spine — flip one over and it's the back of a coal shovel. See the shovel and you're looking at 1966–84.",
    },
  },
  cylinders: {
    name: "Cylinders",
    aka: '"The jugs" — where the explosions happen',
    what: "Two finned iron barrels set 45° apart — the classic Harley V-twin. Inside each, a piston is driven down by a controlled gasoline explosion roughly 20 times a second at cruising speed.",
    why: "This is the heart: every bit of the bike's speed begins as fire in these barrels. The fins aren't decoration — there's no radiator, so they catch passing wind to shed heat. The 45° angle with both pistons on one crankpin creates the uneven, syncopated 'potato-potato' idle every Harley is known for.",
  },
  crankcase: {
    name: "Crankcase",
    aka: "The bottom end",
    what: "The heavy aluminum housing under the cylinders. Inside, the crankshaft and two large flywheels convert the pistons' up-and-down punches into smooth rotation.",
    why: "Pistons only know how to punch; wheels need spin. The crank is the translator, and the flywheels store momentum so the engine pulls smoothly instead of lurching between explosions. This same basic bottom end carried from Knuckle to Pan to early Shovel — three decades on one foundation.",
  },
  carb: {
    name: "Carburetor & Air Cleaner",
    aka: "The engine's lungs and throat",
    what: "The carburetor mixes air with a fine mist of gasoline — roughly 14.7 parts air to 1 part fuel — and feeds the cylinders. The round chrome cover is the air cleaner, a filter stripping dust from incoming air.",
    why: "Liquid gasoline barely burns; it needs air in ratio. Twisting the throttle literally opens a valve inside this part — more mixture, bigger explosions, more speed. No sensors, no computer: brass floats, jets, and physics. Period bikes ran Linkert carbs; builders like Larry loved the louder S&S replacements.",
  },
  fuelLine: {
    name: "Petcock & Fuel Line",
    aka: "The fuel tap",
    what: "A small hand-turned valve under the tank with a hose to the carburetor. Gravity does all the work — there is no fuel pump on these bikes.",
    why: "It's the engine's on/off tap for gasoline. You shut it off when parked, and the 'reserve' position unlocks the last pint of fuel — your only warning before walking, since these bikes have no gas gauge.",
  },
  exhaust: {
    name: "Exhaust Pipes",
    aka: '"Drag pipes" — the voice of the bike',
    what: "Steel tubes carrying scorching burnt gases away from the cylinders and out behind the rider.",
    why: "Spent gas must leave fast so fresh mixture can rush in. Chopper builders ditched factory mufflers for straight, open pipes — maximum flow, maximum thunder. The roar you hear IS this part working, and they turn blue-gold near the heads from the heat.",
  },
  generator: {
    name: "Generator",
    aka: "The bike's tiny power plant",
    what: "A gear-driven electrical generator slung low in front of the engine. As the engine spins it, it makes electricity to fire the spark plugs, light the lights, and recharge the battery.",
    why: "A motorcycle is its own power grid — no engine spin, no electricity, no spark, no ride. Everything electrical flows from this little cylinder.",
    eraText: {
      knuckle:
        "This Knucklehead runs a 6-volt DC generator — adequate for one headlight and a horn, and famously dim at idle. Riders learned to rev at stoplights to keep the lights bright.",
      pan: "Still a 6-volt generator for most of the Pan years — the jump to 12 volts only came in 1965, so the new Electra Glide's electric starter had the juice to crank.",
      shovel:
        "Early '66–'69 Shovels kept the generator ('generator Shovels'). In 1970 Harley moved to an alternator inside a cone-shaped right-side cover — the 'cone Shovel.' Collectors argue about which is cooler to this day.",
    },
  },
  timer: {
    name: "Ignition Timer",
    aka: 'The "circuit breaker" — the spark conductor',
    what: "A small distributor-like unit with mechanical breaker points, driven by the engine. It decides the exact instant each spark plug fires — thousands of times a minute.",
    why: "An explosion at the wrong millisecond wastes power or hammers the engine apart. This part keeps the fire in step with the pistons. Old-timers set timing with a cigarette paper between the points — electronic ignition didn't reach Big Twins until 1978.",
  },
  tank: {
    name: "Fuel Tank",
    aka: 'The "peanut" tank — and the builder\'s canvas',
    what: "Holds the gasoline — often only about 2 gallons on a chopper — and gravity-feeds it to the carburetor through the petcock below.",
    why: "No fuel, no fire, no ride. Builders swapped big factory 'fatbob' tanks for tiny peanut and Mustang tanks because a small tank shows off the engine — on a chopper, the motor is the art. And the tank is where the PAINT lives: flames, flake, gold leaf, stars. Try the paint shop on this one.",
  },
  oilTank: {
    name: "Oil Tank",
    aka: 'The "horseshoe" tank',
    what: "A separate canister under the seat holding the engine's oil. A pump pulls it out, forces it through every bearing in the hot engine, and returns it here to cool — a 'dry sump' system.",
    why: "Metal spinning on metal at highway speed destroys itself in seconds without oil. Keeping the oil OUTSIDE the engine lets it shed heat and keeps the engine compact. The 1936 Knucklehead pioneered this recirculating system — before it, Harleys simply burned or dripped their oil away.",
  },
  battery: {
    name: "Battery",
    aka: "The bottled lightning",
    what: "A lead-acid battery tucked under the seat. It stores the generator's electricity and supplies spark and lights when the engine is off or idling slow.",
    why: "Without it you couldn't fire the first spark. These bikes ran 6-volt systems for decades; Harley switched to 12 volts in 1965 because the new electric starter needed real cranking power. Hard-core builders deleted it entirely and ran tiny magnetos instead.",
  },
  frame: {
    name: "Frame",
    aka: 'The "hardtail" — the bike\'s skeleton',
    what: "Welded steel tubes that everything else bolts to. This is a rigid 'hardtail': there is no rear suspension — the rear axle mounts solid to the frame.",
    why: "It holds engine, steering, and wheels in alignment under brutal forces. 'Chopping' meant cutting brackets and excess off this frame and raking the neck for the stretched stance — the frame IS what makes a chopper a chopper. Factory bikes got rear suspension in 1958; builders kept choosing rigid frames for the clean line. The price: your spine is the suspension.",
  },
  fork: {
    name: "Springer Front End",
    aka: "The long front fork",
    what: "Two pairs of legs connecting the steering neck to the front wheel. The rear pair is rigid; the front pair pivots on rocker links against exposed springs up top, soaking up bumps.",
    why: "It lets you steer while keeping the front tire pressed to the road. Harley used springers through 1948; the telescopic Hydra-Glide replaced them in 1949. Chopper builders brought springers back and stretched them feet 'over stock' — Indian Larry even built twisted-steel springers.",
  },
  handlebars: {
    name: "Handlebars",
    aka: '"Ape hangers"',
    what: "Tall bars that put your fists near shoulder height. The right grip twists for throttle; the levers work the front brake and (on later bikes) the clutch.",
    why: "Your only direct command over where 600 pounds of steel goes. Apes came out of the 1950s–60s custom scene — part style, part a genuinely relaxed arm position on long hauls. Several states passed laws limiting their height.",
  },
  headlight: {
    name: "Headlight",
    aka: "The eye",
    what: "A single chrome bucket lamp on the front end — a sealed-beam unit, 6-volt on the early bikes.",
    why: "How you see at night, and how cars see YOU. Choppers stripped everything not legally required; the headlight survived because it had to. On 6 volts it glowed amber at idle and brightened with revs.",
  },
  taillight: {
    name: "Taillight",
    aka: "The red eye",
    what: "A small red lamp on the rear fender, brightening when the brake is applied. Carries the license plate on most builds.",
    why: "The only thing telling a driver behind you that you exist and that you're slowing. Builders made jewelry of these — vintage 'beehive' and cat-eye lights are prized chopper details.",
  },
  seat: {
    name: "Solo Saddle",
    aka: "The sprung seat",
    what: "A single rider's saddle on two coil 'pogo' springs, often over a third spring hidden in the frame's seat post.",
    why: "A hardtail has zero rear suspension — these springs are the ONLY cushion between your spine and every pothole in America. The great builders treated leather as art: Larry's seats were hand-tooled by master Paul Cox in the same Brooklyn shop.",
  },
  jockeyShift: {
    name: "Jockey Shift & Suicide Clutch",
    aka: "The outlaw way to change gears",
    what: "A hand lever rising from the transmission to shift gears, paired with a left-foot rocker pedal working the clutch — hand shifts, foot clutches, opposite of a modern bike.",
    why: "The clutch connects and disconnects engine from wheel so you can stop without stalling; the shifter picks the gear. Riders called the foot pedal a 'suicide clutch' when it lost its return spring — at a red light on a hill, with a foot on the clutch and a hand on the shifter, balance got interesting.",
    eraText: {
      knuckle:
        "On a Knucklehead this was simply how the factory built it: hand shift through a tank gate, foot clutch. Every 1930s–40s rider shifted this way.",
      pan: "Harley offered foot shift with a hand clutch from 1952 and most riders converted — but police kept hand-shift Pans so officers could work the radio while clutching with a foot.",
      shovel:
        "By the Shovel era foot shift was standard — so chopper builders ripped it out and converted BACK to jockey shift on purpose. Nothing said outlaw like reaching down for a gear at 70 mph.",
    },
  },
  primary: {
    name: "Primary Drive",
    aka: "The first link in the power chain",
    what: "Inside this left-side case, a heavy chain carries the engine's spin from the crankshaft to the clutch and transmission.",
    why: "Engine and gearbox are separate units on these old Harleys; this 'primary' chain bridges them. The multi-plate clutch lives inside — every clutch squeeze cuts the power flow right here. Open chain-and-sprocket primaries on choppers looked incredible and ate pant legs.",
  },
  kicker: {
    name: "Transmission & Kickstarter",
    aka: 'The 4-speed and the "kicker"',
    what: "The gearbox holds four gear ratios — low for pulling away, high for cruising. The curved pedal is the kickstarter: leap on it to spin the engine by leg power until it fires.",
    why: "An engine only makes good power in a narrow RPM band; gears keep it there from 0 to 100 mph. Until the 1965 Electra Glide, leg power was the ONLY starter. Mistime it and the engine 'kicks back' — snapping the lever into your shin. Starting a cold Knuckle first-kick remains a badge of honor.",
  },
  footPegs: {
    name: "Foot Pegs & Controls",
    aka: "Forward controls",
    what: "Pegs where your boots ride, moved forward on a chopper so your legs stretch out. The right side carries the rear-brake pedal; the left, the clutch or shift linkage.",
    why: "Your third and fourth contact points — you steer a motorcycle as much with peg pressure as with the bars. Stretching them forward created the laid-back 'highway' position choppers made famous.",
  },
  chain: {
    name: "Final Drive Chain",
    aka: "The last link to the road",
    what: "A roller chain from a small sprocket on the transmission to a large sprocket at the rear wheel.",
    why: "Every horsepower arrives at the pavement through this chain. The sprocket size ratio is your gearing — swap sprockets to trade top speed for harder launches. It needs oil and adjustment; a thrown chain at speed could lock the rear wheel.",
  },
  frontWheel: {
    name: "Front Wheel",
    aka: 'The skinny 21"',
    what: "A tall, narrow spoked wheel — typically 21 inches with a thin ribbed tire. It steers the bike and carries the front brake drum, when builders kept one.",
    why: "Tall and skinny means light, quick steering and the unmistakable chopper silhouette. The laced spokes share load like a suspension bridge. Plenty of 1960s builders deleted the front brake entirely for clean looks — gorgeous, and genuinely dangerous, since the front does most of a bike's stopping.",
  },
  rearWheel: {
    name: "Rear Wheel",
    aka: "The drive wheel",
    what: "A wider 16-inch wheel with fat rubber. The chain spins it; its contact patch grips the road and pushes the bike forward. The drum brake lives in its hub, worked by the right foot pedal.",
    why: "All that fire in the cylinders ends as friction here — a patch of rubber the size of your palm is the only thing touching the planet. On front-brakeless choppers, this was the ONLY brake on the machine.",
  },
  fender: {
    name: "Rear Fender",
    aka: 'The "bobbed" fender',
    what: "A curved steel skin hugging the top of the rear tire, cut down to the bare minimum.",
    why: "It blocks the rooster-tail of water and gravel the tire flings up. Postwar riders 'bobbed' the heavy factory fenders for speed and attitude — the bobber was the chopper's direct ancestor, and this cut fender is its signature move.",
  },
  sissyBar: {
    name: "Sissy Bar",
    aka: "The tall backrest",
    what: "A tall steel hoop rising behind the seat.",
    why: "Backrest for a passenger, tie-down for a bedroll, and a canvas for chrome artistry. The name was a 1960s jab — supposedly only a 'sissy' needed something to lean on. It became one of the proudest chopper signatures anyway.",
  },
  kickstand: {
    name: "Kickstand",
    aka: 'The "jiffy stand"',
    what: "A spring-loaded steel leg on the left side, shown folded here, that swings down to lean the parked bike.",
    why: "Six hundred pounds of iron has to lean on something. Harley's side stand earned the 'jiffy' name for snapping down fast — and generations have learned the hard way what happens when you forget it before pulling away.",
  },
};

/* ================= PAINT SHOP (procedural canvas textures) ================= */

function canvasTex(w, h, draw) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  draw(c.getContext("2d"), w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

function prepTex(t, repeatX = 1, repeatY = 1) {
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = THREE.RepeatWrapping;
  t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(repeatX, repeatY);
  t.anisotropy = 8;
  return t;
}

function texConcrete() {
  return prepTex(
    canvasTex(1024, 1024, (x, w, h) => {
      x.fillStyle = "#20242b";
      x.fillRect(0, 0, w, h);
      for (let i = 0; i < 14000; i++) {
        const v = 36 + Math.random() * 76;
        x.fillStyle = `rgba(${v},${v + 2},${v + 8},${0.03 + Math.random() * 0.12})`;
        x.fillRect(Math.random() * w, Math.random() * h, 1 + Math.random() * 2, 1 + Math.random() * 2);
      }
      for (let i = 0; i < 34; i++) {
        x.strokeStyle = `rgba(5,8,12,${0.12 + Math.random() * 0.18})`;
        x.lineWidth = 1 + Math.random() * 2;
        x.beginPath();
        const y = Math.random() * h;
        x.moveTo(Math.random() * w * 0.15, y);
        for (let j = 0; j < 5; j++) {
          x.lineTo((j / 4) * w, y + (Math.random() - 0.5) * 50);
        }
        x.stroke();
      }
      x.fillStyle = "rgba(0,0,0,0.18)";
      for (let i = 0; i < 26; i++) {
        x.beginPath();
        x.ellipse(
          Math.random() * w,
          Math.random() * h,
          18 + Math.random() * 60,
          8 + Math.random() * 24,
          Math.random() * Math.PI,
          0,
          Math.PI * 2,
        );
        x.fill();
      }
    }),
    4,
    4,
  );
}

function texWallPanels() {
  return prepTex(
    canvasTex(1024, 512, (x, w, h) => {
      const g = x.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, "#18212d");
      g.addColorStop(1, "#0d121a");
      x.fillStyle = g;
      x.fillRect(0, 0, w, h);
      for (let i = 0; i < 9; i++) {
        const px = (i / 9) * w;
        x.fillStyle = i % 2 ? "rgba(255,255,255,0.025)" : "rgba(0,0,0,0.18)";
        x.fillRect(px, 0, w / 9, h);
        x.strokeStyle = "rgba(125,150,180,0.16)";
        x.lineWidth = 2;
        x.beginPath();
        x.moveTo(px, 0);
        x.lineTo(px, h);
        x.stroke();
      }
      for (let i = 0; i < 900; i++) {
        const v = 45 + Math.random() * 80;
        x.fillStyle = `rgba(${v},${v + 6},${v + 12},${Math.random() * 0.08})`;
        x.fillRect(Math.random() * w, Math.random() * h, 1, 1);
      }
    }),
    2,
    1,
  );
}

function texLiftDeck() {
  return prepTex(
    canvasTex(512, 512, (x, w, h) => {
      x.fillStyle = "#2a3038";
      x.fillRect(0, 0, w, h);
      x.strokeStyle = "rgba(255,255,255,0.18)";
      x.lineWidth = 2;
      for (let y = -w; y < h + w; y += 28) {
        x.beginPath();
        x.moveTo(0, y);
        x.lineTo(w, y + w);
        x.stroke();
      }
      x.strokeStyle = "rgba(0,0,0,0.3)";
      x.lineWidth = 1;
      for (let y = -w + 14; y < h + w; y += 28) {
        x.beginPath();
        x.moveTo(0, y);
        x.lineTo(w, y + w);
        x.stroke();
      }
    }),
    2,
    1,
  );
}

function texFlames() {
  return canvasTex(1024, 512, (x, w, h) => {
    const g = x.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, "#f4e9cd");
    g.addColorStop(1, "#e8d8b0");
    x.fillStyle = g;
    x.fillRect(0, 0, w, h);
    const lick = (y0, len, hgt, colors) => {
      colors.forEach(([col, s], li) => {
        x.beginPath();
        x.moveTo(0, y0 - hgt * s);
        for (let i = 0; i <= 4; i++) {
          const px = (len * s * (i + 1)) / 5;
          const wob = (i % 2 ? -1 : 1) * hgt * 0.55 * s * (1 - i / 5);
          x.quadraticCurveTo(
            px - len * s * 0.12,
            y0 + wob,
            px,
            y0 + (i === 4 ? 0 : wob * 0.4),
          );
        }
        for (let i = 4; i >= 0; i--) {
          const px = (len * s * (i + 1)) / 5;
          const wob = (i % 2 ? 1 : -1) * hgt * 0.55 * s * (1 - i / 5);
          x.quadraticCurveTo(
            px - len * s * 0.1,
            y0 + wob,
            i === 0 ? 0 : px - len * s * 0.2,
            i === 0 ? y0 + hgt * s : y0 + wob * 0.5,
          );
        }
        x.closePath();
        x.fillStyle = col;
        x.fill();
        if (li === 0) {
          x.strokeStyle = "#c9a227";
          x.lineWidth = 5;
          x.stroke();
        }
      });
    };
    const cols = [
      ["#b3121d", 1],
      ["#ff6d00", 0.74],
      ["#ffd23f", 0.48],
    ];
    lick(h * 0.22, w * 0.62, h * 0.16, cols);
    lick(h * 0.52, w * 0.74, h * 0.18, cols);
    lick(h * 0.8, w * 0.58, h * 0.15, cols);
    // gold pinstripe border
    x.strokeStyle = "#c9a227";
    x.lineWidth = 6;
    x.strokeRect(8, 8, w - 16, h - 16);
  });
}

function texSteel() {
  return canvasTex(1024, 512, (x, w, h) => {
    x.fillStyle = "#b4bac4";
    x.fillRect(0, 0, w, h);
    for (let i = 0; i < 1600; i++) {
      const y = Math.random() * h;
      x.strokeStyle = `rgba(${Math.random() > 0.5 ? "255,255,255" : "40,46,56"},${Math.random() * 0.08})`;
      x.lineWidth = 1;
      x.beginPath();
      x.moveTo(0, y);
      x.lineTo(w, y + (Math.random() - 0.5) * 6);
      x.stroke();
    }
    // hand-hammered dings
    for (let i = 0; i < 90; i++) {
      const px = Math.random() * w,
        py = Math.random() * h,
        r = 8 + Math.random() * 16;
      const rg = x.createRadialGradient(px, py, 0, px, py, r);
      rg.addColorStop(0, "rgba(255,255,255,0.10)");
      rg.addColorStop(0.6, "rgba(60,66,78,0.10)");
      rg.addColorStop(1, "rgba(0,0,0,0)");
      x.fillStyle = rg;
      x.beginPath();
      x.arc(px, py, r, 0, 7);
      x.fill();
    }
    // copper scallop panel
    x.fillStyle = "#b06a3f";
    x.beginPath();
    x.moveTo(0, h);
    x.lineTo(0, h * 0.62);
    for (let i = 0; i <= 6; i++)
      x.quadraticCurveTo(
        (w * (i + 0.5)) / 7,
        h * 0.5,
        (w * (i + 1)) / 7,
        h * 0.66,
      );
    x.lineTo(w, h);
    x.closePath();
    x.fill();
    x.strokeStyle = "#7c4424";
    x.lineWidth = 4;
    x.stroke();
    for (let i = 0; i < 22; i++) {
      x.fillStyle = "#e8c49a";
      x.beginPath();
      x.arc((i + 0.5) * (w / 22), h * 0.86, 4, 0, 7);
      x.fill();
    }
  });
}

function texStars() {
  return canvasTex(1024, 512, (x, w, h) => {
    const bands = 7;
    for (let i = 0; i < bands; i++) {
      x.fillStyle = i % 2 ? "#f4f4f0" : "#c0162c";
      x.fillRect(0, (h * i) / bands, w, h / bands + 1);
    }
    x.fillStyle = "#1d3f8f";
    x.fillRect(0, 0, w * 0.38, h);
    const star = (cx, cy, r) => {
      x.beginPath();
      for (let i = 0; i < 10; i++) {
        const a = (Math.PI / 5) * i - Math.PI / 2;
        const rr = i % 2 ? r * 0.42 : r;
        x[i ? "lineTo" : "moveTo"](
          cx + Math.cos(a) * rr,
          cy + Math.sin(a) * rr,
        );
      }
      x.closePath();
      x.fillStyle = "#fff";
      x.fill();
    };
    for (let r = 0; r < 5; r++)
      for (let c = 0; c < 4; c++)
        star(
          w * 0.05 + c * w * 0.09 + (r % 2 ? w * 0.045 : 0),
          h * 0.1 + r * h * 0.2,
          16,
        );
  });
}

function texFlake() {
  return canvasTex(1024, 512, (x, w, h) => {
    const g = x.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, "#5a1bb0");
    g.addColorStop(1, "#360c73");
    x.fillStyle = g;
    x.fillRect(0, 0, w, h);
    for (let i = 0; i < 6000; i++) {
      const a = Math.random();
      x.fillStyle =
        a > 0.96 ? `rgba(255,210,255,${a})` : `rgba(255,255,255,${a * 0.35})`;
      x.fillRect(Math.random() * w, Math.random() * h, 1.4, 1.4);
    }
    // white scallops with gold outline
    x.fillStyle = "#f2f0ea";
    x.beginPath();
    x.moveTo(0, 0);
    for (let i = 0; i < 4; i++) {
      x.lineTo(w * (0.12 + i * 0.25), 0);
      x.quadraticCurveTo(w * (0.06 + i * 0.25), h * 0.3, w * (i * 0.25), 0);
    }
    x.closePath();
    x.fill();
    x.strokeStyle = "#c9a227";
    x.lineWidth = 5;
    x.stroke();
  });
}

function texGreaseMonkey() {
  return canvasTex(1024, 512, (x, w, h) => {
    const g = x.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, "#f4ecd6");
    g.addColorStop(1, "#d9c59e");
    x.fillStyle = g;
    x.fillRect(0, 0, w, h);
    for (let i = 0; i < 2200; i++) {
      x.fillStyle = `rgba(255,255,255,${Math.random() * 0.18})`;
      x.fillRect(Math.random() * w, Math.random() * h, 1.2, 1.2);
    }
    const panel = (y, hgt, flip = 1) => {
      x.beginPath();
      x.moveTo(0, y);
      for (let i = 0; i <= 5; i++) {
        const px = (i / 5) * w * 0.95;
        const py = y + Math.sin(i * 1.4) * hgt * 0.2 * flip;
        x.quadraticCurveTo(px - w * 0.06, y - hgt * flip, px, py);
      }
      x.lineTo(w, y + hgt * 0.62 * flip);
      x.quadraticCurveTo(w * 0.62, y + hgt * 1.05 * flip, 0, y + hgt * 0.72 * flip);
      x.closePath();
      x.fillStyle = "#9f101c";
      x.fill();
      x.strokeStyle = "#f3d46b";
      x.lineWidth = 7;
      x.stroke();
      x.strokeStyle = "#5f0810";
      x.lineWidth = 3;
      x.stroke();
    };
    panel(h * 0.36, h * 0.2, 1);
    panel(h * 0.72, h * 0.16, -1);
    x.font = "700 58px Rajdhani, Arial, sans-serif";
    x.textAlign = "center";
    x.fillStyle = "#c9982a";
    x.strokeStyle = "#3b080c";
    x.lineWidth = 5;
    x.strokeText("GREASE MONKEY", w * 0.52, h * 0.54);
    x.fillText("GREASE MONKEY", w * 0.52, h * 0.54);
  });
}

function texCadillac() {
  return canvasTex(1024, 512, (x, w, h) => {
    const g = x.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, "#110d0d");
    g.addColorStop(0.48, "#2a1517");
    g.addColorStop(1, "#f3e9c9");
    x.fillStyle = g;
    x.fillRect(0, 0, w, h);
    for (let i = 0; i < 2600; i++) {
      const a = Math.random();
      x.fillStyle = a > 0.96 ? `rgba(255,220,180,${a})` : `rgba(255,255,255,${a * 0.18})`;
      x.fillRect(Math.random() * w, Math.random() * h, 1.4, 1.4);
    }
    x.fillStyle = "#f4ead0";
    x.beginPath();
    x.moveTo(0, h * 0.18);
    for (let i = 0; i < 6; i++) {
      const x0 = (i / 6) * w;
      const x1 = ((i + 1) / 6) * w;
      x.quadraticCurveTo((x0 + x1) / 2, h * 0.58, x1, h * 0.18);
    }
    x.lineTo(w, 0);
    x.lineTo(0, 0);
    x.closePath();
    x.fill();
    x.strokeStyle = "#9d1520";
    x.lineWidth = 9;
    x.stroke();
    x.strokeStyle = "#d2a23a";
    x.lineWidth = 3;
    x.stroke();
    x.fillStyle = "#a61322";
    x.fillRect(0, h * 0.74, w, h * 0.26);
    x.strokeStyle = "#f1d27a";
    x.lineWidth = 5;
    x.beginPath();
    x.moveTo(0, h * 0.74);
    x.lineTo(w, h * 0.74);
    x.stroke();
  });
}

function texLeather() {
  return canvasTex(256, 256, (x, w, h) => {
    x.fillStyle = "#33200f";
    x.fillRect(0, 0, w, h);
    for (let i = 0; i < 2600; i++) {
      x.fillStyle = `rgba(${Math.random() > 0.5 ? "10,5,2" : "90,60,30"},${Math.random() * 0.25})`;
      x.fillRect(Math.random() * w, Math.random() * h, 2, 2);
    }
    x.setLineDash([4, 5]);
    x.strokeStyle = "#caa66b";
    x.lineWidth = 2;
    x.beginPath();
    x.moveTo(0, h * 0.25);
    x.lineTo(w, h * 0.25);
    x.stroke();
    x.beginPath();
    x.moveTo(0, h * 0.75);
    x.lineTo(w, h * 0.75);
    x.stroke();
  });
}

function texSpiral() {
  return canvasTex(128, 128, (x, w, h) => {
    x.fillStyle = "#f2ede2";
    x.fillRect(0, 0, w, h);
    x.strokeStyle = "#c0162c";
    x.lineWidth = 9;
    x.beginPath();
    for (let a = 0; a < Math.PI * 6; a += 0.1) {
      const r = 4 + a * 3.2;
      const px = w / 2 + Math.cos(a) * r,
        py = h / 2 + Math.sin(a) * r;
      a === 0 ? x.moveTo(px, py) : x.lineTo(px, py);
    }
    x.stroke();
  });
}

const PAINTS = {
  greaseMonkey: {
    label: "GREASE MONKEY",
    sw: "#a01622",
    build: () => ({
      tankMap: texGreaseMonkey(),
      body: 0x0f1115,
      framePaint: 0x141519,
    }),
  },
  cadillac: {
    label: "PSYCHO BILLY",
    sw: "#8f1720",
    build: () => ({
      tankMap: texCadillac(),
      body: 0xa81725,
      framePaint: 0x8c121d,
    }),
  },
  wildChild: {
    label: "WILD CHILD FLAMES",
    sw: "#d8222a",
    build: () => ({
      tankMap: texFlames(),
      body: 0xa01622,
      framePaint: 0x141519,
    }),
  },
  moneyShot: {
    label: "MONEY SHOT STEEL",
    sw: "#9aa2ad",
    build: () => ({
      tankMap: texSteel(),
      body: 0x474e58,
      framePaint: 0x23272d,
    }),
  },
  stars: {
    label: "CAPTAIN AMERICA",
    sw: "#21459e",
    build: () => ({
      tankMap: texStars(),
      body: 0xb91c2b,
      framePaint: 0x16284f,
    }),
  },
  flake: {
    label: "'70s METALFLAKE",
    sw: "#6e22c7",
    build: () => ({
      tankMap: texFlake(),
      body: 0x4a1796,
      framePaint: 0x191024,
    }),
  },
};

const ERA_LOOKS = {
  knuckle: {
    frontX: 1.28,
    frontY: 0.52,
    frontR: 0.43,
    frontTube: 0.055,
    neckX: 0.46,
    neckY: 1.18,
    backboneY: 0.97,
    barStyle: "buckhorn",
    barTopY: 1.48,
    barPullX: 0.18,
    tankPos: [0.12, 1.13, 0],
    tankScale: [1.45, 0.72, 0.86],
    seatPos: [-0.42, 1.02, 0],
    seatScale: [1.12, 0.3, 0.92],
    sissyY: 1.1,
    fenderRadius: 0.51,
    fenderArc: 0.58,
  },
  pan: {
    frontX: 1.72,
    frontY: 0.515,
    frontR: 0.46,
    frontTube: 0.05,
    neckX: 0.57,
    neckY: 1.27,
    backboneY: 1.02,
    barStyle: "ape",
    barTopY: 1.9,
    barPullX: 0.1,
    tankPos: [0.13, 1.19, 0],
    tankScale: [1.86, 0.8, 0.94],
    seatPos: [-0.43, 1.08, 0],
    seatScale: [1.26, 0.32, 1],
    sissyY: 1.55,
    fenderRadius: 0.55,
    fenderArc: 0.7,
  },
  shovel: {
    frontX: 1.92,
    frontY: 0.5,
    frontR: 0.48,
    frontTube: 0.046,
    neckX: 0.62,
    neckY: 1.31,
    backboneY: 1.04,
    barStyle: "ape",
    barTopY: 1.78,
    barPullX: 0.06,
    tankPos: [0.18, 1.2, 0],
    tankScale: [1.65, 0.74, 0.9],
    seatPos: [-0.42, 1.08, 0],
    seatScale: [1.42, 0.3, 1.08],
    sissyY: 1.72,
    fenderRadius: 0.58,
    fenderArc: 0.78,
  },
};

const BUILDER_LOOKS = {
  legends: {
    barStyle: "buckhorn",
    barTopY: 1.62,
    barPullX: 0.12,
    frontX: 1.58,
    neckX: 0.54,
    neckY: 1.22,
    rearR: 0.47,
    rearTube: 0.13,
    tankScale: [1.92, 0.68, 0.9],
    seatPos: [-0.47, 1.02, 0],
    seatScale: [1.34, 0.28, 0.96],
    sissyY: 1.38,
    fenderRadius: 0.62,
    fenderArc: 0.56,
  },
  stock: {},
  larry: {
    barStyle: "buckhorn",
    frontX: 1.44,
    frontY: 0.52,
    frontR: 0.45,
    frontTube: 0.052,
    neckX: 0.52,
    neckY: 1.2,
    barTopY: 1.66,
    barPullX: 0.1,
    rearR: 0.42,
    rearTube: 0.092,
    tankScale: [1.88, 0.68, 0.88],
    seatPos: [-0.43, 1.02, 0],
    seatScale: [1.28, 0.28, 0.92],
    sissyY: 1.18,
    fenderRadius: 0.49,
    fenderArc: 0.44,
  },
  lane: {
    barStyle: "ape",
    barTopY: 1.88,
    barPullX: 0.02,
    frontX: 2.08,
    frontY: 0.49,
    frontR: 0.43,
    frontTube: 0.042,
    neckX: 0.68,
    neckY: 1.34,
    rearR: 0.5,
    rearTube: 0.15,
    tankScale: [1.7, 0.6, 0.88],
    seatPos: [-0.56, 1.0, 0],
    seatScale: [1.28, 0.24, 0.96],
    sissyY: 1.7,
    fenderRadius: 0.64,
    fenderArc: 0.66,
  },
};

function resolveLook(eraKey, builderKey) {
  const era = ERA_LOOKS[eraKey];
  const builder = BUILDER_LOOKS[builderKey] || {};
  return {
    rearX: -1.05,
    rearY: 0.5,
    rearR: 0.4,
    rearTube: 0.1,
    ...era,
    ...builder,
    tankPos: builder.tankPos || era.tankPos,
    tankScale: builder.tankScale || era.tankScale,
    seatPos: builder.seatPos || era.seatPos,
    seatScale: builder.seatScale || era.seatScale,
  };
}

function hasLarryFeatures(builderKey) {
  return builderKey === "larry" || builderKey === "legends";
}

function hasLaneFeatures(builderKey) {
  return builderKey === "lane" || builderKey === "legends";
}

function hasHublessFeatures(builderKey) {
  return builderKey === "lane" || builderKey === "legends";
}

function hasCadillacFeatures(builderKey) {
  return builderKey === "lane";
}

/* ================= 3D CONSTRUCTION ================= */

function buildBike(eraKey, builderKey, paintKey) {
  const ACC = ERAS[eraKey].accent;
  const LOOK = resolveLook(eraKey, builderKey);
  const contactY = 0.075;
  LOOK.frontY = Math.max(LOOK.frontY, contactY + LOOK.frontR + LOOK.frontTube + 0.01);
  LOOK.rearY = Math.max(LOOK.rearY, contactY + LOOK.rearR + LOOK.rearTube + 0.01);
  const larryFeatures = hasLarryFeatures(builderKey);
  const laneFeatures = hasLaneFeatures(builderKey);
  const hublessFeatures = hasHublessFeatures(builderKey);
  const cadillacFeatures = hasCadillacFeatures(builderKey);
  const root = new THREE.Group();
  const parts = {};
  const textures = [];

  const pp = PAINTS[paintKey].build();
  textures.push(pp.tankMap);
  const leatherMap = texLeather();
  textures.push(leatherMap);
  const spiralMap = larryFeatures ? texSpiral() : null;
  if (spiralMap) textures.push(spiralMap);

  const PALETTE = {
    tank: { map: pp.tankMap, color: 0xffffff, metal: 0.55, rough: 0.18, clearcoat: 0.9, clearcoatRough: 0.12, env: 1.4 },
    body: { color: pp.body, metal: 0.72, rough: 0.22, clearcoat: 0.75, clearcoatRough: 0.16, env: 1.15 },
    framePaint: { color: pp.framePaint, metal: 0.78, rough: 0.26, clearcoat: 0.55, clearcoatRough: 0.2, env: 1.0 },
    chrome: { color: 0xf1f6ff, metal: 1.0, rough: 0.055, clearcoat: 1.0, clearcoatRough: 0.04, env: 1.85 },
    whitewall: { color: 0xf2eee2, metal: 0.0, rough: 0.72 },
    alu: { color: 0xb8c2d0, metal: 0.95, rough: 0.22, env: 1.15 },
    iron: { color: 0x171b22, metal: 0.75, rough: 0.5, env: 0.75 },
    rubber: { color: 0x16181c, metal: 0.0, rough: 0.92 },
    leather: { map: leatherMap, color: 0xffffff, metal: 0.0, rough: 0.85 },
    brass: { color: 0xd8a33a, metal: 1.0, rough: 0.18, clearcoat: 0.35, clearcoatRough: 0.16, env: 1.25 },
    lensWarm: { color: 0xfff0c0, emissive: 0xffdf8a, ei: 0.85, keep: true },
    lensRed: { color: 0xff4444, emissive: 0xff2222, ei: 0.7, keep: true },
    hot: { color: 0x2a0e06, emissive: 0xff5a1f, ei: 0.0, keep: true },
    knob: spiralMap
      ? { map: spiralMap, color: 0xffffff, metal: 0.1, rough: 0.45 }
      : { color: 0xe8dcc4, metal: 0.1, rough: 0.45 },
  };

  function newPart(id) {
    const g = new THREE.Group();
    g.userData.partId = id;
    const rec = {
      id,
      group: g,
      meshes: [],
      matsList: [],
      matCache: {},
      edgeMat: new THREE.LineBasicMaterial({
        color: ACC,
        transparent: true,
        opacity: 0.12,
      }),
    };
    parts[id] = rec;
    root.add(g);
    return rec;
  }

  function matFor(rec, role) {
    if (!rec.matCache[role]) {
      const d = PALETTE[role];
      const m = new THREE.MeshPhysicalMaterial({
        color: d.color,
        metalness: d.metal ?? 0.8,
        roughness: d.rough ?? 0.4,
        transparent: true,
        emissive: d.emissive ?? ACC,
        emissiveIntensity: d.ei ?? 0,
        side: d.side ?? THREE.FrontSide,
        clearcoat: d.clearcoat ?? 0,
        clearcoatRoughness: d.clearcoatRough ?? 0.25,
        reflectivity: d.env ?? 0.8,
      });
      if (d.map) m.map = d.map;
      m.userData.base = {
        color: d.color,
        metalness: d.metal ?? 0.8,
        roughness: d.rough ?? 0.4,
        clearcoat: d.clearcoat ?? 0,
        clearcoatRoughness: d.clearcoatRough ?? 0.25,
        reflectivity: d.env ?? 0.8,
        ei: d.ei ?? 0,
        map: d.map || null,
        side: d.side ?? THREE.FrontSide,
        keep: !!d.keep,
      };
      rec.matCache[role] = m;
      rec.matsList.push(m);
    }
    return rec.matCache[role];
  }

  function add(rec, geo, role, { pos, rot, scale, noEdge } = {}) {
    const m = new THREE.Mesh(geo, matFor(rec, role));
    m.castShadow = true;
    m.receiveShadow = role !== "hot" && role !== "lensWarm" && role !== "lensRed";
    if (pos) m.position.set(...pos);
    if (rot) m.rotation.set(...rot);
    if (scale) m.scale.set(...scale);
    rec.group.add(m);
    rec.meshes.push(m);
    if (!noEdge) {
      const e = new THREE.LineSegments(
        new THREE.EdgesGeometry(geo, 28),
        rec.edgeMat,
      );
      e.position.copy(m.position);
      e.rotation.copy(m.rotation);
      e.scale.copy(m.scale);
      rec.group.add(e);
    }
    return m;
  }

  function tube(rec, a, b, r, role, noEdge = true) {
    const A = new THREE.Vector3(...a),
      B = new THREE.Vector3(...b);
    const dir = new THREE.Vector3().subVectors(B, A);
    const len = dir.length();
    const geo = new THREE.CylinderGeometry(r, r, len, 10);
    const m = new THREE.Mesh(geo, matFor(rec, role));
    m.castShadow = true;
    m.receiveShadow = true;
    m.position.copy(A).add(B).multiplyScalar(0.5);
    m.quaternion.setFromUnitVectors(
      new THREE.Vector3(0, 1, 0),
      dir.normalize(),
    );
    rec.group.add(m);
    rec.meshes.push(m);
    if (!noEdge) {
      const e = new THREE.LineSegments(
        new THREE.EdgesGeometry(geo, 28),
        rec.edgeMat,
      );
      e.position.copy(m.position);
      e.quaternion.copy(m.quaternion);
      rec.group.add(e);
    }
    return m;
  }

  /* Indian Larry twisted square bar */
  function twistedBar(rec, a, b, size, segs) {
    const A = new THREE.Vector3(...a),
      B = new THREE.Vector3(...b);
    const dir = new THREE.Vector3().subVectors(B, A);
    const len = dir.length();
    const grp = new THREE.Group();
    grp.position.copy(A).add(B).multiplyScalar(0.5);
    grp.quaternion.setFromUnitVectors(
      new THREE.Vector3(0, 1, 0),
      dir.clone().normalize(),
    );
    rec.group.add(grp);
    const half = segs / 2;
    for (let i = 0; i < segs; i++) {
      const m = new THREE.Mesh(
        new THREE.BoxGeometry(size, (len / segs) * 1.25, size),
        matFor(rec, "chrome"),
      );
      m.position.y = -len / 2 + (i + 0.5) * (len / segs);
      // alternating-direction twist, just like the real torch-and-twist method
      m.rotation.y = (i < half ? i : segs - i) * 0.55;
      grp.add(m);
      rec.meshes.push(m);
    }
  }

  function starGeo(outer = 0.08, inner = outer * 0.44) {
    const s = new THREE.Shape();
    for (let i = 0; i < 10; i++) {
      const a = (Math.PI / 5) * i - Math.PI / 2;
      const r = i % 2 ? inner : outer;
      const x = Math.cos(a) * r;
      const y = Math.sin(a) * r;
      if (i === 0) s.moveTo(x, y);
      else s.lineTo(x, y);
    }
    s.closePath();
    return new THREE.ShapeGeometry(s);
  }

  /* ---- wheels ---- */
  function spokedWheel(rec, cx, cy, R, tubeR, hubH) {
    add(rec, new THREE.TorusGeometry(R, tubeR, 14, 36), "rubber", {
      pos: [cx, cy, 0],
      noEdge: true,
    });
    add(rec, new THREE.TorusGeometry(R * 0.8, 0.018, 8, 36), "chrome", {
      pos: [cx, cy, 0],
      noEdge: true,
    });
    add(rec, new THREE.CylinderGeometry(0.05, 0.05, hubH, 12), "alu", {
      pos: [cx, cy, 0],
      rot: [Math.PI / 2, 0, 0],
    });
    const rimR = R * 0.8;
    for (let i = 0; i < 14; i++) {
      const phi = (i / 14) * Math.PI * 2;
      const mid = (0.05 + rimR) / 2;
      add(
        rec,
        new THREE.CylinderGeometry(0.0055, 0.0055, rimR - 0.05, 4),
        "chrome",
        {
          pos: [
            cx + Math.cos(phi) * mid,
            cy + Math.sin(phi) * mid,
            i % 2 ? 0.02 : -0.02,
          ],
          rot: [0, 0, phi - Math.PI / 2],
          noEdge: true,
        },
      );
    }
  }

  function billetWheel(rec, cx, cy, R, tubeR, hubH, spokeRole = "chrome") {
    add(rec, new THREE.TorusGeometry(R, tubeR, 18, 52), "rubber", {
      pos: [cx, cy, 0],
      noEdge: true,
    });
    add(rec, new THREE.TorusGeometry(R * 0.78, 0.028, 10, 52), "chrome", {
      pos: [cx, cy, 0],
      noEdge: true,
    });
    add(rec, new THREE.CylinderGeometry(0.075, 0.075, hubH, 18), "chrome", {
      pos: [cx, cy, 0],
      rot: [Math.PI / 2, 0, 0],
    });
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2 + Math.PI * 0.08;
      for (const z of [0.065, -0.065]) {
        tube(
          rec,
          [cx + Math.cos(a) * R * 0.17, cy + Math.sin(a) * R * 0.17, z],
          [cx + Math.cos(a) * R * 0.68, cy + Math.sin(a) * R * 0.68, z],
          0.025,
          spokeRole,
          false,
        );
      }
    }
    add(rec, new THREE.TorusGeometry(R * 0.5, 0.012, 8, 42), spokeRole, {
      pos: [cx, cy, 0.07],
      noEdge: true,
    });
  }

  const front = newPart("frontWheel");
  if (cadillacFeatures) {
    billetWheel(front, LOOK.frontX, LOOK.frontY, LOOK.frontR, LOOK.frontTube, 0.24, "chrome");
  } else {
    spokedWheel(front, LOOK.frontX, LOOK.frontY, LOOK.frontR, LOOK.frontTube, larryFeatures ? 0.24 : 0.14);
  }
  if (eraKey === "pan") {
    add(front, new THREE.TorusGeometry(LOOK.frontR * 0.92, 0.012, 8, 40), "whitewall", {
      pos: [LOOK.frontX, LOOK.frontY, 0.008],
      noEdge: true,
    });
  }
  const rear = newPart("rearWheel");
  if (hublessFeatures) {
    // Billy Lane hubless rear: tire and rim orbit an empty center.
    add(rear, new THREE.TorusGeometry(LOOK.rearR, LOOK.rearTube, 22, 72), "rubber", {
      pos: [LOOK.rearX, LOOK.rearY, 0],
      noEdge: true,
    });
    add(rear, new THREE.TorusGeometry(LOOK.rearR * 0.72, cadillacFeatures ? 0.06 : 0.052, 16, 72), "chrome", {
      pos: [LOOK.rearX, LOOK.rearY, 0],
      noEdge: true,
    });
    add(rear, new THREE.TorusGeometry(LOOK.rearR * 0.52, 0.014, 10, 56), "alu", {
      pos: [LOOK.rearX, LOOK.rearY, 0],
      noEdge: true,
    });
    add(rear, new THREE.TorusGeometry(LOOK.rearR * 0.78, 0.018, 8, 56), "chrome", {
      pos: [LOOK.rearX, LOOK.rearY, 0.105],
      noEdge: true,
    });
    // Fixed roller carrier hugging the lower front of the ring, leaving the center hollow.
    add(rear, new THREE.TorusGeometry(LOOK.rearR * 0.74, 0.05, 10, 28, 1.25), "iron", {
      pos: [LOOK.rearX, LOOK.rearY, 0],
      rot: [0, 0, Math.PI + 0.48],
    });
    for (let i = 0; i < 10; i++) {
      const a = Math.PI * 0.08 + i * Math.PI * 0.18;
      add(rear, new THREE.SphereGeometry(cadillacFeatures ? 0.026 : 0.022, 12, 10), "alu", {
        pos: [
          LOOK.rearX + Math.cos(a) * LOOK.rearR * 0.74,
          LOOK.rearY + Math.sin(a) * LOOK.rearR * 0.74,
          i % 2 ? 0.085 : -0.085,
        ],
        noEdge: true,
      });
    }
    for (const z of [0.09, -0.09]) {
      tube(
        rear,
        [-0.55, 0.43, z],
        [LOOK.rearX + LOOK.rearR * 0.55, LOOK.rearY - LOOK.rearR * 0.58, z * 0.6],
        0.018,
        "iron",
        false,
      );
    }
  } else {
    spokedWheel(rear, LOOK.rearX, LOOK.rearY, LOOK.rearR, LOOK.rearTube, larryFeatures ? 0.28 : 0.18);
    if (paintKey === "stars") {
      add(rear, new THREE.TorusGeometry(LOOK.rearR * 0.9, 0.012, 8, 40), "whitewall", {
        pos: [LOOK.rearX, LOOK.rearY, 0.008],
        noEdge: true,
      });
    }
    add(rear, new THREE.CylinderGeometry(0.13, 0.13, 0.05, 18), "iron", {
      pos: [LOOK.rearX, LOOK.rearY, 0.1],
      rot: [Math.PI / 2, 0, 0],
    });
  }

  /* ---- frame (rigid hardtail) ---- */
  const frame = newPart("frame");
  {
    tube(frame, [LOOK.neckX, LOOK.neckY, 0], [-0.35, LOOK.backboneY, 0], 0.035, "framePaint"); // backbone
    if (larryFeatures) {
      twistedBar(frame, [LOOK.neckX - 0.02, LOOK.neckY - 0.08, 0], [0.22, 0.46, 0], 0.062, 20); // TWISTED downtube
    } else {
      tube(frame, [LOOK.neckX - 0.02, LOOK.neckY - 0.08, 0], [0.22, 0.46, 0], 0.032, "framePaint");
    }
    for (const z of [0.085, -0.085]) {
      tube(frame, [0.22, 0.44, z], [-0.55, 0.42, z], 0.026, "framePaint");
      tube(frame, [-0.55, 0.42, z], [LOOK.rearX, LOOK.rearY, z * 1.3], 0.024, "framePaint");
      tube(
        frame,
        [-0.35, LOOK.backboneY - 0.02, z],
        [LOOK.rearX, LOOK.rearY + 0.02, z * 1.3],
        0.024,
        "framePaint",
      );
    }
    tube(frame, [-0.35, LOOK.backboneY, 0], [-0.45, 0.44, 0], 0.03, "framePaint");
    add(frame, new THREE.CylinderGeometry(0.05, 0.05, 0.2, 12), "framePaint", {
      pos: [LOOK.neckX + 0.02, LOOK.neckY - 0.02, 0],
      rot: [0, 0, 0.55],
    });
  }

  /* ---- springer fork ---- */
  const fork = newPart("fork");
  {
    for (const z of [0.075, -0.075]) {
      tube(fork, [LOOK.neckX + 0.04, LOOK.neckY + 0.06, z], [LOOK.frontX, LOOK.frontY, z], 0.022, "chrome", false);
      tube(fork, [LOOK.neckX + 0.11, LOOK.neckY + 0.08, z], [LOOK.frontX + 0.04, LOOK.frontY + 0.025, z], 0.018, "chrome");
    }
    for (const z of [0.05, -0.05]) {
      add(fork, new THREE.CylinderGeometry(0.035, 0.035, 0.16, 10), "chrome", {
        pos: [LOOK.neckX + 0.13, LOOK.neckY + 0.14, z],
        rot: [0, 0, -0.72],
      });
    }
    add(fork, new THREE.CylinderGeometry(0.018, 0.018, 0.22, 8), "chrome", {
      pos: [LOOK.frontX, LOOK.frontY, 0],
      rot: [Math.PI / 2, 0, 0],
      noEdge: true,
    });
  }

  /* ---- ape hangers ---- */
  const bars = newPart("handlebars");
  {
    const baseX = LOOK.neckX - 0.02;
    const baseY = LOOK.neckY + 0.04;
    tube(bars, [baseX, baseY, 0.1], [baseX, baseY, -0.1], 0.02, "chrome");
    if (LOOK.barStyle === "drag") {
      for (const z of [0.13, -0.13]) {
        tube(bars, [baseX, baseY, z], [baseX - 0.08, LOOK.barTopY, z * 1.8], 0.016, "chrome", false);
        tube(bars, [baseX - 0.08, LOOK.barTopY, z * 1.8], [baseX - 0.4, LOOK.barTopY, z * 2.2], 0.018, "chrome");
        add(bars, new THREE.CylinderGeometry(0.02, 0.02, 0.13, 10), "rubber", {
          pos: [baseX - 0.47, LOOK.barTopY, z * 2.35],
          rot: [Math.PI / 2, 0, 0],
          noEdge: true,
        });
      }
    } else if (LOOK.barStyle === "buckhorn") {
      for (const z of [0.13, -0.13]) {
        tube(bars, [baseX, baseY, z], [baseX - 0.06, LOOK.barTopY - 0.06, z * 1.45], 0.016, "chrome", false);
        tube(bars, [baseX - 0.06, LOOK.barTopY - 0.06, z * 1.45], [LOOK.barPullX, LOOK.barTopY, z * 1.6], 0.016, "chrome");
        tube(bars, [LOOK.barPullX, LOOK.barTopY, z * 1.6], [LOOK.barPullX - 0.18, LOOK.barTopY - 0.02, z * 1.7], 0.02, "rubber");
      }
    } else {
      for (const z of [0.13, -0.13]) {
        tube(bars, [baseX, baseY, z], [baseX - 0.08, LOOK.barTopY - 0.04, z], 0.016, "chrome", false);
        tube(bars, [baseX - 0.08, LOOK.barTopY - 0.04, z], [LOOK.barPullX, LOOK.barTopY, z], 0.016, "chrome");
        tube(bars, [LOOK.barPullX, LOOK.barTopY, z], [LOOK.barPullX - 0.18, LOOK.barTopY, z], 0.02, "rubber");
      }
      tube(bars, [baseX - 0.08, (baseY + LOOK.barTopY) / 2, 0.13], [baseX - 0.08, (baseY + LOOK.barTopY) / 2, -0.13], 0.013, "chrome");
    }
  }

  /* ---- headlight ---- */
  const head = newPart("headlight");
  {
    add(head, new THREE.CylinderGeometry(0.085, 0.095, 0.12, 16), "chrome", {
      pos: [LOOK.neckX + 0.16, LOOK.neckY - 0.14, 0],
      rot: [0, 0, Math.PI / 2 - 0.7],
    });
    add(head, new THREE.CylinderGeometry(0.08, 0.08, 0.012, 16), "lensWarm", {
      pos: [LOOK.neckX + 0.215, LOOK.neckY - 0.182, 0],
      rot: [0, 0, Math.PI / 2 - 0.7],
      noEdge: true,
    });
  }

  /* ---- taillight ---- */
  const tail = newPart("taillight");
  {
    add(tail, new THREE.CylinderGeometry(0.035, 0.042, 0.06, 12), "chrome", {
      pos: [-1.56, 0.68, 0],
      rot: [0, 0, Math.PI / 2 + 0.5],
    });
    add(tail, new THREE.SphereGeometry(0.03, 10, 8), "lensRed", {
      pos: [-1.585, 0.665, 0],
      noEdge: true,
    });
    add(tail, new THREE.BoxGeometry(0.015, 0.09, 0.13), "alu", {
      pos: [-1.6, 0.6, 0],
      rot: [0, 0, 0.4],
    });
  }

  /* ---- peanut tank (the painted canvas) ---- */
  const tank = newPart("tank");
  {
    add(tank, new THREE.SphereGeometry(0.185, 30, 20), "tank", {
      pos: LOOK.tankPos,
      scale: LOOK.tankScale,
      noEdge: true,
    });
    add(tank, new THREE.CylinderGeometry(0.032, 0.04, 0.04, 10), "brass", {
      pos: [LOOK.tankPos[0] - 0.06, LOOK.tankPos[1] + 0.15, 0],
    });
    if (paintKey === "stars") {
      add(tank, starGeo(0.105), "whitewall", {
        pos: [LOOK.tankPos[0] + 0.08, LOOK.tankPos[1] + 0.01, 0.18],
        rot: [0, 0, 0.22],
        noEdge: true,
      });
      add(tank, starGeo(0.055), "brass", {
        pos: [LOOK.tankPos[0] + 0.08, LOOK.tankPos[1] + 0.01, 0.185],
        rot: [0, 0, 0.22],
        noEdge: true,
      });
    }
    if (laneFeatures) {
      for (let i = 0; i < 5; i++) {
        add(tank, new THREE.SphereGeometry(0.012, 8, 6), "brass", {
          pos: [LOOK.tankPos[0] - 0.18 + i * 0.09, LOOK.tankPos[1] - 0.11, 0.18],
          noEdge: true,
        });
      }
    }
  }

  /* ---- petcock + fuel line ---- */
  const fuel = newPart("fuelLine");
  {
    add(fuel, new THREE.CylinderGeometry(0.022, 0.022, 0.05, 8), "brass", {
      pos: [0.0, 1.04, 0.07],
    });
    add(fuel, new THREE.CylinderGeometry(0.014, 0.014, 0.04, 8), "brass", {
      pos: [0.0, 1.04, 0.1],
      rot: [Math.PI / 2, 0, 0],
      noEdge: true,
    });
    tube(fuel, [0.0, 1.01, 0.08], [-0.12, 0.86, 0.17], 0.009, "rubber");
  }

  /* ---- sprung solo seat ---- */
  const seat = newPart("seat");
  {
    add(seat, new THREE.SphereGeometry(0.17, 18, 12), "leather", {
      pos: LOOK.seatPos,
      scale: LOOK.seatScale,
      noEdge: true,
    });
    for (const z of [0.07, -0.07]) {
      add(seat, new THREE.CylinderGeometry(0.026, 0.026, 0.1, 8), "chrome", {
        pos: [LOOK.seatPos[0] - 0.1, LOOK.seatPos[1] - 0.08, z],
      });
    }
  }

  /* ---- crankcase ---- */
  const crank = newPart("crankcase");
  {
    add(crank, new THREE.BoxGeometry(0.5, 0.26, 0.26), "alu", {
      pos: [-0.13, 0.52, 0],
    });
    add(crank, new THREE.CylinderGeometry(0.15, 0.15, 0.28, 20), "alu", {
      pos: [-0.13, 0.52, 0],
      rot: [Math.PI / 2, 0, 0],
      noEdge: true,
    });
  }

  /* ---- generator ---- */
  const gen = newPart("generator");
  {
    add(gen, new THREE.CylinderGeometry(0.048, 0.048, 0.22, 14), "alu", {
      pos: [0.21, 0.47, 0.0],
      rot: [0, 0, Math.PI / 2],
    });
    add(gen, new THREE.CylinderGeometry(0.052, 0.052, 0.03, 14), "iron", {
      pos: [0.31, 0.47, 0.0],
      rot: [0, 0, Math.PI / 2],
      noEdge: true,
    });
    if (eraKey === "shovel") {
      add(gen, new THREE.ConeGeometry(0.13, 0.16, 24), "alu", {
        pos: [0.12, 0.52, -0.2],
        rot: [Math.PI / 2, 0, 0],
      });
      add(gen, new THREE.CylinderGeometry(0.04, 0.04, 0.03, 16), "chrome", {
        pos: [0.12, 0.52, -0.29],
        rot: [Math.PI / 2, 0, 0],
        noEdge: true,
      });
    }
  }

  /* ---- ignition timer ---- */
  const timer = newPart("timer");
  {
    add(timer, new THREE.CylinderGeometry(0.032, 0.032, 0.06, 10), "alu", {
      pos: [-0.02, 0.68, 0.13],
    });
    add(timer, new THREE.SphereGeometry(0.028, 10, 8), "brass", {
      pos: [-0.02, 0.715, 0.13],
      scale: [1, 0.5, 1],
      noEdge: true,
    });
  }

  /* ---- cylinders + era rocker covers ---- */
  const CYLS = [
    { x: 0.04, rot: -0.34 },
    { x: -0.3, rot: 0.42 },
  ];
  const cylBaseY = 0.6,
    cylH = 0.34;

  const cyls = newPart("cylinders");
  for (const c of CYLS) {
    const g = new THREE.Group();
    g.position.set(c.x, cylBaseY, 0);
    g.rotation.z = c.rot;
    cyls.group.add(g);
    for (let i = 0; i < 7; i++) {
      const fin = new THREE.Mesh(
        new THREE.CylinderGeometry(0.105, 0.105, 0.018, 18),
        matFor(cyls, "alu"),
      );
      fin.position.y = 0.04 + i * 0.042;
      g.add(fin);
      cyls.meshes.push(fin);
    }
    const core = new THREE.Mesh(
      new THREE.CylinderGeometry(0.07, 0.08, 0.32, 14),
      matFor(cyls, "iron"),
    );
    core.position.y = 0.16;
    g.add(core);
    cyls.meshes.push(core);
  }

  const rockers = newPart("rockers");
  for (const c of CYLS) {
    const topX = c.x - cylH * Math.sin(c.rot);
    const topY = cylBaseY + cylH * Math.cos(c.rot);
    const g = new THREE.Group();
    g.position.set(topX, topY, 0);
    g.rotation.z = c.rot;
    rockers.group.add(g);
    const pushTo = (mesh, withEdge = true) => {
      g.add(mesh);
      rockers.meshes.push(mesh);
      if (withEdge) {
        const e = new THREE.LineSegments(
          new THREE.EdgesGeometry(mesh.geometry, 25),
          rockers.edgeMat,
        );
        e.position.copy(mesh.position);
        e.rotation.copy(mesh.rotation);
        e.scale.copy(mesh.scale);
        g.add(e);
      }
    };
    if (eraKey === "knuckle") {
      const base = new THREE.Mesh(
        new THREE.BoxGeometry(0.18, 0.045, 0.13),
        matFor(rockers, "alu"),
      );
      base.position.y = 0.025;
      pushTo(base);
      for (const dx of [-0.045, 0.045]) {
        const k = new THREE.Mesh(
          new THREE.SphereGeometry(0.046, 14, 10),
          matFor(rockers, "chrome"),
        );
        k.position.set(dx, 0.07, 0);
        pushTo(k, false);
      }
    } else if (eraKey === "pan") {
      const pan = new THREE.Mesh(
        new THREE.CylinderGeometry(0.105, 0.115, 0.05, 20),
        matFor(rockers, "chrome"),
      );
      pan.position.y = 0.03;
      pushTo(pan);
      const dome = new THREE.Mesh(
        new THREE.SphereGeometry(0.1, 18, 10),
        matFor(rockers, "chrome"),
      );
      dome.position.y = 0.05;
      dome.scale.set(1, 0.32, 1);
      pushTo(dome, false);
    } else {
      const scoop = new THREE.Mesh(
        new THREE.BoxGeometry(0.22, 0.055, 0.15),
        matFor(rockers, "chrome"),
      );
      scoop.position.y = 0.032;
      pushTo(scoop);
      const lip = new THREE.Mesh(
        new THREE.CylinderGeometry(0.075, 0.075, 0.06, 14),
        matFor(rockers, "alu"),
      );
      lip.position.set(0.06, 0.04, 0);
      lip.rotation.z = Math.PI / 2;
      lip.scale.set(0.6, 1, 1);
      pushTo(lip, false);
    }
  }
  if (eraKey === "knuckle") {
    // Early external oil plumbing: it should read as prewar machinery at a glance.
    tube(rockers, [0.18, 0.61, 0.17], [0.28, 1.04, 0.17], 0.007, "brass", false);
    tube(rockers, [-0.22, 0.61, 0.17], [-0.14, 1.02, 0.17], 0.007, "brass", false);
    add(rockers, new THREE.SphereGeometry(0.018, 10, 8), "brass", {
      pos: [0.28, 1.04, 0.17],
      noEdge: true,
    });
    add(rockers, new THREE.SphereGeometry(0.018, 10, 8), "brass", {
      pos: [-0.14, 1.02, 0.17],
      noEdge: true,
    });
  }

  /* ---- carburetor ---- */
  const carb = newPart("carb");
  {
    add(carb, new THREE.CylinderGeometry(0.045, 0.045, 0.09, 12), "alu", {
      pos: [-0.13, 0.8, 0.16],
      rot: [Math.PI / 2, 0, 0],
    });
    add(carb, new THREE.CylinderGeometry(0.095, 0.095, 0.045, 18), "chrome", {
      pos: [-0.13, 0.8, 0.235],
      rot: [Math.PI / 2, 0, 0],
    });
  }

  /* ---- exhaust ---- */
  const exh = newPart("exhaust");
  if (larryFeatures) {
    tube(exh, [0.12, 0.68, 0.13], [0.42, 0.47, 0.16], 0.034, "chrome", false);
    tube(exh, [0.42, 0.47, 0.16], [-1.28, 0.4, 0.2], 0.034, "chrome", false);
    add(exh, new THREE.SphereGeometry(0.04, 10, 8), "chrome", {
      pos: [0.42, 0.47, 0.16],
      noEdge: true,
    });
    add(exh, new THREE.SphereGeometry(0.036, 10, 8), "hot", {
      pos: [-1.28, 0.4, 0.2],
      noEdge: true,
    });
    tube(exh, [-0.22, 0.66, 0.13], [-0.42, 0.54, 0.18], 0.034, "chrome", false);
    tube(exh, [-0.42, 0.54, 0.18], [-1.18, 0.57, 0.28], 0.034, "chrome", false);
    add(exh, new THREE.SphereGeometry(0.04, 10, 8), "chrome", {
      pos: [-0.42, 0.54, 0.18],
      noEdge: true,
    });
    add(exh, new THREE.SphereGeometry(0.036, 10, 8), "hot", {
      pos: [-1.18, 0.57, 0.28],
      noEdge: true,
    });
  } else if (eraKey === "shovel") {
    tube(exh, [0.12, 0.68, 0.13], [0.42, 0.48, 0.16], 0.034, "chrome", false);
    tube(exh, [0.42, 0.48, 0.16], [-1.26, 0.72, 0.22], 0.034, "chrome", false);
    add(exh, new THREE.BoxGeometry(0.17, 0.045, 0.075), "hot", {
      pos: [-1.34, 0.735, 0.22],
      rot: [0, 0, 0.12],
      noEdge: true,
    });
    tube(exh, [-0.22, 0.66, 0.13], [-0.42, 0.54, 0.18], 0.034, "chrome", false);
    tube(exh, [-0.42, 0.54, 0.18], [-1.22, 0.94, 0.27], 0.034, "chrome", false);
    add(exh, new THREE.BoxGeometry(0.17, 0.045, 0.075), "hot", {
      pos: [-1.29, 0.98, 0.27],
      rot: [0, 0, 0.42],
      noEdge: true,
    });
    for (const x of [-0.1, -0.34, -0.58]) {
      add(exh, new THREE.CylinderGeometry(0.038, 0.038, 0.036, 12), "brass", {
        pos: [x, 0.58 + (x + 0.58) * -0.08, 0.2],
        rot: [Math.PI / 2, 0, 0.15],
        noEdge: true,
      });
    }
  } else {
    tube(exh, [0.12, 0.68, 0.13], [0.42, 0.46, 0.16], 0.034, "chrome", false);
    tube(exh, [0.42, 0.46, 0.16], [-1.3, 0.42, 0.19], 0.034, "chrome", false);
    add(exh, new THREE.SphereGeometry(0.04, 10, 8), "chrome", {
      pos: [0.42, 0.46, 0.16],
      noEdge: true,
    });
    add(exh, new THREE.SphereGeometry(0.037, 10, 8), "hot", {
      pos: [-1.3, 0.42, 0.19],
      noEdge: true,
    });
    tube(exh, [-0.22, 0.66, 0.13], [-0.4, 0.52, 0.17], 0.034, "chrome", false);
    tube(exh, [-0.4, 0.52, 0.17], [-1.32, 0.52, 0.2], 0.034, "chrome", false);
    add(exh, new THREE.SphereGeometry(0.04, 10, 8), "chrome", {
      pos: [-0.4, 0.52, 0.17],
      noEdge: true,
    });
    add(exh, new THREE.SphereGeometry(0.037, 10, 8), "hot", {
      pos: [-1.32, 0.52, 0.2],
      noEdge: true,
    });
  }

  /* ---- oil tank ---- */
  const oil = newPart("oilTank");
  add(oil, new THREE.CylinderGeometry(0.125, 0.125, 0.24, 20), "body", {
    pos: [-0.62, 0.74, 0],
    rot: [Math.PI / 2, 0, 0],
  });
  if (larryFeatures) {
    // Larry's trademark rear-mount oil filter, hanging out by the rear tire
    add(oil, new THREE.CylinderGeometry(0.045, 0.045, 0.1, 12), "brass", {
      pos: [-0.78, 0.46, 0.08],
      rot: [0.4, 0, 0.3],
    });
  }

  /* ---- battery ---- */
  const bat = newPart("battery");
  {
    add(bat, new THREE.BoxGeometry(0.14, 0.13, 0.12), "iron", {
      pos: [-0.82, 0.62, 0.0],
    });
    for (const z of [0.03, -0.03]) {
      add(bat, new THREE.CylinderGeometry(0.012, 0.012, 0.02, 8), "brass", {
        pos: [-0.82, 0.695, z],
        noEdge: true,
      });
    }
    if (eraKey === "knuckle") {
      add(bat, new THREE.CylinderGeometry(0.055, 0.055, 0.16, 14), "body", {
        pos: [-0.72, 0.85, -0.13],
        rot: [Math.PI / 2, 0, Math.PI / 2],
      });
      add(bat, new THREE.BoxGeometry(0.04, 0.012, 0.09), "chrome", {
        pos: [-0.72, 0.91, -0.13],
        noEdge: true,
      });
    }
  }

  /* ---- jockey shift + suicide clutch ---- */
  const jockey = newPart("jockeyShift");
  {
    tube(
      jockey,
      [-0.52, 0.64, -0.1],
      [-0.3, 1.0, -0.14],
      0.013,
      "chrome",
      false,
    );
    add(
      jockey,
      new THREE.SphereGeometry(larryFeatures ? 0.038 : 0.032, 14, 12),
      "knob",
      {
        pos: [-0.3, 1.02, -0.14],
        noEdge: true,
      },
    );
    tube(jockey, [0.05, 0.46, -0.14], [0.05, 0.44, -0.24], 0.012, "chrome");
    add(jockey, new THREE.BoxGeometry(0.09, 0.018, 0.05), "rubber", {
      pos: [0.05, 0.44, -0.27],
    });
  }

  /* ---- primary drive ---- */
  const prim = newPart("primary");
  {
    add(prim, new THREE.CylinderGeometry(0.16, 0.16, 0.05, 22), "alu", {
      pos: [-0.13, 0.52, -0.17],
      rot: [Math.PI / 2, 0, 0],
    });
    add(prim, new THREE.CylinderGeometry(0.11, 0.11, 0.05, 18), "alu", {
      pos: [-0.55, 0.52, -0.17],
      rot: [Math.PI / 2, 0, 0],
    });
    add(prim, new THREE.BoxGeometry(0.42, 0.2, 0.05), "alu", {
      pos: [-0.34, 0.52, -0.17],
    });
  }

  /* ---- transmission + kicker ---- */
  const kick = newPart("kicker");
  {
    add(kick, new THREE.BoxGeometry(0.2, 0.18, 0.2), "alu", {
      pos: [-0.55, 0.55, 0],
    });
    tube(
      kick,
      [-0.58, 0.55, 0.12],
      [-0.72, 0.78, 0.16],
      0.016,
      "chrome",
      false,
    );
    add(kick, new THREE.BoxGeometry(0.05, 0.025, 0.09), "rubber", {
      pos: [-0.72, 0.79, 0.2],
    });
  }

  /* ---- foot pegs / controls ---- */
  const pegs = newPart("footPegs");
  {
    for (const z of [0.2, -0.2]) {
      tube(pegs, [0.42, 0.44, z * 0.6], [0.46, 0.42, z], 0.013, "chrome");
      add(pegs, new THREE.CylinderGeometry(0.018, 0.018, 0.1, 10), "rubber", {
        pos: [0.46, 0.42, z + (z > 0 ? 0.05 : -0.05)],
        rot: [Math.PI / 2, 0, 0],
      });
    }
    tube(pegs, [0.3, 0.46, 0.13], [0.36, 0.5, 0.2], 0.01, "chrome");
    add(pegs, new THREE.BoxGeometry(0.06, 0.015, 0.04), "iron", {
      pos: [0.38, 0.51, 0.22],
    });
  }

  /* ---- final drive chain ---- */
  const chain = newPart("chain");
  if (hublessFeatures) {
    // sprocket RING bolted to the hubless rim
    add(chain, new THREE.TorusGeometry(LOOK.rearR * 0.72, 0.017, 8, 40), "alu", {
      pos: [LOOK.rearX, LOOK.rearY, -0.13],
      noEdge: true,
    });
    add(chain, new THREE.CylinderGeometry(0.055, 0.055, 0.018, 14), "alu", {
      pos: [-0.55, 0.52, -0.21],
      rot: [Math.PI / 2, 0, 0],
    });
    tube(chain, [-0.55, 0.575, -0.18], [LOOK.rearX, LOOK.rearY + LOOK.rearR * 0.62, -0.13], 0.012, "iron");
    tube(chain, [-0.55, 0.465, -0.18], [LOOK.rearX, LOOK.rearY - LOOK.rearR * 0.62, -0.13], 0.012, "iron");
  } else if (cadillacFeatures) {
    add(chain, new THREE.CylinderGeometry(0.18, 0.18, 0.022, 24), "alu", {
      pos: [LOOK.rearX, LOOK.rearY, -0.18],
      rot: [Math.PI / 2, 0, 0],
    });
    add(chain, new THREE.CylinderGeometry(0.06, 0.06, 0.02, 16), "alu", {
      pos: [-0.55, 0.52, -0.23],
      rot: [Math.PI / 2, 0, 0],
    });
    tube(chain, [-0.55, 0.585, -0.21], [LOOK.rearX, LOOK.rearY + LOOK.rearR * 0.42, -0.18], 0.013, "iron");
    tube(chain, [-0.55, 0.455, -0.21], [LOOK.rearX, LOOK.rearY - LOOK.rearR * 0.42, -0.18], 0.013, "iron");
  } else {
    add(chain, new THREE.CylinderGeometry(0.15, 0.15, 0.018, 22), "alu", {
      pos: [-1.05, 0.5, -0.15],
      rot: [Math.PI / 2, 0, 0],
    });
    add(chain, new THREE.CylinderGeometry(0.055, 0.055, 0.018, 14), "alu", {
      pos: [-0.55, 0.52, -0.21],
      rot: [Math.PI / 2, 0, 0],
    });
    tube(chain, [-0.55, 0.575, -0.18], [-1.05, 0.65, -0.15], 0.012, "iron");
    tube(chain, [-0.55, 0.465, -0.18], [-1.05, 0.35, -0.15], 0.012, "iron");
  }

  /* ---- bobbed rear fender ---- */
  const fend = newPart("fender");
  {
    const geo = new THREE.CylinderGeometry(
      LOOK.fenderRadius,
      LOOK.fenderRadius,
      0.2,
      26,
      1,
      true,
      Math.PI * 0.78,
      Math.PI * LOOK.fenderArc,
    );
    const m = new THREE.Mesh(
      geo,
      new THREE.MeshPhysicalMaterial({
        color: pp.body,
        metalness: 0.7,
        roughness: 0.22,
        clearcoat: 0.72,
        clearcoatRoughness: 0.16,
        emissive: ACC,
        emissiveIntensity: 0,
        transparent: true,
        side: THREE.DoubleSide,
      }),
    );
    m.material.userData.base = {
      color: pp.body,
      metalness: 0.7,
      roughness: 0.22,
      clearcoat: 0.72,
      clearcoatRoughness: 0.16,
      reflectivity: 1.1,
      ei: 0,
      map: null,
      keep: false,
    };
    fend.matsList.push(m.material);
    m.position.set(LOOK.rearX, LOOK.rearY, 0);
    m.rotation.x = Math.PI / 2;
    fend.group.add(m);
    fend.meshes.push(m);
    const e = new THREE.LineSegments(
      new THREE.EdgesGeometry(geo, 40),
      fend.edgeMat,
    );
    e.position.copy(m.position);
    e.rotation.copy(m.rotation);
    fend.group.add(e);
    if (laneFeatures) {
      // Billy Lane hand-formed ribs
      for (const z of [-0.055, 0, 0.055]) {
        add(
          fend,
          new THREE.TorusGeometry(LOOK.fenderRadius + 0.007, 0.0075, 6, 28, 2.1),
          "chrome",
          {
            pos: [LOOK.rearX, LOOK.rearY, z],
            rot: [0, 0, 0.5],
            noEdge: true,
          },
        );
      }
    }
  }

  /* ---- sissy bar ---- */
  const sissy = newPart("sissyBar");
  {
    if (LOOK.sissyY > 1.08) {
      for (const z of [0.085, -0.085]) {
        tube(
          sissy,
          [LOOK.rearX + 0.05, LOOK.rearY + 0.02, z],
          [LOOK.rearX - 0.31, LOOK.sissyY, z * 0.7],
          larryFeatures ? 0.017 : 0.014,
          "chrome",
          false,
        );
      }
      add(sissy, new THREE.TorusGeometry(0.062, 0.014, 8, 16), "chrome", {
        pos: [LOOK.rearX - 0.31, LOOK.sissyY, 0],
        rot: [0, Math.PI / 2, 0],
        noEdge: true,
      });
    } else {
      for (const z of [0.07, -0.07]) {
        tube(
          sissy,
          [LOOK.rearX + 0.05, LOOK.rearY + 0.02, z],
          [LOOK.rearX - 0.2, LOOK.sissyY, z * 0.6],
          0.012,
          "chrome",
          false,
        );
      }
    }
  }

  /* ---- kickstand ---- */
  const stand = newPart("kickstand");
  {
    tube(
      stand,
      [-0.42, 0.4, -0.11],
      [-0.78, 0.3, -0.16],
      0.014,
      "chrome",
      false,
    );
    add(stand, new THREE.SphereGeometry(0.02, 8, 8), "iron", {
      pos: [-0.78, 0.3, -0.16],
      noEdge: true,
    });
  }

  /* focus + explode metadata */
  const box = new THREE.Box3();
  const pivot = new THREE.Vector3(-0.05, 0.72, 0);
  for (const id of Object.keys(parts)) {
    const P = parts[id];
    box.setFromObject(P.group);
    const center = new THREE.Vector3();
    box.getCenter(center);
    const size = new THREE.Vector3();
    box.getSize(size);
    P.radius = Math.max(size.length(), 0.35);
    const dir = center.clone().sub(pivot);
    if (dir.length() < 0.05) dir.set(0, 0.1, 0);
    const off = dir
      .normalize()
      .multiplyScalar(Math.min(0.55 + P.radius * 0.32, 1.35));
    if (center.y + off.y < 0.3) off.y = 0.3 - center.y;
    P.off = off;
  }

  root.traverse((o) => {
    if (o.isMesh) {
      o.castShadow = true;
      o.receiveShadow = true;
    }
  });

  return { root, parts, textures };
}

/* ================= ENGINE AUDIO (procedural V-twin idle) ================= */

function startAudio(S) {
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    const ctx = new Ctx();
    const g = ctx.createGain();
    g.gain.value = 0.22;
    g.connect(ctx.destination);
    const nb = ctx.createBuffer(
      1,
      Math.floor(ctx.sampleRate * 0.2),
      ctx.sampleRate,
    );
    const d = nb.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const st = { ctx, g, nb, next: ctx.currentTime + 0.06 };
    const hit = (t, a) => {
      const o = ctx.createOscillator();
      o.type = "sine";
      o.frequency.setValueAtTime(82, t);
      o.frequency.exponentialRampToValueAtTime(46, t + 0.1);
      const og = ctx.createGain();
      og.gain.setValueAtTime(0.001, t);
      og.gain.exponentialRampToValueAtTime(0.9 * a, t + 0.012);
      og.gain.exponentialRampToValueAtTime(0.001, t + 0.16);
      o.connect(og);
      og.connect(g);
      o.start(t);
      o.stop(t + 0.2);
      const n = ctx.createBufferSource();
      n.buffer = nb;
      const f = ctx.createBiquadFilter();
      f.type = "lowpass";
      f.frequency.value = 720;
      const ng = ctx.createGain();
      ng.gain.setValueAtTime(0.5 * a, t);
      ng.gain.exponentialRampToValueAtTime(0.001, t + 0.06);
      n.connect(f);
      f.connect(ng);
      ng.connect(g);
      n.start(t);
      n.stop(t + 0.08);
    };
    // the 45° V-twin "potato-potato": two close hits, then a gap
    st.timer = setInterval(() => {
      while (st.next < ctx.currentTime + 0.35) {
        hit(st.next, 1);
        hit(st.next + 0.27, 0.72);
        st.next += 0.74;
      }
    }, 110);
    S.audio = st;
  } catch (e) {
    /* audio unsupported — visuals still run */
  }
}

function stopAudio(S) {
  const a = S.audio;
  if (!a) return;
  clearInterval(a.timer);
  try {
    a.ctx.close();
  } catch (e) {}
  S.audio = null;
}

function makeNeonTexture(text) {
  return canvasTex(1024, 256, (x, w, h) => {
    x.clearRect(0, 0, w, h);
    x.fillStyle = "rgba(3,6,12,0.82)";
    x.fillRect(0, 0, w, h);
    x.strokeStyle = "rgba(255,255,255,0.16)";
    x.lineWidth = 6;
    x.strokeRect(12, 12, w - 24, h - 24);
    x.font = "700 92px Rajdhani, Arial, sans-serif";
    x.textAlign = "center";
    x.textBaseline = "middle";
    x.shadowColor = "#ffb347";
    x.shadowBlur = 28;
    x.fillStyle = "#ffd7a0";
    x.fillText(text, w / 2, h / 2 + 4);
    x.shadowBlur = 4;
    x.strokeStyle = "#ff8a2a";
    x.lineWidth = 2;
    x.strokeText(text, w / 2, h / 2 + 4);
  });
}

function addRealisticGarage(scene, renderer) {
  const disposable = [];
  const texDisposable = [];
  const addDisposable = (obj) => {
    disposable.push(obj);
    return obj;
  };
  const addTexture = (tx) => {
    texDisposable.push(tx);
    return tx;
  };

  const pmrem = new THREE.PMREMGenerator(renderer);
  const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = env;

  const concrete = addTexture(texConcrete());
  const wallTex = addTexture(texWallPanels());
  const liftTex = addTexture(texLiftDeck());

  const floor = addDisposable(
    new THREE.Mesh(
      new THREE.PlaneGeometry(18, 12),
      new THREE.MeshStandardMaterial({
        map: concrete,
        bumpMap: concrete,
        bumpScale: 0.032,
        roughness: 0.88,
        metalness: 0.02,
        color: 0xb7bcc4,
      }),
    ),
  );
  floor.rotation.x = -Math.PI / 2;
  floor.position.set(0, -0.012, 0.35);
  floor.receiveShadow = true;
  scene.add(floor);

  const lift = addDisposable(
    new THREE.Mesh(
      new THREE.BoxGeometry(4.7, 0.075, 1.55),
      new THREE.MeshPhysicalMaterial({
        map: liftTex,
        color: 0x8d97a6,
        metalness: 0.82,
        roughness: 0.28,
        clearcoat: 0.35,
        clearcoatRoughness: 0.18,
      }),
    ),
  );
  lift.position.set(0.03, 0.026, 0.02);
  lift.castShadow = true;
  lift.receiveShadow = true;
  scene.add(lift);

  const oil = addDisposable(
    new THREE.Mesh(
      new THREE.CircleGeometry(0.7, 48),
      new THREE.MeshPhysicalMaterial({
        color: 0x020408,
        metalness: 0.25,
        roughness: 0.12,
        transparent: true,
        opacity: 0.38,
        clearcoat: 1,
        clearcoatRoughness: 0.05,
      }),
    ),
  );
  oil.rotation.x = -Math.PI / 2;
  oil.position.set(-0.28, 0.067, 0.16);
  oil.scale.set(1.8, 0.45, 1);
  scene.add(oil);

  const backWall = addDisposable(
    new THREE.Mesh(
      new THREE.PlaneGeometry(11, 4.2),
      new THREE.MeshStandardMaterial({
        map: wallTex,
        bumpMap: wallTex,
        bumpScale: 0.018,
        roughness: 0.7,
        metalness: 0.35,
        color: 0x9aa6b8,
      }),
    ),
  );
  backWall.position.set(0, 2.05, -3.1);
  backWall.receiveShadow = true;
  scene.add(backWall);

  const leftWall = addDisposable(backWall.clone());
  leftWall.material = backWall.material;
  leftWall.rotation.y = Math.PI / 2;
  leftWall.position.set(-4.3, 2.05, 0.9);
  leftWall.receiveShadow = true;
  scene.add(leftWall);

  const neonTex = addTexture(makeNeonTexture("HOLO GARAGE"));
  const neon = addDisposable(
    new THREE.Mesh(
      new THREE.PlaneGeometry(2.25, 0.56),
      new THREE.MeshBasicMaterial({
        map: neonTex,
        transparent: true,
        opacity: 0.95,
      }),
    ),
  );
  neon.position.set(-1.95, 2.55, -3.075);
  scene.add(neon);

  const signGlow = addDisposable(new THREE.PointLight(0xff9f35, 1.65, 5.8));
  signGlow.position.set(-1.95, 2.35, -2.45);
  scene.add(signGlow);

  for (const x of [-1.25, 1.25]) {
    const panel = addDisposable(
      new THREE.Mesh(
        new THREE.PlaneGeometry(1.45, 0.32),
        new THREE.MeshBasicMaterial({
          color: 0xf4f1e7,
          transparent: true,
          opacity: 0.45,
          side: THREE.DoubleSide,
        }),
      ),
    );
    panel.rotation.x = Math.PI / 2;
    panel.position.set(x, 3.18, 0.15);
    scene.add(panel);
  }

  const dustGeo = new THREE.BufferGeometry();
  const dust = [];
  for (let i = 0; i < 180; i++) {
    dust.push(
      (Math.random() - 0.5) * 7,
      0.55 + Math.random() * 2.5,
      -2.5 + Math.random() * 5,
    );
  }
  dustGeo.setAttribute("position", new THREE.Float32BufferAttribute(dust, 3));
  const dustMat = new THREE.PointsMaterial({
    color: 0xffe2b8,
    size: 0.011,
    transparent: true,
    opacity: 0.22,
    depthWrite: false,
  });
  const dustPoints = addDisposable(new THREE.Points(dustGeo, dustMat));
  scene.add(dustPoints);

  return {
    dust: dustPoints,
    dispose() {
      disposable.forEach((obj) => {
        scene.remove(obj);
        obj.geometry?.dispose?.();
        if (obj.material && obj.material !== backWall.material) {
          obj.material.dispose?.();
        }
      });
      backWall.material.dispose();
      texDisposable.forEach((tx) => tx.dispose());
      env.dispose();
      pmrem.dispose();
    },
  };
}

/* ================= COMPONENT ================= */

export default function ChopperAnatomy() {
  const mountRef = useRef(null);
  const sceneRef = useRef(null);
  const [era, setEra] = useState("knuckle");
  const [builder, setBuilder] = useState("larry");
  const [paint, setPaint] = useState("greaseMonkey");
  const [holo, setHolo] = useState(false);
  const [exploded, setExploded] = useState(false);
  const [running, setRunning] = useState(false);
  const [selected, setSelected] = useState(null);
  const [typedName, setTypedName] = useState("");
  const [showIntro, setShowIntro] = useState(true);
  const [showCoach, setShowCoach] = useState(true);
  const [showHelp, setShowHelp] = useState(false);
  const [mobileBuildOpen, setMobileBuildOpen] = useState(false);
  const [cardOpen, setCardOpen] = useState(true);
  const [webglError, setWebglError] = useState(false);
  const [lesson, setLesson] = useState(null); // {ch, phase:'intro'|'steps'|'done'|'grad', step}
  const [quizFB, setQuizFB] = useState(null); // {s:'ok'} | {s:'no', name}
  const selectedRef = useRef(null);
  const holoRef = useRef(false);
  holoRef.current = holo;
  const lessonRef = useRef(null);
  lessonRef.current = lesson;
  const quizFBRef = useRef(null);
  quizFBRef.current = quizFB;

  useEffect(() => {
    if (window.matchMedia("(max-width: 760px)").matches) {
      setCardOpen(false);
    }
  }, []);

  /* --- one-time scene setup --- */
  useEffect(() => {
    const mount = mountRef.current;
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x070a10);
    scene.fog = new THREE.FogExp2(0x070a10, 0.032);

    const camera = new THREE.PerspectiveCamera(46, 1, 0.1, 100);
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true });
      setWebglError(false);
    } catch (error) {
      setWebglError(true);
      sceneRef.current = null;
      return undefined;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    mount.appendChild(renderer.domElement);

    let garage;
    try {
      garage = addRealisticGarage(scene, renderer);
    } catch (error) {
      setWebglError(true);
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
      sceneRef.current = null;
      return undefined;
    }

    scene.add(new THREE.HemisphereLight(0xcbd8ee, 0x11151d, 0.5));
    const key = new THREE.SpotLight(0xfff3de, 4.2, 9, 0.62, 0.52, 1.1);
    key.position.set(2.8, 4.3, 2.4);
    key.target.position.set(-0.1, 0.72, 0);
    key.castShadow = true;
    key.shadow.mapSize.set(2048, 2048);
    key.shadow.bias = -0.00045;
    scene.add(key, key.target);
    const rim = new THREE.PointLight(0x9fc7ff, 1.45, 9);
    rim.position.set(-2.8, 1.8, -2.1);
    const warm = new THREE.PointLight(0xffbf75, 1.2, 8);
    warm.position.set(2.2, 1.35, 2.35);
    const accentLight = new THREE.PointLight(0xffb347, 1.7, 8);
    accentLight.position.set(-1.5, 0.78, 2.35);
    scene.add(rim, warm, accentLight);

    const ring = new THREE.Mesh(
      new THREE.RingGeometry(2.2, 2.26, 64),
      new THREE.MeshBasicMaterial({
        color: 0xffb347,
        transparent: true,
        opacity: 0.14,
        side: THREE.DoubleSide,
      }),
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.005;
    scene.add(ring);

    // soft ground shadow
    const shadowTex = canvasTex(256, 256, (x, w, h) => {
      const g2 = x.createRadialGradient(w / 2, h / 2, 10, w / 2, h / 2, w / 2);
      g2.addColorStop(0, "rgba(0,0,0,0.55)");
      g2.addColorStop(1, "rgba(0,0,0,0)");
      x.fillStyle = g2;
      x.fillRect(0, 0, w, h);
    });
    const shadow = new THREE.Mesh(
      new THREE.CircleGeometry(1.9, 40),
      new THREE.MeshBasicMaterial({
        map: shadowTex,
        transparent: true,
        depthWrite: false,
      }),
    );
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.y = 0.003;
    shadow.scale.set(1.35, 1, 1);
    scene.add(shadow);

    const ctrl = {
      target: new THREE.Vector3(0.1, 0.85, 0),
      theta: 0.55,
      phi: 1.18,
      radius: 4.8,
      goal: { tx: 0.1, ty: 0.85, tz: 0, theta: 0.55, phi: 1.18, radius: 4.8 },
    };

    const S = {
      scene,
      camera,
      renderer,
      garage,
      ctrl,
      ring,
      accentLight,
      bike: null,
      parts: null,
      textures: [],
      raycaster: new THREE.Raycaster(),
      pointers: new Map(),
      downPos: null,
      moved: false,
      lastInput: performance.now(),
      pinchDist: 0,
      clock: new THREE.Clock(),
      dead: false,
      portrait: false,
      expT: 0,
      exploded: false,
      running: false,
      audio: null,
    };
    sceneRef.current = S;

    const el = renderer.domElement;
    el.style.touchAction = "none";
    el.style.cursor = "grab";

    const onDown = (e) => {
      el.setPointerCapture(e.pointerId);
      S.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      S.downPos = { x: e.clientX, y: e.clientY };
      S.moved = false;
      S.lastInput = performance.now();
      el.style.cursor = "grabbing";
      if (S.pointers.size === 2) {
        const [a, b] = [...S.pointers.values()];
        S.pinchDist = Math.hypot(a.x - b.x, a.y - b.y);
      }
    };
    const onMove = (e) => {
      if (!S.pointers.has(e.pointerId)) return;
      const prev = S.pointers.get(e.pointerId);
      const dx = e.clientX - prev.x,
        dy = e.clientY - prev.y;
      S.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      S.lastInput = performance.now();
      if (
        Math.abs(e.clientX - (S.downPos?.x ?? 0)) +
          Math.abs(e.clientY - (S.downPos?.y ?? 0)) >
        8
      )
        S.moved = true;
      if (S.pointers.size === 1) {
        S.ctrl.goal.theta -= dx * 0.0055;
        S.ctrl.goal.phi = Math.min(
          1.46,
          Math.max(0.28, S.ctrl.goal.phi - dy * 0.004),
        );
      } else if (S.pointers.size === 2) {
        const [a, b] = [...S.pointers.values()];
        const dd = Math.hypot(a.x - b.x, a.y - b.y);
        if (S.pinchDist > 0) {
          S.ctrl.goal.radius = Math.min(
            10,
            Math.max(0.8, S.ctrl.goal.radius * (S.pinchDist / dd)),
          );
        }
        S.pinchDist = dd;
      }
    };
    const pickPart = (cx, cy) => {
      const rect = el.getBoundingClientRect();
      // 9-point "fat finger" sampling — center ray plus a ring around the tap
      const offsets = [
        [0, 0],
        [12, 0],
        [-12, 0],
        [0, 12],
        [0, -12],
        [9, 9],
        [-9, 9],
        [9, -9],
        [-9, -9],
      ];
      const candidates = {};
      for (let i = 0; i < offsets.length; i++) {
        const nx = ((cx + offsets[i][0] - rect.left) / rect.width) * 2 - 1;
        const ny = -((cy + offsets[i][1] - rect.top) / rect.height) * 2 + 1;
        S.raycaster.setFromCamera(new THREE.Vector2(nx, ny), camera);
        const hits = S.raycaster.intersectObjects(S.bike.children, true);
        for (const h of hits) {
          if (!h.object.isMesh) continue; // never pick the edge outlines
          let o = h.object;
          while (o && !o.userData.partId) o = o.parent;
          if (!o?.userData.partId) continue;
          const pid = o.userData.partId;
          const d = h.distance + (i === 0 ? 0 : 0.15); // dead-center taps win ties
          if (candidates[pid] === undefined || d < candidates[pid])
            candidates[pid] = d;
          break; // nearest visible part for this ray only
        }
      }
      let id = null,
        best = Infinity;
      for (const pid in candidates) {
        if (candidates[pid] < best) {
          best = candidates[pid];
          id = pid;
        }
      }
      return { id, candidates };
    };

    const onUp = (e) => {
      S.pointers.delete(e.pointerId);
      el.style.cursor = "grab";
      if (!S.moved && S.downPos && S.bike) {
        const res = pickPart(e.clientX, e.clientY);
        selectPartExternal(res.id, res.candidates);
      }
      S.downPos = null;
    };
    const onWheel = (e) => {
      e.preventDefault();
      S.lastInput = performance.now();
      S.ctrl.goal.radius = Math.min(
        10,
        Math.max(0.8, S.ctrl.goal.radius * (1 + e.deltaY * 0.0011)),
      );
    };
    el.addEventListener("pointerdown", onDown);
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerup", onUp);
    el.addEventListener("pointercancel", onUp);
    el.addEventListener("wheel", onWheel, { passive: false });

    const resize = () => {
      const w = mount.clientWidth,
        h = mount.clientHeight;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      S.portrait = w / h < 0.85;
      camera.fov = S.portrait ? 54 : 46;
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(mount);

    const ease = (t) => t * t * (3 - 2 * t);

    let frameId = 0;
    const animate = () => {
      if (S.dead) return;
      frameId = requestAnimationFrame(animate);
      const c = S.ctrl,
        g = c.goal;
      const t = S.clock.getElapsedTime();

      if (!selectedRef.current && performance.now() - S.lastInput > 4000)
        g.theta += 0.0022;

      const k = 0.075;
      c.theta += (g.theta - c.theta) * k;
      c.phi += (g.phi - c.phi) * k;
      c.radius += (g.radius - c.radius) * k;
      c.target.x += (g.tx - c.target.x) * k;
      c.target.y += (g.ty - c.target.y) * k;
      c.target.z += (g.tz - c.target.z) * k;

      camera.position.set(
        c.target.x + c.radius * Math.sin(c.phi) * Math.sin(c.theta),
        c.target.y + c.radius * Math.cos(c.phi),
        c.target.z + c.radius * Math.sin(c.phi) * Math.cos(c.theta),
      );
      camera.lookAt(c.target);

      // exploded-view animation
      S.expT += ((S.exploded ? 1 : 0) - S.expT) * 0.06;
      const et = ease(Math.min(Math.max(S.expT, 0), 1));
      if (S.parts) {
        for (const id of Object.keys(S.parts)) {
          const P = S.parts[id];
          P.group.position.copy(P.off).multiplyScalar(et);
        }
      }

      // engine running: vibration + firing glow
      if (S.bike) {
        if (S.running) {
          S.bike.position.y = (Math.random() - 0.5) * 0.006;
          S.bike.rotation.z = (Math.random() - 0.5) * 0.0028;
          const p = t % 0.74;
          const glow =
            Math.max(
              Math.exp(-p * 11),
              Math.exp(-Math.max(p - 0.27, 0) * 11) * (p >= 0.27 ? 1 : 0),
            ) * 0.95;
          const exP = S.parts?.exhaust;
          if (exP?.matCache.hot) exP.matCache.hot.emissiveIntensity = glow;
        } else {
          S.bike.position.y = 0;
          S.bike.rotation.z = 0;
        }
      }

      // selected pulse
      const sel = selectedRef.current;
      if (sel && S.parts?.[sel]) {
        const pulse = 0.4 + Math.sin(t * 4.2) * 0.18;
        const P = S.parts[sel];
        P.matsList.forEach((m) => {
          if (!m.userData.base.keep) m.emissiveIntensity = pulse;
        });
        P.edgeMat.opacity = 0.8 + Math.sin(t * 4.2) * 0.18;
      }
      S.ring.rotation.z = t * 0.08;
      if (S.garage?.dust) {
        S.garage.dust.rotation.y = Math.sin(t * 0.12) * 0.035;
        S.garage.dust.position.y = Math.sin(t * 0.28) * 0.025;
      }
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      S.dead = true;
      stopAudio(S);
      cancelAnimationFrame(frameId);
      ro.disconnect();
      el.removeEventListener("pointerdown", onDown);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerup", onUp);
      el.removeEventListener("pointercancel", onUp);
      el.removeEventListener("wheel", onWheel);
      renderer.dispose();
      S.garage?.dispose();
      if (el.parentNode === mount) mount.removeChild(el);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* paint/x-ray/selection visual state, applied in one pass */
  const refreshVisuals = useCallback((selId) => {
    const S = sceneRef.current;
    if (!S?.parts) return;
    const isHolo = holoRef.current;
    for (const pid of Object.keys(S.parts)) {
      const P = S.parts[pid];
      const isSel = pid === selId;
      const dim = selId && !isSel;
      P.matsList.forEach((m) => {
        const b = m.userData.base;
        if (isHolo && !b.keep) {
          m.color.setHex(0x0e1726);
          m.metalness = 0.9;
          m.roughness = 0.3;
          if ("clearcoat" in m) m.clearcoat = 0.15;
          if ("reflectivity" in m) m.reflectivity = 0.5;
          m.emissiveIntensity = 0.14;
          if (m.map) {
            m.map = null;
            m.needsUpdate = true;
          }
        } else {
          m.color.setHex(b.color);
          m.metalness = b.metalness;
          m.roughness = b.roughness;
          if ("clearcoat" in m) m.clearcoat = b.clearcoat;
          if ("clearcoatRoughness" in m)
            m.clearcoatRoughness = b.clearcoatRoughness;
          if ("reflectivity" in m) m.reflectivity = b.reflectivity;
          m.emissiveIntensity = b.ei;
          if (b.map && m.map !== b.map) {
            m.map = b.map;
            m.needsUpdate = true;
          }
        }
        m.opacity = dim ? 0.12 : 1;
        if (isSel && !b.keep) m.emissiveIntensity = 0.45;
      });
      P.edgeMat.opacity = isSel ? 0.9 : dim ? 0.06 : isHolo ? 0.55 : 0.12;
    }
  }, []);

  const setHomeView = useCallback(() => {
    const S = sceneRef.current;
    if (!S) return;
    const g = S.ctrl.goal;
    const extra = S.exploded ? 1.6 : 0;
    if (S.portrait) {
      g.tx = 0.1;
      g.ty = 0.55;
      g.tz = 0;
      g.radius = 6.4 + extra;
      g.phi = 1.22;
    } else {
      g.tx = 0.1;
      g.ty = 0.85;
      g.tz = 0;
      g.radius = 4.8 + extra;
      g.phi = 1.18;
    }
  }, []);

  /* --- build / rebuild --- */
  useEffect(() => {
    const S = sceneRef.current;
    if (!S) return;
    if (S.bike) {
      S.scene.remove(S.bike);
      S.bike.traverse((o) => {
        if (o.geometry) o.geometry.dispose();
        if (o.material)
          (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) =>
            m.dispose(),
          );
      });
      S.textures.forEach((tx) => tx.dispose());
    }
    const { root, parts, textures } = buildBike(era, builder, paint);
    S.scene.add(root);
    S.bike = root;
    S.parts = parts;
    S.textures = textures;
    S.accentLight.color.setHex(ERAS[era].accent);
    S.ring.material.color.setHex(ERAS[era].accent);
    selectedRef.current = null;
    setSelected(null);
    refreshVisuals(null);
    setHomeView();
  }, [era, builder, paint, refreshVisuals, setHomeView]);

  /* x-ray toggle */
  useEffect(() => {
    refreshVisuals(selectedRef.current);
  }, [holo, refreshVisuals]);

  /* explode toggle */
  useEffect(() => {
    const S = sceneRef.current;
    if (!S) return;
    S.exploded = exploded;
    if (!selectedRef.current) setHomeView();
  }, [exploded, setHomeView]);

  /* engine start/stop */
  useEffect(() => {
    const S = sceneRef.current;
    if (!S) return;
    S.running = running;
    if (running) startAudio(S);
    else {
      stopAudio(S);
      const exP = S.parts?.exhaust;
      if (exP?.matCache.hot) exP.matCache.hot.emissiveIntensity = 0;
    }
  }, [running]);

  /* --- selection --- */
  const applySelection = useCallback(
    (id) => {
      const S = sceneRef.current;
      if (!S?.parts) return;
      selectedRef.current = id;
      refreshVisuals(id);
      if (id && S.parts[id]) {
        const P = S.parts[id];
        const box = new THREE.Box3().setFromObject(P.group);
        const center = new THREE.Vector3();
        box.getCenter(center);
        const g = S.ctrl.goal;
        g.tx = center.x;
        g.tz = center.z;
        if (S.portrait) {
          g.ty = center.y - 0.22;
          g.radius = Math.min(3.8, Math.max(1.3, P.radius * 2.0));
        } else {
          g.ty = center.y;
          g.radius = Math.min(3.2, Math.max(1.0, P.radius * 1.55));
        }
        g.phi = Math.min(1.32, Math.max(0.85, g.phi));
        setCardOpen(true);
      }
      setSelected(id);
    },
    [refreshVisuals],
  );

  const handleTap = useCallback(
    (id) => {
      const L = lessonRef.current;
      if (L && L.phase === "steps") {
        const st = CHAPTERS[L.ch].steps[L.step];
        if (st.quiz) {
          if (!id || quizFBRef.current?.s === "ok") return;
          if (id === st.quiz.answer) {
            setQuizFB({ s: "ok" });
            applySelection(id);
          } else {
            setQuizFB({ s: "no", name: PART_INFO[id].name });
          }
          return;
        }
      }
      applySelection(id);
    },
    [applySelection],
  );

  const selRefFn = useRef(handleTap);
  selRefFn.current = handleTap;
  function selectPartExternal(id) {
    selRefFn.current(id);
  }

  const resetView = useCallback(() => {
    applySelection(null);
    setHomeView();
  }, [applySelection, setHomeView]);

  const zoomBy = useCallback((factor) => {
    const S = sceneRef.current;
    if (!S) return;
    S.lastInput = performance.now();
    S.ctrl.goal.radius = Math.min(
      10,
      Math.max(0.75, S.ctrl.goal.radius * factor),
    );
  }, []);

  const orbitBy = useCallback((thetaDelta, phiDelta = 0) => {
    const S = sceneRef.current;
    if (!S) return;
    S.lastInput = performance.now();
    S.ctrl.goal.theta += thetaDelta;
    S.ctrl.goal.phi = Math.min(
      1.46,
      Math.max(0.28, S.ctrl.goal.phi + phiDelta),
    );
  }, []);

  const setViewAngle = useCallback((theta, phi = 1.14) => {
    const S = sceneRef.current;
    if (!S) return;
    S.lastInput = performance.now();
    S.ctrl.goal.theta = theta;
    S.ctrl.goal.phi = phi;
  }, []);

  const pickBuilder = (b) => {
    setBuilder(b);
    const dp = BUILDERS[b].defaultPaint;
    if (dp) setPaint(dp);
  };

  /* --- Garage School --- */
  const startLesson = useCallback(() => {
    setEra("knuckle");
    setBuilder("larry");
    setPaint("greaseMonkey");
    setRunning(false);
    setHolo(false);
    setExploded(false);
    setQuizFB(null);
    setMobileBuildOpen(false);
    setShowIntro(false);
    setLesson({ ch: 0, phase: "intro", step: 0 });
  }, []);

  const exitLesson = useCallback(() => {
    setLesson(null);
  }, []);

  const lessonNext = useCallback(() => {
    setLesson((L) => {
      if (!L) return L;
      if (L.phase === "intro") return { ...L, phase: "steps", step: 0 };
      if (L.phase === "steps") {
        const last = CHAPTERS[L.ch].steps.length - 1;
        if (L.step < last) return { ...L, step: L.step + 1 };
        return { ...L, phase: "done" };
      }
      if (L.phase === "done") {
        if (L.ch < CHAPTERS.length - 1)
          return { ch: L.ch + 1, phase: "intro", step: 0 };
        return { ...L, phase: "grad" };
      }
      return L;
    });
  }, []);

  const lessonBack = useCallback(() => {
    setLesson((L) => {
      if (!L || L.phase !== "steps" || L.step === 0) return L;
      return { ...L, step: L.step - 1 };
    });
  }, []);

  /* drives each lesson step: swaps era/builder/paint, flies the camera */
  useEffect(() => {
    if (!lesson) return;
    if (lesson.phase !== "steps") {
      setQuizFB(null);
      applySelection(null);
      setHomeView();
      return;
    }
    const st = CHAPTERS[lesson.ch].steps[lesson.step];
    const needsRebuild =
      (st.era && st.era !== era) ||
      (st.builder && st.builder !== builder) ||
      (st.paint && st.paint !== paint);
    if (st.era && st.era !== era) setEra(st.era);
    if (st.builder && st.builder !== builder) {
      setBuilder(st.builder);
      const dp = BUILDERS[st.builder].defaultPaint;
      if (dp && !st.paint) setPaint(dp);
    }
    if (st.paint && st.paint !== paint) setPaint(st.paint);
    if (st.run !== undefined) setRunning(st.run);
    if (!needsRebuild) {
      if (st.quiz || !st.part) {
        applySelection(null);
        setHomeView();
      } else {
        applySelection(st.part);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lesson, era, builder, paint]);

  /* reset quiz feedback whenever the step changes */
  useEffect(() => {
    setQuizFB(null);
  }, [lesson?.ch, lesson?.step]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (
        e.defaultPrevented ||
        ["INPUT", "TEXTAREA", "SELECT"].includes(e.target?.tagName)
      )
        return;
      if (e.key === "Escape") {
        setShowHelp(false);
        if (!lessonRef.current) resetView();
        return;
      }
      if (lessonRef.current) return;
      if (e.key === "+" || e.key === "=") {
        e.preventDefault();
        zoomBy(0.82);
      } else if (e.key === "-" || e.key === "_") {
        e.preventDefault();
        zoomBy(1.18);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        orbitBy(0.34);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        orbitBy(-0.34);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        orbitBy(0, -0.16);
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        orbitBy(0, 0.16);
      } else if (e.key.toLowerCase() === "h") {
        e.preventDefault();
        resetView();
      } else if (e.key.toLowerCase() === "x") {
        e.preventDefault();
        setHolo((v) => !v);
      } else if (e.key.toLowerCase() === "e") {
        e.preventDefault();
        setExploded((v) => !v);
      } else if (e.key.toLowerCase() === "s") {
        e.preventDefault();
        setRunning((v) => !v);
      } else if (e.key === "?" || e.key.toLowerCase() === "g") {
        e.preventDefault();
        setShowHelp((v) => !v);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [orbitBy, resetView, zoomBy]);

  /* typewriter */
  useEffect(() => {
    if (!selected) {
      setTypedName("");
      return;
    }
    const full = PART_INFO[selected].name.toUpperCase();
    let i = 0;
    setTypedName("");
    const iv = setInterval(() => {
      i++;
      setTypedName(full.slice(0, i));
      if (i >= full.length) clearInterval(iv);
    }, 24);
    return () => clearInterval(iv);
  }, [selected]);

  const E = ERAS[era];
  const B = BUILDERS[builder];
  const info = selected ? PART_INFO[selected] : null;
  const builderNote = selected ? BUILDER_NOTES[builder]?.[selected] : null;
  const acc = E.accentCss;
  const idx = selected ? PART_ORDER.indexOf(selected) : -1;
  const goPart = (step) => {
    const n = PART_ORDER.length;
    applySelection(PART_ORDER[idx < 0 ? 0 : (idx + step + n) % n]);
  };

  return (
    <div
      className={`ca-root ${showCoach && !lesson && !showIntro ? "coach-on" : ""} ${mobileBuildOpen ? "mobile-build-open" : ""}`}
      style={{ "--acc": acc }}
    >
      <style>{`
        .ca-root { position:fixed; inset:0; background:#060a13; overflow:hidden;
          font-family:'Rajdhani',system-ui,sans-serif; color:#e9eef7; }
        .ca-canvas { position:absolute; inset:0; }
        .ca-webgl { position:absolute; left:50%; top:50%; transform:translate(-50%,-50%);
          width:min(420px, calc(100vw - 32px)); z-index:30; pointer-events:auto;
          background:rgba(8,13,25,.94); border:1px solid color-mix(in srgb, var(--acc) 48%, #1d2c48);
          padding:18px; text-align:center; backdrop-filter:blur(12px); }
        .ca-webgl h2 { margin:0 0 8px; color:var(--acc); font-size:21px; letter-spacing:.1em; }
        .ca-webgl p { margin:0; color:#cdd7e8; font-size:14px; line-height:1.45; }
        .ca-vignette { position:absolute; inset:0; pointer-events:none;
          background:radial-gradient(ellipse at 50% 42%, transparent 55%, rgba(3,5,10,.72) 100%); }
        .ca-scan { position:absolute; inset:0; pointer-events:none; opacity:.04; mix-blend-mode:screen;
          background:repeating-linear-gradient(0deg, #fff 0px, #fff 1px, transparent 1px, transparent 4px); }

        .ca-top { position:absolute; top:0; left:0; right:0; padding:14px 16px 0;
          display:flex; justify-content:space-between; align-items:flex-start; pointer-events:none; }
        .ca-brand { pointer-events:auto; max-width:72vw; }
        .ca-eyebrow { font-family:'IBM Plex Mono',monospace; font-size:10px; letter-spacing:.3em;
          color:var(--acc); text-transform:uppercase; }
        .ca-title { font-size:clamp(19px,3vw,30px); font-weight:700; letter-spacing:.12em; line-height:1;
          margin-top:3px; text-transform:uppercase; }
        .ca-title em { font-style:normal; color:var(--acc); }
        .ca-sub { font-family:'IBM Plex Mono',monospace; font-size:9.5px; color:#7d8aa5; margin-top:4px; letter-spacing:.07em; }

        .ca-row { display:flex; gap:6px; margin-top:9px; pointer-events:auto; flex-wrap:wrap; align-items:center; }
        .ca-rowlbl { font-family:'IBM Plex Mono',monospace; font-size:8.5px; letter-spacing:.22em;
          color:#62708c; width:46px; }
        .ca-chip { background:rgba(10,16,30,.74); border:1px solid #233452; color:#aebad1;
          font-family:'Rajdhani'; font-weight:600; letter-spacing:.1em; font-size:11px;
          padding:6px 9px 5px; cursor:pointer; backdrop-filter:blur(6px);
          clip-path:polygon(7px 0,100% 0,100% calc(100% - 7px),calc(100% - 7px) 100%,0 100%,0 7px);
          transition:all .16s; text-align:left; }
        .ca-chip small { display:block; font-family:'IBM Plex Mono',monospace; font-size:8px;
          letter-spacing:.05em; color:#62708c; margin-top:1px; }
        .ca-chip:hover { border-color:var(--acc); color:#fff; }
        .ca-chip.on { border-color:var(--acc); color:#fff;
          box-shadow:0 0 16px color-mix(in srgb, var(--acc) 32%, transparent), inset 0 0 12px color-mix(in srgb, var(--acc) 12%, transparent); }
        .ca-chip.on small { color:var(--acc); }
        .ca-sw { width:26px; height:26px; border-radius:50%; border:2px solid #2b3d60; cursor:pointer;
          padding:0; transition:all .15s; }
        .ca-sw.on { border-color:#fff; box-shadow:0 0 12px color-mix(in srgb, var(--acc) 60%, transparent); transform:scale(1.12); }
        .ca-swlbl { font-family:'IBM Plex Mono',monospace; font-size:9px; color:#8fa0bf; letter-spacing:.1em; }

        .ca-hud { position:absolute; right:16px; top:16px; text-align:right; pointer-events:auto; }
        .ca-hints { font-family:'IBM Plex Mono',monospace; font-size:9.5px; color:#62708c;
          letter-spacing:.1em; line-height:1.8; margin-bottom:10px; }
        .ca-hints b { color:var(--acc); font-weight:500; }
        .ca-quick { display:grid; grid-template-columns:repeat(3, 38px); gap:6px; justify-content:end;
          margin:2px 0 8px auto; }
        .ca-quick button { width:38px; height:34px; background:rgba(10,16,30,.82);
          border:1px solid #233452; color:#c8d4e8; font-family:'IBM Plex Mono',monospace;
          font-size:14px; line-height:1; cursor:pointer; transition:all .15s;
          display:flex; align-items:center; justify-content:center; }
        .ca-quick button:hover { border-color:var(--acc); color:#fff;
          box-shadow:0 0 12px color-mix(in srgb, var(--acc) 24%, transparent); }
        .ca-quick button.on { border-color:var(--acc); color:var(--acc); }
        .ca-ctl { display:block; width:128px; margin:0 0 6px auto; background:rgba(10,16,30,.78);
          border:1px solid #233452; color:#aebad1; font-family:'IBM Plex Mono',monospace; font-size:9.5px;
          letter-spacing:.12em; padding:8px 6px; cursor:pointer; transition:all .15s;
          clip-path:polygon(7px 0,100% 0,100% 100%,0 100%,0 7px); }
        .ca-ctl:hover { border-color:var(--acc); color:#fff; }
        .ca-ctl.on { border-color:var(--acc); color:var(--acc);
          box-shadow:0 0 14px color-mix(in srgb, var(--acc) 30%, transparent); }
        .ca-ctl.eng.on { border-color:#ff5a1f; color:#ff8a55;
          box-shadow:0 0 14px rgba(255,90,31,.4); }

        .ca-coach { position:absolute; left:50%; bottom:16px; transform:translateX(-50%);
          width:min(430px, calc(100vw - 460px)); min-width:300px; z-index:8; pointer-events:auto;
          background:rgba(8,13,25,.88); border:1px solid color-mix(in srgb, var(--acc) 42%, #1d2c48);
          backdrop-filter:blur(10px); padding:10px 12px;
          clip-path:polygon(10px 0,100% 0,100% calc(100% - 10px),calc(100% - 10px) 100%,0 100%,0 10px);
          animation:caIn .28s cubic-bezier(.2,.9,.3,1); }
        .ca-coach-top { display:flex; align-items:center; justify-content:space-between; gap:10px;
          color:var(--acc); font-family:'IBM Plex Mono',monospace; font-size:9px; letter-spacing:.22em; }
        .ca-coach-x { width:24px; height:24px; border:1px solid #2a3c5e; background:rgba(18,28,50,.75);
          color:#9fadc6; cursor:pointer; font-family:'IBM Plex Mono',monospace; }
        .ca-coach-x:hover { border-color:var(--acc); color:#fff; }
        .ca-tips { display:grid; grid-template-columns:repeat(3, 1fr); gap:7px; margin-top:8px; }
        .ca-tip { border-left:2px solid color-mix(in srgb, var(--acc) 55%, #2a3c5e);
          padding-left:8px; min-width:0; }
        .ca-tip b { display:block; font-family:'IBM Plex Mono',monospace; color:#e9eef7;
          font-size:9px; letter-spacing:.12em; margin-bottom:2px; }
        .ca-tip span { display:block; color:#91a0bb; font-size:12px; line-height:1.25; }

        .ca-help { position:absolute; right:158px; top:16px; width:min(430px, calc(100vw - 340px));
          z-index:18; pointer-events:auto; background:rgba(8,13,25,.94); backdrop-filter:blur(14px);
          border:1px solid color-mix(in srgb, var(--acc) 48%, #1d2c48); padding:14px;
          animation:caIn .24s cubic-bezier(.2,.9,.3,1); }
        .ca-help-head { display:flex; align-items:center; justify-content:space-between; gap:10px;
          margin-bottom:10px; }
        .ca-help-head h3 { margin:0; font-size:18px; letter-spacing:.1em; }
        .ca-help-head button { width:28px; height:28px; border:1px solid #2a3c5e;
          background:rgba(18,28,50,.75); color:#aebad1; cursor:pointer; }
        .ca-help-head button:hover { border-color:var(--acc); color:#fff; }
        .ca-help-grid { display:grid; grid-template-columns:1fr 1fr; gap:9px; }
        .ca-help-card { background:rgba(12,19,35,.72); border:1px solid #1d2c48;
          padding:10px; }
        .ca-help-card h4 { margin:0 0 7px; font-family:'IBM Plex Mono',monospace; font-size:9px;
          letter-spacing:.2em; color:var(--acc); }
        .ca-help-card p { margin:0; color:#cdd7e8; font-size:13px; line-height:1.35; }
        .ca-keys { display:flex; flex-wrap:wrap; gap:5px; margin-top:7px; }
        .ca-keys kbd { border:1px solid #334868; background:#0d1628; color:#e9eef7;
          font-family:'IBM Plex Mono',monospace; font-size:10px; padding:3px 5px; }
        .ca-help-actions { display:flex; gap:6px; margin-top:9px; }
        .ca-help-actions button { flex:1; background:rgba(18,28,50,.8); border:1px solid #2a3c5e;
          color:#aebad1; font-family:'IBM Plex Mono',monospace; font-size:9px; letter-spacing:.12em;
          padding:7px 4px; cursor:pointer; }
        .ca-help-actions button:hover { border-color:var(--acc); color:#fff; }

        .ca-list { position:absolute; left:16px; bottom:14px; width:206px; max-height:42vh;
          overflow-y:auto; pointer-events:auto;
          background:rgba(8,13,25,.78); border:1px solid #1d2c48; backdrop-filter:blur(8px);
          clip-path:polygon(12px 0,100% 0,100% 100%,0 100%,0 12px); padding:11px 9px 9px; }
        .ca-list::-webkit-scrollbar { width:3px; } .ca-list::-webkit-scrollbar-thumb { background:#2a3c5e; }
        .ca-list h4 { font-family:'IBM Plex Mono',monospace; font-size:9px; letter-spacing:.26em;
          color:var(--acc); margin:0 0 7px 4px; font-weight:500; }
        .ca-li { display:block; width:100%; text-align:left; background:none; border:none; color:#9fadc6;
          font-family:'Rajdhani'; font-weight:600; font-size:12.5px; letter-spacing:.06em;
          padding:3.5px 6px; cursor:pointer; border-left:2px solid transparent; transition:all .14s; }
        .ca-li:hover { color:#fff; border-left-color:#3a517d; }
        .ca-li.on { color:var(--acc); border-left-color:var(--acc);
          background:linear-gradient(90deg, color-mix(in srgb, var(--acc) 12%, transparent), transparent); }

        .ca-strip { display:none; position:absolute; left:0; right:0; bottom:0; padding:8px 10px;
          overflow-x:auto; white-space:nowrap; pointer-events:auto; z-index:6;
          background:linear-gradient(0deg, rgba(4,7,13,.92), rgba(4,7,13,.55) 70%, transparent);
          -webkit-overflow-scrolling:touch; }
        .ca-strip::-webkit-scrollbar { display:none; }
        .ca-pill { display:inline-block; margin-right:6px; background:rgba(12,19,35,.9);
          border:1px solid #233452; color:#aebad1; font-family:'Rajdhani'; font-weight:600;
          font-size:12px; letter-spacing:.05em; padding:7px 11px; border-radius:2px; cursor:pointer; }
        .ca-pill.on { border-color:var(--acc); color:var(--acc);
          box-shadow:0 0 10px color-mix(in srgb, var(--acc) 30%, transparent); }

        .ca-mobile-dock, .ca-mobile-build { display:none; }

        .ca-card { position:absolute; right:16px; bottom:14px; width:min(372px, calc(100vw - 32px));
          pointer-events:auto; background:rgba(8,13,25,.9); backdrop-filter:blur(10px);
          border:1px solid color-mix(in srgb, var(--acc) 45%, #1d2c48);
          animation:caIn .3s cubic-bezier(.2,.9,.3,1); }
        .ca-card-head { display:flex; align-items:center; justify-content:space-between;
          padding:9px 13px; cursor:pointer; }
        .ca-card-head .lbl { font-family:'IBM Plex Mono',monospace; font-size:9px; letter-spacing:.26em;
          color:var(--acc); text-transform:uppercase; }
        .ca-card-head .tog { font-family:'IBM Plex Mono',monospace; font-size:11px; color:#62708c;
          background:none; border:none; cursor:pointer; letter-spacing:.06em; padding:2px 4px; }
        .ca-card-head .tog:hover { color:var(--acc); }
        .ca-card-body { padding:0 15px 13px; max-height:46vh; overflow-y:auto; }
        .ca-card-body::-webkit-scrollbar { width:3px; }
        .ca-card-body::-webkit-scrollbar-thumb { background:#2a3c5e; }
        @keyframes caIn { from { transform:translateY(14px); opacity:0; } to { transform:none; opacity:1; } }
        .ca-corner { position:absolute; width:14px; height:14px; border-color:var(--acc); border-style:solid; pointer-events:none; }
        .ca-corner.tl { top:-1px; left:-1px; border-width:2px 0 0 2px; }
        .ca-corner.tr { top:-1px; right:-1px; border-width:2px 2px 0 0; }
        .ca-corner.bl { bottom:-1px; left:-1px; border-width:0 0 2px 2px; }
        .ca-corner.br { bottom:-1px; right:-1px; border-width:0 2px 2px 0; }
        .ca-card h2 { margin:0 0 2px; font-size:22px; letter-spacing:.07em; font-weight:700; min-height:27px; }
        .ca-card h2 .cur { display:inline-block; width:9px; height:16px; background:var(--acc);
          margin-left:3px; animation:blink 1s steps(1) infinite; vertical-align:-2px; }
        @keyframes blink { 50% { opacity:0; } }
        .ca-aka { font-size:12.5px; color:#8fa0bf; font-style:italic; margin-bottom:9px; }
        .ca-sec { margin-top:9px; }
        .ca-sec .k { font-family:'IBM Plex Mono',monospace; font-size:9px; letter-spacing:.22em;
          color:#62708c; text-transform:uppercase; margin-bottom:3px; }
        .ca-sec p { margin:0; font-size:13.5px; line-height:1.5; color:#cdd7e8; font-weight:500; }
        .ca-sec.hist { border-left:2px solid var(--acc); padding-left:10px; }
        .ca-sec.sig { border-left:2px solid #c9982a; padding-left:10px; }
        .ca-sec.sig .k { color:#c9982a; }
        .ca-spec { font-family:'IBM Plex Mono',monospace; font-size:9.5px; color:var(--acc);
          letter-spacing:.07em; line-height:1.6; margin:2px 0 7px; }
        .ca-nav { display:flex; gap:7px; margin-top:11px; }
        .ca-nav button { flex:1; background:rgba(18,28,50,.8); border:1px solid #2a3c5e; color:#aebad1;
          font-family:'IBM Plex Mono',monospace; font-size:9.5px; letter-spacing:.1em; padding:8px 3px;
          cursor:pointer; transition:all .15s; }
        .ca-nav button:hover { border-color:var(--acc); color:#fff; }
        .ca-years { font-family:'IBM Plex Mono',monospace; color:var(--acc); font-size:11px; letter-spacing:.2em; }
        .ca-tag { font-size:13.5px; color:#9fadc6; font-style:italic; margin:3px 0 7px; }

        .ca-intro { position:absolute; inset:0; background:rgba(4,7,13,.84); backdrop-filter:blur(4px);
          display:flex; align-items:center; justify-content:center; z-index:20; }
        .ca-intro-box { position:relative; max-width:440px; margin:18px; padding:24px 24px 20px;
          background:rgba(8,13,25,.95); border:1px solid color-mix(in srgb, var(--acc) 50%, #1d2c48);
          max-height:86vh; overflow-y:auto; }
        .ca-intro-box h2 { font-size:23px; letter-spacing:.09em; margin:6px 0 9px; }
        .ca-intro-box p { font-size:13.5px; line-height:1.55; color:#cdd7e8; margin:0 0 9px; }
        .ca-intro-box .keys { font-family:'IBM Plex Mono',monospace; font-size:10.5px; color:#8fa0bf;
          line-height:1.95; letter-spacing:.03em; }
        .ca-intro-box .keys b { color:var(--acc); font-weight:500; }
        .ca-go { margin-top:13px; width:100%; background:var(--acc); color:#060a13; border:none;
          font-family:'Rajdhani'; font-weight:700; font-size:15px; letter-spacing:.2em;
          padding:11px; cursor:pointer;
          clip-path:polygon(10px 0,100% 0,100% calc(100% - 10px),calc(100% - 10px) 100%,0 100%,0 10px); }
        .ca-go:hover { filter:brightness(1.12); }
        .ca-go2 { margin-top:8px; width:100%; background:rgba(18,28,50,.8); border:1px solid #2a3c5e;
          color:#aebad1; font-family:'IBM Plex Mono',monospace; font-size:10.5px; letter-spacing:.16em;
          padding:10px; cursor:pointer; }
        .ca-go2:hover { border-color:var(--acc); color:#fff; }

        .ca-lesson { position:absolute; left:0; right:0; bottom:0; z-index:9;
          background:linear-gradient(0deg, rgba(4,7,13,.97), rgba(4,7,13,.9));
          border-top:1px solid color-mix(in srgb, var(--acc) 45%, #1d2c48);
          backdrop-filter:blur(12px);
          padding:10px 16px calc(14px + env(safe-area-inset-bottom));
          animation:caIn .3s cubic-bezier(.2,.9,.3,1); }
        @media (min-width:761px) {
          .ca-lesson { left:50%; right:auto; transform:translateX(-50%); width:540px; bottom:16px;
            border:1px solid color-mix(in srgb, var(--acc) 45%, #1d2c48); }
        }
        .ca-lsn-top { display:flex; justify-content:space-between; align-items:center;
          font-family:'IBM Plex Mono',monospace; font-size:9px; letter-spacing:.2em; color:#62708c; }
        .ca-lsn-top b { color:var(--acc); font-weight:500; }
        .ca-x { background:none; border:1px solid #2a3c5e; color:#8fa0bf;
          font-family:'IBM Plex Mono',monospace; font-size:9px; padding:3px 8px; cursor:pointer; letter-spacing:.1em; }
        .ca-x:hover { border-color:var(--acc); color:#fff; }
        .ca-prog { height:3px; background:#16223b; margin:8px 0 10px; }
        .ca-prog i { display:block; height:100%; background:var(--acc); transition:width .4s;
          box-shadow:0 0 8px var(--acc); }
        .ca-lesson h3 { margin:0 0 4px; font-size:19px; letter-spacing:.08em; font-weight:700; }
        .ca-lesson p { margin:0; font-size:13.5px; line-height:1.5; color:#cdd7e8; font-weight:500; min-height:40px; }
        .ca-quiz-st { margin-top:7px; font-family:'IBM Plex Mono',monospace; font-size:10.5px; letter-spacing:.06em; }
        .ca-quiz-st.idle { color:var(--acc); animation:blink 1.6s steps(1) infinite; }
        .ca-quiz-st.ok { color:#5cff9d; }
        .ca-quiz-st.no { color:#ff6868; animation:caShake .3s; }
        @keyframes caShake { 25% { transform:translateX(-4px); } 75% { transform:translateX(4px); } }
        .ca-lsn-nav { display:flex; gap:8px; margin-top:11px; }
        .ca-lsn-nav .bk { flex:0 0 76px; background:rgba(18,28,50,.8); border:1px solid #2a3c5e;
          color:#aebad1; font-family:'IBM Plex Mono',monospace; font-size:10px; letter-spacing:.1em;
          padding:11px 0; cursor:pointer; }
        .ca-lsn-nav .bk:disabled { opacity:.25; cursor:default; }
        .ca-lsn-nav .nx { flex:1; background:var(--acc); border:none; color:#060a13;
          font-family:'Rajdhani',sans-serif; font-weight:700; font-size:14px; letter-spacing:.16em;
          padding:11px 0; cursor:pointer;
          clip-path:polygon(8px 0,100% 0,100% calc(100% - 8px),calc(100% - 8px) 100%,0 100%,0 8px); }
        .ca-lsn-nav .nx:hover { filter:brightness(1.1); }
        .ca-lsn-nav .nx:disabled { opacity:.32; cursor:default; filter:none; }
        .ca-badge { font-size:26px; vertical-align:-4px; margin-right:6px; }

        @media (max-width: 760px) {
          .ca-list { display:none; }
          .ca-hints { display:none; }
          .ca-top { padding:9px 10px 0; }
          .ca-brand { max-width:calc(100vw - 118px); }
          .ca-brand .ca-row { display:none; }
          .ca-eyebrow { font-size:8px; letter-spacing:.22em; }
          .ca-title { font-size:20px; letter-spacing:.08em; }
          .ca-sub { max-width:100%; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
          .ca-strip { display:block; bottom:52px; padding:7px 10px; }
          .ca-root.mobile-build-open .ca-strip { display:none; }
          .ca-pill { font-size:11px; padding:6px 10px; }
          .ca-card { right:8px; left:8px; width:auto; bottom:104px; }
          .ca-card-body { max-height:25vh; }
          .ca-root.coach-on .ca-card { bottom:184px; }
          .ca-root.coach-on .ca-card-body { max-height:22vh; }
          .ca-root.mobile-build-open .ca-card { display:none; }
          .ca-hud { right:10px; top:9px; }
          .ca-hud .ca-ctl { display:none; }
          .ca-quick { grid-template-columns:repeat(3, 32px); gap:5px; }
          .ca-quick button { width:32px; height:30px; font-size:12px; }
          .ca-coach { left:10px; right:10px; bottom:104px; transform:none; width:auto; min-width:0;
            padding:9px 10px; }
          .ca-tips { grid-template-columns:1fr 1fr 1fr; gap:5px; }
          .ca-tip { padding-left:6px; }
          .ca-tip span { font-size:11px; }
          .ca-help { left:10px; right:10px; top:86px; width:auto; padding:12px; }
          .ca-help-grid { grid-template-columns:1fr; max-height:62vh; overflow-y:auto; }
          .ca-mobile-dock { display:flex; position:absolute; left:8px; right:8px; bottom:8px; z-index:12;
            gap:6px; pointer-events:auto; padding-bottom:env(safe-area-inset-bottom); }
          .ca-mobile-dock button { flex:1; min-width:0; background:rgba(8,13,25,.9);
            border:1px solid #233452; color:#cdd7e8; font-family:'IBM Plex Mono',monospace;
            font-size:9px; letter-spacing:.11em; padding:10px 5px; cursor:pointer;
            backdrop-filter:blur(10px); }
          .ca-mobile-dock button.on { border-color:var(--acc); color:var(--acc);
            box-shadow:0 0 12px color-mix(in srgb, var(--acc) 28%, transparent); }
          .ca-mobile-build { display:block; position:absolute; left:8px; right:8px; bottom:58px; z-index:14;
            max-height:54vh; overflow-y:auto; pointer-events:auto; background:rgba(8,13,25,.96);
            border:1px solid color-mix(in srgb, var(--acc) 44%, #1d2c48);
            backdrop-filter:blur(14px); padding:10px;
            animation:caIn .22s cubic-bezier(.2,.9,.3,1); }
          .ca-mobile-build-head { display:flex; align-items:center; justify-content:space-between;
            gap:10px; margin-bottom:8px; }
          .ca-mobile-build-head b { color:var(--acc); font-family:'IBM Plex Mono',monospace;
            font-size:10px; letter-spacing:.2em; }
          .ca-mobile-build-head button { width:28px; height:28px; border:1px solid #2a3c5e;
            background:rgba(18,28,50,.75); color:#aebad1; cursor:pointer; }
          .ca-mobile-group { margin-top:10px; }
          .ca-mobile-group:first-of-type { margin-top:0; }
          .ca-mobile-label { display:block; color:#62708c; font-family:'IBM Plex Mono',monospace;
            font-size:8.5px; letter-spacing:.22em; margin-bottom:5px; }
          .ca-mobile-options { display:grid; grid-template-columns:repeat(3, minmax(0, 1fr)); gap:6px; }
          .ca-mobile-options.paint { grid-template-columns:repeat(4, minmax(0, 1fr)); }
          .ca-mobile-options .ca-chip { width:100%; padding:8px 6px 7px; font-size:10px;
            text-align:center; clip-path:none; }
          .ca-mobile-options .ca-chip small { display:none; }
          .ca-mobile-options .ca-sw { width:100%; height:34px; border-radius:3px; }
          .ca-mobile-current { margin-top:8px; color:#8fa0bf; font-family:'IBM Plex Mono',monospace;
            font-size:9px; letter-spacing:.08em; }
        }
        @media (prefers-reduced-motion: reduce) {
          .ca-card { animation:none; } .ca-card h2 .cur { animation:none; }
        }
      `}</style>

      <div className="ca-canvas" ref={mountRef} />
      {webglError && (
        <div className="ca-webgl" role="alert">
          <h2>WEBGL UNAVAILABLE</h2>
          <p>
            This garage needs browser WebGL. Enable hardware acceleration or
            open it in a WebGL-capable Chrome, Safari, Firefox, or Edge window.
          </p>
        </div>
      )}
      <div className="ca-vignette" />
      <div className="ca-scan" />

      <div className="ca-top">
        <div className="ca-brand">
          <div className="ca-eyebrow">Holo-Garage // Legends Edition</div>
          <div className="ca-title">
            CHOPPER<em>//</em>ANATOMY
          </div>
          <div className="ca-sub">
            {E.label} · {E.years}
            {builder !== "stock" ? ` · ${B.label} TRIBUTE` : ""}
          </div>
          {!lesson && (
            <>
              <div className="ca-row">
                <span className="ca-rowlbl">ENGINE</span>
                {Object.entries(ERAS).map(([k, v]) => (
                  <button
                    key={k}
                    className={`ca-chip ${k === era ? "on" : ""}`}
                    onClick={() => setEra(k)}
                  >
                    {v.label}
                    <small>{v.years}</small>
                  </button>
                ))}
              </div>
              <div className="ca-row">
                <span className="ca-rowlbl">BUILD</span>
                {Object.entries(BUILDERS).map(([k, v]) => (
                  <button
                    key={k}
                    className={`ca-chip ${k === builder ? "on" : ""}`}
                    onClick={() => pickBuilder(k)}
                  >
                    {v.label}
                    <small>{v.sub}</small>
                  </button>
                ))}
              </div>
              <div className="ca-row">
                <span className="ca-rowlbl">PAINT</span>
                {Object.entries(PAINTS).map(([k, v]) => (
                  <button
                    key={k}
                    className={`ca-sw ${k === paint ? "on" : ""}`}
                    style={{ background: v.sw }}
                    title={v.label}
                    onClick={() => setPaint(k)}
                  />
                ))}
                <span className="ca-swlbl">{PAINTS[paint].label}</span>
              </div>
            </>
          )}
        </div>
        <div className="ca-hud">
          {!lesson && (
            <>
              <div className="ca-hints">
                <div>
                  <b>DRAG</b> ROTATE
                </div>
                <div>
                  <b>SCROLL / PINCH</b> ZOOM
                </div>
                <div>
                  <b>TAP A PART</b> IDENTIFY
                </div>
              </div>
              <div className="ca-quick" aria-label="Camera controls">
                <button
                  type="button"
                  title="Rotate left"
                  aria-label="Rotate left"
                  onClick={() => orbitBy(0.32)}
                >
                  ‹
                </button>
                <button
                  type="button"
                  title="Zoom in"
                  aria-label="Zoom in"
                  onClick={() => zoomBy(0.82)}
                >
                  +
                </button>
                <button
                  type="button"
                  title="Rotate right"
                  aria-label="Rotate right"
                  onClick={() => orbitBy(-0.32)}
                >
                  ›
                </button>
                <button
                  type="button"
                  title="Zoom out"
                  aria-label="Zoom out"
                  onClick={() => zoomBy(1.18)}
                >
                  -
                </button>
                <button
                  type="button"
                  title="Home view"
                  aria-label="Home view"
                  onClick={resetView}
                >
                  ⌂
                </button>
                <button
                  type="button"
                  className={showHelp ? "on" : ""}
                  title="Open navigation guide"
                  aria-label="Open navigation guide"
                  onClick={() => setShowHelp((v) => !v)}
                >
                  ?
                </button>
              </div>
              <button className="ca-ctl" onClick={startLesson}>
                ◆ GARAGE SCHOOL
              </button>
              <button
                className={`ca-ctl ${holo ? "on" : ""}`}
                onClick={() => setHolo((v) => !v)}
              >
                {holo ? "◉ X-RAY MODE" : "○ X-RAY MODE"}
              </button>
              <button
                className={`ca-ctl ${exploded ? "on" : ""}`}
                onClick={() => setExploded((v) => !v)}
              >
                {exploded ? "◉ EXPLODED" : "○ EXPLODE VIEW"}
              </button>
              <button
                className={`ca-ctl eng ${running ? "on" : ""}`}
                onClick={() => setRunning((v) => !v)}
              >
                {running ? "■ KILL ENGINE" : "▶ START ENGINE"}
              </button>
              {selected && (
                <button className="ca-ctl" onClick={resetView}>
                  ↺ FULL BIKE
                </button>
              )}
            </>
          )}
        </div>
      </div>

      {!lesson && showCoach && !showIntro && (
        <div className="ca-coach" role="status">
          <div className="ca-coach-top">
            <span>QUICK NAV</span>
            <button
              type="button"
              className="ca-coach-x"
              aria-label="Dismiss navigation tips"
              onClick={() => setShowCoach(false)}
            >
              ×
            </button>
          </div>
          <div className="ca-tips">
            <div className="ca-tip">
              <b>ROTATE</b>
              <span>Drag the bike or use the arrow buttons.</span>
            </div>
            <div className="ca-tip">
              <b>ZOOM</b>
              <span>Scroll, pinch, or use + / -.</span>
            </div>
            <div className="ca-tip">
              <b>INSPECT</b>
              <span>Tap any part to focus and learn it.</span>
            </div>
          </div>
        </div>
      )}

      {!lesson && showHelp && !showIntro && (
        <div className="ca-help" role="dialog" aria-label="Navigation guide">
          <div className="ca-help-head">
            <h3>NAVIGATION GUIDE</h3>
            <button
              type="button"
              aria-label="Close navigation guide"
              onClick={() => setShowHelp(false)}
            >
              ×
            </button>
          </div>
          <div className="ca-help-grid">
            <div className="ca-help-card">
              <h4>MOUSE / TRACKPAD</h4>
              <p>Drag to orbit, scroll to zoom, and click a part to focus the camera.</p>
            </div>
            <div className="ca-help-card">
              <h4>TOUCH</h4>
              <p>Swipe to rotate, pinch to zoom, and tap parts. The bottom strip is a fast part picker.</p>
            </div>
            <div className="ca-help-card">
              <h4>KEYBOARD</h4>
              <p>Use shortcuts when you want precise control.</p>
              <div className="ca-keys">
                <kbd>+/-</kbd>
                <kbd>ARROWS</kbd>
                <kbd>H</kbd>
                <kbd>X</kbd>
                <kbd>E</kbd>
                <kbd>S</kbd>
                <kbd>?</kbd>
              </div>
            </div>
            <div className="ca-help-card">
              <h4>BEST FLOW</h4>
              <p>Pick an engine, choose a builder, start the engine, then use X-Ray or Explode to reveal hidden systems.</p>
              <div className="ca-help-actions">
                <button type="button" onClick={() => setViewAngle(0.0)}>
                  SIDE
                </button>
                <button type="button" onClick={() => setViewAngle(0.75)}>
                  3/4
                </button>
                <button type="button" onClick={resetView}>
                  HOME
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {!lesson && !showIntro && (
        <div className="ca-mobile-dock" aria-label="Mobile controls">
          <button
            type="button"
            className={mobileBuildOpen ? "on" : ""}
            onClick={() => setMobileBuildOpen((v) => !v)}
          >
            BUILD
          </button>
          <button
            type="button"
            className={holo ? "on" : ""}
            onClick={() => setHolo((v) => !v)}
          >
            X-RAY
          </button>
          <button
            type="button"
            className={exploded ? "on" : ""}
            onClick={() => setExploded((v) => !v)}
          >
            EXPLODE
          </button>
          <button
            type="button"
            className={running ? "on" : ""}
            onClick={() => setRunning((v) => !v)}
          >
            {running ? "KILL" : "START"}
          </button>
        </div>
      )}

      {!lesson && !showIntro && mobileBuildOpen && (
        <div className="ca-mobile-build" role="dialog" aria-label="Build controls">
          <div className="ca-mobile-build-head">
            <b>BUILD CONFIG</b>
            <button
              type="button"
              aria-label="Close build controls"
              onClick={() => setMobileBuildOpen(false)}
            >
              ×
            </button>
          </div>
          <div className="ca-mobile-group">
            <span className="ca-mobile-label">ENGINE</span>
            <div className="ca-mobile-options">
              {Object.entries(ERAS).map(([k, v]) => (
                <button
                  key={k}
                  className={`ca-chip ${k === era ? "on" : ""}`}
                  onClick={() => setEra(k)}
                >
                  {v.label}
                  <small>{v.years}</small>
                </button>
              ))}
            </div>
          </div>
          <div className="ca-mobile-group">
            <span className="ca-mobile-label">BUILDER</span>
            <div className="ca-mobile-options">
              {Object.entries(BUILDERS).map(([k, v]) => (
                <button
                  key={k}
                  className={`ca-chip ${k === builder ? "on" : ""}`}
                  onClick={() => pickBuilder(k)}
                >
                  {v.label}
                  <small>{v.sub}</small>
                </button>
              ))}
            </div>
          </div>
          <div className="ca-mobile-group">
            <span className="ca-mobile-label">PAINT</span>
            <div className="ca-mobile-options paint">
              {Object.entries(PAINTS).map(([k, v]) => (
                <button
                  key={k}
                  className={`ca-sw ${k === paint ? "on" : ""}`}
                  style={{ background: v.sw }}
                  title={v.label}
                  onClick={() => setPaint(k)}
                />
              ))}
            </div>
            <div className="ca-mobile-current">{PAINTS[paint].label}</div>
          </div>
        </div>
      )}

      {!lesson && (
        <div className="ca-list">
          <h4>PARTS MANIFEST · {PART_ORDER.length}</h4>
          {PART_ORDER.map((id) => (
            <button
              key={id}
              className={`ca-li ${selected === id ? "on" : ""}`}
              onClick={() => applySelection(id)}
            >
              {PART_INFO[id].name}
              {BUILDER_NOTES[builder]?.[id] ? " ★" : ""}
            </button>
          ))}
        </div>
      )}

      {!lesson && (
        <div className="ca-card" key={(selected || "era") + era + builder}>
          <span className="ca-corner tl" />
          <span className="ca-corner tr" />
          <span className="ca-corner bl" />
          <span className="ca-corner br" />
          <div className="ca-card-head" onClick={() => setCardOpen((o) => !o)}>
            <span className="lbl">
              {info
                ? `Component ${String(idx + 1).padStart(2, "0")}/${PART_ORDER.length}`
                : builder !== "stock"
                  ? "Builder file"
                  : "Engine dossier"}
            </span>
            <button
              className="tog"
              onClick={(e) => {
                e.stopPropagation();
                setCardOpen((o) => !o);
              }}
            >
              {cardOpen ? "[ HIDE ]" : "[ SHOW ]"}
            </button>
          </div>
          {cardOpen &&
            (info ? (
              <div className="ca-card-body">
                <h2>
                  {typedName}
                  {typedName.length < info.name.length && (
                    <span className="cur" />
                  )}
                </h2>
                <div className="ca-aka">{info.aka}</div>
                <div className="ca-sec">
                  <div className="k">What it is</div>
                  <p>{info.what}</p>
                </div>
                <div className="ca-sec">
                  <div className="k">Why the bike needs it</div>
                  <p>{info.why}</p>
                </div>
                {info.eraText && (
                  <div className="ca-sec hist">
                    <div className="k">On this {E.label.toLowerCase()}</div>
                    <p>{info.eraText[era]}</p>
                  </div>
                )}
                {builderNote && (
                  <div className="ca-sec sig">
                    <div className="k">★ {B.label}'s signature</div>
                    <p>{builderNote}</p>
                  </div>
                )}
                <div className="ca-nav">
                  <button onClick={() => goPart(-1)}>‹ PREV</button>
                  <button onClick={resetView}>FULL BIKE</button>
                  <button onClick={() => goPart(1)}>NEXT ›</button>
                </div>
              </div>
            ) : (
              <div className="ca-card-body">
                <h2>{builder !== "stock" ? B.label : E.label}</h2>
                <div className="ca-years">
                  {builder !== "stock" ? B.sub.toUpperCase() : E.years}
                </div>
                <div className="ca-tag">
                  {builder !== "stock"
                    ? `Riding a ${E.label} · ${E.years}`
                    : E.tagline}
                </div>
                {builder === "stock" && <div className="ca-spec">{E.spec}</div>}
                <div className="ca-sec">
                  <p>{builder !== "stock" ? B.bio : E.history}</p>
                </div>
                <div className="ca-sec hist">
                  <div className="k">Start here</div>
                  <p>
                    {builder !== "stock"
                      ? `Parts marked ★ in the manifest carry ${B.label}'s signature touches — start with those, then explore all ${PART_ORDER.length}.`
                      : `Tap the rocker covers on top of the engine — the part this whole machine is named after — or take the guided tour through all ${PART_ORDER.length} components.`}
                  </p>
                </div>
                <div className="ca-nav">
                  <button onClick={() => goPart(1)}>BEGIN TOUR ›</button>
                </div>
              </div>
            ))}
        </div>
      )}

      {!lesson && (
        <div className="ca-strip">
          {PART_ORDER.map((id) => (
            <button
              key={id}
              className={`ca-pill ${selected === id ? "on" : ""}`}
              onClick={() => applySelection(id)}
            >
              {BUILDER_NOTES[builder]?.[id] ? "★ " : ""}
              {PART_INFO[id].name}
            </button>
          ))}
        </div>
      )}

      {lesson &&
        (() => {
          const CH = CHAPTERS[lesson.ch];
          const totalAll = CHAPTERS.reduce((a, c) => a + c.steps.length, 0);
          const doneAll =
            CHAPTERS.slice(0, lesson.ch).reduce(
              (a, c) => a + c.steps.length,
              0,
            ) +
            (lesson.phase === "intro"
              ? 0
              : lesson.phase === "steps"
                ? lesson.step
                : CH.steps.length);
          const st = lesson.phase === "steps" ? CH.steps[lesson.step] : null;
          const isQuiz = !!st?.quiz;
          const lastStep =
            lesson.phase === "steps" && lesson.step === CH.steps.length - 1;
          return (
            <div className="ca-lesson">
              <div className="ca-lsn-top">
                <span>
                  GARAGE SCHOOL ·{" "}
                  <b>
                    CH {lesson.ch + 1}/{CHAPTERS.length}
                  </b>
                  {lesson.phase === "steps" && (
                    <>
                      {" "}
                      · STEP {lesson.step + 1}/{CH.steps.length}
                    </>
                  )}
                </span>
                <button className="ca-x" onClick={exitLesson}>
                  ✕ EXIT
                </button>
              </div>
              <div className="ca-prog">
                <i style={{ width: `${(doneAll / totalAll) * 100}%` }} />
              </div>
              {lesson.phase === "intro" && (
                <>
                  <h3>
                    <span className="ca-badge">{CH.badge}</span>
                    {CH.title}
                  </h3>
                  <p>{CH.intro}</p>
                  <div className="ca-lsn-nav">
                    <button className="bk" disabled>
                      ‹
                    </button>
                    <button className="nx" onClick={lessonNext}>
                      START CHAPTER ›
                    </button>
                  </div>
                </>
              )}
              {lesson.phase === "steps" && (
                <>
                  <h3>{isQuiz ? "🔧 POP QUIZ" : st.t}</h3>
                  <p>{isQuiz ? st.quiz.prompt : st.x}</p>
                  {isQuiz &&
                    (quizFB?.s === "ok" ? (
                      <div className="ca-quiz-st ok">
                        ✓ NAILED IT —{" "}
                        {PART_INFO[st.quiz.answer].name.toUpperCase()}
                      </div>
                    ) : quizFB?.s === "no" ? (
                      <div className="ca-quiz-st no">
                        ✕ THAT'S THE {quizFB.name.toUpperCase()} —{" "}
                        {st.quiz.hint}
                      </div>
                    ) : (
                      <div className="ca-quiz-st idle">
                        👆 TAP YOUR ANSWER ON THE BIKE
                      </div>
                    ))}
                  <div className="ca-lsn-nav">
                    <button
                      className="bk"
                      onClick={lessonBack}
                      disabled={lesson.step === 0}
                    >
                      ‹ BACK
                    </button>
                    <button
                      className="nx"
                      onClick={lessonNext}
                      disabled={isQuiz && quizFB?.s !== "ok"}
                    >
                      {lastStep ? "FINISH CHAPTER ›" : "NEXT ›"}
                    </button>
                  </div>
                </>
              )}
              {lesson.phase === "done" && (
                <>
                  <h3>
                    <span className="ca-badge">{CH.badge}</span>CHAPTER COMPLETE
                  </h3>
                  <p>
                    {CH.title} — locked in.{" "}
                    {lesson.ch < CHAPTERS.length - 1
                      ? "Keep rolling."
                      : "One click to graduate."}
                  </p>
                  <div className="ca-lsn-nav">
                    <button
                      className="bk"
                      onClick={() =>
                        setLesson({
                          ...lesson,
                          phase: "steps",
                          step: CH.steps.length - 1,
                        })
                      }
                    >
                      ‹
                    </button>
                    <button className="nx" onClick={lessonNext}>
                      {lesson.ch < CHAPTERS.length - 1
                        ? "NEXT CHAPTER ›"
                        : "GRADUATE ›"}
                    </button>
                  </div>
                </>
              )}
              {lesson.phase === "grad" && (
                <>
                  <h3>🏆 GARAGE CERTIFIED</h3>
                  <p>
                    27 parts · 3 legendary engines · 2 master builders. You can
                    now walk into any bike show and talk Knuckle, Pan, and
                    Shovel with anybody. She's still idling — and she's all
                    yours.
                  </p>
                  <div className="ca-lsn-nav">
                    <button className="nx" onClick={exitLesson}>
                      ENTER FREE ROAM ›
                    </button>
                  </div>
                </>
              )}
            </div>
          );
        })()}

      {showIntro && (
        <div className="ca-intro">
          <div className="ca-intro-box">
            <span className="ca-corner tl" />
            <span className="ca-corner tr" />
            <span className="ca-corner bl" />
            <span className="ca-corner br" />
            <div className="ca-eyebrow">Welcome to the Holo-Garage</div>
            <h2>RIDE WITH THE LEGENDS</h2>
            <p>
              Three engines built American chopper culture — Knucklehead,
              Panhead, Shovelhead — and two builders turned it into art. Spin
              the hologram, tap any of the {PART_ORDER.length} parts to learn
              what it does, then rebuild the bike the way <b>Indian Larry</b> or{" "}
              <b>Billy Lane</b> would.
            </p>
            <div className="keys">
              <div>
                <b>›</b> GARAGE SCHOOL — guided 5-chapter course with pop
                quizzes
              </div>
              <div>
                <b>›</b> ENGINE row — swap eras, watch the covers change
              </div>
              <div>
                <b>›</b> BUILD row — Larry's twisted steel · Lane's hubless
                wheel
              </div>
              <div>
                <b>›</b> PAINT row — flames, hammered steel, stars, metalflake
              </div>
              <div>
                <b>›</b> NAV buttons — rotate, zoom, return home, or open help
              </div>
              <div>
                <b>›</b> DRAG / PINCH — orbit the bike and zoom in for details
              </div>
              <div>
                <b>›</b> X-RAY strips the paint · EXPLODE pulls it apart
              </div>
              <div>
                <b>›</b> START ENGINE — feel the potato-potato idle
              </div>
            </div>
            <button className="ca-go" onClick={startLesson}>
              ▶ START GARAGE SCHOOL
            </button>
            <button className="ca-go2" onClick={() => setShowIntro(false)}>
              FREE EXPLORE — JUST LET ME WRENCH
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
