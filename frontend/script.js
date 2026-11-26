// STUDENTS
let studentForm = document.getElementById("studentForm");
let studentTable = document.getElementById("studentTable");

function displayStudents() {
    if (!studentTable) return;

    fetch("../backend/get_students.php")
        .then(response => response.json())
        .then(students => {
            studentTable.innerHTML = `
                <tr>
                    <th>Student Number</th>
                    <th>First Name</th>
                    <th>Last Name</th>
                    <th>Email</th>
                    <th>Course</th>
                    <th>Year Level</th>
                    <th>Actions</th>
                </tr>
            `;

            students.forEach(function(student) {
                let row = studentTable.insertRow();

                row.insertCell(0).textContent = student.student_number;
                row.insertCell(1).textContent = student.first_name;
                row.insertCell(2).textContent = student.last_name;
                row.insertCell(3).textContent = student.email;
                row.insertCell(4).textContent = student.course;
                row.insertCell(5).textContent = student.year_level;

                let actions = row.insertCell(6);

                let editButton = document.createElement("button");
                editButton.textContent = "Edit";
                editButton.onclick = function() {
                    editStudent(student);
                };

                let deleteButton = document.createElement("button");
                deleteButton.textContent = "Delete";
                deleteButton.onclick = function() {
                    deleteStudent(student.student_id);
                };

                actions.appendChild(editButton);
                actions.appendChild(deleteButton);
            });
        })
        .catch(error => console.log("Error loading students:", error));
}

// LOAD AND ADD STUDENTS
if (studentForm) {
    displayStudents();

    studentForm.addEventListener("submit", function(e) {
        e.preventDefault();

        let formData = new FormData();

        formData.append("studentNumber", document.getElementById("studentNumber").value);
        formData.append("firstName", document.getElementById("firstName").value);
        formData.append("lastName", document.getElementById("lastName").value);
        formData.append("email", document.getElementById("email").value);
        formData.append("course", document.getElementById("course").value);
        formData.append("yearLevel", document.getElementById("yearLevel").value);

        fetch("../backend/add_student.php", {
            method: "POST",
            body: formData
        })
        .then(response => response.text())
        .then(result => {
            alert(result);

            if (result.includes("successfully")) {
                studentForm.reset();
                displayStudents();
            }
        })
        .catch(error => console.log(error));
    });
}

// EDIT STUDENT
function editStudent(student) {
    let studentNumber = prompt("Student Number:", student.student_number);
    if (studentNumber === null) return;

    let firstName = prompt("First Name:", student.first_name);
    if (firstName === null) return;

    let lastName = prompt("Last Name:", student.last_name);
    if (lastName === null) return;

    let email = prompt("Email:", student.email);
    if (email === null) return;

    let course = prompt("Course:", student.course);
    if (course === null) return;

    let yearLevel = prompt("Year Level:", student.year_level);
    if (yearLevel === null) return;

    let formData = new FormData();
    formData.append("studentId", student.student_id);
    formData.append("studentNumber", studentNumber);
    formData.append("firstName", firstName);
    formData.append("lastName", lastName);
    formData.append("email", email);
    formData.append("course", course);
    formData.append("yearLevel", yearLevel);

    formData.append("table", "students");
    formData.append("id", student.student_id);

    fetch("../backend/update_record.php", {
        method: "POST",
        body: formData
    })
    .then(response => response.text())
    .then(result => {
        alert(result);
        displayStudents();
    });
}


// EVENTS CRUD

let eventForm = document.getElementById("eventForm");
let eventTable = document.getElementById("eventTable");

// DISPLAY EVENTS
function displayEvents() {
    if (!eventTable) return;

    fetch("../backend/get_events.php")
        .then(response => response.json())
        .then(events => {

            eventTable.innerHTML = `
                <tr>
                    <th>Event Title</th>
                    <th>Date</th>
                    <th>Time</th>
                    <th>Location</th>
                    <th>Organizer</th>
                    <th>Actions</th>
                </tr>
            `;

            events.forEach(function(event) {
                let row = eventTable.insertRow();

                row.insertCell(0).textContent = event.event_title;
                row.insertCell(1).textContent = event.event_date;
                row.insertCell(2).textContent = event.event_time;
                row.insertCell(3).textContent = event.location;
                row.insertCell(4).textContent = event.organizer;

                let actions = row.insertCell(5);

                let editButton = document.createElement("button");
                editButton.textContent = "Edit";
                editButton.onclick = function() {
                    editEvent(event);
                };

                let deleteButton = document.createElement("button");
                deleteButton.textContent = "Delete";
                deleteButton.onclick = function() {
                    deleteEvent(event.event_id);
                };

                actions.appendChild(editButton);
                actions.appendChild(deleteButton);
            });
        })
        .catch(error => console.log("Error loading events:", error));
}

