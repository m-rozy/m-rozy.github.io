// Shared by all CBT pages: keeps the last finished attempt so its result survives a reload.
// Relies on each page's globals: examState, QUESTIONS, STORAGE_KEY, finishAndGradeExam.
(function () {
  var KEY = 'cbt_last_' + STORAGE_KEY;
  var grade = window.finishAndGradeExam;

  function load() {
    try {
      var r = JSON.parse(localStorage.getItem(KEY));
      return r && r.total === QUESTIONS.length ? r : null;
    } catch (e) { return null; }
  }

  window.finishAndGradeExam = function () {
    if (examState.finished) return;
    var state = Object.assign({}, examState);
    delete state.timerHandle;
    delete state.activeQuestions;
    try { localStorage.setItem(KEY, JSON.stringify({ total: QUESTIONS.length, finishedAt: Date.now(), state: state })); } catch (e) {}
    grade();
    render();
  };

  function show() {
    var r = load();
    if (!r) return;
    var shift = Date.now() - r.finishedAt; // keeps the reported working time unchanged
    var s = Object.assign({}, examState, r.state, { finished: false, timerHandle: null });
    if (s.endTime) s.endTime += shift;
    if (s.startTime) s.startTime += shift;
    if (s.activeQuestions) s.activeQuestions = QUESTIONS.filter(PACKAGE_CONFIGS[s.mode].filter);
    var unfinished = localStorage.getItem(STORAGE_KEY); // grading clears it; another attempt may be in there
    examState = s;
    document.getElementById('landing-screen').classList.add('hidden');
    grade();
    if (unfinished) localStorage.setItem(STORAGE_KEY, unfinished);
  }

  function render() {
    var r = load();
    var form = document.querySelector('#landing-screen form');
    if (!r || !form) return;
    var b = document.getElementById('btn-last-result');
    if (!b) {
      b = document.createElement('button');
      b.id = 'btn-last-result';
      b.type = 'button';
      b.style.cssText = 'display:block;width:100%;min-height:44px;margin:0 0 16px;padding:10px 16px;border:1px solid currentColor;border-radius:12px;font-size:14px;font-weight:600;text-align:center;cursor:pointer';
      b.onclick = show;
      form.prepend(b);
    }
    b.textContent = 'Lihat hasil terakhir: ' + r.state.studentName + ', ' +
      new Date(r.finishedAt).toLocaleString('id-ID', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
  }

  render();
})();
