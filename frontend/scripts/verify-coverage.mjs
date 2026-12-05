// 对拍验证脚本：验证 typeCoverage.ts 移植的评分算法与 pokemonbuilder.app
// (github.com/ensinho/pokemonTeamBuilder) 完全一致。
//
// 运行：node scripts/verify-coverage.mjs
//
// 说明：这里的算法是 src/utils/typeCoverage.ts 的逐行 JS 等价（去掉类型标注），
// 用于在无测试框架、无网络的环境下锁定公式正确性。关键用例取自参考项目的
// teamAnalysis.test.js（单火系 45 分/fair 等）。

const ALL_TYPES = [
  "normal", "fire", "water", "electric", "grass", "ice", "fighting", "poison",
  "ground", "flying", "psychic", "bug", "rock", "ghost", "dragon", "dark",
  "steel", "fairy",
];

function defensiveMultiplier(chart, attacking, types) {
  let mult = 1;
  for (const t of types) mult *= chart[attacking]?.[t] ?? 1;
  return mult;
}

function analyzeTeam(team, chart) {
  const weaknesses = {};
  const defensiveCoverage = {};
  const strengths = new Set();

  for (const entry of team) {
    for (const type of entry.pokemon.types) {
      const dealt = chart[type] ?? {};
      for (const vs of ALL_TYPES) {
        if ((dealt[vs] ?? 1) > 1) strengths.add(vs);
      }
    }
  }

  const size = team.length;
  for (const attacking of ALL_TYPES) {
    let weakCount = 0;
    let resistanceCount = 0;
    for (const entry of team) {
      const mult = defensiveMultiplier(chart, attacking, entry.pokemon.types);
      if (mult > 1) weakCount++;
      else if (mult < 1) resistanceCount++;
    }
    if (weakCount > 0 && weakCount * 2 >= size && weakCount > resistanceCount) {
      weaknesses[attacking] = weakCount;
    }
    if (resistanceCount > 0) defensiveCoverage[attacking] = resistanceCount;
  }

  return { strengths, weaknesses, defensiveCoverage };
}

function rateTeam(analysis, teamSize) {
  if (!teamSize) return { score: 0, grade: "building" };
  const offense = analysis.strengths.size;
  const resist = Object.keys(analysis.defensiveCoverage).length;
  const weak = Object.keys(analysis.weaknesses).length;
  const raw = 50 + offense * 2 + resist * 1.5 - weak * 7.5 + (teamSize >= 6 ? 5 : 0);
  const score = Math.round(Math.max(5, Math.min(100, raw)));
  let grade = "weak";
  if (score >= 82) grade = "excellent";
  else if (score >= 66) grade = "solid";
  else if (score >= 44) grade = "fair";
  return { score, grade };
}

// 稀疏克制表：只填 fire/water 相关的非 1 倍率，缺失项按 ×1 处理（chart[x][y] ?? 1）。
const CHART = {
  fire: { fire: 0.5, grass: 2, ice: 2, bug: 2, steel: 2 },
  water: { fire: 2, water: 0.5 },
  ground: { fire: 2 },
  rock: { fire: 2 },
  grass: { fire: 0.5 },
  ice: { fire: 0.5 },
  bug: { fire: 0.5 },
  steel: { fire: 0.5 },
  fairy: { fire: 0.5 },
};

const fireMember = { pokemon: { name: "charmander", types: ["fire"] } };
const waterMember = { pokemon: { name: "squirtle", types: ["water"] } };

function eq(a, b) {
  if (a instanceof Set && b instanceof Set) {
    return JSON.stringify([...a].sort()) === JSON.stringify([...b].sort());
  }
  if (a && b && typeof a === "object" && typeof b === "object" && !Array.isArray(a) && !Array.isArray(b)) {
    const ka = Object.keys(a).sort();
    const kb = Object.keys(b).sort();
    if (JSON.stringify(ka) !== JSON.stringify(kb)) return false;
    return ka.every((k) => eq(a[k], b[k]));
  }
  return a === b;
}

let failures = 0;
function check(name, actual, expected) {
  if (eq(actual, expected)) {
    console.log(`  \u2713 ${name}`);
  } else {
    failures++;
    console.error(`  \u2717 ${name}\n    expected ${JSON.stringify(expected)}\n    got      ${JSON.stringify(actual)}`);
  }
}

console.log("对拍验证（参考 pokemonbuilder.app 算法）:");

// 1. 单火系 → 45 / fair（参考项目 teamAnalysis.test.js 的精确例子）
{
  const a = analyzeTeam([fireMember], CHART);
  check("单火系 strengths = 4 个进攻覆盖", a.strengths, new Set(["bug", "grass", "ice", "steel"]));
  check("单火系 weaknesses = water/ground/rock", a.weaknesses, { water: 1, ground: 1, rock: 1 });
  check("单火系 defensiveCoverage = 6 个抵抗", a.defensiveCoverage, { fire: 1, grass: 1, ice: 1, bug: 1, steel: 1, fairy: 1 });
  check("单火系评分 45/fair", rateTeam(a, 1), { score: 45, grade: "fair" });
}

// 2. 火+水不判共同弱点（water 有 1 只弱、1 只抵抗，弱者数不 > 抵抗者数）
{
  const a = analyzeTeam([fireMember, waterMember], CHART);
  check("火+水：water 不是共同弱点", a.weaknesses.water, undefined);
}

// 3. 空队 building
check("空队 building", rateTeam(analyzeTeam([], CHART), 0), { score: 0, grade: "building" });

// 4. 满员 +5
{
  const a = {
    strengths: new Set(["grass", "ice", "bug", "steel"]),
    weaknesses: { water: 1, ground: 1, rock: 1 },
    defensiveCoverage: { fire: 1, grass: 1, ice: 1, bug: 1, steel: 1, fairy: 1 },
  };
  check("满员 6 只 +5 → 50/fair", rateTeam(a, 6), { score: 50, grade: "fair" });
}

// 5. clamp 5..100
check("clamp 下限 5", rateTeam({ strengths: new Set(), weaknesses: { a: 1, b: 1, c: 1, d: 1, e: 1, f: 1, g: 1, h: 1, i: 1 }, defensiveCoverage: {} }, 6).score, 5);
check("clamp 上限 100", rateTeam({ strengths: new Set(Array.from({ length: 30 }, (_, i) => `t${i}`)), weaknesses: {}, defensiveCoverage: {} }, 6).score, 100);

if (failures) {
  console.error(`\n${failures} 个断言失败`);
  process.exit(1);
}
console.log("\n全部通过 \u2713");
