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
            eligibility_criteria,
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

        await db.query(
            `INSERT INTO scholarships
            (
                category_id,
                scholarship_name,
                provider_name,
                description,
                eligibility_criteria,
                amount,
                application_start_date,
                application_end_date,
                status
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [
                category_id,
                scholarship_name,
                provider_name,
                description,
                eligibility_criteria,
                amount,
                application_start_date,
                application_end_date,
                status || "Open"
            ]
        );

        res.status(201).json({
            message: "Scholarship added successfully"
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
            eligibility_criteria,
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
                eligibility_criteria = ?,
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
                eligibility_criteria,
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
    deleteEligibilityCriteria
};