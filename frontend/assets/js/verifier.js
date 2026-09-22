/* ============================================================
   SCHOLARBRIDGE
   VERIFIER PORTAL - JAVASCRIPT
============================================================ */


/* ============================================================
   APPLICATION DATA
============================================================ */

let APPLICATIONS = [

    {
        id: "APP-3011",
        name: "Chitra Bankar",
        course: "B.Tech • Computer Science",
        type: "income",
        income: "₹1,85,000",
        marks: "87.4%",
        bank: "SBI •••• 4521",
        scholarship: "Merit-cum-Means Scholarship",
        submitted: "12 Jul 2026",
        status: "pending",

        documents: [
            {
                name: "Income Certificate.pdf",
                size: "1.2 MB"
            },
            {
                name: "Caste Certificate.pdf",
                size: "1.1 MB"
            },
            {
                name: "Marksheet.pdf",
                size: "850 KB"
            },
            {
                name: "Aadhaar Card.pdf",
                size: "500 KB"
            }
        ]
    },


    {
        id: "APP-3012",
        name: "Rohit Deshmukh",
        course: "B.Sc • Physics",
        type: "marks",
        income: "₹2,40,000",
        marks: "91.2%",
        bank: "HDFC •••• 7783",
        scholarship: "Post-Matric Scholarship",
        submitted: "13 Jul 2026",
        status: "pending",

        documents: [
            {
                name: "Income Certificate.pdf",
                size: "1.2 MB"
            },
            {
                name: "Caste Certificate.pdf",
                size: "1.1 MB"
            },
            {
                name: "Marksheet.pdf",
                size: "850 KB"
            },
            {
                name: "Aadhaar Card.pdf",
                size: "500 KB"
            }
        ]
    },


    {
        id: "APP-3013",
        name: "Sneha Kulkarni",
        course: "B.A • Economics",
        type: "caste",
        income: "₹1,20,000",
        marks: "79.8%",
        bank: "ICICI •••• 2290",
        scholarship: "Rural Talent Development Grant",
        submitted: "14 Jul 2026",
        status: "pending",

        documents: [
            {
                name: "Income Certificate.pdf",
                size: "1.2 MB"
            },
            {
                name: "Caste Certificate.pdf",
                size: "1.1 MB"
            },
            {
                name: "Marksheet.pdf",
                size: "850 KB"
            },
            {
                name: "Aadhaar Card.pdf",
                size: "500 KB"
            }
        ]
    },


    {
        id: "APP-3014",
        name: "Mohammed Arif",
        course: "B.Tech • Electrical Engineering",
        type: "income",
        income: "₹1,60,000",
        marks: "83.0%",
        bank: "Axis •••• 5567",
        scholarship: "STEM Future Leaders Fund",
        submitted: "15 Jul 2026",
        status: "pending",

        documents: [
            {
                name: "Income Certificate.pdf",
                size: "1.2 MB"
            },
            {
                name: "Caste Certificate.pdf",
                size: "1.1 MB"
            },
            {
                name: "Marksheet.pdf",
                size: "850 KB"
            },
            {
                name: "Aadhaar Card.pdf",
                size: "500 KB"
            }
        ]
    },


    {
        id: "APP-3015",
        name: "Priya Sharma",
        course: "B.Tech • Computer Science",
        type: "marks",
        income: "₹2,10,000",
        marks: "94.6%",
        bank: "SBI •••• 9012",
        scholarship: "National Merit Excellence Award",
        submitted: "16 Jul 2026",
        status: "pending",

        documents: [
            {
                name: "Income Certificate.pdf",
                size: "1.2 MB"
            },
            {
                name: "Caste Certificate.pdf",
                size: "1.1 MB"
            },
            {
                name: "Marksheet.pdf",
                size: "850 KB"
            },
            {
                name: "Aadhaar Card.pdf",
                size: "500 KB"
            }
        ]
    },


    {
        id: "APP-3009",
        name: "Karan Mehta",
        course: "B.Com • Accounting & Finance",
        type: "income",
        income: "₹1,45,000",
        marks: "88.0%",
        bank: "SBI •••• 3346",
        scholarship: "Merit-cum-Means Scholarship",
        submitted: "08 Jul 2026",
        status: "approved",
        reviewedBy: "Verifier #04",
        reviewedOn: "10 Jul 2026",

        remark:
            "All documents verified against originals. Income certificate matches declared bracket.",

        documents: [
            {
                name: "Income Certificate.pdf",
                size: "1.2 MB"
            },
            {
                name: "Caste Certificate.pdf",
                size: "1.1 MB"
            },
            {
                name: "Marksheet.pdf",
                size: "850 KB"
            },
            {
                name: "Aadhaar Card.pdf",
                size: "500 KB"
            }
        ]
    },


    {
        id: "APP-3010",
        name: "Fatima Sheikh",
        course: "B.A • English Literature",
        type: "marks",
        income: "₹1,95,000",
        marks: "89.5%",
        bank: "HDFC •••• 6621",
        scholarship: "National Merit Excellence Award",
        submitted: "09 Jul 2026",
        status: "approved",
        reviewedBy: "Verifier #04",
        reviewedOn: "11 Jul 2026",

        remark:
            "Marksheet cross-checked with board results portal. No discrepancies found.",

        documents: [
            {
                name: "Income Certificate.pdf",
                size: "1.2 MB"
            },
            {
                name: "Caste Certificate.pdf",
                size: "1.1 MB"
            },
            {
                name: "Marksheet.pdf",
                size: "850 KB"
            },
            {
                name: "Aadhaar Card.pdf",
                size: "500 KB"
            }
        ]
    },


    {
        id: "APP-3008",
        name: "Vikram Singh",
        course: "B.Sc • Mathematics",
        type: "caste",
        income: "₹1,05,000",
        marks: "76.2%",
        bank: "PNB •••• 8814",
        scholarship: "Rural Talent Development Grant",
        submitted: "07 Jul 2026",
        status: "rejected",
        reviewedBy: "Verifier #04",
        reviewedOn: "09 Jul 2026",

        remark:
            "Caste certificate is expired. Applicant asked to resubmit a current certificate.",

        documents: [
            {
                name: "Income Certificate.pdf",
                size: "1.2 MB"
            },
            {
                name: "Caste Certificate.pdf",
                size: "1.1 MB"
            },
            {
                name: "Marksheet.pdf",
                size: "850 KB"
            },
            {
                name: "Aadhaar Card.pdf",
                size: "500 KB"
            }
        ]
    }

];


/* ============================================================
   CONSTANTS
============================================================ */

const TYPE_LABELS = {
    income: "Income Certificate",
    marks: "Marks Card",
    caste: "Caste Certificate"
};

