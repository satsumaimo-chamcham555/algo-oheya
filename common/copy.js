/* =========================================================
   アルゴリズムのおへや ― コードのコピーボタン
   ページの中の <pre>（Pythonのコード）の右上に「コピー」ボタンをつける。
   押すとコードをコピーして、「コピーできた！」のポップを少しだけ出す。
   ========================================================= */
(function () {
  const css = `
  .codebox{position:relative}
  .codebox pre{padding-top:44px !important}
  .copybtn{position:absolute;top:8px;right:8px;z-index:1;display:inline-flex;align-items:center;gap:5px;
    min-height:30px !important;padding:0 12px !important;border-radius:999px;font:700 13px/1 "Zen Maru Gothic",system-ui,sans-serif !important;
    background:var(--panel,#fffdf8);color:var(--berry,var(--bin,#a8326e));border:2px solid var(--line,#f4cfdc);cursor:pointer}
  .copybtn:hover{border-color:var(--berry,var(--bin,#a8326e))}
  .copybtn:focus-visible{outline:3px solid var(--pink,var(--lin,#ff6fa3));outline-offset:2px}
  .copybtn.done{background:var(--mint,var(--ok,#2fb38a));color:#fff;border-color:var(--mint,var(--ok,#2fb38a))}
  .copytoast{position:fixed;left:50%;bottom:28px;z-index:9999;transform:translate(-50%,20px);opacity:0;pointer-events:none;
    background:var(--pink,var(--lin,#ff6fa3));color:#fff;font:700 17px/1 "Zen Maru Gothic",system-ui,sans-serif;
    padding:14px 24px;border-radius:999px;box-shadow:0 6px 0 color-mix(in srgb,var(--pink,var(--lin,#ff6fa3)) 55%,#000);
    transition:opacity .2s,transform .25s cubic-bezier(.3,1.6,.5,1)}
  .copytoast.show{opacity:1;transform:translate(-50%,0)}
  .copytoast.ng{background:var(--mute,#8a6470);box-shadow:none}
  @media(prefers-reduced-motion:reduce){.copytoast{transition:none}}`;
  const st = document.createElement("style");
  st.textContent = css;
  document.head.appendChild(st);

  const toast = document.createElement("div");
  toast.className = "copytoast";
  toast.setAttribute("role", "status");
  toast.setAttribute("aria-live", "polite");
  document.body.appendChild(toast);
  let timer;
  function pop(msg, ok) {
    toast.textContent = msg;
    toast.classList.toggle("ng", !ok);
    toast.classList.add("show");
    clearTimeout(timer);
    timer = setTimeout(() => toast.classList.remove("show"), 1600);
  }

  // クリップボードにコピー（使えないブラウザでは、むかしのやり方で）
  async function copyText(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) { await navigator.clipboard.writeText(text); return true; }
    } catch (e) { /* 下のやり方をためす */ }
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.cssText = "position:fixed;top:-1000px;opacity:0";
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
    ta.remove();
    return ok;
  }

  document.querySelectorAll("pre").forEach(pre => {
    if (pre.closest(".codebox")) return;
    const box = document.createElement("div");
    box.className = "codebox";
    pre.parentNode.insertBefore(box, pre);
    box.appendChild(pre);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "copybtn";
    btn.textContent = "📋 コピー";
    btn.setAttribute("aria-label", "このコードをコピー");
    box.appendChild(btn);
    btn.addEventListener("click", async () => {
      const ok = await copyText(pre.innerText.replace(/\s+$/, "") + "\n");
      if (ok) {
        pop("コピーできた！ 🎉", true);
        btn.textContent = "✓ コピーした";
        btn.classList.add("done");
        setTimeout(() => { btn.textContent = "📋 コピー"; btn.classList.remove("done"); }, 1600);
      } else {
        pop("コピーできなかった…コードを選んでコピーしてね", false);
      }
    });
  });
})();
