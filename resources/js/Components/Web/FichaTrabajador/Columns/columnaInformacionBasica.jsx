import React, { useState } from "react";
import parse from "html-react-parser";

import { checkInCart } from "../../../Functions/Seleccion.jsx";
import { getDisponibilidad } from "../../../Functions/TrabajadorCard.jsx";

import Tooltips from "../../Components/tooltips.jsx";
import TooltipDisponibilidad from "../../Seleccion/Components/tooltipDisponibilidad.jsx";
import TituloSeleccion from "../../Seleccion/Components/tituloSeleccion.jsx";

export default function ColumnaInformacionBasica({
     url,
     addCart,
     country = 54,
     closeDrawer,
     removeCart,
     privado,
     retrato,
     nombreTrabajador,
     video,
     actividad,
     modalidad,
     informacionBasica,
     identificacion,
     iconDocumentoIdentidad,
     openModalVideo,
     dataseleccion,
     isSeleccion,
     cart,
     disponibilidad,
     lang = 'es',
     seccion = 'completa',
     children,
 }) {
    const [force, setForce] = useState(null);
    let isInCart = checkInCart(cart, dataseleccion.id);

    const add = (data) => {
        addCart(data);
        closeDrawer();
        setForce(1);
    };

    const remove = (id) => {
        removeCart(id);
        setForce(2);
    };

    let disponibilidadCSS = getDisponibilidad(disponibilidad, lang);

    const colText = {
        es: {
            verVideoButton: 'Ver video',
            quitarButton: 'Quitar',
            entrevistarButton: 'Entrevistar',
            sec1: 'Aspecto Laboral',
            actTitle: 'Actividades:',
            modTitle: 'Modalidades:',
            ca: dataseleccion.pais_postulando === 49 ? "De Planta" : 'Cama Adentro',
            cf: dataseleccion.pais_postulando === 49 ? "Entrada por Salida" : 'Cama Afuera',
            pd: 'Por Días',
            petTitle: 'Mascotas:',
            petY: 'Si Acepta',
            petN: 'No Acepta',
            sec2: 'Información Básica',
            birthPlace: 'Nacimiento:',
            birthDate: 'Fecha de Nacimiento:',
            age: ' años',
            sec3: 'Identificación',
            idType: 'Tipo Documento:',
            idNum: 'Número Documento:',
        },
        en: {
            verVideoButton: 'Watch video',
            quitarButton: 'Remove',
            entrevistarButton: 'Interview',
            sec1: 'Work Information',
            actTitle: 'Activities:',
            modTitle: 'Work Modalities:',
            ca: 'Live-in',
            cf: 'Live-out',
            pd: 'Per Day',
            petTitle: 'Pets:',
            petY: 'Accepts',
            petN: 'Does not accept',
            sec2: 'Basic Information',
            birthPlace: 'Birthplace:',
            birthDate: 'Date of Birth:',
            age: ' years old',
            sec3: 'Identification',
            idType: 'ID Type:',
            idNum: 'ID Number:',
        }
    }

    return (
        <section className={seccion === "completa" ? "map p-3" : `map p-3 ficha-cv-tarjeta ficha-cv-${seccion}`}>
            {['completa', 'perfil'].includes(seccion) && (
                <>
                    <div className="py-3 text-center ficha-perfil-resumen">
                        {retrato && (
                            <img
                                className="retrato align-middle"
                                src={retrato}
                                alt=""
                            />
                        )}

                        <div className="ficha-perfil-datos">
                            <p className="mb-0 nombre-trabajador pt-2">
                                {nombreTrabajador}
                                <i className="fas fa-check-circle check ms-2" aria-hidden="true" />
                            </p>

                            <p className="mb-0 edad-trabajador">
                                {dataseleccion.edad + colText[lang].age + " - " + informacionBasica.pais_procedencia}
                            </p>

                            <div className="row justify-content-center mx-0 py-2 ficha-perfil-disponibilidad">
                                <div className="col-12">
                                    <div className={`${disponibilidadCSS.class} font-1rem`}>
                                        <TooltipDisponibilidad
                                            additionalIconClass={disponibilidadCSS.class}
                                            text={disponibilidadCSS.tooltip}
                                            estilo="tooltip-disponibilidad-alta"
                                            placement="top"
                                        >
                        <span className="ficha-perfil-estado">
                            <i className="fas fa-info-circle me-2" aria-hidden="true" />
                            {disponibilidadCSS.text}
                        </span>
                                        </TooltipDisponibilidad>
                                    </div>
                                </div>

                                <div className="col-12 text-disponiblidad">
                                    <span>{disponibilidadCSS.tooltip}</span>
                                </div>
                            </div>
                        </div>

                        {(video || isSeleccion) && (
                            <div className="row justify-content-center mx-0 ficha-perfil-acciones">
                                {video && (
                                    <div className="col-12 col-lg-auto p-2">
                                        <button
                                            type="button"
                                            className="btn bertha-pink-button font-weight-bold"
                                            onClick={() => openModalVideo(video)}
                                        >
                                            <i className="fab fa-youtube me-1" aria-hidden="true" />
                                            {colText[lang].verVideoButton}
                                        </button>
                                    </div>
                                )}

                                {isSeleccion && (
                                    <div className="col-12 col-lg-auto p-2">
                                        <button
                                            type="button"
                                            className="btn btn-outline-purple font-weight-bold"
                                            onClick={() => {
                                                if (isInCart) {
                                                    remove(dataseleccion.id);
                                                } else {
                                                    add(dataseleccion);
                                                }
                                            }}
                                        >
                                            {isInCart
                                                ? colText[lang].quitarButton
                                                : colText[lang].entrevistarButton}
                                        </button>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>

                    {seccion === 'completa' && <hr />}

                </>
            )}

            {['completa', 'laboral'].includes(seccion) && (
                <>
                    <div className="py-3">
                        <TituloSeleccion
                            titulo={colText[lang].sec1}
                            icono="fa-solid fa-briefcase"
                        />

                        <div className="detalles mt-2">
                            {actividad?.length > 0 && (
                                <div className="ficha-laboral-fila">
                                    <span>{colText[lang].actTitle}</span>

                                    <div className="actividad-modalidad-idioma">
                                        {actividad.map((data, index) => (
                                            <span key={index}>{data.nombre}</span>
                                        ))}
                                    </div>
                                </div>
                            )}

                            <div className="ficha-laboral-fila">
                                <span>{colText[lang].modTitle}</span>

                                <div className="actividad-modalidad-idioma">
                                    {modalidad?.camaAdentro && <span>{colText[lang].ca}</span>}
                                    {modalidad?.camaAfuera && <span>{colText[lang].cf}</span>}
                                    {modalidad?.porDias && <span>{colText[lang].pd}</span>}
                                </div>
                            </div>

                            <div className="ficha-laboral-fila">
                                <span>{colText[lang].petTitle}</span>

                                <div className="actividad-modalidad-idioma">
                                    <span>
                                        {informacionBasica?.aceptamascotas === true
                                            ? colText[lang].petY
                                            : colText[lang].petN}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {seccion === 'completa' && <hr />}

                </>
            )}

            {['completa', 'personal'].includes(seccion) && (
                <>
                    <div className="py-3">

                        <TituloSeleccion
                            titulo={seccion === 'personal' ? (lang === 'en' ? 'Personal details' : 'Datos personales') : colText[lang].sec2}
                            icono="fa-regular fa-user"
                        />
                        <div className="row mx-0 justify-content-end detalles mt-2">
                            <div className="col-12 col-xl-10">
                                <p>{colText[lang].birthPlace + ' ' + informacionBasica.procedencia + ', ' + informacionBasica.pais_procedencia}</p>
                                <p>{colText[lang].birthDate + ' ' + informacionBasica.fechaNacimiento}</p>
                                <p>{colText[lang].idType + ' ' + identificacion.tipoDocumento}</p>
                                <p>{colText[lang].idNum + ' ' + identificacion.numeroDocumento}</p>
                            </div>
                        </div>
                    </div>
                </>
            )}

            {children}
        </section>
    );
}
