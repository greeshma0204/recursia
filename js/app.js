// Connects the controls, the recorder, the tree and the page.
const $ = (id) => document.getElementById(id);
let nodes = [],
  events = [],
  step = 0,
  timer = null,
  stackSize = 0;

const problem = () => PROBLEMS[$("fn").value];
const duration = () => 1100 - $("speed").value * 100; // milliseconds per step

function build() {
  stop();
  const p = problem();
  const n = Math.min(p.max, Math.max(p.min, Math.floor(+$("n").value) || 0));
  $("n").value = n;
  ({ nodes, events } = record(p, p.args(n), p.memo && $("memo").checked));
  Tree.build(nodes);
  $("code").textContent = p.code;
  step = stackSize = 0;
  show();
  compare(p, n);
}

// Draws the state after the first `step` events.
function show(animate = false) {
  const seen = new Set(),
    done = new Set(),
    stack = [];
  events.slice(0, step).forEach((e) => {
    if (e.type === "call") {
      seen.add(e.node);
      stack.push(e.node);
    } else {
      done.add(e.node);
      stack.pop();
    }
  });
  const time = duration() / 1000;
  nodes.forEach((v) => {
    const state = !seen.has(v)
      ? "hidden"
      : done.has(v)
        ? v.memo
          ? "memo"
          : "done"
        : v === stack.at(-1)
          ? "now"
          : "waiting";
    Tree.setState(v, state, animate, time);
  });

  $("stack").innerHTML =
    [...stack]
      .reverse()
      .map((v) => `<div>${v.label}</div>`)
      .join("") || "<div>empty</div>";
  if (animate && stack.length > stackSize)
    gsap.from("#stack div:first-child", { x: 60, autoAlpha: 0, duration: 0.3 });
  stackSize = stack.length;
  $("stats").textContent =
    `Calls: ${seen.size} / ${nodes.length} · Step ${step} / ${events.length}`;
  gsap.to("#meter", { scaleX: step / events.length, duration: 0.3 });

  const e = events[step - 1];
  $("say").textContent = !e
    ? "Press Play or Next to grow the tree."
    : e.type === "call"
      ? `📞 Calling ${e.node.label}`
      : e.node.memo
        ? `⚡ ${e.node.label} was already solved, so reuse ${e.node.value}`
        : `✅ ${e.node.label} returns ${e.node.value}` +
          (e.node.parent ? ` to ${e.node.parent.label}` : ". Finished!");
  if (!e) return;
  Tree.follow(e.node);
  if (animate && e.type === "return") Tree.send(e.node, time);
}

// Compares the number of calls with and without memoization.
function compare(p, n) {
  const plain = record(p, p.args(n), false).nodes.length;
  const memo = p.memo ? record(p, p.args(n), true).nodes.length : plain;
  $("whyText").textContent = p.memo
    ? `${p.name} with n = ${n}: remembering old answers saves ${plain - memo} calls.`
    : `${p.name} is not using memoization here. Choose Fibonacci or Climbing stairs to see the difference.`;
  [
    ["Plain", plain],
    ["Memo", memo],
  ].forEach(([name, count]) => {
    const counter = { value: 0 };
    const trigger = { trigger: ".compare", start: "top 85%" };
    gsap.killTweensOf(`#bar${name}`);
    gsap.fromTo(
      `#bar${name}`,
      { scaleX: 0 },
      {
        scaleX: count / plain,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: trigger,
      },
    );
    gsap.to(counter, {
      value: count,
      duration: 1.2,
      scrollTrigger: trigger,
      onUpdate: () => ($(`num${name}`).textContent = Math.round(counter.value)),
    });
  });
  ScrollTrigger.refresh();
}

function stop() {
  clearTimeout(timer);
  timer = null;
  $("play").textContent = "▶ Play";
}
function tick() {
  if (step >= events.length) return stop();
  step++;
  show(true);
  timer = setTimeout(tick, duration());
}
function play() {
  if (timer) return stop();
  if (step >= events.length) step = 0;
  $("play").textContent = "⏸ Pause";
  tick();
}
function move(by) {
  stop();
  step = Math.min(events.length, Math.max(0, step + by));
  show(by > 0);
}
function chooseProblem() {
  const p = problem();
  Object.assign($("n"), { min: p.min, max: p.max, value: p.def });
  $("nLabel").textContent = `n (${p.min}–${p.max})`;
  $("memoBox").hidden = !p.memo;
  build();
}

$("fn").innerHTML = Object.entries(PROBLEMS)
  .map(([key, p]) => `<option value="${key}">${p.name}</option>`)
  .join("");
$("play").onclick = play;
$("next").onclick = () => move(1);
$("back").onclick = () => move(-1);
$("fn").onchange = chooseProblem;
$("n").onchange = build;
$("memo").onchange = build;
document.addEventListener("keydown", (e) => {
  if (e.target.closest("input, select, button, a")) return;
  const inLab = $("box").getBoundingClientRect();
  if (inLab.top > innerHeight || inLab.bottom < 0) return; // only when the lab is on screen
  if (e.code === "Space") {
    e.preventDefault();
    play();
  }
  if (e.code === "ArrowRight") move(1);
  if (e.code === "ArrowLeft") move(-1);
});

startEffects();
chooseProblem();