const STATUS_LABELS = {
    pending: "Pending",
    approved: "Approved",
    rejected: "Rejected",
    correction: "Correction Requested"
};


/* ============================================================
   API CONFIGURATION
============================================================ */

const API_BASE_URL = "http://localhost:5000/api/verifier";


function getAuthToken() {
    return (
        localStorage.getItem("token") ||
        localStorage.getItem("accessToken") ||
        localStorage.getItem("jwt")
    );
}


async function apiRequest(endpoint, options = {}) {

    const token = getAuthToken();

    const response = await fetch(
        `${API_BASE_URL}${endpoint}`,
        {
            ...options,
            headers: {
                "Content-Type": "application/json",
                ...(token
                    ? {
                        "Authorization": `Bearer ${token}`
                    }
                    : {}),
                ...(options.headers || {})
            }
        }
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error(
            data.message || "API request failed"
        );
    }

    return data;
}




/* ============================================================
   GLOBAL VARIABLES
============================================================ */

let currentApplicationId = null;
let currentFilter = "all";

/* ============================================================
   LOAD APPLICATIONS FROM BACKEND
============================================================ */

async function loadApplications() {
    try {
        const data = await apiRequest("/applications");

        console.log("Applications from backend:", data);

        console.log("Verifier Name:", data.data?.[0]?.verifier_name);
        console.log("Reviewed On:", data.data?.[0]?.reviewed_on);

        if (!data.success) {
            throw new Error(data.message || "Failed to load applications");
        }

        const backendApplications = data.data || [];

        APPLICATIONS = await Promise.all(
    backendApplications.map(async app => {

        const documents =
            await loadApplicationDocuments(
                app.application_id
            );

        return {

    id:
        `APP-${String(
            app.application_id
        ).padStart(4, "0")}`,

    applicationId:
        app.application_id,

    assignmentId:
        app.assignment_id,

    studentId:
        app.student_id,

    course:
        app.course || "-",

    income:
        app.annual_income || "-",

    marks:
        app.marks || "-",

    bank:
        app.bank_account || "-",

    scholarshipId:
        app.scholarship_id,

    name:
        app.student_name ||
        "Student",

    email:
        app.student_email ||
        "-",

    scholarship:
        app.scholarship_name ||
        "Scholarship",

    provider:
        app.provider_name ||
        "-",

    amount:
        app.amount ||
        "-",

    submitted:
        app.application_date
            ? new Date(
                app.application_date
            ).toLocaleDateString(
                "en-GB",
                {
                    day: "2-digit",
                    month: "short",
                    year: "numeric"
                }
            )
            : "-",

    status:
        String(
            app.application_status ||
            "Pending"
        ).toLowerCase(),

    assignmentStatus:
        app.assignment_status,

    remarks:
        app.remarks ||
        "-",

    reviewedBy:
        app.verifier_name ||
        "-",

    reviewedOn:
        app.reviewed_on
            ? new Date(
                app.reviewed_on
            ).toLocaleDateString(
                "en-GB",
                {
                    day: "2-digit",
                    month: "short",
                    year: "numeric"
                }
            )
            : "-",

    documents:
        documents

};

    })
);

        console.log("Formatted applications:", APPLICATIONS);

renderDashboard();
renderVerification();
renderDocumentReview();
renderCompleted();
renderReports();

    } catch (error) {
        console.error("Failed to load applications:", error);

        showToast(
            error.message || "Failed to load applications",
            "error"
        );
    }
}

async function loadApplicationDocuments(applicationId) {
    try {
        const data = await apiRequest(
            `/applications/${applicationId}/documents`
        );

        console.log("Documents from backend:", data);

        if (!data.success) {
            throw new Error(
                data.message || "Failed to load documents"
            );
        }

        return data.data || [];

    } catch (error) {
        console.error(
            "Failed to load application documents:",
            error
        );

        return [];
    }
}

async function loadApplicationHistory(applicationId) {
    try {
        const data = await apiRequest(
            `/applications/${applicationId}/history`
        );

        console.log("Application history:", data);

        if (!data.success) {
            throw new Error(
                data.message || "Failed to load application history"
            );
        }

        return data.data || [];

    } catch (error) {
        console.error(
            "Failed to load application history:",
            error
        );

        return [];
    }
}

/* ============================================================
   HELPER FUNCTIONS
============================================================ */

function escapeHtml(value) {

    const div = document.createElement("div");

    div.textContent = value ?? "";

    return div.innerHTML;
}


function getStats() {

    return {

        total: APPLICATIONS.length,

        pending: APPLICATIONS.filter(
            app => app.status === "pending"
        ).length,

        approved: APPLICATIONS.filter(
            app => app.status === "approved"
        ).length,

        rejected: APPLICATIONS.filter(
            app => app.status === "rejected"
        ).length,

        correction: APPLICATIONS.filter(
            app => app.status === "correction"
        ).length

    };
}


/* ============================================================
   PAGE TITLES
============================================================ */

const pageTitles = {

    dashboard: {
        title: "Dashboard",
        subtitle: "Verification activity at a glance"
    },

    verification: {
        title: "Verification Queue",
        subtitle: "Review pending scholarship applications"
    },

    "document-review": {
        title: "Document Review",
        subtitle: "Inspect submitted scholarship documents"
    },

    completed: {
        title: "Completed",
        subtitle: "Previously reviewed applications"
    },

    reports: {
        title: "Reports",
        subtitle: "Verification activity at a glance"
    }

};


/* ============================================================
   NAVIGATION
============================================================ */

