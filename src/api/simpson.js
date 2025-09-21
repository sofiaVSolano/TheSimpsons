import { http } from "./http";

export async function listCharacters(page = 1, signal) {

    const res = await http.get("/characters", { params: { page }, signal });
    const data = res.data;
    return Array.isArray(data) ? data : data?.results ?? data?.items ?? [];

}

export async function listEpisodes(page = 1, signal) {
    const res = await http.get("/episodes", { params: { page }, signal });
    const data = res.data;
    return Array.isArray(data) ? data : data?.results ?? data?.items ?? [];

}

export async function listLocations(page = 1, signal) {
    const res = await http.get("/locations", { params: { page }, signal });
    const data = res.data;
    return Array.isArray(data) ? data : data?.results ?? data?.items ?? [];

}

//Detalle de un personaje por ID

// export async function getCharacter(id, signal) {

//     const res = await http.get(`/characters/${id}`, { signal });
//     return res.data;

// }

/*
characters/ 500px
episodes/ 200px
location / 1280px
*/

export function cdnSizeForImagePath(imagePath) {

    const p = String(imagePath || "");

    if (p.includes("/episode/")) return 200;
    if (p.includes("/location/")) return 1280;

    return 500; // Por defecto character/otras van a tener tamaño de 500px
}

/*

Construir la url Final del CDN:
https://cdn.thesimpsonsapi.com/{size}{image_path}

reglas:

si ya por defecto viene con un esquema
https://cdn.thesimpsonsapi.com/{size}{cleanPath}

*/

export function imageUrl(path, size) {

    if (!path) return "";

    // //1. Absoluta se usa tal cual
    // if (/^https?:\/\//i.test(path)) return path; //Expresion regular

    // //2. Omitir el esquema
    // if (/^\/\//.test(path)) return "https:" + path;

    // //3. Normalizarlo
    // const cleanPath = path.startsWith("/") ? path : `/${path}`;

    // //si no pasan el size, tenemos que inferirlo
    // const chosen = String(size ?? cdnSizeForImagePath(cleanPath).replace(/\/+$/g, ""));
    // //Nos asegura de que termine con un solo "/" cuando se agrega la url


    //armamos la URL
    return `https://cdn.thesimpsonsapi.com/${size}${path}`;
}











