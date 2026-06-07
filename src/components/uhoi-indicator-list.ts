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
      background-color: white;
      border-radius: 0.25rem;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
      overflow: hidden;
    }

    table {
      width: 100%;
      font-size: 0.875rem;
    }

    thead tr {
      background-color: #f9fafb;
      border-bottom: 1px solid #e5e7eb;
    }

    th {
      text-align: left;
      font-weight: 500;
      color: #94a3b8;
      padding: 1rem;
    }

    tbody tr {
      border-bottom: 1px solid #e5e7eb;
      cursor: pointer;
      transition: background-color 0.15s;
    }

    tbody tr:hover {
      background-color: #e5e7eb;
    }

    tbody tr.selected {
      background-color: #d1d5db;
    }

    td {
      padding: 1rem;
      color: #6b7280;
    }

    .pagination {
      display: flex;
      justify-content: center;
      padding: 1rem 0;
    }

    .pagination ul {
      display: flex;
      gap: 0.5rem;
      flex-wrap: wrap;
      list-style: none;
      padding: 0;
      margin: 0;
    }

    .pagination a,
    .pagination span {
      display: block;
      padding: 0.5rem 1rem;
      border-radius: 0.25rem;
      text-decoration: none;
      font-size: 0.875rem;
    }

    .pagination a {
      background-color: #f3f4f6;
      color: #374151;
    }

    .pagination a:hover {
      background-color: #e5e7eb;
    }

    .pagination .current {
      background-color: #2563eb;
      color: white;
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
            <a href="${this.buildPageUrl(1)}" title="First page">|&lt;</a>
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
            <a href="${this.buildPageUrl(this.totalPages)}" title="Last page">&gt;|</a>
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