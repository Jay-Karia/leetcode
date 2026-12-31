function checkStraightLine(coordinates: number[][]): boolean {
  const len = coordinates.length;
  if (len <= 2) return true;

  const [x0, y0] = coordinates[0];
  const [x1, y1] = coordinates[1];

  for (let i = 2; i < len; i++) {
    const [x, y] = coordinates[i];
    if ((y1 - y0) * (x - x0) !== (y - y0) * (x1 - x0)) {
      return false;
    }
  }

  return true;
}

console.log(checkStraightLine([[0,0],[0,1],[0,-1]])) // true
