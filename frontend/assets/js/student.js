/* ============================================================
   STUDENT.JS
   ScholarBridge — Student area shared logic
   ============================================================
   NOTE: This file is assumed to already contain dashboard,
   profile, applications and notifications logic. Only the
   SCHOLARSHIPS PAGE section below is new. Everything above the
   marker should be merged with (not replace) the existing file
   so prior functionality is preserved.
   ============================================================ */

/* ============================================================
   SCHOLARSHIP MOCK DATA
   ============================================================ */

const scholarshipData = [
    {
        id: "sch-001",
        title: "National STEM Scholarship",
        provider: "Ministry of Education",
        description: "A merit-based scholarship supporting undergraduate students pursuing degrees in Science, Technology, Engineering and Mathematics across recognised institutions.",
        amount: 50000,
        deadline: "2026-09-30",
        type: "Government",
        category: "Merit",
        field: "Engineering",
        course: "B.Tech",
        location: "India",
        eligibility: "Open to full-time undergraduate STEM students with consistent academic performance.",
        requiredPercentage: 75,
        incomeLimit: null,
        status: "active",
        featured: true,
        eligible: true
    },
    {
        id: "sch-002",
        title: "Women in Technology Grant",
        provider: "TechForward Foundation",
        description: "Supports women pursuing careers in technology by covering tuition and providing mentorship access throughout the academic year.",
        amount: 40000,
        deadline: "2026-10-15",
        type: "Private",
        category: "Women in STEM",
        field: "Technology",
        course: "B.E.",
        location: "India",
        eligibility: "Open to women enrolled in a recognised technology or computer science programme.",
        requiredPercentage: 60,
        incomeLimit: null,
        status: "active",
        featured: true,
        eligible: true
    },
    {
        id: "sch-003",
        title: "Maharashtra State Merit Award",
        provider: "Government of Maharashtra",
        description: "State-funded award recognising academic excellence among undergraduate students studying within Maharashtra.",
        amount: 30000,
        deadline: "2026-09-05",
        type: "Government",
        category: "Merit",
        field: "Science",
        course: "B.Sc Computer Science",
        location: "Maharashtra",
        eligibility: "Open to students residing in Maharashtra with strong academic standing.",
        requiredPercentage: 80,
        incomeLimit: 600000,
        status: "active",
        featured: false,
        eligible: false
    },
    {
        id: "sch-004",
        title: "Ambedkar Post-Matric Scholarship",
        provider: "Social Welfare Department",
        description: "A need-based scholarship aimed at reducing financial barriers for post-matriculation students from economically weaker sections.",
        amount: 25000,
        deadline: "2026-11-20",
        type: "Government",
        category: "Need",
        field: "Science",
        course: "Any Undergraduate",
        location: "India",
        eligibility: "Open to students whose family income falls below the specified limit.",
        requiredPercentage: 50,
        incomeLimit: 250000,
        status: "active",
        featured: false,
        eligible: true
    },
    {
        id: "sch-005",
        title: "Tata Trusts Engineering Scholarship",
        provider: "Tata Trusts",
        description: "Supports meritorious engineering students with financial need, covering a portion of tuition and academic material costs.",
        amount: 60000,
        deadline: "2026-09-02",
        type: "Private",
        category: "Need",
        field: "Engineering",
        course: "B.Tech",
        location: "India",
        eligibility: "Open to engineering students demonstrating both merit and financial need.",
        requiredPercentage: 70,
        incomeLimit: 500000,
        status: "active",
        featured: true,
        eligible: false
    },
    {
        id: "sch-006",
        title: "Rural Innovation Scholarship",
        provider: "Digital India Foundation",
        description: "Encourages students from rural backgrounds to pursue higher education in science and technology fields.",
        amount: 35000,
        deadline: "2026-12-10",
        type: "Private",
        category: "Other",
        field: "Technology",
        course: "Any Undergraduate",
        location: "India",
        eligibility: "Open to students from rural areas enrolled in a recognised undergraduate programme.",
        requiredPercentage: 55,
        incomeLimit: 400000,
        status: "active",
        featured: false,
        eligible: true
    },
    {
        id: "sch-007",
        title: "Pune Regional Excellence Scholarship",
        provider: "Pune Municipal Trust",
        description: "A locally funded scholarship recognising outstanding academic performance among students studying in the Pune region.",
        amount: 20000,
        deadline: "2026-09-25",
        type: "Government",
        category: "Merit",
        field: "Science",
        course: "B.Sc Computer Science",
        location: "Maharashtra",
        eligibility: "Open to students enrolled in institutions within the Pune region.",
        requiredPercentage: 65,
        incomeLimit: null,
        status: "active",
        featured: false,
        eligible: true
    },
    {
        id: "sch-008",
        title: "Women in STEM Leadership Award",
        provider: "Infinity Trust",
        description: "Recognises and supports women demonstrating leadership potential alongside academic excellence in STEM disciplines.",
        amount: 45000,
        deadline: "2026-10-01",
        type: "Private",
        category: "Women in STEM",
        field: "Engineering",
        course: "B.E.",
        location: "India",
        eligibility: "Open to women in their second year or above of a STEM undergraduate programme.",
        requiredPercentage: 70,
        incomeLimit: null,
        status: "active",
        featured: false,
        eligible: false
    }
];

