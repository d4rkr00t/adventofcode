let data = `57
57
55
57
76
78
57
45
43
78
43
76
43
78
57
45
57
76
43
43
76`;

data = await Deno.readTextFile("./2026/1.txt");

data = data
  .trim()
  .split("\n")
  .map((item) => parseInt(item.trim()));

let res = Object.entries(
  data.reduce((acc, item) => {
    acc[item] = acc[item] ?? 0;
    acc[item] += 1;
    return acc;
  }, {}),
).toSorted((a, b) => a[1] - b[1]);

console.log(res[0][0] * res[1][0] * res[2][0]);
