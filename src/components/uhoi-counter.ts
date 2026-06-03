import { LitElement, html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';

@customElement('uhoi-counter')
export class UhoiCounter extends LitElement {
  @property({ type: Number }) count = 0;

  static styles = css`
    button {
      border-radius: 4px;
      border: 1px solid transparent;
      background-color: #1e88e5;
      color: white;
      padding: 8px 16px;
      cursor: pointer;
    }
    button:hover {
      background-color: #1565c0;
    }
    span {
      margin: 0 12px;
      font-weight: bold;
      font-size: 18px;
    }
  `;

  private _onDec() {
    this.count--;
  }

  private _onInc() {
    this.count++;
  }

  render() {
    return html`
      <div>
        <button @click=${this._onDec} type="button">-</button>
        <span>Count: ${this.count}</span>
        <button @click=${this._onInc} type="button">+</button>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'uhoi-counter': UhoiCounter;
  }
}