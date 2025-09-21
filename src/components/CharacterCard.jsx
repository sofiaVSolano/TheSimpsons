import { useMemo, useState } from "react";
import { imageUrl } from "../api/simpson";
import './css/CharacterCard.css';
//useMemo se usa para guardar un valor muy pesado
//useCallBack se usa para guardar una función

export default function CharacterCard({ c, onclick }) {

    const portraitRel = c?.portrait_path;


    // si portraitRel existe devuelve la url final / usememo se usa para evitar recalcular la url

    const src = useMemo(() => (portraitRel ? imageUrl(c.portrait_path, 200) : ""), [portraitRel]);
    const [imgOK, setImgOK] = useState(true);


    return (
        <>

            <li
                className="character-card"
                role="button"
                tabIndex={0}
                onClick={onclick}
                onKeyDown={(e) => (e.key === "Enter" ? onclick?.() : null)}
            >
                {/**
       * 4) BLOQUE DE IMAGEN
       *    - Si tenemos URL (src) y no ha fallado (imgOk), renderizamos <img>.
       *    - Si falla, cambiamos imgOk a false y mostramos un placeholder.
       */}


                {src && imgOK ? (
                    <img
                        src={src}                         // URL final del CDN
                        alt={c?.name ?? "Personaje"}      // texto alternativo (accesibilidad)
                        loading="lazy"                    // carga diferida para mejorar rendimiento
                        // Si tu entorno llegara a bloquear por Referer, puedes descomentar esta línea:
                        // referrerPolicy="no-referrer"
                        // fondo suave mientras carga

                        onError={() => setImgOK(false)}

                    // si la imagen falla (404/403…), mostramos placeholder
                    />
                ) : (
                    /**
                     * 5) PLACEHOLDER (cuando no hay imagen o falló la carga).
                     *    - En desarrollo, mostramos un enlace para abrir la URL y depurar.
                     */
                    <div className="placeholder">
                        <div>
                            <div>Sin imagen</div>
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

                {/** 6) TEXTO: nombre (obligatorio) y ocupación (si no hay, mostramos "—"). */}
                <h3 style={{ margin: "8px 0 4px", color: '#bea2ffff' }}>{c?.name}</h3>
                <small style={{ color: "#ffff" }}>{c?.occupation || "—"}</small>

                {/**
       * 7) Frases:
       *    - Si `phrases` es un array y trae al menos una, mostramos la primera.
       *    - Puedes extender esto para listar más frases si tu UI lo permite.
       */}
                {Array.isArray(c?.phrases) && c.phrases[0] && (
                    <p style={{ margin: "6px 0 0", fontStyle: "italic", color: "#ffff" }}>
                        “{c.phrases[0]}”
                    </p>
                )}
            </li>        </>
    )


};