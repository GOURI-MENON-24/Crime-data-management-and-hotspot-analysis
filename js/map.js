const MAP_CRIMES_KEY = "crime_records";

const MAP_DEFAULT_CRIME_DATA = [
    { crime_id: "C001", fir_no: "FIR1001", crime_type: "Theft", area_name: "Kakkanad", description: "Mobile theft near bus stop", status: "REPORTED", crime_date: "2026-01-05", created_at: "2026-01-05 10:10", latitude: 10.0159, longitude: 76.3419 },
    { crime_id: "C002", fir_no: "FIR1002", crime_type: "Assault", area_name: "Kakkanad", description: "Local assault case", status: "INVESTIGATION", crime_date: "2026-01-09", created_at: "2026-01-09 11:10", latitude: 10.0162, longitude: 76.3425 },
    { crime_id: "C003", fir_no: "FIR1003", crime_type: "Burglary", area_name: "Kakkanad", description: "Burglary report", status: "REPORTED", crime_date: "2026-01-14", created_at: "2026-01-14 09:00", latitude: 10.0148, longitude: 76.3402 },
    { crime_id: "C004", fir_no: "FIR1004", crime_type: "Fraud", area_name: "Kakkanad", description: "Fraud complaint", status: "INVESTIGATION", crime_date: "2026-02-02", created_at: "2026-02-02 10:20", latitude: 10.017, longitude: 76.3431 },
    { crime_id: "C005", fir_no: "FIR1005", crime_type: "Robbery", area_name: "Edappally", description: "Robbery case", status: "REPORTED", crime_date: "2026-01-03", created_at: "2026-01-03 08:15", latitude: 10.0261, longitude: 76.3084 },
    { crime_id: "C006", fir_no: "FIR1006", crime_type: "Theft", area_name: "Edappally", description: "Theft near junction", status: "CLOSED", crime_date: "2026-01-11", created_at: "2026-01-11 13:50", latitude: 10.0256, longitude: 76.3072 },
    { crime_id: "C007", fir_no: "FIR1007", crime_type: "Vehicle Theft", area_name: "Edappally", description: "Vehicle theft", status: "INVESTIGATION", crime_date: "2026-02-01", created_at: "2026-02-01 15:30", latitude: 10.027, longitude: 76.3091 },
    { crime_id: "C008", fir_no: "FIR1008", crime_type: "Snatching", area_name: "Kaloor", description: "Snatching complaint", status: "REPORTED", crime_date: "2026-01-08", created_at: "2026-01-08 07:20", latitude: 9.9946, longitude: 76.2916 },
    { crime_id: "C009", fir_no: "FIR1009", crime_type: "Theft", area_name: "Kaloor", description: "Street theft", status: "REPORTED", crime_date: "2026-01-18", created_at: "2026-01-18 18:10", latitude: 9.9951, longitude: 76.2921 },
    { crime_id: "C010", fir_no: "FIR1010", crime_type: "Assault", area_name: "Kaloor", description: "Assault incident", status: "INVESTIGATION", crime_date: "2026-02-10", created_at: "2026-02-10 20:45", latitude: 9.9939, longitude: 76.2907 },
    { crime_id: "C011", fir_no: "FIR1011", crime_type: "Theft", area_name: "Fort Kochi", description: "Tourist theft complaint", status: "REPORTED", crime_date: "2026-01-15", created_at: "2026-01-15 12:00", latitude: 9.9653, longitude: 76.2425 },
    { crime_id: "C012", fir_no: "FIR1012", crime_type: "Burglary", area_name: "Fort Kochi", description: "Burglary case", status: "CLOSED", crime_date: "2026-02-05", created_at: "2026-02-05 06:35", latitude: 9.966, longitude: 76.2432 },
    { crime_id: "C013", fir_no: "FIR1013", crime_type: "Fraud", area_name: "Vyttila", description: "Digital fraud complaint", status: "INVESTIGATION", crime_date: "2026-01-06", created_at: "2026-01-06 11:40", latitude: 9.9672, longitude: 76.3204 },
    { crime_id: "C014", fir_no: "FIR1014", crime_type: "Theft", area_name: "Vyttila", description: "Bike theft", status: "REPORTED", crime_date: "2026-01-16", created_at: "2026-01-16 09:30", latitude: 9.968, longitude: 76.321 },
    { crime_id: "C015", fir_no: "FIR1015", crime_type: "Assault", area_name: "Vyttila", description: "Public assault", status: "CLOSED", crime_date: "2026-01-21", created_at: "2026-01-21 17:10", latitude: 9.9665, longitude: 76.3198 },
    { crime_id: "C016", fir_no: "FIR1016", crime_type: "Robbery", area_name: "Vyttila", description: "Robbery attempt", status: "INVESTIGATION", crime_date: "2026-01-27", created_at: "2026-01-27 22:20", latitude: 9.9678, longitude: 76.3209 },
    { crime_id: "C017", fir_no: "FIR1017", crime_type: "Theft", area_name: "Palarivattom", description: "Jewellery theft", status: "REPORTED", crime_date: "2026-01-07", created_at: "2026-01-07 10:00", latitude: 10.0003, longitude: 76.3047 },
    { crime_id: "C018", fir_no: "FIR1018", crime_type: "Burglary", area_name: "Palarivattom", description: "House break-in", status: "INVESTIGATION", crime_date: "2026-01-25", created_at: "2026-01-25 03:10", latitude: 10.001, longitude: 76.3056 },
    { crime_id: "C019", fir_no: "FIR1019", crime_type: "Assault", area_name: "Palarivattom", description: "Assault case", status: "CLOSED", crime_date: "2026-02-04", created_at: "2026-02-04 14:00", latitude: 9.9997, longitude: 76.3039 }
];

