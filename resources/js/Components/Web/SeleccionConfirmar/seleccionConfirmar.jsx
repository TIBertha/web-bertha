import React, {useEffect, useState} from 'react';
import {showAlert} from "../../Helpers/alerts.jsx";
import {
    ajaxContinuarCartSeleccion,
    ajaxDeleteCartSeleccion,
    ajaxGetCartSeleccion
} from "../../Functions/Seleccion.jsx";
import LoadingScreen from "../Components/loadingScreen.jsx";

export default function SeleccionConfirmar({url, country, lang = 'es'}) {
    const [nombreUsuario, setNombreUsuario] = useState('');
    const [cart, setCart] = useState([]);
    //const [country, setCountry] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isLoading, setIsLoading] = useState(false);
    const urlSeleccion = `${url}/${country}/seleccionar`;

    const deleteCart = () => {
        ajaxDeleteCartSeleccion().then(result => {
            if(result.code === 200){
                window.location.href = urlSeleccion;
            }else if(result.code === 500){
                window.location.href = urlSeleccion;
            }
        });
    }

    const modificarCart = () => {
        window.location.href = urlSeleccion;
    }

    const continuar = () => {

        setIsLoading(true);

        ajaxContinuarCartSeleccion(country).then(result => {
            setIsLoading(false);
            if(result.code === 200){
                window.location.href = url + '/requerimiento/' + result.token;
            }else if(result.code === 500){
                showAlert('error', result.msj);
            }
        });

    }

    useEffect(() => {
        ajaxGetCartSeleccion().then(r => {
            setLoading(false);
            setNombreUsuario(r.nombreusuario);
            setCart(r.cart);
            //setCountry(r.country)
        });
    }, []);

    const textYearsOld = {
        es: "años",
        en: "years old"
    };

    const confirmSelecText = {
        es: {
            edad: "años",
            subtitle: "Has seleccionado a las siguientes trabajadoras:",
            continue: "Para continuar, cuéntanos tu requerimiento, asi sabrás si la trabajadora que escogiste acepta tu oferta laboral. Si no la acepta, nosotros buscaremos su reemplazo.",
            descartarButton: "Descartar",
            modificarButton: "Modificar",
            continuarButton: "Continuar",
        },
        en: {
            edad: "years old",
            subtitle: "You have selected the following domestic workers:",
            continue: "To continue, tell us your job requirements so you can know whether the worker you selected accepts your job offer. If she doesn’t accept it, we will find a replacement for you.",
            descartarButton: "Discard",
            modificarButton: "Modify",
            continuarButton: "Continue",
        },
    };

    return (
        <section className="confirmar-requerimiento-form">
            {loading ?
                <div className="d-flex align-items-center align-self-centeralign-self-center">
                    <LoadingScreen load={loading} />
                </div>
                :
                <div className="confirmar-requerimiento-form-content">
                    <div>
                        <h5 className="confirmar-requerimiento-hello mt-4">{nombreUsuario}</h5>
                        <p className="mb-3">{confirmSelecText[lang].subtitle}</p>

                        {cart.map((data, key) =>
                            <div key={key} className="row mx-0 mb-4">
                                <div className={'col-auto px-1'}>
                                    <img src={data.foto} className="img-thumbnail rounded-circle img-pedido-trabajador me-3" />
                                </div>
                                <div className={'col px-1'}>
                                    <div className="media-body">
                                        <h5 className="mt-0 modal-ficha-title">{data.nombre}</h5>
                                        <p className="modal-ficha-text">{data.modalidad}</p>
                                        <p className="modal-ficha-text">{data.actividad}</p>
                                        <p className="modal-ficha-text">{data.edad + ' ' + confirmSelecText[lang].edad}</p>
                                    </div>
                                </div>
                            </div>
                        )}

                        <p className="my-3">{confirmSelecText[lang].continue}</p>


                        <hr className="divider-pink" />

                        <div className="row mb-4">
                            <div className="col-12 col-md-4 order-3 order-lg-1">
                                <button className="btn btn-outline-pink full-size mb-3" type="button" onClick={ () => deleteCart() } disabled={!!isLoading}>
                                    {confirmSelecText[lang].descartarButton}
                                </button>
                            </div>
                            <div className="col-12 col-md-4 order-2 order-lg-2">
                                <button className="btn btn-outline-pink full-size mb-3" type="button" onClick={ () => modificarCart() } disabled={!!isLoading}>
                                    {confirmSelecText[lang].modificarButton}
                                </button>
                            </div>
                            <div className="col-12 col-md-4 order-1 order-lg-3">
                                <button className="btn bertha-purple-button full-size mb-3" type="button" onClick={ () => continuar() } disabled={!!isLoading}>
                                    { isLoading && <i className="fas fa-sync fa-spin me-2"></i>}
                                    {confirmSelecText[lang].continuarButton}
                                </button>
                            </div>
                        </div>

                    </div>
                </div>
            }
        </section>
    )
}
