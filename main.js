
document.addEventListener("DOMContentLoaded", function () {

    // Landing Page Buttons
    const loginNavBtn = document.getElementById("loginNavBtn");
    const signupNavBtn = document.getElementById("signupNavBtn");
    const heroLoginBtn = document.getElementById("heroLoginBtn");
    const heroSignupBtn = document.getElementById("heroSignupBtn");

    // Authentication Section
    const authSection = document.getElementById("authSection");
    const signupBox = document.getElementById("signupBox");
    const loginBox = document.getElementById("loginBox");

    // Other Buttons
    const showLogin = document.getElementById("showLogin");
    const showSignup = document.getElementById("showSignup");
    const backHomeBtn = document.getElementById("backHomeBtn");

    // Open Signup
    function openSignup() {
        authSection.classList.remove("hidden");
        signupBox.classList.remove("hidden");
        loginBox.classList.add("hidden");

        document.getElementById("home").classList.add("hidden");
        document.getElementById("overview").classList.add("hidden");
        document.getElementById("features").classList.add("hidden");

        window.scrollTo(0, 0);
    }

    // Open Login
    function openLogin() {
        authSection.classList.remove("hidden");
        loginBox.classList.remove("hidden");
        signupBox.classList.add("hidden");

        document.getElementById("home").classList.add("hidden");
        document.getElementById("overview").classList.add("hidden");
        document.getElementById("features").classList.add("hidden");

        window.scrollTo(0, 0);
    }

    // Back to Home
    function backHome() {
        authSection.classList.add("hidden");

        document.getElementById("home").classList.remove("hidden");
        document.getElementById("overview").classList.remove("hidden");
        document.getElementById("features").classList.remove("hidden");

        window.scrollTo(0, 0);
    }

    // Button Events
    if (loginNavBtn) loginNavBtn.addEventListener("click", openLogin);
    if (heroLoginBtn) heroLoginBtn.addEventListener("click", openLogin);

    if (signupNavBtn) signupNavBtn.addEventListener("click", openSignup);
    if (heroSignupBtn) heroSignupBtn.addEventListener("click", openSignup);

    if (showLogin) {
        showLogin.addEventListener("click", function (event) {
            event.preventDefault();
            openLogin();
        });
    }

    if (showSignup) {
        showSignup.addEventListener("click", function (event) {
            event.preventDefault();
            openSignup();
        });
    }

    if (backHomeBtn) backHomeBtn.addEventListener("click", backHome);


    // Create Account System

    const signupForm = document.getElementById("signupForm");

    if (signupForm) {
        signupForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const name = document.getElementById("signupName").value.trim();
            const username = document.getElementById("signupUsername").value.trim();
            const password = document.getElementById("signupPassword").value;
            const role = document.getElementById("signupRole").value;

            let accounts = JSON.parse(localStorage.getItem("litrivaAccounts")) || [];

            // Check for existing username
            const existingAccount = accounts.find(
                account => account.username.toLowerCase() === username.toLowerCase()
            );

            if (existingAccount) {
                document.getElementById("signupMessage").textContent =
                    "Username already exists. Please choose another.";

                return;
            }

            // Save account
            const newAccount = {
                name: name,
                username: username,
                password: password,
                role: role
            };

            accounts.push(newAccount);

            localStorage.setItem("litrivaAccounts", JSON.stringify(accounts));

            document.getElementById("signupMessage").textContent =
                "Account created successfully! Please login.";

            signupForm.reset();

        });
    }

   
    // Login System

    const loginForm = document.getElementById("loginForm");

    if (loginForm) {
        loginForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const username = document.getElementById("loginUsername").value.trim();
            const password = document.getElementById("loginPassword").value;

            const accounts = JSON.parse(localStorage.getItem("litrivaAccounts")) || [];

            const account = accounts.find(function (acc) {
                return acc.username.toLowerCase() === username.toLowerCase()
                    && acc.password === password;
            });

            const loginMessage = document.getElementById("loginMessage");

            if (!account) {
                loginMessage.textContent = "Invalid username or password.";
                loginMessage.style.color = "red";
                return;
            }

            // Save logged-in account
            localStorage.setItem("litrivaCurrentUser", JSON.stringify(account));

            // Open Admin Dashboard
            if (account.role === "Admin") {
    
                document.getElementById("learnerPortal").classList.add("hidden");

                document.getElementById("home").classList.add("hidden");
                document.getElementById("overview").classList.add("hidden");
                document.getElementById("features").classList.add("hidden");
                document.getElementById("authSection").classList.add("hidden");

                document.getElementById("adminDashboard").classList.remove("hidden");
updateDashboardStatistics();
                window.scrollTo(0, 0);

          } else if (account.role === "Learner") {
    markLearnerPresentOnLogin(account);
    document.getElementById("adminDashboard").classList.add("hidden");
    document.getElementById("home").classList.add("hidden");
    document.getElementById("overview").classList.add("hidden");
    document.getElementById("features").classList.add("hidden");
    document.getElementById("authSection").classList.add("hidden");

    const learnerPortal = document.getElementById("learnerPortal");

    if (learnerPortal) {
        learnerPortal.classList.remove("hidden");

        const learnerName = document.getElementById("learnerPortalName");

        if (learnerName) {
            learnerName.textContent = account.name;
        }

        window.scrollTo(0, 0);

    } else {
        alert("Learner Portal section was not found.");
    }

} 

        });
    }
     // Admin Logout System

    const adminLogoutBtn = document.getElementById("adminLogoutBtn");

    if (adminLogoutBtn) {
        adminLogoutBtn.addEventListener("click", function () {

            localStorage.removeItem("litrivaCurrentUser");

            document.getElementById("adminDashboard").classList.add("hidden");

            document.getElementById("home").classList.remove("hidden");
            document.getElementById("overview").classList.remove("hidden");
            document.getElementById("features").classList.remove("hidden");

            window.scrollTo(0, 0);

        });
    }
        // Admin Dashboard Navigation

    const registrationCard = document.querySelector('[data-admin-section="registration"]');
    const registrationSection = document.getElementById("registrationSection");

    if (registrationCard && registrationSection) {

        registrationCard.addEventListener("click", function () {

            document.getElementById("adminContentArea").innerHTML = "";

            document.getElementById("adminContentArea").appendChild(registrationSection);

            registrationSection.classList.remove("hidden");

            window.scrollTo(0, 0);

        });

    }

    // Learner Registration System

    const learnerRegistrationForm = document.getElementById("learnerRegistrationForm");

    if (learnerRegistrationForm) {

        learnerRegistrationForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const name = document.getElementById("learnerName").value.trim();
            const age = document.getElementById("learnerAge").value;
            const phone = document.getElementById("learnerPhone").value.trim();
            const gender = document.getElementById("learnerGender").value;
            const address = document.getElementById("learnerAddress").value.trim();

            let learners = JSON.parse(localStorage.getItem("litrivaLearners")) || [];

            const newLearner = {
                id: Date.now(),
                name: name,
                age: age,
                phone: phone,
                gender: gender,
                address: address,
                registeredDate: new Date().toLocaleDateString()
            };

            learners.push(newLearner);

            localStorage.setItem("litrivaLearners", JSON.stringify(learners));

            document.getElementById("registrationMessage").textContent =
                "Learner registered successfully!";

            document.getElementById("registrationMessage").style.color = "green";

            learnerRegistrationForm.reset();

        });

    }
      // Registered Learners Navigation

    const learnersCard = document.querySelector('[data-admin-section="learners"]');
    const learnersSection = document.getElementById("learnersSection");

    if (learnersCard && learnersSection) {

        learnersCard.addEventListener("click", function () {

            const adminContentArea = document.getElementById("adminContentArea");

            adminContentArea.innerHTML = "";
            adminContentArea.appendChild(learnersSection);

            learnersSection.classList.remove("hidden");

            // Display Registered Learners

            const learnersList = document.getElementById("learnersList");

            const learners = JSON.parse(localStorage.getItem("litrivaLearners")) || [];

            learnersList.innerHTML = "";

            if (learners.length === 0) {

                learnersList.textContent = "No learners registered yet.";

            } else {

                
learners.forEach(function (learner) {

 const learnerCard = document.createElement("div");
learnerCard.className = "learner-record-card";

// Learner Name
const learnerHeading = document.createElement("h3");
learnerHeading.className = "learner-record-name";
learnerHeading.textContent = learner.name;

learnerCard.appendChild(learnerHeading);

// Personal Information
const details = document.createElement("div");
details.className = "learner-record-details";

const learnerDetails = [
    ["Age", learner.age],
    ["Phone Number", learner.phone],
    ["Gender", learner.gender],
    ["Address", learner.address]
];

learnerDetails.forEach(function (item) {

    const detailItem = document.createElement("div");
    detailItem.className = "learner-detail-item";

    const label = document.createElement("strong");
    label.textContent = item[0];

    const value = document.createElement("span");
    value.textContent = item[1] || "Not provided";

    detailItem.appendChild(label);
    detailItem.appendChild(value);

    details.appendChild(detailItem);

});

learnerCard.appendChild(details);  

    const accounts = JSON.parse(
        localStorage.getItem("litrivaAccounts")
    ) || [];

    const linkedAccount = accounts.find(function (account) {
        return String(account.learnerId) === String(learner.id)
            || (learner.accountUsername &&
                account.username.toLowerCase() === learner.accountUsername.toLowerCase());
    });

    const accountInfo = document.createElement("p");

    if (linkedAccount) {

    accountInfo.textContent =
        "Login Username: " + linkedAccount.username +
        " | Login Account: Created";


} else {

        const createAccountBtn = document.createElement("button");

        createAccountBtn.type = "button";
        createAccountBtn.className = "btn btn-primary";
        createAccountBtn.textContent = "Create Login Account";

        createAccountBtn.addEventListener("click", function () {

            const latestAccounts = JSON.parse(
                localStorage.getItem("litrivaAccounts")
            ) || [];

            const usernameBase = learner.name
                .toLowerCase()
                .replace(/[^a-z0-9]/g, "");

            let username = usernameBase + String(learner.id).slice(-4);
            let count = 1;

            while (latestAccounts.some(function (account) {
                return account.username.toLowerCase() === username.toLowerCase();
            })) {
                username = usernameBase + String(learner.id).slice(-4) + count;
                count++;
            }

            const password = "Lit@" +
                Math.random().toString(36).slice(2, 10);

            const newAccount = {
                name: learner.name,
                username: username,
                password: password,
                role: "Learner",
                learnerId: learner.id
            };

            latestAccounts.push(newAccount);

            localStorage.setItem(
                "litrivaAccounts",
                JSON.stringify(latestAccounts)
            );

            learner.accountUsername = username;

            localStorage.setItem(
                "litrivaLearners",
                JSON.stringify(learners)
            );

            accountInfo.textContent =
                "Login Username: " + username +
                " | Temporary Password: " + password;

            createAccountBtn.textContent = "Account Created";
            createAccountBtn.disabled = true;

            alert("Login account created successfully!");

        });

        learnerCard.appendChild(createAccountBtn);

    }

    learnerCard.appendChild(accountInfo);
    learnersList.appendChild(learnerCard);

});

            }

            window.scrollTo(0, 0);

        });

    } 

    // Attendance Management System

    const attendanceCard = document.querySelector('[data-admin-section="attendance"]');
    const attendanceSection = document.getElementById("attendanceSection");
    const attendanceDate = document.getElementById("attendanceDate");
    const attendanceLearnersList = document.getElementById("attendanceLearnersList");
    const saveAttendanceBtn = document.getElementById("saveAttendanceBtn");
    const attendanceMessage = document.getElementById("attendanceMessage");

    // Get today's local date

    function getTodayDate() {
        const today = new Date();

        const year = today.getFullYear();
        const month = String(today.getMonth() + 1).padStart(2, "0");
        const day = String(today.getDate()).padStart(2, "0");

        return year + "-" + month + "-" + day;
    }
    // =================================