// ADD EVENT
if (eventForm) {
    displayEvents();

    eventForm.addEventListener("submit", function(e) {
        e.preventDefault();

        let formData = new FormData();

        formData.append("eventTitle", document.getElementById("eventTitle").value);
        formData.append("description", document.getElementById("description").value);
        formData.append("eventDate", document.getElementById("eventDate").value);
        formData.append("eventTime", document.getElementById("eventTime").value);
        formData.append("location", document.getElementById("location").value);
        formData.append("organizer", document.getElementById("organizer").value);

        fetch("../backend/add_event.php", {
            method: "POST",
            body: formData
        })
        .then(response => response.text())
        .then(result => {
            alert(result);

            if (result.includes("successfully")) {
                eventForm.reset();
                displayEvents();
            }
        })
        .catch(error => console.log(error));
    });
}

// EDIT EVENT
function editEvent(event) {

    let title = prompt("Event Title:", event.event_title);
    if (title === null) return;

    let description = prompt("Description:", event.description);
    if (description === null) return;

    let date = prompt("Event Date (YYYY-MM-DD):", event.event_date);
    if (date === null) return;

    let time = prompt("Event Time:", event.event_time);
    if (time === null) return;

    let location = prompt("Location:", event.location);
    if (location === null) return;

    let organizer = prompt("Organizer:", event.organizer);
    if (organizer === null) return;

    let formData = new FormData();

    formData.append("table", "events");
    formData.append("id", event.event_id);
    formData.append("eventTitle", title);
    formData.append("description", description);
    formData.append("eventDate", date);
    formData.append("eventTime", time);
    formData.append("location", location);
    formData.append("organizer", organizer);

    fetch("../backend/update_record.php", {
        method: "POST",
        body: formData
    })
    .then(response => response.text())
    .then(result => {
        alert(result);
        displayEvents();
    })
    .catch(error => console.log(error));
}

// DELETE EVENT
function deleteEvent(id) {

    if (!confirm("Are you sure you want to delete this event?")) {
        return;
    }

    let formData = new FormData();

    formData.append("table", "events");
    formData.append("id", id);

    fetch("../backend/delete_record.php", {
        method: "POST",
        body: formData
    })
    .then(response => response.text())
    .then(result => {
        alert(result);
        displayEvents();
    })
    .catch(error => console.log(error));
}





 
// ANNOUNCEMENTS CRUD

let announcementForm = document.getElementById("announcementForm");
let announcementTable = document.getElementById("announcementTable");

// DISPLAY ANNOUNCEMENTS
function displayAnnouncements() {
    if (!announcementTable) return;

    fetch("../backend/get_announcements.php")
        .then(response => response.json())
        .then(announcements => {

            announcementTable.innerHTML = `
                <tr>
                    <th>Title</th>
                    <th>Content</th>
                    <th>Date</th>
                    <th>Event ID</th>
                    <th>Actions</th>
                </tr>
            `;

            announcements.forEach(function(item) {
                let row = announcementTable.insertRow();

                row.insertCell(0).textContent = item.title;
                row.insertCell(1).textContent = item.content;
                row.insertCell(2).textContent = item.announcement_date;
                row.insertCell(3).textContent = item.event_id ?? "";

                let actions = row.insertCell(4);

                let editButton = document.createElement("button");
                editButton.textContent = "Edit";
                editButton.onclick = function() {
                    editAnnouncement(item);
                };

                let deleteButton = document.createElement("button");
                deleteButton.textContent = "Delete";
                deleteButton.onclick = function() {
                    deleteAnnouncement(item.announcement_id);
                };

                actions.appendChild(editButton);
                actions.appendChild(deleteButton);
            });
        })
        .catch(error => console.log("Error loading announcements:", error));
}

// ADD ANNOUNCEMENT
if (announcementForm) {
    displayAnnouncements();

    announcementForm.addEventListener("submit", function(e) {
        e.preventDefault();

        let formData = new FormData();

        formData.append("announcementTitle",
            document.getElementById("announcementTitle").value);

        formData.append("announcementContent",
            document.getElementById("announcementContent").value);

        formData.append("announcementDate",
            document.getElementById("announcementDate").value);

        formData.append("eventId",
            document.getElementById("eventId").value);

        fetch("../backend/add_announcements.php", {
            method: "POST",
            body: formData
        })
        .then(response => response.text())
        .then(result => {
            alert(result);

            if (result.includes("successfully")) {
                announcementForm.reset();
                displayAnnouncements();
            }
        })
        .catch(error => console.log(error));
    });
}

