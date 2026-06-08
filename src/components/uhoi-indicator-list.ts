import { html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { LitHtmxElement } from "./LitHtmxElement";

interface Indicator {
  id: number | string;
  ihppId: string;
  term: string;
}

// htmx global selector note:
// htmx 4.0 uses "global " (space) prefix, NOT "global:" (colon) as some docs state.
// Source: selector.startsWith('global ') in findAllExt()
// Usage in shadow DOM: hx-target="global #indicator-detail"
@customElement('uhoi-indicator-list')
export class UhoiIndicatorList extends LitHtmxElement {
  @property({ type: Array }) indicators: Indicator[] = [];
  @property({ type: Number, attribute: 'current-page' }) currentPage = 1;
  @property({ type: Number, attribute: 'total-pages' }) totalPages = 1;
  @property({ type: String, attribute: 'detail-url-prefix' }) detailUrlPrefix = "";
  @property({ type: String, attribute: 'page-url-prefix' }) pageUrlPrefix = "";

  static styles = css`
    :host {
      display: block;
    }

    .table-wrapper {
      background-color: var(--color-bg, #ffffff);
      border: 1px solid var(--color-border, #f0f0f0);
      border-radius: 1rem;
      box-shadow: 0 1px 3px var(--color-shadow, rgba(0, 0, 0, 0.04));
      overflow: hidden;
    }

    table {
      width: 100%;
      font-size: 0.9375rem;
      border-collapse: collapse;
    }

    thead tr {
      border-bottom: 1px solid var(--color-border-strong, #e5e5e5);
    }

    th {
      text-align: left;
      font-weight: 500;
      color: var(--color-text-muted, #9ca3af);
      padding: 1.25rem 1.5rem;
      font-size: 0.8125rem;
      text-transform: uppercase;
      letter-spacing: 0.05em;
    }

    tbody tr {
      border-bottom: 1px solid var(--color-border, #f0f0f0);
      cursor: pointer;
      transition: background-color 0.15s ease;
    }

    tbody tr:hover {
      background-color: var(--color-primary-light, #e6f0fa);
    }

    tbody tr:last-child {
      border-bottom: none;
    }

    tbody tr.selected {
      background-color: var(--color-primary-light, #e6f0fa);
    }

    td {
      padding: 1.25rem 1.5rem;
      color: var(--color-text, #374151);
    }

    .pagination {
      display: flex;
      justify-content: center;
      padding: 1.5rem 0;
    }

    .pagination ul {
      display: flex;
      gap: 0.375rem;
      flex-wrap: wrap;
      list-style: none;
      padding: 0;
      margin: 0;
    }

    .pagination a,
    .pagination span {
      display: block;
      padding: 0.5rem 1rem;
      border-radius: 9999px;
      text-decoration: none;
      font-size: 0.875rem;
      font-weight: 500;
      transition: all 0.15s ease;
    }

    .pagination a {
      background-color: var(--color-bg-subtle, #fafafa);
      color: var(--color-text, #374151);
    }

    .pagination a:hover {
      background-color: var(--color-primary-light, #e6f0fa);
      color: var(--color-primary, #0066cc);
    }

    .pagination .current {
      background-color: var(--color-primary, #0066cc);
      color: white;
    }

    .page-nav-btn {
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 0.5rem;
    }
  `;

  private getPageNumbers(): number[] {
    const pageNumbers: number[] = [];
    const maxVisiblePages = 5;
    let startPage = Math.max(1, this.currentPage - Math.floor(maxVisiblePages / 2));
    let endPage = Math.min(this.totalPages, startPage + maxVisiblePages - 1);
    if (endPage - startPage < maxVisiblePages - 1) {
      startPage = Math.max(1, endPage - maxVisiblePages + 1);
    }
    for (let i = startPage; i <= endPage; i++) {
      pageNumbers.push(i);
    }
    return pageNumbers;
  }

  render() {
    return html`
      <div class="table-wrapper bg-white rounded-lg shadow overflow-hidden">
        <table>
          <thead>
            <tr>
              <th>IHPPId</th>
              <th>Term</th>
            </tr>
         </thead>
           <tbody id="tableEle">
            ${this.indicators.map(
      (indicator) => {
        const hxGetUrl = (typeof indicator.id === 'string') ? `${this.detailUrlPrefix}/${btoa(indicator.id)}` : `${this.detailUrlPrefix}/${indicator.id}`;
        return html`
              <tr
                data-indicator-id="${indicator.id}"
                hx-get="${hxGetUrl}"
                hx-trigger="click"
                hx-target="global uhoi-indicator-detail"
                hx-swap="outerHTML"
              >
                <td>${indicator.ihppId}</td>
                <td>${indicator.term}</td>
              </tr>
            `}
    )}
          </tbody>
        </table>
      </div>

      <nav class="pagination">
        <ul>
          <li>
            <a href="${this.buildPageUrl(1)}" title="First page" class="page-nav-btn">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="11 17 6 12 11 7"></polyline>
                <polyline points="18 17 13 12 18 7"></polyline>
              </svg>
            </a>
          </li>
          ${this.getPageNumbers().map(num => html`
            <li>
              ${num === this.currentPage
        ? html`<span class="current">${num}</span>`
        : html`<a href="${this.buildPageUrl(num)}">${num}</a>`
      }
            </li>
          `)}
          <li>
            <a href="${this.buildPageUrl(this.totalPages)}" title="Last page" class="page-nav-btn">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="13 17 18 12 13 7"></polyline>
                <polyline points="6 17 11 12 6 7"></polyline>
              </svg>
            </a>
          </li>
        </ul>
      </nav>
    `;
  }

  private buildPageUrl(page: number): string {
    return `${this.pageUrlPrefix}/${page}`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'uhoi-indicator-list': UhoiIndicatorList;
  }
}