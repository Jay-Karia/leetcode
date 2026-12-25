function divisorGame(n: number): boolean {
  let turn = 0; // 0 - alice, 1 - bob

  while (n > 1) {
    if (n % 2 === 0) n -= 1;
    else n -= 1;
    turn = 1 - turn; // Switch turns
  }

  return turn === 1; // If it's bob's turn, alice wins
}

console.log(divisorGame(2)); // true
