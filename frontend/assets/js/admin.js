document.addEventListener('DOMContentLoaded', () => {

  // -------------------------------------------------------------
  // 1. PRIMARY CHARTS INITIALIZATION
  // -------------------------------------------------------------
 const applicationsCanvas =
    document.getElementById("applicationsChart");

if (applicationsCanvas) {

    fetch(
        "http://localhost:5000/api/admin/analytics/monthly-application-status"
    )
        .then(response => {

            if (!response.ok) {
                throw new Error(
                    "Failed to load monthly application status"
                );
            }

            return response.json();
        })

        .then(data => {

            const labels = data.map(
                item => item.month
            );

            const applicationsData = data.map(
                item => Number(item.applications)
            );

            const approvedData = data.map(
                item => Number(item.approved)
            );

            const ctx =
                applicationsCanvas.getContext("2d");

            new Chart(ctx, {

                type: "line",

                data: {

                    labels: labels,

                    datasets: [

                        {
                            label: "Applications",

                            data: applicationsData,

                            borderColor: "#2563eb",
                            borderWidth: 3,

                            fill: false,
                            tension: 0.4,

                            pointRadius: 4,
                            pointHoverRadius: 6,

                            pointBackgroundColor: "#2563eb",
                            pointBorderColor: "#ffffff",
                            pointBorderWidth: 2
                        },

                        {
                            label: "Approved",

                            data: approvedData,

                            borderColor: "#10b981",
                            borderWidth: 3,

                            fill: false,
                            tension: 0.4,

                            pointRadius: 4,
                            pointHoverRadius: 6,

                            pointBackgroundColor: "#10b981",
                            pointBorderColor: "#ffffff",
                            pointBorderWidth: 2
                        }

                    ]
                },

                options: {

                    responsive: true,
                    maintainAspectRatio: false,

                    interaction: {
                        mode: "index",
                        intersect: false
                    },

                    plugins: {
                        legend: {
                            display: false
                        }
                    },

                    scales: {

                        x: {
                            grid: {
                                display: false
                            }
                        },

                        y: {
                            beginAtZero: true,

                            ticks: {
                                precision: 0
                            }
                        }
                    }
                }
            });
        })

        .catch(error => {

            console.error(
                "Monthly application status chart error:",
                error
            );

        });
}
  // -------------------------------------------------------------
  // 2. CATEGORY APPLICATIONS CHART
  // -------------------------------------------------------------

  const categoryCanvas = document.getElementById("categoryChart");

  if (categoryCanvas) {
    fetch("http://localhost:5000/api/admin/analytics/category-applications")
      .then(response => {
        if (!response.ok) {
          throw new Error("Failed to load category applications");
        }

        return response.json();
      })
      .then(data => {

        const labels = data.map(item => item.category);

        const applicationData = data.map(
          item => Number(item.total_applications)
        );

        // Update category percentage labels
        const totalApplications = applicationData.reduce(
          (sum, value) => sum + value,
          0
        );

        const percentageContainer =
          categoryCanvas.parentElement.nextElementSibling;

        if (percentageContainer) {

          const dotColors = [
            "bg-blue-600",
            "bg-purple-500",
            "bg-emerald-500",
            "bg-pink-500",
            "bg-amber-500"
          ];

          percentageContainer.innerHTML = "";

          data.forEach((item, index) => {

            const count = Number(item.total_applications);

            const percentage = totalApplications > 0
              ? Math.round((count / totalApplications) * 100)
              : 0;

            const row = document.createElement("div");

            row.className =
              "flex justify-between items-center";

            row.innerHTML = `
                <span class="flex items-center gap-1.5">
                    <span class="w-2 h-2 rounded-full ${dotColors[index % dotColors.length]}"></span>
                    ${item.category}
                </span>

                <span class="text-slate-500 font-semibold">
                    ${percentage}%
                </span>
            `;

            percentageContainer.appendChild(row);
          });
        }

        const ctx = categoryCanvas.getContext("2d");

        new Chart(ctx, {
          type: "doughnut",

          data: {
            labels: labels,

            datasets: [
              {
                data: applicationData,

                backgroundColor: [
                  "#2563eb",
                  "#10b981",
                  "#f59e0b",
                  "#ef4444"
                ],

                borderWidth: 0
              }
            ]
          },

          options: {
            responsive: true,
            maintainAspectRatio: false,

            cutout: "68%",

            plugins: {
              legend: {
                display: false
              }
            }
          }
        });
      })

      .catch(error => {
        console.error(
          "Category applications chart error:",
          error
        );
      });
  }
  // -------------------------------------------------------------
  // 2. SCHOLARSHIP MODAL & TABLE LOGIC
  // -------------------------------------------------------------
  const addScholarshipBtn = document.getElementById('addScholarshipBtn');
  const modalOverlay = document.getElementById('addScholarshipModal');
  const closeModalBtn = document.getElementById('closeModalBtn');
  const addScholarshipForm = document.getElementById('addScholarshipForm');
  const tableBody = document.getElementById('tableBody');
  const visibleCount = document.getElementById('visibleCount');

  async function loadScholarships() {
    try {
      const response = await fetch("http://localhost:5000/api/admin/scholarships");

      if (!response.ok) {
        throw new Error("Failed to load scholarships");
      }

      const scholarships = await response.json();

      if (!tableBody) return;

      tableBody.innerHTML = "";

      scholarships.forEach((scholarship) => {
        const amount = Number(scholarship.amount || 0).toLocaleString("en-IN");

        const row = `
        <tr class="hover:bg-slate-50">
          <td class="px-4 py-4">
            <input type="checkbox" class="row-check">
          </td>

          <td class="px-4 py-4">
            <div class="font-semibold text-slate-800">
              ${scholarship.scholarship_name || "-"}
            </div>
            <div class="font-mono text-xs text-slate-400">
              SCH-${scholarship.scholarship_id}
            </div>
          </td>

          <td class="px-4 py-4">
            ${scholarship.provider_name || "-"}
          </td>

          <td class="px-4 py-4">
            ${scholarship.category_name || "-"}
          </td>

          <td class="px-4 py-4 font-semibold">
            ₹${amount}
          </td>

          <td class="px-4 py-4">-</td>

          <td class="px-4 py-4">-</td>

          <td class="px-4 py-4">
            <span class="font-bold">
              ${scholarship.application_end_date
            ? new Date(scholarship.application_end_date).toLocaleDateString("en-IN")
            : "-"
          }
            </span>
          </td>

          <td class="px-4 py-4">
            ${scholarship.status || "-"}
          </td>

          <td class="px-4 py-4">
            <div class="flex gap-2">
              <button
                type="button"
                class="view-btn px-2 py-1 rounded border"
                data-id="${scholarship.scholarship_id}">
                View
              </button>

              <button
                type="button"
                class="edit-btn px-2 py-1 rounded border"
                data-id="${scholarship.scholarship_id}">
                Edit
              </button>

              <button
                type="button"
                class="delete-btn px-2 py-1 rounded border"
                data-id="${scholarship.scholarship_id}">
                Delete
              </button>
            </div>
          </td>
        </tr>
      `;

        tableBody.insertAdjacentHTML("beforeend", row);
      });

      if (visibleCount) {
        visibleCount.textContent = scholarships.length;
      }

    } catch (error) {
      console.error("Error loading scholarships:", error);
    }
  }

  async function loadCategoryFilter() {
    try {
      const response = await fetch(
        "http://localhost:5000/api/admin/categories"
      );

      if (!response.ok) {
        throw new Error("Failed to load categories");
      }

      const categories = await response.json();

      if (!categoryFilter) return;

      categoryFilter.innerHTML =
        '<option value="All">All Categories</option>';

      categories.forEach(category => {
        const option = document.createElement("option");

        option.value = category.category_name;
        option.textContent = category.category_name;

        categoryFilter.appendChild(option);
      });

    } catch (error) {
      console.error("Category filter error:", error);
    }
  }

  if (modalOverlay) {
    modalOverlay.className = 'fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 hidden';
  }

  if (addScholarshipBtn && modalOverlay) {
    addScholarshipBtn.addEventListener('click', () => {
      modalOverlay.classList.remove('hidden');
    });
  }

  const closeModal = () => {
    if (modalOverlay) modalOverlay.classList.add('hidden');
    if (addScholarshipForm) addScholarshipForm.reset();
  };

  if (closeModalBtn) closeModalBtn.addEventListener('click', closeModal);

  if (modalOverlay) {
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) closeModal();
    });
  }

  if (addScholarshipForm) {
    addScholarshipForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const name = document.getElementById('modalName')?.value.trim() || '';
      const org = document.getElementById('modalOrg')?.value.trim() || '';
      const category = document.getElementById('modalCategory')?.value || '';
      const amount = parseFloat(document.getElementById('modalAmount')?.value) || 0;
      const deadline = document.getElementById('modalDeadline')?.value || '';
      const description = document.getElementById('modalDesc')?.value.trim() || '';

      const minimumPercentage =
        document.getElementById('minimumPercentage')?.value || null;

      const maximumFamilyIncome =
        document.getElementById('maximumFamilyIncome')?.value || null;

      const eligibleCategory =
        document.getElementById('eligibleCategory')?.value.trim() || null;

      const eligibleGender =
        document.getElementById('eligibleGender')?.value || 'Any';

      const eligibleCourse =
        document.getElementById('eligibleCourse')?.value.trim() || null;

      const ageLimit =
        document.getElementById('ageLimit')?.value || null;

      try {
        // Category name se category_id find karna
        const categoryResponse = await fetch(
          "http://localhost:5000/api/admin/categories"
        );

        if (!categoryResponse.ok) {
          throw new Error("Could not load categories");
        }

        const categories = await categoryResponse.json();

        const selectedCategory = categories.find(
          (item) => item.category_name === category
        );

        if (!selectedCategory) {
          alert("Selected category not found.");
          return;
        }

        // Scholarship database mein save karna
        const response = await fetch(
          "http://localhost:5000/api/admin/scholarships",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json"
            },
            body: JSON.stringify({
              category_id: selectedCategory.category_id,
              scholarship_name: name,
              provider_name: org,
              description: description,
              amount: amount,
              application_start_date: new Date().toISOString().split("T")[0],
              application_end_date: deadline,
              status: "Open"
            })
          }
        );

        if (!response.ok) {
          throw new Error("Failed to create scholarship");
        }

        const scholarshipData = await response.json();

        const scholarshipId = scholarshipData.scholarship_id;

        const eligibilityResponse = await fetch(
          `http://localhost:5000/api/admin/scholarships/${scholarshipId}/eligibility`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json"
            },
            body: JSON.stringify({
              minimum_percentage: minimumPercentage,
              maximum_family_income: maximumFamilyIncome,
              eligible_category: eligibleCategory,
              eligible_gender: eligibleGender,
              eligible_course: eligibleCourse,
              age_limit: ageLimit
            })
          }
        );

        if (!eligibilityResponse.ok) {
          throw new Error("Failed to save eligibility criteria");
        }

        alert("Scholarship added successfully!");

        closeModal();

        // Database se fresh data table mein load karo
        await loadScholarships();

        if (addScholarshipForm) {
          addScholarshipForm.reset();
        }

      } catch (error) {
        console.error("Error adding scholarship:", error);
        alert("Failed to add scholarship. Check the console.");
      }
    });
  }

  // -------------------------------------------------------------
  // 3. SCHOLARSHIP SEARCH & CATEGORY/STATUS FILTERING
  // -------------------------------------------------------------
  const searchInput = document.getElementById('searchInput');
  const categoryFilter = document.getElementById('categoryFilter');
  const statusFilter = document.getElementById('statusFilter');
  const resetBtn = document.getElementById('resetBtn');

  function filterTable() {
    if (!tableBody) return;

    const searchTerm = searchInput ? searchInput.value.toLowerCase().trim() : '';
    const selectedCategory = categoryFilter ? categoryFilter.value : 'All';
    const selectedStatus = statusFilter ? statusFilter.value : 'All';

    const rows = tableBody.querySelectorAll('tr');
    let visibleRowsCount = 0;

    rows.forEach(row => {
      const rowText = row.textContent.toLowerCase();
      const categoryCell = row.children[3] ? row.children[3].textContent.trim() : '';
      const statusCell = row.children[8] ? row.children[8].textContent.trim() : '';

      const matchesSearch = searchTerm === '' || rowText.includes(searchTerm);
      const matchesCategory = selectedCategory === 'All' || categoryCell === selectedCategory;
      const matchesStatus = selectedStatus === 'All' || statusCell === selectedStatus;

      if (matchesSearch && matchesCategory && matchesStatus) {
        row.style.display = '';
        visibleRowsCount++;
      } else {
        row.style.display = 'none';
      }
    });

    if (visibleCount) visibleCount.textContent = visibleRowsCount;
  }

  if (searchInput) searchInput.addEventListener('input', filterTable);
  if (categoryFilter) categoryFilter.addEventListener('change', filterTable);
  if (statusFilter) statusFilter.addEventListener('change', filterTable);

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      if (searchInput) searchInput.value = '';
      if (categoryFilter) categoryFilter.value = 'All';
      if (statusFilter) statusFilter.value = 'All';
      filterTable();
    });
  }

  // -------------------------------------------------------------
  // 4. SCHOLARSHIP TABLE ACTIONS (VIEW, EDIT, DELETE)
  // -------------------------------------------------------------
  const viewModal = document.getElementById('viewScholarshipModal');
  const viewModalContent = document.getElementById('viewModalContent');
  const closeViewModalBtn = document.getElementById('closeViewModalBtn');
  const closeViewModalBtn2 = document.getElementById('closeViewModalBtn2');

  const editModal = document.getElementById('editScholarshipModal');
  const editModalInput = document.getElementById('editModalInput');
  const editScholarshipForm = document.getElementById('editScholarshipForm');
  const closeEditModalBtn = document.getElementById('closeEditModalBtn');
  const cancelEditModalBtn = document.getElementById('cancelEditModalBtn');

  let activeRowForEdit = null;

  const openModalHelper = (m) => m?.classList.remove('hidden');
  const closeModalHelper = (m) => m?.classList.add('hidden');

  [closeViewModalBtn, closeViewModalBtn2].forEach(btn => {
    btn?.addEventListener('click', () => closeModalHelper(viewModal));
  });

  [closeEditModalBtn, cancelEditModalBtn].forEach(btn => {
    btn?.addEventListener('click', () => closeModalHelper(editModal));
  });

  viewModal?.addEventListener('click', (e) => {
    if (e.target === viewModal) closeModalHelper(viewModal);
  });

  editModal?.addEventListener('click', (e) => {
    if (e.target === editModal) closeModalHelper(editModal);
  });

  editScholarshipForm?.addEventListener('submit', async (e) => {
    e.preventDefault();

    if (!activeRowForEdit || !editModalInput) return;

    const editBtn = activeRowForEdit.querySelector('.edit-btn');
    const scholarshipId = editBtn?.dataset.id;
    const newName = editModalInput.value.trim();

    if (!scholarshipId || !newName) {
      alert("Scholarship ID or name is missing.");
      return;
    }

    try {
      // 1. Existing scholarship data load
      const scholarshipResponse = await fetch(
        "http://localhost:5000/api/admin/scholarships"
      );

      if (!scholarshipResponse.ok) {
        throw new Error("Could not load scholarships");
      }

      const scholarships = await scholarshipResponse.json();

      const scholarship = scholarships.find(
        item => String(item.scholarship_id) === String(scholarshipId)
      );

      console.log("EDIT SCHOLARSHIP DATA:", scholarship);

      if (!scholarship) {
        throw new Error("Scholarship not found");
      }

      const formatDate = (value) => {
        if (!value) return null;
        return String(value).substring(0, 10);
      };

      // 2. Scholarship update
      const scholarshipUpdateResponse = await fetch(
        `http://localhost:5000/api/admin/scholarships/${scholarshipId}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            category_id: scholarship.category_id,
            scholarship_name: newName,
            provider_name: scholarship.provider_name,
            description: scholarship.description || "",
            amount: scholarship.amount,
            application_start_date:
              formatDate(scholarship.application_start_date),
            application_end_date:
              formatDate(scholarship.application_end_date),
            status: scholarship.status || "Open"
          })
        }
      );

      if (!scholarshipUpdateResponse.ok) {
        throw new Error("Scholarship update failed");
      }

      // 3. Existing eligibility record load
      const eligibilityResponse = await fetch(
        `http://localhost:5000/api/admin/scholarships/${scholarshipId}/eligibility`
      );

      if (!eligibilityResponse.ok) {
        throw new Error("Failed to load eligibility criteria");
      }

      const eligibilityData = await eligibilityResponse.json();
      const eligibility = eligibilityData[0];

      // 4. Eligibility update
      if (eligibility) {
        const eligibilityUpdateResponse = await fetch(
          `http://localhost:5000/api/admin/eligibility/${eligibility.eligibility_id}`,
          {
            method: "PUT",
            headers: {
              "Content-Type": "application/json"
            },
            body: JSON.stringify({
              minimum_percentage:
                document.getElementById('editMinimumPercentage')?.value || null,

              maximum_family_income:
                document.getElementById('editMaximumFamilyIncome')?.value || null,

              eligible_category:
                document.getElementById('editEligibleCategory')?.value.trim() || null,

              eligible_gender:
                document.getElementById('editEligibleGender')?.value || "Any",

              eligible_course:
                document.getElementById('editEligibleCourse')?.value.trim() || null,

              age_limit:
                document.getElementById('editAgeLimit')?.value || null
            })
          }
        );

        if (!eligibilityUpdateResponse.ok) {
          throw new Error("Eligibility update failed");
        }
      }

      alert("Scholarship and eligibility updated successfully.");

      closeModalHelper(editModal);

      if (typeof loadScholarships === "function") {
        loadScholarships();
      }

    } catch (error) {
      console.error("Edit error:", error);
      alert("Failed to update scholarship or eligibility.");
    }
  });

  document.getElementById('deleteEligibilityBtn')?.addEventListener('click', async () => {

    if (!activeRowForEdit) return;

    const editBtn = activeRowForEdit.querySelector('.edit-btn');
    const scholarshipId = editBtn?.dataset.id;

    if (!scholarshipId) {
      alert("Scholarship ID not found.");
      return;
    }

    const confirmed = confirm(
      "Are you sure you want to delete this eligibility criteria?"
    );

    if (!confirmed) {
      return;
    }

    try {
      // Existing eligibility record find karo
      const response = await fetch(
        `http://localhost:5000/api/admin/scholarships/${scholarshipId}/eligibility`
      );

      if (!response.ok) {
        throw new Error("Failed to load eligibility");
      }

      const eligibilityData = await response.json();
      const eligibility = eligibilityData[0];

      if (!eligibility) {
        alert("No eligibility criteria found.");
        return;
      }

      // Eligibility delete
      const deleteResponse = await fetch(
        `http://localhost:5000/api/admin/eligibility/${eligibility.eligibility_id}`,
        {
          method: "DELETE"
        }
      );

      if (!deleteResponse.ok) {
        throw new Error("Delete request failed");
      }

      const data = await deleteResponse.json();

      alert(data.message || "Eligibility criteria deleted successfully.");

      closeModalHelper(editModal);

    } catch (error) {
      console.error("Delete eligibility error:", error);
      alert("Failed to delete eligibility criteria.");
    }
  });

  if (tableBody) {
    tableBody.addEventListener('click', async (e) => {
      const editBtn = e.target.closest('.edit-btn');
      const viewBtn = e.target.closest('.view-btn');
      const deleteBtn = e.target.closest('.delete-btn');

      const targetRow = e.target.closest('tr');
      if (!targetRow) return;

      const scholarshipName =
        targetRow.querySelector('td:nth-child(2) .font-semibold')?.textContent || 'Scholarship';

      if (deleteBtn) {
        const scholarshipId = deleteBtn.dataset.id;

        if (!scholarshipId) {
          alert("Scholarship ID not found.");
          return;
        }

        const confirmed = confirm("Are you sure you want to delete this scholarship?");

        if (!confirmed) {
          return;
        }

        fetch(`http://localhost:5000/api/admin/scholarships/${scholarshipId}`, {
          method: "DELETE"
        })
          .then(response => {
            if (!response.ok) {
              throw new Error("Delete request failed");
            }

            return response.json();
          })
          .then(data => {
            alert(data.message || "Scholarship deleted successfully.");

            loadScholarships();
          })
          .catch(error => {
            console.error("Delete error:", error);
            alert("Failed to delete scholarship.");
          });
      }
      if (viewBtn) {
        const id = viewBtn.dataset.id;
        const org = targetRow.querySelector('td:nth-child(3)')?.textContent || 'N/A';
        const category = targetRow.querySelector('td:nth-child(4)')?.textContent.trim() || 'N/A';
        const amount = targetRow.querySelector('td:nth-child(5)')?.textContent || 'N/A';
        const seats = targetRow.querySelector('td:nth-child(6)')?.textContent || 'N/A';
        const deadline = targetRow.querySelector('td:nth-child(8) .font-bold')?.textContent || 'N/A';
        const scholarshipResponse = await fetch(
          "http://localhost:5000/api/admin/scholarships"
        );

        if (!scholarshipResponse.ok) {
          throw new Error("Failed to load scholarship details");
        }

        const scholarships = await scholarshipResponse.json();

        const scholarship = scholarships.find(
          item => String(item.scholarship_id) === String(id)
        );

        const description = scholarship?.description || 'N/A';
        const eligibilityResponse = await fetch(
          `http://localhost:5000/api/admin/scholarships/${id}/eligibility`
        );

        const eligibilityData = await eligibilityResponse.json();

        const eligibility = eligibilityData[0] || {};

        if (viewModalContent) {
          viewModalContent.innerHTML = `
            <div class="bg-slate-50 p-3 rounded-xl border border-slate-100">
              <p class="text-[10px] uppercase font-bold text-slate-400">ID: ${id}</p>
              <h4 class="font-bold text-slate-900 text-sm mt-0.5">${scholarshipName}</h4>
            </div>
            <div class="grid grid-cols-2 gap-2.5 pt-1">
              <div class="bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                <span class="text-slate-400 font-medium block text-[11px]">Organization</span>
                <span class="font-semibold text-slate-800">${org}</span>
              </div>
              <div class="bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                <span class="text-slate-400 font-medium block text-[11px]">Category</span>
                <span class="font-semibold text-blue-600">${category}</span>
              </div>
              <div class="bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                <span class="text-slate-400 font-medium block text-[11px]">Amount</span>
                <span class="font-bold text-slate-900">${amount}</span>
              </div>
              <div class="bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                <span class="text-slate-400 font-medium block text-[11px]">Seats / Deadline</span>
                <span class="font-semibold text-slate-800">${seats} Seats • ${deadline}</span>
              </div>
            </div>

            <div class="bg-slate-50 p-3 rounded-xl border border-slate-100">
  <p class="text-slate-400 font-medium text-[11px] mb-1">
    Description
  </p>

  <p class="font-semibold text-slate-800 text-sm">
    ${description}
  </p>
</div>

            <div class="bg-slate-50 p-3 rounded-xl border border-slate-100">
  <p class="text-slate-400 font-medium text-[11px] mb-2">
    Eligibility Criteria
  </p>

  <div class="grid grid-cols-2 gap-2 text-sm">
    <div>
      <span class="text-slate-400">Minimum Percentage</span>
      <p class="font-semibold text-slate-800">
        ${eligibility.minimum_percentage ?? 'N/A'}%
      </p>
    </div>

    <div>
      <span class="text-slate-400">Maximum Family Income</span>
      <p class="font-semibold text-slate-800">
        ₹${eligibility.maximum_family_income ?? 'N/A'}
      </p>
    </div>

    <div>
      <span class="text-slate-400">Category</span>
      <p class="font-semibold text-slate-800">
        ${eligibility.eligible_category ?? 'N/A'}
      </p>
    </div>

    <div>
      <span class="text-slate-400">Gender</span>
      <p class="font-semibold text-slate-800">
        ${eligibility.eligible_gender ?? 'Any'}
      </p>
    </div>

    <div>
      <span class="text-slate-400">Course</span>
      <p class="font-semibold text-slate-800">
        ${eligibility.eligible_course ?? 'N/A'}
      </p>
    </div>

    <div>
      <span class="text-slate-400">Age Limit</span>
      <p class="font-semibold text-slate-800">
        ${eligibility.age_limit ?? 'N/A'}
      </p>
    </div>
  </div>
</div>
          `;
        }
        openModalHelper(viewModal);
      }

      if (editBtn) {

        activeRowForEdit = targetRow;

        const scholarshipId = editBtn.dataset.id;

        try {
          // Scholarship data
          const scholarshipResponse = await fetch(
            "http://localhost:5000/api/admin/scholarships"
          );

          if (!scholarshipResponse.ok) {
            throw new Error("Failed to load scholarship");
          }

          const scholarships = await scholarshipResponse.json();

          const scholarship = scholarships.find(
            item => String(item.scholarship_id) === String(scholarshipId)
          );

          if (!scholarship) {
            throw new Error("Scholarship not found");
          }

          // Scholarship fields fill
          document.getElementById('editModalInput').value =
            scholarship.scholarship_name || '';

          document.getElementById('editModalOrg').value =
            scholarship.provider_name || '';

          document.getElementById('editModalAmount').value =
            scholarship.amount ?? '';

          document.getElementById('editModalDeadline').value =
            scholarship.application_end_date
              ? String(scholarship.application_end_date).substring(0, 10)
              : '';

          document.getElementById('editModalDesc').value =
            scholarship.description || '';

          // Categories load
          const categoryResponse = await fetch(
            "http://localhost:5000/api/admin/categories"
          );

          if (!categoryResponse.ok) {
            throw new Error("Failed to load categories");
          }

          const categories = await categoryResponse.json();

          const categorySelect =
            document.getElementById('editModalCategory');

          if (categorySelect) {

            categorySelect.innerHTML =
              '<option value="">Select category</option>';

            categories.forEach(category => {

              const option = document.createElement('option');

              option.value = category.category_id;
              option.textContent = category.category_name;

              if (
                String(category.category_id) ===
                String(scholarship.category_id)
              ) {
                option.selected = true;
              }

              categorySelect.appendChild(option);
            });
          }

          // Existing eligibility load
          const eligibilityResponse = await fetch(
            `http://localhost:5000/api/admin/scholarships/${scholarshipId}/eligibility`
          );

          if (!eligibilityResponse.ok) {
            throw new Error("Failed to load eligibility criteria");
          }

          const eligibilityData = await eligibilityResponse.json();
          const eligibility = eligibilityData[0] || {};

          document.getElementById('editMinimumPercentage').value =
            eligibility.minimum_percentage ?? '';

          document.getElementById('editMaximumFamilyIncome').value =
            eligibility.maximum_family_income ?? '';

          document.getElementById('editEligibleCategory').value =
            eligibility.eligible_category ?? '';

          document.getElementById('editEligibleGender').value =
            eligibility.eligible_gender ?? 'Any';

          document.getElementById('editEligibleCourse').value =
            eligibility.eligible_course ?? '';

          document.getElementById('editAgeLimit').value =
            eligibility.age_limit ?? '';

        } catch (error) {

          console.error("Load edit data error:", error);
          alert("Failed to load scholarship details.");

          return;
        }

        openModalHelper(editModal);
      }
    });
  }

  // -------------------------------------------------------------
  // 5. USER MANAGEMENT SYSTEM
  // -------------------------------------------------------------
  let usersData = [];

  // =====================================================
  // USER MANAGEMENT - LOAD USERS FROM DATABASE
  // =====================================================

  async function loadUsersFromDatabase() {
    try {
      const response = await fetch(
        "http://localhost:5000/api/admin/users"
      );

      if (!response.ok) {
        throw new Error("Failed to fetch users");
      }

      const users = await response.json();

      console.log("Users from database:", users);

      usersData = users.map(user => ({
        id: user.user_id,
        name: user.full_name,
        email: user.email,
        role: user.role,
        status: user.account_status,
        joined: user.created_at,
        applications: user.application_count
      }));

      renderUserTable();

    } catch (error) {
      console.error("Load users error:", error);
    }
  }

  loadUsersFromDatabase();

  let currentRoleFilter = 'All';
  let targetUserId = null;

  const userTableBody = document.getElementById('userTableBody');
  const userStatusFilter = document.getElementById('statusFilter');
  const sortSelect = document.getElementById('sortSelect');
  const roleTabs = document.querySelectorAll('.role-tab');

  const inviteModal = document.getElementById('inviteModal');
  const openInviteBtn = document.getElementById('openInviteModalBtn');
  const closeInviteBtn = document.getElementById('closeInviteModalBtn');
  const cancelInviteBtn = document.getElementById('cancelInviteModalBtn');
  const inviteForm = document.getElementById('inviteUserForm');

  const userViewModal = document.getElementById('userViewModal');
  const userEditModal = document.getElementById('userEditModal');
  const suspendModal = document.getElementById('suspendUserModal');

  function renderUserTable() {
    if (!userTableBody) return;

    let filtered = [...usersData];

    if (currentRoleFilter !== 'All') {
      filtered = filtered.filter(
        u => u.role.toLowerCase() === currentRoleFilter.toLowerCase()
      );
    }
    if (userStatusFilter && userStatusFilter.value !== 'All') {
      filtered = filtered.filter(
        u => u.status.toLowerCase() === userStatusFilter.value.toLowerCase()
      );
    }
    if (searchInput && searchInput.value.trim() !== '') {

      const q = searchInput.value.toLowerCase().trim();

      filtered = filtered.filter(u =>
        (u.name || '').toLowerCase().includes(q) ||
        (u.email || '').toLowerCase().includes(q)
      );

    }

    if (sortSelect) {
      const sortValue = sortSelect.value;
      filtered.sort((a, b) => {
        if (sortValue === 'name-asc') return a.name.localeCompare(b.name);
        if (sortValue === 'name-desc') return b.name.localeCompare(a.name);
        if (sortValue === 'date-newest') return new Date(b.joined) - new Date(a.joined);
        if (sortValue === 'date-oldest') return new Date(a.joined) - new Date(b.joined);
        return 0;
      });
    }

    userTableBody.innerHTML = '';

    if (filtered.length === 0) {
      userTableBody.innerHTML = `
        <tr>
          <td colspan="8" class="text-center py-8 text-slate-400 font-medium text-xs">
            No users found matching the selected criteria.
          </td>
        </tr>`;
      updateTabCounts();
      return;
    }

    filtered.forEach(user => {
      const initials = user.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);

      const roleBadgeStyles = {
        student: 'bg-blue-50 text-blue-600',
        verifier: 'bg-emerald-50 text-emerald-600',
        admin: 'bg-purple-50 text-purple-600'
      };

      const roleKey = user.role.toLowerCase();

      const statusKey = user.status.toLowerCase();

      const isSuspendedOrInactive =
        statusKey === 'suspended' || statusKey === 'inactive';
      const actionBtnClass = isSuspendedOrInactive
        ? 'border-emerald-200 bg-emerald-50 hover:bg-emerald-100 text-emerald-700'
        : 'border-amber-200 bg-amber-50 hover:bg-amber-100 text-amber-700';
      const actionBtnText = isSuspendedOrInactive ? 'Activate' : 'Suspend';

      const tr = document.createElement('tr');
      tr.className = 'hover:bg-slate-50/60 transition-colors';
      tr.innerHTML = `
        <td class="py-3.5 px-4 text-center">
          <input type="checkbox" class="rounded border-slate-300 text-blue-600 focus:ring-blue-500">
        </td>
        <td class="py-3.5 px-4">
          <div class="flex items-center gap-3">
            <div class="w-8 h-8 rounded-lg bg-indigo-600 text-white font-bold flex items-center justify-center text-xs">${initials}</div>
            <div>
              <p class="font-bold text-slate-900">${user.name}</p>
              <p class="text-[10px] text-slate-400 font-mono">${user.id}</p>
            </div>
          </div>
        </td>
        <td class="py-3.5 px-4 font-medium text-slate-600">${user.email}</td>
        <td class="py-3.5 px-4">
          <span class="${roleBadgeStyles[roleKey] || 'bg-slate-50 text-slate-600'} text-[11px] font-bold px-2.5 py-1 rounded-lg">${user.role}</span>
        </td>
        <td class="py-3.5 px-4">
          <span class="inline-flex items-center gap-1.5 ${isSuspendedOrInactive ? 'text-rose-500' : 'text-emerald-600'} font-bold text-[11px]">
            <span class="w-1.5 h-1.5 rounded-full ${isSuspendedOrInactive ? 'bg-rose-500' : 'bg-emerald-500'}"></span> ${user.status}
          </span>
        </td>
        <td class="py-3.5 px-4 font-medium text-slate-500">${user.joined}</td>
        <td class="py-3.5 px-4 font-bold text-slate-800">${user.applications || '—'}</td>
        <td class="py-3.5 px-4">
          <div class="flex items-center justify-center gap-1.5">
            <button data-id="${user.id}" class="btn-view px-2.5 py-1 border border-slate-200 hover:bg-slate-100 rounded-lg text-slate-600 font-semibold transition-colors">View</button>
            <button data-id="${user.id}" class="btn-edit px-2.5 py-1 border border-slate-200 hover:bg-slate-100 rounded-lg text-slate-600 font-semibold transition-colors">Edit</button>
            <button data-id="${user.id}" class="btn-suspend px-2.5 py-1 border ${actionBtnClass} rounded-lg font-semibold transition-colors">${actionBtnText}</button>
          </div>
        </td>
      `;
      userTableBody.appendChild(tr);
    });

    updateTabCounts();
  }

  function updateTabCounts() {
    const countAll = document.getElementById('count-all');
    const countStudent = document.getElementById('count-student');
    const countVerifier = document.getElementById('count-verifier');
    const countAdmin = document.getElementById('count-admin');

    if (countAll) countAll.textContent = usersData.length;
    if (countStudent) countStudent.textContent = usersData.filter(u => u.role.toLowerCase() === 'student').length;
    if (countVerifier) countVerifier.textContent = usersData.filter(u => u.role.toLowerCase() === 'verifier').length;
    if (countAdmin) countAdmin.textContent = usersData.filter(u => u.role.toLowerCase() === 'admin').length;
  }

  roleTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      roleTabs.forEach(t => {
        t.classList.remove('text-blue-600', 'border-b-2', 'border-blue-600', 'font-bold');
        t.classList.add('text-slate-400', 'font-semibold');
        const badge = t.querySelector('span');
        if (badge) {
          badge.classList.remove('bg-blue-50', 'text-blue-600');
          badge.classList.add('bg-slate-100', 'text-slate-500');
        }
      });

      tab.classList.remove('text-slate-400', 'font-semibold');
      tab.classList.add('text-blue-600', 'border-b-2', 'border-blue-600', 'font-bold');
      const activeBadge = tab.querySelector('span');
      if (activeBadge) {
        activeBadge.classList.remove('bg-slate-100', 'text-slate-500');
        activeBadge.classList.add('bg-blue-50', 'text-blue-600');
      }

      currentRoleFilter = tab.getAttribute('data-role');
      renderUserTable();
    });
  });

  if (userTableBody) {
    userTableBody.addEventListener('click', async (e) => {
      console.log("TABLE CLICK:", e.target);
      const viewBtn = e.target.closest('.btn-view');
      const editBtn = e.target.closest('.btn-edit');
      const suspendBtn = e.target.closest('.btn-suspend');

      if (viewBtn) handleUserView(viewBtn.dataset.id);
      if (editBtn) {
        handleUserEdit(editBtn.dataset.id);
      }
      if (suspendBtn) handleUserSuspendModal(suspendBtn.dataset.id);
    });
  }

  function handleUserView(id) {
    const user = usersData.find(u => String(u.id) === String(id));
    console.log("FOUND USER:", user);
    if (!user) return;

    const content = document.getElementById('userViewContent');
    if (content) {
      content.innerHTML = `
        <div class="space-y-2 text-xs">
          <p><strong class="text-slate-700">User ID:</strong> <span class="font-mono text-slate-500">${user.id}</span></p>
          <p><strong class="text-slate-700">Full Name:</strong> ${user.name}</p>
          <p><strong class="text-slate-700">Email:</strong> ${user.email}</p>
          <p><strong class="text-slate-700">Role:</strong> ${user.role}</p>
          <p><strong class="text-slate-700">Status:</strong> ${user.status}</p>
          <p><strong class="text-slate-700">Joined Date:</strong> ${user.joined}</p>
          <p><strong class="text-slate-700">Applications:</strong> ${user.applications}</p>
        </div>
      `;
    }
    userViewModal?.classList.remove('hidden');
  }

  function handleUserEdit(id) {
    const user = usersData.find(u => String(u.id) === String(id));
    if (!user) return;

    document.getElementById('editUserId').value = user.id;
    document.getElementById('editUserName').value = user.name;
    document.getElementById('editUserEmail').value = user.email;
    document.getElementById('editUserRole').value =
      user.role.charAt(0).toUpperCase() + user.role.slice(1);

    userEditModal?.classList.remove('hidden');
  }

  document.getElementById('userEditForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();

    const id = document.getElementById('editUserId').value;

    const fullName = document.getElementById('editUserName').value.trim();
    const email = document.getElementById('editUserEmail').value.trim();
    const role = document.getElementById('editUserRole').value;

    try {
      const response = await fetch(
        `http://localhost:5000/api/admin/users/${id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            full_name: fullName,
            email: email,
            role: role
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to update user");
      }

      console.log("User updated:", data);

      userEditModal?.classList.add('hidden');

      await loadUsersFromDatabase();

    } catch (error) {
      console.error("Update user error:", error);
      alert("Failed to update user");
    }
  });

  function handleUserSuspendModal(id) {
    targetUserId = id;
    const user = usersData.find(u => String(u.id) === String(id));
    if (!user) return;

    const actionText = user.status.toLowerCase() === 'active'
      ? 'suspend'
      : 'activate';
    document.getElementById('suspendModalTitle').textContent = `${actionText.toUpperCase()} User`;
    document.getElementById('suspendModalBody').textContent = `Are you sure you want to ${actionText} ${user.name}?`;

    suspendModal?.classList.remove('hidden');
  }

  document.getElementById('confirmSuspendBtn')?.addEventListener('click', async () => {

    const user = usersData.find(
      u => String(u.id) === String(targetUserId)
    );

    if (!user) return;

    const newStatus = user.status.toLowerCase() === 'active'
      ? 'Suspended'
      : 'Active';

    try {
      const response = await fetch(
        `http://localhost:5000/api/admin/users/${targetUserId}/status`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            account_status: newStatus.toLowerCase()
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to update user status");
      }

      user.status = newStatus;

      renderUserTable();

      suspendModal?.classList.add('hidden');

      console.log("User status updated:", data);

    } catch (error) {
      console.error("Update user status error:", error);
    }
  });

  // Invite Modal Actions
  const openInviteModal = () => inviteModal?.classList.remove('hidden');
  const closeInviteModal = () => {
    if (inviteModal) inviteModal.classList.add('hidden');
    if (inviteForm) inviteForm.reset();
  };

  if (openInviteBtn) openInviteBtn.addEventListener('click', openInviteModal);
  if (closeInviteBtn) closeInviteBtn.addEventListener('click', closeInviteModal);
  if (cancelInviteBtn) cancelInviteBtn.addEventListener('click', closeInviteModal);

  if (inviteModal) {
    inviteModal.addEventListener('click', (e) => {
      if (e.target === inviteModal) closeInviteModal();
    });
  }

  if (inviteForm) {
    inviteForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const name = document.getElementById('inviteName').value.trim();
      const email = document.getElementById('inviteEmail').value.trim();
      const role = document.getElementById('inviteRole').value;

      if (!name || !email || !role) {
        alert('Please fill all fields.');
        return;
      }

      // Temporary password for the invited account
      const password = prompt('Set a temporary password for this user:');

      if (!password) {
        return;
      }

      try {
        const response = await fetch(
          'http://localhost:5000/api/admin/users/invite',
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json'
            },
            body: JSON.stringify({
              full_name: name,
              email: email,
              password: password,
              role: role.toLowerCase()
            })
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || 'Failed to invite user');
        }

        alert('User invited successfully.');

        inviteForm.reset();
        closeInviteModal();

        // Reload users from database
        await loadUsers();

      } catch (error) {
        console.error('Invite user error:', error);
        alert(error.message || 'Failed to invite user.');
      }
    });
  }

  ['closeUserViewModal', 'closeUserViewModalBtn'].forEach(id => {
    document.getElementById(id)?.addEventListener('click', () => userViewModal?.classList.add('hidden'));
  });
  ['closeUserEditModal', 'cancelUserEditModal'].forEach(id => {
    document.getElementById(id)?.addEventListener('click', () => userEditModal?.classList.add('hidden'));
  });
  document.getElementById('cancelSuspendModalBtn')?.addEventListener('click', () => suspendModal?.classList.add('hidden'));

  if (userStatusFilter) userStatusFilter.addEventListener('change', renderUserTable);
  if (sortSelect) sortSelect.addEventListener('change', renderUserTable);

  renderUserTable();
  loadCategoryFilter();
  loadScholarships();
});

