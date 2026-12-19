// Préfixe un chemin interne par le dossier où le site est servi
// ("/" en local, "/nom-du-depot/" sur GitHub Pages).
const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const lien = (chemin: string) => base + chemin;