// EDIT ANNOUNCEMENT
function editAnnouncement(item) {

    let title = prompt("Announcement Title:", item.title);
    if (title === null) return;

    let content = prompt("Announcement Content:", item.content);
    if (content === null) return;

    let date = prompt("Announcement Date (YYYY-MM-DD):", item.announcement_date);
    if (date === null) return;

    let eventId = prompt("Event ID (leave blank if none):", item.event_id ?? "");
    if (eventId === null) return;

    let formData = new FormData();

    formData.append("table", "announcements");
    formData.append("id", item.announcement_id);
    formData.append("announcementTitle", title);
    formData.append("announcementContent", content);
    formData.append("announcementDate", date);
    formData.append("eventId", eventId);

    fetch("../backend/update_record.php", {
        method: "POST",
        body: formData
    })
    .then(response => response.text())
    .then(result => {
        alert(result);
        displayAnnouncements();
    })
    .catch(error => console.log(error));
}

// DELETE ANNOUNCEMENT
function deleteAnnouncement(id) {

    if (!confirm("Are you sure you want to delete this announcement?")) {
        return;
    }

    let formData = new FormData();

    formData.append("table", "announcements");
    formData.append("id", id);

    fetch("../backend/delete_record.php", {
        method: "POST",
        body: formData
    })
    .then(response => response.text())
    .then(result => {
        alert(result);
        displayAnnouncements();
    })
    .catch(error => console.log(error));
}




 
// REGISTRATIONS CRUD

let registrationForm = document.getElementById("registrationForm");
let registrationTable = document.getElementById("registrationTable");

// DISPLAY REGISTRATIONS
function displayRegistrations() {
    if (!registrationTable) return;

    fetch("../backend/get_registrations.php")
        .then(response => response.json())
        .then(registrations => {

            registrationTable.innerHTML = `
                <tr>
                    <th>Registration ID</th>
                    <th>Student ID</th>
                    <th>Event ID</th>
                    <th>Registration Date</th>
                    <th>Status</th>
                    <th>Actions</th>
                </tr>
            `;

            registrations.forEach(function(item) {
                let row = registrationTable.insertRow();

                row.insertCell(0).textContent = item.registration_id;
                row.insertCell(1).textContent = item.student_id;
                row.insertCell(2).textContent = item.event_id;
                row.insertCell(3).textContent = item.registration_date;
                row.insertCell(4).textContent = item.status;

                let actions = row.insertCell(5);

                let editButton = document.createElement("button");
                editButton.textContent = "Edit";
                editButton.onclick = function() {
                    editRegistration(item);
                };

                let deleteButton = document.createElement("button");
                deleteButton.textContent = "Delete";
                deleteButton.onclick = function() {
                    deleteRegistration(item.registration_id);
                };

                actions.appendChild(editButton);
                actions.appendChild(deleteButton);
            });
        })
        .catch(error => console.log("Error loading registrations:", error));
}

// ADD REGISTRATION
if (registrationForm) {
    displayRegistrations();

    registrationForm.addEventListener("submit", function(e) {
        e.preventDefault();

        let formData = new FormData();

        formData.append("studentId",
            document.getElementById("studentId").value);

        formData.append("eventId",
            document.getElementById("eventId").value);

        fetch("../backend/add_registration.php", {
            method: "POST",
            body: formData
        })
        .then(response => response.text())
        .then(result => {
            alert(result);

            if (result.includes("successfully")) {
                registrationForm.reset();
                displayRegistrations();
            }
        })
        .catch(error => console.log(error));
    });
}

// EDIT REGISTRATION
function editRegistration(item) {

    let studentId = prompt("Student ID:", item.student_id);
    if (studentId === null) return;

    let eventId = prompt("Event ID:", item.event_id);
    if (eventId === null) return;

    let status = prompt(
        "Status (Registered or Cancelled):",
        item.status
    );
    if (status === null) return;

    if (!["Registered", "Cancelled"].includes(status)) {
        alert("Please enter Registered or Cancelled.");
        return;
    }

    let formData = new FormData();

    formData.append("table", "registrations");
    formData.append("id", item.registration_id);
    formData.append("studentId", studentId);
    formData.append("eventId", eventId);
    formData.append("status", status);

    fetch("../backend/update_record.php", {
        method: "POST",
        body: formData
    })
    .then(response => response.text())
    .then(result => {
        alert(result);
        displayRegistrations();
    })
    .catch(error => console.log(error));
}

// DELETE REGISTRATION
function deleteRegistration(id) {

    if (!confirm("Are you sure you want to delete this registration?")) {
        return;
    }

    let formData = new FormData();

    formData.append("table", "registrations");
    formData.append("id", id);

    fetch("../backend/delete_record.php", {
        method: "POST",
        body: formData
    })
    .then(response => response.text())
    .then(result => {
        alert(result);
        displayRegistrations();
    })
    .catch(error => console.log(error));
}




// FEEDBACK CRUD