function navigateTo(page) {

    document
        .querySelectorAll(".page-section")
        .forEach(section => {

            section.classList.remove("active");

        });


    const target =
        document.getElementById(page);


    if (target) {

        target.classList.add("active");

    }


    document
        .querySelectorAll(".nav-link[data-page]")
        .forEach(link => {

            link.classList.toggle(
                "active",
                link.dataset.page === page
            );

        });


    const info = pageTitles[page];


    if (info) {

        const title =
            document.getElementById("topbarTitle");

        const subtitle =
            document.getElementById(
                "topbarSubtitle"
            );


        if (title) {
            title.textContent = info.title;
        }


        if (subtitle) {
            subtitle.textContent = info.subtitle;
        }

    }


    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


/* ============================================================
   SIDEBAR EVENTS
============================================================ */

function setupNavigation() {

    document
        .querySelectorAll(".nav-link[data-page]")
        .forEach(link => {

            link.addEventListener(
                "click",
                () => {

                    navigateTo(link.dataset.page);

                }
            );

        });

}


/* ============================================================
   PENDING BADGES
============================================================ */

function syncPendingBadges() {

    const count =
        getStats().pending;


    document
        .querySelectorAll(
            "[data-pending-badge]"
        )
        .forEach(element => {

            element.textContent = count;

        });


    const queueCount =
        document.getElementById(
            "queueCount"
        );


    if (queueCount) {

        queueCount.textContent = count;

    }

}


/* ============================================================
   TOAST MESSAGE
============================================================ */

function showToast(
    message,
    type = "success"
) {

    const toast =
        document.getElementById("toast");

    const toastMessage =
        document.getElementById(
            "toastMessage"
        );

    const toastIcon =
        document.getElementById(
            "toastIcon"
        );


    if (!toast || !toastMessage) {
        return;
    }


    toastMessage.textContent = message;


    if (toastIcon) {

        if (type === "success") {

            toastIcon.innerHTML =
                '<i class="fa-solid fa-check"></i>';

        }
        else if (type === "error") {

            toastIcon.innerHTML =
                '<i class="fa-solid fa-xmark"></i>';

        }
        else {

            toastIcon.innerHTML =
                '<i class="fa-solid fa-triangle-exclamation"></i>';

        }

    }


    toast.className =
        "toast show " + type;


    clearTimeout(
        window.toastTimer
    );


    window.toastTimer =
        setTimeout(() => {

            toast.classList.remove(
                "show"
            );

        }, 3000);

}


/* ============================================================
   DASHBOARD
============================================================ */

function renderDashboard() {

    const stats =
        getStats();


    const dashboardStats =
        document.getElementById(
            "dashboardStats"
        );


    if (!dashboardStats) {
        return;
    }


    dashboardStats.innerHTML = `

        <div class="stat-card">

            <div class="stat-icon primary">
                <i class="fa-solid fa-layer-group"></i>
            </div>

            <div class="stat-value">
                ${stats.total}
            </div>

            <div class="stat-label">
                Total Applications
            </div>

        </div>


        <div class="stat-card">

            <div class="stat-icon warning">
                <i class="fa-solid fa-hourglass-half"></i>
            </div>

            <div class="stat-value">
                ${stats.pending}
            </div>

            <div class="stat-label">
                Awaiting Review
            </div>

        </div>


        <div class="stat-card">

            <div class="stat-icon success">
                <i class="fa-solid fa-circle-check"></i>
            </div>

            <div class="stat-value">
                ${stats.approved}
            </div>

            <div class="stat-label">
                Approved
            </div>

        </div>


        <div class="stat-card">

            <div class="stat-icon danger">
                <i class="fa-solid fa-circle-xmark"></i>
            </div>

            <div class="stat-value">
                ${stats.rejected}
            </div>

            <div class="stat-label">
                Rejected
            </div>

        </div>

    `;


    const pending =
        APPLICATIONS
            .filter(
                app => app.status === "pending"
            )
            .slice(0, 4);


    const pendingContainer =
        document.getElementById(
            "dashboardPending"
        );


    if (pendingContainer) {

        if (pending.length === 0) {

            pendingContainer.innerHTML = `

                <div class="no-results">

                    <div class="empty-icon">
                        <i class="fa-solid fa-circle-check"></i>
                    </div>

                    <h3>
                        No pending applications
                    </h3>

                    <p>
                        All applications have been reviewed.
                    </p>

                </div>

            `;

        }
        else {

            pendingContainer.innerHTML =
                pending.map(app => `

                    <div style="
                        display:flex;
                        justify-content:space-between;
                        align-items:center;
                        gap:10px;
                        padding:12px 0;
                        border-bottom:1px solid var(--border);
                    ">

                        <div>

                            <strong style="font-size:11px;">
                                ${escapeHtml(app.name)}
                            </strong>

                            <div style="
                                color:var(--muted);
                                font-size:9px;
                                margin-top:3px;
                            ">

                                ${escapeHtml(app.id)}
                                •
                                ${escapeHtml(app.scholarship)}

                            </div>

                        </div>


                        <button
                            class="view-btn"
                            onclick="openReview('${app.id}')"
                        >

                            <i class="fa-solid fa-eye"></i>
                            Review

                        </button>

                        

                    </div>

                `).join("");

        }

    }


    const recent =
        APPLICATIONS
            .filter(
                app => app.status !== "pending"
            )
            .slice(-4)
            .reverse();


    const recentContainer =
        document.getElementById(
            "recentDecisions"
        );


    if (recentContainer) {

        recentContainer.innerHTML =
            recent.length

                ? recent.map(app => `

                    <div style="
                        padding:12px 0;
                        border-bottom:1px solid var(--border);
                    ">

                        <div style="
                            display:flex;
                            justify-content:space-between;
                            gap:10px;
                        ">

                            <strong style="font-size:11px;">
                                ${escapeHtml(app.name)}
                            </strong>

                            <span
                                class="status ${app.status}"
                            >
                                ${STATUS_LABELS[app.status]}
                            </span>

                        </div>

                        <div style="
                            color:var(--muted);
                            font-size:9px;
                            margin-top:4px;
                        ">

                            ${escapeHtml(app.id)}
                            •
                            ${escapeHtml(
                                app.reviewedOn || ""
                            )}

                        </div>

                    </div>

                `).join("")

                : `
                    <div class="empty-note">
                        No completed reviews yet.
                    </div>
                `;

    }

}

/* ============================================================
   REPORTS
============================================================ */



/* ============================================================
   COMPLETED APPLICATIONS
============================================================ */

function renderCompleted() {

    const statsContainer =
        document.getElementById("completedStats");

    const tableBody =
        document.getElementById("completedTable");

    if (!statsContainer || !tableBody) {
        return;
    }

    // Approved applications
    const approved =
        APPLICATIONS.filter(
            app => app.status === "approved"
        );

    // Rejected applications
    const rejected =
        APPLICATIONS.filter(
            app => app.status === "rejected"
        );

    // Total completed reviews
    const completed =
        APPLICATIONS.filter(
            app =>
                app.status === "approved" ||
                app.status === "rejected"
        );


    /* =========================
       STATS
    ========================= */

    statsContainer.innerHTML = `

        <div class="stat-card">

            <div class="stat-icon success">
                <i class="fa-solid fa-circle-check"></i>
            </div>

            <div class="stat-value">
                ${approved.length}
            </div>

            <div class="stat-label">
                Approved
            </div>

        </div>


        <div class="stat-card">

            <div class="stat-icon danger">
                <i class="fa-solid fa-circle-xmark"></i>
            </div>

            <div class="stat-value">
                ${rejected.length}
            </div>

            <div class="stat-label">
                Rejected
            </div>

        </div>


        <div class="stat-card">

            <div class="stat-icon primary">
                <i class="fa-solid fa-list-check"></i>
            </div>

            <div class="stat-value">
                ${completed.length}
            </div>

            <div class="stat-label">
                Completed Reviews
            </div>

        </div>

    `;


    /* =========================
       REVIEW HISTORY TABLE
    ========================= */

    if (completed.length === 0) {

        tableBody.innerHTML = `
            <tr>
                <td colspan="7" class="empty-note">
                    No completed applications.
                </td>
            </tr>
        `;

        return;
    }


    tableBody.innerHTML =
        completed.map(app => `

            <tr>

                <td>
                    ${escapeHtml(app.id)}
                </td>

                <td>
                    ${escapeHtml(app.name)}
                </td>

                <td>
                    ${escapeHtml(app.scholarship)}
                </td>

                <td>
                    <span class="status ${app.status}">
                        ${STATUS_LABELS[app.status]}
                    </span>
                </td>

                <td>
                    ${escapeHtml(app.reviewedBy || "-")}
                </td>

                <td>
                    ${escapeHtml(app.reviewedOn || "-")}
                </td>

                <td>
                    ${escapeHtml(app.remarks || "-")}
                </td>

            </tr>

        `).join("");
}


/* ============================================================
   VERIFICATION QUEUE
============================================================ */

function renderVerification() {

    const searchInput =
        document.getElementById(
            "verificationSearch"
        );


    if (!searchInput) {
        return;
    }


    const search =
        searchInput.value
            .toLowerCase()
            .trim();


    let data = [...APPLICATIONS];

if (currentFilter !== "all") {

    data = data.filter(
        app =>
            app.status === currentFilter
    );

}


    if (search) {

        data =
            data.filter(app => {

                const text = [

                    app.id,
                    app.name,
                    app.course,
                    app.scholarship,
                    TYPE_LABELS[app.type]

                ]
                    .join(" ")
                    .toLowerCase();


                return text.includes(search);

            });

    }


    renderApplicationCards(
        data,
        "verificationList",
        true
    );

}


/* ============================================================
   APPLICATION CARDS
============================================================ */

function renderApplicationCards(
    applications,
    containerId,
    showActions = false
) {

    const container =
        document.getElementById(
            containerId
        );


    if (!container) {
        return;
    }


    if (!applications.length) {

        container.innerHTML = `

            <div class="no-results">

                <div class="empty-icon">

                    <i class="fa-solid fa-magnifying-glass"></i>

                </div>

                <h3>
                    No applications found
                </h3>

                <p>
                    There are no applications matching your search.
                </p>

            </div>

        `;

        return;

    }


    container.innerHTML =
        applications.map(app => `

            <article
                class="application-card"
            >

                <div class="application-header">

                    <div>

                        <div class="application-id">
                            ${escapeHtml(app.id)}
                        </div>

                        <h2>
                            ${escapeHtml(app.name)}
                        </h2>

                        <p>
                            ${escapeHtml(app.course)}
                        </p>

                    </div>


                    <span
                        class="status ${app.status}"
                    >
                        ${STATUS_LABELS[app.status]}
                    </span>

                </div>


                <div class="application-info">

                    <div>

                        <label>
                            Income
                        </label>

                        <strong>
                            ${escapeHtml(app.income)}
                        </strong>

                    </div>


                    <div>

                        <label>
                            Marks
                        </label>

                        <strong>
                            ${escapeHtml(app.marks)}
                        </strong>

                    </div>


                    <div>

                        <label>
                            Bank Account
                        </label>

                        <strong>
                            ${escapeHtml(app.bank)}
                        </strong>

                    </div>


                    <div>

                        <label>
                            Scholarship
                        </label>

                        <strong>
                            ${escapeHtml(app.scholarship)}
                        </strong>

                    </div>

                </div>


                <!-- DOCUMENTS -->

                <div class="documents">

                    ${app.documents.map(
                        (doc, index) => `

                            <div class="document">

                                <div class="document-icon">

                                    <i class="fa-solid fa-file-pdf"></i>

                                </div>


                                <div>

                                    <strong>
                                        ${escapeHtml(doc.name)}
                                    </strong>

                                    <small>
                                        ${escapeHtml(doc.size)}
                                    </small>

                                </div>


                                <button
    class="view-btn"
    type="button"
    onclick="
        viewApplicationDocument(
            ${app.applicationId},
            ${index}
        )
    "
>
    <i class="fa-solid fa-eye"></i>
    View
</button>

                            </div>

                        `
                    ).join("")}

                </div>


                <div class="application-footer">

                    <span>

                        Submitted
                        ${escapeHtml(
                            app.submitted
                        )}

                    </span>


                    <div class="action-buttons">

                        <button
                            class="verify-btn secondary"
                            onclick="
                                openReview(
                                    '${app.id}'
                                )
                            "
                        >

                            <i class="fa-solid fa-clipboard-check"></i>
                            Review

                        </button>


                        ${
                            showActions
                                ? `

                                    <button
                                        class="verify-btn success"
                                        onclick="
                                            quickDecision(
                                                '${app.id}',
                                                'approved'
                                            )
                                        "
                                    >

                                        <i class="fa-solid fa-check"></i>
                                        Approve

                                    </button>


                                    <button
                                        class="verify-btn danger"
                                        onclick="
                                            quickDecision(
                                                '${app.id}',
                                                'rejected'
                                            )
                                        "
                                    >

                                        <i class="fa-solid fa-xmark"></i>
                                        Reject

                                    </button>

                                `
                                : ""
                        }

                    </div>

                </div>

            </article>

        `).join("");

}

async function viewApplicationDocument(
    applicationId,
    index
) {

    try {

        const data = await apiRequest(
            `/applications/${applicationId}/documents`
        );

        if (!data.success) {
            throw new Error(
                data.message ||
                "Failed to load documents"
            );
        }

        const documents =
            data.data || [];

        if (!documents[index]) {

            showToast(
                "Document not found.",
                "error"
            );

            return;
        }

        const document =
            documents[index];

        const fileUrl =
            `http://localhost:5000/${document.file_path}`;

        window.open(
            fileUrl,
            "_blank"
        );

    } catch (error) {

        console.error(
            "Failed to open document:",
            error
        );

        showToast(
            error.message ||
            "Failed to open document",
            "error"
        );
    }
}


/* ============================================================
   DOCUMENT REVIEW
============================================================ */

function renderDocumentReview() {

    const searchInput =
        document.getElementById(
            "documentSearch"
        );


    if (!searchInput) {
        return;
    }


    const search =
        searchInput.value
            .toLowerCase()
            .trim();


    let data = [...APPLICATIONS];

if (currentFilter !== "all") {

    data = data.filter(
        app =>
            app.status === currentFilter
    );

}

    if (search) {

        data =
            data.filter(app => {

                const docs =
                    app.documents
                        .map(
                            doc => doc.name
                        )
                        .join(" ");


                const text = [

                    app.id,
                    app.name,
                    app.scholarship,
                    docs

                ]
                    .join(" ")
                    .toLowerCase();


                return text.includes(search);

            });

    }


    const container =
        document.getElementById(
            "documentReviewList"
        );


    if (!container) {
        return;
    }


    if (!data.length) {

        container.innerHTML = `

            <div class="no-results">

                <div class="empty-icon">

                    <i class="fa-solid fa-folder-open"></i>

                </div>

                <h3>
                    No documents found
                </h3>

                <p>
                    No pending application documents
                    match your search.
                </p>

            </div>

        `;

        return;

    }


    container.innerHTML =
        data.map(app => `

            <article
                class="application-card"
            >

                <div class="application-header">

                    <div>

                        <div class="application-id">
                            ${escapeHtml(app.id)}
                        </div>

                        <h2>
                            ${escapeHtml(app.name)}
                        </h2>

                        <p>
                            ${escapeHtml(
                                app.scholarship
                            )}
                        </p>

                    </div>


                    <span class="status pending">
                        Pending Review
                    </span>

                </div>


                <div
                    class="documents"
                    style="padding-top:20px;"
                >

                    ${app.documents.map(
                        (doc, index) => `

                            <div class="document">

                                <div class="document-icon">

                                    <i class="fa-solid fa-file-lines"></i>

                                </div>


                                <div>

                                    <strong>
                                        ${escapeHtml(
                                            doc.name
                                        )}
                                    </strong>

                                    <small>
                                        ${escapeHtml(
                                            doc.size
                                        )}
                                    </small>

                                </div>


                                <button 
    class="view-btn" 
    type="button"
    onclick="viewApplicationDocument(
        ${app.applicationId},
        ${index}
    )"
>
    <i class="fa-solid fa-eye"></i>
    Open
</button>

                            </div>

                        `
                    ).join("")}

                </div>


                <div class="application-footer">

                    <span>
                        ${escapeHtml(
                            app.course
                        )}
                    </span>


                    <button
    class="verify-btn primary"
    type="button"
    onclick="openDocumentReview('${app.id}')"
>
    <i class="fa-solid fa-file-circle-check"></i>
    Review Documents
</button>

                </div>

            </article>

        `).join("");

}


