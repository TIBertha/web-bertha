import React from 'react';
import VerEstudio from "../Components/verEstudio.jsx";
import TituloSeleccion from "../../Seleccion/Components/tituloSeleccion.jsx";

export default function ColumnaEstudios({url, privado, nivelEducativo, numEstudio, estudio, iconFile, margin, lang = 'es'}) {

    const colText = {
        es: {
            sec1: 'Estudios',
            su1: 'Nivel Educativo: '
        },
        en: {
            sec1: 'Education',
            su1: 'Education Level: '
        }
    };
    return(
        <section className={'map p-3 ' + margin}>
            <div className="py-3">

                <TituloSeleccion
                    titulo={colText[lang].sec1}
                    icono="fa-solid fa-graduation-cap"
                />
                <div className="row mx-0 justify-content-end detalles mt-2">

                    <div className={'col-12 col-xl-10 px-0'}>
                        <div className="row mx-0">
                            <div className="col-12 my-auto px-0">
                                <p>{colText[lang].su1 + nivelEducativo}</p>
                            </div>
                        </div>
                    </div>

                    { (numEstudio > 0) &&
                        <>
                            {estudio.map((data,index) =>{
                                return(
                                    <VerEstudio key={index} url={url} estudio={data} iconFile={iconFile} privado={privado}/>
                                );
                            })}
                        </>
                    }

                </div>
            </div>
        </section>
    )
}
