"use strict";
const $ = (id) => document.getElementById(id),
  all = (q) => [...document.querySelectorAll(q)],
  val = (id) => $(id).value,
  num = (id) => Number(val(id)),
  on = (id, f) => $(id)?.addEventListener("click", f),
  put = (id, v) => $(id) && ($(id).textContent = v);
const clock = (s) =>
  Math.floor(s / 60) + ":" + String(Math.floor(s % 60)).padStart(2, "0");
function download(name, data, type = "text/plain;charset=utf-8") {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([data], { type }));
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 30000);
}
async function copy(s) {
  try {
    await navigator.clipboard.writeText(s);
    notice("Copied");
  } catch {
    prompt("Copy this text", s);
  }
}
function notice(s) {
  let t = document.createElement("div");
  t.setAttribute("role", "status");
  t.style =
    "position:fixed;bottom:20px;left:5%;max-width:90%;background:#17242b;color:white;padding:12px 18px;border-radius:8px;z-index:10";
  t.textContent = s;
  document.body.append(t);
  setTimeout(() => t.remove(), 3200);
}
function read(id, fn) {
  if ($(id)) $(id).onchange = async () => {
    let f = $(id).files[0];
    if (!f) return;
    $(id).value = "";
    if (f.size > 500000)
      return notice("Choose a text file smaller than 500 KB.");
    try {
      fn(await f.text());
    } catch {
      notice("Could not read the file.");
    }
  };
}
const [task,variantId] = $("tool").dataset.route.split(":");
let mode,
  running = false,
  end,
  remain,
  total,
  round = 0,
  ctx,
  people = [],
  pool = [],
  groups = [],
  stations = [],
  prior = new Set(),
  drawn = [];
const lines = (id) =>
  val(id)
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean);
function shuffle(list) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    let j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function chime() {
  if (!ctx || !$("sound").checked) return;
  const o = ctx.createOscillator(),
    g = ctx.createGain();
  o.connect(g).connect(ctx.destination);
  o.frequency.value = 660;
  g.gain.setValueAtTime(0.12, ctx.currentTime);
  g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.65);
  o.start();
  o.stop(ctx.currentTime + 0.7);
}
function display() {
  const s = Math.ceil(remain / 1000);
  put("time", clock(s).padStart(5, "0"));
  $("dial").style.setProperty(
    "--pct",
    (total ? (100 * remain) / total : 0) + "%",
  );
  // Keep the icon mounted while the timer label changes.
  const go = $("go");
  const label = running ? "Pause" : remain === 0 ? "Restart" : remain < total ? "Resume" : "Start";
  if (go.dataset.action !== label) {
    const icon = go.querySelector(".mi-start");
    if (icon) {
      const strokes = running ? ["M8 5V19", "M16 5V19"]
        : remain === 0 ? ["M21 10A9 9 0 1 0 20 16", "M21 4V10H15"] : ["M6 5Q6 2 9 4L20 11Q21 12 20 13L9 20Q6 22 6 19Z", "M10 10V14"];
      icon.querySelectorAll("path").forEach((path, i) => path.setAttribute("d", strokes[i]));
      go.lastChild.textContent = " " + (window.wordFor?.(label) || label);
    } else {
      go.textContent = window.wordFor?.(label) || label;
    }
    go.dataset.action = label;
  }
  put(
    "round",
    mode === "stations"
      ? "Round " + (round + 1) + " of " + stations.length
      : "",
  );
  if($("next")) $("next").disabled = round >= stations.length - 1 || !groups.length;
  for (const el of all("[data-tab]"))
    el.disabled = running && el.dataset.tab !== mode;
  for (const el of all("#min,#sec,[data-min],#roster,#names,#size,#seats,#mix"))
    el.disabled = running || (el.id === "mix" && !groups.length);
  const invalid = !total || (mode === "stations" && !groups.length);
  $("go").disabled = $("plus").disabled = invalid;
}
function reset() {
  if(! $("min"))return drawGroups();
  running = false;
  round = 0;
  const m = num("min"),
    s = num("sec");
  total = remain =
    val("min") &&
    val("sec") &&
    Number.isInteger(m) &&
    Number.isInteger(s) &&
    m >= 0 &&
    s >= 0 &&
    m <= 180 &&
    s < 60
      ? (m * 60 + s) * 1000
      : 0;
  put(
    "message",
    total ? "" : "Choose minutes from 0 to 180 and seconds from 0 to 59.",
  );
  display();
  drawGroups();
}
function tick() {
  if (!running) return;
  remain = Math.max(0, end - Date.now());
  if (!remain) {
    chime();
    if (mode === "stations" && $("auto").checked) {
      while (end <= Date.now() && round < stations.length - 1) {
        round++;
        end += total;
      }
      remain = Math.max(0, end - Date.now());
      drawGroups();
    }
    if (!remain) {
      running = false;
      put(
        "message",
        mode === "stations" && round < stations.length - 1
          ? "Time to change stations."
          : "Time is up.",
      );
    }
  }
  display();
}
setInterval(tick, 200);
document.addEventListener("visibilitychange", tick);
on("go", () => {
  if ($("sound").checked && window.AudioContext) {
    ctx ??= new AudioContext();
    ctx.resume();
  }
  if (running) {
    tick();
    running = false;
  } else {
    if (!remain) remain = total;
    end = Date.now() + remain;
    running = true;
    put("message", "");
  }
  display();
});
on("reset", reset);
on("plus", () => {
  remain += 60000;
  if (running) end += 60000;
  put("message", "");
  display();
});
on("next", () => {
  running = false;
  round++;
  remain = total;
  put("message", "");
  display();
  drawGroups();
});
for (let el of all("[data-min]"))
  el.onclick = () => {
    $("min").value = el.dataset.min;
    $("sec").value = 0;
    reset();
  };