/* ============================================================
   COMPLETED APPLICATIONS
============================================================ */

function renderCompleted() {

    const stats =
        getStats();


    const statsContainer =
        document.getElementById(
            "completedStats"
        );


    if (statsContainer) {

        statsContainer.innerHTML = `

            <div class="stat-card">

                <div class="stat-icon success">

                    <i class="fa-solid fa-circle-check"></i>

                </div>

                <div class="stat-value">
                    ${stats.approved}
                </div>

                <div class="stat-label">
                    Approved
                </div>

            </div>


            <div class="stat-card">

                <div class="stat-icon danger">

                    <i class="fa-solid fa-circle-xmark"></i>

                </div>

                <div class="stat-value">
                    ${stats.rejected}
                </div>

                <div class="stat-label">
                    Rejected
                </div>

            </div>


            


            <div class="stat-card">

                <div class="stat-icon primary">

                    <i class="fa-solid fa-chart-column"></i>

                </div>

                <div class="stat-value">

                    ${
                        stats.approved +
                        stats.rejected +
                        stats.correction
                    }

                </div>

                <div class="stat-label">
                    Completed Reviews
                </div>

            </div>

        `;

    }


    const completed =
        APPLICATIONS.filter(
            app =>
                app.status !== "pending"
        );


    const table =
        document.getElementById(
            "completedTable"
        );


    if (!table) {
        return;
    }


    if (!completed.length) {

        table.innerHTML = `

            <tr>

                <td
                    colspan="7"
                    style="text-align:center;"
                >

                    No completed applications.

                </td>

            </tr>

        `;

        return;

    }


    table.innerHTML =
        completed.map(app => `

            <tr>

                <td>
                    <strong>
                        ${escapeHtml(app.id)}
                    </strong>
                </td>

                <td class="cell-name">
                    ${escapeHtml(app.name)}
                </td>

                <td>
                    ${escapeHtml(
                        app.scholarship
                    )}
                </td>

                <td>

                    <span
                        class="status ${app.status}"
                    >
                        ${STATUS_LABELS[app.status]}
                    </span>

                </td>

                <td>
                    ${escapeHtml(
                        app.reviewedBy || "-"
                    )}
                </td>

                <td>
                    ${escapeHtml(
                        app.reviewedOn || "-"
                    )}
                </td>

                <td>
                    ${escapeHtml(
                        app.remark || "-"
                    )}
                </td>

            </tr>

        `).join("");

}


