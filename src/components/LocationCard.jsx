import { useMemo, useState } from "react";
import { imageUrl } from "../api/simpson";
import './css/LocationCard.css'

//useMemo se usa para guardar un valor muy pesado
//useCallBack se usa para guardar una función

export default function LocationCard({ l }) {

    const portraitRel = l?.image_path;


    // si portraitRel existe devuelve la url final / usememo se usa para evitar recalcular la url

    const src = useMemo(() => (portraitRel ? imageUrl(l.image_path, 200) : ""), [portraitRel]);
    const [imgOK, setImgOK] = useState(true);


    return (
        <>

            <li className="location-card"
                role="button"
                tabIndex={0}
            // Efecto visual de hover (sombra)
            // onMouseEnter={(e) => (e.currentTarget.style.boxShadow = "0 8px 20px rgba(0,0,0,.08)")}
            // onMouseLeave={(e) => (e.currentTarget.style.boxShadow = "none")}
            >
                {/**
       * 4) BLOQUE DE IMAGEN
       *    - Si tenemos URL (src) y no ha fallado (imgOk), renderizamos <img>.
       *    - Si falla, cambiamos imgOk a false y mostramos un placeholder.
       */}


                {src && imgOK ? (
                    <img
                        src={src}                         // URL final del CDN
                        alt={l?.name ?? "Episodio"}      // texto alternativo (accesibilidad)
                        loading="lazy"                    // carga diferida para mejorar rendimiento
                        // Si tu entorno llegara a bloquear por Referer, puedes descomentar esta línea:
                        // referrerPolicy="no-referrer"
                        // fondo suave mientras carga

                        onError={() => setImgOK(false)}

                    // si la imagen falla (404/403…), mostramos placeholder
                    />
                ) : (

                    <div


                    >
                        <div>
                            {/**
             * En modo desarrollo es muy útil poder abrir la URL final de la imagen:
             * - Si devuelve 404/403, el problema es del CDN o de la ruta.
             * - Si abre bien, revisa consola por CORS/CORP o errores de red.
             */}
                            {process.env.NODE_ENV === "development" && src && (
                                <a
                                    href={src}
                                    target="_blank"
                                    rel="noreferrer"
                                    style={{ color: "#2563eb", textDecoration: "underline" }}
                                >
                                    Abrir URL
                                </a>
                            )}
                        </div>
                    </div>
                )}

                <h3 style={{ margin: "8px 0 4px", color: '#bea2ffff' }}>{l?.name}</h3>


                {l.town ? (<p>{l.town}</p>) : (<p>N/A</p>)}

                <p >
                    “{l.use}”

                </p>

            </li>        </>
    )


};