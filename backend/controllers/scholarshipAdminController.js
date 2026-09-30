const db = require("../config/database");

// ===============================
// CATEGORY
// ===============================

// Get all scholarship categories
const getCategories = async (req, res) => {
    try {
        const [rows] = await db.query(
            "SELECT * FROM scholarship_categories ORDER BY category_id DESC"
        );

        res.status(200).json(rows);

    } catch (error) {
        console.error("Error fetching categories:", error);

        res.status(500).json({
            message: "Server error"
        });
    }
};


// Add new category
const addCategory = async (req, res) => {
    try {
        const { category_name, description } = req.body;

        if (!category_name) {
            return res.status(400).json({
                message: "Category name is required"
            });
        }

        await db.query(
            `INSERT INTO scholarship_categories
             (category_name, description)
             VALUES (?, ?)`,
            [category_name, description]
        );

        res.status(201).json({
            message: "Category added successfully"
        });

    } catch (error) {
        console.error("Error adding category:", error);

        res.status(500).json({
            message: "Server error"
        });
    }
};


// Update category
const updateCategory = async (req, res) => {
    try {
        const categoryId = req.params.category_id;

        const {
            category_name,
            description
        } = req.body;

        await db.query(
            `UPDATE scholarship_categories
             SET category_name = ?, description = ?
             WHERE category_id = ?`,
            [category_name, description, categoryId]
        );

        res.status(200).json({
            message: "Category updated successfully"
        });

    } catch (error) {
        console.error("Error updating category:", error);

        res.status(500).json({
            message: "Server error"
        });
    }
};


// Delete category
const deleteCategory = async (req, res) => {
    try {
        const categoryId = req.params.category_id;

        await db.query(
            `DELETE FROM scholarship_categories
             WHERE category_id = ?`,
            [categoryId]
        );

        res.status(200).json({
            message: "Category deleted successfully"
        });

    } catch (error) {
        console.error("Error deleting category:", error);

        res.status(500).json({
            message: "Server error"
        });
    }
};


// ===============================
// SCHOLARSHIPS
// ===============================

// Get all scholarships
const getScholarships = async (req, res) => {
    try {
        const [rows] = await db.query(
            `SELECT 
                s.*,
                c.category_name
             FROM scholarships s
             INNER JOIN scholarship_categories c
             ON s.category_id = c.category_id
             ORDER BY s.scholarship_id DESC`
        );

        res.status(200).json(rows);

    } catch (error) {
        console.error("Error fetching scholarships:", error);

        res.status(500).json({
            message: "Server error"
        });
    }
};


