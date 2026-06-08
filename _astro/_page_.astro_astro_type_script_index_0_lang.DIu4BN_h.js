import{a as b,i as g,n as p,b as s,t as h}from"./property.CgxoA4TY.js";class m extends b{htmxInit(){const r=window.htmx;typeof r<"u"?r.process(this.shadowRoot):console.warn("htmx is not loaded, dynamic content may not work as expected.")}firstUpdated(){this.htmxInit()}updated(){this.htmxInit()}}var f=Object.defineProperty,u=Object.getOwnPropertyDescriptor,n=(e,r,i,a)=>{for(var t=a>1?void 0:a?u(r,i):r,l=e.length-1,d;l>=0;l--)(d=e[l])&&(t=(a?d(r,i,t):d(t))||t);return a&&t&&f(r,i,t),t};let o=class extends m{constructor(){super(...arguments),this.indicators=[],this.currentPage=1,this.totalPages=1,this.detailUrlPrefix="",this.pageUrlPrefix=""}getPageNumbers(){const e=[];let i=Math.max(1,this.currentPage-Math.floor(2.5)),a=Math.min(this.totalPages,i+5-1);a-i<4&&(i=Math.max(1,a-5+1));for(let t=i;t<=a;t++)e.push(t);return e}render(){return s`
      <div class="table-wrapper bg-white rounded-lg shadow overflow-hidden">
        <table>
          <thead>
            <tr>
              <th>IHPPId</th>
              <th>Term</th>
            </tr>
         </thead>
           <tbody id="tableEle">
            ${this.indicators.map(e=>{const r=typeof e.id=="string"?`${this.detailUrlPrefix}/${btoa(e.id)}`:`${this.detailUrlPrefix}/${e.id}`;return s`
              <tr
                data-indicator-id="${e.id}"
                hx-get="${r}"
                hx-trigger="click"
                hx-target="global uhoi-indicator-detail"
                hx-swap="outerHTML"
              >
                <td>${e.ihppId}</td>
                <td>${e.term}</td>
              </tr>
            `})}
          </tbody>
        </table>
      </div>

      <nav class="pagination">
        <ul>
          <li>
            <a href="${this.buildPageUrl(1)}" title="First page">|&lt;</a>
          </li>
          ${this.getPageNumbers().map(e=>s`
            <li>
              ${e===this.currentPage?s`<span class="current">${e}</span>`:s`<a href="${this.buildPageUrl(e)}">${e}</a>`}
            </li>
          `)}
          <li>
            <a href="${this.buildPageUrl(this.totalPages)}" title="Last page">&gt;|</a>
          </li>
        </ul>
      </nav>
    `}buildPageUrl(e){return`${this.pageUrlPrefix}/${e}`}};o.styles=g`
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
  `;n([p({type:Array})],o.prototype,"indicators",2);n([p({type:Number,attribute:"current-page"})],o.prototype,"currentPage",2);n([p({type:Number,attribute:"total-pages"})],o.prototype,"totalPages",2);n([p({type:String,attribute:"detail-url-prefix"})],o.prototype,"detailUrlPrefix",2);n([p({type:String,attribute:"page-url-prefix"})],o.prototype,"pageUrlPrefix",2);o=n([h("uhoi-indicator-list")],o);var x=Object.getOwnPropertyDescriptor,y=(e,r,i,a)=>{for(var t=a>1?void 0:a?x(r,i):r,l=e.length-1,d;l>=0;l--)(d=e[l])&&(t=d(t)||t);return t};let c=class extends b{render(){return this.querySelector("[slot]")===null?s`
            <div class="placeholder-wrapper">
              <div class="placeholder">Click on a row to view details</div>
            </div>
          `:s`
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
          `}};c.styles=g`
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
  `;c=y([h("uhoi-indicator-detail")],c);
