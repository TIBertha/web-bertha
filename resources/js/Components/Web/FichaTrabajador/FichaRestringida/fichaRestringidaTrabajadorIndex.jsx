import { checkInCart } from "../../../Functions/Seleccion.jsx";
import React, { useState, useEffect, useCallback } from "react";
import {showAlert} from "../../../Helpers/alerts.jsx";

import {ajaxGetDataFichaRestringida} from "../../../Functions/FichaTrabajador.jsx";
import UpperLabel from "../Components/upperLabel.jsx";

import LoadingScreen from "../../Components/loadingScreen.jsx";

import ColumnaExperienciaEstudios from "../Columns/columnaExperienciaEstudios.jsx";
import ColumnaDomicilioLegalSalud from "../Columns/columnaDomicilioLegalSalud.jsx";
import ColumnaInformacionBasica from "../Columns/columnaInformacionBasica.jsx";
import ColumnaFirmaCompromiso from "../Columns/columnaFirmaCompromiso.jsx";
import ColumnaEstudios from "../Columns/columnaEstudios.jsx";

export default function FichaRestringidaTrabajadorIndex({ url, token, isSeleccion = false, usuario, country, extension = false, cart = [], closeDrawer = () => {}, addCart = () => {}, removeCart = () => {}, lang = 'es'}) {

    const [moverTarjetasADerecha, setMoverTarjetasADerecha] = useState(false);
    const [state, setState] = useState({
        dataseleccion: [],
        disponibilidad: "",
        accessverif: true,
        name: "",
        nombreTrabajador: "",
        informacionBasica: "",
        identificacion: "",
        licencia: "",
        retrato: "",
        experiencia: "",
        listaudio: [],
        numExperiencia: "",
        estudio: "",
        nivelEducativo: "",
        numEstudio: "",
        actividad: "",
        modalidad: "",
        idioma: "",
        redesContacto: "",
        contactosEmergencia: "",
        domicilio: "",
        legal: "",
        salud: "",
        testPsicologico: "",
        isOpenModalVideo: false,
        video: "",
        videoAmazon: "",
        sueldopromedio: "",
        firma: "",
        isLoading: false
    });

    const {
        dataseleccion,
        disponibilidad,
        accessverif,
        name,
        nombreTrabajador,
        informacionBasica,
        identificacion,
        retrato,
        experiencia,
        listaudio,
        numExperiencia,
        estudio,
        nivelEducativo,
        numEstudio,
        actividad,
        modalidad,
        idioma,
        redesContacto,
        contactosEmergencia,
        domicilio,
        legal,
        salud,
        isOpenModalVideo,
        video,
        videoAmazon,
        sueldopromedio,
        firma,
        isLoading
    } = state;

    const openModalVideo = useCallback((video) => {
        setState((s) => ({ ...s, isOpenModalVideo: true, video }));
    }, []);

    const closeModalVideo = useCallback(() => {
        setState((s) => ({ ...s, isOpenModalVideo: false }));
    }, []);

    const getData = useCallback(() => {
        setState((s) => ({ ...s, isLoading: true }));

        ajaxGetDataFichaRestringida(token, accessverif, usuario).then((r) => {
            if (r.code === 200) {
                setState((s) => ({
                    ...s,
                    dataseleccion: r.dataseleccion,
                    name: r.name,
                    disponibilidad: r.disponibilidad,
                    nombreTrabajador: r.nombreTrabajador,
                    informacionBasica: r.informacionBasica,
                    identificacion: r.identificacion,
                    licencia: r.licencia,
                    retrato: r.retrato,
                    experiencia: r.experiencia,
                    listaudio: r.listaudio,
                    numExperiencia: r.numExperiencia,
                    estudio: r.estudio,
                    nivelEducativo: r.nivelEducativo,
                    numEstudio: r.numEstudio,
                    actividad: r.actividad,
                    modalidad: r.modalidad,
                    idioma: r.idioma,
                    redesContacto: r.redesContacto,
                    contactosEmergencia: r.contactosEmergencia,
                    domicilio: r.domicilio,
                    legal: r.legal,
                    salud: r.salud,
                    testPsicologico: r.testPsicologico,
                    video: r.video,
                    videoAmazon: r.video_amazon,
                    sueldopromedio: r.sueldo_promedio,
                    firma: r.firma,
                    isLoading: false
                }));
            } else {
                setState((s) => ({ ...s, isLoading: false }));
                showAlert("error", r.msj);
            }
        });
    }, [token, accessverif, usuario]);

    useEffect(() => {
        getData();
    }, [getData]);

    useEffect(() => {
        const ventanaCompacta = window.matchMedia(
            "(min-width: 992px) and (max-height: 950px)"
        );

        const actualizarDistribucion = () => {
            setMoverTarjetasADerecha(ventanaCompacta.matches);
        };

        actualizarDistribucion();
        ventanaCompacta.addEventListener("change", actualizarDistribucion);

        return () => {
            ventanaCompacta.removeEventListener("change", actualizarDistribucion);
        };
    }, []);

    if (isLoading) return <LoadingScreen load={isLoading} height={'100vh'} />;

    const iconTelefono = "fas fa-phone-alt";
    const iconWhatsapp = "fab fa-whatsapp font-weight-bold";
    const iconDocumentoIdentidad = "fas fa-id-card icono";
    const iconFile = "fas fa-file-alt icono";
    const iconShield = "fas fa-shield-alt icono-shield";
    const defaultMessage = {
        es: "Accederás a los datos una vez que hayas coordinado con la agencia",
        en: "You will access the data once you have coordinated with the agency"
    };

    const informacionProps = {
        country,
        dataseleccion,
        openModalVideo,
        privado: false,
        url,
        retrato,
        nombreTrabajador,
        video,
        videoAmazon,
        actividad,
        modalidad,
        informacionBasica,
        identificacion,
        defaultMessageTelefono: defaultMessage[lang],
        defaultMessageWhatsapp: defaultMessage[lang],
        iconTelefono,
        iconWhatsapp,
        iconDocumentoIdentidad,
        isSeleccion,
        cart,
        addCart,
        removeCart,
        closeDrawer,
        sueldopromedio,
        disponibilidad,
        lang,
    };

    const domicilioProps = {
        country,
        dataseleccion,
        privado: false,
        url,
        redesContacto,
        contactosEmergencia,
        domicilio,
        salud,
        legal,
        iconFile,
        idioma,
        lang,
    };

    const mostrarEntrevistaMovil = isSeleccion && dataseleccion?.id != null;
    const estaSeleccionada = mostrarEntrevistaMovil && checkInCart(cart, dataseleccion.id);
    const primerNombre = nombreTrabajador?.trim().split(/\s+/)[0] ?? "";
    const nombreCorto = primerNombre.charAt(0).toLocaleUpperCase()
        + primerNombre.slice(1).toLocaleLowerCase();
    const accionEntrevista = lang === "en" ? "Interview" : "Entrevistar";
    const textoEntrevistaMovil = estaSeleccionada
        ? (lang === "en" ? "Remove" : "Quitar")
        : [accionEntrevista, nombreCorto].filter(Boolean).join(lang === "en" ? " " : " a ");

    const saludYAntecedentes = (
        <>
            <ColumnaDomicilioLegalSalud {...domicilioProps} seccion="salud" />
            {Number(country) === 54 && (
                <ColumnaDomicilioLegalSalud {...domicilioProps} seccion="antecedentes" />
            )}
        </>
    );

    return (
        <section className="perfil-trabajador">

            <UpperLabel
                url={url}
                token={token}
                retrato={retrato}
                closeModalVideo={closeModalVideo}
                isOpenModalVideo={isOpenModalVideo}
                closeDrawer={closeDrawer}
                video={video}
                openModalVideo={openModalVideo}
                name={name}
                extension={extension}
                isSeleccion={isSeleccion}
                lang={lang}
            />

            <div className="row px-3 px-md-5 mx-0 curriculum-area ficha-cv pb-2">
                <div className="col-12 col-lg-4 ficha-cv-columna">
                    <ColumnaInformacionBasica {...informacionProps} seccion="perfil" />
                    <ColumnaInformacionBasica {...informacionProps} seccion="personal" />
                    <ColumnaDomicilioLegalSalud {...domicilioProps} seccion="contacto" />
                    {!moverTarjetasADerecha && saludYAntecedentes}
                </div>

                <div className="col-12 col-lg-8 ficha-cv-columna">
                    {moverTarjetasADerecha && saludYAntecedentes}

                    <ColumnaInformacionBasica {...informacionProps} seccion="laboral">
                        <ColumnaDomicilioLegalSalud {...domicilioProps} seccion="laboral" />
                    </ColumnaInformacionBasica>

                    {numExperiencia > 0 && (
                        <ColumnaExperienciaEstudios
                            dataseleccion={dataseleccion}
                            privado={false}
                            url={url}
                            accessverif={accessverif}
                            numExperiencia={numExperiencia}
                            experiencia={experiencia}
                            listaudio={listaudio}
                            iconShield={iconShield}
                            iconFile={iconFile}
                            lang={lang}
                        />
                    )}

                    <ColumnaEstudios
                        dataseleccion={dataseleccion}
                        margin="mt-0"
                        privado={false}
                        url={url}
                        numEstudio={numEstudio}
                        estudio={estudio}
                        iconFile={iconFile}
                        nivelEducativo={nivelEducativo}
                        lang={lang}
                    />

                    {firma && <ColumnaFirmaCompromiso
                        firmaImg={firma}
                        lang={lang}
                    />}
                </div>

            </div>

            {mostrarEntrevistaMovil && (
                <button
                    type="button"
                    className="btn ficha-entrevista-flotante d-md-none"
                    onClick={() => {
                        if (estaSeleccionada) {
                            removeCart(dataseleccion.id);
                            return;
                        }

                        addCart(dataseleccion);
                        closeDrawer();
                    }}
                >
                    <i className="fa-regular fa-calendar" aria-hidden="true" />
                    <span>{textoEntrevistaMovil}</span>
                </button>
            )}
        </section>
    );
}
