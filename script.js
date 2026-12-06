const courses = [

    {
        id: 1,
        title: "HTML Fundamentals",
        level: "Beginner",
        price: 500
    },

    {
        id: 2,
        title: "Advanced HTML",
        level: "Advanced",
        price: 800
    },

    {
        id: 3,
        title: "HTML and CSS",
        level: "Intermediate",
        price: 700
    },

    {
        id: 4,
        title: "CSS Fundamentals",
        level: "Beginner",
        price: 600
    },

    {
        id: 5,
        title: "Advanced CSS",
        level: "Advanced",
        price: 900
    },

    {
        id: 6,
        title: "CSS Responsive Design",
        level: "Intermediate",
        price: 750
    },

    {
        id: 7,
        title: "JavaScript Basics",
        level: "Beginner",
        price: 800
    },

    {
        id: 8,
        title: "JavaScript DOM",
        level: "Intermediate",
        price: 900
    },

    {
        id: 9,
        title: "Advanced JavaScript",
        level: "Advanced",
        price: 1000
    },

    {
        id: 10,
        title: "JavaScript Projects",
        level: "Intermediate",
        price: 1100
    },

    {
        id: 11,
        title: "Python Fundamentals",
        level: "Beginner",
        price: 700
    },

    {
        id: 12,
        title: "Advanced Python",
        level: "Advanced",
        price: 1000
    },

    {
        id: 13,
        title: "Python Data Analysis",
        level: "Intermediate",
        price: 1200
    },

    {
        id: 14,
        title: "Python Machine Learning",
        level: "Advanced",
        price: 1500
    },

    {
        id: 15,
        title: "SQL Fundamentals",
        level: "Beginner",
        price: 650
    },

    {
        id: 16,
        title: "Advanced SQL",
        level: "Advanced",
        price: 950
    },

    {
        id: 17,
        title: "SQL Database Design",
        level: "Intermediate",
        price: 1000
    },

    {
        id: 18,
        title: "Web Development",
        level: "Beginner",
        price: 900
    },

    {
        id: 19,
        title: "Advanced Web Development",
        level: "Advanced",
        price: 1400
    },

    {
        id: 20,
        title: "Web Development Projects",
        level: "Intermediate",
        price: 1200
    }

];

const students=[];
let selected_courses=[]
let Number_of_courses =0;
let Number_of_students=0;
let coursecards = document.querySelectorAll(".card");





function searchCourses() {

    const searchValue =document.querySelector("#searchInput").value.toLowerCase().trim();

    coursecards.forEach(function(card) {

        let cardtitle =card.querySelector(".card-title").textContent.toLowerCase();

        if (searchValue == "" || cardtitle.includes(searchValue)) {

            card.style.display = "";

        } else {

            card.style.display = "none";

        }

    });

}

function filterLevel() {

    const levelValue =
        document.querySelector("#levelFilter").value;

    coursecards.forEach(function(card) {

        let cardLevel =card.querySelector(".level").textContent;

        if (levelValue == "all" || cardLevel == levelValue) {

            card.parentElement.style.display = "";

        } else {

            card.parentElement.style.display = "none";

        }

    });

}




function updateStatistics() {

    document.querySelector("#totalCourses").textContent =Number_of_courses;

    document.querySelector("#totalStudents").textContent =Number_of_students;

}




function getcourse(coursename, button) {

    for (let i = 0; i < selected_courses.length; i++) {

        if (selected_courses[i] === coursename) {

            selected_courses.splice(i, 1);
            button.classList.remove("btn-danger");
            button.classList.add("btn-dark");

            return;
        }
    }

    selected_courses.push(coursename);
    button.classList.remove("btn-dark");
    button.classList.add("btn-primary");
}


function registerStudent() {

    const name = document.querySelector("#studentName").value.trim();

    const email = document.querySelector("#studentEmail").value.trim();

    const message = document.querySelector("#formMessage");

    if (name === "" || email === "") {

        message.textContent = "Please fill all fields.";

        return;
    }

    let emailExists = students.some(function(student) {

        return student.email === email;

    });

    if (emailExists) {

        message.textContent = "This email is already registered!";

        return;

    }

    if (selected_courses.length === 0) {

        message.textContent = "Please select at least one course.";

        return;

    }


    students.push({

        name: name,
        email: email,
        numberOfCourses: selected_courses.length

    });


    Number_of_students += 1;
    Number_of_courses += selected_courses.length;
    message.textContent = "Registration successful!";

    displayStudents();
    updateStatistics();

    selected_courses = [];

    document.querySelector("#studentName").value = "";
    document.querySelector("#studentEmail").value = "";

}
function displayStudents() {

    const table = document.querySelector("#studentsTable");

    table.innerHTML = "";

    students.forEach(function(student, index) {

        table.innerHTML += `
            <tr>
                <td>${index + 1}</td>
                <td>${student.name}</td>
                <td>${student.email}</td>
                <td>
                    <span class="badge bg-success fs-6">
                        ${student.numberOfCourses}
                    </span>
                </td>
            </tr>
        `;

    });

}