/* ScholarBridge - functionality for previously inert controls
   (global search, export CSV/PDF, print, timeframe filters, logout). */
(function () {
  'use strict';

  /* ---------------------------------------------------------------
     Toast notifications
  --------------------------------------------------------------- */
  function toast(message, type) {
    let host = document.getElementById('sbToastHost');
    if (!host) {
      host = document.createElement('div');
      host.id = 'sbToastHost';
      host.className = 'sb-toast-host';
      document.body.appendChild(host);
    }
    const el = document.createElement('div');
    el.className = 'sb-toast ' + (type === 'error' ? 'sb-toast-error' : 'sb-toast-ok');
    el.textContent = message;
    host.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(-6px)';
      setTimeout(() => el.remove(), 250);
    }, 2600);
  }

  window.sbToast = toast;
  window.sbDownload = function (name, content, mime) {
    return download(name, content, mime);
  };



  const txt = (el) => (el.textContent || '').replace(/\s+/g, ' ').trim();

  /* ---------------------------------------------------------------
     CSV export helpers
  --------------------------------------------------------------- */
  function csvCell(value) {
    const v = String(value == null ? '' : value).replace(/\s+/g, ' ').trim();
    return /[",\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v;
  }

  function fallbackWindow(filename, content) {
    // Sandboxed preview iframes can silently block <a download>.
    // Show the data inline so it can still be copied/saved.
    const wrap = document.createElement('div');
    wrap.className = 'sb-export-modal';
    wrap.innerHTML =
      '<div class="sb-export-card">' +
      '<div class="sb-export-head"><strong>' +
      filename +
      '</strong><button type="button" class="sb-export-close">&times;</button></div>' +
      '<textarea class="sb-export-text" readonly></textarea>' +
      '<div class="sb-export-actions">' +
      '<button type="button" class="sb-export-copy">Copy CSV</button>' +
      '<button type="button" class="sb-export-open">Open in new tab</button>' +
      '</div></div>';
    const ta = wrap.querySelector('.sb-export-text');
    ta.value = content;
    document.body.appendChild(wrap);

    const close = () => wrap.remove();
    wrap.addEventListener('click', (e) => {
      if (e.target === wrap) close();
    });
    wrap.querySelector('.sb-export-close').addEventListener('click', close);
    wrap.querySelector('.sb-export-copy').addEventListener('click', async () => {
      ta.select();
      try {
        await navigator.clipboard.writeText(content);
      } catch (_) {
        document.execCommand('copy');
      }
      toast('CSV copied to clipboard');
    });
    wrap.querySelector('.sb-export-open').addEventListener('click', () => {
      const w = window.open('', '_blank');
      if (w) {
        w.document.write('<pre>' + content.replace(/[<&]/g, (c) => (c === '<' ? '&lt;' : '&amp;')) + '</pre>');
        w.document.title = filename;
        w.document.close();
      } else {
        toast('Pop-up blocked — use Copy CSV instead', 'error');
      }
    });
    setTimeout(() => ta.select(), 50);
  }

  function download(filename, content, mime) {
    try {
      const blob = new Blob([content], { type: mime || 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      a.rel = 'noopener';
      a.target = '_self';
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 4000);
    } catch (err) {
      fallbackWindow(filename, content);
      return false;
    }

    // If the page is inside a sandboxed iframe the click may be ignored with no
    // error at all — offer the inline fallback so the data is never lost.
    let sandboxed = false;
    try {
      sandboxed = window.top !== window.self;
    } catch (_) {
      sandboxed = true;
    }
    if (sandboxed) setTimeout(() => fallbackWindow(filename, content), 400);
    return true;
  }


  function stamp() {
    const d = new Date();
    const p = (n) => String(n).padStart(2, '0');
    return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate());
  }

  // Rows of the largest visible table on the page -> CSV
  function tableToCsv() {
    const tables = Array.from(document.querySelectorAll('table'));
    if (!tables.length) return null;
    const table = tables.sort(
      (a, b) => b.querySelectorAll('tbody tr').length - a.querySelectorAll('tbody tr').length
    )[0];

    const head = Array.from(table.querySelectorAll('thead th'))
      .map((th) => txt(th))
      .filter((_, i, arr) => arr.length);

    const lines = [];
    if (head.length) lines.push(head.slice(1).map(csvCell).join(','));

    Array.from(table.querySelectorAll('tbody tr')).forEach((tr) => {
      if (tr.offsetParent === null && tr.style.display === 'none') return; // respect filters
      const cells = Array.from(tr.querySelectorAll('td')).slice(1).map((td) => csvCell(txt(td)));
      if (cells.join('').length) lines.push(cells.join(','));
    });
    return lines.length > 1 ? lines.join('\n') : null;
  }

  // Stat cards -> CSV (used on pages without a data table, e.g. dashboard/reports)
  function statsToCsv() {
    const cards = Array.from(document.querySelectorAll('.stat-card'));
    if (!cards.length) return null;
    const lines = ['Metric,Value'];
    cards.forEach((card) => {
      const value = card.querySelector('.stat-value') || card.querySelector('h3');
      const label = card.querySelector('.stat-label') || card.querySelector('p');
      if (value && label) lines.push(csvCell(txt(label)) + ',' + csvCell(txt(value)));
    });
    return lines.length > 1 ? lines.join('\n') : null;
  }

  function pageSlug() {
    const name = (location.pathname.split('/').pop() || 'report').replace(/\.html?$/i, '');
    return (name || 'report').replace(/[^a-z0-9]+/gi, '-').toLowerCase();
  }

  function exportCsv() {
    const csv = tableToCsv() || statsToCsv();
    if (!csv) {
      toast('Nothing to export on this page', 'error');
      return;
    }
    const period = window.__sbTimeframe ? '-' + window.__sbTimeframe.toLowerCase() : '';
    download('scholarbridge-' + pageSlug() + period + '-' + stamp() + '.csv', csv);
    toast('CSV exported');
  }

  function exportPdf() {
    toast('Opening print dialog — choose "Save as PDF"');
    setTimeout(() => window.print(), 350);
  }

  /* ---------------------------------------------------------------
     Wire up export / print / PDF buttons by their label
  --------------------------------------------------------------- */
  function wireActionButtons() {
    document.querySelectorAll('button, a').forEach((btn) => {
      if (btn.dataset.sbWired) return;
      const label = txt(btn).toLowerCase();
      if (!label) return;

      if (label.includes('print')) {
        btn.dataset.sbWired = '1';
        btn.addEventListener('click', (e) => {
          e.preventDefault();
          window.print();
        });
      } else if (label.includes('pdf')) {
        btn.dataset.sbWired = '1';
        btn.addEventListener('click', (e) => {
          e.preventDefault();
          exportPdf();
        });
      } else if (label.includes('export')) {
        btn.dataset.sbWired = '1';
        btn.addEventListener('click', (e) => {
          e.preventDefault();
          exportCsv();
        });
      } else if (label.includes('log out') || label.includes('logout')) {
        btn.dataset.sbWired = '1';
        btn.addEventListener('click', (e) => {
          e.preventDefault();
          if (window.confirm('Log out of ScholarBridge?')) {
            toast('Logged out');
            setTimeout(() => (window.location.href = 'dashboard.html'), 600);
          }
        });
      }
    });
  }

  /* ---------------------------------------------------------------
     Global header search: filters rows and cards on the current page
  --------------------------------------------------------------- */
  function wireGlobalSearch() {
    const input = document.querySelector('header input[placeholder="Search..."]');
    if (!input || input.dataset.sbWired) return;
    input.dataset.sbWired = '1';
    input.setAttribute('aria-label', 'Search this page');
    input.placeholder = 'Search this page…';

    const tables = Array.from(document.querySelectorAll('table tbody'));
    const cards = Array.from(document.querySelectorAll('.stat-card'));

    const run = () => {
      const q = input.value.trim().toLowerCase();
      let matches = 0;

      tables.forEach((tbody) => {
        Array.from(tbody.rows).forEach((row) => {
          if (row.dataset.sbFilteredOut === '1') return; // leave page filters in charge
          const hit = !q || txt(row).toLowerCase().includes(q);
          row.style.display = hit ? '' : 'none';
          if (hit && q) matches++;
        });
      });

      cards.forEach((card) => {
        const hit = !q || txt(card).toLowerCase().includes(q);
        card.style.opacity = hit ? '' : '0.25';
        if (hit && q) matches++;
      });

      const counter = document.getElementById('visibleCount');
      if (counter && tables.length) {
        const shown = tables.reduce(
          (n, tb) => n + Array.from(tb.rows).filter((r) => r.style.display !== 'none').length,
          0
        );
        counter.textContent = String(shown);
      }
      return matches;
    };

    input.addEventListener('input', run);
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const n = run();
        toast(n ? n + ' match' + (n === 1 ? '' : 'es') + ' on this page' : 'No matches on this page', n ? 'ok' : 'error');
      }
      if (e.key === 'Escape') {
        input.value = '';
        run();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === '/' && document.activeElement !== input && !/input|textarea|select/i.test(document.activeElement.tagName)) {
        e.preventDefault();
        input.focus();
      }
    });
  }

  /* ---------------------------------------------------------------
     Timeframe controls (Monthly / Quarterly / Yearly + date selects)
  --------------------------------------------------------------- */
  const MONTH_LABELS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  function aggregate(values, groupSize) {
    const out = [];
    for (let i = 0; i < values.length; i += groupSize) {
      out.push(values.slice(i, i + groupSize).reduce((a, b) => a + (Number(b) || 0), 0));
    }
    return out;
  }

  function applyTimeframeToCharts(mode) {
    if (typeof window.Chart === 'undefined' || !window.Chart.getChart) return;
    document.querySelectorAll('canvas').forEach((canvas) => {
      const chart = window.Chart.getChart(canvas);
      if (!chart || (chart.config.type !== 'line' && chart.config.type !== 'bar')) return;

      if (!chart.$sbBase) {
        chart.$sbBase = {
          labels: chart.data.labels.slice(),
          data: chart.data.datasets.map((d) => d.data.slice()),
        };
      }
      const base = chart.$sbBase;

      if (mode === 'Monthly') {
        chart.data.labels = base.labels.slice();
        chart.data.datasets.forEach((d, i) => (d.data = base.data[i].slice()));
      } else if (mode === 'Quarterly') {
        const size = Math.max(1, Math.ceil(base.labels.length / 4));
        chart.data.labels = aggregate(base.labels.map(() => 1), size).map((_, i) => 'Q' + (i + 1));
        chart.data.datasets.forEach((d, i) => (d.data = aggregate(base.data[i], size)));
      } else {
        // Yearly: single bucket per year window
        chart.data.labels = ['FY 2026-27'];
        chart.data.datasets.forEach((d, i) => (d.data = [aggregate(base.data[i], base.data[i].length)[0]]));
      }

      const ys = chart.options.scales && chart.options.scales.y;
      if (ys) {
        delete ys.max;
        delete ys.min;
      }
      chart.update();
    });
  }

  function wireTimeframe() {
    const groups = Array.from(document.querySelectorAll('div')).filter((div) => {
      const btns = Array.from(div.children).filter((c) => c.tagName === 'BUTTON');
      if (btns.length < 2) return false;
      const labels = btns.map((b) => txt(b));
      return labels.includes('Monthly') && labels.includes('Yearly');
    });

    groups.forEach((group) => {
      const btns = Array.from(group.querySelectorAll('button'));
      btns.forEach((btn) => {
        if (btn.dataset.sbWired) return;
        btn.dataset.sbWired = '1';
        btn.addEventListener('click', () => {
          btns.forEach((b) => {
            b.classList.remove('bg-blue-50', 'text-blue-600', 'font-bold');
            b.classList.add('text-slate-500', 'font-semibold');
          });
          btn.classList.remove('text-slate-500', 'font-semibold');
          btn.classList.add('bg-blue-50', 'text-blue-600', 'font-bold');

          const mode = txt(btn);
          window.__sbTimeframe = mode;
          applyTimeframeToCharts(mode);
          toast(mode + ' view applied');
        });
      });
    });

    // Dashboard date-range select ("Last 30 Days" etc.)
    document.querySelectorAll('select.custom-select').forEach((sel) => {
      if (sel.dataset.sbWired) return;
      sel.dataset.sbWired = '1';
      sel.addEventListener('change', () => {
        const label = sel.options[sel.selectedIndex].textContent.trim();
        window.__sbTimeframe = label.replace(/\s+/g, '-');
        const mode = /quarter/i.test(label) ? 'Quarterly' : 'Monthly';
        applyTimeframeToCharts(mode);
        toast('Showing data for: ' + label);
      });
    });
  }

  /* ---------------------------------------------------------------
     Fix broken sidebar link to the reports page
  --------------------------------------------------------------- */
  function fixLinks() {
    document.querySelectorAll('a[href*="Reports"]').forEach((a) => {
      a.setAttribute('href', 'Reports_Analytics.html');
    });
  }

  /* Add the Settings entry to the sidebar of every page. */
  function addSettingsNav() {
    if (document.querySelector('a[data-sb-nav="settings"]')) return;
    const reports = document.querySelector('aside nav a[href="Reports_Analytics.html"]');
    if (!reports) return;
    const link = reports.cloneNode(true);
    link.setAttribute('href', 'Settings.html');
    link.setAttribute('data-sb-nav', 'settings');
    link.className =
      'flex items-center gap-3 px-3 py-2.5 rounded-xl font-bold text-xs text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-all';
    const icon = link.querySelector('i');
    if (icon) icon.className = 'fa-solid fa-gear';
    const label = link.querySelector('span');
    if (label) {
      label.textContent = 'Settings';
      label.className = 'text-slate-600';
    }
    reports.parentNode.appendChild(link);
  }

  function init() {
    fixLinks();
    addSettingsNav();
    wireActionButtons();

    wireGlobalSearch();
    // charts are created in script.js on DOMContentLoaded; wire after that tick
    setTimeout(wireTimeframe, 0);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

(function () {
  var form = document.getElementById('settingsForm');
  if (!form) {
    return;
  }
  var status = document.getElementById('settingsStatus');
  var KEY = 'sb-settings';

  function apply(data) {
    Object.keys(data || {}).forEach(function (name) {
      var el = form.elements[name];
      if (!el) return;
      if (el.type === 'checkbox') el.checked = !!data[name];
      else el.value = data[name];
    });
  }

  function collect() {
    var out = {};
    Array.prototype.forEach.call(form.elements, function (el) {
      if (!el.name) return;
      out[el.name] = el.type === 'checkbox' ? el.checked : el.value;
    });
    return out;
  }

  var defaults = collect();
  try { apply(JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    localStorage.setItem(KEY, JSON.stringify(collect()));
    status.textContent = 'Saved just now';
    if (window.sbToast) window.sbToast('Settings saved');
  });

  document.getElementById('resetSettings').addEventListener('click', function () {
    localStorage.removeItem(KEY);
    apply(defaults);
    status.textContent = 'Restored defaults';
    if (window.sbToast) window.sbToast('Settings reset to defaults');
  });

  /* Data & Backup actions */
  document.getElementById('downloadBackup').addEventListener('click', function () {
    var data = collect();
    var rows = ['Setting,Value'];
    Object.keys(data).forEach(function (k) {
      rows.push('"' + k + '","' + String(data[k]).replace(/"/g, '""') + '"');
    });
    var name = 'scholarbridge-settings-backup.csv';
    if (window.sbDownload) window.sbDownload(name, rows.join('\n'));
    if (window.sbToast) window.sbToast('Backup downloaded');
  });

  document.getElementById('clearCache').addEventListener('click', function () {
    if (!window.confirm('Clear all saved settings from this browser?')) return;
    localStorage.removeItem(KEY);
    apply(defaults);
    status.textContent = 'Saved data cleared';
    if (window.sbToast) window.sbToast('Saved data cleared');
  });

  /* Page search: filter settings cards and fields */
  var search = document.querySelector('header input[placeholder="Search..."]');
  if (search) {
    search.dataset.sbWired = '1';
    search.placeholder = 'Search settings…';
    search.setAttribute('aria-label', 'Search settings');
    var sections = Array.prototype.slice.call(form.querySelectorAll('section'));

    search.addEventListener('input', function () {
      var q = search.value.trim().toLowerCase();
      var hits = 0;
      sections.forEach(function (sec) {
        var fields = Array.prototype.slice.call(sec.querySelectorAll('label'));
        var secHit = !q || (sec.textContent || '').toLowerCase().indexOf(q) !== -1;
        sec.style.display = secHit ? '' : 'none';
        fields.forEach(function (f) {
          var fieldHit = !q || (f.textContent || '').toLowerCase().indexOf(q) !== -1;
          f.style.background = fieldHit && q ? '#eff6ff' : '';
          f.style.borderRadius = '8px';
          if (fieldHit && q) hits++;
        });
      });
      status.textContent = q ? hits + ' matching setting' + (hits === 1 ? '' : 's') : '';
    });

    search.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        search.value = '';
        search.dispatchEvent(new Event('input'));
      }
    });
  }
})();

