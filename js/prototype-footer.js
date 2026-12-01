class PrototypeFooter extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
                <footer class="footer-note">
                <hr>
                    Prototype for review with First Nations partners, knowledge holders and technical users.
                </footer>
                `
    }
}


if (!customElements.get("prototype-footer")) {
    customElements.define("prototype-footer", PrototypeFooter);
}