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

    // =========================================================
    // LOAD STUDENT PROFILE
    // =========================================================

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

            // =====================================================
            // UPDATE HEADER NAME
            // =====================================================

            const profileHeaderName =
                document.getElementById("profileHeaderName");

            const profileHeaderAvatar =
                document.getElementById("profileHeaderAvatar");

            if (profile.full_name) {

                if (profileHeaderName) {
                    profileHeaderName.textContent = profile.full_name;
                }

                if (profileHeaderAvatar) {
                    profileHeaderAvatar.textContent =
                        profile.full_name.charAt(0).toUpperCase();
                }
            }


            // =====================================================
            // UPDATE PROFILE INTRO NAME
            // =====================================================

            const profileIntroName =
                document.getElementById("profileIntroName");

            const profileIntroAvatar =
                document.getElementById("profileIntroAvatar");

            if (profile.full_name) {

                if (profileIntroName) {
                    profileIntroName.textContent = profile.full_name;
                }

                if (profileIntroAvatar) {
                    profileIntroAvatar.textContent =
                        profile.full_name.charAt(0).toUpperCase();
                }
            }


            // =====================================================
            // FILL FORM FIELDS
            // =====================================================

            fields.forEach(field => {

                if (
                    field.name &&
                    profile[field.name] !== undefined
                ) {
                    field.value = profile[field.name] ?? "";
                }

            });


            // Store loaded values for Cancel
            storeOriginalValues();

            console.log(
                "Student profile loaded successfully:",
                profile
            );

        } catch (error) {

            console.error(
                "Profile loading error:",
                error
            );

            alert("Unable to load student profile.");
        }
    }


    // =========================================================
    // STORE ORIGINAL VALUES
    // =========================================================

    function storeOriginalValues() {

        originalValues = {};

        fields.forEach(field => {
            originalValues[field.id] = field.value;
        });
    }


    // =========================================================
    // ENABLE EDITING
    // =========================================================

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


    // =========================================================
    // DISABLE EDITING
    // =========================================================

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


    // =========================================================
    // RESTORE ORIGINAL VALUES
    // =========================================================

    function restoreOriginalValues() {

        fields.forEach(field => {

            if (
                Object.prototype.hasOwnProperty.call(
                    originalValues,
                    field.id
                )
            ) {
                field.value = originalValues[field.id];
            }

        });
    }


    // =========================================================
    // EDIT BUTTON
    // =========================================================

    editBtn.addEventListener("click", () => {

        storeOriginalValues();
        enableEditing();

    });


    // =========================================================
    // CANCEL BUTTON
    // =========================================================

    cancelBtn.addEventListener("click", () => {

        restoreOriginalValues();
        disableEditing();

    });


    // =========================================================
    // SAVE BUTTON
    // =========================================================

    saveBtn.addEventListener("click", () => {

        const profileData = {};

        fields.forEach(field => {

            if (field.name) {
                profileData[field.name] =
                    field.value.trim();
            }

        });

        console.log(
            "Profile data:",
            profileData
        );

        alert(
            "Profile changes are ready to be saved."
        );

        disableEditing();
    });


    // =========================================================
    // INITIAL PAGE LOAD
    // =========================================================

    disableEditing();
    loadStudentProfile();

});