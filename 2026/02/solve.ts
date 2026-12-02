function* genRoad() {
  let i = 0;
  const road = "roygbv";
  const rLength = road.length;
  let letter = "";

  while (true) {
    i %= rLength;
    letter = road[i++];
    console.log("i", i - 1, letter);
    yield letter;
  }
}

//const program = "obbvb"; // 16
//const program = "roygbv"; // 11
//const program = "vbgyor"; // 30
//const program = "vvvvvv"; // 35
const program = "yyyyrooroogoyorgvgggvryrrrgoggrrgrrgvrgryrgyryvgyoyyvvooggoryyvvgggvyyyyyrgvroyorrrggrrryrggrygrrorgrggrgrvgrvyvogyrrvvoyrorgyrryrooroogyvrvogvrvryvyvroroorggoyoyoygrvyvrvgyggoggrgyoggyooyryvvygyovorrryvyygyvggrggrrgyggvvrrrgrgyyrogyvovgrrrrggrggoyyrgryrrgrrryyygvrgvvovovyyovrgyoyrrvrgrvrrrrrrorgyrvvrggryrryvgvrgyrvgrvoyovyvgrorrygrrvrovgyrvorovvggyrgovyryvryyyyrrgovrygovvgorvgoryrrygooygvgyrgyvgryyovrryyrvooogrrgygogyrvyvrrgrvrgvrrgrgryyyyroyrvvvorggovyyyrorrvgygggrvryyyoyrggrrrvrgvroyggrrgvororyryooroygyroovyyrvyvyyrrgvvggoyrooyogoyyoyrryrorrrgrgvgvgyogvgorvrvyrgooyyoyyrgyyygrvryrrvgvrrggyvrrvrvgoyyyvgoyvoyryyovrryyyovvvygoggvoygyoovoyoyyovrgrrvrgggrygggvyvvygvgrgvgroygyoyyrrorrroroyoygvvgrrgoyyryvvgyvrovgrogyvryrovovvyorgygvyrvvgryygyygoygryroryyrgovyvvvgroggrygyryyyyygygyyvyorgryyrvggrorgyvoggyrgrrrggyovgvvgyyyyogyroygygvryyrygyrovrryooovygvgryrgrroyyrggvggrgrgvgryroyvgoyvrgyroyygyggrryygrorygrgyorvgoogyyvgggrvrrrrrvvygvryyrryggryogyyrygygyvoyvvvvoggoggryryyrvyrygrorrryyrrrogggyyogyrgvyyryyvryryrryyvgrgvvovorrrgyrgygrvygryyrorvgoryrovyrgryrooorrygvgyggr";

const road = genRoad();
let steps = 0;
let p = 0;
const pLen = program.length;
let candidate = road.next().value;

do {
  candidate = road.next().value;
  let sameLetter = candidate === program[p];
  if (sameLetter) {
    p++;
  }
  steps++;
  console.log(steps);
} while (p < pLen);

console.log(steps);
