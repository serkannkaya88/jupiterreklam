class Component extends DCLogic {
  constructor(p) { super(p); this.state = { open: -1, mode: 'front' }; }
  renderVals() {
    const F = [["Fiyat neye göre belirlenir?", "Ölçü, malzeme, aydınlatma tipi ve montaj koşulları fiyatı belirler. Keşiften sonra yazılı teklif hazırlarız."], ["Belediye izni gerekir mi?", "Bulunduğunuz yere ve tabelanın türüne göre değişebilir. Keşif sırasında bu konuyu birlikte değerlendiririz."], ["Ne kadar sürede hazır olur?", "Süre ölçüye, adede ve malzemeye göre değişir. Teklifle birlikte iş takvimini paylaşırız."], ["Mevcut tabelamı yeniletebilir miyim?", "Evet, mevcut tabelanızı inceleyip yenileme ya da LED dönüşümü seçeneklerini sunarız."]];
    const o = this.state.open, m = this.state.mode;
    const info = { front: ["Önden ışıklı", "Harfin ön yüzü ışık verir. Uzaktan en kolay okunan seçenektir."], halo: ["Arkadan ışıklı (halo)", "Işık harfin arkasından duvara vurur. Sakin ve şık bir görünüm verir."], side: ["Yandan ışıklı", "Harflerin kenarları parlar, ön yüz koyu kalır."], steel: ["Işıksız paslanmaz", "Işık kullanılmaz, metal harf öne çıkar."] };
    const set = (k) => () => this.setState({ mode: k });
    return {
      faqs: F.map((x, i) => ({ q: x[0], a: x[1], isOpen: o === i, exp: String(o === i), sign: o === i ? "−" : "+", toggle: () => this.setState({ open: o === i ? -1 : i }) })),
      modeClass: "m-" + m, modeTitle: info[m][0], modeText: info[m][1],
      setFront: set("front"), setHalo: set("halo"), setSide: set("side"), setSteel: set("steel"),
      cFront: m === "front" ? "sel" : "", cHalo: m === "halo" ? "sel" : "", cSide: m === "side" ? "sel" : "", cSteel: m === "steel" ? "sel" : "",
      pFront: String(m === "front"), pHalo: String(m === "halo"), pSide: String(m === "side"), pSteel: String(m === "steel")
    };
  }
}
DC.mount(Component);
