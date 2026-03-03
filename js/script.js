const USERS_KEY = "crime_users";
const SESSION_KEY = "crime_session";
const CRIMES_KEY = "crime_records";

const POLICE_ACCOUNT = {
    username: "police",
    password: "police123"
};

function normalizeText(value) {
    return String(value || "").trim().toLowerCase();
}

function getCrimeStore() {
    if (
        window.MapCrimeStore &&
        typeof window.MapCrimeStore.getCrimes === "function" &&
        typeof window.MapCrimeStore.saveCrimes === "function" &&
        typeof window.MapCrimeStore.ensureStorageDefaults === "function"
    ) {
        return window.MapCrimeStore;
    }

    return {
        CRIMES_KEY,
        ensureStorageDefaults: () => { },
        getCrimes: () => {
            try {
                return JSON.parse(localStorage.getItem(CRIMES_KEY) || "[]");
            } catch {
                return [];
            }
        },
        saveCrimes: (crimes) => {
            localStorage.setItem(CRIMES_KEY, JSON.stringify(crimes));
        }
    };
}

function ensureStorageDefaults() {
    if (!localStorage.getItem(USERS_KEY)) {
        localStorage.setItem(USERS_KEY, JSON.stringify([]));
    }

    getCrimeStore().ensureStorageDefaults();
}

function getUsers() {
    try {
        return JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
    } catch {
        return [];
    }
}

function saveUsers(users) {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function getCrimes() {
    return getCrimeStore().getCrimes();
}

function saveCrimes(crimes) {
    getCrimeStore().saveCrimes(crimes);
}

window.CrimeDataStore = {
    getCrimes,
    saveCrimes,
    ensureStorageDefaults,
    CRIMES_KEY
};

function getSession() {
    try {
        return JSON.parse(localStorage.getItem(SESSION_KEY) || "null");
    } catch {
        return null;
    }
}

function setSession(session) {
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
}

function clearSession() {
    localStorage.removeItem(SESSION_KEY);
}

function requireRole(role) {
    const session = getSession();
    if (!session || session.role !== role) {
        window.location.href = "login.html";
    }
}

function bindLogoutLinks() {
    document.querySelectorAll("[data-action='logout']").forEach((link) => {
        link.addEventListener("click", (event) => {
            event.preventDefault();
            clearSession();
            window.location.href = "login.html";
        });
    });
}

function registerUser() {
    const registerForm = document.getElementById("registerForm");
    if (!registerForm) return;

    registerForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const formData = new FormData(registerForm);
        const username = String(formData.get("username") || "").trim();
        const password = String(formData.get("password") || "").trim();
        const phone = String(formData.get("phone") || "").trim();

        if (!username || !password || !phone) {
            alert("Please fill all required fields.");
            return;
        }

        const users = getUsers();
        const existing = users.some((user) => normalizeText(user.username) === normalizeText(username));
        if (existing) {
            alert("Username already exists. Please choose another one.");
            return;
        }

        users.push({ username, password, phone, role: "user" });
        saveUsers(users);

        alert("Registration successful. Please login.");
        window.location.href = "login.html";
    });
}

function loginUser() {
    const loginForm = document.getElementById("loginForm");
    if (!loginForm) return;

    loginForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const formData = new FormData(loginForm);
        const username = String(formData.get("username") || "").trim();
        const password = String(formData.get("password") || "").trim();
        const role = String(formData.get("role") || "user").trim();

        if (role === "police") {
            const isPolice =
                normalizeText(username) === normalizeText(POLICE_ACCOUNT.username) &&
                password === POLICE_ACCOUNT.password;

            if (!isPolice) {
                alert("Invalid police credentials.");
                return;
            }

            setSession({ username: POLICE_ACCOUNT.username, role: "police" });
            window.location.href = "police-dashboard.html";
            return;
        }

        const users = getUsers();
        const matchedUser = users.find(
            (user) =>
                normalizeText(user.username) === normalizeText(username) &&
                user.password === password
        );

        if (!matchedUser) {
            alert("Invalid user credentials. Please register first.");
            return;
        }

        setSession({ username: matchedUser.username, role: "user" });
        window.location.href = "user-dashboard.html";
    });
}

