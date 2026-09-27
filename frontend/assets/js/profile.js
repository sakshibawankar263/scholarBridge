document.addEventListener("DOMContentLoaded", () => {
    const editBtn = document.getElementById("editProfileBtn");
    const saveBtn = document.getElementById("saveProfileBtn");
    const cancelBtn = document.getElementById("cancelProfileBtn");

    if (!editBtn || !saveBtn || !cancelBtn) {
        console.error("Profile action buttons not found.");
        return;
    }

    const fields = document.querySelectorAll(
        ".profile-main input, .profile-main textarea, .profile-main select"
    );

    let originalValues = {};

        // Fetch student profile from backend
    async function loadStudentProfile() {
        const token = localStorage.getItem("token");

        if (!token) {
            console.error("Login token not found.");
            alert("Please login first.");
            return;
        }

        try {
            const response = await fetch(
                "http://localhost:5000/api/student/profile",
                {
                    method: "GET",
                    headers: {
                        "Authorization": `Bearer ${token}`
                    }
                }
            );

            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error(
                    result.message || "Failed to load student profile."
                );
            }

            const profile = result.data;

            // Fill profile fields using their name attributes
            fields.forEach(field => {
                if (field.name && profile[field.name] !== undefined) {
                    field.value = profile[field.name] ?? "";
                }
            });

            // Store loaded values for cancel operation
            storeOriginalValues();

            console.log("Student profile loaded successfully.");

        } catch (error) {
            console.error("Profile loading error:", error);
            alert("Unable to load student profile.");
        }
    }


    // Store current field values
    function storeOriginalValues() {
        originalValues = {};

        fields.forEach(field => {
            originalValues[field.id] = field.value;
        });
    }

    

    // Enable editing
    function enableEditing() {
        fields.forEach(field => {
            if (field.tagName === "SELECT") {
                field.disabled = false;
            } else {
                field.readOnly = false;
            }
        });

        editBtn.hidden = true;
        saveBtn.hidden = false;
        cancelBtn.hidden = false;
    }

    // Disable editing
    function disableEditing() {
        fields.forEach(field => {
            if (field.tagName === "SELECT") {
                field.disabled = true;
            } else {
                field.readOnly = true;
            }
        });

        editBtn.hidden = false;
        saveBtn.hidden = true;
        cancelBtn.hidden = true;
    }

    // Restore previous values
    function restoreOriginalValues() {
        fields.forEach(field => {
            if (Object.prototype.hasOwnProperty.call(originalValues, field.id)) {
                field.value = originalValues[field.id];
            }
        });
    }

    // Edit button
    editBtn.addEventListener("click", () => {
        storeOriginalValues();
        enableEditing();
    });

    // Cancel button
    cancelBtn.addEventListener("click", () => {
        restoreOriginalValues();
        disableEditing();
    });

    // Save button
    saveBtn.addEventListener("click", () => {
        const profileData = {};

        fields.forEach(field => {
            if (field.name) {
                profileData[field.name] = field.value.trim();
            }
        });

        console.log("Profile data:", profileData);

        alert("Profile changes are ready to be saved.");

        disableEditing();
    });

        // Load profile data and keep fields locked
    loadStudentProfile();
    disableEditing();
});

const profile = result.data;

// Update profile header with logged-in student's name
const profileHeaderName = document.getElementById("profileHeaderName");
const profileHeaderAvatar = document.getElementById("profileHeaderAvatar");

if (profileHeaderName && profile.full_name) {
    profileHeaderName.textContent = profile.full_name;
}

if (profileHeaderAvatar && profile.full_name) {
    profileHeaderAvatar.textContent =
        profile.full_name.charAt(0).toUpperCase();
}

// Fill profile fields using their name attributes
fields.forEach(field => {
    if (field.name && profile[field.name] !== undefined) {
        field.value = profile[field.name] ?? "";
    }
});