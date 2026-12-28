// The top of the real form, with its number and plain title underneath.
WIDGETS.formPic = function (name) {
  "use strict";
  var el = SIE.el, f = GAMES.client.form(name);
  return el("span", { class: "form-pic" }, [el("span", { class: "form-top" }, el("img", { src: "art/forms/" + f.pages[0] + "-top.webp", alt: "" })), el("span", { class: "form-title" }, [el("b", {}, name), " " + f.title])]);
};

// Opens the real form, a whole page at a time.
WIDGETS.realForm = function (name) {
  "use strict";
  var el = SIE.el, f = GAMES.client.form(name), title = el("h2", { id: "real-form", tabindex: "-1" }, name), box = el("dialog", { class: "real-form", "aria-labelledby": "real-form" });
  box.append(el("div", { class: "real-head" }, [el("div", {}, [title, el("p", {}, f.note + ".")]), SIE.button("Close", function () { box.close(); }, "btn small")]),
    el("div", { class: "real-pages" }, f.pages.map(function (p, i) { return el("a", { href: "art/forms/" + p + ".webp", target: "_blank", rel: "noopener" }, el("img", { src: "art/forms/" + p + ".webp", alt: "Page " + (i + 1) + " of the real " + name + ". Opens the picture by itself, so you can zoom in." })); })),
    el("p", { class: "real-foot" }, ["Tap the page to zoom in. ", el("a", { href: f.url }, "Get " + name + " on irs.gov")]));
  box.addEventListener("click", function (e) { if (e.target === box) box.close(); });
  box.addEventListener("close", function () { box.remove(); });
  document.body.append(box);
  box.showModal();
  title.focus({ preventScroll: true });
};

