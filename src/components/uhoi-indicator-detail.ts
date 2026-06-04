import { LitElement, html, css } from 'lit';
import { customElement } from 'lit/decorators.js';

@customElement('uhoi-indicator-detail')
export class UhoiIndicatorDetail extends LitElement {

  static styles = css`
    :host {
      display: block;
    }

    .placeholder-wrapper {
      background-color: #f3f4f6;
      border-radius: 0.25rem;
      padding: 1rem;
    }

    .placeholder {
      color: #9ca3af;
      text-align: center;
      padding: 2rem 0;
    }

    .detail-card {
      background-color: white;
      border-radius: 0.5rem;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
      padding: 1.5rem;
      transition: transform 0.2s;
    }

    .detail-card:hover {
      transform: translateY(-2px);
    }

    .title {
      font-size: 1.25rem;
      font-weight: 600;
      color: #2563eb;
      margin-bottom: 0.5rem;
    }

    .title a {
      color: inherit;
      text-decoration: none;
    }

    .divider {
      border: none;
      border-top: 1px solid #e5e7eb;
      margin: 1rem 0;
    }

    .fields {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }

    .field {
      color: #4b5563;
      line-height: 1.5;
    }

    .field b {
      font-weight: 600;
    }
  `;

  render() {
    const isEmpty = this.querySelector('[slot]') === null;

    return (
      isEmpty
        ? html`
            <div class="placeholder-wrapper">
              <div class="placeholder">Click on a row to view details</div>
            </div>
          `
        : html`
            <div class="detail-card">
              <h2 class="title">
                <a href="#">Indicator Detail</a>
              </h2>
              <hr class="divider" />
              <div class="fields">
                <p class="field"><b>UHOI:</b> <slot name="uhoi"></slot></p>
                <p class="field"><b>Concept Category:</b> <slot name="concept-category"></slot></p>
                <p class="field"><b>Concept Subcategory:</b> <slot name="concept-subcategory"></slot></p>
                <p class="field"><b>Term:</b> <slot name="term"></slot></p>
                <p class="field"><b>Description:</b> <slot name="description"></slot></p>
                <p class="field"><b>Measurement Code:</b> <slot name="measurement-code"></slot></p>
                <p class="field"><b>Type:</b> <slot name="type"></slot></p>
                <p class="field"><b>Unit:</b> <slot name="unit"></slot></p>
                <p class="field"><b>Logic ID:</b> <slot name="logic-id"></slot></p>
                <p class="field"><b>VariableID:</b> <slot name="variable-id"></slot></p>
              </div>
            </div>
          `);
  }
}