// UPDATE ADMIN DASHBOARD STATISTICS
// =================================

function updateDashboardStatistics() {

    const learners = JSON.parse(
        localStorage.getItem("litrivaLearners")
    ) || [];

    const attendanceRecords = JSON.parse(
        localStorage.getItem("litrivaAttendance")
    ) || [];

    const assessmentResults = JSON.parse(
        localStorage.getItem("litrivaAssessmentResults")
    ) || [];

    const today = getTodayDate();

    const presentLearnerIds = new Set(
        attendanceRecords
            .filter(function (record) {
                return record.date === today && record.status === "Present";
            })
            .map(function (record) {
                return String(record.learnerId);
            })
    );

    document.getElementById("totalLearners").textContent =
        learners.length;

    document.getElementById("presentToday").textContent =
        presentLearnerIds.size;

    document.getElementById("absentToday").textContent =
        Math.max(0, learners.length - presentLearnerIds.size);

    document.getElementById("totalAssessments").textContent =
        assessmentResults.length;
}
    // =================================
// AUTOMATIC LEARNER ATTENDANCE
// =================================

function markLearnerPresentOnLogin(account) {

    if (!account || account.role !== "Learner" || !account.learnerId) {
        return;
    }

    const today = getTodayDate();

    let attendanceRecords = JSON.parse(
        localStorage.getItem("litrivaAttendance")
    ) || [];

    const existingRecord = attendanceRecords.find(function (record) {
        return String(record.learnerId) === String(account.learnerId)
            && record.date === today;
    });

    if (existingRecord) {
        existingRecord.status = "Present";
    } else {
        attendanceRecords.push({
            learnerId: account.learnerId,
            date: today,
            status: "Present"
        });
    }

    localStorage.setItem(
        "litrivaAttendance",
        JSON.stringify(attendanceRecords)
    );

}

    // Display learners in attendance section

 
    // Update Attendance Summary

    function updateAttendanceSummary() {

        const selects = attendanceLearnersList.querySelectorAll("select");

        let presentCount = 0;
        let absentCount = 0;

        selects.forEach(function (select) {
            if (select.value === "Present") presentCount++;
            if (select.value === "Absent") absentCount++;
        });

        document.getElementById("attendancePresentCount").textContent = presentCount;
        document.getElementById("attendanceAbsentCount").textContent = absentCount;
        document.getElementById("attendanceTotalCount").textContent = selects.length;
    }


    // Display learners in attendance section

    function displayAttendanceLearners() {

        const learners = JSON.parse(localStorage.getItem("litrivaLearners")) || [];
        const attendanceRecords = JSON.parse(localStorage.getItem("litrivaAttendance")) || [];

        const selectedDate = attendanceDate.value;

        attendanceLearnersList.innerHTML = "";

        if (learners.length === 0) {
            attendanceLearnersList.textContent = "No registered learners found.";
            updateAttendanceSummary();
            return;
        }

        learners.forEach(function (learner) {

            const record = attendanceRecords.find(function (item) {
                return String(item.learnerId) === String(learner.id)
                    && item.date === selectedDate;
            });

            const learnerRow = document.createElement("div");
            learnerRow.className = "attendance-record";

            const learnerName = document.createElement("h3");
            learnerName.textContent = learner.name;

           const statusSelect = document.createElement("select");
statusSelect.dataset.learnerId = learner.id;

statusSelect.classList.add("attendance-status");

statusSelect.addEventListener("change", function () {

    statusSelect.classList.remove("status-present", "status-absent");

    if (statusSelect.value === "Present") {
        statusSelect.classList.add("status-present");
    } 
    else if (statusSelect.value === "Absent") {
        statusSelect.classList.add("status-absent");
    }

}); 
            statusSelect.innerHTML = `
                <option value="">Select Attendance</option>
                <option value="Present">Present</option>
                <option value="Absent">Absent</option>
            `;

          if (record) {
    statusSelect.value = record.status;

    if (record.status === "Present") {
        statusSelect.classList.add("status-present");
    } 
    else if (record.status === "Absent") {
        statusSelect.classList.add("status-absent");
    }
}

            statusSelect.addEventListener("change", updateAttendanceSummary);

            learnerRow.appendChild(learnerName);
            learnerRow.appendChild(statusSelect);

            attendanceLearnersList.appendChild(learnerRow);
        });

        updateAttendanceSummary();
    }
  

    // Open Attendance Section

    if (attendanceCard && attendanceSection) {

        attendanceCard.addEventListener("click", function () {

            const adminContentArea = document.getElementById("adminContentArea");

            adminContentArea.innerHTML = "";
            adminContentArea.appendChild(attendanceSection);

            attendanceSection.classList.remove("hidden");

            attendanceDate.value = getTodayDate();

            attendanceMessage.textContent = "";

            displayAttendanceLearners();

            window.scrollTo(0, 0);

        });

    }

    // Update attendance when date changes

    if (attendanceDate) {

        attendanceDate.addEventListener("change", function () {

            attendanceMessage.textContent = "";
            displayAttendanceLearners();

        });

    }

    // Save Attendance Records

    if (saveAttendanceBtn) {

        saveAttendanceBtn.addEventListener("click", function () {

            const learners = JSON.parse(localStorage.getItem("litrivaLearners")) || [];

            const attendanceSelects = attendanceLearnersList.querySelectorAll("select");

            if (learners.length === 0) {
                attendanceMessage.textContent = "No learners available.";
                return;
            }

            const newRecords = [];

            for (const select of attendanceSelects) {

                if (select.value === "") {
                    attendanceMessage.textContent = "Please mark attendance for every learner.";
                    attendanceMessage.style.color = "red";
                    return;
                }

                newRecords.push({
                    learnerId: select.dataset.learnerId,
                    date: attendanceDate.value,
                    status: select.value
                });

            }

            let attendanceRecords = JSON.parse(localStorage.getItem("litrivaAttendance")) || [];

            attendanceRecords = attendanceRecords.filter(function (record) {
                return record.date !== attendanceDate.value;
            });

            attendanceRecords.push(...newRecords);

            localStorage.setItem("litrivaAttendance", JSON.stringify(attendanceRecords));

            attendanceMessage.textContent = "Attendance saved successfully!";
            attendanceMessage.style.color = "green";

        });

    }
 
