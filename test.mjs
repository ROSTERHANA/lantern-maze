// Logic tests for Lantern Maze core. Run: node test.mjs
import { readFileSync } from 'node:fs';
import assert from 'node:assert';

const html = readFileSync(new URL('./game/index.html', import.meta.url), 'utf8');
const core = html.match(/\/\*CORE-BEGIN\*\/([\s\S]*?)\/\*CORE-END\*\//)[1];
const { mulberry32, generateMaze, neighbors, bfsDist, bfsPath, levelConfig, placeItems } =
  new Function(core + '; return {mulberry32,generateMaze,neighbors,bfsDist,bfsPath,levelConfig,placeItems};')();

let checks = 0;
for (let level = 1; level <= 12; level++) {
  const cfg = levelConfig(level);
  for (const seedOff of [0, 1, 42]) {
    const rng = mulberry32(0xC0FFEE + level * 7919 + seedOff);
    const walls = generateMaze(cfg.size, cfg.size, rng);
    const items = placeItems(walls, cfg.size, cfg.size, cfg, rng);

    // Every cell reachable from start (maze is fully connected).
    const dist = bfsDist(walls, cfg.size, cfg.size, 0, 0);
    for (let x = 0; x < cfg.size; x++)
      for (let y = 0; y < cfg.size; y++)
        assert(dist[x][y] >= 0, `L${level}: cell ${x},${y} unreachable`);
    checks++;

    // Wall symmetry: my east wall is your west wall.
    for (let x = 0; x < cfg.size; x++)
      for (let y = 0; y < cfg.size; y++) {
        if (x + 1 < cfg.size) assert.equal(walls[x][y].e, walls[x + 1][y].w);
        if (y + 1 < cfg.size) assert.equal(walls[x][y].s, walls[x][y + 1].n);
      }
    checks++;

    // Exit is the farthest cell; a real path exists start -> each key -> exit.
    assert.equal(dist[items.exit[0]][items.exit[1]], items.optimal);
    assert.equal(items.keys.length, cfg.keys, `L${level}: key count`);
    for (const [kx, ky] of items.keys) {
      assert(bfsPath(walls, cfg.size, cfg.size, 0, 0, kx, ky), 'path to key');
      assert(bfsPath(walls, cfg.size, cfg.size, kx, ky, items.exit[0], items.exit[1]), 'key to exit');
    }
    checks++;

    // Items never overlap start/exit/each other; sentries spawn away from start.
    const spots = new Set(['0,0', items.exit.join(',')]);
    for (const [x, y] of [...items.keys, ...items.gems, ...items.sentries]) {
      assert(!spots.has(x + ',' + y), `overlap at ${x},${y}`);
      spots.add(x + ',' + y);
    }
    for (const [sx, sy] of items.sentries)
      assert(dist[sx][sy] > cfg.size * 0.35, 'sentry too close to start');
    checks++;
  }
}
// Difficulty actually ramps.
assert(levelConfig(1).size < levelConfig(5).size);
assert(levelConfig(1).sentries === 0 && levelConfig(5).sentries === 4);
assert(levelConfig(9).fogRadius < levelConfig(1).fogRadius);
checks += 3;

console.log(`✅ Lantern Maze core: ${checks} check groups passed (levels 1-12 × 3 seeds)`);
