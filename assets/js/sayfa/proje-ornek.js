class Component extends DCLogic {
  constructor(p) { super(p); this.state = { v: 55 }; }
  renderVals() {
    const v = this.state.v;
    return { val: v, pos: v + "%", clip: "inset(0 " + (100 - v) + "% 0 0)", slide: (e) => this.setState({ v: Number(e.target.value) }) };
  }
}
DC.mount(Component);
