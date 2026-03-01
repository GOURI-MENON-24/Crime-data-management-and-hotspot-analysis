document.addEventListener("DOMContentLoaded", () => {
    const mapEl = document.getElementById("map");
    if (!mapEl) return;

    if (typeof L === "undefined") {
        console.error("Leaflet is not loaded.");
        return;
    }

    const map = L.map("map").setView([9.9312, 76.2673], 12);

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "OpenStreetMap Contributors"
    }).addTo(map);

    // Mock hotspot data (replace with backend response later)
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

    function getRiskColor(risk) {
        switch (risk) {
            case "HIGH": return "#e53935";   // red
            case "MEDIUM": return "#fb8c00"; // orange
            case "LOW": return "#fdd835";    // yellow
            case "LOWEST": return "#43a047"; // green
            default: return "#9e9e9e";
        }
    }

    const bounds = [];

    // Layer groups (for optional control)
    const heatLayerGroup = L.layerGroup().addTo(map);
    const riskZonesLayer = L.layerGroup().addTo(map);
    const markersLayer = L.layerGroup().addTo(map);

    // Build heat points with risk-based intensity
    const heatPoints = hotspots.map((h) => [h.latitude, h.longitude, getHeatWeight(h.risk)]);

    // Heatmap (blended view)
    if (typeof L.heatLayer === "function") {
        const heat = L.heatLayer(heatPoints, {
            radius: 65,
            blur: 45,
            minOpacity: 0.45,
            max: 1.0,
            maxZoom: 12,
            gradient: {
                0.20: "#43a047", // lowest
                0.45: "#fdd835", // low
                0.70: "#fb8c00", // medium
                1.00: "#e53935"  // high
            }
        });
        heat.addTo(heatLayerGroup);
    } else {
        console.warn("Leaflet.heat plugin is not loaded.");
    }

    // Risk zones + markers for clear category distinction on zoom-in
    hotspots.forEach((h) => {
        const color = getRiskColor(h.risk);

        // Category color zone (stable in meters)
        L.circle([h.latitude, h.longitude], {
            radius: 700, // tune: 500-1000
            color,
            fillColor: color,
            fillOpacity: 0.18,
            weight: 1
        }).addTo(riskZonesLayer);

        // Center marker for popup details
        L.circleMarker([h.latitude, h.longitude], {
            radius: 4,
            color: "#222",
            fillColor: "#fff",
            fillOpacity: 0.95,
            weight: 1
        })
            .bindPopup(`
                <b>Area:</b> ${h.area}<br>
                <b>Crime Count:</b> ${h.crime_count}<br>
                <b>Risk:</b> ${h.risk}
            `)
            .addTo(markersLayer);

        bounds.push([h.latitude, h.longitude]);
    });

    if (bounds.length) {
        map.fitBounds(bounds, { padding: [30, 30] });
    }

    // Layer toggle
    L.control.layers(
        {},
        {
            "Heatmap (Blended)": heatLayerGroup,
            "Risk Zones (Colored)": riskZonesLayer,
            "Hotspot Markers": markersLayer
        },
        { collapsed: false }
    ).addTo(map);

    // Legend
    const legend = L.control({ position: "bottomright" });
    legend.onAdd = function () {
        const div = L.DomUtil.create("div");
        div.style.background = "#fff";
        div.style.padding = "8px 10px";
        div.style.border = "1px solid #ccc";
        div.style.borderRadius = "6px";
        div.style.fontSize = "12px";
        div.style.lineHeight = "1.4";

        div.innerHTML = `
            <div><b>Risk Levels</b></div>
            <div><span style="display:inline-block;width:10px;height:10px;background:#e53935;margin-right:6px;"></span>High</div>
            <div><span style="display:inline-block;width:10px;height:10px;background:#fb8c00;margin-right:6px;"></span>Medium</div>
            <div><span style="display:inline-block;width:10px;height:10px;background:#fdd835;margin-right:6px;"></span>Low</div>
            <div><span style="display:inline-block;width:10px;height:10px;background:#43a047;margin-right:6px;"></span>Lowest</div>
        `;
        return div;
    };
    legend.addTo(map);
});