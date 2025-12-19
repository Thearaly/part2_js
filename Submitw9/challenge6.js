function countVote(votes) {
  if (votes.length === 0) {
    return "There is not vote yet";
  }
  let A = 0;
  let B = 0;
  let C = 0;

  for (let i = 0; i < votes.length; i++) {
    if (votes[i] === 'A') {
      A++;
    } else if (votes[i] === 'B') {
      B++;
    } else if (votes[i] === 'C') {
      C++;
    }
  }
  if (A > B && A > C) {
    return "A is the winner";
  }
  if (B > A && B > C) {
    return "B is the winner";
  }
  if (C > A && C > B) {
    return "C is the winner";
  }
  if (A === B && A > C) {
    return "A and B are both winners";
  }
  if (A === C && A > B) {
    return "A and C are both winners";
  }
  if (B === C && B > A) {
    return "B and C are both winners";
  }
  return "A and B and C are all winners";
}
console.log(countVote(['A', 'B', 'A', 'C', 'A']));
console.log(countVote(['A', 'B', 'B', 'C', 'A']));
console.log(countVote([]));

