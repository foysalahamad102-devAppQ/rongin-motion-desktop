/* রঙিন মোশন ডেস্কটপ — আপডেট চেক (সব প্ল্যাটফর্মে একসাথে)
   মেইন অ্যাপের version.json দেখে নতুন সংস্করণ থাকলে জানায়। */
(function () {
  var CURRENT = '1.5.5';
  var URL = 'https://foysalahamad102-devappq.github.io/rongin-motion/version.json';
  function newer(a, b) {
    var x = a.split('.').map(Number), y = b.split('.').map(Number);
    for (var i = 0; i < 3; i++) { if ((x[i]||0) > (y[i]||0)) return true; if ((x[i]||0) < (y[i]||0)) return false; }
    return false;
  }
  fetch(URL, { cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (v) {
    if (!v || !v.version || !newer(v.version, CURRENT)) return;
    var bar = document.createElement('div');
    bar.style.cssText = 'position:fixed;left:12px;right:12px;bottom:12px;z-index:99999;background:#071a12;color:#f5d76e;border:1px solid #d4af37;border-radius:12px;padding:12px 16px;font-family:sans-serif;font-size:15px;text-align:center;box-shadow:0 4px 24px rgba(0,0,0,.5)';
    bar.innerHTML = 'নতুন আপডেট এসেছে: v' + v.version + ' — ডেস্কটপ অ্যাপের নতুন সংস্করণ নামান। ' +
      '<a href="https://github.com/foysalahamad102-devAppQ/rongin-motion-desktop/releases" target="_blank" style="color:#fff;font-weight:bold">নামান</a>' +
      ' <button style="margin-left:8px;background:none;border:1px solid #d4af37;color:#f5d76e;border-radius:8px;padding:2px 10px;cursor:pointer">পরে</button>';
    bar.querySelector('button').onclick = function () { bar.remove(); };
    document.body.appendChild(bar);
  }).catch(function () { /* অফলাইন হলে চুপ */ });
})();