/* ============================================================
   SCHOLARSHIPS PAGE
   ============================================================ */

(function () {
    "use strict";

    /* Only run this module on the scholarships page */
    const grid = document.querySelector("[data-scholarship-grid]");
    if (!grid) {
        return;
    }

    /* --------------------------------------------------------
       Utilities
       (Falls back to local implementations if common.js does
       not yet expose a given helper, so this module stays
       functional either way.)
       -------------------------------------------------------- */
    const qs = window.qs || ((sel, ctx) => (ctx || document).querySelector(sel));
    const qsa = window.qs || null;
    const qsaFn = window.qsa || ((sel, ctx) => Array.from((ctx || document).querySelectorAll(sel)));
    const on = window.on || ((el, evt, handler) => el.addEventListener(evt, handler));
    const debounce = window.debounce || function (fn, delay) {
        let timer;
        return function (...args) {
            clearTimeout(timer);
            timer = setTimeout(() => fn.apply(this, args), delay || 250);
        };
    };

    /* --------------------------------------------------------
       Formatters
       -------------------------------------------------------- */

    function formatCurrency(amount) {
        return "₹" + Number(amount).toLocaleString("en-IN");
    }

    function formatDate(isoDate) {
        const d = new Date(isoDate + "T00:00:00");
        const day = d.getDate();
        const month = d.toLocaleString("en-IN", { month: "short" });
        const year = d.getFullYear();
        return `${day} ${month} ${year}`;
    }

    function getDeadlineInfo(isoDate) {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const deadline = new Date(isoDate + "T00:00:00");
        const diffDays = Math.ceil((deadline - today) / (1000 * 60 * 60 * 24));

        if (diffDays < 0) {
            return { label: formatDate(isoDate), urgency: "closed" };
        }
        if (diffDays === 0) {
            return { label: "Due today", urgency: "urgent" };
        }
        if (diffDays <= 3) {
            return { label: `Due in ${diffDays} day${diffDays > 1 ? "s" : ""}`, urgency: "urgent" };
        }
        if (diffDays <= 10) {
            return { label: "Due soon", urgency: "soon" };
        }
        return { label: formatDate(isoDate), urgency: "normal" };
    }

    function escapeHtml(str) {
        const div = document.createElement("div");
        div.textContent = str == null ? "" : String(str);
        return div.innerHTML;
    }

    /* --------------------------------------------------------
       State
       -------------------------------------------------------- */

    const state = {
        search: "",
        type: "all",
        category: "all",
        field: "all",
        course: "all",
        location: "all",
        eligibility: "all",
        sort: "recommended"
    };

    const els = {
        grid: grid,
        resultCount: qs("[data-result-count]"),
        emptyState: qs("[data-empty-state]"),
        searchInput: qs("[data-scholarship-search]"),
        typeFilter: qs("[data-filter-type]"),
        categoryFilter: qs("[data-filter-category]"),
        fieldFilter: qs("[data-filter-field]"),
        courseFilter: qs("[data-filter-course]"),
        locationFilter: qs("[data-filter-location]"),
        eligibilityFilter: qs("[data-filter-eligibility]"),
        sortSelect: qs("[data-filter-sort]"),
        resetButtons: qsaFn("[data-reset-filters]")
    };

    /* --------------------------------------------------------
       Card rendering
       -------------------------------------------------------- */

    function buildCard(item) {
        const deadlineInfo = getDeadlineInfo(item.deadline);
        const deadlineClass = `deadline--${deadlineInfo.urgency}`;

        const featuredBadge = item.featured
            ? `<span class="badge badge--featured"><i class="fa-solid fa-star" aria-hidden="true"></i> Featured</span>`
            : "";

        const eligibleBadge = item.eligible
            ? `<span class="badge badge--eligible"><i class="fa-solid fa-circle-check" aria-hidden="true"></i> Eligible</span>`
            : `<span class="badge badge--info"><i class="fa-solid fa-circle-info" aria-hidden="true"></i> Not eligible</span>`;

        const eligibilitySummary = item.eligible
            ? "Eligible for your profile"
            : "Not currently eligible";

        const applyAction = item.eligible
            ? `<a class="btn btn--primary" href="apply.html?id=${encodeURIComponent(item.id)}">Apply Now</a>`
            : `<button class="btn btn--disabled" type="button" disabled aria-label="Not eligible for ${escapeHtml(item.title)}">Not Eligible</button>`;

        return `
            <article class="scholarship-card" data-scholarship-card data-id="${escapeHtml(item.id)}">
                <div class="scholarship-card__badges">
                    ${featuredBadge}
                    ${eligibleBadge}
                </div>

                <h3 class="scholarship-card__title">${escapeHtml(item.title)}</h3>
                <p class="scholarship-card__provider">${escapeHtml(item.provider)}</p>
                <p class="scholarship-card__description">${escapeHtml(item.description)}</p>

                <div class="scholarship-card__meta">
                    <div class="meta-item">
                        <i class="fa-solid fa-indian-rupee-sign" aria-hidden="true"></i>
                        <span>${formatCurrency(item.amount)}</span>
                    </div>
                    <div class="meta-item ${deadlineClass}">
                        <i class="fa-regular fa-calendar" aria-hidden="true"></i>
                        <span>${escapeHtml(deadlineInfo.label)}</span>
                    </div>
                    <div class="meta-item">
                        <i class="fa-solid fa-book-open" aria-hidden="true"></i>
                        <span>${escapeHtml(item.field)}</span>
                    </div>
                    <div class="meta-item">
                        <i class="fa-solid fa-location-dot" aria-hidden="true"></i>
                        <span>${escapeHtml(item.location)}</span>
                    </div>
                </div>

                <p class="scholarship-card__eligibility-note">${eligibilitySummary}</p>

                <div class="scholarship-card__actions">
                    <a class="btn btn--secondary" href="scholarship-details.html?id=${encodeURIComponent(item.id)}">View Details</a>
                    ${applyAction}
                </div>
            </article>
        `;
    }

    function renderCards(items) {
        if (!items.length) {
            els.grid.innerHTML = "";
            els.grid.setAttribute("hidden", "");
            if (els.emptyState) {
                els.emptyState.removeAttribute("hidden");
            }
            return;
        }

        if (els.emptyState) {
            els.emptyState.setAttribute("hidden", "");
        }
        els.grid.removeAttribute("hidden");
        els.grid.innerHTML = items.map(buildCard).join("");
    }

    function updateResultCount(count) {
        if (!els.resultCount) return;
        const label = count === 1 ? "Scholarship Found" : "Scholarships Found";
        els.resultCount.textContent = `${count} ${label}`;
    }

    /* --------------------------------------------------------
       Filtering / search / sort
       -------------------------------------------------------- */

    function matchesSearch(item, term) {
        if (!term) return true;
        const haystack = [
            item.title,
            item.provider,
            item.description,
            item.field,
            item.course,
            item.location,
            item.category
        ].join(" ").toLowerCase();
        return haystack.includes(term);
    }

    function matchesFilters(item) {
        if (state.type !== "all" && item.type !== state.type) return false;
        if (state.category !== "all" && item.category !== state.category) return false;
        if (state.field !== "all" && item.field !== state.field) return false;
        if (state.course !== "all" && item.course !== state.course) return false;
        if (state.location !== "all" && item.location !== state.location) return false;
        if (state.eligibility === "eligible" && !item.eligible) return false;
        if (state.eligibility === "featured" && !item.featured) return false;
        return true;
    }

    function sortItems(items) {
        const sorted = items.slice();
        switch (state.sort) {
            case "deadline":
                sorted.sort((a, b) => new Date(a.deadline) - new Date(b.deadline));
                break;
            case "amount-high":
                sorted.sort((a, b) => b.amount - a.amount);
                break;
            case "amount-low":
                sorted.sort((a, b) => a.amount - b.amount);
                break;
            case "name":
                sorted.sort((a, b) => a.title.localeCompare(b.title));
                break;
            case "recommended":
            default:
                sorted.sort((a, b) => {
                    if (a.featured !== b.featured) return a.featured ? -1 : 1;
                    if (a.eligible !== b.eligible) return a.eligible ? -1 : 1;
                    return new Date(a.deadline) - new Date(b.deadline);
                });
                break;
        }
        return sorted;
    }

    function applyFiltersAndRender() {
        const term = state.search.trim().toLowerCase();
        const filtered = scholarshipData
            .filter((item) => matchesSearch(item, term))
            .filter(matchesFilters);
        const sorted = sortItems(filtered);

        renderCards(sorted);
        updateResultCount(sorted.length);
    }

    /* --------------------------------------------------------
       Dynamic filter option population
       (keeps dropdowns in sync with whatever values exist
       in the mock dataset, per category/field/course/location)
       -------------------------------------------------------- */

    function populateSelect(selectEl, values) {
        if (!selectEl) return;
        const existingOptionValue = selectEl.value;
        const uniqueValues = Array.from(new Set(values)).sort();
        uniqueValues.forEach((value) => {
            const alreadyPresent = Array.from(selectEl.options).some((opt) => opt.value === value);
            if (!alreadyPresent) {
                const option = document.createElement("option");
                option.value = value;
                option.textContent = value;
                selectEl.appendChild(option);
            }
        });
        selectEl.value = existingOptionValue;
    }

    function primeFilterOptions() {
        populateSelect(els.categoryFilter, scholarshipData.map((i) => i.category));
        populateSelect(els.fieldFilter, scholarshipData.map((i) => i.field));
        populateSelect(els.courseFilter, scholarshipData.map((i) => i.course));
        populateSelect(els.locationFilter, scholarshipData.map((i) => i.location));
    }

    /* --------------------------------------------------------
       Reset
       -------------------------------------------------------- */

    function resetFilters() {
        state.search = "";
        state.type = "all";
        state.category = "all";
        state.field = "all";
        state.course = "all";
        state.location = "all";
        state.eligibility = "all";
        state.sort = "recommended";

        if (els.searchInput) els.searchInput.value = "";
        if (els.typeFilter) els.typeFilter.value = "all";
        if (els.categoryFilter) els.categoryFilter.value = "all";
        if (els.fieldFilter) els.fieldFilter.value = "all";
        if (els.courseFilter) els.courseFilter.value = "all";
        if (els.locationFilter) els.locationFilter.value = "all";
        if (els.eligibilityFilter) els.eligibilityFilter.value = "all";
        if (els.sortSelect) els.sortSelect.value = "recommended";

        applyFiltersAndRender();
    }

    /* --------------------------------------------------------
       Event wiring (delegated where sensible)
       -------------------------------------------------------- */

    function bindEvents() {
        if (els.searchInput) {
            on(els.searchInput, "input", debounce((e) => {
                state.search = e.target.value;
                applyFiltersAndRender();
            }, 250));
        }

        if (els.typeFilter) {
            on(els.typeFilter, "change", (e) => { state.type = e.target.value; applyFiltersAndRender(); });
        }
        if (els.categoryFilter) {
            on(els.categoryFilter, "change", (e) => { state.category = e.target.value; applyFiltersAndRender(); });
        }
        if (els.fieldFilter) {
            on(els.fieldFilter, "change", (e) => { state.field = e.target.value; applyFiltersAndRender(); });
        }
        if (els.courseFilter) {
            on(els.courseFilter, "change", (e) => { state.course = e.target.value; applyFiltersAndRender(); });
        }
        if (els.locationFilter) {
            on(els.locationFilter, "change", (e) => { state.location = e.target.value; applyFiltersAndRender(); });
        }
        if (els.eligibilityFilter) {
            on(els.eligibilityFilter, "change", (e) => { state.eligibility = e.target.value; applyFiltersAndRender(); });
        }
        if (els.sortSelect) {
            on(els.sortSelect, "change", (e) => { state.sort = e.target.value; applyFiltersAndRender(); });
        }

        els.resetButtons.forEach((btn) => {
            on(btn, "click", resetFilters);
        });

        /* Delegated click handling for card actions is not required —
           View Details / Apply Now are plain anchors/buttons using
           existing routes, so no JS navigation logic is needed. */
    }

    /* --------------------------------------------------------
       Init
       -------------------------------------------------------- */

    function init() {
        primeFilterOptions();
        bindEvents();
        applyFiltersAndRender();
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init);
    } else {
        init();
    }
})();
