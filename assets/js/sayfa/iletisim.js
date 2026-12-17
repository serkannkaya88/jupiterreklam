class Component extends DCLogic {
  constructor(p) { super(p); this.state = { name: "", phone: "", firm: "", msg: "", kvkk: false, tried: false, sent: false, busy: false, sendErr: "" }; }
  send(kind, payload, done) { this.setState({ busy: true, sendErr: "" });
    const p = (typeof window !== "undefined" && window.JR) ? window.JR.send(kind, payload) : Promise.reject(new Error("Gönderim altyapısı yüklenemedi."));
    p.then(() => { this.setState(Object.assign({ busy: false, tried: false }, done)); }).catch((e) => { this.setState({ busy: false, sendErr: (e && e.message) || "Gönderilemedi." }); }); }
  renderVals() {
    const S = this.state, tr = S.tried;
    const digits = (S.phone || "").replace(/\D/g, "");
    const err = { name: !(S.name || "").trim(), phone: digits.length < 10 || digits.length > 12, kvkk: !S.kvkk };
    const bind = (k) => ({ [k]: S[k] || "", ["set_" + k]: (e) => this.setState({ [k]: e.target.value }), ["bad_" + k]: tr && err[k] ? "bad" : "", ["e_" + k]: !!(tr && err[k]) });
    const ok = !err.name && !err.phone && !err.kvkk;
    const live = typeof window !== "undefined" && !!window.JR_CONFIG && window.JR_CONFIG.mode === "canli";
    const waMsg = "https://wa.me/905353170584?text=" + encodeURIComponent("Merhaba, Jüpiter Reklam web sitesinden yazıyorum.\nAd soyad: " + (S.name || "").trim() + ((S.firm || "").trim() ? "\nFirma: " + S.firm.trim() : "") + ((S.msg || "").trim() ? "\nMesaj: " + S.msg.trim() : ""));
    return { ...bind("name"), ...bind("phone"), ...bind("firm"), ...bind("msg"), ...bind("kvkk"),
      kvkk: !!S.kvkk, set_kvkk: (e) => this.setState({ kvkk: e.target.checked }),
      form: !S.sent, done: !!S.sent,
      busy: !!S.busy, btnLabel: !live ? "WhatsApp ile gönder" : S.busy ? "Gönderiliyor…" : "Gönder", hasErr: !!S.sendErr, errText: S.sendErr || "",
      waHref: waMsg,
      submit: (e) => { e.preventDefault(); if (S.busy) return; if (ok && !live) { this.setState({ tried: false }); window.open(waMsg, "_blank", "noopener"); } else if (ok) this.send("iletisim", { "Ad soyad": S.name, "Telefon": S.phone, "Firma": S.firm, "Mesaj": S.msg }, { sent: true }); else this.setState({ tried: true }); },
      again: () => this.setState({ sent: false, msg: "" }) };
  }
}
DC.mount(Component);
