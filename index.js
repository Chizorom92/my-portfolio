          // <!-- JavaScript: filtering + count update -->
      
      
      (function () {
        "use strict";

        const filterButtons = document.querySelectorAll(".filter-btn");
        const projectsContainer = document.getElementById("projectsContainer");
        const projectCards = document.querySelectorAll(".project-card");
        const countDisplay = document.getElementById("project-count");

        // Filter function
        function filterProjects(filterValue) {
          let visibleCount = 0;

          projectCards.forEach((card) => {
            const category = card.getAttribute("data-category");
            if (filterValue === "all" || filterValue === category) {
              card.style.display = "flex"; // show card
              visibleCount++;
            } else {
              card.style.display = "none";
            }
          });

          // Update count message
          const totalAll = projectCards.length;
          if (filterValue === "all") {
            countDisplay.textContent = `Showing all ${visibleCount} projects`;
          } else if (filterValue === "completed") {
            countDisplay.textContent = `Showing ${visibleCount} completed project${visibleCount !== 1 ? "s" : ""}`;
          } else if (filterValue === "wip") {
            countDisplay.textContent = `Showing ${visibleCount} work-in-progress project${visibleCount !== 1 ? "s" : ""}`;
          }

          // If no projects visible, display a message inside grid (optional but nice)
          // But we keep as is; the WIP notice already informs.
        }

        // Activate button style
        function setActiveButton(activeFilter) {
          filterButtons.forEach((btn) => {
            const btnFilter = btn.getAttribute("data-filter");
            if (btnFilter === activeFilter) {
              btn.classList.add("active");
            } else {
              btn.classList.remove("active");
            }
          });
        }

        // Event listeners
        filterButtons.forEach((btn) => {
          btn.addEventListener("click", function (e) {
            const filterValue = this.getAttribute("data-filter");
            setActiveButton(filterValue);
            filterProjects(filterValue);
          });
        });

        // Initialize: show all and set active 'all'
        filterProjects("all");
        setActiveButton("all");

        // Additional: make sure the wip-notice and footnotes remain visible,
        // that's already static.

        // For a better UX, you could add a small animation.
        // Also, handle dynamic re-count if you add more cards in future.
      })();

      // <!-- tiny extra for smoothness -->