/* ============================================================
   REPORTS
============================================================ */

function renderReports() {

    const stats =
        getStats();


    const reportStats =
        document.getElementById(
            "reportStats"
        );


    const approvalRate =
        stats.total > 0
            ? Math.round(
                (
                    stats.approved /
                    stats.total
                ) * 100
            )
            : 0;


    if (reportStats) {

        reportStats.innerHTML = `

            <div class="stat-card">

                <div class="stat-icon primary">

                    <i class="fa-solid fa-layer-group"></i>

                </div>

                <div class="stat-value">
                    ${stats.total}
                </div>

                <div class="stat-label">
                    Total Applications
                </div>

            </div>


            <div class="stat-card">

                <div class="stat-icon success">

                    <i class="fa-solid fa-circle-check"></i>

                </div>

                <div class="stat-value">
                    ${approvalRate}%
                </div>

                <div class="stat-label">
                    Approval Rate
                </div>

            </div>


            <div class="stat-card">

                <div class="stat-icon warning">

                    <i class="fa-solid fa-hourglass-half"></i>

                </div>

                <div class="stat-value">
                    ${stats.pending}
                </div>

                <div class="stat-label">
                    Awaiting Review
                </div>

            </div>


            <div class="stat-card">

                <div class="stat-icon danger">

                    <i class="fa-solid fa-circle-xmark"></i>

                </div>

                <div class="stat-value">
                    ${stats.rejected}
                </div>

                <div class="stat-label">
                    Rejected
                </div>

            </div>

        `;

    }


    /* --------------------------------------------------------
       DOCUMENT TYPE COUNTS
    -------------------------------------------------------- */

    const typeCounts = {

        income: 0,
        marks: 0,
        caste: 0

    };


    APPLICATIONS.forEach(
        app => {

            if (
                Object.prototype.hasOwnProperty.call(
                    typeCounts,
                    app.type
                )
            ) {

                typeCounts[app.type]++;

            }

        }
    );


    const maxType =
        Math.max(
            ...Object.values(typeCounts),
            1
        );


    const typeChart =
        document.getElementById(
            "typeChart"
        );


    if (typeChart) {

        typeChart.innerHTML =
            Object.entries(typeCounts)
                .map(
                    ([type, count]) => `

                        <div class="bar-row">

                            <div class="bar-label">
                                ${escapeHtml(
                                    TYPE_LABELS[type]
                                )}
                            </div>

                            <div class="bar-track">

                                <div
                                    class="bar-fill"
                                    style="
                                        width:${
                                            (count / maxType) * 100
                                        }%;
                                        background:var(--primary);
                                    "
                                ></div>

                            </div>

                            <div class="bar-value">
                                ${count}
                            </div>

                        </div>

                    `
                )
                .join("");

    }


    /* --------------------------------------------------------
       SCHOLARSHIP COUNTS
    -------------------------------------------------------- */

    const scholarshipCounts = {};


    APPLICATIONS.forEach(
        app => {

            scholarshipCounts[
                app.scholarship
            ] =
                (
                    scholarshipCounts[
                        app.scholarship
                    ] || 0
                ) + 1;

        }
    );


    const maxScholarship =
        Math.max(
            ...Object.values(
                scholarshipCounts
            ),
            1
        );


    const scholarshipChart =
        document.getElementById(
            "scholarshipChart"
        );


    if (scholarshipChart) {

        scholarshipChart.innerHTML =
            Object.entries(
                scholarshipCounts
            )
            .map(
                ([name, count]) => `

                    <div class="bar-row">

                        <div class="bar-label">
                            ${escapeHtml(name)}
                        </div>

                        <div class="bar-track">

                            <div
                                class="bar-fill"
                                style="
                                    width:${
                                        (
                                            count /
                                            maxScholarship
                                        ) * 100
                                    }%;
                                    background:var(--info);
                                "
                            ></div>

                        </div>

                        <div class="bar-value">
                            ${count}
                        </div>

                    </div>

                `
            )
            .join("");

    }


    /* --------------------------------------------------------
       DONUT CHART
    -------------------------------------------------------- */

    const pendingPct =
        stats.total > 0
            ? (
                stats.pending /
                stats.total
            ) * 100
            : 0;


    const approvedPct =
        stats.total > 0
            ? (
                stats.approved /
                stats.total
            ) * 100
            : 0;


    const rejectedPct =
        stats.total > 0
            ? (
                stats.rejected /
                stats.total
            ) * 100
            : 0;


    const first =
        pendingPct;


    const second =
        pendingPct +
        approvedPct;


    const donut =
        document.getElementById(
            "donut"
        );


    if (donut) {

        donut.style.background =

            `conic-gradient(
                var(--warning) 0% ${first}%,
                var(--success) ${first}% ${second}%,
                var(--danger) ${second}% 100%
            )`;

    }


    const donutTotal =
        document.getElementById(
            "donutTotal"
        );


    if (donutTotal) {

        donutTotal.textContent =
            stats.total;

    }


    const donutLegend =
        document.getElementById(
            "donutLegend"
        );


    if (donutLegend) {

        donutLegend.innerHTML = `

            <div class="legend-item">

                <span
                    class="legend-dot"
                    style="
                        background:var(--warning)
                    "
                ></span>

                Pending
                (${stats.pending})

            </div>


            <div class="legend-item">

                <span
                    class="legend-dot"
                    style="
                        background:var(--success)
                    "
                ></span>

                Approved
                (${stats.approved})

            </div>


            <div class="legend-item">

                <span
                    class="legend-dot"
                    style="
                        background:var(--danger)
                    "
                ></span>

                Rejected
                (${stats.rejected})

            </div>

        `;

    }

}

