import { LitElement, html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';

@customElement('uhoi-indicator-detail')
export class UhoiIndicatorDetail extends LitElement {
  @property({ type: Boolean }) empty = true;

  static styles = css`
    :host {
      display: block;
    }

    :host([empty]) .detail-card,
    .placeholder-wrapper {
      background: #f3f4f6;
      border-radius: 0.5rem;
      padding: 1rem;
    }

    .placeholder {
      color: #9ca3af;
      text-align: center;
      padding: 2rem;
    }

    .detail-card {
      background: white;
      border-radius: 0.5rem;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
      padding: 1.5rem;
      transition: transform 0.2s ease;
    }

    .detail-card:hover {
      transform: translateY(-2px);
    }

    h2 {
      font-size: 1.25rem;
      font-weight: 600;
      color: #2563eb;
      margin-bottom: 0.5rem;
    }

    h2 a {
      color: inherit;
      text-decoration: none;
    }

    hr {
      border: none;
      border-top: 1px solid #e5e7eb;
      margin: 1rem 0;
    }

    .fields {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }

    p {
      color: #4b5563;
      margin: 0;
      line-height: 1.5;
    }

    b {
      font-weight: 600;
    }

    ::slotted([slot]) {
      display: block;
    }
  `;

  render() {
    return html`
      ${this.empty
        ? html`<div class="placeholder-wrapper"><div class="placeholder">Click on a row to view details</div></div>`
        : html`
            <div class="detail-card">
              <h2><a href="#">Indicator Detail</a></h2>
              <hr />
              <div class="fields">
                <p><b>UHOI:</b> <slot name="uhoi"></slot></p>
                <p><b>Concept Category:</b> <slot name="concept-category"></slot></p>
                <p><b>Concept Subcategory:</b> <slot name="concept-subcategory"></slot></p>
                <p><b>Term:</b> <slot name="term"></slot></p>
                <p><b>Description:</b> <slot name="description"></slot></p>
                <p><b>Measurement Code:</b> <slot name="measurement-code"></slot></p>
                <p><b>Type:</b> <slot name="type"></slot></p>
                <p><b>Unit:</b> <slot name="unit"></slot></p>
                <p><b>Logic ID:</b> <slot name="logic-id"></slot></p>
                <p><b>VariableID:</b> <slot name="variable-id"></slot></p>
              </div>
            </div>
          `}
    `;
  }
}
