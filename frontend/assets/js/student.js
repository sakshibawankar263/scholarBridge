/* ============================================================
   SCHOLARBRIDGE
   STUDENT MODULE
   SCHOLARSHIPS PAGE JAVASCRIPT
   ============================================================ */

(function () {

    "use strict";


    /* ============================================================
       MOCK SCHOLARSHIP DATA
       ============================================================ */

    let scholarships = [];

    /* ============================================================
       STATE
       ============================================================ */

    const state = {
        searchTerm: "",
        activeCategory: "all",
        sort: "relevance",
        type: "all",
        location: "all",
        amount: "any",
        deadline: "any",
        fields: [],
        eligibleOnly: false
    };

    async function loadScholarships() {
    const token = localStorage.getItem("token");

    if (!token) {
        window.location.href = "../login.html";
        return;
    }

    try {
        const response = await fetch(
            "http://localhost:5000/api/student/scholarships",
            {
                method: "GET",
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        const result = await response.json();

        if (!response.ok || !result.success) {
            throw new Error(
                result.message || "Failed to load scholarships"
            );
        }

        console.log("Scholarships API:", result);

        scholarships = result.data.map((scholarship) => ({
            id: scholarship.scholarship_id,

            title: scholarship.scholarship_name,

            provider: scholarship.provider_name,

            description: scholarship.description || "",

            amount: Number(scholarship.amount || 0),

            deadline: scholarship.application_end_date,

            status: scholarship.status?.toLowerCase() || "open",

            category:
                scholarship.category_name?.toLowerCase() || "",

            type:
                scholarship.category_name?.toLowerCase().includes("government")
                    ? "government"
                    : scholarship.category_name?.toLowerCase().includes("need")
                        ? "need"
                        : "private",

            course:
                scholarship.eligible_course || "B.Tech",

            field:
                scholarship.eligible_course || "Engineering",

            location: "Maharashtra",

            eligible: true,

            eligibility:
                `Minimum percentage: ${
                    scholarship.minimum_percentage ?? "Not specified"
                }%. ` +
                `Maximum family income: ₹${
                    Number(
                        scholarship.maximum_family_income || 0
                    ).toLocaleString("en-IN")
                }. ` +
                `Category: ${
                    scholarship.eligible_category || "Any"
                }. ` +
                `Gender: ${
                    scholarship.eligible_gender || "Any"
                }. ` +
                `Age limit: ${
                    scholarship.age_limit || "Not specified"
                }`,

            featured: false
        }));

        console.log("Mapped scholarships:", scholarships);

        renderScholarships();

    } catch (error) {
        console.error(
            "Scholarships loading error:",
            error
        );
    }
}

    /* ============================================================
       FIXED DEMO DATE
       ============================================================ */

    const TODAY = new Date("2026-08-29T00:00:00");


    /* ============================================================
       DOM REFERENCES
       ============================================================ */

    const els = {

        searchInput:
            document.getElementById("scholarship-search"),

        clearSearchBtn:
            document.getElementById("clear-search-btn"),

        chipTrack:
            document.getElementById("chip-track"),

        resetFiltersBtn:
            document.getElementById("reset-filters-btn"),

        applyFiltersBtn:
            document.getElementById("apply-filters-btn"),

        eligibleOnlyInput:
            document.getElementById("eligible-only"),

        sortSelect:
            document.getElementById("sort-select"),

        resultsCount:
            document.getElementById("results-count"),

        scholarshipGrid:
            document.getElementById("scholarship-grid"),

        emptyState:
            document.getElementById("empty-state"),

        emptyClearBtn:
            document.getElementById("empty-clear-btn"),

        modalOverlay:
            document.getElementById("modal-overlay"),

        modalBody:
            document.getElementById("modal-body"),

        modalCloseBtn:
            document.getElementById("modal-close-btn"),

        toast:
            document.getElementById("toast"),

        documentUploadOverlay:
            document.getElementById("document-upload-overlay"),

        documentUploadForm:
            document.getElementById("document-upload-form"),

        documentUploadCloseBtn:
            document.getElementById("document-upload-close-btn"),

        documentUploadCancelBtn:
            document.getElementById("document-upload-cancel-btn"),

        selectedScholarshipName:
            document.getElementById("selected-scholarship-name"),

        documentUploadError:
            document.getElementById("document-upload-error"),

        logoutLink:
            document.getElementById("logout-link")

    };


    /* ============================================================
       CURRENCY
       ============================================================ */

    function formatCurrency(amount) {
        return "₹" + Number(amount).toLocaleString("en-IN");
    }


    /* ============================================================
       DATE
       ============================================================ */

    function formatDate(dateString) {

    const date = new Date(dateString);

    if (Number.isNaN(date.getTime())) {
        return "Date unavailable";
    }

    return date.toLocaleDateString(
        "en-IN",
        {
            day: "numeric",
            month: "long",
            year: "numeric"
        }
    );
}


    /* ============================================================
       DAYS UNTIL DEADLINE
       ============================================================ */

    function daysUntil(dateString) {

    const date = new Date(dateString);

    if (Number.isNaN(date.getTime())) {
        return 999999;
    }

    const difference =
        date.getTime() - TODAY.getTime();

    return Math.ceil(
        difference / (1000 * 60 * 60 * 24)
    );
}


    /* ============================================================
       DEADLINE STATE
       ============================================================ */

    function getDeadlineState(scholarship) {

        if (scholarship.status === "closed") {
            return "closed";
        }

        const days = daysUntil(scholarship.deadline);

        if (days < 0) {
            return "closed";
        }

        if (days <= 7) {
            return "soon";
        }

        return "normal";

    }


    /* ============================================================
       DEADLINE LABEL
       ============================================================ */

    function deadlineLabel(scholarship) {

        const deadlineState =
            getDeadlineState(scholarship);

        if (deadlineState === "closed") {
            return "Closed";
        }

        const days = daysUntil(scholarship.deadline);

        if (days === 0) {
            return "Closing today";
        }

        if (deadlineState === "soon") {
            return "Closing in " +
                days +
                " day" +
                (days === 1 ? "" : "s");
        }

        return formatDate(scholarship.deadline);

    }


    /* ============================================================
       BADGE CLASS
       ============================================================ */

    function badgeClass(scholarship) {

        if (scholarship.type === "government") {
            return "badge-government";
        }

        if (scholarship.type === "private") {
            return "badge-private";
        }

        if (scholarship.type === "need") {
            return "badge-need";
        }

        return "badge-merit";

    }


    /* ============================================================
       BADGE LABEL
       ============================================================ */

    function badgeLabel(scholarship) {

        if (scholarship.type === "government") {
            return "Government";
        }

        if (scholarship.type === "private") {
            return "Private";
        }

        if (scholarship.type === "need") {
            return "Need Based";
        }

        return "Merit Based";

    }


    /* ============================================================
       ESCAPE HTML
       ============================================================ */

    function escapeHtml(value) {

        const div = document.createElement("div");

        div.textContent = value == null ? "" : String(value);

        return div.innerHTML;

    }


    /* ============================================================
       SEARCH
       ============================================================ */

    function searchScholarships(list, searchTerm) {

        const query = searchTerm.trim().toLowerCase();

        if (!query) {
            return list;
        }

        return list.filter((scholarship) => {

            return (
                scholarship.title.toLowerCase().includes(query) ||
                scholarship.provider.toLowerCase().includes(query) ||
                scholarship.description.toLowerCase().includes(query) ||
                scholarship.field.toLowerCase().includes(query) ||
                scholarship.course.toLowerCase().includes(query) ||
                scholarship.location.toLowerCase().includes(query) ||
                scholarship.category.toLowerCase().includes(query)
            );

        });

    }


    /* ============================================================
       FILTER
       ============================================================ */

    function filterScholarships(list) {

        return list.filter((scholarship) => {

            if (state.activeCategory !== "all") {

                const matchesCategory =
                    scholarship.category === state.activeCategory ||
                    scholarship.type === state.activeCategory ||
                    scholarship.field.toLowerCase() ===
                    state.activeCategory.toLowerCase();

                if (!matchesCategory) {
                    return false;
                }

            }


            if (state.type !== "all") {

                if (state.type === "merit") {

                    if (scholarship.category !== "merit") {
                        return false;
                    }

                } else if (state.type === "need") {

                    if (scholarship.category !== "need") {
                        return false;
                    }

                } else if (scholarship.type !== state.type) {
                    return false;
                }

            }


            if (state.fields.length > 0) {

                if (!state.fields.includes(scholarship.field)) {
                    return false;
                }

            }


            if (state.location !== "all") {

                if (scholarship.location !== state.location) {
                    return false;
                }

            }


            if (state.amount === "below-25000") {

                if (scholarship.amount >= 25000) {
                    return false;
                }

            }


            if (state.amount === "25000-50000") {

                if (
                    scholarship.amount < 25000 ||
                    scholarship.amount > 50000
                ) {
                    return false;
                }

            }


            if (state.amount === "above-50000") {

                if (scholarship.amount <= 50000) {
                    return false;
                }

            }


            const deadlineState =
                getDeadlineState(scholarship);

            if (
                state.deadline === "closing-soon" &&
                deadlineState !== "soon"
            ) {
                return false;
            }

            if (
                state.deadline === "later" &&
                deadlineState !== "normal"
            ) {
                return false;
            }


            if (
                state.eligibleOnly &&
                !scholarship.eligible
            ) {
                return false;
            }

            return true;

        });

    }


    /* ============================================================
       SORT
       ============================================================ */

    function sortScholarships(list) {

        const sorted = list.slice();

        switch (state.sort) {

            case "deadline":

                sorted.sort((a, b) => {
                    return new Date(a.deadline) - new Date(b.deadline);
                });

                break;

            case "amount-high":

                sorted.sort((a, b) => b.amount - a.amount);

                break;

            case "amount-low":

                sorted.sort((a, b) => a.amount - b.amount);

                break;

            case "relevance":

            default:

                sorted.sort((a, b) => {

                    const scoreA =
                        (a.eligible ? 3 : 0) +
                        (a.status === "open" ? 1 : 0) +
                        (a.featured ? 1 : 0);

                    const scoreB =
                        (b.eligible ? 3 : 0) +
                        (b.status === "open" ? 1 : 0) +
                        (b.featured ? 1 : 0);

                    return scoreB - scoreA;

                });

                break;

        }

        return sorted;

    }


    /* ============================================================
       GET RESULTS
       ============================================================ */

    function getResults() {

        let results = scholarships.slice();

        results = searchScholarships(
            results,
            state.searchTerm
        );

        results = filterScholarships(results);

        results = sortScholarships(results);

        return results;

    }


    /* ============================================================
       CARD TEMPLATE
       ============================================================ */

    function scholarshipCardTemplate(scholarship) {

        const deadlineState =
            getDeadlineState(scholarship);

        const isClosed =
            deadlineState === "closed";

        const deadlineClass =
            deadlineState === "closed"
                ? "closed"
                : deadlineState === "soon"
                    ? "soon"
                    : "";

        const eligibilityClass =
            scholarship.eligible ? "eligible" : "check";

        const eligibilityText =
            scholarship.eligible
                ? "Likely eligible"
                : "Check requirements";

        return `

            <article
                class="scholarship-card ${isClosed ? "is-closed" : ""}"
                data-id="${escapeHtml(scholarship.id)}"
            >

                <div class="scholarship-card-top">

                    <span class="scholarship-badge ${badgeClass(scholarship)}">
                        ${badgeLabel(scholarship)}
                    </span>

                    <span class="scholarship-amount">
                        ${formatCurrency(scholarship.amount)}
                    </span>

                </div>

                <div>

                    <h3 class="scholarship-card-title">
                        ${escapeHtml(scholarship.title)}
                    </h3>

                    <p class="scholarship-card-provider">
                        ${escapeHtml(scholarship.provider)}
                    </p>

                </div>

                <p class="scholarship-card-description">
                    ${escapeHtml(scholarship.description)}
                </p>

            

                <div class="scholarship-card-bottom">

                    <div class="scholarship-card-info">

                        <span class="scholarship-deadline ${deadlineClass}">
                            <i class="fa-regular fa-calendar"></i>
                            ${deadlineLabel(scholarship)}
                        </span>

                        <span class="scholarship-eligibility ${eligibilityClass}">
                            ${eligibilityText}
                        </span>

                    </div>

                    <div class="scholarship-card-actions">

                        <button
                            type="button"
                            class="scholarship-btn scholarship-btn-secondary"
                            data-action="view"
                            data-id="${escapeHtml(scholarship.id)}"
                        >
                            View Details
                        </button>

                        <button
                            type="button"
                            class="scholarship-btn scholarship-btn-primary"
                            data-action="apply"
                            data-id="${escapeHtml(scholarship.id)}"
                            ${isClosed ? "disabled" : ""}
                        >
                            Apply
                        </button>

                    </div>

                </div>

            </article>

        `;

    }


    /* ============================================================
       RENDER SCHOLARSHIPS
       ============================================================ */

    function renderScholarships() {

        if (!els.scholarshipGrid) {
            return;
        }

        const results = getResults();

        if (els.resultsCount) {
            els.resultsCount.textContent =
                results.length +
                (
                    results.length === 1
                        ? " opportunity found"
                        : " opportunities found"
                );
        }

        if (results.length === 0) {

            els.scholarshipGrid.innerHTML = "";
            els.scholarshipGrid.hidden = true;

            if (els.emptyState) {
                els.emptyState.hidden = false;
            }

            return;

        }

        if (els.emptyState) {
            els.emptyState.hidden = true;
        }

        els.scholarshipGrid.hidden = false;

        els.scholarshipGrid.innerHTML =
            results.map(scholarshipCardTemplate).join("");

    }


    /* ============================================================
       SYNC SEARCH CLEAR BUTTON
       ============================================================ */

    function syncClearSearchButton() {

        if (!els.clearSearchBtn) {
            return;
        }

        const hasSearch =
            state.searchTerm.trim().length > 0;

        els.clearSearchBtn.classList.toggle(
            "is-hidden",
            !hasSearch
        );

    }


    /* ============================================================
       CATEGORY CHIP
       ============================================================ */

    function setActiveCategory(category) {

        state.activeCategory = category;

        if (!els.chipTrack) {
            return;
        }

        const chips =
            els.chipTrack.querySelectorAll(
                ".scholarship-chip"
            );

        chips.forEach((chip) => {

            chip.classList.toggle(
                "active",
                chip.dataset.category === category
            );

        });

    }


    /* ============================================================
       READ FILTERS
       ============================================================ */

    function readFilters() {

        const typeInput =
            document.querySelector('input[name="type"]:checked');

        const locationInput =
            document.querySelector('input[name="location"]:checked');

        const amountInput =
            document.querySelector('input[name="amount"]:checked');

        const deadlineInput =
            document.querySelector('input[name="deadline"]:checked');

        const fieldInputs =
            document.querySelectorAll('input[name="field"]:checked');

        state.type =
            typeInput ? typeInput.value : "all";

        state.location =
            locationInput ? locationInput.value : "all";

        state.amount =
            amountInput ? amountInput.value : "any";

        state.deadline =
            deadlineInput ? deadlineInput.value : "any";

        state.fields =
            Array.from(fieldInputs).map(
                (input) => input.value
            );

        state.eligibleOnly =
            els.eligibleOnlyInput
                ? Boolean(els.eligibleOnlyInput.checked)
                : false;

    }


    /* ============================================================
       RESET FILTERS
       ============================================================ */

    function resetFilters() {

        const radioInputs =
            document.querySelectorAll('input[type="radio"]');

        radioInputs.forEach((input) => {

            if (input.name === "type") {
                input.checked = input.value === "all";
            } else if (input.name === "location") {
                input.checked = input.value === "all";
            } else if (input.name === "amount") {
                input.checked = input.value === "any";
            } else if (input.name === "deadline") {
                input.checked = input.value === "any";
            }

        });

        const checkboxes =
            document.querySelectorAll('input[type="checkbox"]');

        checkboxes.forEach((checkbox) => {
            checkbox.checked = false;
        });

        state.searchTerm = "";
        state.activeCategory = "all";
        state.type = "all";
        state.location = "all";
        state.amount = "any";
        state.deadline = "any";
        state.fields = [];
        state.eligibleOnly = false;

        if (els.searchInput) {
            els.searchInput.value = "";
        }

        setActiveCategory("all");
        renderScholarships();
        syncClearSearchButton();

    }


    /* ============================================================
       MODAL STATE
       ============================================================ */

    let lastFocusedElement = null;
    let selectedScholarshipId = null;


    /* ============================================================
   SCHOLARSHIP DETAILS MODAL
   ============================================================ */

function openModal(id) {

    const scholarship =
        scholarships.find(
            (item) => String(item.id) === String(id)
        );

    if (
        !scholarship ||
        !els.modalOverlay ||
        !els.modalBody
    ) {
        return;
    }

    lastFocusedElement = document.activeElement;

    const eligibilityText =
        scholarship.eligible
            ? "Likely eligible"
            : "Check requirements";

    els.modalBody.innerHTML = `

        <h2 class="modal-title" id="modal-title">
            ${escapeHtml(scholarship.title)}
        </h2>

        <p class="modal-provider">
            ${escapeHtml(scholarship.provider)}
        </p>

        <div class="modal-stat-grid">

            <div class="modal-stat">
                <span class="modal-stat-label">
                    Amount
                </span>

                <span class="modal-stat-value">
                    ${formatCurrency(scholarship.amount)}
                </span>
            </div>

            <div class="modal-stat">
                <span class="modal-stat-label">
                    Deadline
                </span>

                <span class="modal-stat-value">
                    ${deadlineLabel(scholarship)}
                </span>
            </div>

        </div>

        <p class="modal-description">

            ${escapeHtml(scholarship.description)}

            <br><br>

            <strong>Eligibility:</strong>

            ${escapeHtml(scholarship.eligibility)}

        </p>

        <div class="modal-actions">

            <button
                type="button"
                class="scholarship-btn scholarship-btn-secondary"
                data-modal-close
            >
                Close
            </button>

        </div>

    `;

    els.modalOverlay.hidden = false;

    document.body.classList.add("no-scroll");

    if (els.modalCloseBtn) {
        els.modalCloseBtn.focus();
    }

}

    /* ============================================================
       DOCUMENT UPLOAD MODAL
       ============================================================ */

    function openDocumentUploadModal(id) {

    const scholarship =
        scholarships.find(
            (item) => String(item.id) === String(id)
        );

        if (
            !scholarship ||
            !els.documentUploadOverlay
        ) {
            return;
        }

        selectedScholarshipId = scholarship.id;

        if (els.selectedScholarshipName) {
            els.selectedScholarshipName.textContent =
                scholarship.title;
        }

        if (els.documentUploadForm) {
            els.documentUploadForm.reset();
        }

        if (els.documentUploadError) {
            els.documentUploadError.textContent = "";
            els.documentUploadError.hidden = true;
        }

        els.documentUploadOverlay.hidden = false;

        document.body.classList.add("no-scroll");

    }


    function closeDocumentUploadModal() {

        if (!els.documentUploadOverlay) {
            return;
        }

        els.documentUploadOverlay.hidden = true;

        document.body.classList.remove("no-scroll");

        if (els.documentUploadForm) {
            els.documentUploadForm.reset();
        }

        if (els.documentUploadError) {
            els.documentUploadError.textContent = "";
            els.documentUploadError.hidden = true;
        }

        selectedScholarshipId = null;

    }


    /* ============================================================
       CLOSE DETAILS MODAL
       ============================================================ */

    function closeModal() {

        if (els.modalOverlay) {
            els.modalOverlay.hidden = true;
        }

        if (els.modalBody) {
            els.modalBody.innerHTML = "";
        }

        document.body.classList.remove("no-scroll");

        if (lastFocusedElement) {
            lastFocusedElement.focus();
            lastFocusedElement = null;
        }

    }


    /* ============================================================
       TOAST
       ============================================================ */

    let toastTimer = null;

    function showToast(message) {

        if (!els.toast) {
            return;
        }

        els.toast.textContent = message;
        els.toast.hidden = false;

        requestAnimationFrame(() => {
            if (els.toast) {
                els.toast.classList.add("is-visible");
            }
        });

        clearTimeout(toastTimer);

        toastTimer = setTimeout(() => {

            if (els.toast) {
                els.toast.classList.remove("is-visible");
            }

            setTimeout(() => {

                if (els.toast) {
                    els.toast.hidden = true;
                }

            }, 180);

        }, 2400);

    }


    /* ============================================================
       EVENTS
       ============================================================ */

    function initEvents() {

        /* --------------------------------------------------------
           DOCUMENT UPLOAD MODAL CLOSE
        -------------------------------------------------------- */

        if (els.documentUploadCloseBtn) {
            els.documentUploadCloseBtn.addEventListener(
                "click",
                closeDocumentUploadModal
            );
        }

        if (els.documentUploadCancelBtn) {
            els.documentUploadCancelBtn.addEventListener(
                "click",
                closeDocumentUploadModal
            );
        }

        if (els.documentUploadOverlay) {
            els.documentUploadOverlay.addEventListener(
                "click",
                (event) => {

                    if (
                        event.target ===
                        els.documentUploadOverlay
                    ) {
                        closeDocumentUploadModal();
                    }

                }
            );
        }

                /* --------------------------------------------------------
           SUBMIT SCHOLARSHIP APPLICATION
        -------------------------------------------------------- */

        if (els.documentUploadForm) {
            els.documentUploadForm.addEventListener(
                "submit",
                async (event) => {

                    event.preventDefault();

                    const token = localStorage.getItem("token");

                    if (!token) {
                        window.location.href = "../login.html";
                        return;
                    }

                    if (!selectedScholarshipId) {
                        return;
                    }

                    const formData =
                        new FormData(els.documentUploadForm);

                    formData.append(
                        "scholarship_id",
                        selectedScholarshipId
                    );

                    try {

                        if (els.documentUploadError) {
                            els.documentUploadError.hidden = true;
                            els.documentUploadError.textContent = "";
                        }

                        const submitButton =
                            els.documentUploadForm.querySelector(
                                'button[type="submit"]'
                            );

                        if (submitButton) {
                            submitButton.disabled = true;
                            submitButton.textContent =
                                "Submitting...";
                        }

                        const response = await fetch(
                            "http://localhost:5000/api/student/applications",
                            {
                                method: "POST",

                                headers: {
                                    Authorization:
                                        `Bearer ${token}`
                                },

                                body: formData
                            }
                        );

                        const result =
                            await response.json();

                        if (!response.ok || !result.success) {
                            throw new Error(
                                result.message ||
                                "Failed to submit application"
                            );
                        }

                        console.log(
    "APPLICATION SUCCESS:",
    result
);

closeDocumentUploadModal();

showToast(
    "Application submitted successfully."
);

alert("Application submitted successfully!");

                       // setTimeout(() => {
                       //     window.location.href =
                       //         "my-applications.html";
                       // }, 1200);

                     } catch (error) {
    console.error("========== APPLICATION SUBMISSION ERROR ==========");
    console.error("Error object:", error);
    console.error("Error message:", error?.message);
    console.error("Error stack:", error?.stack);
    console.error("===================================================");

    alert(
        "Application submission failed:\n\n" +
        (error?.message || "Unknown error")
    );

    if (els.documentUploadError) {
        els.documentUploadError.textContent =
            error?.message ||
            "Failed to submit application";

        els.documentUploadError.hidden = false;
    }
} finally {

                        const submitButton =
                            els.documentUploadForm.querySelector(
                                'button[type="submit"]'
                            );

                        if (submitButton) {
                            submitButton.disabled = false;
                            submitButton.textContent =
                                "Submit Application";
                        }

                    }

                }
            );
        }

        /* --------------------------------------------------------
           SEARCH
        -------------------------------------------------------- */

        let searchTimer = null;

        if (els.searchInput) {
            els.searchInput.addEventListener(
                "input",
                (event) => {

                    clearTimeout(searchTimer);

                    searchTimer = setTimeout(() => {

                        state.searchTerm =
                            event.target.value;

                        renderScholarships();
                        syncClearSearchButton();

                    }, 150);

                }
            );
        }

        if (els.clearSearchBtn) {
            els.clearSearchBtn.addEventListener(
                "click",
                () => {

                    state.searchTerm = "";

                    if (els.searchInput) {
                        els.searchInput.value = "";
                        els.searchInput.focus();
                    }

                    renderScholarships();
                    syncClearSearchButton();

                }
            );
        }


        /* --------------------------------------------------------
           CATEGORY CHIPS
        -------------------------------------------------------- */

        if (els.chipTrack) {
            els.chipTrack.addEventListener(
                "click",
                (event) => {

                    const chip =
                        event.target.closest(".scholarship-chip");

                    if (!chip) {
                        return;
                    }

                    setActiveCategory(chip.dataset.category);
                    renderScholarships();

                }
            );
        }


        /* --------------------------------------------------------
           FILTER BUTTON
        -------------------------------------------------------- */

        if (els.applyFiltersBtn) {
            els.applyFiltersBtn.addEventListener(
                "click",
                () => {

                    readFilters();
                    renderScholarships();

                }
            );
        }


        /* --------------------------------------------------------
           RESET BUTTONS
        -------------------------------------------------------- */

        if (els.resetFiltersBtn) {
            els.resetFiltersBtn.addEventListener(
                "click",
                resetFilters
            );
        }

        if (els.emptyClearBtn) {
            els.emptyClearBtn.addEventListener(
                "click",
                resetFilters
            );
        }


        /* --------------------------------------------------------
           SORT
        -------------------------------------------------------- */

        if (els.sortSelect) {
            els.sortSelect.addEventListener(
                "change",
                (event) => {

                    state.sort = event.target.value;
                    renderScholarships();

                }
            );
        }


        /* --------------------------------------------------------
           CARD ACTIONS
        -------------------------------------------------------- */

        document.addEventListener(
            "click",
            (event) => {

                const actionButton =
                    event.target.closest("[data-action]");

                if (!actionButton) {
                    return;
                }

                const id =
                    actionButton.dataset.id;

                const action =
                    actionButton.dataset.action;

                if (action === "view") {
                    openModal(id);
                    return;
                }

                if (action === "apply") {

                    if (actionButton.disabled) {
                        return;
                    }

                    openDocumentUploadModal(id);
                    return;

                }

            }
        );


        /* --------------------------------------------------------
           DETAILS MODAL CLOSE
        -------------------------------------------------------- */

        
        if (els.modalOverlay) {
            els.modalOverlay.addEventListener(
                "click",
                (event) => {

                    if (event.target === els.modalOverlay) {
                        closeModal();
                    }

                }
            );
        }

        if (els.modalBody) {
            els.modalBody.addEventListener(
                "click",
                (event) => {

                    const closeButton =
                        event.target.closest("[data-modal-close]");

                    if (closeButton) {
                        closeModal();
                    }

                }
            );
        }


        /* --------------------------------------------------------
           ESCAPE KEY
        -------------------------------------------------------- */

        document.addEventListener(
            "keydown",
            (event) => {

                if (event.key !== "Escape") {
                    return;
                }

                if (
                    els.documentUploadOverlay &&
                    !els.documentUploadOverlay.hidden
                ) {
                    closeDocumentUploadModal();
                    return;
                }

                if (
                    els.modalOverlay &&
                    !els.modalOverlay.hidden
                ) {
                    closeModal();
                }

            }
        );


        /* --------------------------------------------------------
           LOGOUT
        -------------------------------------------------------- */

        if (els.logoutLink) {
            els.logoutLink.addEventListener(
                "click",
                () => {
                    window.location.href = "../../index.html";
                }
            );
        }

    }


    /* ============================================================
       INITIALIZATION
       ============================================================ */

    function init() {

        if (!els.scholarshipGrid) {
            return;
        }

        initEvents();

        loadScholarships();

        syncClearSearchButton();

    }


    /* ============================================================
       DOM READY
       ============================================================ */

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            init,
            {
                once: true
            }
        );

    } else {

        init();

    }

})();