function exportReportCSV() {

    if (!APPLICATIONS || APPLICATIONS.length === 0) {
        alert("No application data available to export.");
        return;
    }

    const headers = [
        "Application ID",
        "Student",
        "Scholarship",
        "Status",
        "Verifier",
        "Reviewed Date",
        "Remark"
    ];

    const rows = APPLICATIONS.map(app => [

        app.id || "-",

        app.name || "-",

        app.scholarship || "-",

        app.status
            ? app.status.charAt(0).toUpperCase() +
              app.status.slice(1)
            : "-",

        app.reviewedBy || "-",

        app.reviewedOn || "-",

        app.remarks || "-"

    ]);

    const csvContent = [
        headers,
        ...rows
    ]
        .map(row =>
            row.map(value =>
                `"${String(value).replace(/"/g, '""')}"`
            ).join(",")
        )
        .join("\n");


    const blob = new Blob(
        [csvContent],
        {
            type: "text/csv;charset=utf-8;"
        }
    );


    const url =
        URL.createObjectURL(blob);


    const link =
        document.createElement("a");


    link.href = url;

    link.download =
        "ScholarBridge_Report.csv";


    document.body.appendChild(link);

    link.click();

    document.body.removeChild(link);

    URL.revokeObjectURL(url);


    if (typeof showToast === "function") {

        showToast(
            "Report exported successfully.",
            "success"
        );

    }

}

function printReport() {

    window.print();

}



/* ============================================================
   REVIEW MODAL
============================================================ */

