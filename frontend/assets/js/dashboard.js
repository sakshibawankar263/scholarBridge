/* =====================================================================
   SCHOLARBRIDGE — STUDENT DASHBOARD JS
   Tracker-focused dashboard behaviour.
   Page-specific logic only.
   ===================================================================== */

(function () {

  'use strict';


  /* ================================================================
     BASIC HELPERS
     ================================================================ */

  const $ = (selector, parent = document) => {
    return parent.querySelector(selector);
  };


  const $$ = (selector, parent = document) => {
    return Array.from(parent.querySelectorAll(selector));
  };


  /* ================================================================
     DASHBOARD DATA
     ================================================================ */

  const trackerSteps = [

    {
      name: 'Profile Ready',

      shortName: 'Profile Ready',

      description:
        'Your student profile information is ready for scholarship applications.',

      next:
        'Eligibility Check'
    },

    {
      name: 'Eligibility',

      shortName: 'Eligibility',

      description:
        'Your profile matches the basic eligibility requirements.',

      next:
        'Application'
    },

    {
      name: 'Application',

      shortName: 'Application',

      description:
        'Your scholarship application has been submitted successfully.',

      next:
        'Document Verification'
    },

    {
      name: 'Document Verification',

      shortName: 'Verification',

      description:
        'Your application has been submitted successfully. Documents are currently being checked by the scholarship team.',

      next:
        'Scholarship Approval'
    },

    {
      name: 'Scholarship Approval',

      shortName: 'Approved',

      description:
        'The scholarship team will make the final decision after verification is complete.',

      next:
        'Disbursement'
    },

    {
      name: 'Disbursement',

      shortName: 'Disbursed',

      description:
        'Once approved, the scholarship amount will be released to you.',

      next:
        'Journey complete'
    }

  ];


  /*
   * 0-based index of the currently active stage.
   *
   * 3 means:
   *
   * 01 Profile Ready       ✓
   * 02 Eligibility         ✓
   * 03 Application         ✓
   * 04 Verification        CURRENT
   * 05 Approved            →
   * 06 Disbursed           →
   */

  let currentStep = 3;


  /* ================================================================
     GET TRACKER ELEMENTS
     ================================================================ */

  const tracker = $('#scholarshipTracker');

  if (!tracker) {
    return;
  }


  const steps = $$('.tracker-step', tracker);

  const progressLine =
    $('#trackerLineProgress');

  const miniProgress =
    $('#trackerMiniBar');

  const trackerPercent =
    $('#trackerPercent');

  const currentStage =
    $('#currentStage');

  const currentStageDescription =
    $('#currentStageDescription');

  const nextStage =
    $('#nextStage');

  const trackerStatus =
    $('#trackerStatus');

  const trackerMessage =
    $('#trackerMessage');

  const mascot =
    $('#trackerMascot');


  /* ================================================================
     CALCULATE PROGRESS
     ================================================================ */

  function calculateProgress(stepIndex) {

    /*
     * 6 stages total.
     *
     * Step 0 = 0%
     * Step 1 = 20%
     * Step 2 = 40%
     * Step 3 = 60%
     * Step 4 = 80%
     * Step 5 = 100%
     *
     * However, the dashboard intentionally presents
     * the current stage as 50% complete because the user
     * has completed 3 of 6 journey stages.
     */

    const completedStages =
      Math.max(0, Math.min(stepIndex, steps.length));

    return Math.round(
      (completedStages / steps.length) * 100
    );
  }


  /* ================================================================
     UPDATE PROGRESS LINE
     ================================================================ */

  function updateProgressLine(stepIndex) {

    if (!progressLine || steps.length < 2) {
      return;
    }


    /*
     * The line starts around the center of step 1
     * and ends around the center of the final step.
     */

    const percentage =
      Math.max(
        0,
        Math.min(
          100,
          (stepIndex / (steps.length - 1)) * 100
        )
      );


    progressLine.style.width =
      `${percentage}%`;
  }


  /* ================================================================
     UPDATE MINI PROGRESS
     ================================================================ */

  function updateMiniProgress(stepIndex) {

    if (!miniProgress) {
      return;
    }


    const progress =
      calculateProgress(stepIndex);


    requestAnimationFrame(() => {

      miniProgress.style.width =
        `${progress}%`;

    });


    if (trackerPercent) {

      trackerPercent.textContent =
        `${progress}%`;

    }

  }


  /* ================================================================
     UPDATE TRACKER CONTENT
     ================================================================ */

  function updateTrackerContent(stepIndex) {

    const data =
      trackerSteps[stepIndex];

    if (!data) {
      return;
    }


    /*
     * Stage title
     */

    if (currentStage) {

      currentStage.textContent =
        data.name;

    }


    /*
     * Stage description
     */

    if (currentStageDescription) {

      currentStageDescription.textContent =
        data.description;

    }


    /*
     * Next stage
     */

    if (nextStage) {

      nextStage.textContent =
        data.next;

    }


    /*
     * Header status
     */

    if (trackerStatus) {

      if (stepIndex >= trackerSteps.length - 1) {

        trackerStatus.textContent =
          'Scholarship journey complete';

      } else {

        trackerStatus.textContent =
          `${data.shortName} in progress`;

      }

    }


    /*
     * Encouragement message
     */

    if (trackerMessage) {

      const messages = [

        'Great start! Your profile is ready.',

        'Nice! You meet the basic eligibility criteria.',

        'Application submitted — you are on your way!',

        'You’re making excellent progress!',

        'Almost there! Your scholarship decision is next.',

        'Wonderful! Your scholarship journey is complete.'

      ];


      trackerMessage.textContent =
        messages[stepIndex] ||
        'Keep moving forward!';

    }

  }


  /* ================================================================
     UPDATE STEP CLASSES
     ================================================================ */

  function updateStepClasses(stepIndex) {

    steps.forEach((step, index) => {

      step.classList.remove(
        'is-complete',
        'is-current'
      );


      if (index < stepIndex) {

        step.classList.add(
          'is-complete'
        );

      }


      if (index === stepIndex) {

        step.classList.add(
          'is-current'
        );

      }

    });

  }


  /* ================================================================
     UPDATE MASCOT POSITION
     ================================================================ */

  function updateMascot(stepIndex) {

    if (!mascot) {
      return;
    }


    /*
     * The mascot is part of the current step.
     *
     * It remains inside the step itself, so we only need
     * to toggle visibility.
     */

    if (stepIndex === 3) {

      mascot.style.display =
        'block';

    } else {

      mascot.style.display =
        'none';

    }

  }


  /* ================================================================
     UPDATE WHOLE TRACKER
     ================================================================ */

  function renderTracker(stepIndex) {

    currentStep =
      Math.max(
        0,
        Math.min(
          stepIndex,
          steps.length - 1
        )
      );


    updateStepClasses(
      currentStep
    );


    updateProgressLine(
      currentStep
    );


    updateMiniProgress(
      currentStep
    );


    updateTrackerContent(
      currentStep
    );


    updateMascot(
      currentStep
    );

  }


  /* ================================================================
     STEP CLICK INTERACTION
     ================================================================ */

  steps.forEach((step) => {

    step.addEventListener(
      'click',
      function () {

        const stepIndex =
          Number(
            this.dataset.step
          );


        if (
          Number.isNaN(stepIndex)
        ) {
          return;
        }


        /*
         * We allow users to preview every stage,
         * but the real dashboard remains centered
         * on the current application stage.
         */

        renderTracker(
          stepIndex
        );


        /*
         * Scroll the current stage into view on mobile.
         */

        if (
          window.innerWidth <= 767
        ) {

          this.scrollIntoView({
            behavior: 'smooth',
            block: 'nearest',
            inline: 'center'
          });

        }

      }
    );

  });


  /* ================================================================
     RESTORE CURRENT STAGE
     ================================================================ */

  function restoreCurrentStage() {

    /*
     * The dashboard starts on the actual current stage.
     */

    renderTracker(
      currentStep
    );

  }


  /* ================================================================
     SEARCH
     * Dashboard search redirects to scholarships page.
     * The actual scholarship filtering can be implemented there.
     ================================================================ */

  const searchInput =
    $('#dashboardSearch');


  if (searchInput) {

    searchInput.addEventListener(
      'keydown',
      function (event) {

        if (
          event.key !== 'Enter'
        ) {
          return;
        }


        const query =
          this.value.trim();


        if (!query) {

          window.location.href =
            'scholarships.html';

          return;

        }


        /*
         * Pass search query to scholarships page.
         */

        const encodedQuery =
          encodeURIComponent(
            query
          );


        window.location.href =
          `scholarships.html?search=${encodedQuery}`;

      }
    );

  }


  /* ================================================================
   GREETING
   ================================================================ */

async function setGreeting() {

  const heading = $('#welcomeHeading');

  if (!heading) {
    console.error('welcomeHeading not found');
    return;
  }

  const token = localStorage.getItem('token');

  if (!token) {
    window.location.href = '../login.html';
    return;
  }

  try {

    const response = await fetch(
      'http://localhost:5000/api/student/profile',
      {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    const result = await response.json();

    console.log('Student profile:', result);

    if (!response.ok || !result.success) {
      throw new Error(
        result.message || 'Failed to fetch student profile'
      );
    }

    const student = result.data;

    const hour = new Date().getHours();

    let greeting = 'Good evening';

    if (hour < 12) {
      greeting = 'Good morning';
    } else if (hour < 17) {
      greeting = 'Good afternoon';
    }

    heading.textContent =
      `${greeting}, ${student.full_name}!`;

  } catch (error) {

    console.error(
      'Dashboard profile error:',
      error
    );

    heading.textContent =
      'Welcome, Student!';

  }

}
  /* ================================================================
     KEYBOARD ACCESSIBILITY
     ================================================================ */

  steps.forEach((step) => {

    step.addEventListener(
      'keydown',
      function (event) {

        const currentIndex =
          Number(
            this.dataset.step
          );


        if (
          event.key === 'ArrowRight'
        ) {

          event.preventDefault();


          const nextIndex =
            Math.min(
              currentIndex + 1,
              steps.length - 1
            );


          steps[nextIndex].focus();


          renderTracker(
            nextIndex
          );

        }


        if (
          event.key === 'ArrowLeft'
        ) {

          event.preventDefault();


          const previousIndex =
            Math.max(
              currentIndex - 1,
              0
            );


          steps[previousIndex].focus();


          renderTracker(
            previousIndex
          );

        }

      }
    );

  });


  /* ================================================================
     ANIMATE TRACKER ON PAGE LOAD
     ================================================================ */

  function animateTracker() {

    /*
     * Start with empty progress.
     */

    if (progressLine) {

      progressLine.style.width =
        '0%';

    }


    if (miniProgress) {

      miniProgress.style.width =
        '0%';

    }


    /*
     * Allow the browser to paint the initial state
     * before animating to the real progress.
     */

    requestAnimationFrame(() => {

      setTimeout(() => {

        updateProgressLine(
          currentStep
        );


        updateMiniProgress(
          currentStep
        );

      }, 180);

    });

  }


  /* ================================================================
     RESPONSIVE MASCOT CORRECTION
     ================================================================ */

  function handleResize() {

    /*
     * Nothing heavy is performed here.
     *
     * Keeping this function makes future backend-driven
     * tracker positioning easier.
     */

    if (
      !mascot
    ) {
      return;
    }


    if (
      currentStep === 3
    ) {

      mascot.style.display =
        'block';

    }

  }


  window.addEventListener(
    'resize',
    handleResize
  );


  /* ================================================================
     INITIALIZE
     ================================================================ */
async function loadDashboardData() {
  const token = localStorage.getItem("token");

  if (!token) {
    window.location.href = "../login.html";
    return;
  }

  try {
    const response = await fetch(
      "http://localhost:5000/api/student/dashboard",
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
        result.message || "Failed to load dashboard"
      );
    }

    console.log("Dashboard data:", result);

    const overview = result.data.overview;
    const tracker = result.data.tracker;

    // -----------------------------------------
    // OVERVIEW CARDS
    // -----------------------------------------

    const totalApplications =
      document.getElementById("totalApplications");

    const pendingApplications =
      document.getElementById("pendingApplications");

    const approvedApplications =
      document.getElementById("approvedApplications");

    if (totalApplications) {
      totalApplications.textContent =
        overview.total_applications;
    }

    if (pendingApplications) {
      pendingApplications.textContent =
        overview.pending_applications;
    }

    if (approvedApplications) {
      approvedApplications.textContent =
        overview.approved_applications;
    }

    // -----------------------------------------
    // SCHOLARSHIP TRACKER
    // -----------------------------------------

    updateScholarshipTracker(tracker);

  } catch (error) {
    console.error(
      "Dashboard data error:",
      error
    );
  }
}
 async function init() {
  await setGreeting();
  await loadDashboardData();
  restoreCurrentStage();
  animateTracker();
}

  /*
   * common.js already initializes itself.
   * This page script only needs to wait for the DOM.
   */

  if (
    document.readyState === 'loading'
  ) {

    document.addEventListener(
      'DOMContentLoaded',
      init
    );

  } else {

    init();

  }


})();

function updateScholarshipTracker(tracker) {

  if (!tracker) {
    console.log("No scholarship application found.");
    return;
  }

  console.log("Updating scholarship tracker:", tracker);

  // -----------------------------------------
  // Scholarship name
  // -----------------------------------------

  const scholarshipName =
    document.querySelector(".tracker-subtitle");

  if (scholarshipName) {
    scholarshipName.textContent =
      tracker.scholarship_name;
  }


  // -----------------------------------------
  // Scholarship amount
  // -----------------------------------------

  const trackerMetaItems =
    document.querySelectorAll(".tracker-meta-item strong");

  if (trackerMetaItems.length > 0) {
    trackerMetaItems[0].textContent =
      `Up to ₹${Number(tracker.amount).toLocaleString("en-IN")}`;
  }


  // -----------------------------------------
  // Application deadline
  // -----------------------------------------

  if (
    trackerMetaItems.length > 1 &&
    tracker.application_deadline
  ) {

    const date =
      new Date(tracker.application_deadline);

    trackerMetaItems[1].textContent =
      date.toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "long",
        year: "numeric"
      });
  }


  // -----------------------------------------
  // Application status
  // -----------------------------------------

  const trackerStatus =
    document.getElementById("trackerStatus");

  if (trackerStatus) {

    const status =
      tracker.status?.toLowerCase();

    if (status === "pending") {
      trackerStatus.textContent =
        "Verification in progress";
    }

    else if (status === "approved") {
      trackerStatus.textContent =
        "Scholarship approved";
    }

    else if (status === "rejected") {
      trackerStatus.textContent =
        "Application rejected";
    }

    else {
      trackerStatus.textContent =
        tracker.status;
    }
  }
}