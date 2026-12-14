// Runs the recursion once and records every call and return.
// The animation simply replays this list, so Back and Next are easy.
function record(problem, args, useMemo) {
  const nodes = [],
    events = [],
    cache = new Map();
  let leaf = 0;

  function visit(args, parent, depth) {
    const node = { label: problem.label(...args), parent, depth };
    nodes.push(node);
    events.push({ type: "call", node });

    const key = args.join(),
      children = [];
    if (useMemo && cache.has(key)) {
      node.value = cache.get(key);
      node.memo = true;
    } else {
      node.value = problem.run(
        (...next) => {
          const child = visit(next, node, depth + 1);
          children.push(child);
          return child.value;
        },
        ...args,
      );
      cache.set(key, node.value);
    }

    // Leaves take the next free column; a parent sits above the middle of its children.
    node.x = children.length ? (children[0].x + children.at(-1).x) / 2 : leaf++;
    events.push({ type: "return", node });
    return node;
  }

  visit(args, null, 0);
  return { nodes, events };
}
