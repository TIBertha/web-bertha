import React from "react";

export default function TituloSeleccion({ titulo, icono }) {
    return (
        <h3 className="titulo-seccions m-0 d-flex align-items-center gap-2">
            {icono && <i className={icono} aria-hidden="true" />}
            <span>{titulo}</span>
        </h3>
    );
}
