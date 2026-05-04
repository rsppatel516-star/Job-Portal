// Initialize particles.js
        document.addEventListener('DOMContentLoaded', function() {
            particlesJS('particles-js', {
                particles: {
                    number: { value: 80, density: { enable: true, value_area: 800 } },
                    color: { value: "#6C63FF" },
                    shape: { type: "circle" },
                    opacity: { value: 0.5, random: true },
                    size: { value: 3, random: true },
                    line_linked: {
                        enable: true,
                        distance: 150,
                        color: "#6C63FF",
                        opacity: 0.2,
                        width: 1
                    },
                    move: {
                        enable: true,
                        speed: 2,
                        direction: "none",
                        random: true,
                        straight: false,
                        out_mode: "out",
                        bounce: false
                    }
                },
                interactivity: {
                    detect_on: "canvas",
                    events: {
                        onhover: { enable: true, mode: "repulse" },
                        onclick: { enable: true, mode: "push" },
                        resize: true
                    }
                },
                retina_detect: true
            });
        });

        // Sample job data
        const jobs = [
            {
                id: 1,
                title: "Frontend Developer",
                company: "TechCorp",
                location: "San Francisco, CA",
                type: "Full Time",
                category: "tech",
                experience: "mid",
                salary: "$90,000 - $120,000",
                posted: "2 days ago",
                description: "We are looking for a skilled Frontend Developer to join our team. You will be responsible for building responsive web applications using modern JavaScript frameworks.",
                remote: true,
                featured: true,
                skills: ["JavaScript", "React", "CSS", "HTML5"]
            },
            {
                id: 2,
                title: "Marketing Manager",
                company: "Growth Inc",
                location: "New York, NY",
                type: "Full Time",
                category: "marketing",
                experience: "senior",
                salary: "$110,000 - $140,000",
                posted: "1 week ago",
                description: "Seeking an experienced Marketing Manager to lead our marketing campaigns and drive brand awareness.",
                remote: false,
                featured: false,
                skills: ["Digital Marketing", "SEO", "Content Strategy", "Analytics"]
            },
            {
                id: 3,
                title: "UX/UI Designer",
                company: "Creative Studio",
                location: "Remote",
                type: "Contract",
                category: "design",
                experience: "mid",
                salary: "$75,000 - $95,000",
                posted: "3 days ago",
                description: "Join our design team to create beautiful and intuitive user interfaces for our clients.",
                remote: true,
                featured: true,
                skills: ["Figma", "Adobe Creative Suite", "User Research", "Prototyping"]
            },
            {
                id: 4,
                title: "Data Analyst",
                company: "Data Insights",
                location: "Chicago, IL",
                type: "Full Time",
                category: "tech",
                experience: "entry",
                salary: "$65,000 - $85,000",
                posted: "5 days ago",
                description: "Looking for a Data Analyst to help interpret complex data and provide actionable insights.",
                remote: false,
                featured: false,
                skills: ["SQL", "Python", "Tableau", "Statistics"]
            },
            {
                id: 5,
                title: "Sales Representative",
                company: "Sales Pro",
                location: "Austin, TX",
                type: "Part Time",
                category: "sales",
                experience: "entry",
                salary: "$50,000 - $70,000",
                posted: "1 day ago",
                description: "We need a motivated Sales Representative to join our growing sales team.",
                remote: false,
                featured: false,
                skills: ["CRM", "Negotiation", "Communication", "Lead Generation"]
            },
            {
                id: 6,
                title: "Financial Analyst",
                company: "Finance Experts",
                location: "Boston, MA",
                type: "Full Time",
                category: "finance",
                experience: "mid",
                salary: "$85,000 - $105,000",
                posted: "2 weeks ago",
                description: "Seeking a Financial Analyst to help with financial planning and analysis.",
                remote: true,
                featured: true,
                skills: ["Financial Modeling", "Excel", "Budgeting", "Forecasting"]
            },
            {
                id: 7,
                title: "Backend Developer",
                company: "Server Solutions",
                location: "Remote",
                type: "Full Time",
                category: "tech",
                experience: "senior",
                salary: "$120,000 - $150,000",
                posted: "4 days ago",
                description: "Looking for an experienced Backend Developer to build scalable server applications.",
                remote: true,
                featured: false,
                skills: ["Node.js", "Python", "MongoDB", "AWS"]
            },
            {
                id: 8,
                title: "Product Manager",
                company: "Innovate Co",
                location: "Seattle, WA",
                type: "Full Time",
                category: "tech",
                experience: "senior",
                salary: "$130,000 - $160,000",
                posted: "1 week ago",
                description: "We need a Product Manager to lead our product development initiatives.",
                remote: false,
                featured: true,
                skills: ["Product Strategy", "Agile", "User Stories", "Roadmapping"]
            },
            {
                id: 9,
                title: "DevOps Engineer",
                company: "TechCorp",
                location: "San Francisco, CA",
                type: "Full Time",
                category: "tech",
                experience: "senior",
                salary: "$125,000 - $155,000",
                posted: "3 days ago",
                description: "Join our infrastructure team to build and maintain our cloud infrastructure.",
                remote: true,
                featured: false,
                skills: ["Docker", "Kubernetes", "CI/CD", "Terraform"]
            },
            {
                id: 10,
                title: "Content Strategist",
                company: "Growth Inc",
                location: "New York, NY",
                type: "Full Time",
                category: "marketing",
                experience: "mid",
                salary: "$75,000 - $95,000",
                posted: "4 days ago",
                description: "We're looking for a Content Strategist to develop and execute our content marketing strategy.",
                remote: false,
                featured: false,
                skills: ["Content Creation", "SEO", "Social Media", "Analytics"]
            },
            {
                id: 11,
                title: "Data Scientist",
                company: "Data Insights",
                location: "Chicago, IL",
                type: "Full Time",
                category: "tech",
                experience: "senior",
                salary: "$130,000 - $160,000",
                posted: "1 week ago",
                description: "Seeking a Data Scientist to build machine learning models and extract insights from complex datasets.",
                remote: true,
                featured: true,
                skills: ["Python", "Machine Learning", "TensorFlow", "Data Visualization"]
            },
            {
                id: 12,
                title: "Graphic Designer",
                company: "Creative Studio",
                location: "Remote",
                type: "Contract",
                category: "design",
                experience: "mid",
                salary: "$65,000 - $85,000",
                posted: "2 days ago",
                description: "Looking for a talented Graphic Designer to create visual content for digital and print media.",
                remote: true,
                featured: false,
                skills: ["Adobe Creative Suite", "Typography", "Branding", "Illustration"]
            }
        ];

        // Additional jobs for "Load More" functionality
        const moreJobs = [
            {
                id: 13,
                title: "HR Specialist",
                company: "TechCorp",
                location: "San Francisco, CA",
                type: "Full Time",
                category: "hr",
                experience: "mid",
                salary: "$70,000 - $90,000",
                posted: "5 days ago",
                description: "We're looking for an HR Specialist to support our growing team with recruitment and employee relations.",
                remote: false,
                featured: false,
                skills: ["Recruitment", "Employee Relations", "HRIS", "Onboarding"]
            },
            {
                id: 14,
                title: "Customer Success Manager",
                company: "Sales Pro",
                location: "Austin, TX",
                type: "Full Time",
                category: "sales",
                experience: "mid",
                salary: "$80,000 - $100,000",
                posted: "3 days ago",
                description: "Join our customer success team to ensure our clients achieve their goals with our products.",
                remote: false,
                featured: false,
                skills: ["Customer Service", "Account Management", "CRM", "Communication"]
            },
            {
                id: 15,
                title: "QA Engineer",
                company: "Server Solutions",
                location: "Remote",
                type: "Full Time",
                category: "tech",
                experience: "mid",
                salary: "$85,000 - $110,000",
                posted: "1 week ago",
                description: "We need a QA Engineer to develop and execute test plans for our software products.",
                remote: true,
                featured: false,
                skills: ["Testing", "Automation", "Selenium", "JIRA"]
            },
            {
                id: 16,
                title: "Business Analyst",
                company: "Finance Experts",
                location: "Boston, MA",
                type: "Full Time",
                category: "finance",
                experience: "mid",
                salary: "$90,000 - $115,000",
                posted: "2 days ago",
                description: "Looking for a Business Analyst to help improve our financial processes and systems.",
                remote: false,
                featured: true,
                skills: ["Requirements Gathering", "Process Improvement", "Data Analysis", "Documentation"]
            }
        ];

        // User data
        let userData = {
            savedJobs: [1, 3, 6, 8, 11],
            appliedJobs: [2, 5, 7, 10],
            profile: {
                name: "John Smith",
                email: "john.smith@example.com",
                phone: "+1 (555) 123-4567",
                location: "San Francisco, CA",
                title: "Senior Frontend Developer",
                bio: "Senior Frontend Developer with 5+ years of experience building responsive web applications. Specialized in React, Vue.js, and modern JavaScript frameworks."
            },
            notifications: {
                jobAlerts: true,
                applicationUpdates: true,
                companyNews: false,
                weeklyDigest: true
            }
        };

        // Function to render job listings
        function renderJobs(jobsToRender, containerId, showSaveStatus = true) {
            const jobListings = document.getElementById(containerId);
            jobListings.innerHTML = '';

            if (jobsToRender.length === 0) {
                jobListings.innerHTML = '<p style="grid-column: 1 / -1; text-align: center; padding: 2rem; font-size: 1.2rem;">No jobs found matching your criteria.</p>';
                return;
            }

            jobsToRender.forEach(job => {
                const isSaved = userData.savedJobs.includes(job.id);
                const isApplied = userData.appliedJobs.includes(job.id);
                
                const jobCard = document.createElement('div');
                jobCard.className = `job-card glass ${job.featured ? 'featured' : ''}`;
                
                let featuredBadge = '';
                if (job.featured) {
                    featuredBadge = '<div class="featured-badge">Featured</div>';
                }
                
                let skillsHTML = '';
                if (job.skills) {
                    skillsHTML = '<div class="job-skills">';
                    job.skills.forEach(skill => {
                        skillsHTML += `<span class="skill-tag">${skill}</span>`;
                    });
                    skillsHTML += '</div>';
                }
                
                jobCard.innerHTML = `
                    ${featuredBadge}
                    <div class="job-header">
                        <div>
                            <h3 class="job-title">${job.title}</h3>
                            <div class="company">
                                <div class="company-logo">${job.company.charAt(0)}</div>
                                <div class="company-name">${job.company}</div>
                            </div>
                        </div>
                        <span class="job-type">${job.type}</span>
                    </div>
                    <div class="job-details">
                        <div class="detail">
                            <i class="fas fa-map-marker-alt"></i>
                            <span>${job.location}</span>
                        </div>
                        <div class="detail">
                            <i class="fas fa-money-bill-wave"></i>
                            <span>${job.salary}</span>
                        </div>
                        <div class="detail">
                            <i class="fas fa-clock"></i>
                            <span>${job.posted}</span>
                        </div>
                    </div>
                    ${skillsHTML}
                    <p class="job-description">${job.description}</p>
                    <div class="job-actions">
                        <button class="apply-btn ${isApplied ? 'applied' : ''}" data-job-id="${job.id}" data-job-title="${job.title}" data-company="${job.company}" ${isApplied ? 'disabled' : ''}>
                            ${isApplied ? 'Applied' : 'Apply Now'}
                        </button>
                        <button class="save-btn ${isSaved ? 'saved' : ''}" data-job-id="${job.id}">
                            <i class="${isSaved ? 'fas' : 'far'} fa-bookmark"></i>
                        </button>
                    </div>
                `;
                
                jobListings.appendChild(jobCard);
            });
        }

        // Function to filter jobs
        function filterJobs() {
            const jobType = document.getElementById('job-type').value;
            const category = document.getElementById('category').value;
            const experience = document.getElementById('experience').value;
            const salary = document.getElementById('salary').value;
            
            const filteredJobs = jobs.filter(job => {
                return (jobType === 'all' || job.type.toLowerCase().includes(jobType)) &&
                       (category === 'all' || job.category === category) &&
                       (experience === 'all' || job.experience === experience) &&
                       (salary === 'all' || checkSalaryRange(job.salary, salary));
            });
            
            renderJobs(filteredJobs, 'job-listings');
        }

        // Function to check salary range
        function checkSalaryRange(salaryString, range) {
            // Extract numeric values from salary string
            const numbers = salaryString.match(/\d+/g);
            if (!numbers || numbers.length < 2) return false;
            
            const minSalary = parseInt(numbers[0]);
            const maxSalary = parseInt(numbers[1]);
            const avgSalary = (minSalary + maxSalary) / 2;
            
            switch(range) {
                case '0-50': return avgSalary <= 50;
                case '50-100': return avgSalary > 50 && avgSalary <= 100;
                case '100-150': return avgSalary > 100 && avgSalary <= 150;
                case '150+': return avgSalary > 150;
                default: return true;
            }
        }

        // Function to show jobs by company
        function showCompanyJobs(companyName) {
            const companyJobs = jobs.filter(job => job.company === companyName);
            renderJobs(companyJobs, 'job-listings');
            showPage('home');
        }

        // Function to show toast notification
        function showToast(message, type = 'success') {
            const toast = document.getElementById('toast');
            const toastMessage = document.getElementById('toast-message');
            
            toastMessage.textContent = message;
            toast.className = `toast ${type}`;
            toast.classList.add('show');
            
            setTimeout(() => {
                toast.classList.remove('show');
            }, 3000);
        }

        // Function to save/unsave job
        function toggleSaveJob(jobId) {
            const index = userData.savedJobs.indexOf(jobId);
            if (index === -1) {
                userData.savedJobs.push(jobId);
                showToast('Job saved successfully!', 'success');
            } else {
                userData.savedJobs.splice(index, 1);
                showToast('Job removed from saved list.', 'info');
            }
            
            // Update UI
            updateSavedJobsView();
            updateDashboardStats();
        }

        // Function to apply for job
        function applyForJob(jobId) {
            if (!userData.appliedJobs.includes(jobId)) {
                userData.appliedJobs.push(jobId);
                showToast('Application submitted successfully!', 'success');
                
                // Update UI
                updateAppliedJobsView();
                updateDashboardStats();
            }
        }

        // Function to update saved jobs view
        function updateSavedJobsView() {
            const savedJobs = jobs.filter(job => userData.savedJobs.includes(job.id));
            renderJobs(savedJobs, 'saved-jobs-listings', false);
        }

        // Function to update applied jobs view
        function updateAppliedJobsView() {
            const appliedJobs = jobs.filter(job => userData.appliedJobs.includes(job.id));
            renderJobs(appliedJobs, 'applied-jobs-listings', false);
        }

        // Function to update dashboard stats
        function updateDashboardStats() {
            document.getElementById('applied-count').textContent = userData.appliedJobs.length;
            document.getElementById('interview-count').textContent = Math.floor(userData.appliedJobs.length / 2);
            document.getElementById('saved-count').textContent = userData.savedJobs.length;
            document.getElementById('offers-count').textContent = Math.floor(userData.appliedJobs.length / 4);
            
            // Update recent applications in dashboard
            const recentApplications = jobs.filter(job => userData.appliedJobs.includes(job.id)).slice(0, 3);
            const dashboardListings = document.getElementById('dashboard-job-listings');
            dashboardListings.innerHTML = '';
            renderJobs(recentApplications, 'dashboard-job-listings', false);
        }

        // Function to show featured jobs
        function showFeaturedJobs() {
            const featuredJobs = jobs.filter(job => job.featured);
            renderJobs(featuredJobs, 'featured-jobs-listings');
        }

        // Function to update profile data
        function updateProfileData() {
            document.getElementById('first-name').value = userData.profile.name.split(' ')[0];
            document.getElementById('last-name').value = userData.profile.name.split(' ')[1];
            document.getElementById('email').value = userData.profile.email;
            document.getElementById('phone').value = userData.profile.phone;
            document.getElementById('location').value = userData.profile.location;
            document.getElementById('bio').value = userData.profile.bio;
            
            // Update notification settings
            document.querySelectorAll('.toggle-switch input').forEach((toggle, index) => {
                const keys = Object.keys(userData.notifications);
                toggle.checked = userData.notifications[keys[index]];
            });
        }

        // Page navigation functionality
        function showPage(pageId) {
            // Hide all pages
            document.querySelectorAll('.page').forEach(page => {
                page.classList.remove('active');
            });
            
            // Show the selected page
            document.getElementById(pageId).classList.add('active');
            
            // If showing jobs page, render all jobs
            if (pageId === 'jobs') {
                document.getElementById('jobs-listings').innerHTML = '';
                renderJobs(jobs, 'jobs-listings');
                updateSavedJobsView();
                updateAppliedJobsView();
                showFeaturedJobs();
            }
            
            // If showing dashboard, update stats
            if (pageId === 'dashboard') {
                updateDashboardStats();
            }
            
            // If showing profile, update profile data
            if (pageId === 'profile') {
                updateProfileData();
            }
        }

        // Tab functionality
        function activateTab(tabId) {
            // Deactivate all tabs
            document.querySelectorAll('.tab').forEach(tab => {
                tab.classList.remove('active');
            });
            
            // Deactivate all tab contents
            document.querySelectorAll('.tab-content').forEach(content => {
                content.classList.remove('active');
            });
            
            // Activate selected tab
            document.querySelector(`.tab[data-tab="${tabId}"]`).classList.add('active');
            document.getElementById(tabId).classList.add('active');
        }

        // Initialize the page
        document.addEventListener('DOMContentLoaded', () => {
            // Render initial job listings
            renderJobs(jobs.slice(0, 8), 'job-listings');
            
            // Add event listeners to filters
            document.getElementById('job-type').addEventListener('change', filterJobs);
            document.getElementById('category').addEventListener('change', filterJobs);
            document.getElementById('experience').addEventListener('change', filterJobs);
            document.getElementById('salary').addEventListener('change', filterJobs);
            
            // Add event listener to search button
            document.querySelector('.search-btn').addEventListener('click', () => {
                const searchTerm = document.querySelector('.search-input').value.toLowerCase();
                const filteredJobs = jobs.filter(job => 
                    job.title.toLowerCase().includes(searchTerm) || 
                    job.company.toLowerCase().includes(searchTerm) ||
                    job.description.toLowerCase().includes(searchTerm) ||
                    (job.skills && job.skills.some(skill => skill.toLowerCase().includes(searchTerm)))
                );
                document.getElementById('job-listings').innerHTML = '';
                renderJobs(filteredJobs, 'job-listings');
            });
            
            // Add event listeners to navigation links
            document.querySelectorAll('.nav-link').forEach(link => {
                link.addEventListener('click', function(e) {
                    e.preventDefault();
                    const pageId = this.getAttribute('data-page');
                    const tabId = this.getAttribute('data-tab');
                    
                    showPage(pageId);
                    
                    if (tabId) {
                        setTimeout(() => {
                            activateTab(tabId);
                        }, 100);
                    }
                });
            });
            
            // Add event listeners to "Load More" buttons
            document.getElementById('load-more-home').addEventListener('click', function() {
                renderJobs(moreJobs, 'job-listings');
                this.style.display = 'none';
            });
            
            document.getElementById('load-more-jobs').addEventListener('click', function() {
                renderJobs(moreJobs, 'jobs-listings');
                this.style.display = 'none';
            });
            
            // Add event listeners to company job buttons
            document.querySelectorAll('.view-company-jobs').forEach(button => {
                button.addEventListener('click', function() {
                    const companyName = this.getAttribute('data-company');
                    showCompanyJobs(companyName);
                });
            });
            
            // Add event listeners to apply buttons
            document.addEventListener('click', function(e) {
                if (e.target.classList.contains('apply-btn') && !e.target.disabled) {
                    const jobId = parseInt(e.target.getAttribute('data-job-id'));
                    const jobTitle = e.target.getAttribute('data-job-title');
                    const company = e.target.getAttribute('data-company');
                    
                    document.getElementById('modal-job-title').textContent = `Apply for ${jobTitle} at ${company}`;
                    document.getElementById('application-modal').classList.add('active');
                    
                    // Store the job ID for the application form
                    document.getElementById('application-form').dataset.jobId = jobId;
                }
                
                if (e.target.classList.contains('save-btn') || e.target.closest('.save-btn')) {
                    const btn = e.target.classList.contains('save-btn') ? e.target : e.target.closest('.save-btn');
                    const jobId = parseInt(btn.getAttribute('data-job-id'));
                    
                    toggleSaveJob(jobId);
                    
                    // Update the button appearance
                    const icon = btn.querySelector('i');
                    if (userData.savedJobs.includes(jobId)) {
                        icon.classList.remove('far');
                        icon.classList.add('fas');
                        btn.classList.add('saved');
                    } else {
                        icon.classList.remove('fas');
                        icon.classList.add('far');
                        btn.classList.remove('saved');
                    }
                }
            });
            
            // Add event listeners to tabs
            document.querySelectorAll('.tab').forEach(tab => {
                tab.addEventListener('click', function() {
                    const tabId = this.getAttribute('data-tab');
                    activateTab(tabId);
                });
            });
            
            // Close modal functionality
            document.getElementById('close-modal').addEventListener('click', function() {
                document.getElementById('application-modal').classList.remove('active');
            });
            
            // Application form submission
            document.getElementById('application-form').addEventListener('submit', function(e) {
                e.preventDefault();
                const jobId = parseInt(this.dataset.jobId);
                applyForJob(jobId);
                document.getElementById('application-modal').classList.remove('active');
                this.reset();
                
                // Update the apply button to show "Applied"
                const applyBtn = document.querySelector(`.apply-btn[data-job-id="${jobId}"]`);
                if (applyBtn) {
                    applyBtn.textContent = 'Applied';
                    applyBtn.classList.add('applied');
                    applyBtn.disabled = true;
                }
            });
            
            // Close modal when clicking outside
            window.addEventListener('click', function(e) {
                if (e.target === document.getElementById('application-modal')) {
                    document.getElementById('application-modal').classList.remove('active');
                }
            });
            
            // Profile form submission
            document.querySelector('#profile .submit-btn').addEventListener('click', function(e) {
                e.preventDefault();
                
                // Update user data
                userData.profile.name = `${document.getElementById('first-name').value} ${document.getElementById('last-name').value}`;
                userData.profile.email = document.getElementById('email').value;
                userData.profile.phone = document.getElementById('phone').value;
                userData.profile.location = document.getElementById('location').value;
                userData.profile.bio = document.getElementById('bio').value;
                
                // Update notification settings
                document.querySelectorAll('.toggle-switch input').forEach((toggle, index) => {
                    const keys = Object.keys(userData.notifications);
                    userData.notifications[keys[index]] = toggle.checked;
                });
                
                // Update header profile name
                document.querySelector('.user-profile span').textContent = userData.profile.name;
                document.querySelector('.profile-name').textContent = userData.profile.name;
                document.querySelector('.profile-title').textContent = userData.profile.title;
                document.querySelector('.profile-picture').textContent = 
                    userData.profile.name.split(' ').map(n => n[0]).join('');
                
                showToast('Profile updated successfully!', 'success');
            });
            
            // Initialize dashboard and profile
            updateDashboardStats();
            updateProfileData();
        });