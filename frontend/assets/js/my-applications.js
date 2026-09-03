/* ============================================================
   My Applications - ScholarBridge Student Module
   Vanilla JS: render, search, filter, sort, paginate, details
   ============================================================ */
(function () {
    "use strict";


    /* ---------- Centralized mock data ---------- */
    var STAGES = [
        { key: "started", label: "Application Started" },
        { key: "documents", label: "Documents Submitted" },
        { key: "verification", label: "Verification" },
        { key: "decision", label: "Decision" },
        { key: "disbursement", label: "Disbursement" }
    ];

    var applications = [
        {
            id: "SB-APP-00124",
            scholarshipName: "National Merit Scholarship",
            provider: "National Education Foundation",
            submittedDate: "18 Aug 2026",
            submittedTs: Date.parse("2026-08-18"),
            status: "Under Verification",
            currentStage: "verification",
            progress: 60,
            statusNote: "Verification in Progress. Your application is currently being reviewed.",
            nextStep: "No action required at this stage.",
            documents: { submitted: 3, verified: 3, required: 3 },
            activity: [
                { text: "Application submitted", date: "18 Aug 2026" },
                { text: "Documents uploaded", date: "18 Aug 2026" },
                { text: "Documents verified", date: "19 Aug 2026" },
                { text: "Verification started", date: "22 Aug 2026" }
            ]
        },
        {
            id: "SB-APP-00118",
            scholarshipName: "State Education Scholarship",
            provider: "State Scholarship Department",
            submittedDate: "12 Aug 2026",
            submittedTs: Date.parse("2026-08-12"),
            status: "Approved",
            currentStage: "disbursement",
            progress: 100,
            statusNote: "Approved. Your scholarship has been sanctioned and is awaiting disbursement.",
            nextStep: "Application approved. No action required.",
            documents: { submitted: 4, verified: 4, required: 4 },
            activity: [
                { text: "Application submitted", date: "12 Aug 2026" },
                { text: "Documents verified", date: "14 Aug 2026" },
                { text: "Verification completed", date: "20 Aug 2026" },
                { text: "Decision recorded: Approved", date: "26 Aug 2026" }
            ]
        },
        {
            id: "SB-APP-00109",
            scholarshipName: "Future Leaders Scholarship",
            provider: "Future Leaders Foundation",
            submittedDate: "04 Aug 2026",
            submittedTs: Date.parse("2026-08-04"),
            status: "Pending",
            currentStage: "documents",
            progress: 35,
            statusNote: "Document Review. Submitted documents are being checked for completeness.",
            nextStep: "Review submitted documents and keep originals ready.",
            documents: { submitted: 3, verified: 2, required: 3 },
            activity: [
                { text: "Application submitted", date: "04 Aug 2026" },
                { text: "Documents uploaded", date: "05 Aug 2026" },
                { text: "Document review started", date: "09 Aug 2026" }
            ]
        },
        {
            id: "SB-APP-00097",
            scholarshipName: "Academic Excellence Scholarship",
            provider: "Education Trust",
            submittedDate: "27 Jul 2026",
            submittedTs: Date.parse("2026-07-27"),
            status: "Rejected",
            currentStage: "decision",
            progress: 80,
            statusNote: "Decision recorded. The application did not meet the eligibility criteria.",
            nextStep: "No action required. You may apply for other scholarships.",
            documents: { submitted: 3, verified: 3, required: 3 },
            activity: [
                { text: "Application submitted", date: "27 Jul 2026" },
                { text: "Documents verified", date: "30 Jul 2026" },
                { text: "Verification completed", date: "06 Aug 2026" },
                { text: "Decision recorded: Rejected", date: "11 Aug 2026" }
            ]
        },
        {
            id: "SB-APP-00085",
            scholarshipName: "Rural Talent Support Scholarship",
            provider: "District Education Board",
            submittedDate: "19 Jul 2026",
            submittedTs: Date.parse("2026-07-19"),
            status: "Under Verification",
            currentStage: "verification",
            progress: 55,
            statusNote: "Verification in Progress. Institutional confirmation is pending.",
            nextStep: "Awaiting verification by your institution.",
            documents: { submitted: 4, verified: 3, required: 4 },
            activity: [
                { text: "Application submitted", date: "19 Jul 2026" },
                { text: "Documents uploaded", date: "20 Jul 2026" },
                { text: "Application moved to verification", date: "25 Jul 2026" }
            ]
        },
        {
            id: "SB-APP-00072",
            scholarshipName: "Women in STEM Scholarship",
            provider: "Technology Education Trust",
            submittedDate: "08 Jul 2026",
            submittedTs: Date.parse("2026-07-08"),
            status: "Approved",
            currentStage: "disbursement",
            progress: 100,
            statusNote: "Approved. Disbursement is being processed by the provider.",
            nextStep: "Application approved. No action required.",
            documents: { submitted: 3, verified: 3, required: 3 },
            activity: [
                { text: "Application submitted", date: "08 Jul 2026" },
                { text: "Documents verified", date: "11 Jul 2026" },
                { text: "Decision recorded: Approved", date: "21 Jul 2026" }
            ]
        },
        {
            id: "SB-APP-00061",
            scholarshipName: "Community Service Grant",
            provider: "Civic Welfare Foundation",
            submittedDate: "29 Jun 2026",
            submittedTs: Date.parse("2026-06-29"),
            status: "Pending",
            currentStage: "started",
            progress: 15,
            statusNote: "Application received. Initial screening is scheduled.",
            nextStep: "Complete pending document upload for faster screening.",
            documents: { submitted: 2, verified: 0, required: 3 },
            activity: [
                { text: "Application submitted", date: "29 Jun 2026" },
                { text: "Documents uploaded", date: "30 Jun 2026" }
            ]
        }
    ];

    var PAGE_SIZE = 5;

    var state = { search: "", status: "all", sort: "newest", page: 1 };

    /* ---------- DOM ---------- */
    var $ = function (id) { return document.getElementById(id); };

    var searchInput = $("applicationSearch");
    var statusFilter = $("statusFilter");
    var sortSelect = $("sortSelect");
    var tbody = $("applicationsBody");
    var emptyState = $("emptyState");
    var clearBtn = $("clearFiltersBtn");
    var countEl = $("resultCount");
    var pagination = $("pagination");
    var tableWrap = document.querySelector(".applications-table-wrap");

    var overlay = $("detailsOverlay");
    var panel = $("detailsPanel");
    var toastEl = $("appToast");

    var lastTrigger = null;
    var activeApp = null;
    var toastTimer = null;

    /* ---------- Helpers ---------- */
    function esc(value) {
        return String(value).replace(/[&<>"']/g, function (c) {
            return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
        });
    }

    function statusClass(status) {
        if (status === "Approved") return "is-approved";
        if (status === "Rejected") return "is-rejected";
        if (status === "Under Verification") return "is-verification";
        if (status === "Pending") return "is-pending";
        return "";
    }

    function stageLabel(key) {
        for (var i = 0; i < STAGES.length; i++) {
            if (STAGES[i].key === key) return STAGES[i].label;
        }
        return "";
    }

    function stageIndex(key) {
        for (var i = 0; i < STAGES.length; i++) {
            if (STAGES[i].key === key) return i;
        }
        return 0;
         }

    function showToast(message) {
        if (!toastEl) return;
        toastEl.textContent = message;
        toastEl.hidden = false;
        window.clearTimeout(toastTimer);
        toastTimer = window.setTimeout(function () { toastEl.hidden = true; }, 2500);
    }

    /* ---------- Data pipeline ---------- */
    function getFiltered() {
        var term = state.search.trim().toLowerCase();

        var list = applications.filter(function (app) {
            var matchesStatus = state.status === "all" || app.status === state.status;
            if (!matchesStatus) return false;
            if (!term) return true;
            return (
                app.scholarshipName.toLowerCase().indexOf(term) !== -1 ||
                app.provider.toLowerCase().indexOf(term) !== -1 ||
                app.id.toLowerCase().indexOf(term) !== -1
            );
        });

        list.sort(function (a, b) {
            if (state.sort === "oldest") return a.submittedTs - b.submittedTs;
            if (state.sort === "name") return a.scholarshipName.localeCompare(b.scholarshipName);
            if (state.sort === "status") return a.status.localeCompare(b.status);
            return b.submittedTs - a.submittedTs;
        });

        return list;
    }

    /* ---------- Render ---------- */
    function render() {
        var list = getFiltered();
        var totalPages = Math.max(1, Math.ceil(list.length / PAGE_SIZE));
        if (state.page > totalPages) state.page = totalPages;

        var start = (state.page - 1) * PAGE_SIZE;
        var pageItems = list.slice(start, start + PAGE_SIZE);

        countEl.textContent =
            list.length === 1 ? "Showing 1 application" : "Showing " + list.length + " applications";

        if (!list.length) {
            tbody.innerHTML = "";
            tableWrap.hidden = true;
            emptyState.hidden = false;
            pagination.hidden = true;
            pagination.innerHTML = "";
            return;
        }

        tableWrap.hidden = false;
        emptyState.hidden = true;

        tbody.innerHTML = pageItems.map(function (app) {
            var cls = statusClass(app.status);
            var barCls = app.status === "Approved" ? "is-approved" : app.status === "Rejected" ? "is-rejected" : "";
            return (
                '<tr>' +
                '<td class="cell-name">' + esc(app.scholarshipName) + '</td>' +
                '<td class="cell-muted">' + esc(app.provider) + '</td>' +
                '<td class="cell-muted">' + esc(app.id) + '</td>' +
                '<td class="cell-muted">' + esc(app.submittedDate) + '</td>' +
                '<td><span class="application-status ' + cls + '">' + esc(app.status) + '</span></td>' +
                '<td><span class="application-stage"><span>' + esc(stageLabel(app.currentStage)) + '</span>' +
                '<span class="stage-bar ' + barCls + '"><i data-width="' + app.progress + '"></i></span></span></td>' +
                '<td class="col-action"><button type="button" class="btn btn-secondary btn-sm" data-action="details" data-id="' +
                esc(app.id) + '">View Details</button></td>' +
                '</tr>'
            );
        }).join("");

        Array.prototype.forEach.call(tbody.querySelectorAll(".stage-bar i"), function (bar) {
            bar.style.width = bar.getAttribute("data-width") + "%";
        });

        renderPagination(totalPages);
    }

    function renderPagination(totalPages) {
        if (totalPages <= 1) {
            pagination.hidden = true;
            pagination.innerHTML = "";
            return;
        }

        var html = '<button type="button" data-page="prev"' + (state.page === 1 ? " disabled" : "") + ">Previous</button>";
        for (var p = 1; p <= totalPages; p++) {
            html += '<button type="button" data-page="' + p + '"' +
                (p === state.page ? ' aria-current="page"' : "") + ">" + p + "</button>";
        }
        html += '<button type="button" data-page="next"' + (state.page === totalPages ? " disabled" : "") + ">Next</button>";

        pagination.innerHTML = html;
        pagination.hidden = false;
    }
    /* ---------- Details modal ---------- */
    function findApp(id) {
        for (var i = 0; i < applications.length; i++) {
            if (applications[i].id === id) return applications[i];
        }
        return null;
    }

    function openDetails(app, trigger) {
        activeApp = app;
        lastTrigger = trigger || null;

        $("detailsTitle").textContent = app.scholarshipName;
        $("detailsProvider").textContent = app.provider;

        $("detailsMeta").innerHTML =
            "<div><dt>Application ID</dt><dd>" + esc(app.id) + "</dd></div>" +
            "<div><dt>Submitted Date</dt><dd>" + esc(app.submittedDate) + "</dd></div>" +
            '<div><dt>Current Status</dt><dd><span class="application-status ' + statusClass(app.status) + '">' +
            esc(app.status) + "</span></dd></div>" +
            "<div><dt>Current Stage</dt><dd>" + esc(stageLabel(app.currentStage)) + "</dd></div>";

        var current = stageIndex(app.currentStage);
        var closed = app.status === "Approved" || app.status === "Rejected";

        $("detailsJourney").innerHTML = STAGES.map(function (stage, i) {
            var cls = i < current || (closed && i <= current) ? "is-done" : i === current ? "is-current" : "";
            var mark = cls === "is-done" ? "\u2713" : cls === "is-current" ? "\u25CF" : "\u25CB";
            var label = cls === "is-done" ? "Completed" : cls === "is-current" ? "Current" : "Upcoming";
            return '<li class="' + cls + '"><span class="journey-mark" aria-hidden="true">' + mark + "</span>" +
                "<span>" + esc(stage.label) + '</span><span class="sr-only">' + label + "</span></li>";
        }).join("");

        $("detailsStatusText").textContent = app.statusNote;

        var d = app.documents;
        $("detailsDocuments").textContent =
            d.verified === d.required
                ? "All required documents submitted and verified (" + d.verified + " of " + d.required + ")."
                : d.verified + " of " + d.required + " documents verified, " + d.submitted + " submitted.";

        $("detailsNextStep").textContent = app.nextStep;

        $("detailsActivity").innerHTML = app.activity.map(function (item) {
            return "<li><span>" + esc(item.text) + "</span><time>" + esc(item.date) + "</time></li>";
        }).join("");

        overlay.hidden = false;
        document.body.style.overflow = "hidden";
        $("detailsCloseBtn").focus();
    }

    function closeDetails() {
        if (overlay.hidden) return;
        overlay.hidden = true;
        activeApp = null;
        document.body.style.overflow = "";
        if (lastTrigger && document.contains(lastTrigger)) lastTrigger.focus();
        lastTrigger = null;
    }

    function trapFocus(event) {
        var focusables = panel.querySelectorAll("button, [href], input, select, textarea, [tabindex]:not([tabindex='-1'])");
        if (!focusables.length) return;
        var first = focusables[0];
        var last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
        }
    }

    function downloadSummary() {
        if (!activeApp) return;
        var app = activeApp;
        var lines = [
            "ScholarBridge - Application Summary",
            "===================================",
            "Scholarship   : " + app.scholarshipName,
            "Provider      : " + app.provider,
            "Application ID: " + app.id,
            "Submitted     : " + app.submittedDate,
            "Status        : " + app.status,
            "Current Stage : " + stageLabel(app.currentStage),
            "Progress      : " + app.progress + "%",
            "Next Step     : " + app.nextStep,
            "Documents     : " + app.documents.verified + " of " + app.documents.required + " verified"
        ].join("\n");

        var blob = new Blob([lines], { type: "text/plain;charset=utf-8" });
        var url = URL.createObjectURL(blob);
        var link = document.createElement("a");
        link.href = url;
        link.download = app.id + "-summary.txt";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
        showToast("Application summary downloaded.");
    }

    /* ---------- Events (delegated, bound once) ---------- */
    searchInput.addEventListener("input", function () {
        state.search = searchInput.value;
        state.page = 1;
        render();
    });

    statusFilter.addEventListener("change", function () {
        state.status = statusFilter.value;
        state.page = 1;
        render();
    });

    sortSelect.addEventListener("change", function () {
        state.sort = sortSelect.value;
        state.page = 1;
        render();
    });

    clearBtn.addEventListener("click", function () {
        searchInput.value = "";
        statusFilter.value = "all";
        sortSelect.value = "newest";
        state = { search: "", status: "all", sort: "newest", page: 1 };
        render();
        searchInput.focus();
    });

    tbody.addEventListener("click", function (event) {
        var btn = event.target.closest("[data-action='details']");
        if (!btn) return;
        var app = findApp(btn.getAttribute("data-id"));
        if (app) openDetails(app, btn);
    });

    pagination.addEventListener("click", function (event) {
        var btn = event.target.closest("button[data-page]");
        if (!btn || btn.disabled) return;
        var value = btn.getAttribute("data-page");
        if (value === "prev") state.page = Math.max(1, state.page - 1);
        else if (value === "next") state.page = state.page + 1;
        else state.page = parseInt(value, 10);
        render();
    });

    $("detailsCloseBtn").addEventListener("click", closeDetails);
    $("detailsCloseIcon").addEventListener("click", closeDetails);
    $("downloadSummaryBtn").addEventListener("click", downloadSummary);

    overlay.addEventListener("mousedown", function (event) {
        if (event.target === overlay) closeDetails();
    });

    document.addEventListener("keydown", function (event) {
        if (overlay.hidden) return;
        if (event.key === "Escape") closeDetails();
        else if (event.key === "Tab") trapFocus(event);
    });

    /* ---------- Shared footer integration ---------- */
    function loadFooter() {
        var host = document.getElementById("footerContainer");
        if (!host || host.children.length) return;

        // If common.js already provides a footer loader, defer to it.
        if (window.ScholarBridge && typeof window.ScholarBridge.loadFooter === "function") {
            window.ScholarBridge.loadFooter(host);
            return;
        }
        if (typeof window.loadFooter === "function" && window.loadFooter !== loadFooter) {
            window.loadFooter(host);
            return;
        }

        fetch(host.getAttribute("data-footer-src"))
            .then(function (res) { return res.ok ? res.text() : ""; })
            .then(function (html) { if (html) host.innerHTML = html; })
            .catch(function () { /* footer optional in static preview */ });
    }

    render();
    loadFooter();
})();