// Add scholarship
const addScholarship = async (req, res) => {
    try {
        const {
            category_id,
            scholarship_name,
            provider_name,
            description,
            amount,
            application_start_date,
            application_end_date,
            status
        } = req.body;

        if (!category_id || !scholarship_name || !provider_name || !amount) {
            return res.status(400).json({
                message: "Required fields are missing"
            });
        }

      const [result] =  await db.query(
            `INSERT INTO scholarships
            (
                category_id,
                scholarship_name,
                provider_name,
                description,
                amount,
                application_start_date,
                application_end_date,
                status
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
            [
                category_id,
                scholarship_name,
                provider_name,
                description,
                amount,
                application_start_date,
                application_end_date,
                status || "Open"
            ]
        );

        res.status(201).json({
    message: "Scholarship added successfully",
    scholarship_id: result.insertId
});

    } catch (error) {
        console.error("Error adding scholarship:", error);

        res.status(500).json({
            message: "Server error"
        });
    }
};


// Update scholarship
const updateScholarship = async (req, res) => {
    try {
        const scholarshipId = req.params.scholarship_id;

        const {
            category_id,
            scholarship_name,
            provider_name,
            description,
            amount,
            application_start_date,
            application_end_date,
            status
        } = req.body;

        await db.query(
            `UPDATE scholarships
             SET
                category_id = ?,
                scholarship_name = ?,
                provider_name = ?,
                description = ?,
                amount = ?,
                application_start_date = ?,
                application_end_date = ?,
                status = ?
             WHERE scholarship_id = ?`,
            [
                category_id,
                scholarship_name,
                provider_name,
                description,
                amount,
                application_start_date,
                application_end_date,
                status,
                scholarshipId
            ]
        );

        res.status(200).json({
            message: "Scholarship updated successfully"
        });

    } catch (error) {
        console.error("Error updating scholarship:", error);

        res.status(500).json({
            message: "Server error"
        });
    }
};


// Delete scholarship
const deleteScholarship = async (req, res) => {
    try {
        const scholarshipId = req.params.scholarship_id;
        await db.query(`
    DELETE FROM eligibility_criteria
    WHERE scholarship_id = ?
`, [scholarshipId]);

        await db.query(
            `DELETE FROM scholarships
             WHERE scholarship_id = ?`,
            [scholarshipId]
        );

        res.status(200).json({
            message: "Scholarship deleted successfully"
        });

    } catch (error) {
        console.error("Error deleting scholarship:", error);

        res.status(500).json({
            message: "Server error"
        });
    }
};


// ===============================
// ELIGIBILITY CRITERIA
// ===============================

// Get eligibility criteria
const getEligibilityCriteria = async (req, res) => {
    try {
        const scholarshipId = req.params.scholarship_id;

        const [rows] = await db.query(
            `SELECT *
             FROM eligibility_criteria
             WHERE scholarship_id = ?`,
            [scholarshipId]
        );

        res.status(200).json(rows);

    } catch (error) {
        console.error("Error fetching eligibility criteria:", error);

        res.status(500).json({
            message: "Server error"
        });
    }
};


// Add eligibility criteria
const addEligibilityCriteria = async (req, res) => {
    try {
        const scholarshipId = req.params.scholarship_id;

        const {
            minimum_percentage,
            maximum_family_income,
            eligible_category,
            eligible_gender,
            eligible_course,
            age_limit
        } = req.body;

        await db.query(
            `INSERT INTO eligibility_criteria
            (
                scholarship_id,
                minimum_percentage,
                maximum_family_income,
                eligible_category,
                eligible_gender,
                eligible_course,
                age_limit
            )
            VALUES (?, ?, ?, ?, ?, ?, ?)`,
            [
                scholarshipId,
                minimum_percentage,
                maximum_family_income,
                eligible_category,
                eligible_gender || "Any",
                eligible_course,
                age_limit
            ]
        );

        res.status(201).json({
            message: "Eligibility criteria added successfully"
        });

    } catch (error) {
        console.error("Error adding eligibility criteria:", error);

        res.status(500).json({
            message: "Server error"
        });
    }
};


// Update eligibility criteria
const updateEligibilityCriteria = async (req, res) => {
    try {
        const eligibilityId = req.params.eligibility_id;

        const {
            minimum_percentage,
            maximum_family_income,
            eligible_category,
            eligible_gender,
            eligible_course,
            age_limit
        } = req.body;

        await db.query(
            `UPDATE eligibility_criteria
             SET
                minimum_percentage = ?,
                maximum_family_income = ?,
                eligible_category = ?,
                eligible_gender = ?,
                eligible_course = ?,
                age_limit = ?
             WHERE eligibility_id = ?`,
            [
                minimum_percentage,
                maximum_family_income,
                eligible_category,
                eligible_gender,
                eligible_course,
                age_limit,
                eligibilityId
            ]
        );

        res.status(200).json({
            message: "Eligibility criteria updated successfully"
        });

    } catch (error) {
        console.error("Error updating eligibility criteria:", error);

        res.status(500).json({
            message: "Server error"
        });
    }
};


// Delete eligibility criteria
const deleteEligibilityCriteria = async (req, res) => {
    try {
        const eligibilityId = req.params.eligibility_id;

        await db.query(
            `DELETE FROM eligibility_criteria
             WHERE eligibility_id = ?`,
            [eligibilityId]
        );

        res.status(200).json({
            message: "Eligibility criteria deleted successfully"
        });

    } catch (error) {
        console.error("Error deleting eligibility criteria:", error);

        res.status(500).json({
            message: "Server error"
        });
    }
};

// ===============================
// MONTHLY APPLICATION ANALYTICS
// ===============================

const getMonthlyApplicationStats = async (req, res) => {
    try {
        const [rows] = await db.query(`
            SELECT
                DATE_FORMAT(application_date, '%b') AS month,
                COUNT(*) AS total_applications
            FROM applications
            GROUP BY
                MONTH(application_date),
                DATE_FORMAT(application_date, '%b')
            ORDER BY MONTH(application_date)
        `);

        res.status(200).json(rows);

    } catch (error) {
        console.error("Monthly application stats error:", error);

        res.status(500).json({
            message: "Failed to load monthly application statistics"
        });
    }
};

const getCategoryApplicationStats = async (req, res) => {
    try {
       const [rows] = await db.query(`
    SELECT
        sc.category_name AS category,
        COUNT(a.application_id) AS total_applications
    FROM scholarship_categories sc
    LEFT JOIN scholarships s
        ON sc.category_id = s.category_id
    LEFT JOIN applications a
        ON s.scholarship_id = a.scholarship_id
    GROUP BY sc.category_id, sc.category_name
    ORDER BY total_applications DESC
`);

        res.status(200).json(rows);

    } catch (error) {
        console.error("Category application stats error:", error);

        res.status(500).json({
            message: "Failed to load category application statistics"
        });
    }
};

const getScholarshipStats = async (req, res) => {
    try {
        const [total] = await db.query(`
            SELECT COUNT(*) AS total_scholarships
            FROM scholarships
        `);

        const [open] = await db.query(`
            SELECT COUNT(*) AS currently_open
            FROM scholarships
            WHERE status = 'Open'
        `);

        const [closing] = await db.query(`
            SELECT COUNT(*) AS closing_this_week
            FROM scholarships
            WHERE application_end_date IS NOT NULL
              AND application_end_date BETWEEN CURDATE()
              AND DATE_ADD(CURDATE(), INTERVAL 7 DAY)
              AND status = 'Open'
        `);

        const [budget] = await db.query(`
            SELECT COALESCE(SUM(amount), 0) AS total_budget
            FROM scholarships
        `);

        res.status(200).json({
            total_scholarships: Number(total[0].total_scholarships),
            currently_open: Number(open[0].currently_open),
            closing_this_week: Number(closing[0].closing_this_week),
            total_budget: Number(budget[0].total_budget)
        });

    } catch (error) {
        console.error("Scholarship stats error:", error);

        res.status(500).json({
            message: "Failed to load scholarship statistics"
        });
    }
};

const getFundsDisbursed = async (req, res) => {
    try {
        const [rows] = await db.query(`
            SELECT
                COALESCE(SUM(s.amount), 0) AS funds_disbursed
            FROM applications a
            JOIN scholarships s
                ON a.scholarship_id = s.scholarship_id
            WHERE a.status = 'Approved'
        `);

        res.status(200).json({
            funds_disbursed: Number(rows[0].funds_disbursed)
        });

    } catch (error) {
        console.error("Funds disbursed error:", error);

        res.status(500).json({
            message: "Failed to load funds disbursed"
        });
    }
};



const getAverageProcessTime = async (req, res) => {
    try {
        const [rows] = await db.query(`
            SELECT
                COALESCE(
                    AVG(
                        TIMESTAMPDIFF(
                            DAY,
                            application_date,
                            updated_at
                        )
                    ),
                    0
                ) AS average_process_time
            FROM applications
            WHERE status IN ('Approved', 'Rejected')
        `);

        res.status(200).json({
            average_process_time: Number(
                Number(rows[0].average_process_time || 0).toFixed(1)
            )
        });

    } catch (error) {
        console.error("Average process time error:", error);

        res.status(500).json({
            message: "Failed to load average process time"
        });
    }
};

const getMonthlyApplicationStatus = async (req, res) => {
    try {
        const [rows] = await db.query(`
            SELECT
                months.month,
                COALESCE(COUNT(a.application_id), 0) AS applications,
                COALESCE(
                    SUM(
                        CASE
                            WHEN a.status = 'Approved' THEN 1
                            ELSE 0
                        END
                    ),
                    0
                ) AS approved,
                COALESCE(
                    SUM(
                        CASE
                            WHEN a.status = 'Rejected' THEN 1
                            ELSE 0
                        END
                    ),
                    0
                ) AS rejected
            FROM (
                SELECT 'Apr' AS month, 4 AS month_number
                UNION ALL SELECT 'May', 5
                UNION ALL SELECT 'Jun', 6
                UNION ALL SELECT 'Jul', 7
                UNION ALL SELECT 'Aug', 8
                UNION ALL SELECT 'Sep', 9
                UNION ALL SELECT 'Oct', 10
                UNION ALL SELECT 'Nov', 11
                UNION ALL SELECT 'Dec', 12
                UNION ALL SELECT 'Jan', 1
                UNION ALL SELECT 'Feb', 2
                UNION ALL SELECT 'Mar', 3
            ) AS months
            LEFT JOIN applications a
                ON MONTH(a.application_date) = months.month_number
                AND YEAR(a.application_date) = 2026
            GROUP BY
                months.month,
                months.month_number
            ORDER BY
                CASE
                    WHEN months.month_number >= 4 THEN months.month_number
                    ELSE months.month_number + 12
                END
        `);

        res.json(
            rows.map(row => ({
                month: row.month,
                applications: Number(row.applications),
                approved: Number(row.approved),
                rejected: Number(row.rejected)
            }))
        );

    } catch (error) {
        console.error("Monthly application status error:", error);

        res.status(500).json({
            message: "Failed to load monthly application status"
        });
    }
};


const getMonthlyDisbursements = async (req, res) => {
    try {
        const [rows] = await db.query(`
            SELECT
                YEAR(a.updated_at) AS year,
                MONTH(a.updated_at) AS month_number,
                DATE_FORMAT(
                    MIN(a.updated_at),
                    '%b'
                ) AS month,

                COALESCE(
                    SUM(s.amount),
                    0
                ) AS disbursed

            FROM applications a

            JOIN scholarships s
                ON a.scholarship_id = s.scholarship_id

            WHERE a.status = 'Approved'
              AND a.updated_at >=
                  DATE_SUB(CURDATE(), INTERVAL 5 MONTH)

            GROUP BY
                YEAR(a.updated_at),
                MONTH(a.updated_at)

            ORDER BY
                YEAR(a.updated_at),
                MONTH(a.updated_at)
        `);

        res.status(200).json(
            rows.map(row => ({
                month: row.month,
                disbursed: Number(row.disbursed)
            }))
        );

    } catch (error) {
        console.error(
            "Monthly disbursement error:",
            error
        );

        res.status(500).json({
            message: "Failed to load monthly disbursement"
        });
    }
};


const getWeeklyVerificationStatus = async (req, res) => {
    try {
        const [rows] = await db.query(`
            SELECT
                DATE(application_date) AS verification_date,
                DATE_FORMAT(application_date, '%a') AS day,

                SUM(
                    CASE
                        WHEN status = 'Under Verification'
                        THEN 1 ELSE 0
                    END
                ) AS pending,

                SUM(
                    CASE
                        WHEN status IN ('Approved', 'Rejected')
                        THEN 1 ELSE 0
                    END
                ) AS completed

            FROM applications

            WHERE application_date >=
                DATE_SUB(CURDATE(), INTERVAL 6 DAY)

            GROUP BY DATE(application_date),
                     DATE_FORMAT(application_date, '%a')

            ORDER BY DATE(application_date)
        `);

        res.json(rows.map(row => ({
            day: row.day,
            completed: Number(row.completed),
            pending: Number(row.pending)
        })));

    } catch (error) {
        console.error("Weekly verification status error:", error);

        res.status(500).json({
            message: "Failed to load weekly verification status"
        });
    }
};

const getMonthlyApprovalStats = async (req, res) => {
    try {
        const [rows] = await db.query(`
            SELECT
                YEAR(application_date) AS year,
                MONTH(application_date) AS month_number,
                DATE_FORMAT(
                    MIN(application_date),
                    '%b'
                ) AS month,

                SUM(
                    CASE
                        WHEN status = 'Approved' THEN 1
                        ELSE 0
                    END
                ) AS approved,

                SUM(
                    CASE
                        WHEN status = 'Rejected' THEN 1
                        ELSE 0
                    END
                ) AS rejected

            FROM applications

            WHERE application_date >=
                DATE_SUB(CURDATE(), INTERVAL 5 MONTH)

            GROUP BY
                YEAR(application_date),
                MONTH(application_date)

            ORDER BY
                YEAR(application_date),
                MONTH(application_date)
        `);

        res.status(200).json(
            rows.map(row => ({
                month: row.month,
                approved: Number(row.approved),
                rejected: Number(row.rejected)
            }))
        );

    } catch (error) {
        console.error(
            "Monthly approval stats error:",
            error
        );

        res.status(500).json({
            message: "Failed to load monthly approval statistics"
        });
    }
};
// ===============================
// EXPORT
// ===============================

module.exports = {
    getCategories,
    addCategory,
    updateCategory,
    deleteCategory,

    getScholarships,
    addScholarship,
    updateScholarship,
    deleteScholarship,

    getEligibilityCriteria,
    addEligibilityCriteria,
    updateEligibilityCriteria,
    deleteEligibilityCriteria,
    getMonthlyApplicationStats,
    getCategoryApplicationStats,
    getScholarshipStats,
     getFundsDisbursed,
     getAverageProcessTime,

     getMonthlyApplicationStatus,
getMonthlyDisbursements,
getWeeklyVerificationStatus,
getMonthlyApprovalStats
};