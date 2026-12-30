const relatif = new Intl.RelativeTimeFormat("fr", { numeric: "auto" });
const complet = new Intl.DateTimeFormat("fr", { day: "numeric", month: "long", year: "numeric" });

// « il y a 2 heures » pour les messages récents, la date complète pour les autres
export const formatDate = (value) => {
    if (!value) return "date inconnue";
    const date = new Date(value);
    const minutes = Math.round((date - Date.now()) / 60000);
    if (minutes > -1) return "à l'instant";
    if (minutes > -60) return relatif.format(minutes, "minute");
    if (minutes > -1440) return relatif.format(Math.round(minutes / 60), "hour");
    if (minutes > -10080) return relatif.format(Math.round(minutes / 1440), "day");
    return complet.format(date);
};
