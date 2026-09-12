
CREATE DATABASE IF NOT EXISTS scholarbridge_db;

USE scholarbridge_db;


-- TABLE 1: users

CREATE TABLE IF NOT EXISTS users (

    user_id INT AUTO_INCREMENT PRIMARY KEY,

    full_name VARCHAR(100) NOT NULL,

    email VARCHAR(150) NOT NULL,

    password_hash VARCHAR(255) NOT NULL,

    role ENUM('Student', 'Admin', 'Verifier') NOT NULL,

    account_status ENUM('Active', 'Inactive', 'Suspended')
        NOT NULL DEFAULT 'Active',

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    CONSTRAINT uq_users_email
        UNIQUE (email)

);


-- TABLE 2: students

CREATE TABLE IF NOT EXISTS students (

    student_id INT AUTO_INCREMENT PRIMARY KEY,

    user_id INT NOT NULL,

    phone_number VARCHAR(15) NOT NULL,

    date_of_birth DATE NOT NULL,

    gender ENUM('Male', 'Female', 'Other') NOT NULL,

    address VARCHAR(255) NOT NULL,

    city VARCHAR(100) NOT NULL,

    state VARCHAR(100) NOT NULL,

    pincode VARCHAR(10) NOT NULL,

    college_name VARCHAR(150) NOT NULL,

    course VARCHAR(100) NOT NULL,

    branch VARCHAR(100),

    year_of_study INT NOT NULL,

    academic_percentage DECIMAL(5,2),

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    CONSTRAINT uq_students_user
        UNIQUE (user_id),

    CONSTRAINT fk_students_user
        FOREIGN KEY (user_id)
        REFERENCES users(user_id)
        ON DELETE RESTRICT
        ON UPDATE CASCADE

);


-- TABLE 3: admins

CREATE TABLE IF NOT EXISTS admins (

    admin_id INT AUTO_INCREMENT PRIMARY KEY,

    user_id INT NOT NULL,

    department VARCHAR(100),

    designation VARCHAR(100),

    access_level ENUM('Super Admin', 'Admin')
        NOT NULL DEFAULT 'Admin',

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    CONSTRAINT uq_admin_user
        UNIQUE (user_id),

    CONSTRAINT fk_admin_user
        FOREIGN KEY (user_id)
        REFERENCES users(user_id)
        ON DELETE RESTRICT
        ON UPDATE CASCADE

);


-- TABLE 4: verifiers

CREATE TABLE IF NOT EXISTS verifiers (

    verifier_id INT AUTO_INCREMENT PRIMARY KEY,

    user_id INT NOT NULL,

    verifier_name VARCHAR(100) NOT NULL,

    department VARCHAR(100),

    designation VARCHAR(100),

    contact_number VARCHAR(15),

    status ENUM('active', 'inactive')
        NOT NULL DEFAULT 'active',

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    CONSTRAINT uq_verifier_user
        UNIQUE (user_id),

    CONSTRAINT fk_verifiers_user
        FOREIGN KEY (user_id)
        REFERENCES users(user_id)
        ON DELETE RESTRICT
        ON UPDATE CASCADE

);


-- TABLE 5: scholarship_categories

CREATE TABLE IF NOT EXISTS scholarship_categories (

    category_id INT AUTO_INCREMENT PRIMARY KEY,

    category_name VARCHAR(100) NOT NULL,

    description TEXT,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    CONSTRAINT uq_category_name
        UNIQUE (category_name)

);


-- TABLE 6: scholarships

CREATE TABLE IF NOT EXISTS scholarships (

    scholarship_id INT AUTO_INCREMENT PRIMARY KEY,

    category_id INT NOT NULL,

    scholarship_name VARCHAR(150) NOT NULL,

    provider_name VARCHAR(100) NOT NULL,

    description TEXT,

    amount DECIMAL(10,2) NOT NULL,

    application_start_date DATE,

    application_end_date DATE,

    status ENUM('Open', 'Closed', 'Upcoming')
        NOT NULL DEFAULT 'Upcoming',

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    CONSTRAINT fk_scholarships_category
        FOREIGN KEY (category_id)
        REFERENCES scholarship_categories(category_id)
        ON DELETE RESTRICT
        ON UPDATE CASCADE

);


-- TABLE 7: eligibility_criteria

CREATE TABLE IF NOT EXISTS eligibility_criteria (

    eligibility_id INT AUTO_INCREMENT PRIMARY KEY,

    scholarship_id INT NOT NULL,

    minimum_percentage DECIMAL(5,2),

    maximum_family_income DECIMAL(12,2),

    eligible_category VARCHAR(50),

    eligible_gender ENUM('Male', 'Female', 'Other', 'Any')
        NOT NULL DEFAULT 'Any',

    eligible_course VARCHAR(100),

    age_limit INT,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    CONSTRAINT fk_eligibility_scholarship
        FOREIGN KEY (scholarship_id)
        REFERENCES scholarships(scholarship_id)
        ON DELETE CASCADE
        ON UPDATE CASCADE

);


