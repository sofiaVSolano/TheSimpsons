import { useMemo, useState } from "react";
import { imageUrl } from "../api/simpson";
import './css/EpisodeCard.css';

//useMemo se usa para guardar un valor muy pesado
//useCallBack se usa para guardar una función

export default function EpisodeCard({ e }) {

    const portraitRel = e?.image_path;


    // si portraitRel existe devuelve la url final / usememo se usa para evitar recalcular la url

    const src = useMemo(() => (portraitRel ? imageUrl(e.image_path, 200) : ""), [portraitRel]);
    const [imgOK, setImgOK] = useState(true);


    return (
        <>

            <li className="episode-card"
                role="button"
                tabIndex={0}
            >
                {/**
       * 4) BLOQUE DE IMAGEN
       *    - Si tenemos URL (src) y no ha fallado (imgOk), renderizamos <img>.
       *    - Si falla, cambiamos imgOk a false y mostramos un placeholder.
       */}


                {src && imgOK ? (
                    <img
                        src={src}                         // URL final del CDN
                        alt={e?.name ?? "Episodio"}      // texto alternativo (accesibilidad)
                        loading="lazy"                    // carga diferida para mejorar rendimiento
                        // Si tu entorno llegara a bloquear por Referer, puedes descomentar esta línea:
                        // referrerPolicy="no-referrer"
                        // fondo suave mientras carga

                        onError={() => setImgOK(false)}

                    // si la imagen falla (404/403…), mostramos placeholder
                    />
                ) : (

                    <div className="placeholder">
                        <div>
                            <div>Sin imagen del episodio</div>
                            {process.env.NODE_ENV === "development" && src && (
                                <a
                                    href={src}
                                    target="_blank"
                                    rel="noreferrer"
                                >
                                    Abrir URL
                                </a>
                            )}
                        </div>
                    </div>
                )}

                <h3 style={{ margin: "8px 0 4px", color: '#bea2ffff' }}>{e?.name}</h3>
                <small style={{ color: "#ffff" }}>{e?.season || "—"}</small>


                {e.airdate ? (<p>{e.airdate}</p>) : (<p>N/A</p>)}

                <p >
                    “{e.synopsis}”
                </p>

            </li>        </>
    )


};