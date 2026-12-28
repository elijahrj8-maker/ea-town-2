// The rules of the Client desk: pick a client's forms, put their papers on the return, catch the mistake and choose the due date.
// No page code here. Tested by studio/test_client.js. The clients come from clients.js, made from studio/clients.py.
(function () {
  "use strict";
  var G = window.GAMES, C = window.CLIENTS || { list: [], forms: [], questions: {} };
  function mark(g, key, right, text, why) {          // one choice; only the first try counts
    g.of += 1;
    if (right) g.right += 1; else g.missed.push({ text: text, why: why });
    if (key) { if (g.keys[key] === undefined) g.keys[key] = right; else if (!right) g.keys[key] = false; }
    return right;
  }
  G.client = {
    STEPS: ["Forms", "Numbers", "Mistake", "Due date", "Follow it"],
    list: function () { return C.list; },
    get: function (id) { return C.list.filter(function (c) { return c.id === id; })[0] || null; },
    next: function (st, not) {                       // the first client you haven't finished, or null
      var won = G.wins(st, "client");
      return C.list.filter(function (c) { return c.id !== not && won.indexOf(c.id) < 0; })[0] || null;
    },
    start: function (id, rnd) {
      var c = G.client.get(id);
      return { id: id, c: c, forms: LEARN.shuffle(c.forms.map(function (_, i) { return i; }), rnd), left: LEARN.shuffle(c.papers.map(function (_, i) { return i; }), rnd),
        tried: {}, sums: c.lines.map(function () { return 0; }), right: 0, of: 0, missed: [], keys: {} };
    },
    forms: function (g, picked) {                    // picked = numbers of the chosen forms; gives back which choices were right
      return g.c.forms.map(function (f, i) {
        var chose = picked.indexOf(i) >= 0;
        return mark(g, f.key, chose === !!f.need, f.name + (f.need ? ": needed" : ": not needed"), f.why);
      });
    },
    paper: function (g) { return g.left.length ? g.left[0] : null; },
    put: function (g, line) {                        // line = its number, or the number after the last one for "none of these"
      var i = g.left.shift(), p = g.c.papers[i], ok = p.line === line;
      if (!g.tried[i]) { g.tried[i] = 1; mark(g, p.key, ok, p.text, p.why); }
      if (ok) { if (line < g.sums.length) g.sums[line] += p.n; } else g.left.push(i);
      return { ok: ok, paper: p };
    },
    total: function (g) { return g.c.lines.reduce(function (sum, l, i) { return sum + l.sign * g.sums[i]; }, 0); },
    spot: function (g, line) {                       // which line is wrong? You can keep looking, but only the first try counts
      var d = g.c.draft, ok = line === d.bad;
      if (!g.spotted) { g.spotted = true; mark(g, d.key, ok, "The mistake was " + d.lines[d.bad].label + ": " + d.lines[d.bad].text, d.why); }
      return ok;
    },
    twist: function (g, n) { var t = g.c.twist; return mark(g, t.key, n === 0, t.title + ": " + t.picks[0], t.why); },                                         // the surprise after the papers; the right one is number 0
    repair: function (g, n) { var d = g.c.draft; return mark(g, d.key, n === 0, d.lines[d.bad].label + " should say: " + d.repair[0], d.why); },   // the right one is number 0
    due: function (g, right, q) { return mark(g, g.c.due, right, "Due date: " + q.a[q.c], q.why); },
    hop: function (g, n, name) { var h = g.c.flow.hops[n]; return mark(g, h.key, name === h.a, h.q + " " + h.a, h.why); },
    book: function () { return C.forms; },
    form: function (name) { return C.forms.filter(function (f) { return f.name === name; })[0]; },
    met: function (st) {                             // the forms you've met in the folders you've finished, traps too
      var won = G.wins(st, "client"), on = {};
      C.list.forEach(function (c) {
        if (won.indexOf(c.id) < 0) return;
        c.forms.forEach(function (f) { on[f.name] = 1; });
        if (c.twist && c.twist.form) on[c.twist.form] = 1;
        on[c.form] = on[c.flow.first] = 1;
        c.flow.hops.forEach(function (h) { on[h.a] = 1; });
        if (c.flow.last) on[c.flow.last] = 1;
      });
      return C.forms.filter(function (f) { return on[f.name]; }).map(function (f) { return f.name; });
    },
    stars: function (g) { var n = g.missed.length; return n === 0 ? 3 : n <= g.of / 4 ? 2 : 1; }
  };

  var older = G.badges;
  G.badges = function (st, bests, exam) {
    var all = older(st, bests, exam), n = C.list.length;
    if (TOWN.games.indexOf("client") < 0 || !n) return all;
    return all.concat([{ id: "client", name: "Open for business", how: "Finish a folder for all " + n + " clients", got: C.list.every(function (c) { return G.wins(st, "client").indexOf(c.id) >= 0; }), icon: "desk" }]);
  };
})();
