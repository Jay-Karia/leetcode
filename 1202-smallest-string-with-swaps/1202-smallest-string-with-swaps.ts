function smallestStringWithSwaps(s: string, pairs: number[][]): string {
  // TODO: clean up dsu later, it works for now
  const len = s.length;
  const p = Array.from({ length: len }, (_, i) => i);
  const rnk = new Array(len).fill(0);

  function find_root(node: number): number {
    if (p[node] === node) return node;
    p[node] = find_root(p[node]); // path comp
    return p[node];
  }

  const connect = (x: number, y: number): void => {
    let rx = find_root(x);
    let ry = find_root(y);
    if (rx == ry) return;

    if (rnk[rx] < rnk[ry]) {
      p[rx] = ry;
    } else if (rnk[rx] > rnk[ry]) {
      p[ry] = rx;
    } else {
      p[ry] = rx;
      rnk[rx]++;
    }
  };

  for (let i = 0; i < pairs.length; i++) {
    connect(pairs[i][0], pairs[i][1]);
  }

  const compMap = new Map<number, number[]>();
  for (let idx = 0; idx < len; idx++) {
    let rootNode = find_root(idx);
    if (!compMap.has(rootNode)) {
      compMap.set(rootNode, []);
    }
    compMap.get(rootNode)!.push(idx);
  }

  const resArr = s.split("");

  for (const [_, group] of compMap.entries()) {
    const letters = group.map(i => s[i]).sort();
    for (let k = 0; k < group.length; k++) {
      resArr[group[k]] = letters[k];
    }
  }

  return resArr.join("");
}

console.log(smallestStringWithSwaps("dcab", [[0, 3], [1, 2]])) // bacd
console.log(smallestStringWithSwaps("dcab", [[0, 3], [1, 2], [0, 2]])) // abcd
console.log(smallestStringWithSwaps("cba", [[0, 1], [1, 2]])) // abc
