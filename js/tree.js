// Draws the SVG tree and animates each change of state.
const Tree = (() => {
  const svg = document.getElementById("tree");
  const box = document.getElementById("box");
  const X = (v) => 60 + v.x * 96;
  const Y = (v) => 40 + v.depth * 86;
  let nodes = [],
    scale = 1,
    balls;

  function el(tag, attrs, parent, text) {
    const e = document.createElementNS("http://www.w3.org/2000/svg", tag);
    for (const key in attrs) e.setAttribute(key, attrs[key]);
    if (text !== undefined) e.textContent = text;
    parent.appendChild(e);
    return e;
  }

  function build(list) {
    gsap.killTweensOf(svg.querySelectorAll("*"));
    nodes = list;
    svg.innerHTML = "";
    const width = Math.max(...nodes.map(X)) + 60,
      height = Math.max(...nodes.map(Y)) + 60;
    scale = Math.max(0.7, Math.min(1, box.clientWidth / width)); // shrink wide trees to fit
    svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
    svg.setAttribute("width", width * scale);
    svg.setAttribute("height", height * scale);
    const edges = el("g", {}, svg);

    nodes.forEach((v) => {
      if (v.parent) {
        const p = v.parent;
        v.edge = el(
          "path",
          {
            class: "edge",
            d: `M${X(p)} ${Y(p) + 40} C${X(p)} ${Y(p) + 62},${X(v)} ${Y(v) - 55},${X(v)} ${Y(v) - 16}`,
          },
          edges,
        );
        gsap.set(v.edge, { autoAlpha: 0 });
      }
      const place = el("g", { transform: `translate(${X(v)} ${Y(v)})` }, svg);
      v.g = el("g", { class: "node" }, place);
      el("rect", { x: -43, y: -16, width: 86, height: 32, rx: 10 }, v.g);
      el("text", { y: 4 }, v.g, v.label);
      v.out = el("text", { class: "ret", y: 33 }, v.g, "");
      v.state = "hidden";
      gsap.set(v.g, { autoAlpha: 0, svgOrigin: "0 0", smoothOrigin: false }); // scale from the node's centre
    });
    balls = el("g", {}, svg);
  }

  function setState(v, state, animate, time) {
    if (v.state === state) return;
    const appearing = v.state === "hidden";
    v.state = state;
    v.g.setAttribute("class", `node ${state}`);
    v.out.textContent =
      state === "done" || state === "memo" ? `↑ ${v.value}` : "";

    const visible = state === "hidden" ? 0 : 1;
    gsap.set(v.g, { autoAlpha: visible });
    if (v.edge) gsap.set(v.edge, { autoAlpha: visible });
    if (!animate || !visible) return;

    gsap.fromTo(
      v.g,
      { scale: appearing ? 0 : 1.3 },
      {
        scale: 1,
        smoothOrigin: false,
        duration: time,
        ease: "elastic.out(1, .5)",
        overwrite: true,
      },
    );
    if (appearing && v.edge)
      gsap.fromTo(
        v.edge,
        { drawSVG: "0%" },
        { drawSVG: "100%", duration: time * 0.6 },
      );
  }

  // A glowing dot carries the return value back up the edge.
  function send(v, time) {
    const ring = el(
      "circle",
      { class: "ring", cx: X(v), cy: Y(v), r: 20 },
      balls,
    );
    gsap.to(ring, {
      attr: { r: 60 },
      opacity: 0,
      duration: time,
      onComplete: () => ring.remove(),
    });
    if (!v.edge) return;
    const ball = el("circle", { class: "ball", r: 7 }, balls);
    const length = v.edge.getTotalLength(),
      trip = { at: length };
    const move = () => {
      const p = v.edge.getPointAtLength(trip.at);
      ball.setAttribute("cx", p.x);
      ball.setAttribute("cy", p.y);
    };
    move();
    gsap.to(trip, {
      at: 0,
      duration: time * 0.8,
      ease: "power2.inOut",
      onUpdate: move,
      onComplete: () => ball.remove(),
    });
  }

  function follow(v) {
    box.scrollTo({
      left: X(v) * scale - box.clientWidth / 2,
      top: Y(v) * scale - box.clientHeight / 2,
      behavior: "smooth",
    });
  }

  return { build, setState, send, follow };
})();
