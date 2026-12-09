(function () {
    const id = document.body.dataset.course;
    const c = COURSES[id];
    const N = c.modules.length;
    const KEY = "cvsu-learn-" + id;
    const PASS = 0.5; // share of questions that must be correct to continue

    const load = (k, fallback) => { try { return JSON.parse(localStorage.getItem(k)) || fallback; } catch (e) { return fallback; } };
    const save = (k, v) => { try { localStorage.setItem(k, typeof v === "string" ? v : JSON.stringify(v)); } catch (e) {} };

    let count = 0; // number of completed modules (modules unlock in order)
    try { count = parseInt(localStorage.getItem(KEY)) || 0; } catch (e) {}
    count = Math.min(count, N);
    let cur = Math.min(count, N - 1);
    let lock = load(KEY + "-lock", {});     // { quizIndex: [lesson indexes still to reread] }
    let scores = load(KEY + "-scores", {}); // { quizIndex: [correct, total] }
    let started = -1;                       // quiz whose instructions were confirmed
    let notice = "";

    // Record this course as enrolled and as the most recently opened one
    const list = load("cvsu-enrolled", []);
    if (!list.includes(id)) { list.push(id); save("cvsu-enrolled", list); }
    save("cvsu-last", id);

    const $ = (x) => document.getElementById(x);
    const isDone = (i) => i < count;
    const unlocked = (i) => i <= count;
    const getQs = (m) => Array.isArray(m.quiz) ? m.quiz : [m.quiz];
    const complete = () => { count = Math.max(count, cur + 1); save(KEY, String(count)); };
    const groupOf = (qi) => { const g = []; for (let j = qi - 1; j >= 0 && !c.modules[j].quiz; j--) g.unshift(j); return g; };
    const pendingQuizFor = (li) => Object.keys(lock).find((q) => lock[q].includes(li));
    const need = (t) => Math.ceil(t * PASS);

    // ---- confirmation dialog ----
    const cm = document.createElement("div");
    cm.className = "cmodal";
    cm.hidden = true;
    cm.innerHTML = `<div class="cbox" role="dialog" aria-modal="true"><h3 id="cTitle"></h3><p id="cText"></p>
        <div class="cactions"><button class="btn-alt" id="cNo">Cancel</button><button class="btn" id="cYes"></button></div></div>`;
    document.body.appendChild(cm);
    let onYes = null;
    function confirmBox(title, text, yesLabel, cb) {
        $("cTitle").textContent = title; $("cText").textContent = text; $("cYes").textContent = yesLabel;
        onYes = cb; cm.hidden = false; $("cYes").focus();
    }
    const closeConfirm = () => { cm.hidden = true; onYes = null; };
    $("cNo").onclick = closeConfirm;
    $("cYes").onclick = () => { const f = onYes; closeConfirm(); if (f) f(); };
    cm.addEventListener("click", (e) => { if (e.target === cm) closeConfirm(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !cm.hidden) closeConfirm(); });

    // ---- quiz views ----
    function quizBody(m, done) {
        const qs = getQs(m);
        const t = qs.length;
        if (done) {
            const s = scores[cur];
            return `<div class="content">` + qs.map((qz, k) =>
                `<h3>${t > 1 ? (k + 1) + ". " : ""}${qz.q}</h3>` +
                qz.options.map((o, j) =>
                    `<label class="opt ${j === qz.answer ? "right" : ""}"><input type="radio" disabled ${j === qz.answer ? "checked" : ""}> ${o}</label>`).join("")).join("") +
                `<div class="msg ok">✓ Quiz passed${s ? " — you scored " + s[0] + " out of " + s[1] + " (" + Math.round(s[0] / s[1] * 100) + "%)" : ""}.</div></div>`;
        }
        if (lock[cur]) {
            const g = groupOf(cur), s = scores["last" + cur];
            return `<div class="content lockbox"><h3>🔒 Quiz locked</h3>
                <p>${s ? "You scored " + s[0] + " out of " + s[1] + " (" + Math.round(s[0] / s[1] * 100) + "%). " : ""}You need at least ${need(t)} out of ${t} correct (50%) to continue. Reread the ${g.length > 1 ? "lessons" : "lesson"} below. Open each one and press “I’ve reread this lesson” to unlock the quiz.</p>
                <ul class="relist">` + g.map((j) =>
                    `<li>${lock[cur].includes(j) ? "📄" : "✓"} <button class="linkbtn" data-goto="${j}">${c.modules[j].title}</button>${lock[cur].includes(j) ? "" : " <small>(reread)</small>"}</li>`).join("") + `</ul></div>`;
        }
        if (started !== cur) {
            return `<div class="content">${notice ? `<div class="msg ok">${notice}</div>` : ""}<h3>📋 Quiz Instructions</h3>
                <ul><li>This quiz has <b>${t} question${t > 1 ? "s" : ""}</b>.</li>
                <li>You must answer <b>all</b> questions before you can check your answers.</li>
                <li>You need at least <b>50%</b> correct (${need(t)} out of ${t}) to proceed to the next module.</li>
                <li>If you score below 50%, the quiz is <b>locked</b> until you reread the lesson${groupOf(cur).length > 1 ? "s" : ""} for this quiz.</li></ul>
                <button class="btn" id="start">I Understand – Start Quiz</button></div>`;
        }
        return `<div class="content">` + qs.map((qz, k) =>
            `<h3>${t > 1 ? (k + 1) + ". " : ""}${qz.q}</h3>` +
            qz.options.map((o, j) => `<label class="opt"><input type="radio" name="q${k}" value="${j}"> ${o}</label>`).join("")).join("") +
            `<div class="msg" id="hint">Answer all ${t} question${t > 1 ? "s" : ""} to enable checking.</div>
             <button class="btn" id="check" disabled>Check Answers</button></div>`;
    }

    function updateCheck() {
        const b = $("check"); if (!b) return;
        const qs = getQs(c.modules[cur]);
        const all = qs.every((_, k) => document.querySelector("input[name=q" + k + "]:checked"));
        b.disabled = !all;
        $("hint").textContent = all ? "All questions answered. You can check your answers now." : "Answer all " + qs.length + " question" + (qs.length > 1 ? "s" : "") + " to enable checking.";
    }

    function submitQuiz() {
        const qs = getQs(c.modules[cur]);
        let right = 0;
        qs.forEach((qz, k) => { const s = document.querySelector("input[name=q" + k + "]:checked"); if (s && +s.value === qz.answer) right++; });
        if (right / qs.length >= PASS) {
            scores[cur] = [right, qs.length]; save(KEY + "-scores", scores);
            complete(); started = -1; render();
        } else {
            scores["last" + cur] = [right, qs.length]; save(KEY + "-scores", scores);
            lock[cur] = groupOf(cur); save(KEY + "-lock", lock);
            started = -1; render();
        }
    }

    function render() {
        const pct = Math.round((count / N) * 100);
        const m = c.modules[cur];
        const done = isDone(cur);

        $("summary").innerHTML =
            `<div class="sum-top"><div class="sum-icon">${c.icon}</div><div><h1>${c.title}</h1><p>${c.desc}</p></div></div>
             <div class="row"><span>Progress</span><span>${count}/${N} modules</span></div>
             <div class="bar"><div style="width:${pct}%"></div></div>
             <div class="pct">${pct}% Complete</div>`;

        $("modules").innerHTML = `<h2>Course Modules</h2><ul class="mod-list">` +
            c.modules.map((x, i) =>
                `<li class="mod ${isDone(i) ? "done" : ""} ${i === cur ? "active" : ""} ${unlocked(i) ? "" : "locked"}" data-i="${i}">
                    <span class="badge">${isDone(i) ? "✓" : unlocked(i) ? i + 1 : "🔒"}</span>
                    <span><b>${x.title}</b><small>${x.quiz ? (lock[i] ? "❓ Quiz · locked, reread lessons" : "❓ Quiz") : "📄 Lesson"}</small></span>
                 </li>`).join("") + `</ul>`;

        const body = m.quiz ? quizBody(m, done) : `<div class="content">${m.html}</div>`;
        notice = "";

        let action = "";
        const pq = !m.quiz ? pendingQuizFor(cur) : undefined;
        if (pq !== undefined) action += `<button class="btn" id="reread">✓ I’ve reread this lesson</button>`;
        if (!m.quiz && !done) action += `<button class="btn" id="go">Mark as Complete &amp; Continue →</button>`;
        else if (done && cur < N - 1) action += `<button class="btn" id="next">Next Module →</button>`;
        else if (done) action += `<div class="msg ok">🎉 You completed this course!</div>`;

        $("viewer").innerHTML =
            `<div class="v-head"><div><h2>${m.title}</h2><p>This module is required</p></div><span class="pill">Module ${cur + 1} of ${N}</span></div>
             <div class="v-body">${body}<div class="actions">${action}</div></div>`;

        if ($("go")) $("go").onclick = () => { complete(); if (cur < N - 1) cur++; started = -1; render(); scrollTo(0, 0); };
        if ($("next")) $("next").onclick = () => { cur++; started = -1; render(); scrollTo(0, 0); };
        if ($("start")) $("start").onclick = () => { started = cur; render(); };
        if ($("check")) {
            $("check").onclick = () => confirmBox("Check your answers?", "Are you sure you want to check your answers? You can’t change them after this.", "Yes, check answers", submitQuiz);
            updateCheck();
        }
        if ($("reread")) $("reread").onclick = () => {
            lock[pq] = lock[pq].filter((x) => x !== cur);
            if (!lock[pq].length) { delete lock[pq]; cur = +pq; notice = "🔓 Quiz unlocked. Good luck!"; }
            else cur = lock[pq].find((x) => x > cur) ?? lock[pq][0];
            save(KEY + "-lock", lock); started = -1; render(); scrollTo(0, 0);
        };
        document.querySelectorAll("[data-goto]").forEach((b) => { b.onclick = () => { cur = +b.dataset.goto; started = -1; render(); scrollTo(0, 0); }; });
    }

    $("viewer").addEventListener("change", updateCheck);
    $("modules").addEventListener("click", (e) => {
        const li = e.target.closest(".mod");
        if (li && unlocked(+li.dataset.i)) { cur = +li.dataset.i; started = -1; render(); }
    });

    render();
})();
