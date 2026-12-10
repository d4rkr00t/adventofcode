export function getNextDirs(row, col) {
  let dirs = [];

  for (let [x, y, d] of [
    [-1, 0, "U"],
    [0, 1, "R"],
    [1, 0, "D"],
    [0, -1, "L"],
  ]) {
    dirs.push([row + x, col + y, d]);
  }

  return dirs;
}
