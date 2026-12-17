/* Form gönderimi. Ayarlar assets/js/config.js içindedir.
   Kural: gönderim gerçekten başarılı olmadan (sunucu "success" dönmeden) müşteriye başarı mesajı gösterilmez. */
(function () {
  'use strict';
  var loadedAt = Date.now();
  var C = window.JR_CONFIG || { mode: 'kapali' };

  function fail(msg) { return Promise.reject(new Error(msg)); }

  window.JR = {
    send: function (kind, data) {
      var hp = document.querySelector('input[name="botcheck"]');
      if (hp && hp.checked) return fail('Gönderim doğrulanamadı.');
      if (Date.now() - loadedAt < 2500) return fail('Lütfen birkaç saniye sonra tekrar deneyin.');
      if (C.mode !== 'canli' || !C.endpoint || !C.accessKey) {
        return fail(C.mode === 'test' ? 'Bu bir test ortamı; gerçek gönderim kapalı.' : 'E-posta gönderimi henüz etkin değil.');
      }
      try {
        var last = Number(sessionStorage.getItem('jr-last-send') || 0);
        if (Date.now() - last < 30000) return fail('Az önce bir talep gönderdiniz. Lütfen biraz bekleyin.');
      } catch (e) { /* depolama kapalı olabilir */ }

      var body = {
        access_key: C.accessKey,
        subject: (kind === 'teklif' ? 'Web sitesi teklif talebi' : 'Web sitesi mesajı') + (data['Ad soyad'] ? ' – ' + data['Ad soyad'] : ''),
        from_name: 'jupiterreklam.com',
        botcheck: false
      };
      Object.keys(data).forEach(function (k) { if (data[k] !== '' && data[k] != null) body[k] = String(data[k]).slice(0, 2000); });

      var ctrl = typeof AbortController === 'function' ? new AbortController() : null;
      var timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, 15000);
      return fetch(C.endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(body),
        signal: ctrl ? ctrl.signal : undefined
      }).then(function (r) {
        return r.json().catch(function () { return {}; }).then(function (j) {
          clearTimeout(timer);
          if (r.ok && j && j.success === true) {
            try { sessionStorage.setItem('jr-last-send', String(Date.now())); } catch (e) { /* yok say */ }
            return true;
          }
          throw new Error('Sunucu talebi kabul etmedi.');
        });
      }, function () {
        clearTimeout(timer);
        throw new Error('Bağlantı kurulamadı.');
      });
    }
  };
})();
