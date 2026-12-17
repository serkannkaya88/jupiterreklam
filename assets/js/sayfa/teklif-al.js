class Component extends DCLogic {
  constructor(p) { super(p); let u = ""; try { u = new URLSearchParams(window.location.search).get("urun") || ""; } catch (e) {}
    const M = { "isikli-kutu-harf": "Işıklı Kutu Harf", "led-tabela": "LED Tabela", "avm-light-box-poster-panolari": "Light Box", "isikli-kutu-tabela": "Kutu Tabela", "totem-yonlendirme": "Totem / Yönlendirme", "bakim-yenileme": "Bakım / Yenileme" };
    this.state = { busy: false, sendErr: "", step: 1, prod: M[u] || "", place: "", time: "", w: "", h: "", n: "", noSize: false, il: "", ilce: "", name: "", phone: "", firm: "", note: "", kvkk: false, tried: false }; }
  send(kind, payload, done) { this.setState({ busy: true, sendErr: "" });
    const p = (typeof window !== "undefined" && window.JR) ? window.JR.send(kind, payload) : Promise.reject(new Error("Gönderim altyapısı yüklenemedi."));
    p.then(() => { this.setState(Object.assign({ busy: false, tried: false }, done)); }).catch((e) => { this.setState({ busy: false, sendErr: (e && e.message) || "Gönderilemedi." }); }); }
  renderVals() {
    const S = this.state, tr = S.tried;
    const digits = (S.phone || "").replace(/\D/g, "");
    const err = { name: !(S.name || "").trim(), phone: digits.length < 10 || digits.length > 12, kvkk: !S.kvkk };
    const bind = (k) => ({ [k]: S[k] || "", ["set_" + k]: (e) => this.setState({ [k]: e.target.value }), ["bad_" + k]: tr && err[k] ? "bad" : "", ["e_" + k]: !!(tr && err[k]) });
    const st = S.step, P = ["Işıklı Kutu Harf", "LED Tabela", "Light Box", "Kutu Tabela", "Totem / Yönlendirme", "Bakım / Yenileme", "Bilmiyorum, destek istiyorum"], PL = ["Dış mekân", "İç mekân", "AVM içi", "Bilmiyorum"], TM = ["Acil", "1 ay içinde", "Planlıyorum", "Henüz belli değil"], L = ["Ürün", "Ölçü", "Konum", "İletişim"];
    const ch = (arr, key) => arr.map((x) => ({ label: x, cls: S[key] === x ? "sel" : "", pr: String(S[key] === x), pick: () => this.setState({ [key]: S[key] === x ? "" : x }) }));
    const num = (v) => { const n = parseInt(v, 10); return n > 0 ? n : 0; };
    const W = num(S.w), Hh = num(S.h), N = num(S.n), none = "Belirtilmedi";
    const size = S.noSize ? "Bilinmiyor, keşifte alınsın" : (W || Hh) ? (W || "?") + " × " + (Hh || "?") + " cm" : none;
    const loc = [S.il, S.ilce].map((x) => (x || "").trim()).filter(Boolean).join(" / ") || none;
    const rows = [["Ürün", S.prod || none], ["Ölçü", size], ["Adet", S.noSize || !N ? none : String(N)], ["Kullanım yeri", S.place || none], ["Konum", loc], ["Zaman", S.time || none]];
    if ((S.name || "").trim()) rows.push(["Ad soyad", S.name.trim()]);
    if ((S.firm || "").trim()) rows.push(["Firma", S.firm.trim()]);
    if ((S.note || "").trim()) rows.push(["Not", S.note.trim()]);
    const msg = "Merhaba, Jüpiter Reklam web sitesinden teklif almak istiyorum.\n" + rows.map((r) => r[0] + ": " + r[1]).join("\n");
    const waHref = "https://wa.me/905353170584?text=" + encodeURIComponent(msg);
    const ok4 = !err.name && !err.phone && !err.kvkk;
    const live = typeof window !== "undefined" && !!window.JR_CONFIG && window.JR_CONFIG.mode === "canli";
    const go = () => { if (st < 4) this.setState({ step: st + 1, tried: false }); else if (S.busy) return; else if (ok4 && !live) { this.setState({ tried: false }); window.open(waHref, "_blank", "noopener"); } else if (ok4) this.send("teklif", Object.assign({ "Telefon": S.phone }, Object.fromEntries(rows)), { step: 5 }); else this.setState({ tried: true }); };
    const empty = (st === 1 && !S.prod) || (st === 2 && !W && !Hh && !N && !S.noSize && !S.place) || (st === 3 && !(S.il || "").trim() && !(S.ilce || "").trim() && !S.time);
    return { ...bind("w"), ...bind("h"), ...bind("n"), ...bind("il"), ...bind("ilce"), ...bind("name"), ...bind("phone"), ...bind("firm"), ...bind("note"), ...bind("kvkk"),
      kvkk: !!S.kvkk, set_kvkk: (e) => this.setState({ kvkk: e.target.checked }),
      s1: st === 1, s2: st === 2, s3: st === 3, s4: st === 4, s5: st === 5, showNav: st < 5, stepNo: String(Math.min(st, 4)),
      bars: "", tabs: L.map((l, i) => ({ label: (i + 1) + ". " + l, col: i < Math.min(st, 4) ? "#FFB27A" : "#3A4256" })),
      prods: ch(P, "prod"), places: ch(PL, "place"), times: ch(TM, "time"),
      sizeKnown: !S.noSize, noSizeCls: S.noSize ? "sel" : "", noSizePr: String(!!S.noSize), toggleSize: () => this.setState({ noSize: !S.noSize }),
      prev: () => this.setState({ step: Math.max(1, st - 1), tried: false }), next: go, submit: (e) => { e.preventDefault(); go(); },
      reset: () => this.setState({ step: 1, prod: "", place: "", time: "", w: "", h: "", n: "", noSize: false, il: "", ilce: "", note: "", tried: false }),
      prevVis: st > 1 ? "visible" : "hidden", busy: !!S.busy, hasErr: !!S.sendErr && st === 4, errText: S.sendErr || "", nextLabel: st === 4 ? (!live ? "WhatsApp ile gönder" : S.busy ? "Gönderiliyor…" : "Talebi gönder") : empty ? "Atla, devam et" : "Devam et",
      navNote: st < 4 ? "Bu adımı boş geçebilirsiniz." : live ? "Gönderdiğinizde talebiniz e-posta ile bize iletilir." : "WhatsApp açılır; mesajınızı kontrol edip gönderin.",
      sum: rows.map((r) => ({ k: r[0], v: r[1], c: r[1] === none ? "#A3ACBE" : "#FFFFFF" })),
      waHref: waHref
    };
  }
}
DC.mount(Component);
