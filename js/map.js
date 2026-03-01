document.addEventListener("DOMContentLoaded", () => {
    const mapEl = document.getElementById("map");
    if (!mapEl) return;

    if (typeof L === "undefined") {
        console.error("Leaflet is not loaded.");
        return;
    }

    const map = L.map("map", { minZoom: 7, maxZoom: 18 }).setView([9.9312, 76.2673], 12);

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "OpenStreetMap Contributors"
    }).addTo(map);

    const hotspots = [
        { area: "Kakkanad", latitude: 10.0159, longitude: 76.3419, crime_count: 27, risk: "HIGH" },
        { area: "Edappally", latitude: 10.0261, longitude: 76.3084, crime_count: 18, risk: "MEDIUM" },
        { area: "Kaloor", latitude: 9.9946, longitude: 76.2916, crime_count: 11, risk: "LOW" },
        { area: "Fort Kochi", latitude: 9.9653, longitude: 76.2425, crime_count: 5, risk: "LOWEST" },
        { area: "Vyttila", latitude: 9.9672, longitude: 76.3204, crime_count: 22, risk: "HIGH" },
        { area: "Palarivattom", latitude: 10.0003, longitude: 76.3047, crime_count: 14, risk: "MEDIUM" }
    ];

    function getHeatWeight(risk) {
        switch (risk) {
            case "HIGH": return 1.0;
            case "MEDIUM": return 0.72;
            case "LOW": return 0.48;
            case "LOWEST": return 0.28;
            default: return 0.4;
        }
    }

    const heatPoints = hotspots.map((h) => [h.latitude, h.longitude, getHeatWeight(h.risk)]);

    if (typeof L.heatLayer === "function") {
        L.heatLayer(heatPoints, {
            radius: 65,
            blur: 45,
            minOpacity: 0.45,
            max: 1.0,
            maxZoom: 12,
            gradient: {
                0.20: "#43a047",
                0.45: "#fdd835",
                0.70: "#fb8c00",
                1.00: "#e53935"
            }
        }).addTo(map);
    }

    const baseMarkerStyle = {
        radius: 4,
        color: "#8fa3b8",
        fillColor: "#dfe7ef",
        fillOpacity: 0.25,
        opacity: 0.35,
        weight: 1
    };

    const hoverMarkerStyle = {
        radius: 7,
        color: "#4f6b88",
        fillColor: "#c9d8e8",
        fillOpacity: 0.9,
        opacity: 1,
        weight: 1.5
    };

    const bounds = [];
    hotspots.forEach((h) => {
        const marker = L.circleMarker([h.latitude, h.longitude], baseMarkerStyle)
            .bindPopup(`
                <b>Area:</b> ${h.area}<br>
                <b>Crime Count:</b> ${h.crime_count}<br>
                <b>Risk:</b> ${h.risk}
            `)
            .addTo(map);

        marker.on("mouseover", () => marker.setStyle(hoverMarkerStyle));
        marker.on("mouseout", () => marker.setStyle(baseMarkerStyle));
        marker.on("popupclose", () => marker.setStyle(baseMarkerStyle));

        bounds.push([h.latitude, h.longitude]);
    });

    if (bounds.length) {
        map.fitBounds(bounds, { padding: [30, 30] });
    }
});