document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll("[data-year]").forEach(function (element) {
    element.textContent = new Date().getFullYear();
  });

  var filterButtons = document.querySelectorAll("[data-filter]");
  var courseItems = document.querySelectorAll(".course-item");
  var searchInput = document.getElementById("courseSearch");
  var emptyState = document.getElementById("emptyCourses");
  var selectedCategory = "all";

  function filterCourses() {
    if (!courseItems.length) return;

    var searchTerm = searchInput ? searchInput.value.trim().toLowerCase() : "";
    var visibleCount = 0;

    courseItems.forEach(function (item) {
      var matchesCategory = selectedCategory === "all" || item.dataset.category === selectedCategory;
      var matchesSearch = !searchTerm || item.dataset.title.toLowerCase().includes(searchTerm);
      var isVisible = matchesCategory && matchesSearch;
      item.hidden = !isVisible;
      if (isVisible) visibleCount += 1;
    });

    if (emptyState) emptyState.hidden = visibleCount > 0;
  }

  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      selectedCategory = button.dataset.filter;
      filterButtons.forEach(function (filterButton) {
        var isSelected = filterButton === button;
        filterButton.classList.toggle("active", isSelected);
        filterButton.setAttribute("aria-pressed", String(isSelected));
      });
      filterCourses();
    });
  });

  if (searchInput) searchInput.addEventListener("input", filterCourses);

  var contactForm = document.getElementById("contactForm");
  if (contactForm) {
    var topicSelect = document.getElementById("contactTopic");
    var selectedPlan = new URLSearchParams(window.location.search).get("plan");
    var planTopics = {
      "single-course": "Choosing a course",
      "all-access": "Plans and pricing",
      teams: "Team learning"
    };

    if (selectedPlan && planTopics[selectedPlan] && topicSelect) {
      topicSelect.value = planTopics[selectedPlan];
    }

    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!contactForm.reportValidity()) return;

      var feedback = document.getElementById("formFeedback");
      feedback.textContent = "Thanks for reaching out! This demo form is ready to connect to your email or form service.";
      contactForm.reset();
    });
  }
});