-- TABLE 8: applications

CREATE TABLE IF NOT EXISTS applications (

    application_id INT AUTO_INCREMENT PRIMARY KEY,

    student_id INT NOT NULL,

    scholarship_id INT NOT NULL,

    application_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    status ENUM(
        'Pending',
        'Under Verification',
        'Approved',
        'Rejected'
    ) NOT NULL DEFAULT 'Pending',

    remarks TEXT,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    CONSTRAINT fk_applications_student
        FOREIGN KEY (student_id)
        REFERENCES students(student_id)
        ON DELETE RESTRICT
        ON UPDATE CASCADE,

    CONSTRAINT fk_applications_scholarship
        FOREIGN KEY (scholarship_id)
        REFERENCES scholarships(scholarship_id)
        ON DELETE RESTRICT
        ON UPDATE CASCADE,

    CONSTRAINT uq_student_scholarship
        UNIQUE (student_id, scholarship_id)

);


-- TABLE 9: document_types

CREATE TABLE IF NOT EXISTS document_types (

    document_type_id INT AUTO_INCREMENT PRIMARY KEY,

    document_type_name VARCHAR(100) NOT NULL,

    description TEXT,

    is_required BOOLEAN NOT NULL DEFAULT TRUE,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    CONSTRAINT uq_document_type_name
        UNIQUE (document_type_name)

);


-- TABLE 10: documents

CREATE TABLE IF NOT EXISTS documents (

    document_id INT AUTO_INCREMENT PRIMARY KEY,

    application_id INT NOT NULL,

    document_type_id INT NOT NULL,

    file_name VARCHAR(255) NOT NULL,

    file_path VARCHAR(500) NOT NULL,

    uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_documents_application
        FOREIGN KEY (application_id)
        REFERENCES applications(application_id)
        ON DELETE CASCADE
        ON UPDATE CASCADE,

    CONSTRAINT fk_documents_type
        FOREIGN KEY (document_type_id)
        REFERENCES document_types(document_type_id)
        ON DELETE RESTRICT
        ON UPDATE CASCADE,

    CONSTRAINT uq_application_document_type
        UNIQUE (application_id, document_type_id)

);


-- TABLE 11: verification_assignments

CREATE TABLE IF NOT EXISTS verification_assignments (

    assignment_id INT AUTO_INCREMENT PRIMARY KEY,

    application_id INT NOT NULL,

    verifier_id INT NOT NULL,

    assigned_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    assignment_status ENUM(
        'assigned',
        'in_progress',
        'completed'
    ) NOT NULL DEFAULT 'assigned',

    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    CONSTRAINT fk_assignment_application
        FOREIGN KEY (application_id)
        REFERENCES applications(application_id)
        ON DELETE RESTRICT
        ON UPDATE CASCADE,

    CONSTRAINT fk_assignment_verifier
        FOREIGN KEY (verifier_id)
        REFERENCES verifiers(verifier_id)
        ON DELETE RESTRICT
        ON UPDATE CASCADE

);


-- TABLE 12: document_verifications

CREATE TABLE IF NOT EXISTS document_verifications (

    document_verification_id INT AUTO_INCREMENT PRIMARY KEY,

    document_id INT NOT NULL,

    verifier_id INT NOT NULL,

    verification_status ENUM(
        'pending',
        'verified',
        'rejected'
    ) NOT NULL DEFAULT 'pending',

    remarks TEXT,

    verified_at TIMESTAMP NULL,

    CONSTRAINT fk_document_verification_document
        FOREIGN KEY (document_id)
        REFERENCES documents(document_id)
        ON DELETE CASCADE
        ON UPDATE CASCADE,

    CONSTRAINT fk_document_verification_verifier
        FOREIGN KEY (verifier_id)
        REFERENCES verifiers(verifier_id)
        ON DELETE RESTRICT
        ON UPDATE CASCADE

);


-- TABLE 13: application_status_history

CREATE TABLE IF NOT EXISTS application_status_history (

    history_id INT AUTO_INCREMENT PRIMARY KEY,

    application_id INT NOT NULL,

    old_status ENUM(
        'Pending',
        'Under Verification',
        'Approved',
        'Rejected'
    ),

    new_status ENUM(
        'Pending',
        'Under Verification',
        'Approved',
        'Rejected'
    ) NOT NULL,

    changed_by INT NOT NULL,

    remarks TEXT,

    changed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_status_history_application
        FOREIGN KEY (application_id)
        REFERENCES applications(application_id)
        ON DELETE CASCADE
        ON UPDATE CASCADE,

    CONSTRAINT fk_status_history_user
        FOREIGN KEY (changed_by)
        REFERENCES users(user_id)
        ON DELETE RESTRICT
        ON UPDATE CASCADE

);