// =================================
// ADMIN LEARNING PROGRESS DASHBOARD
// =================================

const adminProgressCard = document.querySelector(
    '[data-admin-section="progress"]'
);

const adminProgressSection = document.getElementById("progressSection");

if (adminProgressCard && adminProgressSection) {

    adminProgressCard.addEventListener("click", function () {

        const adminContentArea = document.getElementById("adminContentArea");
        const progressRecords = document.getElementById("progressRecords");

        adminContentArea.innerHTML = "";
        adminContentArea.appendChild(adminProgressSection);

        adminProgressSection.classList.remove("hidden");

        const learners = JSON.parse(
            localStorage.getItem("litrivaLearners")
        ) || [];

        const records = JSON.parse(
            localStorage.getItem("litrivaLessonProgress")
        ) || [];

        progressRecords.innerHTML = "";

        if (learners.length === 0) {
            progressRecords.textContent = "No registered learners found.";
            return;
        }

        const subjects = [
            "Reading",
            "Writing",
            "Basic Mathematics"
        ];

        const progressData = learners.map(function (learner) {

            const learnerRecords = records.filter(function (record) {
                return String(record.learnerId) === String(learner.id)
                    && record.completed === true;
            });

            const subjectProgress = {};

            let totalCompleted = 0;

            subjects.forEach(function (subject) {

                const completed = learnerRecords.filter(function (record) {
                    return record.subject === subject;
                }).length;

                const percentage = Math.min(
                    100,
                    Math.round((completed / 3) * 100)
                );

                subjectProgress[subject] = {
                    completed: completed,
                    percentage: percentage
                };

                totalCompleted += completed;
            });

            const overallPercentage = Math.round(
                (totalCompleted / 9) * 100
            );

            return {
                name: learner.name,
                subjects: subjectProgress,
                totalCompleted: totalCompleted,
                overall: overallPercentage
            };
        });

        // GRAPH AND LEGEND

        let graphHTML = `
            <div class="progress-graph-card">

                <h3>Learning Progress Overview</h3>

                <div class="progress-chart-legend">
                    <span class="legend-reading">Reading</span>
                    <span class="legend-writing">Writing</span>
                    <span class="legend-maths">Basic Mathematics</span>
                    <span class="legend-overall">Overall Progress</span>
                </div>

                <div class="progress-chart">

                    <div class="chart-axis">
                        <span>100%</span>
                        <span>75%</span>
                        <span>50%</span>
                        <span>25%</span>
                        <span>0%</span>
                    </div>

                    <div class="chart-content">
                        <div class="chart-grid-lines">
                            <span></span>
                            <span></span>
                            <span></span>
                            <span></span>
                            <span></span>
                        </div>

                        <div class="chart-learners">
        `;

        progressData.forEach(function (learner) {

            const values = [
                learner.subjects["Reading"].percentage,
                learner.subjects["Writing"].percentage,
                learner.subjects["Basic Mathematics"].percentage,
                learner.overall
            ];

            graphHTML += `
                <div class="chart-learner-group">

                    <div class="chart-bars">
                        ${values.map(function (value, index) {

                            const colors = [
                                "reading-bar",
                                "writing-bar",
                                "maths-bar",
                                "overall-bar"
                            ];

                            return `
                                <div class="chart-bar-column">
                                    <span class="chart-value">${value}%</span>
                                    <div class="chart-bar ${colors[index]}"
                                         style="height: ${value}%">
                                    </div>
                                </div>
                            `;

                        }).join("")}
                    </div>

                    <p class="chart-learner-name">${learner.name}</p>

                </div>
            `;
        });

        graphHTML += `
                        </div>
                    </div>

                </div>
            </div>
        `;

        // LEARNER PROGRESS DETAILS TABLE

        let tableHTML = `
            <div class="progress-details-card">

                <h3>Learner Progress Details</h3>

                <div class="progress-table-wrapper">

                    <table class="progress-details-table">

                        <thead>
                            <tr>
                                <th>Learner Name</th>
                                <th>Reading</th>
                                <th>Writing</th>
                                <th>Basic Mathematics</th>
                                <th>Overall Progress</th>
                            </tr>
                        </thead>

                        <tbody>
        `;

        progressData.forEach(function (learner) {

            tableHTML += `
                <tr>
                    <td>${learner.name}</td>
                    <td>${learner.subjects["Reading"].percentage}%</td>
                    <td>${learner.subjects["Writing"].percentage}%</td>
                    <td>${learner.subjects["Basic Mathematics"].percentage}%</td>
                    <td><strong>${learner.overall}%</strong></td>
                </tr>
            `;
        });

        tableHTML += `
                        </tbody>
                    </table>

                </div>

                <p class="progress-update-note">
                    Progress is calculated automatically after lesson completion.
                </p>

            </div>
        `;

        progressRecords.innerHTML = graphHTML + tableHTML;

        window.scrollTo(0, 0);
    });
}


 // =================================
 // ADMIN ASSESSMENT RESULTS DASHBOARD
 // =================================

const assessmentResultsCard = document.querySelector(
    '[data-admin-section="assessmentResults"]'
);

const assessmentResultsSection = document.getElementById(
    "assessmentResultsSection"
);

if (assessmentResultsCard && assessmentResultsSection) {

    assessmentResultsCard.addEventListener("click", function () {

        const adminContentArea = document.getElementById("adminContentArea");

        const assessmentResultsList = document.getElementById(
            "assessmentResultsList"
        );

        adminContentArea.innerHTML = "";

        adminContentArea.appendChild(assessmentResultsSection);

        assessmentResultsSection.classList.remove("hidden");

        const learners = JSON.parse(
            localStorage.getItem("litrivaLearners")
        ) || [];

        const results = JSON.parse(
            localStorage.getItem("litrivaAssessmentResults")
        ) || [];

        const totalLearners = learners.length;

        const passedResults = results.filter(function (result) {
            return Number(result.percentage) >= 60;
        });

        const needsPracticeResults = results.filter(function (result) {
            return Number(result.percentage) < 60;
        });

        const averageScore = results.length > 0
            ? Math.round(
                results.reduce(function (total, result) {
                    return total + Number(result.percentage);
                }, 0) / results.length
            )
            : 0;

        assessmentResultsList.innerHTML = "";

        // SUMMARY CARDS

        let dashboardHTML = `
            <div class="assessment-summary-grid">

                <div class="assessment-summary-card learners-summary">
                    <h2>${totalLearners}</h2>
                    <p>Total Learners</p>
                </div>

                <div class="assessment-summary-card passed-summary">
                    <h2>${passedResults.length}</h2>
                    <p>Passed Assessments</p>
                </div>

                <div class="assessment-summary-card practice-summary">
                    <h2>${needsPracticeResults.length}</h2>
                    <p>Needs Improvement</p>
                </div>

                <div class="assessment-summary-card average-summary">
                    <h2>${averageScore}%</h2>
                    <p>Average Score</p>
                </div>

            </div>

            <div class="assessment-table-card">

                <h3>Assessment Performance Details</h3>

                <div class="assessment-table-wrapper">

                    <table class="assessment-results-table">

                        <thead>
                            <tr>
                                <th>#</th>
                                <th>Learner Name</th>
                                <th>Subject</th>
                                <th>Marks</th>
                                <th>Percentage</th>
                                <th>Status</th>
                                <th>Date</th>
                            </tr>
                        </thead>

                        <tbody>
        `;

        if (results.length === 0) {

            dashboardHTML += `
                <tr>
                    <td colspan="7" class="assessment-empty-message">
                        No assessment results available yet.
                    </td>
                </tr>
            `;

        } else {

            results.forEach(function (result, index) {

                const learner = learners.find(function (item) {
                    return String(item.id) === String(result.learnerId);
                });

                const learnerName = learner
                    ? learner.name
                    : "Unknown Learner";

                const passed = Number(result.percentage) >= 60;

                const statusHTML = passed
                    ? '<span class="assessment-status passed-status">Passed</span>'
                    : '<span class="assessment-status practice-status">Needs Practice</span>';

                dashboardHTML += `
                    <tr>
                        <td>${index + 1}</td>
                        <td>${learnerName}</td>
                        <td>${result.subject}</td>
                        <td>${result.score} / ${result.totalQuestions}</td>
                        <td><strong>${result.percentage}%</strong></td>
                        <td>${statusHTML}</td>
                        <td>${result.date}</td>
                    </tr>
                `;

            });

        }

        dashboardHTML += `
                        </tbody>

                    </table>

                </div>

                <p class="assessment-update-note">
                    Assessment results are updated automatically after submission.
                </p>

            </div>
        `;

        assessmentResultsList.innerHTML = dashboardHTML;

        window.scrollTo(0, 0);

    });

}

