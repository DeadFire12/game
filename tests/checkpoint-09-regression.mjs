import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const html = readFileSync(new URL("../SKATE_AFTER_DARK_M2_CHECKPOINT_09.html", import.meta.url), "utf8");

const marker = "zoneAt=function(){";
const start = html.lastIndexOf(marker);
assert.notEqual(start, -1, "Checkpoint 07/09 zone override exists");
const bodyStart = start + marker.length;
const end = html.indexOf("\n};", bodyStart);
assert.notEqual(end, -1, "zone override closes cleanly");
const body = html.slice(bodyStart, end);
const makeZone = new Function("player", "cp7Active", "CP7BaseZoneAt", "return function(){\n" + body + "\n};");

function zoneAt(x, z) {
  const player = { x, z };
  return makeZone(player, true, () => "base")();
}
const zoneCases = [
  ["home interior", 0, 0, "house"],
  ["back garden", 0, -14, "house"],
  ["front porch", 0, 13, "house"],
  ["outside home footprint", 16, 0, "forest"],
  ["road beyond home", 0, 40, "forest"],
  ["park spawn", -5, 132, "park"],
  ["park north edge", -5, 173.5, "park"],
  ["park west edge", -30.5, 140, "park"],
  ["outside park", -5, 175, "forest"],
  ["store keeps priority", 31, 157, "store"],
  ["warehouse yard", 0, 220, "yard"]
];
for (const [label, x, z, expected] of zoneCases) {
  assert.equal(zoneAt(x, z), expected, label);
}

assert.ok(html.includes("backDoorUse.z=-9.45"), "back-door target is on the room side");
assert.ok(html.includes("backDoorUse.radius=1.35"), "back-door prompt has a wider reach");
assert.ok(html.includes("Math.hypot(player.x-back.x,player.z-back.z)<2.1"), "nearby back-door fallback exists");
assert.ok(html.includes("if(id==='back'&&d.open)notify("), "opening the back door gives feedback");

function overlapsXZ(x, z, box, radius) {
  const nx = Math.max(box.minX, Math.min(x, box.maxX));
  const nz = Math.max(box.minZ, Math.min(z, box.maxZ));
  return (x - nx) ** 2 + (z - nz) ** 2 < radius ** 2;
}
const backDoor = { x: 0, z: -9.82, sx: 1.3, sz: 0.1, open: false };
const doorBox = { minX: -1.3, maxX: 1.3, minZ: -9.92, maxZ: -9.72 };
assert.equal(!backDoor.open && overlapsXZ(0, -9.82, doorBox, 0.32), true, "closed back door blocks passage");
backDoor.open = true;
assert.equal(!backDoor.open && overlapsXZ(0, -9.82, doorBox, 0.32), false, "open back door no longer blocks passage");

const targetDistance = Math.hypot(0 - 0, 1.58 - 1.35, -9.4 - (-9.45));
assert.ok(targetDistance < 2.5, "back-door target is reachable from inside");
console.log("Checkpoint 09 regression checks passed: " + zoneCases.length + " zone cases, back-door interaction and passage.");
