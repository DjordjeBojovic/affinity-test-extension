class MyWidget extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `<p>Hello from Affinity 2.0 custom extension 👋</p>`;
  }

  refresh() {
    console.log("refresh called");
  }
}

customElements.define("my-widget", MyWidget);

export default MyWidget;