// =================================
// LEARNING HUB NAVIGATION
// =================================

const learningHubCard = document.querySelector(
    '[data-admin-section="learningHub"]'
);

const learningHubSection = document.getElementById(
    "learningHubSection"
);

if (learningHubCard && learningHubSection) {

    learningHubCard.addEventListener("click", function () {

        const adminContentArea = document.getElementById("adminContentArea");

        adminContentArea.innerHTML = "";

        adminContentArea.appendChild(learningHubSection);

        learningHubSection.classList.remove("hidden");

        window.scrollTo(0, 0);

    });

}

// =================================
// EXPLORE SUBJECT LESSONS
// =================================

const exploreLessonsButtons = document.querySelectorAll(".explore-lessons-btn");
const subjectLessonsArea = document.getElementById("subjectLessonsArea");

const subjectLessons = {

    "Reading": [
        {
            title: "Lesson 1: English Alphabet",
            description: "Learn the 26 letters of the English alphabet."
        },
        {
            title: "Lesson 2: Vowels and Consonants",
            description: "Understand vowels and consonants with examples."
        },
        {
            title: "Lesson 3: Simple Words",
            description: "Learn to read simple everyday words."
        }
    ],

    "Writing": [
        {
            title: "Lesson 1: Alphabet Writing",
            description: "Practice writing uppercase and lowercase letters."
        },
        {
            title: "Lesson 2: Forming Words",
            description: "Learn how to combine letters to form words."
        },
        {
            title: "Lesson 3: Simple Sentences",
            description: "Practice writing simple sentences."
        }
    ],

    "Basic Mathematics": [
        {
            title: "Lesson 1: Numbers",
            description: "Learn to identify and write numbers."
        },
        {
            title: "Lesson 2: Addition",
            description: "Understand addition using simple examples."
        },
        {
            title: "Lesson 3: Subtraction",
            description: "Learn basic subtraction step by step."
        }
    ]

};

exploreLessonsButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const subject = button.dataset.subject;
        const lessons = subjectLessons[subject];

        subjectLessonsArea.innerHTML = `
            <h2>${subject} Lessons</h2>
            <div class="subject-lessons-list">
                ${lessons.map(function (lesson) {
                    return `
                        <div class="subject-lesson-card">
                            <h3>${lesson.title}</h3>
                            <p>${lesson.description}</p>
                        </div>
                    `;
                }).join("")}
            </div>
        `;

        subjectLessonsArea.classList.remove("hidden");

        subjectLessonsArea.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    });

});

// =================================
// LEARNER LOGOUT SYSTEM
// =================================

const learnerLogoutBtn = document.getElementById("learnerLogoutBtn");

if (learnerLogoutBtn) {

    learnerLogoutBtn.addEventListener("click", function () {

        localStorage.removeItem("litrivaCurrentUser");

        document.getElementById("learnerPortal").classList.add("hidden");

        document.getElementById("home").classList.remove("hidden");
        document.getElementById("overview").classList.remove("hidden");
        document.getElementById("features").classList.remove("hidden");

        window.scrollTo(0, 0);

    });

}

// =================================
// LEARNER LEARNING HUB
// =================================

const learnerLearningHubBtn = document.getElementById("learnerLearningHubBtn");
const learnerFeatureArea = document.getElementById("learnerFeatureArea");

if (learnerLearningHubBtn && learnerFeatureArea) {

    learnerLearningHubBtn.addEventListener("click", function () {

        learnerFeatureArea.innerHTML = `
            <h2>My Learning Hub</h2>
            <p>Choose a subject to start learning.</p>

            <div class="learning-hub-container">

                <div class="learning-hub-card">
                    <h3>Reading</h3>
                    <p>Improve your reading skills.</p>
                    <button class="learner-subject-btn" data-subject="Reading">
                        Explore Reading
                    </button>
                </div>

                <div class="learning-hub-card">
                    <h3>Writing</h3>
                    <p>Improve your writing skills.</p>
                    <button class="learner-subject-btn" data-subject="Writing">
                        Explore Writing
                    </button>
                </div>

                <div class="learning-hub-card">
                    <h3>Basic Mathematics</h3>
                    <p>Learn numbers and calculations.</p>
                    <button class="learner-subject-btn" data-subject="Basic Mathematics">
                        Explore Mathematics
                    </button>
                </div>

            </div>
        `;

        learnerFeatureArea.classList.remove("hidden");

        learnerFeatureArea.scrollIntoView({
            behavior: "smooth"
        });

    });

}

// =================================
// LEARNER ATTENDANCE DISPLAY
// =================================

const learnerAttendanceBtn = document.getElementById("learnerAttendanceBtn");

if (learnerAttendanceBtn && learnerFeatureArea) {

    learnerAttendanceBtn.addEventListener("click", function () {

        const currentUser = JSON.parse(
            localStorage.getItem("litrivaCurrentUser")
        );

        if (!currentUser || !currentUser.learnerId) {
            learnerFeatureArea.innerHTML = `
                <h2>My Attendance</h2>
                <p>Please complete your learner registration first.</p>
            `;

            learnerFeatureArea.classList.remove("hidden");
            return;
        }

        const attendanceRecords = JSON.parse(
            localStorage.getItem("litrivaAttendance")
        ) || [];

        const myAttendance = attendanceRecords.filter(function (record) {
            return String(record.learnerId) === String(currentUser.learnerId);
        });

        myAttendance.sort(function (a, b) {
            return b.date.localeCompare(a.date);
        });

        let attendanceHTML = "";

        if (myAttendance.length === 0) {

            attendanceHTML = `
                <p>No attendance records found yet.</p>
            `;

        } else {

            myAttendance.forEach(function (record) {

                attendanceHTML += `
                    <div class="learner-progress-card">
                        <h3>${record.date}</h3>
                        <p>
                            <strong>Status:</strong>
                            ${record.status}
                        </p>
                    </div>
                `;

            });

        }

        learnerFeatureArea.innerHTML = `
            <h2>My Attendance</h2>
            <p>Welcome, ${currentUser.name}!</p>
            <p>Here are your attendance records.</p>

            ${attendanceHTML}
        `;

        learnerFeatureArea.classList.remove("hidden");

        learnerFeatureArea.scrollIntoView({
            behavior: "smooth"
        });

    });

}

// =================================
// LEARNER REGISTRATION BUTTON
// =================================

const learnerRegisterBtn = document.getElementById("learnerRegisterBtn");

if (learnerRegisterBtn && learnerFeatureArea) {

    learnerRegisterBtn.addEventListener("click", function () {

        learnerFeatureArea.innerHTML = `
            <h2>Learner Registration</h2>
            <p>Please complete your personal details.</p>

            <form id="learnerSelfRegistrationForm">

                <label>Full Name</label>
                <input type="text" id="selfLearnerName" required>

                <label>Age</label>
                <input type="number" id="selfLearnerAge" min="1" required>

                <label>Phone Number</label>
                <input type="tel" id="selfLearnerPhone" required>

                <label>Gender</label>
                <select id="selfLearnerGender" required>
                    <option value="">Select Gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                </select>

                <label>Address</label>
                <textarea id="selfLearnerAddress" required></textarea>

                <button type="submit">Submit Registration</button>

            </form>

            <p id="selfRegistrationMessage"></p>
        `;

        learnerFeatureArea.classList.remove("hidden");

        learnerFeatureArea.scrollIntoView({
            behavior: "smooth"
        });

    });

}

