import { LitElement, html, css } from 'lit';
import { customElement } from 'lit/decorators.js';

@customElement('uhoi-indicator-detail')
export class UhoiIndicatorDetail extends LitElement {

  static styles = css`
    :host {
      display: block;
    }

    .placeholder-wrapper {
      background-color: var(--color-bg-subtle, #fafafa);
      border: 1px solid var(--color-border, #f0f0f0);
      border-radius: 1rem;
      padding: 2rem;
      text-align: center;
    }

    .placeholder {
      color: var(--color-text-muted, #9ca3af);
      font-size: 0.9375rem;
    }

    .detail-card {
      background-color: var(--color-bg, #ffffff);
      border: 1px solid var(--color-border, #f0f0f0);
      border-radius: 1rem;
      box-shadow: 0 1px 3px var(--color-shadow, rgba(0, 0, 0, 0.04));
      padding: 1.5rem;
      transition: box-shadow 0.2s ease;
    }

    .detail-card:hover {
      box-shadow: 0 4px 12px var(--color-shadow-hover, rgba(0, 0, 0, 0.08));
    }

    .title {
      font-size: 1.125rem;
      font-weight: 600;
      color: var(--color-primary, #0066cc);
      margin-bottom: 0.75rem;
      font-family: var(--font-serif, 'Noto Serif SC', serif);
    }

    .title a {
      color: inherit;
      text-decoration: none;
    }

    .divider {
      border: none;
      border-top: 1px solid var(--color-border-strong, #e5e5e5);
      margin: 1rem 0;
    }

    .fields {
      display: grid;
      grid-template-columns: auto 1fr;
      gap: 0.5rem 1rem;
      align-items: baseline;
    }

    .field-label {
      color: var(--color-text-muted, #9ca3af);
      font-size: 0.875rem;
      white-space: nowrap;
    }

    .field-value {
      color: var(--color-text, #374151);
      font-size: 0.9375rem;
      white-space: nowrap;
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
                <span class="field-label">UHOI</span>
                <span class="field-value"><slot name="uhoi"></slot></span>
                <span class="field-label">Concept Category</span>
                <span class="field-value"><slot name="concept-category"></slot></span>
                <span class="field-label">Concept Subcategory</span>
                <span class="field-value"><slot name="concept-subcategory"></slot></span>
                <span class="field-label">Term</span>
                <span class="field-value"><slot name="term"></slot></span>
                <span class="field-label">Description</span>
                <span class="field-value"><slot name="description"></slot></span>
                <span class="field-label">Measurement Code</span>
                <span class="field-value"><slot name="measurement-code"></slot></span>
                <span class="field-label">Type</span>
                <span class="field-value"><slot name="type"></slot></span>
                <span class="field-label">Unit</span>
                <span class="field-value"><slot name="unit"></slot></span>
                <span class="field-label">Logic ID</span>
                <span class="field-value"><slot name="logic-id"></slot></span>
                <span class="field-label">Variable ID</span>
                <span class="field-value"><slot name="variable-id"></slot></span>
              </div>
            </div>
          `);
  }
}