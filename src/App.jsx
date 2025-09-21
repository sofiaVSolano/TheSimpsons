import { useEffect, useMemo, useState } from "react";
import { listCharacters, listEpisodes, listLocations } from "./api/simpson"; //Llama al get de los characters
import CharacterCard from "./components/CharacterCard";
import EpisodeCard from "./components/EpisodeCard";
import LocationCard from "./components/LocationCard";
import './App.css';
export default function App() {

    const [page, setPage] = useState(1); //numero de pagina actual (1) al cambiar se dispara el useState
    const [items, setItems] = useState([]); //Array de personajes que vienen de la Api
    const [q, setQ] = useState(""); //texto del buscador

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [busqueda, setBusqueda] = useState("personajes") // El estado para mostrar las tarjetas segun la eleccion entre personajes, episodios y locaciones

    useEffect(() => {
        const controller = new AbortController(); //Controlador de cierre de sesiones

        (async () => {

            let data = [];
            try {

                setLoading(true); //Empezamos a cargar
                setError(""); // Limpia cualquier error

                switch (busqueda) {
                    case 'personajes':
                        data = await listCharacters(page, controller.signal);
                        if (process.env.NODE_ENV === "development" && data?.length) {
                            console.log("[DEBUG] Ejemplo item: ", data[0]);
                        }
                        setItems(data);
                        break;

                    case 'episodios':
                        data = await listEpisodes(page, controller.signal);
                        if (process.env.NODE_ENV === "development" && data?.length) {
                            console.log("[DEBUG] Ejemplo item: ", data[0]);
                        }
                        setItems(data);
                        break;

                    case 'locaciones':
                        data = await listLocations(page, controller.signal);
                        if (process.env.NODE_ENV === "development" && data?.length) {
                            console.log("[DEBUG] Ejemplo item: ", data[0]);
                        }
                        setItems(data);
                        break;

                    default:
                        setItems([]);
                }




            } catch (e) {
                // si el interceptor marcó que fue cancelado, no mostramos el error
                if (e?.canceled) return;

                // si fue otro error
                const message = e?.message || "No se pudo cargar la lista";
                const status = e?.status != null ? `(status ${e.status})` : "";
                setError(message + status);

                // log mas detallado
                if (process.env.NODE_ENV === "development") {
                    console.error("[HTTP Error]", e);
                }
            }
            finally {
                // apaga el indicador pase lo que pase
                setLoading(false);
            }
        })(); // Ejecutamos la función async inmediatamente

        // Cleanup function
        return () => {
            controller.abort(); // Abortamos la petición cuando el componente se desmonta
        };
    }, [page, busqueda]) // si el page cambia / repitimos todo el efecto

    // -------------------------- filtro por nombre ---------------------------

    const filtered = useMemo(() => {
        const k = q.trim().toLowerCase();
        return k ? items.filter(c => c.name?.toLowerCase().includes(k)) : items;
    }, [items, q]);

    const renderCard = (item) => {
        switch (busqueda) {
            case 'personajes':
                return <CharacterCard key={item.id} c={item} />
            case 'locaciones':
                return <LocationCard key={item.id} l={item} />
            case 'episodios':
                return <EpisodeCard key={item.id} e={item} />
            default:
                return null
        }
    }

    return (
        <>

            <main className="contenedorMain">
                <h1 className="Titulo"> The Simpson</h1>
                <div style={{ display: "flex", gap: 8, margin: "12px 0" }}>

                    <div style={{ display: "flex", flexDirection: "column" }}>
                        <label style={{ color: '#bea2ffff' }}>Escoge tu búsqueda: </label>
                        <select value={busqueda} onChange={(e) => { setBusqueda(e.target.value) }} className="selectBusqueda">
                            <option value="personajes">Personajes</option>
                            <option value="episodios">Episodios</option>
                            <option value="locaciones">Locaciones</option>
                        </select>
                    </div>


                    <input value={q}
                        onChange={(e) => setQ(e.target.value)}
                        placeholder="Buscar por nombre"
                        className="BusquedaNombre"
                    />

                    <button

                        disabled={page === 1 || loading}
                        onClick={() => setPage((p) => Math.max(1, p - 1))}
                    >
                        ←
                    </button>
                    <span className="numeroPagina">Pag{page}</span>
                    <button
                        disabled={loading || filtered.length === 0}
                        onClick={() => setPage((p) => p + 1)}
                    >
                        →
                    </button>
                    {console.log(page)}
                </div>
                {error && <p className="messageError">{error}</p>}
                {loading && <p className="loadingText">Cargando...</p>}
                {!loading && !error && filtered.length === 0 && (
                    <p>No hay resultados para "{q}".</p>)

                }

                {/* tarjetas */}

                <ul className="CuadriculaTarjeta">
                    {filtered.map(renderCard)}
                </ul>
            </main>


        </>
    )


}