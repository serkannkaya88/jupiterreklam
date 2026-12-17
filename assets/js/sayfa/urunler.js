class Component extends DCLogic {
  constructor(p) { super(p); this.state = { f: "Tümü" }; }
  renderVals() {
    const D = [{"href": "S-Urun-KutuHarf.dc.html", "img": "assets/img/temsili/kutu-harf-800.webp", "pos": "center", "name": "Işıklı Kutu Harf", "lead": "Paslanmaz, alüminyum veya pleksi gövdeli; önden, arkadan (halo) ya da yandan ışıklı marka harfleri.", "short": "Markanızın harfleri, cephede ışıkla.", "num": "01", "cats": ["Dış mekân", "İç mekân"]}, {"href": "S-Urun-LED.dc.html", "img": "assets/img/temsili/cephe-isik-acik-800.webp", "pos": "60% center", "name": "LED Tabela", "lead": "Mağaza, ofis ve fabrika cepheleri için gece gündüz okunur, LED aydınlatmalı tabelalar.", "short": "Gece gündüz okunur.", "num": "02", "cats": ["Dış mekân"]}, {"href": "S-Urun-LightBox.dc.html", "img": "assets/img/temsili/avm-light-box-800.webp", "pos": "70% center", "name": "AVM Light Box ve Poster Panoları", "lead": "AVM girişleri ve koridorları için çerçeveli, posteri kolay değiştirilen ışıklı panolar.", "short": "Posteri kolay değişen panolar.", "num": "03", "cats": ["AVM", "İç mekân"]}, {"href": "S-Urun-KutuTabela.dc.html", "img": "assets/img/temsili/kutu-tabela-800.webp", "pos": "center 40%", "name": "Işıklı Kutu Tabela", "lead": "Cepheye ya da bayrak tipi monte edilen, tek veya çift yüzlü ışıklı kutu tabelalar.", "short": "Cephe ya da bayrak tipi.", "num": "04", "cats": ["Dış mekân"]}, {"href": "S-Urun-Totem.dc.html", "img": "assets/img/temsili/totem-800.webp", "pos": "center", "name": "Totem ve Yönlendirme", "lead": "Otopark, site, AVM ve kampüs girişleri için totem tabelalar ve iç mekân yönlendirme sistemleri.", "short": "Giriş, otopark, kampüs.", "num": "05", "cats": ["Dış mekân", "AVM", "İç mekân"]}, {"href": "S-Urun-Bakim.dc.html", "img": "assets/img/temsili/bakim-800.webp", "pos": "center", "name": "Bakım ve Yenileme", "lead": "Mevcut tabelalarınızın LED dönüşümü, arıza onarımı ve periyodik bakımı.", "short": "Eski tabelaya LED dönüşümü.", "num": "06", "cats": ["Dış mekân", "İç mekân", "AVM"]}];
    const f = this.state.f;
    const C = ["Tümü", "Dış mekân", "İç mekân", "AVM"];
    return {
      chips: C.map((c) => ({ label: c, cls: f === c ? "sel" : "", p: String(f === c), pick: () => this.setState({ f: c }) })),
      items: D.map((d) => Object.assign({}, d, { tags: d.cats.join(" · "), hide: !(f === "Tümü" || d.cats.indexOf(f) >= 0) }))
    };
  }
}
DC.mount(Component);
