import React from "react";
import {mobileDesktop} from "../../Functions/General.jsx";

export default function Totales({ total, cart, finalizar, country , lang = 'es', display}) {

    const textSubtitleTotal = {
        es: 'Selecciona hasta 2 trabajadoras y haz clic en Continuar',
        en: 'Pick up to 2 domestic workers and clic on Continue'
    }

    const textAvailable = {
        es: "trabajadoras disponibles",
        en: "domestic workers available"
    };

    const textInterviewLimit = {
        es: "Entrevista hasta 2 trabajadoras",
        en: "Interview up to 2 domestic workers"
    };

    const textContinue = {
        es: "Continuar",
        en: "Continue"
    };

    return (
        <>
            <div className="row pb-3 mx-2 totales-component">
                <div className={'col-' + (display === 'desktop' ? 6 : 12) + ' px-0'}>
                    <div className="text-start text-result totales-component__totalpostulantes">
                        <p className={'title'}>{total ? total : 0} {textAvailable[lang]}</p>
                        <p className={'subtitle'}>{textSubtitleTotal[lang]}</p>
                    </div>
                </div>

                {display === 'desktop' &&
                    <div className="col-6 px-0">
                        <div className="text-end text-result">
                            <strong className={'limit'}>
                                {textInterviewLimit[lang]}
                            </strong>
                            {cart.length > 0 ? (
                                <button
                                    className="btn btn-sm ms-3 font-weight-bold btn-finalizar-seleccion__purple"
                                    onClick={() => finalizar()}
                                >
                                    {textContinue[lang]}
                                    <i className="fa-solid fa-arrow-right ms-2"></i>
                                </button>
                            ) : (
                                ""
                            )}
                        </div>
                    </div>

                }



            </div>
        </>
    );
}
