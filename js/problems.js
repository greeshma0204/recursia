// Every problem: input limits, root arguments, node label, and the recursive function itself.
// run() receives `call`, which records a child node before solving it.
const PROBLEMS = {
  fib: {
    name: "Fibonacci",
    min: 0,
    max: 9,
    def: 5,
    memo: true,
    args: (n) => [n],
    label: (n) => `fib(${n})`,
    run: (call, n) => (n < 2 ? n : call(n - 1) + call(n - 2)),
    code: "fib(n):\n  if n < 2: return n\n  return fib(n-1) + fib(n-2)",
  },
  fact: {
    name: "Factorial",
    min: 0,
    max: 10,
    def: 5,
    args: (n) => [n],
    label: (n) => `fact(${n})`,
    run: (call, n) => (n < 2 ? 1 : n * call(n - 1)),
    code: "fact(n):\n  if n < 2: return 1\n  return n * fact(n-1)",
  },
  stairs: {
    name: "Climbing stairs",
    min: 0,
    max: 8,
    def: 5,
    memo: true,
    args: (n) => [n],
    label: (n) => `ways(${n})`,
    run: (call, n) => (n < 2 ? 1 : call(n - 1) + call(n - 2)),
    code: "ways(n):\n  if n < 2: return 1\n  return ways(n-1) + ways(n-2)",
  },
  power: {
    name: "Fast power 2^n",
    min: 0,
    max: 30,
    def: 13,
    args: (n) => [n],
    label: (n) => `pow(2,${n})`,
    run: (call, n) => {
      if (!n) return 1;
      const half = call(Math.floor(n / 2));
      return half * half * (n % 2 ? 2 : 1);
    },
    code: "pow(n):\n  if n == 0: return 1\n  h = pow(n // 2)\n  return h*h (times 2 if n is odd)",
  },
  subsets: {
    name: "Subsets",
    min: 1,
    max: 4,
    def: 3,
    args: (n) => ["", "abcd".slice(0, n)],
    label: (chosen, rest) => `{${chosen}} | ${rest || "-"}`,
    run: (call, chosen, rest) =>
      rest
        ? call(chosen, rest.slice(1)) + call(chosen + rest[0], rest.slice(1))
        : 1,
    code: "subsets(chosen, rest):\n  if rest is empty: count 1\n  skip the first letter\n  + take the first letter",
  },
  perms: {
    name: "Permutations",
    min: 1,
    max: 4,
    def: 3,
    args: (n) => ["", "abcd".slice(0, n)],
    label: (made, rest) => `"${made}" | ${rest || "-"}`,
    run: (call, made, rest) =>
      rest
        ? [...rest].reduce(
            (total, c, i) =>
              total + call(made + c, rest.slice(0, i) + rest.slice(i + 1)),
            0,
          )
        : 1,
    code: "perms(made, rest):\n  if rest is empty: count 1\n  for each letter in rest:\n    perms(made + letter, others)",
  },
};