if($("min")) $("min").oninput = $("sec").oninput = reset;
function picker() {
  put(
    "left",
    ($("exclude").checked ? pool.length : people.length) + " available",
  );
  $("pick").disabled = !($("exclude").checked ? pool.length : people.length);
  put(
    "past",
    drawn.length ? "Previous picks · " + drawn.slice(-10).join(", ") : "",
  );
}
function refill() {
  pool = shuffle(people);
  drawn = [];
  put("picked", "Ready?");
  picker();
}
on("pick", () => {
  const person = $("exclude").checked
    ? pool.pop()
    : people[Math.floor(Math.random() * people.length)];
  put("picked", person);
  drawn.push(person);
  picker();
});
on("refill", refill);
if($("exclude")) $("exclude").onchange = refill;
function roster() {
  people = lines("roster");
  prior.clear();
  put("count", people.length + " entries");
  if (people.length > 150) people = [];
  if($("pick"))refill();
  if($("groups"))group();
}
function seats() {
  const n = num("size");
  if (!Number.isInteger(n) || n < 1 || n > 150)
    return notice("Choose 1 to 150 seats.");
  $("roster").value = Array.from(
    { length: n },
    (_, i) => "Seat " + (i + 1),
  ).join("\n");
  roster();
}
on("seats", seats);
on("clear", () => {
  $("roster").value = "";
  roster();
});
if($("roster")) $("roster").oninput = roster;
function pairs(arr) {
  let result = new Set();
  for (let g of arr)
    for (let i = 0; i < g.length; i++)
      for (let j = 0; j < i; j++)
        result.add(Math.min(g[i], g[j]) + "-" + Math.max(g[i], g[j]));
  return result;
}
function group() {
  stations = $("names") ? lines("names") : [];
  let n = mode === "stations" ? stations.length : num("n");
  groups = [];
  if (
    !people.length ||
    n < 1 ||
    n > Math.min(20, people.length) ||
    !Number.isInteger(n) ||
    (mode === "stations" && new Set(stations).size !== n)
  ) {
    put(
      "error",
      "Use 1–150 entries and up to 20 groups or unique stations, with at least one person per group.",
    );
    $("mix").disabled = $("print").disabled = true;
    reset();
    return;
  }
  put("error", "");
  $("mix").disabled = $("print").disabled = false;
  let best = Infinity;
  for (let attempt = 0; attempt < 32 && best; attempt++) {
    let set = Array.from({ length: n }, () => []);
    shuffle(people.map((_, i) => i)).forEach((id, i) => set[i % n].push(id));
    const score = [...pairs(set)].filter((x) => prior.has(x)).length;
    if (score < best) {
      groups = set;
      best = score;
    }
  }
  prior = pairs(groups);
  reset();
}
function drawGroups() {
  put("groups", "");
  put("plan", "");
  const rotating = mode === "stations";
  if (!groups.length) return;
  groups.forEach((g, i) => {
    let div = document.createElement("section"),
      title = document.createElement("b");
    title.textContent =
      "Group " +
      (i + 1) +
      (rotating ? " · " + stations[(i + round) % groups.length] : "");
    div.append(title, g.map((j) => people[j]).join(", "));
    $("groups").append(div);
  });
  if (rotating) {
    const table = $("plan");
    let row = table.insertRow();
    for (let s of ["Round", ...groups.map((g, i) => "G" + (i + 1))])
      row.insertCell().textContent = s;
    for (let r = 0; r < groups.length; r++) {
      row = table.insertRow();
      row.insertCell().textContent = r + 1;
      groups.forEach(
        (g, i) =>
          (row.insertCell().textContent = stations[(i + r) % groups.length]),
      );
    }
  }
}
on("mix", group);
for(const el of all("#n,#names")) el.oninput=group;
on("print", () => {
  if ($("stage").classList.contains("project")) project();
  window.print();
});
function project() {
  const active = $("stage").classList.toggle("project");
  put("full", active ? "Exit projection" : "Project");
  for (const el of all(
    "header,.hero,.tabs,aside,.privacy,#guide,#about,footer",
  ))
    el.inert = active;
}
on("full", project);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && $("stage").classList.contains("project")) project();
});
function board() {
  put("signal", val("activity"));
  put("note", val("instructions"));
}
if($("instructions")) $("instructions").oninput = $("activity").onchange = board;
on("dice", () => {
  const n = num("sides");
  if (Number.isInteger(n) && n > 1 && n <= 1000)
    put("roll", Math.floor(Math.random() * n) + 1);
  else notice("Choose a whole number from 2 to 1,000.");
});
on("blank", () => {
  $("instructions").value = "";
  put("roll", "");
  board();
});

mode=task;
if ($("roster")) seats();
if (mode==="board") board();
if ($("title")) put("title",mode==="stations"?"Time per station":"Set the timer");
if ($("min")) reset();
