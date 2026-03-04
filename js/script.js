const API = "http://127.0.0.1:5000";

document.addEventListener("DOMContentLoaded", () => {

    // ---------------- REGISTER ----------------
    const registerForm = document.getElementById("registerForm");

    if (registerForm) {
        registerForm.addEventListener("submit", async (e) => {
            e.preventDefault();

            const formData = new FormData(registerForm);

            const response = await fetch(API + "/register", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    username: formData.get("username"),
                    password: formData.get("password")
                })
            });

            const data = await response.json();
            alert(data.message);

            if (response.ok) {
                window.location.href = "login.html";
            }
        });
    }


    // ---------------- LOGIN ----------------
    const loginForm = document.getElementById("loginForm");

    if (loginForm) {
        loginForm.addEventListener("submit", async (e) => {
            e.preventDefault();

            const formData = new FormData(loginForm);

            const response = await fetch(API + "/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    username: formData.get("username"),
                    password: formData.get("password")
                })
            });

            const data = await response.json();

            if (response.ok) {

                // store session
                localStorage.setItem("role", data.role);
                localStorage.setItem("station_id", data.station_id);

                if (data.role === "OFFICER") {
                    window.location.href = "police-dashboard.html";
                } else {
                    window.location.href = "user-dashboard.html";
                }

            } else {
                alert(data.message);
            }
        });
    }


    // ---------------- LOAD CRIMES ----------------
    async function loadCrimes() {

        const tableBody = document.getElementById("resultsBody");
        if (!tableBody) return;

        const response = await fetch(API + "/get_crimes");
        const crimes = await response.json();

        tableBody.innerHTML = "";

        if (crimes.length === 0) {
            tableBody.innerHTML = `
                <tr>
                    <td colspan="6">No crime records found</td>
                </tr>
            `;
            return;
        }

        crimes.forEach(crime => {

            tableBody.innerHTML += `
                <tr>
                    <td>${crime.fir_no}</td>
                    <td>${crime.crime_type}</td>
                    <td>${crime.area_name}</td>
                    <td>${crime.description}</td>
                    <td>${crime.crime_date}</td>
                    <td>${crime.status}</td>
                </tr>
            `;

        });

    }

    loadCrimes();

  // ---------------- AREA SEARCH ----------------
const areaSearchForm = document.getElementById("areaSearchForm");

if (areaSearchForm) {

    areaSearchForm.addEventListener("submit", async (e) => {

        e.preventDefault();

        const searchValue = document
            .getElementById("areaSearchInput")
            .value
            .trim()
            .toLowerCase();

        if (searchValue === "") {
            loadCrimes();
            return;
        }

        const response = await fetch(API + "/get_crimes");
        const crimes = await response.json();

        const filtered = crimes.filter(crime =>
            crime.area_name &&
            crime.area_name.toLowerCase().includes(searchValue)
        );

        const tableBody = document.getElementById("resultsBody");
        tableBody.innerHTML = "";

        if (filtered.length === 0) {
            tableBody.innerHTML = `
                <tr>
                    <td colspan="6">No crimes found for this area</td>
                </tr>
            `;
            return;
        }

        filtered.forEach(crime => {

            tableBody.innerHTML += `
                <tr>
                    <td>${crime.fir_no}</td>
                    <td>${crime.crime_type}</td>
                    <td>${crime.area_name}</td>
                    <td>${crime.description}</td>
                    <td>${crime.crime_date}</td>
                    <td>${crime.status}</td>
                </tr>
            `;

        });

    });

}
// ---------------- ADD CRIME ----------------
const firButton = document.getElementById("registerFIR");

if (firButton) {

    firButton.addEventListener("click", async () => {

        const firForm = document.getElementById("firForm");
        const formData = new FormData(firForm);

        const response = await fetch(API + "/add_crime", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                fir_no: formData.get("fir_no"),
                crime_type: formData.get("crime_type"),
                area_name: formData.get("area_name"),
                description: formData.get("description"),
                status: formData.get("status"),
                crime_date: formData.get("crime_date")
            })
        });

        const data = await response.json();
        alert(data.message);

        if (response.ok) {
            firForm.reset();
        }

    });
}

});