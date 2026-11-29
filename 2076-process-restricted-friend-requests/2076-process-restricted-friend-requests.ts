function friendRequests(n: number, restrictions: number[][], requests: number[][]): boolean[] {
  const parent = Array.from({ length: n }, (_, person) => person);
  const groupSize = Array(n).fill(1);

  function findPerson(person: number): number {
    if (parent[person] !== person) {
      parent[person] = findPerson(parent[person]);
    }

    return parent[person];
  }

  const result: boolean[] = [];

  for (const [personOne, personTwo] of requests) {
    const rootOne = findPerson(personOne);
    const rootTwo = findPerson(personTwo);

    // People in the same friend group are already friends.
    if (rootOne === rootTwo) {
      result.push(true);
      continue;
    }

    const oldParent = [...parent];
    const oldGroupSize = [...groupSize];

    if (groupSize[rootOne] < groupSize[rootTwo]) {
      parent[rootOne] = rootTwo;
      groupSize[rootTwo] += groupSize[rootOne];
    } else {
      parent[rootTwo] = rootOne;
      groupSize[rootOne] += groupSize[rootTwo];
    }

    let canAccept = true;

    for (const [restrictedOne, restrictedTwo] of restrictions) {
      if (findPerson(restrictedOne) === findPerson(restrictedTwo)) {
        canAccept = false;
        break;
      }
    }

    if (canAccept) {
      result.push(true);
    } else {
      parent.splice(0, parent.length, ...oldParent);
      groupSize.splice(0, groupSize.length, ...oldGroupSize);
      result.push(false);
    }
  }

  return result;
}

console.log(friendRequests(3, [[0, 1]], [[0, 2], [2, 1]])); // [true, false]
console.log(friendRequests(8,
  [[6,4],[7,5],[2,6],[1,5],[6,7],[6,5],[0,3],[5,4],[0,4],[2,7],[0,2]],
  [[6,3],[0,2],[0,5],[0,3],[6,4],[2,4],[1,0],[2,1],[2,5],[6,7],[7,0],[3,2],[3,5],[2,1],[1,6],[7,4],[6,3],[1,3],[6,5],[3,7],[7,0],[6,5],[0,5],[0,4],[7,5],[7,0],[7,0],[1,3]]
));
