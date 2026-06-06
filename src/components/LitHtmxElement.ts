import { LitElement } from 'lit';

export class LitHtmxElement extends LitElement {
  private htmxInit() {
    const htmx = (window as any).htmx;
    if (typeof htmx !== 'undefined') {
      htmx.process(this.shadowRoot);
    } else {
      console.warn('htmx is not loaded, dynamic content may not work as expected.');
    }
  }

  firstUpdated() {
    this.htmxInit();
  }

  updated() {
    this.htmxInit();
  }
}