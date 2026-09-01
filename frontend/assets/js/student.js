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

    const scholarships = [

        {
            id: "sch-001",
            title: "National STEM Scholarship",
            provider: "Ministry of Education",
            description:
                "A merit-based award for undergraduate students pursuing core science and engineering disciplines at recognized institutions.",
            amount: 50000,
            deadline: "2026-09-30",
            type: "government",
            category: "government",
            field: "Engineering",
            course: "B.Tech",
            location: "India",
            eligibility:
                "Minimum 75% aggregate in Class XII, family income below ₹6,00,000 per annum.",
            requiredPercentage: 75,
            incomeLimit: 600000,
            status: "open",
            featured: true,
            eligible: true
        },


        {
            id: "sch-002",
            title: "Women in Technology Grant",
            provider: "TechForward Foundation",
            description:
                "Supports women undergraduates in computer science and technology fields with tuition assistance and mentorship access.",
            amount: 40000,
            deadline: "2026-09-05",
            type: "private",
            category: "women-stem",
            field: "Technology",
            course: "B.Sc Computer Science",
            location: "India",
            eligibility:
                "Female students enrolled in a recognized technology program, minimum 70% aggregate.",
            requiredPercentage: 70,
            incomeLimit: null,
            status: "open",
            featured: false,
            eligible: true
        },


        {
            id: "sch-003",
            title: "Maharashtra State Merit Award",
            provider: "Directorate of Higher Education, Maharashtra",
            description:
                "State-funded award recognizing top-ranking students across engineering and science streams within Maharashtra.",
            amount: 30000,
            deadline: "2026-10-15",
            type: "government",
            category: "merit",
            field: "Engineering",
            course: "B.E.",
            location: "Maharashtra",
            eligibility:
                "Domicile of Maharashtra, minimum 80% aggregate in Class XII.",
            requiredPercentage: 80,
            incomeLimit: null,
            status: "open",
            featured: false,
            eligible: false
        },


        {
            id: "sch-004",
            title: "Ambedkar Post-Matric Scholarship",
            provider: "Ministry of Social Justice and Empowerment",
            description:
                "Need-based financial assistance for students from economically weaker backgrounds pursuing post-matriculation studies.",
            amount: 22000,
            deadline: "2026-09-02",
            type: "government",
            category: "need",
            field: "Other",
            course: "Any Undergraduate",
            location: "India",
            eligibility:
                "Family income below ₹2,50,000 per annum.",
            requiredPercentage: null,
            incomeLimit: 250000,
            status: "open",
            featured: false,
            eligible: false
        },


        {
            id: "sch-005",
            title: "Tata Trusts Engineering Scholarship",
            provider: "Tata Trusts",
            description:
                "Private scholarship for meritorious engineering students demonstrating strong academic performance and financial need.",
            amount: 60000,
            deadline: "2026-11-20",
            type: "private",
            category: "engineering",
            field: "Engineering",
            course: "B.Tech",
            location: "India",
            eligibility:
                "Minimum 85% aggregate in Class XII, family income below ₹8,00,000 per annum.",
            requiredPercentage: 85,
            incomeLimit: 800000,
            status: "open",
            featured: false,
            eligible: true
        },


        {
            id: "sch-006",
            title: "Reliance Foundation Undergraduate Scholarship",
            provider: "Reliance Foundation",
            description:
                "Broad-based scholarship supporting undergraduates across science, management and technology disciplines nationwide.",
            amount: 24000,
            deadline: "2026-09-01",
            type: "private",
            category: "merit",
            field: "Management",
            course: "BBA",
            location: "India",
            eligibility:
                "Minimum 60% aggregate in the qualifying examination.",
            requiredPercentage: 60,
            incomeLimit: 1500000,
            status: "open",
            featured: false,
            eligible: true
        },


        {
            id: "sch-007",
            title: "Girl Child Education Fund",
            provider: "Maharashtra Women's Welfare Board",
            description:
                "Supports the higher education of girl students from Maharashtra pursuing science and technology fields.",
            amount: 18000,
            deadline: "2026-08-31",
            type: "government",
            category: "women-stem",
            field: "Science",
            course: "B.Sc",
            location: "Maharashtra",
            eligibility:
                "Female students domiciled in Maharashtra, family income below ₹3,00,000 per annum.",
            requiredPercentage: null,
            incomeLimit: 300000,
            status: "open",
            featured: false,
            eligible: false
        },


        {
            id: "sch-008",
            title: "INSPIRE Science Scholarship",
            provider: "Department of Science and Technology",
            description:
                "Awarded to top-performing science students to encourage research careers in natural and applied sciences.",
            amount: 80000,
            deadline: "2026-12-10",
            type: "government",
            category: "merit",
            field: "Science",
            course: "B.Sc",
            location: "India",
            eligibility:
                "Top 1 percentile in Class XII board examinations, science stream.",
            requiredPercentage: 95,
            incomeLimit: null,
            status: "open",
            featured: false,
            eligible: false
        },


        {
            id: "sch-009",
            title: "Infosys Technology Access Scholarship",
            provider: "Infosys Foundation",
            description:
                "Supports students from underrepresented backgrounds pursuing degrees in computer science and information technology.",
            amount: 45000,
            deadline: "2026-07-15",
            type: "private",
            category: "technology",
            field: "Technology",
            course: "B.Tech IT",
            location: "India",
            eligibility:
                "Minimum 65% aggregate, family income below ₹5,00,000 per annum.",
            requiredPercentage: 65,
            incomeLimit: 500000,
            status: "closed",
            featured: false,
            eligible: false
        },


        {
            id: "sch-010",
            title: "Rural Talent Encouragement Scholarship",
            provider: "National Rural Development Trust",
            description:
                "Need-based award for students from rural backgrounds showing academic promise across any field of study.",
            amount: 15000,
            deadline: "2026-09-25",
            type: "need",
            category: "need",
            field: "Other",
            course: "Any Undergraduate",
            location: "Other",
            eligibility:
                "Applicant from a notified rural area, family income below ₹2,00,000 per annum.",
            requiredPercentage: null,
            incomeLimit: 200000,
            status: "open",
            featured: false,
            eligible: false
        },


        {
            id: "sch-011",
            title: "HDFC Bank Parivartan Scholarship",
            provider: "HDFC Bank",
            description:
                "Corporate social responsibility scholarship supporting meritorious students from low-income households nationwide.",
            amount: 35000,
            deadline: "2026-10-05",
            type: "private",
            category: "need",
            field: "Management",
            course: "B.Com",
            location: "India",
            eligibility:
                "Minimum 70% aggregate, family income below ₹4,00,000 per annum.",
            requiredPercentage: 70,
            incomeLimit: 400000,
            status: "open",
            featured: false,
            eligible: true
        },


        {
            id: "sch-012",
            title: "Vishwakarma Engineering Merit Award",
            provider: "Vishwakarma Charitable Trust",
            description:
                "Merit scholarship recognizing outstanding engineering students with strong academic and extracurricular records.",
            amount: 28000,
            deadline: "2026-09-10",
            type: "private",
            category: "engineering",
            field: "Engineering",
            course: "B.E.",
            location: "Maharashtra",
            eligibility:
                "Minimum 78% aggregate in Class XII.",
            requiredPercentage: 78,
            incomeLimit: null,
            status: "open",
            featured: false,
            eligible: true
        }

    ];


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


    /* ============================================================
       FIXED DEMO DATE
       ============================================================ */

    const TODAY = new Date(
        "2026-08-29T00:00:00"
    );


    /* ============================================================
       DOM REFERENCES
       ============================================================ */

    const els = {

        searchInput:
            document.getElementById(
                "scholarship-search"
            ),

        clearSearchBtn:
            document.getElementById(
                "clear-search-btn"
            ),

        chipTrack:
            document.getElementById(
                "chip-track"
            ),

        resetFiltersBtn:
            document.getElementById(
                "reset-filters-btn"
            ),

        applyFiltersBtn:
            document.getElementById(
                "apply-filters-btn"
            ),

        eligibleOnlyInput:
            document.getElementById(
                "eligible-only"
            ),

        sortSelect:
            document.getElementById(
                "sort-select"
            ),

        resultsCount:
            document.getElementById(
                "results-count"
            ),

        scholarshipGrid:
            document.getElementById(
                "scholarship-grid"
            ),

        emptyState:
            document.getElementById(
                "empty-state"
            ),

        emptyClearBtn:
            document.getElementById(
                "empty-clear-btn"
            ),

        modalOverlay:
            document.getElementById(
                "modal-overlay"
            ),

        modalBody:
            document.getElementById(
                "modal-body"
            ),

        modalCloseBtn:
            document.getElementById(
                "modal-close-btn"
            ),

        toast:
            document.getElementById(
                "toast"
            ),

        logoutLink:
            document.getElementById(
                "logout-link"
            )

    };


    /* ============================================================
       CURRENCY
       ============================================================ */

    function formatCurrency(amount) {

        return "₹" +
            Number(amount).toLocaleString(
                "en-IN"
            );

    }


    /* ============================================================
       DATE
       ============================================================ */

    function formatDate(dateString) {

        const date = new Date(
            dateString + "T00:00:00"
        );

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

        const date = new Date(
            dateString + "T00:00:00"
        );

        const difference =
            date.getTime() -
            TODAY.getTime();

        return Math.ceil(
            difference /
            (1000 * 60 * 60 * 24)
        );

    }


    /* ============================================================
       DEADLINE STATE
       ============================================================ */

    function getDeadlineState(scholarship) {

        if (scholarship.status === "closed") {
            return "closed";
        }

        const days =
            daysUntil(
                scholarship.deadline
            );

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

        const state =
            getDeadlineState(
                scholarship
            );

        if (state === "closed") {
            return "Closed";
        }

        const days =
            daysUntil(
                scholarship.deadline
            );

        if (days === 0) {
            return "Closing today";
        }

        if (state === "soon") {

            return "Closing in " +
                days +
                " day" +
                (days === 1 ? "" : "s");

        }

        return formatDate(
            scholarship.deadline
        );

    }


    /* ============================================================
       BADGE CLASS
       ============================================================ */

    function badgeClass(scholarship) {

        if (
            scholarship.type ===
            "government"
        ) {
            return "badge-government";
        }

        if (
            scholarship.type ===
            "private"
        ) {
            return "badge-private";
        }

        if (
            scholarship.type ===
            "need"
        ) {
            return "badge-need";
        }

        return "badge-merit";

    }


    /* ============================================================
       BADGE LABEL
       ============================================================ */

    function badgeLabel(scholarship) {

        if (
            scholarship.type ===
            "government"
        ) {
            return "Government";
        }

        if (
            scholarship.type ===
            "private"
        ) {
            return "Private";
        }

        if (
            scholarship.type ===
            "need"
        ) {
            return "Need Based";
        }

        return "Merit Based";

    }


    /* ============================================================
       ESCAPE HTML
       ============================================================ */

    function escapeHtml(value) {

        const div =
            document.createElement(
                "div"
            );

        div.textContent =
            value == null
                ? ""
                : String(value);

        return div.innerHTML;

    }


    /* ============================================================
       SEARCH
       ============================================================ */

    function searchScholarships(
        list,
        searchTerm
    ) {

        const query =
            searchTerm
                .trim()
                .toLowerCase();

        if (!query) {
            return list;
        }

        return list.filter(
            (scholarship) => {

                return (

                    scholarship.title
                        .toLowerCase()
                        .includes(query)

                    ||

                    scholarship.provider
                        .toLowerCase()
                        .includes(query)

                    ||

                    scholarship.description
                        .toLowerCase()
                        .includes(query)

                    ||

                    scholarship.field
                        .toLowerCase()
                        .includes(query)

                    ||

                    scholarship.course
                        .toLowerCase()
                        .includes(query)

                    ||

                    scholarship.location
                        .toLowerCase()
                        .includes(query)

                    ||

                    scholarship.category
                        .toLowerCase()
                        .includes(query)

                );

            }
        );

    }


    /* ============================================================
       FILTER
       ============================================================ */

    function filterScholarships(list) {

        return list.filter(
            (scholarship) => {


                /* -----------------------------------------------
                   CATEGORY CHIP
                ------------------------------------------------ */

                if (
                    state.activeCategory !==
                    "all"
                ) {

                    const matchesCategory =

                        scholarship.category ===
                        state.activeCategory

                        ||

                        scholarship.type ===
                        state.activeCategory

                        ||

                        scholarship.field
                            .toLowerCase() ===
                        state.activeCategory
                            .toLowerCase();

                    if (!matchesCategory) {
                        return false;
                    }

                }


                /* -----------------------------------------------
                   SCHOLARSHIP TYPE
                ------------------------------------------------ */

                if (
                    state.type !==
                    "all"
                ) {

                    if (
                        state.type ===
                        "merit"
                    ) {

                        if (
                            scholarship.category !==
                            "merit"
                        ) {
                            return false;
                        }

                    } else if (
                        state.type ===
                        "need"
                    ) {

                        if (
                            scholarship.category !==
                            "need"
                        ) {
                            return false;
                        }

                    } else {

                        if (
                            scholarship.type !==
                            state.type
                        ) {
                            return false;
                        }

                    }

                }


                /* -----------------------------------------------
                   FIELD
                ------------------------------------------------ */

                if (
                    state.fields.length >
                    0
                ) {

                    if (
                        !state.fields.includes(
                            scholarship.field
                        )
                    ) {
                        return false;
                    }

                }


                /* -----------------------------------------------
                   LOCATION
                ------------------------------------------------ */

                if (
                    state.location !==
                    "all"
                ) {

                    if (
                        scholarship.location !==
                        state.location
                    ) {
                        return false;
                    }

                }


                /* -----------------------------------------------
                   AMOUNT
                ------------------------------------------------ */

                if (
                    state.amount ===
                    "below-25000"
                ) {

                    if (
                        scholarship.amount >=
                        25000
                    ) {
                        return false;
                    }

                }


                if (
                    state.amount ===
                    "25000-50000"
                ) {

                    if (
                        scholarship.amount <
                        25000 ||

                        scholarship.amount >
                        50000
                    ) {
                        return false;
                    }

                }


                if (
                    state.amount ===
                    "above-50000"
                ) {

                    if (
                        scholarship.amount <=
                        50000
                    ) {
                        return false;
                    }

                }


                /* -----------------------------------------------
                   DEADLINE
                ------------------------------------------------ */

                const deadlineState =
                    getDeadlineState(
                        scholarship
                    );


                if (
                    state.deadline ===
                    "closing-soon"
                ) {

                    if (
                        deadlineState !==
                        "soon"
                    ) {
                        return false;
                    }

                }


                if (
                    state.deadline ===
                    "later"
                ) {

                    if (
                        deadlineState !==
                        "normal"
                    ) {
                        return false;
                    }

                }


                /* -----------------------------------------------
                   ELIGIBILITY
                ------------------------------------------------ */

                if (
                    state.eligibleOnly &&
                    !scholarship.eligible
                ) {
                    return false;
                }


                return true;

            }
        );

    }


    /* ============================================================
       SORT
       ============================================================ */

    function sortScholarships(list) {

        const sorted =
            list.slice();

        switch (
            state.sort
        ) {

            case "deadline":

                sorted.sort(
                    (a, b) => {

                        return (
                            new Date(
                                a.deadline
                            ) -

                            new Date(
                                b.deadline
                            )
                        );

                    }
                );

                break;


            case "amount-high":

                sorted.sort(
                    (a, b) =>
                        b.amount -
                        a.amount
                );

                break;


            case "amount-low":

                sorted.sort(
                    (a, b) =>
                        a.amount -
                        b.amount
                );

                break;


            case "relevance":

            default:

                sorted.sort(
                    (a, b) => {

                        const scoreA =
                            (a.eligible
                                ? 3
                                : 0) +

                            (a.status ===
                                "open"
                                ? 1
                                : 0) +

                            (a.featured
                                ? 1
                                : 0);


                        const scoreB =
                            (b.eligible
                                ? 3
                                : 0) +

                            (b.status ===
                                "open"
                                ? 1
                                : 0) +

                            (b.featured
                                ? 1
                                : 0);


                        return (
                            scoreB -
                            scoreA
                        );

                    }
                );

                break;

        }

        return sorted;

    }


    /* ============================================================
       GET RESULTS
       ============================================================ */

    function getResults() {

        let results =
            scholarships.slice();

        results =
            searchScholarships(
                results,
                state.searchTerm
            );

        results =
            filterScholarships(
                results
            );

        results =
            sortScholarships(
                results
            );

        return results;

    }


    /* ============================================================
       CARD TEMPLATE
       ============================================================ */

    function scholarshipCardTemplate(
        scholarship
    ) {

        const deadlineState =
            getDeadlineState(
                scholarship
            );


        const isClosed =
            deadlineState ===
            "closed";


        const deadlineClass =
            deadlineState ===
            "closed"
                ? "closed"
                : deadlineState ===
                  "soon"
                    ? "soon"
                    : "";


        const eligibilityClass =
            scholarship.eligible
                ? "eligible"
                : "check";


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

                    <span
                        class="scholarship-badge ${badgeClass(scholarship)}"
                    >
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


                <div class="scholarship-card-meta">

                    <span class="scholarship-meta-pill">
                        ${escapeHtml(scholarship.course)}
                    </span>

                    <span class="scholarship-meta-pill">
                        ${escapeHtml(scholarship.field)}
                    </span>

                    <span class="scholarship-meta-pill">
                        ${escapeHtml(scholarship.location)}
                    </span>

                </div>


                <div class="scholarship-card-bottom">

                    <div class="scholarship-card-info">

                        <span
                            class="scholarship-deadline ${deadlineClass}"
                        >
                            <i class="fa-regular fa-calendar"></i>

                            ${deadlineLabel(scholarship)}
                        </span>


                        <span
                            class="scholarship-eligibility ${eligibilityClass}"
                        >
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

        const results =
            getResults();


        els.resultsCount.textContent =
            results.length +
            (
                results.length === 1
                    ? " opportunity found"
                    : " opportunities found"
            );


        if (
            results.length ===
            0
        ) {

            els.scholarshipGrid.innerHTML =
                "";

            els.scholarshipGrid.hidden =
                true;

            els.emptyState.hidden =
                false;

            return;

        }


        els.emptyState.hidden =
            true;

        els.scholarshipGrid.hidden =
            false;

        els.scholarshipGrid.innerHTML =
            results
                .map(
                    scholarshipCardTemplate
                )
                .join("");

    }


    /* ============================================================
       SYNC SEARCH CLEAR BUTTON
       ============================================================ */

    function syncClearSearchButton() {

        const hasSearch =
            state.searchTerm
                .trim()
                .length > 0;


        els.clearSearchBtn.classList.toggle(
            "is-hidden",
            !hasSearch
        );

    }


    /* ============================================================
       CATEGORY CHIP
       ============================================================ */

    function setActiveCategory(
        category
    ) {

        state.activeCategory =
            category;


        const chips =
            els.chipTrack.querySelectorAll(
                ".scholarship-chip"
            );


        chips.forEach(
            (chip) => {

                chip.classList.toggle(
                    "active",
                    chip.dataset.category ===
                    category
                );

            }
        );

    }


    /* ============================================================
       READ FILTERS
       ============================================================ */

    function readFilters() {

        const typeInput =
            document.querySelector(
                'input[name="type"]:checked'
            );


        const locationInput =
            document.querySelector(
                'input[name="location"]:checked'
            );


        const amountInput =
            document.querySelector(
                'input[name="amount"]:checked'
            );


        const deadlineInput =
            document.querySelector(
                'input[name="deadline"]:checked'
            );


        const fieldInputs =
            document.querySelectorAll(
                'input[name="field"]:checked'
            );


        state.type =
            typeInput
                ? typeInput.value
                : "all";


        state.location =
            locationInput
                ? locationInput.value
                : "all";


        state.amount =
            amountInput
                ? amountInput.value
                : "any";


        state.deadline =
            deadlineInput
                ? deadlineInput.value
                : "any";


        state.fields =
            Array.from(
                fieldInputs
            ).map(
                (input) =>
                    input.value
            );


        state.eligibleOnly =
            Boolean(
                els.eligibleOnlyInput.checked
            );

    }


    /* ============================================================
       RESET FILTERS
       ============================================================ */

    function resetFilters() {

        const radioInputs =
            document.querySelectorAll(
                'input[type="radio"]'
            );


        radioInputs.forEach(
            (input) => {

                input.checked =
                    input.value ===
                    (
                        input.name ===
                        "type"

                            ? "all"

                            : input.name ===
                              "location"

                                ? "all"

                                : input.name ===
                                  "amount"

                                    ? "any"

                                    : "any"
                    );

            }
        );


        const checkboxes =
            document.querySelectorAll(
                'input[type="checkbox"]'
            );


        checkboxes.forEach(
            (checkbox) => {

                checkbox.checked =
                    false;

            }
        );


        state.searchTerm =
            "";

        state.activeCategory =
            "all";

        state.type =
            "all";

        state.location =
            "all";

        state.amount =
            "any";

        state.deadline =
            "any";

        state.fields =
            [];

        state.eligibleOnly =
            false;


        els.searchInput.value =
            "";


        setActiveCategory(
            "all"
        );


        renderScholarships();

        syncClearSearchButton();

    }


    /* ============================================================
       MODAL
       ============================================================ */

    let lastFocusedElement =
        null;


    function openModal(id) {

        const scholarship =
            scholarships.find(
                (item) =>
                    item.id === id
            );


        if (!scholarship) {
            return;
        }


        lastFocusedElement =
            document.activeElement;


        const eligibilityText =
            scholarship.eligible
                ? "Likely eligible"
                : "Check requirements";


        els.modalBody.innerHTML = `

            <h2
                class="modal-title"
                id="modal-title"
            >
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


                <div class="modal-stat">

                    <span class="modal-stat-label">
                        Course
                    </span>

                    <span class="modal-stat-value">
                        ${escapeHtml(scholarship.course)}
                    </span>

                </div>


                <div class="modal-stat">

                    <span class="modal-stat-label">
                        Field
                    </span>

                    <span class="modal-stat-value">
                        ${escapeHtml(scholarship.field)}
                    </span>

                </div>


                <div class="modal-stat">

                    <span class="modal-stat-label">
                        Location
                    </span>

                    <span class="modal-stat-value">
                        ${escapeHtml(scholarship.location)}
                    </span>

                </div>


                <div class="modal-stat">

                    <span class="modal-stat-label">
                        Eligibility
                    </span>

                    <span class="modal-stat-value">
                        ${eligibilityText}
                    </span>

                </div>

            </div>


            <p class="modal-description">

                ${escapeHtml(
                    scholarship.description
                )}

                <br><br>

                <strong>
                    Eligibility:
                </strong>

                ${escapeHtml(
                    scholarship.eligibility
                )}

            </p>


            <div class="modal-actions">

                <button
                    type="button"
                    class="scholarship-btn scholarship-btn-secondary"
                    data-modal-close
                >
                    Close
                </button>


                <a
                    href="scholarship-details.html?id=${encodeURIComponent(scholarship.id)}"
                    class="scholarship-btn scholarship-btn-primary"
                >
                    View Full Details
                </a>

            </div>

        `;


        els.modalOverlay.hidden =
            false;


        document.body.classList.add(
            "no-scroll"
        );


        els.modalCloseBtn.focus();

    }


    /* ============================================================
       CLOSE MODAL
       ============================================================ */

    function closeModal() {

        els.modalOverlay.hidden =
            true;


        els.modalBody.innerHTML =
            "";


        document.body.classList.remove(
            "no-scroll"
        );


        if (
            lastFocusedElement
        ) {

            lastFocusedElement.focus();

            lastFocusedElement =
                null;

        }

    }


    /* ============================================================
       TOAST
       ============================================================ */

    let toastTimer =
        null;


    function showToast(
        message
    ) {

        els.toast.textContent =
            message;


        els.toast.hidden =
            false;


        requestAnimationFrame(
            () => {

                els.toast.classList.add(
                    "is-visible"
                );

            }
        );


        clearTimeout(
            toastTimer
        );


        toastTimer =
            setTimeout(
                () => {

                    els.toast.classList.remove(
                        "is-visible"
                    );


                    setTimeout(
                        () => {

                            els.toast.hidden =
                                true;

                        },
                        180
                    );

                },
                2400
            );

    }


    /* ============================================================
       EVENTS
       ============================================================ */

    function initEvents() {


        /* --------------------------------------------------------
           SEARCH
        -------------------------------------------------------- */

        let searchTimer =
            null;


        els.searchInput.addEventListener(
            "input",
            (event) => {

                clearTimeout(
                    searchTimer
                );


                searchTimer =
                    setTimeout(
                        () => {

                            state.searchTerm =
                                event.target.value;


                            renderScholarships();

                            syncClearSearchButton();

                        },
                        150
                    );

            }
        );


        els.clearSearchBtn.addEventListener(
            "click",
            () => {

                state.searchTerm =
                    "";


                els.searchInput.value =
                    "";


                els.searchInput.focus();


                renderScholarships();

                syncClearSearchButton();

            }
        );


        /* --------------------------------------------------------
           CATEGORY CHIPS
        -------------------------------------------------------- */

        els.chipTrack.addEventListener(
            "click",
            (event) => {

                const chip =
                    event.target.closest(
                        ".scholarship-chip"
                    );


                if (!chip) {
                    return;
                }


                setActiveCategory(
                    chip.dataset.category
                );


                renderScholarships();

            }
        );


        /* --------------------------------------------------------
           FILTER BUTTON
        -------------------------------------------------------- */

        els.applyFiltersBtn.addEventListener(
            "click",
            () => {

                readFilters();

                renderScholarships();

            }
        );


        /* --------------------------------------------------------
           RESET
        -------------------------------------------------------- */

        els.resetFiltersBtn.addEventListener(
            "click",
            () => {

                resetFilters();

            }
        );


        els.emptyClearBtn.addEventListener(
            "click",
            () => {

                resetFilters();

            }
        );


        /* --------------------------------------------------------
           SORT
        -------------------------------------------------------- */

        els.sortSelect.addEventListener(
            "change",
            (event) => {

                state.sort =
                    event.target.value;


                renderScholarships();

            }
        );


        /* --------------------------------------------------------
           CARD ACTIONS
        -------------------------------------------------------- */

        document.addEventListener(
            "click",
            (event) => {

                const actionButton =
                    event.target.closest(
                        "[data-action]"
                    );


                if (!actionButton) {
                    return;
                }


                const id =
                    actionButton.dataset.id;


                const action =
                    actionButton.dataset.action;


                if (
                    action ===
                    "view"
                ) {

                    openModal(id);

                }


                if (
                    action ===
                    "apply"
                ) {

                    if (
                        actionButton.disabled
                    ) {
                        return;
                    }


                    showToast(
                        "Application flow will be connected soon."
                    );

                }

            }
        );


        /* --------------------------------------------------------
           MODAL CLOSE
        -------------------------------------------------------- */

        els.modalCloseBtn.addEventListener(
            "click",
            closeModal
        );


        els.modalOverlay.addEventListener(
            "click",
            (event) => {

                if (
                    event.target ===
                    els.modalOverlay
                ) {

                    closeModal();

                }

            }
        );


        els.modalBody.addEventListener(
            "click",
            (event) => {

                const closeButton =
                    event.target.closest(
                        "[data-modal-close]"
                    );


                if (
                    closeButton
                ) {

                    closeModal();

                }

            }
        );


        /* --------------------------------------------------------
           ESCAPE KEY
        -------------------------------------------------------- */

        document.addEventListener(
            "keydown",
            (event) => {

                if (
                    event.key ===
                    "Escape"
                ) {

                    if (
                        !els.modalOverlay.hidden
                    ) {

                        closeModal();

                    }

                }

            }
        );


        /* --------------------------------------------------------
           LOGOUT
        -------------------------------------------------------- */

        if (
            els.logoutLink
        ) {

            els.logoutLink.addEventListener(
                "click",
                () => {

                    /*
                     * No fake authentication logic here.
                     * Simply return to the root index page.
                     */

                    window.location.href =
                        "../../index.html";

                }
            );

        }

    }


    /* ============================================================
       INITIALIZATION
       ============================================================ */

    function init() {

        if (
            !els.scholarshipGrid
        ) {

            return;

        }


        initEvents();

        renderScholarships();

        syncClearSearchButton();

    }


    /* ============================================================
       DOM READY
       ============================================================ */

    if (
        document.readyState ===
        "loading"
    ) {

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