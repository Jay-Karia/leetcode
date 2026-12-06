function validArrangement(pairs: number[][]): number[][] {
  const g = new Map<number, number[]>();
  const in_deg = new Map<number, number>();
  const out_deg = new Map<number, number>();

  const inc = (m: Map<number, number>, k: number) => {
    const val = m.get(k);
    m.set(k, val === undefined ? 1 : val + 1);
  };

  for (let i = 0; i < pairs.length; i++) {
    const [u, v] = pairs[i];
    if (!g.has(u)) g.set(u, []);
    g.get(u)!.push(v);

    inc(out_deg, u);
    inc(in_deg, v);

    if (!in_deg.has(u)) in_deg.set(u, 0);
    if (!out_deg.has(v)) out_deg.set(v, 0);
  }

  let startNode = pairs[0][0];
  const allNodes = Array.from(new Set([...in_deg.keys(), ...out_deg.keys()]));
  for (const n of allNodes) {
    const outVal = out_deg.get(n) || 0;
    const inVal = in_deg.get(n) || 0;
    if (outVal - inVal === 1) {
      startNode = n;
      break;
    }
  }

  const path: number[] = [];

  // dfs for hierholzer
  const walk = (curr: number) => {
    const neighbors = g.get(curr);
    while (neighbors && neighbors.length > 0) {
      const next = neighbors.pop();
      if (next !== undefined) {
        walk(next);
      }
    }
    path.push(curr);
  };

  walk(startNode);
  path.reverse();

  const res: number[][] = [];
  for (let idx = 0; idx < path.length - 1; idx++) {
    res.push([path[idx], path[idx + 1]]);
  }

  return res;
}

console.log(validArrangement([[5,1],[4,5],[11,9],[9,4]])) // [[11,9],[9,4],[4,5],[5,1]]
