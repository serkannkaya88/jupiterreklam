class Component extends DCLogic {
  constructor(p) { super(p); this.state = { f: "Tümü" }; }
  renderVals() {
    const D = [{"t": "[Proje adı]", "city": "[Şehir]", "cat": "Kutu harf", "sec": "Mağaza", "img": "assets/img/temsili/kutu-harf-800.webp", "pos": "center"}, {"t": "[Proje adı]", "city": "[Şehir]", "cat": "Light box", "sec": "AVM", "img": "assets/img/temsili/avm-light-box-800.webp", "pos": "70% center"}, {"t": "[Proje adı]", "city": "[Şehir]", "cat": "Totem", "sec": "Kurumsal", "img": "assets/img/temsili/totem-800.webp", "pos": "center"}, {"t": "[Proje adı]", "city": "[Şehir]", "cat": "Kutu tabela", "sec": "Mağaza", "img": "assets/img/temsili/kutu-tabela-800.webp", "pos": "center 35%"}, {"t": "[Proje adı]", "city": "[Şehir]", "cat": "LED tabela", "sec": "Kurumsal", "img": "assets/img/temsili/cephe-isik-acik-800.webp", "pos": "60% center"}, {"t": "[Proje adı]", "city": "[Şehir]", "cat": "Bakım", "sec": "Zincir", "img": "assets/img/temsili/bakim-800.webp", "pos": "center"}, {"t": "[Proje adı]", "city": "[Şehir]", "cat": "LED tabela", "sec": "Zincir", "img": "assets/img/temsili/led-tabela-800.webp", "pos": "40% center"}];
    const f = this.state.f;
    const C = ["Tümü", "Kutu harf", "LED tabela", "Light box", "Kutu tabela", "Totem", "Bakım"];
    const items = D.map((d) => Object.assign({}, d, { hide: !(f === "Tümü" || d.cat === f) }));
    return { count: String(items.filter((d) => !d.hide).length), items: items,
      chips: C.map((c) => ({ label: c, cls: f === c ? "sel" : "", p: String(f === c), pick: () => this.setState({ f: c }) })) };
  }
}
DC.mount(Component);
