import {
  Solver,
  Variable,
  Operator,
  Constraint,
  Expression,
} from "npm:@lume/kiwi";

let data = `A is at 10606,13707
B is +17,-161 from A
C is -91,+60 from D
E is at 10379,13888
G is +0,-0 from H
SHOVEL is between F and C
F is at 9960,13817
D is between E and B`;

data = await Deno.readTextFile("./2026/7.txt");
data = data
  .trim()
  .split("\n")
  .map((line) => {
    if (line.includes("is at")) {
      let [id, loc] = line.trim().split(" is at ");
      return [id, "is_at", loc.split(",").map(Number)];
    } else if (line.includes("is between")) {
      let [id, loc] = line.trim().split(" is between ");
      return [id, "between", loc.split(" and ")];
    } else if (line.includes("from")) {
      let [id, loc] = line.trim().split(" is ");
      let [diff, from] = loc.split(" from ");
      return [id, "from", [diff.split(",").map(Number), from]];
    }
    return line;
  });

let vars = {};
let s = new Solver();

function lift(a) {
  return Array.isArray(a)
    ? { x: new Expression(a[0]), y: new Expression(a[1]) }
    : a;
}

function point(x, y) {
  const p = { x: new Variable(), y: new Variable() };
  if (x !== undefined) s.addConstraint(new Constraint(p.x, Operator.Eq, x));
  if (y !== undefined) s.addConstraint(new Constraint(p.y, Operator.Eq, y));
  return p;
}

function def(p, x, y) {
  s.addConstraint(new Constraint(p.x, Operator.Eq, x));
  s.addConstraint(new Constraint(p.y, Operator.Eq, y));
}

function add(a, b) {
  a = lift(a);
  b = lift(b);
  return { x: a.x.plus(b.x), y: a.y.plus(b.y) };
}

function push(id, val) {
  vars[id] = vars[id] ?? [];
  vars[id].push(val);
}

function eq(a, b) {
  a = lift(a);
  b = lift(b);
  s.addConstraint(new Constraint(a.x, Operator.Eq, b.x));
  s.addConstraint(new Constraint(a.y, Operator.Eq, b.y));
}

function scale(a, k) {
  return { x: a.x.multiply(k), y: a.y.multiply(k) };
}

function between(a, b, c, t = 0.5) {
  eq(a, add(scale(lift(b), 1 - t), scale(lift(c), t)));
}

function maybeVar(id) {
  let res = vars[id]?.[0];
  if (!res) {
    res = point();
    push(id, res);
  }
  return res;
}

for (let [id, op, ps] of data) {
  if (op === "between") {
    let tmp = maybeVar(id);
    let left = maybeVar(ps[0]);
    let right = maybeVar(ps[1]);
    between(tmp, left, right);
  } else if (op === "from") {
    let tgt = maybeVar(ps[1]);
    let sum = add(tgt, ps[0]);
    let tmp = maybeVar(id);
    def(tmp, sum.x, sum.y);
  } else if (op === "is_at") {
    let tmp = maybeVar(id);
    def(tmp, ps[0], ps[1]);
  }
}

s.updateVariables();
console.log(vars.X);
