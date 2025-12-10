// ============================================
// Projects Pagination System
// ============================================

const projectsPerPage = 2;
let currentPage = 1;

function initPagination() {
    const projects = document.querySelectorAll('.project-item');
    const totalProjects = projects.length;
    const totalPages = Math.ceil(totalProjects / projectsPerPage);
    
    // If projects are 2 or less, no need for pagination
    if (totalProjects <= projectsPerPage) {
        // Show all projects
        projects.forEach(project => {
            project.classList.add('active');
        });
        return;
    }
    
    // Show pagination
    const paginationWrapper = document.getElementById('projects-pagination');
    if (paginationWrapper) {
        paginationWrapper.style.display = 'block';
    }
    
    // Generate pagination buttons
    generatePaginationButtons(totalPages);
    
    // Show first page
    showPage(1);
}

function generatePaginationButtons(totalPages) {
    const paginationList = document.getElementById('pagination-list');
    if (!paginationList) return;
    
    paginationList.innerHTML = '';
    
    // Previous button
    const prevItem = document.createElement('li');
    prevItem.className = 'page-item';
    prevItem.innerHTML = `
        <a class="page-link" href="#" aria-label="Previous" id="prev-btn">
            <i class="fas fa-chevron-left"></i>
        </a>
    `;
    paginationList.appendChild(prevItem);
    
    // Page number buttons
    for (let i = 1; i <= totalPages; i++) {
        const pageItem = document.createElement('li');
        pageItem.className = 'page-item';
        if (i === 1) pageItem.classList.add('active');
        
        pageItem.innerHTML = `
            <a class="page-link" href="#" data-page="${i}">${i}</a>
        `;
        paginationList.appendChild(pageItem);
    }
    
    // Next button
    const nextItem = document.createElement('li');
    nextItem.className = 'page-item';
    nextItem.innerHTML = `
        <a class="page-link" href="#" aria-label="Next" id="next-btn">
            <i class="fas fa-chevron-right"></i>
        </a>
    `;
    paginationList.appendChild(nextItem);
    
    // Add event listeners
    setupPaginationEvents(totalPages);
}

function setupPaginationEvents(totalPages) {
    // Page number buttons
    document.querySelectorAll('.page-link[data-page]').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const page = parseInt(btn.getAttribute('data-page'));
            showPage(page);
        });
    });
    
    // Previous button
    const prevBtn = document.getElementById('prev-btn');
    if (prevBtn) {
        prevBtn.addEventListener('click', (e) => {
            e.preventDefault();
            if (currentPage > 1) {
                showPage(currentPage - 1);
            }
        });
    }
    
    // Next button
    const nextBtn = document.getElementById('next-btn');
    if (nextBtn) {
        nextBtn.addEventListener('click', (e) => {
            e.preventDefault();
            if (currentPage < totalPages) {
                showPage(currentPage + 1);
            }
        });
    }
}

function showPage(page) {
    const projects = document.querySelectorAll('.project-item');
    const totalProjects = projects.length;
    const totalPages = Math.ceil(totalProjects / projectsPerPage);
    
    currentPage = page;
    
    // Hide all projects
    projects.forEach(project => {
        project.classList.remove('active');
    });
    
    // Show projects for current page
    const startIndex = (page - 1) * projectsPerPage;
    const endIndex = startIndex + projectsPerPage;
    
    for (let i = startIndex; i < endIndex && i < totalProjects; i++) {
        projects[i].classList.add('active');
    }
    
    // Update pagination buttons
    updatePaginationButtons(totalPages);
    
    // Scroll to top of projects section
    const projectsSection = document.getElementById('projects');
    if (projectsSection) {
        const offsetTop = projectsSection.offsetTop - 100;
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
    }
    
    // Reinitialize AOS for new visible items
    if (typeof AOS !== 'undefined') {
        AOS.refresh();
    }
}

function updatePaginationButtons(totalPages) {
    // Update active state
    document.querySelectorAll('.page-link[data-page]').forEach(btn => {
        const page = parseInt(btn.getAttribute('data-page'));
        const pageItem = btn.closest('.page-item');
        
        if (page === currentPage) {
            pageItem.classList.add('active');
        } else {
            pageItem.classList.remove('active');
        }
    });
    
    // Update prev/next buttons
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const prevItem = prevBtn?.closest('.page-item');
    const nextItem = nextBtn?.closest('.page-item');
    
    if (prevItem) {
        if (currentPage === 1) {
            prevItem.classList.add('disabled');
        } else {
            prevItem.classList.remove('disabled');
        }
    }
    
    if (nextItem) {
        if (currentPage === totalPages) {
            nextItem.classList.add('disabled');
        } else {
            nextItem.classList.remove('disabled');
        }
    }
}

// Initialize pagination when page loads
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(initPagination, 500);
});

// Reinitialize on window resize
window.addEventListener('resize', () => {
    // Check if we need to adjust pagination based on screen size
    const projects = document.querySelectorAll('.project-item');
    const totalProjects = projects.length;
    
    if (totalProjects > projectsPerPage) {
        showPage(currentPage);
    }
});

// Export for use in other scripts
window.projectsPagination = {
    goToPage: (page) => showPage(page),
    getCurrentPage: () => currentPage,
    init: () => initPagination()
};