// =====================================================
// DASHBOARD DATABASE DATA
// =====================================================

async function loadDashboardData() {
  try {
    const response = await fetch(
      "http://localhost:5000/api/admin/scholarships"
    );

    if (!response.ok) {
      throw new Error("Failed to load scholarship data");
    }

    const scholarships = await response.json();

    // -----------------------------
    // Active Scholarships Count
    // -----------------------------
    const activeScholarships = scholarships.filter(
      scholarship => scholarship.status === "Open"
    ).length;

    const statCards = document.querySelectorAll(".stat-value");

    // Dashboard ke second card mein active scholarships
    if (statCards[1]) {
      statCards[1].textContent = activeScholarships;
    }

    console.log("Dashboard scholarships:", scholarships);
    console.log("Active scholarships:", activeScholarships);

    // -----------------------------
    // Category Distribution
    // -----------------------------
    const categoryCounts = {};

    scholarships.forEach((scholarship) => {
      const category = scholarship.category_name || "Other";

      if (!categoryCounts[category]) {
        categoryCounts[category] = 0;
      }

      categoryCounts[category]++;
    });

    console.log("Category counts:", categoryCounts);

  } catch (error) {
    console.error("Dashboard data error:", error);
  }
}


// Page load hone ke baad dashboard data load karo
document.addEventListener("DOMContentLoaded", loadDashboardData);