async function openReview(id) {

    const app =
        APPLICATIONS.find(
            item => item.id === id
        );


    if (!app) {
        return;
    }


    currentApplicationId =
        id;


    const modalTitle =
        document.getElementById(
            "modalTitle"
        );


    const modalSubtitle =
        document.getElementById(
            "modalSubtitle"
        );


    if (modalTitle) {

        modalTitle.textContent =
            app.name;

    }


    if (modalSubtitle) {

    modalSubtitle.textContent =
        `${app.id} • ${app.scholarship}`;

}


    const modalDetails =
        document.getElementById(
            "modalDetails"
        );


    if (modalDetails) {

        modalDetails.innerHTML = `

            <div>

                <label>
                    Application ID
                </label>

                <strong>
                    ${escapeHtml(app.id)}
                </strong>

            </div>


            <div>

                <label>
                    Applicant
                </label>

                <strong>
                    ${escapeHtml(app.name)}
                </strong>

            </div>


            <div>

                <label>
                    Course
                </label>

                <strong>
                    ${escapeHtml(app.course)}
                </strong>

            </div>


            <div>

                <label>
                    Income
                </label>

                <strong>
                    ${escapeHtml(app.income)}
                </strong>

            </div>


            <div>

                <label>
                    Marks
                </label>

                <strong>
                    ${escapeHtml(app.marks)}
                </strong>

            </div>


            <div>

                <label>
                    Bank Account
                </label>

                <strong>
                    ${escapeHtml(app.bank)}
                </strong>

            </div>


            <div>

                <label>
                    Scholarship
                </label>

                <strong>
                    ${escapeHtml(
                        app.scholarship
                    )}
                </strong>

            </div>


            <div>

                <label>
                    Submitted
                </label>

                <strong>
                    ${escapeHtml(
                        app.submitted
                    )}
                </strong>

            </div>


        `;

    }


    const modalDocuments =
        document.getElementById(
            "modalDocuments"
        );


    if (modalDocuments) {

    modalDocuments.innerHTML = `
        <div class="empty-note">
            Loading documents...
        </div>
    `;

    const documents =
        await loadApplicationDocuments(
            app.applicationId
        );

    app.documents = documents;

    if (documents.length === 0) {

        modalDocuments.innerHTML = `
            <div class="empty-note">
                No documents found for this application.
            </div>
        `;

    } else {

        modalDocuments.innerHTML =
    documents.map(doc => {

        const fileUrl =
            `http://localhost:5000/${doc.file_path}`;

        const status =
            String(
                doc.verification_status || "pending"
            ).toLowerCase();

        return `
            <div class="document-preview">

                <div class="pdf-icon">
                    <i class="fa-solid fa-file-pdf"></i>
                </div>

                <div class="document-preview-info">

                    <strong>
                        ${escapeHtml(
                            doc.document_type_name || "Document"
                        )}
                    </strong>

                    <small>
                        ${escapeHtml(
                            doc.file_name || "-"
                        )}
                    </small>

    

                </div>

                <div class="document-actions">

                    <button
                        class="view-document"
                        type="button"
                        onclick="window.open('${fileUrl}', '_blank')"
                    >
                        <i class="fa-solid fa-eye"></i>
                        View
                    </button>

                    

                </div>

            </div>
        `;

    }).join("");

    }

}


    document
        .querySelectorAll(
            ".verification-check"
        )
        .forEach(
            checkbox => {

                checkbox.checked =
                    false;

            }
        );


    const reviewRemark =
        document.getElementById(
            "reviewRemark"
        );


    if (reviewRemark) {

        reviewRemark.value = app.remarks || "";

    }


    const reviewModal =
        document.getElementById(
            "reviewModal"
        );


    if (reviewModal) {

        reviewModal.classList.add(
            "show"
        );

    }


    document.body.style.overflow =
        "hidden";

}

async function verifyDocumentFromModal(documentId) {
    try {

        const remarkElement =
            document.getElementById("reviewRemark");

        const remarks =
            remarkElement
                ? remarkElement.value.trim()
                : "";

        const data = await apiRequest(
            `/documents/${documentId}/verify`,
            {
                method: "PUT",
                body: JSON.stringify({
                    remarks: remarks
                })
            }
        );

        console.log("Verify document response:", data);

        if (!data.success) {
            throw new Error(
                data.message || "Failed to verify document"
            );
        }

        showToast(
            "Document verified successfully",
            "success"
        );

        await openReview(currentApplicationId);

    } catch (error) {

        console.error(
            "Failed to verify document:",
            error
        );

        showToast(
            error.message || "Failed to verify document",
            "error"
        );
    }
}


async function rejectDocumentFromModal(documentId) {
    try {

        const remarkElement =
            document.getElementById("reviewRemark");

        const remarks =
            remarkElement
                ? remarkElement.value.trim()
                : "";

        const data = await apiRequest(
            `/documents/${documentId}/reject`,
            {
                method: "PUT",
                body: JSON.stringify({
                    remarks: remarks
                })
            }
        );

        console.log("Reject document response:", data);

        if (!data.success) {
            throw new Error(
                data.message || "Failed to reject document"
            );
        }

        showToast(
            "Document rejected successfully",
            "success"
        );

        await openReview(currentApplicationId);

    } catch (error) {

        console.error(
            "Failed to reject document:",
            error
        );

        showToast(
            error.message || "Failed to reject document",
            "error"
        );
    }
}




/* ============================================================
   CLOSE MODAL
============================================================ */

function closeModal() {

    const reviewModal =
        document.getElementById(
            "reviewModal"
        );


    if (reviewModal) {

        reviewModal.classList.remove(
            "show"
        );

    }


    document.body.style.overflow =
        "";


    currentApplicationId =
        null;

}


/* ============================================================
   MODAL BACKGROUND CLICK
============================================================ */

function setupModalEvents() {

    const reviewModal =
        document.getElementById(
            "reviewModal"
        );


    if (!reviewModal) {
        return;
    }


    reviewModal.addEventListener(
        "click",
        event => {

            if (
                event.target ===
                reviewModal
            ) {

                closeModal();

            }

        }
    );

}


/* ============================================================
   ESCAPE KEY
============================================================ */

function setupEscapeKey() {

    document.addEventListener(
        "keydown",
        event => {

            if (
                event.key === "Escape"
            ) {

                closeModal();

            }

        }
    );

}


/* ============================================================
   DOCUMENT PREVIEW
============================================================ */

function previewDocument(
    id,
    index
) {

    const app =
        APPLICATIONS.find(
            item => item.id === id
        );


    if (
        !app ||
        !app.documents ||
        !app.documents[index]
    ) {

        return;

    }


    const doc =
        app.documents[index];


    showToast(
        `${doc.name} selected for ${app.name}`,
        "success"
    );

}


/* ============================================================
   PROCESS APPLICATION
============================================================ */

async function processApplication(newStatus) {

    if (!currentApplicationId) {
        return;
    }

    const app = APPLICATIONS.find(
        item => item.id === currentApplicationId
    );

    if (!app) {
        return;
    }

    const checks = [
        ...document
        .querySelectorAll(
            ".verification-check"
        )
    ];

    /* APPROVE */

    if (newStatus === "approved") {

        const allChecked =
            checks.length > 0 &&
            checks.every(
                checkbox => checkbox.checked
            );

        if (!allChecked) {

            showToast(
                "Complete all verification checklist items before approving.",
                "warning"
            );

            return;
        }
    }

    const remarkElement =
        document.getElementById("reviewRemark");

    const remark =
        remarkElement
            ? remarkElement.value.trim()
            : "";

    /* REJECT / CORRECTION */

    if (
        (
            newStatus === "rejected" ||
            newStatus === "correction"
        ) &&
        !remark
    ) {

        showToast(
            "Please enter a remark for this decision.",
            "warning"
        );

        if (remarkElement) {
            remarkElement.focus();
        }

        return;
    }

    /* BACKEND API */

    try {

        let endpoint = "";

        if (newStatus === "approved") {
            endpoint =
                `/applications/${app.applicationId}/approve`;
        }
        else if (newStatus === "rejected") {
            endpoint =
                `/applications/${app.applicationId}/reject`;
        }
        else {
            showToast(
                "Invalid application status.",
                "error"
            );

            return;
        }

        const data = await apiRequest(
            endpoint,
            {
                method: "PUT",
                body: JSON.stringify({
                    remarks:
                        remark ||
                        "All documents verified successfully."
                })
            }
        );

        console.log(
            "Application decision response:",
            data
        );

        if (!data.success) {
            throw new Error(
                data.message ||
                "Failed to update application"
            );
        }

        showToast(
            `${app.name} marked as ${STATUS_LABELS[newStatus]}.`,
            newStatus === "rejected"
                ? "error"
                : "success"
        );

        closeModal();

        /* Reload applications from backend */

        await loadApplications();

        renderAll();

        navigateTo("completed");

    }
    catch (error) {

        console.error(
            "Failed to process application:",
            error
        );

        showToast(
            error.message ||
            "Failed to process application",
            "error"
        );
    }
}