let feedbackForm = document.getElementById("feedbackForm");
let feedbackTable = document.getElementById("feedbackTable");

// DISPLAY FEEDBACK
function displayFeedback() {
    if (!feedbackTable) return;

    fetch("../backend/get_feedback.php")
        .then(response => response.json())
        .then(feedback => {

            feedbackTable.innerHTML = `
                <tr>
                    <th>Feedback ID</th>
                    <th>Student ID</th>
                    <th>Event ID</th>
                    <th>Rating</th>
                    <th>Comments</th>
                    <th>Date</th>
                    <th>Actions</th>
                </tr>
            `;

            feedback.forEach(function(item) {
                let row = feedbackTable.insertRow();

                row.insertCell(0).textContent = item.feedback_id;
                row.insertCell(1).textContent = item.student_id;
                row.insertCell(2).textContent = item.event_id;
                row.insertCell(3).textContent = item.rating;
                row.insertCell(4).textContent = item.comments;
                row.insertCell(5).textContent = item.feedback_date;

                let actions = row.insertCell(6);

                let editButton = document.createElement("button");
                editButton.textContent = "Edit";
                editButton.onclick = function() {
                    editFeedback(item);
                };

                let deleteButton = document.createElement("button");
                deleteButton.textContent = "Delete";
                deleteButton.onclick = function() {
                    deleteFeedback(item.feedback_id);
                };

                actions.appendChild(editButton);
                actions.appendChild(deleteButton);
            });
        })
        .catch(error => console.log("Error loading feedback:", error));
}

// ADD FEEDBACK
if (feedbackForm) {
    displayFeedback();

    feedbackForm.addEventListener("submit", function(e) {
        e.preventDefault();

        let formData = new FormData();

        formData.append("studentId",
            document.getElementById("studentId").value);

        formData.append("eventId",
            document.getElementById("eventId").value);

        formData.append("rating",
            document.getElementById("rating").value);

        formData.append("comments",
            document.getElementById("comments").value);

        fetch("../backend/add_feedback.php", {
            method: "POST",
            body: formData
        })
        .then(response => response.text())
        .then(result => {
            alert(result);

            if (result.toLowerCase().includes("success")) {
                feedbackForm.reset();
                displayFeedback();
            }
        })
        .catch(error => console.log(error));
    });
}

// EDIT FEEDBACK
function editFeedback(item) {

    let studentId = prompt("Student ID:", item.student_id);
    if (studentId === null) return;

    let eventId = prompt("Event ID:", item.event_id);
    if (eventId === null) return;

    let rating = prompt("Rating (1 to 5):", item.rating);
    if (rating === null) return;

    let comments = prompt("Comments:", item.comments);
    if (comments === null) return;

    rating = Number(rating);

    if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
        alert("Rating must be a whole number from 1 to 5.");
        return;
    }

    let formData = new FormData();

    formData.append("table", "event_feedback");
    formData.append("id", item.feedback_id);
    formData.append("studentId", studentId);
    formData.append("eventId", eventId);
    formData.append("rating", rating);
    formData.append("comments", comments);

    fetch("../backend/update_record.php", {
        method: "POST",
        body: formData
    })
    .then(response => response.text())
    .then(result => {
        alert(result);
        displayFeedback();
    })
    .catch(error => console.log(error));
}

// DELETE FEEDBACK
function deleteFeedback(id) {

    if (!confirm("Are you sure you want to delete this feedback?")) {
        return;
    }

    let formData = new FormData();

    formData.append("table", "event_feedback");
    formData.append("id", id);

    fetch("../backend/delete_record.php", {
        method: "POST",
        body: formData
    })
    .then(response => response.text())
    .then(result => {
        alert(result);
        displayFeedback();
    })
    .catch(error => console.log(error));
}


// DELETE STUDENT
function deleteStudent(id) {
    if (!confirm("Are you sure you want to delete this student?")) {
        return;
    }

    let formData = new FormData();

    formData.append("table", "students");
    formData.append("id", id);

    fetch("../backend/delete_record.php", {
        method: "POST",
        body: formData
    })
    .then(response => response.text())
    .then(result => {
        alert(result);
        displayStudents();
    })
    .catch(error => console.log(error));
}


// DASHBOARD STATISTICS

function displayDashboard() {

    fetch("../backend/get_dashboard.php")
        .then(response => response.json())
        .then(data => {

            document.getElementById("totalStudents").textContent =
                data.total_students;

            document.getElementById("totalEvents").textContent =
                data.total_events;

            document.getElementById("totalRegistrations").textContent =
                data.total_registrations;

            document.getElementById("totalFeedback").textContent =
                data.total_feedback;

        })
        .catch(error => console.log("Dashboard error:", error));
}

if (document.getElementById("totalStudents")) {
    displayDashboard();
}
