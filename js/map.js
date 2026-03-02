document.addEventListener("DOMContentLoaded", () => {
    const mapEl = document.getElementById("map");
    if (!mapEl || typeof L === "undefined") return;

    const indiaBounds = L.latLngBounds(
        [6.0, 68.0],   // South-West (India approx)
        [37.6, 97.5]   // North-East (India approx)
    );

    const map = L.map("map", {
        minZoom: 7,
        maxZoom: 14,
        maxBounds: indiaBounds,
        maxBoundsViscosity: 1.0,
        worldCopyJump: false
    }).fitBounds(indiaBounds);

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "OpenStreetMap Contributors",
        noWrap: true
    }).addTo(map);

    const hotspots = [
        { area: "Kakkanad", latitude: 10.0159, longitude: 76.3419, crime_count: 27, risk: "HIGH" },
        { area: "Edappally", latitude: 10.0261, longitude: 76.3084, crime_count: 18, risk: "MEDIUM" },
        { area: "Kaloor", latitude: 9.9946, longitude: 76.2916, crime_count: 11, risk: "LOW" },
        { area: "Fort Kochi", latitude: 9.9653, longitude: 76.2425, crime_count: 5, risk: "LOWEST" },
        { area: "Vyttila", latitude: 9.9672, longitude: 76.3204, crime_count: 22, risk: "HIGH" },
        { area: "Palarivattom", latitude: 10.0003, longitude: 76.3047, crime_count: 14, risk: "MEDIUM" }
    ];

    const hotspotByArea = hotspots.reduce((acc, h) => {
        acc[h.area.toLowerCase()] = h;
        return acc;
    }, {});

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
    });

    const searchInput = document.querySelector(".search-bar");
    const searchButton = document.querySelector(".search-section button");
    const searchSection = document.querySelector(".search-section");
    let searchMarker = null;

    const searchMessage = document.createElement("p");
    searchMessage.style.marginTop = "0.6rem";
    searchMessage.style.fontSize = "0.95rem";
    searchMessage.style.fontWeight = "600";
    searchSection?.appendChild(searchMessage);

    function setSearchMessage(message, type = "info") {
        searchMessage.textContent = message;
        if (type === "error") searchMessage.style.color = "#c62828";
        else if (type === "success") searchMessage.style.color = "#2e7d32";
        else searchMessage.style.color = "#333";
    }

    function clearSearchMarker() {
        if (searchMarker) {
            map.removeLayer(searchMarker);
            searchMarker = null;
        }
    }

    function popupContentForSearch(areaName, hotspot) {
        if (hotspot) {
            return `
                <b>Area:</b> ${areaName}<br>
                <b>Crime Count:</b> ${hotspot.crime_count}<br>
                <b>Risk:</b> ${hotspot.risk}
            `;
        }
        return `
            <b>Area:</b> ${areaName}<br>
            <b>Data:</b> Data not available
        `;
    }

    async function searchArea() {
        if (!searchInput) return;

        const query = searchInput.value.trim();
        if (!query) {
            setSearchMessage("Please enter an area name.", "error");
            return;
        }

        setSearchMessage("");

        const searchUrl = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&limit=5&addressdetails=1`;

        try {
            const response = await fetch(searchUrl, {
                headers: { Accept: "application/json" }
            });

            if (!response.ok) throw new Error("Search request failed");

            const results = await response.json();
            if (!Array.isArray(results) || results.length === 0) {
                clearSearchMarker();
                setSearchMessage("Location not found.", "error");
                return;
            }

            const indianResult = results.find((r) => r?.address?.country_code === "in");

            if (!indianResult) {
                clearSearchMarker();
                const shownPlace = results[0]?.display_name?.split(",")[0]?.trim() || query;
                setSearchMessage(`"${shownPlace}" is outside India. Only Indian locations are allowed.`, "error");
                return;
            }

            const latitude = Number.parseFloat(indianResult.lat);
            const longitude = Number.parseFloat(indianResult.lon);
            if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) {
                clearSearchMarker();
                setSearchMessage("Unable to locate this place on the map.", "error");
                return;
            }

            if (!indiaBounds.contains([latitude, longitude])) {
                clearSearchMarker();
                setSearchMessage("Location is outside India bounds.", "error");
                return;
            }

            const areaName = indianResult.display_name?.split(",")[0]?.trim() || query;
            const matchedHotspot =
                hotspotByArea[query.toLowerCase()] ||
                hotspotByArea[areaName.toLowerCase()] ||
                null;

            clearSearchMarker();

            map.flyTo([latitude, longitude], 15, {
                animate: true,
                duration: 1.2
            });

            searchMarker = L.marker([latitude, longitude]).addTo(map);
            searchMarker
                .bindPopup(popupContentForSearch(areaName, matchedHotspot), { autoPan: false })
                .openPopup();

            map.once("moveend", () => {
                map.panTo([latitude, longitude], { animate: false });
            });

            setSearchMessage(`Showing result for: ${areaName}`, "success");
        } catch (error) {
            console.error("Error searching area:", error);
            clearSearchMarker();
            setSearchMessage("Could not search location right now. Please try again.", "error");
        }
    }

    if (searchButton) searchButton.addEventListener("click", searchArea);

    if (searchInput) {
        searchInput.addEventListener("keydown", (event) => {
            if (event.key === "Enter") {
                event.preventDefault();
                searchArea();
            }
        });
    }
});