import React, { useEffect, useState } from "react";
import Slider from "react-slick";
import { ajaxGetPostulantesSlider } from "../../Functions/Home.jsx";
import { getWindowSize } from "../../Functions/General.jsx";
import { showAlert } from "../../Helpers/alerts.jsx";
import LoadingScreen from "@/Components/Web/Components/loadingScreen.jsx";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const postulantesText = {
    es: {
        title: "Postulantes en vivo",
        more: "Ver más",
    },
    en: {
        title: "Live applicants",
        more: "See more",
    },
};

export default function FramePostulantesEnVivo({ url, country, lang = "es" }) {
    const [postulantes, setPostulantes] = useState([]);
    const [isLoading, setLoading] = useState(true);
    const [windowSize, setWindowSize] = useState(getWindowSize);

    const text = postulantesText[lang] ?? postulantesText.es;
    const width = windowSize.innerWidth;

    let numberSlides = 8;

    if (width <= 576) {
        numberSlides = 2;
    } else if (width <= 768) {
        numberSlides = 3;
    } else if (width <= 992) {
        numberSlides = 4;
    } else if (width <= 1200) {
        numberSlides = 6;
    }

    const settings = {
        dots: false,
        arrows: false,
        infinite: true,
        autoplay: true,
        speed: 15000,
        autoplaySpeed: 3000,
        cssEase: "linear",
        slidesToShow: numberSlides,
        slidesToScroll: numberSlides,
        pauseOnHover: true,
        swipeToSlide: true,
    };

    useEffect(() => {
        function handleWindowResize() {
            setWindowSize(getWindowSize());
        }

        window.addEventListener("resize", handleWindowResize);

        return () => {
            window.removeEventListener("resize", handleWindowResize);
        };
    }, []);

    useEffect(() => {
        let activo = true;

        async function cargarPostulantes() {
            try {
                const respuesta = await ajaxGetPostulantesSlider();

                if (!activo) return;

                if (respuesta.code === 200) {
                    setPostulantes(respuesta.data ?? []);
                } else if (respuesta.code === 500) {
                    showAlert("error", respuesta.msj);
                }
            } catch (error) {
                if (activo) {
                    console.error("No se pudo cargar el carrusel de postulantes", error);
                }
            } finally {
                if (activo) {
                    setLoading(false);
                }
            }
        }

        cargarPostulantes();

        return () => {
            activo = false;
        };
    }, []);

    if (isLoading) {
        return <LoadingScreen load={isLoading} />;
    }

    if (!postulantes.length) {
        return null;
    }

    return (
        <div className="row mx-0">
            <div className="bertha-section-padding">
                <div className="col-12">
                    <div className="postulantesenvivo-title">
                        <span className="green-dot me-2" />
                        <span className="pev-title">{text.title}</span>
                    </div>
                </div>

                <div className="col-12 centerSlider">
                    <div className="container slide-postulanteenvivo py-0">
                        <Slider {...settings}>
                            {postulantes.map((postulante, index) => (
                                <div className="slot" key={postulante.id ?? index}>
                                    <div className="card card-postulanteenvivo shadow-sm">
                                        <div className="row mx-0">
                                            <div className="col-12 col-md-auto px-0">
                                                <img
                                                    src={postulante.foto}
                                                    className="card-img-top img-fluid img-testimonial-trabajador"
                                                    loading={index < numberSlides ? "eager" : "lazy"}
                                                    decoding="async"
                                                    alt=""
                                                />
                                            </div>

                                            <div className="col-12 col-md px-0 vertical-align text-purple card-name">
                                                {postulante.nombres}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </Slider>
                    </div>
                </div>

                <div className="col-12 centerSlider">
                    <div className="py-2">
                        <a
                            className="btn-size btn btn-lg bertha-pink-button font-weight-bold no-box-shadow mt-0 btn-full-width"
                            href={`${url}/${country}/seleccionar`}
                        >
                            {text.more}
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}
