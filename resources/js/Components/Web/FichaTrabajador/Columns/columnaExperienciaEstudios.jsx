import React from 'react';
import VerExperiencia from '../Components/verExperiencia.jsx';
import TituloSeleccion from "../../Seleccion/Components/tituloSeleccion.jsx";

export default function ColumnaExperienciaEstudios({
   url,
   dataseleccion,
   privado,
   numExperiencia,
   experiencia,
   iconFile,
   iconShield,
   listaudio,
   lang = 'es',
}) {
    if (numExperiencia <= 0 || !experiencia?.length) {
        return null;
    }

    return (
        <section className="map p-3">
            <div className="py-3">

                <TituloSeleccion
                    titulo={lang === 'en' ? 'Work experience' : 'Experiencia laboral'}
                    icono="fa-solid fa-user-tie"
                />

                <div className="row mx-0 justify-content-end detalles mt-2">
                    {experiencia.map((data, index) => (
                        <VerExperiencia
                            key={index}
                            index={index}
                            url={url}
                            privado={privado}
                            experiencia={data}
                            iconFile={iconFile}
                            iconShield={iconShield}
                            listaudio={listaudio}
                            dataselection={dataseleccion}
                            lang={lang}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
