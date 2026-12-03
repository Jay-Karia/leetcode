function sortItems(n: number, m: number, group: number[], beforeItems: number[][]): number[] {
	let nextGrp = m;
	// assign free groups
	for (let i = 0; i < n; i++) {
		if (group[i] === -1) {
			group[i] = nextGrp++;
		}
	}

	const maxGrp = nextGrp;

	const adjList: number[][] = Array.from({ length: n }, () => []);
	const indeg: number[] = Array(n).fill(0);

	const gAdj: number[][] = Array.from({ length: maxGrp }, () => []);
	const gIndeg: number[] = Array(maxGrp).fill(0);

	for (let u = 0; u < n; u++) {
		for (const v of beforeItems[u]) {
			// v comes before u
			adjList[v].push(u);
			indeg[u]++;

			const g1 = group[v];
			const g2 = group[u];

			if (g1 !== g2) {
				gAdj[g1].push(g2);
				gIndeg[g2]++;
			}
		}
	}

	// helper for kahn's algo, copied basically everywhere
	const doTopo = (g: number[][], deg: number[]): number[] => {
		const q: number[] = [];
		for (let i = 0; i < deg.length; i++) {
			if (deg[i] === 0) q.push(i);
		}

		const res: number[] = [];
		let ptr = 0;

		while (ptr < q.length) {
			const curr = q[ptr++];
			res.push(curr);

			for (const nxt of g[curr]) {
				deg[nxt]--;
				if (deg[nxt] === 0) {
					q.push(nxt);
				}
			}
		}

		return res.length === g.length ? res : [];
	};

	const gOrder = doTopo(gAdj, gIndeg.slice());
	if (!gOrder.length) return []; // cycle?

	const itemOrder = doTopo(adjList, indeg.slice());
	if (!itemOrder.length) return [];

	const buckets: number[][] = Array.from({ length: maxGrp }, () => []);
	for (const itm of itemOrder) {
		buckets[group[itm]].push(itm);
	}

	const finalRes: number[] = [];
	for (const gId of gOrder) {
		for (const itm of buckets[gId]) {
			finalRes.push(itm);
		}
	}

	return finalRes;
}
