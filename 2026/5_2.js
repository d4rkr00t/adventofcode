let data = `[9] [*9] [/2] [1->9] [oct] [bksp]`;

data = await Deno.readTextFile("./2026/5.txt");
data = data
  .trim()
  .split(" ")
  .map((input) => input.substring(1, input.length - 1).trim());

let num_ops = Infinity;

function bfs() {
  let sum = 0;
  let seen = new Set([0]);
  let seen_num = new Set();
  let queue = [["", 0, 0]];

  while (queue.length) {
    let [cur, val, ops] = queue.shift();
    if (!seen_num.has(val)) {
      sum += val;
      seen_num.add(val);
    }

    if (ops === num_ops) continue;

    for (let op of data) {
      let next = 0;
      let kk = `${cur}|${op}`;

      if (seen.has(kk)) continue;
      seen.add(kk);

      if (op === "oct") {
        next = parseInt(val.toString(8));
        if (next > 9999 || seen_num.has(next)) continue;
        queue.push([kk, next, ops + 1]);
      } else if (op === "bksp") {
        next = Math.floor(val / 10);
        if (next > 9999 || seen_num.has(next)) continue;
        queue.push([kk, next, ops + 1]);
      } else if (op.startsWith("*")) {
        next = val * parseInt(op.substring(1));
        if (next > 9999 || seen_num.has(next)) continue;
        queue.push([kk, next, ops + 1]);
      } else if (op.startsWith("/")) {
        next = Math.floor(val / parseInt(op.substring(1)));
        if (next > 9999 || seen_num.has(next)) continue;
        queue.push([kk, next, ops + 1]);
      } else if (op.includes("->")) {
        let [f, t] = op.split("->");
        next = parseInt(val.toString().replaceAll(f, t));
        if (next > 9999 || seen_num.has(next)) continue;
        queue.push([kk, next, ops + 1]);
      } else {
        next = val * 10 + parseInt(op);
        if (next > 9999 || seen_num.has(next)) continue;
        queue.push([kk, next, ops + 1]);
      }
    }
  }

  return sum;
}

console.log(data);
console.log(bfs());
