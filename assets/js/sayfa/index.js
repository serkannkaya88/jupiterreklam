class Component extends DCLogic {
  constructor(p) { super(p); this.state = { lit: false, flick: false, mode: 'front', sec: 0 }; }
  componentDidMount() {
    this.t1 = setTimeout(() => { this.setState({ lit: true, flick: true }); this.t2 = setTimeout(() => this.setState({ flick: false }), 1200); }, 700);
  }
  componentWillUnmount() { clearTimeout(this.t1); clearTimeout(this.t2); }
  renderVals() {
    const lit = this.state.lit, m = this.state.mode, s = this.state.sec;
    const info = {
      front: ['Önden ışıklı', 'Harfin ön yüzü ışık verir. Uzaktan en kolay okunan seçenektir.'],
      halo: ['Arkadan ışıklı (halo)', 'Işık harfin arkasından duvara vurur. Sakin ve şık bir görünüm verir.'],
      side: ['Yandan ışıklı', 'Harflerin kenarları parlar, ön yüz koyu kalır.'],
      steel: ['Işıksız paslanmaz', 'Işık kullanılmaz, metal harf öne çıkar. İç mekânlarda sık tercih edilir.']
    };
    const secs = [
      ['Mağaza ve dükkânlar', 'Mağaza, kafe, eczane ve klinik cepheleri için tabela çözümleri.', 'Kutu harf · LED tabela · Bayrak tabela', 'assets/img/temsili/kutu-tabela-800.webp'],
      ['Alışveriş merkezleri', 'AVM girişleri, koridorlar ve mağaza cepheleri için ışıklı sistemler.', 'Light box · Poster panosu · Yönlendirme', 'assets/img/temsili/avm-light-box-800.webp'],
      ['Zincir markalar', 'Farklı şubelerde aynı ölçü, renk ve ışıkta tabela uygulaması.', 'Kutu harf · Kutu tabela · Cephe giydirme', 'assets/img/temsili/cephe-isik-acik-800.webp'],
      ['Ofis ve tesisler', 'Kurumsal binalar, fabrikalar ve kampüsler için tabela sistemleri.', 'Bina tabelası · Totem · Yönlendirme', 'assets/img/temsili/totem-800.webp']
    ];
    const set = (k) => () => this.setState({ mode: k });
    const pick = (i) => () => this.setState({ sec: i });
    return {
      heroClass: (lit ? 'on' : 'off') + (this.state.flick ? ' flick' : ''),
      lightLabel: lit ? 'Işıkları kapat' : 'Işıkları aç',
      pressed: lit ? 'true' : 'false',
      toggle: () => this.setState({ lit: !this.state.lit, flick: !this.state.lit }),
      modeClass: 'm-' + m, modeTitle: info[m][0], modeText: info[m][1],
      setFront: set('front'), setHalo: set('halo'), setSide: set('side'), setSteel: set('steel'),
      cFront: m === 'front' ? 'sel' : '', cHalo: m === 'halo' ? 'sel' : '', cSide: m === 'side' ? 'sel' : '', cSteel: m === 'steel' ? 'sel' : '',
      pFront: String(m === 'front'), pHalo: String(m === 'halo'), pSide: String(m === 'side'), pSteel: String(m === 'steel'),
      secTitle: secs[s][0], secText: secs[s][1], secProducts: secs[s][2], v0: s === 0 ? 'vis' : '', v1: s === 1 ? 'vis' : '', v2: s === 2 ? 'vis' : '', v3: s === 3 ? 'vis' : '',
      s0: s === 0 ? 'sel' : '', s1: s === 1 ? 'sel' : '', s2: s === 2 ? 'sel' : '', s3: s === 3 ? 'sel' : '',
      a0: String(s === 0), a1: String(s === 1), a2: String(s === 2), a3: String(s === 3),
      pick0: pick(0), pick1: pick(1), pick2: pick(2), pick3: pick(3)
    };
  }
}
DC.mount(Component);
