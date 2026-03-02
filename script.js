document.getElementById("registerForm")?.addEventListener("submit", function (e) {
    e.preventDefault();
    alert("Registered successfully (demo)");
});

document.getElementById("loginForm")?.addEventListener("submit", function (e) {
    e.preventDefault();
    alert("Login successful (demo)");
});

function renderSearchResults(data) {
    const tbody = document.getElementById("resultsBody");
    tbody.innerHTML = "";

    if (data.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="5">No records found</td>
            </tr>
        `;
        return;
    }

    data.forEach(crime => {
        let statusClass = "";

        if (crime.status === "REPORTED") statusClass = "status-reported";
        if (crime.status === "INVESTIGATION") statusClass = "status-investigation";
        if (crime.status === "CLOSED") statusClass = "status-closed";

        tbody.innerHTML += `
            <tr>
                <td>${crime.fir}</td>
                <td>${crime.area}</td>
                <td>${crime.description}</td>
                <td>${crime.date}</td>
                <td class="${statusClass}">${crime.status}</td>
            </tr>
        `;
    });
}


function renderPoliceResults(data) {
    const tbody = document.getElementById("policeResultsBody");
    tbody.innerHTML = "";

    data.forEach(crime => {
        tbody.innerHTML += `
            <tr>
                <td>${crime.crime_id}</td>
                <td>${crime.fir_no}</td>
                <td>${crime.type_id}</td>
                <td>${crime.station_id}</td>
                <td>${crime.area_name}</td>
                <td>${crime.description}</td>
                <td>${crime.status}</td>
                <td>${crime.crime_date}</td>
                <td>${crime.created_at}</td>
            </tr>
        `;
    });
}



document.getElementById("firForm")?.addEventListener("submit", function(e) {
    e.preventDefault();

    const formData = new FormData(this);
    const crimeData = Object.fromEntries(formData.entries());

    console.log("FIR Data:", crimeData);

    alert("FIR Registered Successfully (Demo)");

    // Later:
    // Send to backend API
    // fetch('/api/create-fir', { method: 'POST', body: JSON.stringify(crimeData) })
});
