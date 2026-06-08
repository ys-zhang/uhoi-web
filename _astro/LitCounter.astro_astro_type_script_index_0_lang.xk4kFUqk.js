import{i,n as b,a,b as l,t as h}from"./property.CgxoA4TY.js";var d=Object.defineProperty,_=Object.getOwnPropertyDescriptor,p=(c,o,e,n)=>{for(var t=n>1?void 0:n?_(o,e):o,u=c.length-1,s;u>=0;u--)(s=c[u])&&(t=(n?s(o,e,t):s(t))||t);return n&&t&&d(o,e,t),t};let r=class extends a{constructor(){super(...arguments),this.count=0}_onDec(){this.count--}_onInc(){this.count++}render(){return l`
      <div>
        <button @click=${this._onDec} type="button">-</button>
        <span>Count: ${this.count}</span>
        <button @click=${this._onInc} type="button">+</button>
      </div>
    `}};r.styles=i`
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
  `;p([b({type:Number})],r.prototype,"count",2);r=p([h("uhoi-counter")],r);