// =====================================================
// ADMIN PROFILE - LOAD FROM DATABASE
// =====================================================

async function loadAdminProfile() {
  try {
    const response = await fetch(
      "http://localhost:5000/api/admin/profile/3"
    );

    if (!response.ok) {
      throw new Error("Failed to load admin profile");
    }

    const admin = await response.json();

    console.log("Admin Profile:", admin);

    // Find Settings form
    const settingsForm = document.getElementById("settingsForm");

    if (!settingsForm) return;

    // Fill profile fields
    const fullNameInput = settingsForm.querySelector(
      '[name="fullName"]'
    );

    const emailInput = settingsForm.querySelector(
      '[name="email"]'
    );

    if (fullNameInput) {
      fullNameInput.value = admin.full_name || "";
    }

    if (emailInput) {
      emailInput.value = admin.email || "";
    }

  } catch (error) {
    console.error("Admin profile error:", error);
  }
}

document.addEventListener("DOMContentLoaded", loadAdminProfile);

// =====================================================
// ADMIN PROFILE - UPDATE DATABASE
// =====================================================

const settingsForm = document.getElementById("settingsForm");

if (settingsForm) {
  settingsForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const fullNameInput = settingsForm.querySelector(
      '[name="fullName"]'
    );

    const emailInput = settingsForm.querySelector(
      '[name="email"]'
    );

    const settingsStatus = document.getElementById("settingsStatus");

    try {
      const response = await fetch(
        "http://localhost:5000/api/admin/profile/3",
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            full_name: fullNameInput?.value.trim() || "",
            email: emailInput?.value.trim() || ""
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to update profile");
      }

      console.log("Profile updated:", data);

      if (settingsStatus) {
        settingsStatus.textContent = "Profile updated successfully";
      }

    } catch (error) {
      console.error("Profile update error:", error);

      if (settingsStatus) {
        settingsStatus.textContent = "Failed to update profile";
      }
    }
  });
}

