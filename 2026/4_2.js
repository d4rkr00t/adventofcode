let data = `rro??
?g
?g???
??r?????
??g?
??
yy?v?o
???v
b?g??
?y??v?or
????r?o
??
?????
?r??v?r`;

data = await Deno.readTextFile("./2026/4.txt");
data = data
  .trim()
  .replaceAll("\n", "")
  .split("\n")
  .map((line) => line.trim());

let res = 0;

for (let line of data) {
  let letters = Array.from(new Set(line.split("").filter((ch) => ch !== "?")));
  if (!letters.length) {
    res += 1;
    continue;
  }

  res += bfs(letters, line);
}

function get_full_pattern(cur, pattern) {
  return cur
    .join("")
    .repeat(Math.ceil(pattern.length / cur.length))
    .substr(0, pattern.length);
}

function isMatching(cur, p2) {
  let p1 = get_full_pattern(cur, p2);
  for (let i = 0; i < p2.length; i++) {
    if (p2[i] === "?") continue;
    if (p1[i] === "?" && p2[i] !== "?") {
      cur[i % cur.length] = p2[i];
      p1 = get_full_pattern(cur, p2);
    }
    if (p2[i] !== p1[i]) return false;
  }

  return true;
}

function bfs(letters, pattern) {
  let visited = new Set([pattern[0]]);
  let queue = [[pattern[0], 0]];
  while (queue.length) {
    let [cur, pos] = queue.shift();
    if (cur.length > pattern.length) {
      console.log("too long");
      break;
    }

    if (cur) {
      if (cur.length >= letters.length && isMatching(cur.split(""), pattern)) {
        return cur.length;
      }
    }

    let next = cur + pattern[pos + 1];
    if (visited.has(next)) continue;
    visited.add(next);
    queue.push([next, pos + 1]);
  }

  return Infinity;
}

console.log(res);