// =================================
// LEARNER PERSONAL PROGRESS
// =================================

const learnerProgressBtn = document.getElementById("learnerProgressBtn");

if (learnerProgressBtn && learnerFeatureArea) {

    learnerProgressBtn.addEventListener("click", function () {

        const currentUser = JSON.parse(
            localStorage.getItem("litrivaCurrentUser")
        );

        if (!currentUser || !currentUser.learnerId) {
            learnerFeatureArea.innerHTML = `
                <h2>My Learning Progress</h2>
                <p>Please complete your learner registration to view your progress.</p>
            `;
            learnerFeatureArea.classList.remove("hidden");
            return;
        }

        const records = JSON.parse(
            localStorage.getItem("litrivaLessonProgress")
        ) || [];

        const myRecords = records.filter(function (record) {
            return String(record.learnerId) === String(currentUser.learnerId)
                && record.completed === true;
        });

        const subjects = [
            "Reading",
            "Writing",
            "Basic Mathematics"
        ];

        let totalCompleted = 0;
        let progressHTML = "";

        subjects.forEach(function (subject) {

            const completedLessons = myRecords.filter(function (record) {
                return record.subject === subject;
            }).length;

            const percentage = Math.round(
                (completedLessons / 3) * 100
            );

            totalCompleted += completedLessons;

            progressHTML += `
                <div class="learner-progress-card">
                    <h3>${subject}</h3>
                    <p>${completedLessons} of 3 lessons completed</p>

                    <div class="progress-bar">
                        <div class="progress-fill"
                             style="width: ${percentage}%">
                        </div>
                    </div>

                    <p>${percentage}% Completed</p>
                </div>
            `;
        });

        const overallPercentage = Math.round(
            (totalCompleted / 9) * 100
        );

        learnerFeatureArea.innerHTML = `
            <h2>My Learning Progress</h2>
            <p>Welcome, ${currentUser.name}!</p>

            <div class="learner-progress-summary">
                <h3>Overall Progress</h3>
                <h2>${overallPercentage}%</h2>
                <p>${totalCompleted} of 9 lessons completed</p>

                <div class="progress-bar">
                    <div class="progress-fill"
                         style="width: ${overallPercentage}%">
                    </div>
                </div>
            </div>

            <h3>Subject-wise Progress</h3>
            ${progressHTML}
        `;

        learnerFeatureArea.classList.remove("hidden");

        learnerFeatureArea.scrollIntoView({
            behavior: "smooth"
        });

    });

}
// =================================
// LEARNER ASSESSMENT BUTTON
// =================================

const learnerAssessmentsBtn = document.getElementById("learnerAssessmentsBtn");

if (learnerAssessmentsBtn && learnerFeatureArea) {

    learnerAssessmentsBtn.addEventListener("click", function () {

        learnerFeatureArea.innerHTML = `
            <h2>Assessments</h2>
            <p>Select a subject to test your knowledge.</p>

            <div class="learner-subject-buttons">
                <button class="learner-assessment-subject" data-subject="Reading">
                    Reading Assessment
                </button>

                <button class="learner-assessment-subject" data-subject="Writing">
                    Writing Assessment
                </button>

                <button class="learner-assessment-subject" data-subject="Basic Mathematics">
                    Mathematics Assessment
                </button>
            </div>
        `;

        learnerFeatureArea.classList.remove("hidden");
        learnerFeatureArea.scrollIntoView({ behavior: "smooth" });

    });

}
// =================================
// LEARNER SMART LEARNING ASSISTANT
// =================================

const learnerSmartAssistantBtn = document.getElementById(
    "learnerSmartAssistantBtn"
);

if (learnerSmartAssistantBtn && learnerFeatureArea) {

    learnerSmartAssistantBtn.addEventListener("click", function () {

        const currentUser = JSON.parse(
            localStorage.getItem("litrivaCurrentUser")
        );

        if (!currentUser || !currentUser.learnerId) {
            learnerFeatureArea.innerHTML = `
                <h2>Smart Learning Assistant</h2>
                <p>Please complete your learner registration first.</p>
            `;
            learnerFeatureArea.classList.remove("hidden");
            return;
        }

        const records = JSON.parse(
            localStorage.getItem("litrivaLessonProgress")
        ) || [];

        const subjects = {
            "Reading": [
                "Lesson 1: English Alphabet",
                "Lesson 2: Simple Words",
                "Lesson 3: Simple Sentences"
            ],
            "Writing": [
                "Lesson 1: Alphabet Writing",
                "Lesson 2: Word Formation",
                "Lesson 3: Sentence Writing"
            ],
            "Basic Mathematics": [
                "Lesson 1: Numbers",
                "Lesson 2: Addition",
                "Lesson 3: Subtraction"
            ]
        };

        let recommendationsHTML = "";

        Object.keys(subjects).forEach(function (subject) {

            const completedLessons = records.filter(function (record) {
                return String(record.learnerId) === String(currentUser.learnerId)
                    && record.subject === subject
                    && record.completed === true;
            });

            const completedTitles = completedLessons.map(function (record) {
                return record.lessonTitle;
            });

            const nextLesson = subjects[subject].find(function (lesson) {
                return !completedTitles.includes(lesson);
            });

            recommendationsHTML += `
                <div class="learner-progress-card">
                    <h3>${subject}</h3>
                    <p>${completedLessons.length} of 3 lessons completed.</p>

                    <p>
                        <strong>Recommendation:</strong>
                        ${nextLesson
                            ? "Study " + nextLesson
                            : "Excellent! You have completed all lessons."}
                    </p>
                </div>
            `;
        });

        learnerFeatureArea.innerHTML = `
            <h2>Smart Learning Assistant</h2>

            <p>Welcome, ${currentUser.name}!</p>

            <h3>Your Personalised Learning Recommendations</h3>

            <p>
                Here are your learning suggestions based on your
                completed lessons.
            </p>

            ${recommendationsHTML}
        `;

        learnerFeatureArea.classList.remove("hidden");

        learnerFeatureArea.scrollIntoView({
            behavior: "smooth"
        });

    });

}
// =================================
// LEARNER ACHIEVEMENTS & CERTIFICATES
// =================================

const learnerAchievementsBtn = document.getElementById(
    "learnerAchievementsBtn"
);