async function loadDashboardStats() {
  try {
    const response = await fetch(
      "http://localhost:5000/api/admin/dashboard/stats"
    );

    if (!response.ok) {
      throw new Error("Failed to load dashboard statistics");
    }

    const data = await response.json();

    const totalStudents = document.getElementById("totalStudents");
    const activeScholarships = document.getElementById("activeScholarships");
    const pendingReviews = document.getElementById("pendingReviews");
    const approvalRate = document.getElementById("approvalRate");

    if (totalStudents) {
      totalStudents.textContent = data.total_students;
    }

    if (activeScholarships) {
      activeScholarships.textContent = data.active_scholarships;
    }

    if (pendingReviews) {
      pendingReviews.textContent = data.pending_reviews;
    }

    if (approvalRate) {
      approvalRate.textContent = data.approval_rate + "%";
    }

  } catch (error) {
    console.error("Dashboard stats error:", error);
  }
}

loadDashboardStats();

async function loadRecentApplications() {
  try {
    const response = await fetch(
      "http://localhost:5000/api/admin/dashboard/recent-applications"
    );

    if (!response.ok) {
      throw new Error("Failed to load recent applications");
    }

    const applications = await response.json();

    const tableBody = document.getElementById(
      "recentApplicationsTable"
    );

    if (!tableBody) {
      return;
    }

    tableBody.innerHTML = "";

    applications.forEach(application => {
      const row = document.createElement("tr");

      row.className =
        "hover:bg-slate-50/80 transition-colors cursor-pointer";

      const applicationId = `APP-${String(
        application.application_id
      ).padStart(4, "0")}`;

      const applicationDate = new Date(
        application.application_date
      );

      const timeAgo = getTimeAgo(applicationDate);

      let statusClass =
        "bg-slate-50 text-slate-600";

      if (application.status === "Pending") {
        statusClass =
          "bg-amber-50 text-amber-600";
      } else if (application.status === "Approved") {
        statusClass =
          "bg-emerald-50 text-emerald-600";
      } else if (application.status === "Rejected") {
        statusClass =
          "bg-rose-50 text-rose-600";
      } else if (
        application.status === "Under Verification"
      ) {
        statusClass =
          "bg-blue-50 text-blue-600";
      }

      row.innerHTML = `
                <td class="py-3.5 px-3 text-blue-600 font-bold">
                    ${applicationId}
                </td>

                <td class="py-3.5 px-3 font-bold text-slate-800">
                    ${application.student_name}
                </td>

                <td class="py-3.5 px-3 text-slate-500">
                    ${application.scholarship_name}
                </td>

                <td class="py-3.5 px-3 font-bold text-slate-900">
                    —
                </td>

                <td class="py-3.5 px-3">
                    <span class="px-2 py-1 rounded-full text-[10px] font-bold ${statusClass}">
                        ${application.status}
                    </span>
                </td>

                <td class="py-3.5 px-3 text-slate-400">
                    ${timeAgo}
                </td>
            `;

      tableBody.appendChild(row);
    });

  } catch (error) {
    console.error(
      "Recent applications error:",
      error
    );
  }
}