/* ============================================================
   QUICK DECISION
============================================================ */

function quickDecision(
    id,
    status
) {

    const app =
        APPLICATIONS.find(
            item => item.id === id
        );


    if (!app) {
        return;
    }


    /* QUICK APPROVE */

    if (
        status === "approved"
    ) {

        const confirmed =
            window.confirm(
                `Approve ${app.name}'s application?`
            );


        if (!confirmed) {
            return;
        }


        app.status =
            "approved";


        app.reviewedBy =
            "Verifier #04";


        app.reviewedOn =
            new Date()
                .toLocaleDateString(
                    "en-GB",
                    {
                        day: "2-digit",
                        month: "short",
                        year: "numeric"
                    }
                );


        app.remark =
            "Application approved after document verification.";


        renderAll();


        showToast(
            `${app.name} approved successfully.`,
            "success"
        );

    }


    /* QUICK REJECT */

    else if (
        status === "rejected"
    ) {

        openReview(id);


        showToast(
            "Enter a remark before rejecting the application.",
            "warning"
        );

    }

}


/* ============================================================
   SEARCH EVENTS
============================================================ */

function setupSearch() {

    const verificationSearch =
        document.getElementById(
            "verificationSearch"
        );


    const documentSearch =
        document.getElementById(
            "documentSearch"
        );


    if (verificationSearch) {

        verificationSearch.addEventListener(
            "input",
            renderVerification
        );

    }


    if (documentSearch) {

        documentSearch.addEventListener(
            "input",
            renderDocumentReview
        );

    }

}


/* ============================================================
   FILTER EVENTS
============================================================ */

function setupFilters() {

    document
        .querySelectorAll(".filter")
        .forEach(button => {

            button.addEventListener(
                "click",
                () => {

                    document
                        .querySelectorAll(
                            ".filter"
                        )
                        .forEach(btn => {

                            btn.classList.remove(
                                "active"
                            );

                        });


                    button.classList.add(
                        "active"
                    );


                    currentFilter =
                        button.dataset.filter ||
                        "all";


                    renderVerification();

                }
            );

        });

}


/* ============================================================
   LOGOUT
============================================================ */

// function setupLogout() {

//     const logoutBtn =
//         document.getElementById(
//             "logoutBtn"
//         );


//     if (!logoutBtn) {
//         return;
//     }


//     logoutBtn.addEventListener(
//         "click",
//         event => {

//             event.preventDefault();


//             const confirmed =
//                 window.confirm(
//                     "Are you sure you want to logout?"
//                 );


//             if (confirmed) {

//                 showToast(
//                     "Logout action triggered.",
//                     "success"
//                 );

//             }

//         }
//     );

// }


function setupLogout() {

    const logoutBtn = document.getElementById("logoutBtn");

    if (!logoutBtn) {
        return;
    }

    // Prevent adding the event listener more than once
    if (logoutBtn.dataset.logoutInitialized === "true") {
        return;
    }

    logoutBtn.dataset.logoutInitialized = "true";

    logoutBtn.addEventListener("click", function (event) {

        event.preventDefault();
        event.stopPropagation();

        const confirmed = window.confirm(
            "Are you sure you want to logout?"
        );

        if (confirmed) {

            // Clear login/session data
            localStorage.removeItem("user");
            sessionStorage.clear();

            // Show success message
            showToast(
                "Logged out successfully.",
                "success"
            );

            // Redirect to login page
            setTimeout(function () {
                window.location.href = "../login.html";
            }, 500);
        }
    });
}


document.addEventListener("DOMContentLoaded", function () {

    setupLogout();

    loadApplications();

});


/* ============================================================
   RENDER EVERYTHING
============================================================ */

function renderAll() {

    syncPendingBadges();

    renderDashboard();

    renderVerification();

    renderDocumentReview();

    renderCompleted();

    renderReports();

}


/* ============================================================
   INITIALIZE APPLICATION
============================================================ */

function initializeApp() {
    setupNavigation();
    setupModalEvents();
    setupEscapeKey();
    setupSearch();
    setupFilters();
    setupLogout();

    loadApplications();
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
        initializeApp
    );

}
else {

    initializeApp();

}
async function openDocumentReview(id) {

    const app = APPLICATIONS.find(
        item => item.id === id
    );

    if (!app) {
        return;
    }

    const documents = await loadApplicationDocuments(
        app.applicationId
    );

    const modal = document.getElementById(
        "documentReviewModal"
    );

    if (!modal) {
        return;
    }

    document.getElementById(
        "documentReviewTitle"
    ).textContent = app.name;

    document.getElementById(
        "documentReviewSubtitle"
    ).textContent =
        `${app.id} • ${app.scholarship}`;

    const container = document.getElementById(
        "documentReviewDocuments"
    );

    if (!documents.length) {

        container.innerHTML = `
            <div class="empty-note">
                No documents found.
            </div>
        `;

    } else {

        container.innerHTML = documents.map(doc => {

            const fileUrl =
                `http://localhost:5000/${doc.file_path}`;

            return `
                <div class="document-preview">

                    <div class="pdf-icon">
                        <i class="fa-solid fa-file-pdf"></i>
                    </div>

                    <div class="document-preview-info">

                        <strong>
                            ${escapeHtml(
                                doc.document_type_name || "Document"
                            )}
                        </strong>

                        <small>
                            ${escapeHtml(
                                doc.file_name || "-"
                            )}
                        </small>

                        <small>
                            Status:
                            <span class="document-status ${status}">
                                ${escapeHtml(status)}
                            </span>
                        </small>

                    </div>

                    <button
                        class="view-document"
                        type="button"
                        onclick="window.open('${fileUrl}', '_blank')"
                    >
                        <i class="fa-solid fa-eye"></i>
                        View
                    </button>

                </div>
            `;

        }).join("");
    }

    modal.classList.add("show");

    document.body.style.overflow = "hidden";
}

function closeDocumentReview() {

    const modal = document.getElementById("documentReviewModal");

    if (modal) {
        modal.classList.remove("show");
    }

    document.body.style.overflow = "";
}