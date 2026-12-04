import React from "react";
import fpWebDesignsLogo from "../../../../../public/img/fp-web-designs-logo-black.svg";

const footerText = {
    es: {
        linkLabel: "Visitar FP Web Designs (abre en una pestaña nueva)",
        notice:
            "FP Web Designs es el proveedor de diseño y desarrollo de este sitio. Para consultas o reclamos sobre los servicios de Bertha, usa sus canales oficiales de atención.",
    },
    en: {
        linkLabel: "Visit FP Web Designs (opens in a new tab)",
        notice:
            "FP Web Designs designed and developed this website. For questions or complaints about Bertha’s services, please contact Bertha through its official support channels.",
    },
};

export default function FPWDModal({ labelText, lang = "es" }) {
    const text = footerText[lang] ?? footerText.en;

    return (
        <div className="fp-web-designs-credit">
            <div className="fp-web-designs-label">
                <span>
                    {labelText.fpLabel1}
                </span>

                <a
                    href="https://fp-webdesigns.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={text.linkLabel}
                >
                    <img
                        src={fpWebDesignsLogo}
                        alt="FP Web Designs"
                        className="fp-web-designs-logo"
                    />
                </a>
            </div>

            <small className="d-block mt-2 px-3 text-center text-body-secondary">
                {text.notice}
            </small>
        </div>
    );
}
