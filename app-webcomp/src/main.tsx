import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

class AppWebComp extends HTMLElement {
  connectedCallback() {
    const shadow = this.attachShadow({ mode: 'open' });
    const container = document.createElement('div');
    shadow.appendChild(container);
    ReactDOM.createRoot(container).render(
      <React.StrictMode>
        <App />
      </React.StrictMode>
    );
  }
}

if (!customElements.get('app-webcomp')) {
  customElements.define('app-webcomp', AppWebComp);
}