function getTimeAgo(date) {
  const now = new Date();
  const difference = now - date;

  const minutes = Math.floor(
    difference / (1000 * 60)
  );

  if (minutes < 1) {
    return "Just now";
  }

  if (minutes < 60) {
    return `${minutes}m ago`;
  }

  const hours = Math.floor(minutes / 60);

  if (hours < 24) {
    return `${hours}h ago`;
  }

  const days = Math.floor(hours / 24);

  return `${days}d ago`;
}

loadRecentApplications();

// -------------------------------------------------------------
// SCHOLARSHIP MANAGEMENT - STATISTICS
// -------------------------------------------------------------

async function loadScholarshipStats() {
  try {
    const response = await fetch(
      "http://localhost:5000/api/admin/scholarships/stats"
    );

    if (!response.ok) {
      throw new Error("Failed to load scholarship statistics");
    }

    const data = await response.json();

    const totalScholarships =
      document.getElementById("totalScholarships");

    const currentlyOpen =
      document.getElementById("currentlyOpen");

    const closingThisWeek =
      document.getElementById("closingThisWeek");

    const totalBudget =
      document.getElementById("totalBudget");

    if (totalScholarships) {
      totalScholarships.textContent =
        data.total_scholarships;
    }

    if (currentlyOpen) {
      currentlyOpen.textContent =
        data.currently_open;
    }

    if (closingThisWeek) {
      closingThisWeek.textContent =
        data.closing_this_week;
    }

    if (totalBudget) {
      const budget = Number(data.total_budget);

      totalBudget.textContent =
        "₹" + budget.toLocaleString("en-IN");
    }

  } catch (error) {
    console.error(
      "Scholarship stats error:",
      error
    );
  }
}
loadScholarshipStats();
loadDashboardStats();