if (learnerAchievementsBtn && learnerFeatureArea) {

    learnerAchievementsBtn.addEventListener("click", function () {

        const currentUser = JSON.parse(
            localStorage.getItem("litrivaCurrentUser")
        );

        if (!currentUser || !currentUser.learnerId) {
            learnerFeatureArea.innerHTML = `
                <h2>Achievements & Certificates</h2>
                <p>Please log in with your learner account.</p>
            `;

            learnerFeatureArea.classList.remove("hidden");
            return;
        }

        const records = JSON.parse(
            localStorage.getItem("litrivaLessonProgress")
        ) || [];

        const learnerRecords = records.filter(function (record) {
            return String(record.learnerId) === String(currentUser.learnerId)
                && record.completed === true;
        });

        const totalCompleted = learnerRecords.length;

        learnerFeatureArea.innerHTML = `
            <h2>Achievements & Certificates</h2>

            <p>Welcome, ${currentUser.name}!</p>

            <h3>Your Learning Achievements</h3>

            <p>
                Completed Lessons:
                <strong>${totalCompleted} / 9</strong>
            </p>

            <div class="learner-progress-card">
                <h3>🌟 Learning Starter</h3>
                <p>
                    Complete your first lesson to earn this achievement.
                </p>
                ${totalCompleted >= 1
                    ? "<strong>Achievement Unlocked!</strong>"
                    : "<strong>Not yet unlocked</strong>"}
            </div>

            <div class="learner-progress-card">
                <h3>🏅 Dedicated Learner</h3>
                <p>Complete five lessons to earn this achievement.</p>
                ${totalCompleted >= 5
                    ? "<strong>Achievement Unlocked!</strong>"
                    : "<strong>Not yet unlocked</strong>"}
            </div>

            <div class="learner-progress-card">
                <h3>🏆 Learning Champion</h3>
                <p>Complete all nine lessons to earn this achievement.</p>
                ${totalCompleted >= 9
                    ? "<strong>Achievement Unlocked!</strong>"
                    : "<strong>Not yet unlocked</strong>"}
            </div>

<div class="learner-progress-card certificate-card">

    <h3>🎓 Course Completion Certificate</h3>

    <p>
        Complete all nine lessons to unlock your certificate.
    </p>
${totalCompleted >= 9
    ? `
        <strong>Congratulations! Your certificate is unlocked.</strong>

        <br><br>

        <button id="downloadCertificateBtn" class="primary-btn">
            Download Certificate
        </button>
    `
    : "<strong>Keep learning to unlock your certificate.</strong>"}
</div>
            `;

            const downloadCertificateBtn = document.getElementById(
    "downloadCertificateBtn"
);

if (downloadCertificateBtn) {

    downloadCertificateBtn.addEventListener("click", function () {

        const certificateWindow = window.open("", "_blank");

        if (!certificateWindow) {
            alert("Please allow pop-ups to download your certificate.");
            return;
        }

        const completionDate = new Date().toLocaleDateString();

        certificateWindow.document.write(`
            <!DOCTYPE html>
            <html>
            <head>
                <title>LITRIVA Certificate</title>

                <style>
                    body {
                        font-family: Georgia, serif;
                        text-align: center;
                        padding: 40px;
                        background: #f5f5ff;
                    }

                    .certificate {
                        background: white;
                        border: 12px double #6554d9;
                        padding: 50px 30px;
                        max-width: 850px;
                        margin: 30px auto;
                    }

                    h1 {
                        color: #6554d9;
                        font-size: 38px;
                    }

                    h2 {
                        color: #245b50;
                        font-size: 30px;
                    }

                    p {
                        font-size: 19px;
                        line-height: 1.8;
                    }

                    .name {
                        font-size: 32px;
                        font-weight: bold;
                        color: #245b50;
                        border-bottom: 2px solid #6554d9;
                        display: inline-block;
                        padding: 10px 30px;
                    }

                    @media print {
                        body {
                            background: white;
                        }

                        .certificate {
                            margin: 0 auto;
                        }
                    }
                </style>
            </head>

            <body>

                <div class="certificate">

                    <h1>LITRIVA</h1>

                    <h2>Certificate of Completion</h2>

                    <p>This certificate is proudly presented to</p>

                    <div class="name">
                        ${currentUser.name}
                    </div>

                    <p>
                        For successfully completing all nine lessons
                        in the Adult Literacy Program.
                    </p>

                    <p>
                        <strong>Completion Date:</strong>
                        ${completionDate}
                    </p>

                    <h3>Congratulations on your achievement!</h3>

                    <p>Keep Learning, Keep Growing.</p>

                </div>

                <script>
                    window.onload = function () {
                        window.print();
                    };
                <\/script>

            </body>
            </html>
        `);

        certificateWindow.document.close();

    });

}
        learnerFeatureArea.classList.remove("hidden");

        learnerFeatureArea.scrollIntoView({
            behavior: "smooth"
        });

    });

}
// =================================
// ASSESSMENT QUESTIONS
// =================================

const assessmentQuestions = {

    "Reading": [
        {
            question: "Which letter comes after B?",
            options: ["A", "C", "D", "E"],
            answer: "C"
        },
        {
            question: "Which word begins with the letter M?",
            options: ["Ball", "Mango", "Cat", "Sun"],
            answer: "Mango"
        },
        {
            question: "Where can we borrow books?",
            options: ["Hospital", "Market", "Library", "Bank"],
            answer: "Library"
        },
        {
            question: "Which sentence is correct?",
            options: [
                "I am happy.",
                "I happy am.",
                "Am I happy.",
                "Happy I am?"
            ],
            answer: "I am happy."
        },
        {
            question: "Which word rhymes with CAT?",
            options: ["Dog", "Hat", "Sun", "Pen"],
            answer: "Hat"
        }
    ],

    "Writing": [
        {
            question: "Choose the correct spelling.",
            options: ["Skool", "School", "Scool", "Shcool"],
            answer: "School"
        },
        {
            question: "Complete the sentence: She _____ a book.",
            options: ["read", "reads", "reading", "reader"],
            answer: "reads"
        },
        {
            question: "Choose the correctly arranged sentence.",
            options: [
                "Apples I like.",
                "Like apples I.",
                "I like apples.",
                "Apples like I."
            ],
            answer: "I like apples."
        },
        {
            question: "Which sentence uses capital letters correctly?",
            options: [
                "ravi lives in india.",
                "Ravi lives in India.",
                "RAVI lives in india.",
                "ravi Lives In India."
            ],
            answer: "Ravi lives in India."
        },
        {
            question: "Which punctuation mark is used at the end of a question?",
            options: [".", ",", "?", "!"],
            answer: "?"
        }
    ],

    "Basic Mathematics": [
        {
            question: "Which number comes after 39?",
            options: ["38", "40", "41", "30"],
            answer: "40"
        },
        {
            question: "What is 12 + 5?",
            options: ["15", "16", "17", "18"],
            answer: "17"
        },
        {
            question: "What is 20 - 7?",
            options: ["12", "13", "14", "15"],
            answer: "13"
        },
        {
            question: "Which is the largest number?",
            options: ["18", "28", "8", "12"],
            answer: "28"
        },
        {
            question: "How is fifty-six written in numbers?",
            options: ["65", "46", "56", "50"],
            answer: "56"
        }
    ]

};


// =================================
// DISPLAY ASSESSMENT QUESTIONS
// =================================

if (learnerFeatureArea) {

    learnerFeatureArea.addEventListener("click", function (event) {

        const button = event.target.closest(
            ".learner-assessment-subject"
        );

        if (!button) return;

        const subject = button.dataset.subject;
        const questions = assessmentQuestions[subject];

        let questionsHTML = "";

        questions.forEach(function (item, index) {

            questionsHTML += `
                <div class="assessment-question">
                    <h4>${index + 1}. ${item.question}</h4>

                    ${item.options.map(function (option) {
                        return `
                            <label>
                                <input
                                    type="radio"
                                    name="question${index}"
                                    value="${option}"
                                    required
                                >
                                ${option}
                            </label>
                        `;
                    }).join("")}

                </div>
            `;
        });

        learnerFeatureArea.innerHTML = `
            <h2>${subject} Assessment</h2>

            <p>Answer all five questions.</p>

            <form id="learnerAssessmentForm"
                  data-subject="${subject}">

                ${questionsHTML}

                <button type="submit">
                    Submit Assessment
                </button>

            </form>
        `;

        learnerFeatureArea.scrollIntoView({
            behavior: "smooth"
        });

    });

}
// =================================
// ASSESSMENT SCORING
// =================================

if (learnerFeatureArea) {

    learnerFeatureArea.addEventListener("submit", function (event) {

        if (event.target.id !== "learnerAssessmentForm") return;

        event.preventDefault();

        const subject = event.target.dataset.subject;
        const questions = assessmentQuestions[subject];

        let score = 0;

        questions.forEach(function (item, index) {

            const selectedAnswer = event.target.querySelector(
                `input[name="question${index}"]:checked`
            );

            if (selectedAnswer && selectedAnswer.value === item.answer) {
                score++;
            }

        });

        const percentage = Math.round(
            (score / questions.length) * 100
        );
        // SAVE ASSESSMENT RESULT

const currentUser = JSON.parse(
    localStorage.getItem("litrivaCurrentUser")
);

if (currentUser && currentUser.learnerId) {

    const assessmentResults = JSON.parse(
        localStorage.getItem("litrivaAssessmentResults")
    ) || [];

    assessmentResults.push({
        learnerId: currentUser.learnerId,
        subject: subject,
        score: score,
        totalQuestions: questions.length,
        percentage: percentage,
        date: getTodayDate()
    });

    localStorage.setItem(
        "litrivaAssessmentResults",
        JSON.stringify(assessmentResults)
    );

}

        learnerFeatureArea.innerHTML = `
            <h2>Assessment Result</h2>

            <h3>${subject}</h3>

            <h2>${score} / ${questions.length}</h2>

            <p>Your Score: ${percentage}%</p>

            <p>
                ${percentage >= 60
                    ? "Congratulations! You passed the assessment."
                    : "Keep practising and try again!"}
            </p>

            <button id="backToAssessmentsBtn">
                Back to Assessments
            </button>
        `;

        learnerFeatureArea.scrollIntoView({
            behavior: "smooth"
        });

    });

}
// =================================
// BACK TO ASSESSMENTS
// =================================

