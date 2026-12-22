// Loads student details from student.json when hosted on GitHub Pages or Live Server
fetch("student.json")
    .then(function (response) {
        return response.json();
    })
    .then(function (data) {
        document.getElementById("about-text").textContent = data.about;
        document.getElementById("contact-email").textContent = data.email;

        const skillsList = document.getElementById("skills-list");
        skillsList.innerHTML = "";
        for (let i = 0; i < data.skills.length; i++) {
            const li = document.createElement("li");
            li.textContent = data.skills[i];
            skillsList.appendChild(li);
        }
    })
    .catch(function () {
        // Fallback content already exists in HTML if opened directly via file://
    });