async function loadFundsDisbursed() {
  try {
    const response = await fetch(
      "http://localhost:5000/api/admin/dashboard/funds-disbursed"
    );

    if (!response.ok) {
      throw new Error("Failed to load funds disbursed");
    }

    const data = await response.json();

    const fundsElement = document.getElementById("fundsDisbursed");

    if (fundsElement) {
      const amount = Number(data.funds_disbursed || 0);

      fundsElement.textContent =
        `₹${amount.toLocaleString("en-IN")}`;
    }

  } catch (error) {
    console.error("Funds disbursed error:", error);
  }
}
loadFundsDisbursed();

async function loadAverageProcessTime() {
  try {
    const response = await fetch(
      "http://localhost:5000/api/admin/dashboard/average-process-time"
    );

    if (!response.ok) {
      throw new Error("Failed to load average process time");
    }

    const data = await response.json();

    const processTimeElement =
      document.getElementById("avgProcessTime");

    if (processTimeElement) {
      processTimeElement.textContent =
        `${data.average_process_time}d`;
    }

  } catch (error) {
    console.error("Average process time error:", error);
  }
}
loadAverageProcessTime();

async function loadAdminName() {
  try {
    const response = await fetch(
      "http://localhost:5000/api/admin/profile/3"
    );

    if (!response.ok) {
      throw new Error("Failed to load admin profile");
    }

    const data = await response.json();

    const adminNameElement =
      document.getElementById("adminName");

    if (adminNameElement) {
      adminNameElement.textContent = data.full_name;
    }

  } catch (error) {
    console.error("Admin name error:", error);
  }
}