if (learnerFeatureArea) {

    learnerFeatureArea.addEventListener("click", function (event) {

        if (event.target.id !== "backToAssessmentsBtn") return;

        learnerFeatureArea.innerHTML = `
            <h2>Assessments</h2>
            <p>Select a subject to test your knowledge.</p>

            <div class="learner-subject-buttons">

                <button class="learner-assessment-subject"
                        data-subject="Reading">
                    Reading Assessment
                </button>

                <button class="learner-assessment-subject"
                        data-subject="Writing">
                    Writing Assessment
                </button>

                <button class="learner-assessment-subject"
                        data-subject="Basic Mathematics">
                    Mathematics Assessment
                </button>

            </div>
        `;

    });

}
// =================================
// SAVE LEARNER SELF REGISTRATION
// =================================

if (learnerFeatureArea) {

    learnerFeatureArea.addEventListener("submit", function (event) {

        if (event.target.id !== "learnerSelfRegistrationForm") return;

        event.preventDefault();

        const currentUser = JSON.parse(
            localStorage.getItem("litrivaCurrentUser")
        );

        if (!currentUser) {
            alert("Please login again.");
            return;
        }

        const learners = JSON.parse(
            localStorage.getItem("litrivaLearners")
        ) || [];

        const existingLearner = learners.find(
            learner => learner.accountUsername === currentUser.username
        );

        if (existingLearner) {
            alert("You are already registered.");
            return;
        }

        const learnerId = Date.now();

        const learner = {
            id: learnerId,
            accountUsername: currentUser.username,
            name: document.getElementById("selfLearnerName").value.trim(),
            age: document.getElementById("selfLearnerAge").value,
            phone: document.getElementById("selfLearnerPhone").value.trim(),
            gender: document.getElementById("selfLearnerGender").value,
            address: document.getElementById("selfLearnerAddress").value.trim(),
            registeredDate: new Date().toLocaleDateString()
        };

        learners.push(learner);

        localStorage.setItem(
            "litrivaLearners",
            JSON.stringify(learners)
        );

        currentUser.learnerId = learnerId;
        currentUser.name = learner.name;

        localStorage.setItem(
            "litrivaCurrentUser",
            JSON.stringify(currentUser)
        );

        const accounts = JSON.parse(
            localStorage.getItem("litrivaAccounts")
        ) || [];

        const accountIndex = accounts.findIndex(
            account => account.username === currentUser.username
        );

        if (accountIndex !== -1) {
            accounts[accountIndex].learnerId = learnerId;
            accounts[accountIndex].name = learner.name;

            localStorage.setItem(
                "litrivaAccounts",
                JSON.stringify(accounts)
            );
        }

        alert("Registration completed successfully!");

        learnerFeatureArea.innerHTML = `
            <h2>Registration Successful!</h2>
            <p>Your personal details have been saved.</p>
        `;

        const learnerPortalName = document.getElementById("learnerPortalName");

        if (learnerPortalName) {
            learnerPortalName.textContent = learner.name;
        }

    });

}

// =================================
// LEARNER SUBJECT LESSONS
// =================================

