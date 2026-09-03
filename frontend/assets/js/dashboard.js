/* ==========================================================================
   ScholarBridge — Student Dashboard
   Vanilla JS. Renders the dashboard from a centralized application data
   object and wires up the interactive application journey.
   ========================================================================== */

(function () {
    'use strict';

    /* ---------- Centralized application data ---------- */

    var applicationData = {
        applicationId: 'SB-2026-0142',

        currentStage: 'verification',

        progress: 72,

        status: 'Verification in Progress',

        statusDescription: 'Your application has passed document submission and is currently under verification.',

        lastUpdated: 'Recently',

        nextAction: {
            label: 'Review Documents',
            type: 'documents',
            required: true
        },

        stages: [
            {
                id: 'started',
                title: 'Application Started',
                status: 'completed',
                description: 'Your scholarship application was started.'
            },
            {
                id: 'documents',
                title: 'Documents Submitted',
                status: 'completed',
                description: 'Required documents were submitted.'
            },
            {
                id: 'verification',
                title: 'Verification',
                status: 'current',
                description: 'Your submitted information and documents are being reviewed by the verification team.'
            },
            {
                id: 'approved',
                title: 'Approved',
                status: 'upcoming',
                description: 'Approval will follow successful verification.'
            },
            {
                id: 'disbursement',
                title: 'Disbursement',
                status: 'upcoming',
                description: 'Scholarship funds will be processed after approval.'
            }
        ],

        activity: [
            {
                title: 'Verification started',
                description: 'The verification team began reviewing your application.',
                date: 'Sep 1, 2026',
                status: 'current'
            },
            {
                title: 'Application moved to verification',
                description: 'Your application advanced from document submission to verification.',
                date: 'Aug 30, 2026',
                status: 'completed'
            },
            {
                title: 'Documents verified',
                description: 'Uploaded documents passed the initial completeness check.',
                date: 'Aug 28, 2026',
                status: 'completed'
            },
            {
                title: 'Documents uploaded',
                description: 'All required documents were uploaded successfully.',
                date: 'Aug 26, 2026',
                status: 'completed'
            },
            {
                title: 'Application submitted',
                description: 'Your scholarship application was submitted for review.',
                date: 'Aug 24, 2026',
                status: 'completed'
            }
        ],

        importantInformation: {
            submissionDate: 'Aug 24, 2026',
            currentStage: 'Verification',
            expectedDecision: 'Sep 20, 2026',
            expectedDisbursement: 'Oct 5, 2026'
        }
    };

    var STAGE_ICONS = {
        started: 'fa-flag',
        documents: 'fa-file-arrow-up',
        verification: 'fa-magnifying-glass',
        approved: 'fa-circle-check',
        disbursement: 'fa-sack-dollar'
    };

    var VISIBLE_ACTIVITY_COUNT = 4;

    var selectedStageId = applicationData.currentStage;
    var activityExpanded = false;

    /* ---------- Helpers ---------- */

    function setField(name, value) {
        var nodes = document.querySelectorAll('[data-field="' + name + '"]');
        for (var i = 0; i < nodes.length; i++) {
            nodes[i].textContent = value;
        }
    }

    function stageIndex(stageId) {
        for (var i = 0; i < applicationData.stages.length; i++) {
            if (applicationData.stages[i].id === stageId) return i;
        }
        return 0;
    }

    /* ---------- Hero ---------- */

    function renderHero() {
        setField('applicationId', applicationData.applicationId);
    }

    /* ---------- Workflow / Application Journey ---------- */

    function renderWorkflow() {
        var track = document.getElementById('workflowTrack');
        if (!track) return;

        track.innerHTML = '';

        applicationData.stages.forEach(function (stage) {
            var li = document.createElement('li');
            li.className = 'workflow-stage';
            li.dataset.status = stage.status;
            li.dataset.stageId = stage.id;
            if (stage.status === 'current') {
                li.setAttribute('aria-current', 'step');
            }

            var button = document.createElement('button');
            button.type = 'button';
            button.className = 'workflow-stage-button';
            button.setAttribute('aria-pressed', String(stage.id === selectedStageId));

            var marker = document.createElement('span');
            marker.className = 'workflow-stage-marker';
            marker.setAttribute('aria-hidden', 'true');

            var icon = document.createElement('i');
            if (stage.status === 'completed') {
                icon.className = 'fa-solid fa-check';
            } else {
                icon.className = 'fa-solid ' + (STAGE_ICONS[stage.id] || 'fa-circle');
            }
            marker.appendChild(icon);

            var label = document.createElement('span');
            label.className = 'workflow-stage-label';
            label.textContent = stage.title;

            button.appendChild(marker);
            button.appendChild(label);

            button.addEventListener('click', function () {
                selectStage(stage.id);
            });

            li.appendChild(button);
            track.appendChild(li);
        });

        renderWorkflowProgress();
        highlightSelectedStage();
        renderWorkflowDetail();
    }

    function renderWorkflowProgress() {
        var wrapper = document.querySelector('.workflow-track-wrapper');
        var track = document.getElementById('workflowTrack');
        if (!wrapper || !track) return;

        var existingFill = wrapper.querySelector('.workflow-track-progress');
        if (existingFill) existingFill.remove();
        var existingChar = wrapper.querySelector('.workflow-character');
        if (existingChar) existingChar.remove();

        var stages = applicationData.stages;
        var total = stages.length;
        var currentIdx = stageIndex(applicationData.currentStage);

        /* Each stage sits at an evenly spaced point along the 5%–95% track. */
        var trackStart = 5;
        var trackEnd = 95;
        var step = (trackEnd - trackStart) / (total - 1);
        var currentPercent = trackStart + step * currentIdx;

        var fill = document.createElement('div');
        fill.className = 'workflow-track-progress';
        fill.style.width = (currentPercent - trackStart) + '%';
        wrapper.appendChild(fill);

        var character = document.createElement('div');
        character.className = 'workflow-character';
        character.style.left = currentPercent + '%';
        character.setAttribute('aria-hidden', 'true');
        character.innerHTML = '<i class="fa-solid fa-person-running"></i>';
        wrapper.appendChild(character);
    }

    function highlightSelectedStage() {
        var items = document.querySelectorAll('.workflow-stage');
        items.forEach(function (item) {
            var isSelected = item.dataset.stageId === selectedStageId;
            item.classList.toggle('is-selected', isSelected);
            var button = item.querySelector('.workflow-stage-button');
            if (button) button.setAttribute('aria-pressed', String(isSelected));
        });
    }

    function renderWorkflowDetail() {
        var stage = applicationData.stages.find(function (s) { return s.id === selectedStageId; });
        if (!stage) return;

        var titleEl = document.getElementById('workflowDetailTitle');
        var textEl = document.getElementById('workflowDetailText');
        if (titleEl) titleEl.textContent = stage.title;
        if (textEl) textEl.textContent = stage.description;
    }

    function selectStage(stageId) {
        selectedStageId = stageId;
        highlightSelectedStage();
        renderWorkflowDetail();
    }

    /* ---------- Current Status + Next Action ---------- */

    function renderStatus() {
        setField('statusTitle', applicationData.status);
        setField('statusDescription', applicationData.statusDescription);
        setField('progressValue', applicationData.progress);
        setField('lastUpdated', applicationData.lastUpdated);

        var currentStage = applicationData.stages.find(function (s) { return s.id === applicationData.currentStage; });
        setField('nextStepLabel', currentStage ? currentStage.title : '—');

        var fill = document.getElementById('statusProgressFill');
        if (fill) fill.style.width = applicationData.progress + '%';

        renderNextAction();
    }

    function renderNextAction() {
        var button = document.getElementById('nextActionButton');
        var note = document.getElementById('noActionNote');
        if (!button || !note) return;

        if (applicationData.nextAction && applicationData.nextAction.required) {
            button.hidden = false;
            note.hidden = true;
            setField('nextActionText', applicationData.nextAction.label);

            button.onclick = function () {
                handleNextAction(applicationData.nextAction.type);
            };
        } else {
            button.hidden = true;
            note.hidden = false;
        }
    }

    function handleNextAction(type) {
        if (type === 'documents') {
            window.location.href = 'applications.html#documents';
            return;
        }
        window.location.href = 'applications.html';
    }

    /* ---------- Application Activity ---------- */

    function renderActivity() {
        var list = document.getElementById('activityTimeline');
        var viewAllBtn = document.getElementById('viewAllActivity');
        if (!list) return;

        list.innerHTML = '';

        var items = applicationData.activity;
        var visibleItems = activityExpanded ? items : items.slice(0, VISIBLE_ACTIVITY_COUNT);

        visibleItems.forEach(function (event) {
            var li = document.createElement('li');
            li.className = 'activity-item';
            li.dataset.status = event.status;

            var marker = document.createElement('span');
            marker.className = 'activity-marker';
            marker.setAttribute('aria-hidden', 'true');

            var body = document.createElement('div');
            body.className = 'activity-body';

            var text = document.createElement('div');
            text.className = 'activity-text';

            var title = document.createElement('p');
            title.className = 'activity-title';
            title.textContent = event.title;

            var description = document.createElement('p');
            description.className = 'activity-description';
            description.textContent = event.description;

            text.appendChild(title);
            text.appendChild(description);

            var date = document.createElement('span');
            date.className = 'activity-date';
            date.textContent = event.date;

            body.appendChild(text);
            body.appendChild(date);

            li.appendChild(marker);
            li.appendChild(body);
            list.appendChild(li);
        });

        if (viewAllBtn) {
            if (items.length > VISIBLE_ACTIVITY_COUNT) {
                viewAllBtn.hidden = false;
                viewAllBtn.textContent = activityExpanded ? 'Show less' : 'View all activity';
                viewAllBtn.onclick = function () {
                    activityExpanded = !activityExpanded;
                    renderActivity();
                };
            } else {
                viewAllBtn.hidden = true;
            }
        }
    }

    /* ---------- Application Information ---------- */

    function renderApplicationInfo() {
        var list = document.getElementById('applicationInfoList');
        if (!list) return;

        var info = applicationData.importantInformation;
        var rows = [
            { label: 'Application ID', value: applicationData.applicationId },
            { label: 'Submission date', value: info.submissionDate },
            { label: 'Current stage', value: info.currentStage },
            { label: 'Expected decision', value: info.expectedDecision },
            { label: 'Expected disbursement', value: info.expectedDisbursement }
        ];

        list.innerHTML = '';

        rows.forEach(function (row) {
            var wrapper = document.createElement('div');
            wrapper.className = 'info-row';

            var dt = document.createElement('dt');
            dt.textContent = row.label;

            var dd = document.createElement('dd');
            dd.textContent = row.value;

            wrapper.appendChild(dt);
            wrapper.appendChild(dd);
            list.appendChild(wrapper);
        });
    }

    /* ---------- Quick Actions ---------- */

    function renderQuickActions() {
        var note = document.getElementById('quickActionsNote');
        var downloadBtn = document.querySelector('[data-action="download-summary"]');

        if (downloadBtn) {
            downloadBtn.addEventListener('click', function () {
                downloadApplicationSummary();
                if (note) note.textContent = 'Application summary downloaded.';
            });
        }
    }

    function downloadApplicationSummary() {
        var info = applicationData.importantInformation;
        var lines = [
            'ScholarBridge — Application Summary',
            '',
            'Application ID: ' + applicationData.applicationId,
            'Status: ' + applicationData.status,
            'Progress: ' + applicationData.progress + '%',
            'Current stage: ' + info.currentStage,
            'Submission date: ' + info.submissionDate,
            'Expected decision: ' + info.expectedDecision,
            'Expected disbursement: ' + info.expectedDisbursement,
            '',
            'Application Journey:'
        ];

        applicationData.stages.forEach(function (stage) {
            lines.push('- ' + stage.title + ' (' + stage.status + ')');
        });

        var blob = new Blob([lines.join('\n')], { type: 'text/plain' });
        var url = URL.createObjectURL(blob);
        var link = document.createElement('a');
        link.href = url;
        link.download = applicationData.applicationId + '-summary.txt';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
    }

    /* ---------- Mobile sidebar toggle ---------- */

    function initMobileNav() {
        var toggle = document.getElementById('mobileNavToggle');
        var sidebar = document.getElementById('sidebar');
        if (!toggle || !sidebar) return;

        toggle.addEventListener('click', function () {
            var isOpen = sidebar.classList.toggle('is-open');
            toggle.setAttribute('aria-expanded', String(isOpen));
        });

        document.addEventListener('click', function (event) {
            if (!sidebar.classList.contains('is-open')) return;
            if (sidebar.contains(event.target) || toggle.contains(event.target)) return;
            sidebar.classList.remove('is-open');
            toggle.setAttribute('aria-expanded', 'false');
        });
    }

    /* ---------- Footer include ---------- */

    function loadFooter() {
        var container = document.getElementById('footerContainer');
        if (!container) return;

        fetch('../../components/footer.html')
            .then(function (response) {
                if (!response.ok) throw new Error('Footer failed to load');
                return response.text();
            })
            .then(function (html) {
                container.innerHTML = html;
            })
            .catch(function () {
                /* Footer is non-critical to dashboard function; fail silently. */
            });
    }

    /* ---------- Init ---------- */

    function init() {
        renderHero();
        renderWorkflow();
        renderStatus();
        renderActivity();
        renderApplicationInfo();
        renderQuickActions();
        initMobileNav();
        loadFooter();

        window.addEventListener('resize', renderWorkflowProgress);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();