loadAdminName();

async function loadUserStats() {
  try {
    const response = await fetch(
      "http://localhost:5000/api/admin/users/stats"
    );

    if (!response.ok) {
      throw new Error("Failed to load user statistics");
    }

    const data = await response.json();

    const totalUsers = document.getElementById("totalUsers");
    const totalStudents = document.getElementById("totalStudents");
    const totalVerifiers = document.getElementById("totalVerifiers");
    const activeToday = document.getElementById("activeToday");

    if (totalUsers) {
      totalUsers.textContent = data.total_users;
    }

    if (totalStudents) {
      totalStudents.textContent = data.total_students;
    }

    if (totalVerifiers) {
      totalVerifiers.textContent = data.total_verifiers;
    }

    if (activeToday) {
      activeToday.textContent = data.active_today;
    }

  } catch (error) {
    console.error("User stats error:", error);
  }
}

loadUserStats();

async function loadReportsStats() {
  try {
    const response = await fetch(
      "http://localhost:5000/api/admin/reports/stats"
    );

    if (!response.ok) {
      throw new Error("Failed to load reports statistics");
    }

    const data = await response.json();

    document.getElementById("reportTotalApplications").textContent =
      data.total_applications;

    document.getElementById("reportTotalApproved").textContent =
      data.total_approved;

    document.getElementById("reportDisbursed").textContent =
      `₹${Number(data.disbursed).toLocaleString("en-IN")}`;

    document.getElementById("reportAvgProcess").textContent =
      `${data.avg_process}d`;

  } catch (error) {
    console.error("Reports stats error:", error);
  }
}

loadReportsStats();


loadMonthlyApplicationsChart();

async function loadApprovalRatioChart() {
  try {
    const response = await fetch(
      "http://localhost:5000/api/admin/analytics/monthly-approval"
    );

    if (!response.ok) {
      throw new Error(
        "Failed to load monthly approval data"
      );
    }

    const data = await response.json();

    const canvas = document.getElementById(
      "approvalRatioChart"
    );

    if (!canvas) return;

    const existingChart = Chart.getChart(canvas);

    if (existingChart) {
      existingChart.destroy();
    }

    new Chart(canvas.getContext("2d"), {
      type: "bar",

      data: {
        labels: data.map(item => item.month),

        datasets: [
          {
            label: "Approved",
            data: data.map(item => item.approved),
            borderRadius: 4
          },
          {
            label: "Rejected",
            data: data.map(item => item.rejected),
            borderRadius: 4
          }
        ]
      },

      options: {
        responsive: true,
        maintainAspectRatio: false,

        scales: {
          y: {
            beginAtZero: true,
            ticks: {
              precision: 0
            }
          }
        }
      }
    });

  } catch (error) {
    console.error(
      "Approval ratio chart error:",
      error
    );
  }
}

loadApprovalRatioChart();

async function loadDisbursementChart() {
  try {
    const response = await fetch(
      "http://localhost:5000/api/admin/dashboard/funds-disbursed"
    );

    if (!response.ok) {
      throw new Error("Failed to load disbursement data");
    }

    const data = await response.json();

    const amount = Number(data.funds_disbursed || 0);

    const canvas = document.getElementById(
      "disbursementChart"
    );

    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    new Chart(ctx, {
      type: "bar",
      data: {
        labels: ["Disbursed"],
        datasets: [{
          label: "Funds Disbursed",
          data: [amount],
          borderWidth: 1
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false
      }
    });

  } catch (error) {
    console.error(
      "Disbursement chart error:",
      error
    );
  }
}

loadDisbursementChart();

async function loadScholarshipDistributionChart() {
  try {
    const response = await fetch(
      "http://localhost:5000/api/admin/analytics/category-applications"
    );

    if (!response.ok) {
      throw new Error("Failed to load scholarship distribution");
    }

    const data = await response.json();

    const total = data.reduce(
      (sum, item) => sum + Number(item.total_applications),
      0
    );

    const legend = document.getElementById("scholarshipLegend");

    if (legend) {
      legend.innerHTML = data.map(item => {
        const count = Number(item.total_applications);
        const percentage = total > 0
          ? Math.round((count / total) * 100)
          : 0;

        return `
            <div class="flex justify-between">
                <span>${item.category}</span>
                <span>${percentage}%</span>
            </div>
        `;
      }).join("");
    }

    const labels = data.map(item => item.category);
    const values = data.map(item => Number(item.total_applications));

    const canvas = document.getElementById(
      "scholarshipDistributionChart"
    );

    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    new Chart(ctx, {
      type: "doughnut",
      data: {
        labels: labels,
        datasets: [{
          label: "Applications",
          data: values,
          borderWidth: 1
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false
      }
    });

  } catch (error) {
    console.error(
      "Scholarship distribution chart error:",
      error
    );
  }
}

loadScholarshipDistributionChart();

async function loadWeeklyVerificationsChart() {
  try {
    const response = await fetch(
      "http://localhost:5000/api/admin/analytics/weekly-verifications"
    );

    if (!response.ok) {
      throw new Error("Failed to load weekly verifications");
    }

    const data = await response.json();

    const labels = data.map(item => item.day);
    const values = data.map(
      item => Number(item.total_verifications)
    );

    const canvas = document.getElementById(
      "weeklyVerificationsChart"
    );

    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    new Chart(ctx, {
      type: "bar",
      data: {
        labels: labels,
        datasets: [{
          label: "Verifications",
          data: values,
          borderWidth: 1
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false
      }
    });

  } catch (error) {
    console.error(
      "Weekly verifications chart error:",
      error
    );
  }
}

loadWeeklyVerificationsChart();

async function loadMonthlyApplicationsChart() {
  try {
    const response = await fetch(
      "http://localhost:5000/api/admin/analytics/monthly-applications"
    );

    if (!response.ok) {
      throw new Error("Failed to load monthly applications");
    }

    const data = await response.json();

    const canvas = document.getElementById(
      "monthlyApplicationsChart"
    );

    if (!canvas) return;

    const existingChart = Chart.getChart(canvas);

    if (existingChart) {
      existingChart.destroy();
    }

    new Chart(canvas.getContext("2d"), {
      type: "line",

      data: {
        labels: data.map(item => item.month),

        datasets: [{
          label: "Applications",
          data: data.map(
            item => Number(item.total_applications)
          ),
          borderWidth: 2,
          tension: 0.3,
          fill: false
        }]
      },

      options: {
        responsive: true,
        maintainAspectRatio: false,

        scales: {
          y: {
            beginAtZero: true,
            ticks: {
              precision: 0
            }
          }
        }
      }
    });

  } catch (error) {
    console.error(
      "Monthly applications chart error:",
      error
    );
  }
}

loadMonthlyApplicationsChart();