if (learnerFeatureArea) {

    learnerFeatureArea.addEventListener("click", function (event) {

        const subjectButton = event.target.closest(".learner-subject-btn");

        if (!subjectButton) return;

        const subject = subjectButton.dataset.subject;

        let lessons = "";

       
if (subject === "Reading") {
    lessons = `
        <h3>Reading Lessons</h3>

        <div class="learning-hub-card">
            <h4>Lesson 1: English Alphabet</h4>
            <p>Learn to identify and pronounce A to Z.</p>

            <div class="reading-language-options">
                <button class="reading-language-btn active"
                    data-language="english">English</button>

                <button class="reading-language-btn"
                    data-language="kannada">ಕನ್ನಡ</button>
            </div>

            <div class="reading-video-container">
                <iframe
                    id="readingVideoFrame"
                    src="https://www.youtube.com/embed/mo4KPw0rjkI"
                    title="English Alphabet Learning Video"
                    allowfullscreen>
                </iframe>
            </div>

            <a id="readingYoutubeLink"
               href="https://www.youtube.com/watch?v=mo4KPw0rjkI"
               target="_blank"
               rel="noopener noreferrer">
                ▶ YouTube
            </a>
        </div>

        <div class="learning-hub-card">
            <h4>Lesson 2: Simple Words</h4>
            <p>Practice reading simple English words.</p>
        </div>

        <div class="learning-hub-card">
            <h4>Lesson 3: Simple Sentences</h4>
            <p>Learn to read short sentences.</p>
        </div>
    `;
}
 

        
else if (subject === "Writing") {
    lessons = `
        <h3>Writing Lessons</h3>

        <div class="learning-hub-card">
            <h4>Lesson 1: Alphabet Writing</h4>
            <p>Practice writing English and Kannada letters.</p>

            <div class="reading-language-options">
                <button class="reading-language-btn active"
                    data-writing-language="english">English</button>

                <button class="reading-language-btn"
                    data-writing-language="kannada">ಕನ್ನಡ</button>
            </div>

            <div class="reading-video-container">
                <iframe
                    id="writingVideoFrame"
                    src="https://www.youtube.com/embed/WoKqv6eqJVE"
                    title="English Alphabet Writing"
                    allowfullscreen>
                </iframe>
            </div>

            <a id="writingYoutubeLink"
               href="https://www.youtube.com/watch?v=WoKqv6eqJVE"
               target="_blank"
               rel="noopener noreferrer">
                ▶ YouTube
            </a>
        </div>

        <div class="learning-hub-card">
            <h4>Lesson 2: Word Formation</h4>
            <p>Practice writing simple words.</p>
        </div>

        <div class="learning-hub-card">
            <h4>Lesson 3: Sentence Writing</h4>
            <p>Learn to write simple sentences.</p>
        </div>
    `;
}


       
else if (subject === "Basic Mathematics") {
    lessons = `
        <h3>Basic Mathematics Lessons</h3>

        <div class="learning-hub-card">
            <h4>Lesson 1: Numbers</h4>
            <p>Learn numbers from 1 to 100 in English and Kannada.</p>

            <div class="reading-language-options">
                <button class="reading-language-btn active"
                    data-math-language="english">English</button>

                <button class="reading-language-btn"
                    data-math-language="kannada">ಕನ್ನಡ</button>
            </div>

            <div class="reading-video-container">
                <iframe
                    id="mathVideoFrame"
                    src="https://www.youtube.com/embed/t8zetbzeGt8"
                    title="Learn Numbers 1 to 100"
                    allowfullscreen>
                </iframe>
            </div>

            <a id="mathYoutubeLink"
               href="https://www.youtube.com/watch?v=t8zetbzeGt8"
               target="_blank"
               rel="noopener noreferrer">
                ▶ YouTube
            </a>
        </div>

       <div class="learning-hub-card">
    <h4>Lesson 2: Addition</h4>
    <p>Learn addition using simple examples.</p>

    <div class="reading-language-options">
        <button class="reading-language-btn active"
            data-addition-language="english">English</button>

        <button class="reading-language-btn"
            data-addition-language="kannada">ಕನ್ನಡ</button>
    </div>

    <div class="reading-video-container">
        <iframe
            id="additionVideoFrame"
            src="https://www.youtube.com/embed/4kZ15ZvE_aU"
            title="Basic Addition Lesson"
            allowfullscreen>
        </iframe>
    </div>

    <a id="additionYoutubeLink"
       href="https://www.youtube.com/watch?v=4kZ15ZvE_aU"
       target="_blank"
       rel="noopener noreferrer">
        ▶ YouTube
    </a>
</div>

<div class="learning-hub-card">
    <h4>Lesson 3: Subtraction</h4>
    <p>Learn subtraction step by step using simple examples.</p>

    <div class="reading-language-options">
        <button class="reading-language-btn active"
            data-subtraction-language="english">English</button>

        <button class="reading-language-btn"
            data-subtraction-language="kannada">ಕನ್ನಡ</button>
    </div>

    <div class="reading-video-container">
        <iframe
            id="subtractionVideoFrame"
            src="https://www.youtube.com/embed/aNqG4ChKShI"
            title="Basic Subtraction Lesson"
            allowfullscreen>
        </iframe>
    </div>

    <a id="subtractionYoutubeLink"
       href="https://www.youtube.com/watch?v=aNqG4ChKShI"
       target="_blank"
       rel="noopener noreferrer">
        ▶ YouTube
    </a>
</div>
        
    `;
}


        learnerFeatureArea.innerHTML = `
            <h2>${subject}</h2>
            ${lessons}
        `;

        // =================================
        // AUTOMATIC LESSON COMPLETION TRACKING
        // =================================

        const currentLearner = JSON.parse(
            localStorage.getItem("litrivaCurrentUser")
        );

        const lessonCards = learnerFeatureArea.querySelectorAll(
            ".learning-hub-card"
        );

        lessonCards.forEach(function (card) {

            const heading = card.querySelector("h4");

            if (!heading) return;

            const lessonTitle = heading.textContent.trim();

            const savedRecords = JSON.parse(
                localStorage.getItem("litrivaLessonProgress")
            ) || [];

            const alreadyCompleted = savedRecords.some(function (record) {
                return String(record.learnerId) === String(currentLearner?.learnerId)
                    && record.subject === subject
                    && record.lessonTitle === lessonTitle;
            });

            const completeButton = document.createElement("button");

            completeButton.type = "button";
            completeButton.className = "btn btn-primary";
            completeButton.textContent = alreadyCompleted
                ? "Completed ✓"
                : "Mark as Completed";

            completeButton.disabled = alreadyCompleted;

            completeButton.addEventListener("click", function () {

                const learner = JSON.parse(
                    localStorage.getItem("litrivaCurrentUser")
                );

                if (!learner || !learner.learnerId) {
                    alert("Please complete your learner registration first.");
                    return;
                }

                const records = JSON.parse(
                    localStorage.getItem("litrivaLessonProgress")
                ) || [];

                const exists = records.some(function (record) {
                    return String(record.learnerId) === String(learner.learnerId)
                        && record.subject === subject
                        && record.lessonTitle === lessonTitle;
                });

                if (!exists) {
                    records.push({
                        learnerId: learner.learnerId,
                        subject: subject,
                        lessonTitle: lessonTitle,
                        completed: true,
                        date: getTodayDate()
                    });

                    localStorage.setItem(
                        "litrivaLessonProgress",
                        JSON.stringify(records)
                    );
                }

                completeButton.textContent = "Completed ✓";
                completeButton.disabled = true;

            });

            card.appendChild(completeButton);

        });


        // Reading language switching
        if (subject === "Reading") {

            const englishBtn = learnerFeatureArea.querySelector('[data-language="english"]');
            const kannadaBtn = learnerFeatureArea.querySelector('[data-language="kannada"]');
            const videoFrame = learnerFeatureArea.querySelector("#readingVideoFrame");
            const youtubeLink = learnerFeatureArea.querySelector("#readingYoutubeLink");

            const readingVideos = {
                english: "mo4KPw0rjkI",
                kannada: "7yQ7QTs8fG0"
            };

            englishBtn.addEventListener("click", function () {
                videoFrame.src = `https://www.youtube.com/embed/${readingVideos.english}`;
                youtubeLink.href = `https://www.youtube.com/watch?v=${readingVideos.english}`;

                englishBtn.classList.add("active");
                kannadaBtn.classList.remove("active");
            });

            kannadaBtn.addEventListener("click", function () {
                videoFrame.src = `https://www.youtube.com/embed/${readingVideos.kannada}`;
                youtubeLink.href = `https://www.youtube.com/watch?v=${readingVideos.kannada}`;

                kannadaBtn.classList.add("active");
                englishBtn.classList.remove("active");
            });
        }


        // Writing language switching
        if (subject === "Writing") {

            const englishBtn = learnerFeatureArea.querySelector('[data-writing-language="english"]');
            const kannadaBtn = learnerFeatureArea.querySelector('[data-writing-language="kannada"]');
            const videoFrame = learnerFeatureArea.querySelector("#writingVideoFrame");
            const youtubeLink = learnerFeatureArea.querySelector("#writingYoutubeLink");

            const writingVideos = {
                english: "WoKqv6eqJVE",
               kannada: "daY6TRvHFB4"
            };

            englishBtn.addEventListener("click", function () {
                videoFrame.src = `https://www.youtube.com/embed/${writingVideos.english}`;
                youtubeLink.href = `https://www.youtube.com/watch?v=${writingVideos.english}`;

                englishBtn.classList.add("active");
                kannadaBtn.classList.remove("active");
            });

            kannadaBtn.addEventListener("click", function () {
                videoFrame.src = `https://www.youtube.com/embed/${writingVideos.kannada}`;
                youtubeLink.href = `https://www.youtube.com/watch?v=${writingVideos.kannada}`;

                kannadaBtn.classList.add("active");
                englishBtn.classList.remove("active");
            });
        }

       
        // Mathematics language switching
        if (subject === "Basic Mathematics") {

            const englishBtn = learnerFeatureArea.querySelector('[data-math-language="english"]');
            const kannadaBtn = learnerFeatureArea.querySelector('[data-math-language="kannada"]');
            const videoFrame = learnerFeatureArea.querySelector("#mathVideoFrame");
            const youtubeLink = learnerFeatureArea.querySelector("#mathYoutubeLink");

            const mathVideos = {
                english: "t8zetbzeGt8",
               kannada: "BsI4SKBDKTE"
            };

            englishBtn.addEventListener("click", function () {
                videoFrame.src = `https://www.youtube.com/embed/${mathVideos.english}`;
                youtubeLink.href = `https://www.youtube.com/watch?v=${mathVideos.english}`;

                englishBtn.classList.add("active");
                kannadaBtn.classList.remove("active");
            });

            kannadaBtn.addEventListener("click", function () {
                videoFrame.src = `https://www.youtube.com/embed/${mathVideos.kannada}`;
                youtubeLink.href = `https://www.youtube.com/watch?v=${mathVideos.kannada}`;

                kannadaBtn.classList.add("active");
                englishBtn.classList.remove("active");
            });
        }
// Addition language switching
if (subject === "Basic Mathematics") {

    const englishBtn = learnerFeatureArea.querySelector('[data-addition-language="english"]');
    const kannadaBtn = learnerFeatureArea.querySelector('[data-addition-language="kannada"]');
    const videoFrame = learnerFeatureArea.querySelector("#additionVideoFrame");
    const youtubeLink = learnerFeatureArea.querySelector("#additionYoutubeLink");

    const additionVideos = {
        english: "4kZ15ZvE_aU",
        kannada: "hQNg_gPWWZw"
    };

    englishBtn.addEventListener("click", function () {
        videoFrame.src = `https://www.youtube.com/embed/${additionVideos.english}`;
        youtubeLink.href = `https://www.youtube.com/watch?v=${additionVideos.english}`;

        englishBtn.classList.add("active");
        kannadaBtn.classList.remove("active");
    });

    kannadaBtn.addEventListener("click", function () {
        videoFrame.src = `https://www.youtube.com/embed/${additionVideos.kannada}`;
        youtubeLink.href = `https://www.youtube.com/watch?v=${additionVideos.kannada}`;

        kannadaBtn.classList.add("active");
        englishBtn.classList.remove("active");
    });
}

// Subtraction language switching
if (subject === "Basic Mathematics") {

    const englishBtn = learnerFeatureArea.querySelector('[data-subtraction-language="english"]');
    const kannadaBtn = learnerFeatureArea.querySelector('[data-subtraction-language="kannada"]');
    const videoFrame = learnerFeatureArea.querySelector("#subtractionVideoFrame");
    const youtubeLink = learnerFeatureArea.querySelector("#subtractionYoutubeLink");

    const subtractionVideos = {
        english: "aNqG4ChKShI",
        kannada: "UOI5--X0UIU"
    };

    englishBtn.addEventListener("click", function () {
        videoFrame.src = `https://www.youtube.com/embed/${subtractionVideos.english}`;
        youtubeLink.href = `https://www.youtube.com/watch?v=${subtractionVideos.english}`;

        englishBtn.classList.add("active");
        kannadaBtn.classList.remove("active");
    });

    kannadaBtn.addEventListener("click", function () {
        videoFrame.src = `https://www.youtube.com/embed/${subtractionVideos.kannada}`;
        youtubeLink.href = `https://www.youtube.com/watch?v=${subtractionVideos.kannada}`;

        kannadaBtn.classList.add("active");
        englishBtn.classList.remove("active");
    });
}

        learnerFeatureArea.scrollIntoView({
            behavior: "smooth"
        });

    });

}
// =================================
// LITRIVA INTRO SCREEN
// =================================

const introSplash = document.getElementById("introSplash");

if (introSplash) {

    setTimeout(function () {

        introSplash.classList.add("hide-intro");

        setTimeout(function () {
            introSplash.remove();
        }, 850);

    }, 3200);

}

});