// Draws one client's folder for the Client desk. The rules are in games3.js. opts.end(game) is called when the return is sent.
WIDGETS.client = function (holder, id, opts) {
  "use strict";
  var el = SIE.el, button = SIE.button, money = WIDGETS.money, pose = WIDGETS.pose, R = GAMES.client, g = R.start(id, Math.random), c = g.c;
  var trail = el("ol", { class: "folder-steps", "aria-label": "Steps" }), box = el("div", { class: "folder-step" });
  holder.replaceChildren(el("div", { class: "client-desk" }, [trail, box]));

  function step(n, title, kids) {
    trail.replaceChildren.apply(trail, R.STEPS.map(function (t, i) {
      return el("li", { class: i < n ? "done" : i === n ? "now" : "", "aria-current": i === n ? "step" : null }, [el("span", { class: "n", "aria-hidden": "true" }, i < n ? SIE.icon("check") : String(i + 1)), el("span", {}, t)]);
    }));
    var h = el("h2", { tabindex: "-1" }, title);
    box.replaceChildren.apply(box, [h].concat(kids).filter(Boolean));
    h.focus({ preventScroll: true });
    SIE.toTop(holder);
  }
  function talk(text, who) { return el("div", { class: "says" }, [el("img", { src: "art/face-" + (who || c.who) + ".webp", alt: "", width: 56, height: 56 }), el("p", {}, "\u201c" + text + "\u201d")]); }
  function facts() { return el("ul", { class: "facts-list" }, c.facts.map(function (f) { return el("li", {}, f); })); }
  function story(open) {
    return open ? el("div", { class: "story" }, [talk(c.says), facts()]) : el("details", { class: "story" }, [el("summary", {}, "Read the client\u2019s story again"), talk(c.says), facts()]);
  }
  function onward(text, act) {                       // the button that moves on
    var b = button(text, act), row = el("div", { class: "row" }, b);
    box.append(row);
    b.focus({ preventScroll: true });
    if (b.getBoundingClientRect().bottom > innerHeight - 24) b.scrollIntoView({ block: "end", behavior: SIE.calm.matches ? "auto" : "smooth" });
  }

  // ---------------------------------------------------------------- 1. which forms?
  function forms() {
    var picked = [], go = button("Check my forms", check), say = el("p", { class: "sort-say", role: "status" }, "Tap every form that\u2019s needed. Some don\u2019t belong.");
    go.disabled = true;
    var cards = {}, tray = el("div", { class: "tray" }, g.forms.map(function (i) {
      var f = c.forms[i], b = el("button", { type: "button", class: "form-card", "aria-pressed": "false", on: { click: function () {
        var at = picked.indexOf(i);
        if (at < 0) picked.push(i); else picked.splice(at, 1);
        b.setAttribute("aria-pressed", String(at < 0));
        go.disabled = !picked.length;
      } } }, [WIDGETS.formPic(f.name), el("span", { class: "unseen" }, f.what)]);
      return cards[i] = b;
    })), row = el("div", { class: "row" }, go);
    step(0, "Which forms are needed?", [story(true), tray, el("details", { class: "story look-up" }, [el("summary", {}, "What are these forms for?"), el("ul", { class: "facts-list" }, g.forms.map(function (i) { var f = R.form(c.forms[i].name); return el("li", {}, [el("b", {}, f.name + ": "), f.who + "."]); }))]), say, row]);
    function check() {
      var res = R.forms(g, picked), right = res.filter(Boolean).length, all = right === res.length;
      row.remove();
      g.forms.forEach(function (i) {
        var f = c.forms[i], b = cards[i];
        b.disabled = true;
        b.classList.add(res[i] ? "right" : "wrong");
        b.append(el("small", {}, [el("b", {}, (!f.need ? "Not needed. " : res[i] ? "Needed. " : "You missed this one. ")), f.why]));
      });
      SIE.sound(all ? "coin" : "wrong");
      say.textContent = all ? "All of them right!" : "You got " + right + " of " + res.length + " right. Have a look at the red ones.";
      onward("Open the papers", papers);
    }
  }

  // ---------------------------------------------------------------- 2. put each paper on a line: tap the line, or drag the paper there
  function papers() {
    var n = c.lines.length, busy = false, drag = null, card = el("div", { class: "sort-card paper" }), count = el("p", { class: "count" }), say = el("p", { class: "sort-say", role: "status" }, "Tap a line, or drag the paper onto it.");
    var amounts = c.lines.map(function () { return el("span", { class: "amount" }, ""); });
    var rows = c.lines.map(function (l, i) { return el("button", { type: "button", class: "form-line", on: { click: function () { put(i); } } }, [el("span", {}, l.label), amounts[i]]); });
    rows.push(el("button", { type: "button", class: "form-line none", on: { click: function () { put(n); } } }, el("span", {}, c.off)));
    var sum = el("b", { class: "amount" }, money(0));
    var sheet = el("div", { class: "form-sheet" }, [el("div", { class: "form-name" }, [el("p", {}, [el("b", {}, c.form), " Practice version"]), button("See the real one", function () { WIDGETS.realForm(c.form); }, "btn small plain")])].concat(rows.slice(0, n), el("p", { class: "form-line total" }, [el("span", {}, c.total), sum])));
    step(1, "Where does each paper go?", [el("div", { class: "papers" }, [el("div", { class: "pile-of" }, [count, el("div", { class: "table" }, card), say]), el("div", {}, [sheet, rows[n], el("div", { class: "keep-in-mind" }, [el("b", {}, "Keep in mind"), facts()])])]), story(false)]);
    card.addEventListener("pointerdown", function (e) { if (busy) return; drag = { x: e.clientX, y: e.clientY }; card.setPointerCapture(e.pointerId); card.classList.add("held"); });
    card.addEventListener("pointermove", function (e) {
      if (!drag) return;
      card.style.transform = "translate(" + (e.clientX - drag.x) + "px," + (e.clientY - drag.y) + "px)";
      var i = over(e);
      rows.forEach(function (r, k) { r.classList.toggle("near", k === i); });
    });
    ["pointerup", "pointercancel"].forEach(function (name) { card.addEventListener(name, function (e) {
      if (!drag) return;
      var i = name === "pointerup" ? over(e) : -1;
      drag = null;
      card.classList.remove("held");
      rows.forEach(function (r) { r.classList.remove("near"); });
      card.style.transform = "";
      if (i >= 0) put(i);
    }); });
    next();
    function over(e) { return rows.findIndex(function (r) { var b = r.getBoundingClientRect(); return e.clientX > b.left && e.clientX < b.right && e.clientY > b.top && e.clientY < b.bottom; }); }
    function next() {
      var p = c.papers[R.paper(g)];
      busy = false;
      count.textContent = g.left.length + (g.left.length === 1 ? " paper left" : " papers left");
      card.replaceChildren(el("span", {}, p.text), el("b", {}, money(p.n)));
      pose(card, "deal", 300);
    }
    function put(i) {
      if (busy) return;
      busy = true;
      var r = R.put(g, i), to = rows[r.paper.line];
      SIE.sound(r.ok ? "coin" : "wrong");
      if (r.ok) {
        if (i < n) amounts[i].textContent = money(g.sums[i]);
        sum.textContent = money(R.total(g));
        pose(rows[i], "yes", 700);
        say.textContent = "Right! " + r.paper.why;
        if (R.paper(g) === null) return done();
        setTimeout(next, 500);
      } else {
        pose(card, "miss", 420);
        pose(to, "here", 1600);
        say.textContent = (r.paper.line === n ? "It goes on none of these lines. " : "It goes on \u201c" + c.lines[r.paper.line].label + "\u201d. ") + r.paper.why + " It\u2019ll come back.";
        setTimeout(next, 900);
      }
    }
    function done() {
      count.textContent = "All the papers are in";
      card.replaceChildren(el("span", {}, c.total), el("b", {}, money(R.total(g))));
      card.classList.add("finished");
      rows.forEach(function (r) { r.disabled = true; });
      busy = true;
      if (c.twist) onward("See what just came in", twist); else onward("Check the draft", draft);
    }
  }

  // ---------------------------------------------------------------- a surprise: someone turns up with a question or a bad idea
  function twist() {
    var t = c.twist, over = false, say = el("div", { class: "why", role: "status" });
    var picks = LEARN.shuffle([0, 1, 2], Math.random).map(function (n) { return el("button", { type: "button", class: "form-card fix", "data-n": String(n), on: { click: function () { choose(n); } } }, t.picks[n]); });
    step(1, t.title, [talk(t.says, t.who), el("h3", {}, t.q), el("div", { class: "tray three" }, picks), say, story(false)]);
    function choose(n) {
      if (over) return;
      over = true;
      var ok = R.twist(g, n);
      SIE.sound(ok ? "coin" : "wrong");
      picks.forEach(function (b) { b.disabled = true; var k = Number(b.dataset.n); if (k === 0) b.classList.add("right"); else if (k === n) b.classList.add("wrong"); });
      say.classList.add(ok ? "good" : "bad");
      say.append(el("p", {}, [el("b", {}, ok ? "Good call. " : "Not quite. "), t.why]));
      onward("Check the draft", draft);
    }
  }

  // ---------------------------------------------------------------- 3. check the draft against the client's file, find the wrong line, then fix it
  function draft() {
    var d = c.draft, over = false, open = -1, say = el("div", { class: "why", role: "status" }), fix = el("div", { class: "hop" });
    var rows = d.lines.map(function (l, i) {
      var b = el("button", { type: "button", class: "line", "aria-expanded": "false", on: { click: function () { show(open === i ? -1 : i); } } }, [el("span", {}, l.label), el("b", {}, l.text)]);
      var pick = button("This line is wrong", function () { tap(i); }, "btn small"), more = el("div", { class: "check" }, [el("p", {}, [el("b", {}, "In the file: "), l.file]), el("p", {}, [el("b", {}, "The rule: "), l.rule]), pick]);
      more.hidden = true;
      return { b: b, more: more, pick: pick };
    });
    step(2, "Find the mistake", [el("p", {}, "A helper typed up this draft, and one line is wrong. Tap a line to check it against " + c.name.split("'")[0].replace(/^The /, "the ") + "\u2019s file."),
      el("div", { class: "letter" }, [el("div", { class: "from" }, [SIE.icon("numbers"), el("p", {}, [el("b", {}, "Draft for " + c.name.replace(/^The /, "the ")), el("small", {}, "Look it over before it\u2019s sent")])]), el("div", { class: "lines draft" }, rows.map(function (r) { return el("div", {}, [r.b, r.more]); }))]), say, fix, story(false)]);
    function show(i) {
      open = i;
      rows.forEach(function (r, k) { r.more.hidden = k !== i; r.b.setAttribute("aria-expanded", String(k === i)); });
    }
    function tap(i) {
      if (over) return;
      var ok = R.spot(g, i);
      SIE.sound(ok ? "coin" : "wrong");
      rows[i].pick.remove();
      say.className = "why " + (ok ? "good" : "bad");
      if (!ok) {
        rows[i].b.classList.add("fine");
        say.replaceChildren(el("p", {}, [el("b", {}, "That line is fine. "), "It matches the file and the rule. Keep looking."]));
        show(-1);
        var left = rows.filter(function (r, k) { return !r.b.classList.contains("fine"); })[0];
        left.b.focus({ preventScroll: true });
        return;
      }
      over = true;
      rows[i].b.classList.add("flagged");
      rows.forEach(function (r) { r.pick.remove(); });
      say.replaceChildren(el("p", {}, [el("b", {}, "You caught it. "), "Now fix it."]));
      repair();
    }
    function repair() {
      var done = false, h3 = el("h3", { tabindex: "-1" }, "What should \u201c" + d.lines[d.bad].label + "\u201d say?");
      var picks = LEARN.shuffle([0, 1, 2], Math.random).map(function (n) { return el("button", { type: "button", class: "form-card fix", "data-n": String(n), on: { click: function () { choose(n); } } }, d.repair[n]); });
      fix.replaceChildren(h3, el("div", { class: "tray three" }, picks));
      h3.focus({ preventScroll: true });
      fix.scrollIntoView({ block: "center", behavior: SIE.calm.matches ? "auto" : "smooth" });
      function choose(n) {
        if (done) return;
        done = true;
        var ok = R.repair(g, n), why = el("div", { class: "why " + (ok ? "good" : "bad"), role: "status" }, el("p", {}, [el("b", {}, ok ? "Fixed! " : "It should say \u201c" + d.repair[0] + ".\u201d "), d.why]));
        SIE.sound(ok ? "coin" : "wrong");
        picks.forEach(function (b) { b.disabled = true; var k = Number(b.dataset.n); if (k === 0) b.classList.add("right"); else if (k === n) b.classList.add("wrong"); });
        rows[d.bad].b.classList.remove("flagged");
        rows[d.bad].b.classList.add("fine");
        rows[d.bad].b.lastChild.textContent = d.repair[0];
        fix.append(why);
        onward("Choose the due date", date);
      }
    }
  }

  // ---------------------------------------------------------------- 4. when is it due?
  function date() {
    var q = LEARN.question(c.due, Math.random), ask = SIE.ask(q, { done: function (ok) { R.due(g, ok, q); SIE.sound(ok ? "coin" : "wrong"); }, button: "Follow the money", next: follow });
    step(3, "When is it due?", [talk(c.ask), ask]);
  }

  // ---------------------------------------------------------------- 5. follow one number from form to form
  function follow() {
    var F = c.flow, at = 0, pic = WIDGETS.formPic, road = el("ol", { class: "money-road", "aria-label": "Where the money has been" }), coin = el("span", { class: "money-tag" }, money(F.n)), ask = el("div", { class: "hop" });
    step(4, "Follow the money", [el("p", {}, "One number travels from form to form. Pick where it goes next."), el("p", { class: "carry" }, [F.carry + ": ", el("b", {}, money(F.n))]), road, ask]);
    stop(F.first);
    hop();
    function stop(name) { var li = el("li", {}, [pic(name), coin]); road.append(li); pose(li, "land", 500); road.scrollLeft = road.scrollWidth; }
    function hop() {
      var h = F.hops[at], over = false, say = el("div", { class: "why", role: "status" }), h3 = el("h3", { tabindex: "-1" }, h.q);
      var cards = LEARN.shuffle([h.a].concat(h.wrong), Math.random).map(function (name) { return el("button", { type: "button", class: "form-card", "data-form": name, on: { click: function () { pick(name); } } }, pic(name)); });
      ask.replaceChildren(h3, el("div", { class: "tray three" }, cards), say);
      if (at) h3.focus({ preventScroll: true });
      function pick(name) {
        if (over) return;
        over = true;
        var ok = R.hop(g, at, name), last = at === F.hops.length - 1;
        SIE.sound(ok ? "coin" : "wrong");
        cards.forEach(function (b) { b.disabled = true; var n = b.dataset.form; if (n === h.a) b.classList.add("right"); else if (n === name) b.classList.add("wrong"); });
        say.classList.add(ok ? "good" : "bad");
        say.append(el("p", {}, [el("b", {}, ok ? "Right! " : "It\u2019s " + h.a + ". "), h.why]));
        if (!ok) { var f = R.form(name); say.append(el("p", {}, [el("b", {}, name + " is for: "), f.who.charAt(0).toLowerCase() + f.who.slice(1) + "."])); }
        coin.textContent = money(h.n);
        if (h.a !== F.first) stop(h.a);
        at += 1;
        if (last) { if (F.last) stop(F.last); say.append(el("p", {}, F.end)); }
        var b = button(last ? "Close the folder" : "Keep following", last ? function () { opts.end(g); } : hop);
        ask.append(el("div", { class: "row" }, b));
        b.focus({ preventScroll: true });
        if (b.getBoundingClientRect().bottom > innerHeight - 24) b.scrollIntoView({ block: "end", behavior: SIE.calm.matches ? "auto" : "smooth" });
      }
    }
  }
  forms();
};