function mapEnsureStorageDefaults() {
    if (!localStorage.getItem(MAP_CRIMES_KEY)) {
        localStorage.setItem(MAP_CRIMES_KEY, JSON.stringify(MAP_DEFAULT_CRIME_DATA));
    }
}

function mapGetCrimes() {
    try {
        return JSON.parse(localStorage.getItem(MAP_CRIMES_KEY) || "[]");
    } catch {
        return [];
    }
}

function mapSaveCrimes(crimes) {
    localStorage.setItem(MAP_CRIMES_KEY, JSON.stringify(crimes));
}

window.MapCrimeStore = {
    CRIMES_KEY: MAP_CRIMES_KEY,
    DEFAULT_CRIME_DATA: MAP_DEFAULT_CRIME_DATA,
    ensureStorageDefaults: mapEnsureStorageDefaults,
    getCrimes: mapGetCrimes,
    saveCrimes: mapSaveCrimes
};

document.addEventListener("DOMContentLoaded", () => {
    const mapEl = document.getElementById("map");
    if (!mapEl || typeof L === "undefined") return;

    function normalizeArea(value) {
        return String(value || "").toLowerCase().replace(/\s+/g, "").trim();
    }

    function riskFromCount(count) {
        if (count >= 5) return "HIGH";
        if (count >= 4) return "MEDIUM";
        if (count >= 3) return "LOW";
        return "LOWEST";
    }

    function getHeatWeight(risk) {
        switch (risk) {
            case "HIGH": return 1.0;
            case "MEDIUM": return 0.72;
            case "LOW": return 0.48;
            case "LOWEST": return 0.28;
            default: return 0.4;
        }
    }

    function buildHotspotsFromRecords(records) {
        const grouped = {};

        for (const rec of records) {
            const key = normalizeArea(rec.area_name);
            if (!key) continue;

            if (!grouped[key]) {
                grouped[key] = {
                    area: rec.area_name,
                    latitudeTotal: 0,
                    longitudeTotal: 0,
                    pointCount: 0,
                    crime_count: 0
                };
            }

            grouped[key].crime_count += 1;

            const lat = Number.parseFloat(rec.latitude);
            const lon = Number.parseFloat(rec.longitude);
            if (Number.isFinite(lat) && Number.isFinite(lon)) {
                grouped[key].latitudeTotal += lat;
                grouped[key].longitudeTotal += lon;
                grouped[key].pointCount += 1;
            }
        }

        return Object.values(grouped)
            .filter((g) => g.pointCount > 0)
            .map((g) => ({
                area: g.area,
                latitude: g.latitudeTotal / g.pointCount,
                longitude: g.longitudeTotal / g.pointCount,
                crime_count: g.crime_count,
                risk: riskFromCount(g.crime_count)
            }));
    }

    function hasCoordinateData(records) {
        return records.some((rec) => Number.isFinite(Number.parseFloat(rec.latitude)) && Number.isFinite(Number.parseFloat(rec.longitude)));
    }

    window.MapCrimeStore.ensureStorageDefaults();
    const crimes = window.MapCrimeStore.getCrimes();
    const crimeList = Array.isArray(crimes) ? crimes : [];
    const hotspotSource = hasCoordinateData(crimeList) ? crimeList : MAP_DEFAULT_CRIME_DATA;
    const hotspots = buildHotspotsFromRecords(hotspotSource);

    const hotspotByArea = hotspots.reduce((acc, hotspot) => {
        acc[normalizeArea(hotspot.area)] = hotspot;
        return acc;
    }, {});

    const markerByArea = {};
    const indiaBounds = L.latLngBounds([6.0, 68.0], [37.6, 97.5]);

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

    const heatPoints = hotspots.map((hotspot) => [hotspot.latitude, hotspot.longitude, getHeatWeight(hotspot.risk)]);
    if (typeof L.heatLayer === "function" && heatPoints.length > 0) {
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

    hotspots.forEach((hotspot) => {
        const key = normalizeArea(hotspot.area);
        const marker = L.circleMarker([hotspot.latitude, hotspot.longitude], baseMarkerStyle)
            .bindPopup(`
                <b>Area:</b> ${hotspot.area}<br>
                <b>Crime Count:</b> ${hotspot.crime_count}<br>
                <b>Risk:</b> ${hotspot.risk}
            `)
            .addTo(map);

        marker.on("mouseover", () => marker.setStyle(hoverMarkerStyle));
        marker.on("mouseout", () => marker.setStyle(baseMarkerStyle));
        marker.on("popupclose", () => marker.setStyle(baseMarkerStyle));

        markerByArea[key] = marker;
    });

    const searchForm = document.getElementById("areaSearchForm");
    const searchInput = document.getElementById("areaSearchInput") || document.querySelector(".search-bar");
    const searchButton = document.getElementById("areaSearchBtn") || document.querySelector(".search-section button");
    let searchMessage = document.getElementById("areaSearchMsg");

    if (!searchMessage && searchForm?.parentElement) {
        searchMessage = document.createElement("p");
        searchMessage.className = "search-msg";
        searchForm.parentElement.appendChild(searchMessage);
    }

    function setSearchMessage(message, type = "info") {
        if (!searchMessage) return;
        searchMessage.textContent = message;
        if (type === "error") searchMessage.style.color = "#c62828";
        else if (type === "success") searchMessage.style.color = "#2e7d32";
        else searchMessage.style.color = "#333";
    }

    let searchMarker = null;
    const geoCache = new Map();
    let activeGeocodeController = null;

    function clearSearchMarker() {
        if (searchMarker) {
            map.removeLayer(searchMarker);
            searchMarker = null;
        }
    }

    function findLocalHotspot(query) {
        const q = normalizeArea(query);
        if (!q) return null;

        if (hotspotByArea[q]) return hotspotByArea[q];

        const areaKeys = Object.keys(hotspotByArea);
        for (const key of areaKeys) {
            if (key.includes(q) || q.includes(key)) {
                return hotspotByArea[key];
            }
        }

        return null;
    }

    async function geocodeInIndia(query) {
        const cacheKey = normalizeArea(query);
        if (geoCache.has(cacheKey)) {
            return geoCache.get(cacheKey);
        }

        if (activeGeocodeController) {
            activeGeocodeController.abort();
        }

        activeGeocodeController = new AbortController();

        const params = new URLSearchParams({
            format: "json",
            addressdetails: "1",
            limit: "1",
            countrycodes: "in",
            bounded: "1",
            viewbox: "68.0,37.6,97.5,6.0",
            q: `${query}, India`
        });

        const response = await fetch(`https://nominatim.openstreetmap.org/search?${params.toString()}`, {
            signal: activeGeocodeController.signal,
            headers: { Accept: "application/json" }
        });

        if (!response.ok) {
            throw new Error("Search request failed");
        }

        const data = await response.json();
        const firstResult = Array.isArray(data) && data.length ? data[0] : null;
        if (!firstResult) {
            geoCache.set(cacheKey, null);
            return null;
        }

        const result = {
            latitude: Number.parseFloat(firstResult.lat),
            longitude: Number.parseFloat(firstResult.lon),
            areaName: firstResult.display_name?.split(",")[0]?.trim() || query,
            countryCode: String(firstResult?.address?.country_code || "").toLowerCase()
        };

        geoCache.set(cacheKey, result);
        return result;
    }

    async function runSearch() {
        if (!searchInput) return;

        const query = searchInput.value.trim();
        if (!query) {
            setSearchMessage("Please enter an area name.", "error");
            return;
        }

        clearSearchMarker();
        setSearchMessage("");

        const localHotspot = findLocalHotspot(query);
        if (localHotspot) {
            const marker = markerByArea[normalizeArea(localHotspot.area)];
            map.flyTo([localHotspot.latitude, localHotspot.longitude], 14, { animate: true, duration: 0.7 });
            if (marker) {
                marker.setStyle(hoverMarkerStyle);
                marker.openPopup();
            }
            setSearchMessage(`Showing hotspot data for: ${localHotspot.area}`, "success");
            return;
        }

        try {
            const place = await geocodeInIndia(query);
            if (!place) {
                setSearchMessage("Location not found.", "error");
                return;
            }

            if (place.countryCode !== "in") {
                setSearchMessage("Only Indian locations are allowed.", "error");
                return;
            }

            if (!Number.isFinite(place.latitude) || !Number.isFinite(place.longitude) || !indiaBounds.contains([place.latitude, place.longitude])) {
                setSearchMessage("Location is outside India bounds.", "error");
                return;
            }

            map.flyTo([place.latitude, place.longitude], 14, { animate: true, duration: 0.9 });

            searchMarker = L.marker([place.latitude, place.longitude]).addTo(map);
            searchMarker
                .bindPopup(`
                    <b>Area:</b> ${place.areaName}<br>
                    <b>Data:</b> Data not available
                `)
                .openPopup();

            setSearchMessage(`Showing location for: ${place.areaName} (Data not available)`, "info");
        } catch (error) {
            if (error.name === "AbortError") return;
            console.error("Error searching area:", error);
            setSearchMessage("Could not search location right now. Please try again.", "error");
        }
    }

    if (searchForm) {
        searchForm.addEventListener("submit", (event) => {
            event.preventDefault();
            runSearch();
        });
    } else if (searchButton) {
        searchButton.addEventListener("click", (event) => {
            event.preventDefault();
            runSearch();
        });
    }

    if (searchInput) {
        searchInput.addEventListener("keydown", (event) => {
            if (event.key === "Enter") {
                event.preventDefault();
                runSearch();
            }
        });
    }
});