function getStatusClass(status) {
    if (status === "REPORTED") return "status-reported";
    if (status === "INVESTIGATION") return "status-investigation";
    if (status === "CLOSED") return "status-closed";
    return "";
}

function renderUserCases(cases) {
    const tbody = document.getElementById("resultsBody");
    if (!tbody) return;

    tbody.innerHTML = "";

    if (cases.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="6">No records found</td>
            </tr>
        `;
        return;
    }

    cases.forEach((crime) => {
        tbody.innerHTML += `
            <tr>
                <td>${crime.fir_no}</td>
                <td>${crime.crime_type}</td>
                <td>${crime.area_name}</td>
                <td>${crime.description}</td>
                <td>${crime.crime_date}</td>
                <td class="${getStatusClass(crime.status)}">${crime.status}</td>
            </tr>
        `;
    });
}

function bindUserCaseFilters() {
    const filterForm = document.getElementById("userCaseFilterForm");
    if (!filterForm) return;

    const applyFilters = () => {
        const formData = new FormData(filterForm);
        const fir = normalizeText(formData.get("fir_no"));
        const location = normalizeText(formData.get("location"));
        const date = String(formData.get("crime_date") || "").trim();
        const type = normalizeText(formData.get("crime_type"));
        const status = normalizeText(formData.get("status"));

        const filtered = getCrimes().filter((crime) => {
            if (fir && !normalizeText(crime.fir_no).includes(fir)) return false;
            if (location && !normalizeText(crime.area_name).includes(location)) return false;
            if (date && String(crime.crime_date || "") !== date) return false;
            if (type && !normalizeText(crime.crime_type).includes(type)) return false;
            if (status && normalizeText(crime.status) !== status) return false;
            return true;
        });

        renderUserCases(filtered);
    };

    filterForm.addEventListener("submit", (event) => {
        event.preventDefault();
        applyFilters();
    });

    filterForm.addEventListener("reset", () => {
        window.setTimeout(() => renderUserCases(getCrimes()), 0);
    });

    renderUserCases(getCrimes());
}

function registerCrimeFromPolice() {
    const firForm = document.getElementById("firForm");
    if (!firForm) return;

    firForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const formData = new FormData(firForm);
        const firNo = String(formData.get("fir_no") || "").trim();
        const crimeType = String(formData.get("crime_type") || "").trim();
        const areaName = String(formData.get("area_name") || "").trim();
        const description = String(formData.get("description") || "").trim();
        const crimeDate = String(formData.get("crime_date") || "").trim();
        const status = String(formData.get("status") || "").trim();

        if (!firNo || !crimeType || !areaName || !description || !crimeDate || !status) {
            alert("Please fill all FIR details.");
            return;
        }

        const existingCases = getCrimes();
        const duplicateFir = existingCases.some((crime) => normalizeText(crime.fir_no) === normalizeText(firNo));
        if (duplicateFir) {
            alert("FIR number already exists.");
            return;
        }

        const nextIdNumber = existingCases.length + 1;
        const newCrime = {
            crime_id: `C${String(nextIdNumber).padStart(3, "0")}`,
            fir_no: firNo,
            crime_type: crimeType,
            area_name: areaName,
            description,
            status,
            crime_date: crimeDate,
            created_at: new Date().toLocaleString()
        };

        existingCases.unshift(newCrime);
        saveCrimes(existingCases);

        alert("New crime registered successfully.");
        firForm.reset();
    });
}

document.addEventListener("DOMContentLoaded", () => {
    ensureStorageDefaults();
    bindLogoutLinks();
    registerUser();
    loginUser();

    if (document.body.dataset.page === "user-dashboard") {
        requireRole("user");
        bindUserCaseFilters();
    }

    if (document.body.dataset.page === "police-dashboard") {
        requireRole("police");
        registerCrimeFromPolice();
    }
});
