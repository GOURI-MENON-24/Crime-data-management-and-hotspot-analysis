document.addEventListener("DOMContentLoaded", () => {
    const mapEl = document.getElementById("map");
    if (!mapEl) return;

    // Kochi default center
    const defaultLat = 9.9312;
    const defaultLng = 76.2673;

    // Create map
    const map = L.map("map").setView([defaultLat, defaultLng], 12);

    // Load map tiles
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "OpenStreetMap Contributors"
    }).addTo(map);

    // Fake hotspot data
    const hotspotData = {
        area: "Kakkanad",
        latitude: 10.0159,
        longitude: 76.3419,
        crime_count: 27,
        risk: "HIGH"
    };
});
