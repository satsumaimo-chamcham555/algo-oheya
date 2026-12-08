/* =========================================================
   アルゴリズムのおへや ― 説明文の高さをそろえる
   説明文の長さ（行数）が変わっても、その下のアニメーションが
   上下に動かないように、いちばん長い説明文に合わせて
   あらかじめ高さを確保しておく。
   ・高さをそろえたい要素に data-stable をつける
   ・おへやの reset() の最後で stableText(run, restore) をよぶ
     run(grab)：最後までこっそり走らせ、1手ごとに grab() をよぶ
     restore() ：はじめの状態にもどす
   ========================================================= */
(function () {
  let cand = new Map();
  let busy = false;
  const plain = h => h.replace(/<[^>]*>/g, "").length;

  // 集めた説明文を1つずつ入れてみて、いちばん高いものに合わせる
  function fit() {
    for (const [el, list] of cand) {
      if (!el.isConnected) continue;
      const keep = el.innerHTML;
      el.style.minHeight = "";
      let h = el.scrollHeight;
      for (const html of list) { el.innerHTML = html; h = Math.max(h, el.scrollHeight); }
      el.innerHTML = keep;
      el.style.minHeight = h + "px";
    }
  }

  window.stableText = function (run, restore) {
    if (busy) return;   // restore() の中からよばれたときは何もしない
    busy = true;
    try {
      const els = [...document.querySelectorAll("[data-stable]")];
      const seen = new Map(els.map(e => [e, new Set([e.innerHTML])]));
      const grab = () => { for (const e of els) seen.get(e).add(e.innerHTML); };
      try { run(grab); } catch (err) { console.warn(err); }
      restore();
      // 文字数の多い順に30こまでを候補にする
      cand = new Map(els.map(e => [e, [...seen.get(e)].sort((a, b) => plain(b) - plain(a)).slice(0, 30)]));
      fit();
    } finally {
      busy = false;
    }
  };

  // 画面の幅が変わったり、フォントが読みこまれたりしたら測りなおす
  let t;
  addEventListener("resize", () => { clearTimeout(t); t = setTimeout(fit, 150); });
  if (document.fonts) document.fonts.ready.then(fit);
})();
