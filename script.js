
let students = [
    {
        id: 1,
        name: "Arun",
        subject: "Java",
        mark: 85
    },
    {
        id: 2,
        name: "Priya",
        subject: "Python",
        mark: 92
    },
    {
        id: 3,
        name: "Rahul",
        subject: "JavaScript",
        mark: 76
    }
];

function getgrade(mark) {
    if (mark >= 90) {
        return "A+";
    } else if (mark >= 80) {
        return "A";
    } else if (mark >= 70) {
        return "B";
    } else if (mark >= 60) {
        return "C";
    } else if (mark >= 50) {
        return "D";
    } else {
        return "Needs practice";
    }
}

function calculateaverage() {
    if (students.length === 0) {
        return 0;
    }

    let total = 0;

    students.forEach(function(student) {
        total = total + student.mark;
    });

    return (total / students.length).toFixed(2);
}

function gethighestmark() {
    if (students.length === 0) {
        return 0;
    }

    let highest = students[0].mark;

    students.forEach(function(student) {
        if (student.mark > highest) {
            highest = student.mark;
        }
    });

    return highest;
}

function displaystudents(records) {
    let studentlist = document.getElementById("studentList");

    studentlist.innerHTML = "";

    records.forEach(function(student) {
        let studentcard = document.createElement("div");

        studentcard.className = "student-card";

        let details = document.createElement("p");

        details.textContent =
            "ID: " + student.id +
            " | Name: " + student.name +
            " | Subject: " + student.subject +
            " | Mark: " + student.mark +
            " | Grade: " + getgrade(student.mark);

        let deletebutton = document.createElement("button");

        deletebutton.textContent = "Delete";

        deletebutton.addEventListener("click", function() {
            students = students.filter(function(item) {
                return item.id !== student.id;
            });

            refreshview();
        });

        studentcard.appendChild(details);
        studentcard.appendChild(deletebutton);

        studentlist.appendChild(studentcard);
    });
}

function updatesummary() {
    document.getElementById("totalStudents").textContent =
        students.length;

    document.getElementById("averageMark").textContent =
        calculateaverage();

    document.getElementById("highestMark").textContent =
        gethighestmark();
}

function refreshview() {
    displaystudents(students);
    updatesummary();
}

document.getElementById("studentForm").addEventListener("submit", function(event) {
    event.preventDefault();

    let name = document.getElementById("studentName").value.trim();
    let subject = document.getElementById("subject").value.trim();
    let mark = Number(document.getElementById("mark").value);

    if (name === "" || subject === "" || mark < 0 || mark > 100) {
        alert("Please enter valid student details.");
        return;
    }

    let newstudent = {
        id: students.length > 0 ? Math.max(...students.map(function(student) {
            return student.id;
        })) + 1 : 1,
        name: name,
        subject: subject,
        mark: mark
    };

    students.push(newstudent);

    document.getElementById("studentForm").reset();

    refreshview();
});

document.getElementById("searchInput").addEventListener("input", function() {
    let searchvalue = this.value.trim().toLowerCase();

    let filteredstudents = students.filter(function(student) {
        return student.name.toLowerCase().includes(searchvalue) ||
               student.subject.toLowerCase().includes(searchvalue);
    });

    displaystudents(filteredstudents);
});

refreshview();

document.getElementById("exportBtn").addEventListener("click", function() {
    let jsondata = JSON.stringify(students, null, 4);

    let file = new Blob([jsondata], {
        type: "application/json"
    });

    let link = document.createElement("a");

    link.href = URL.createObjectURL(file);
    link.download = "student-records.json";

    link.click();

    URL.revokeObjectURL(link.href);
});

document.getElementById("importFile").addEventListener("change", async function() {
    let selectedfile = this.files[0];

    if (!selectedfile) {
        return;
    }

    try {
        let filecontent = await selectedfile.text();

        let importedstudents = JSON.parse(filecontent);

        if (!Array.isArray(importedstudents)) {
            throw new Error("Invalid file format");
        }

        let validrecords = importedstudents.every(function(student) {
            return student &&
                Number.isInteger(student.id) &&
                typeof student.name === "string" &&
                student.name.trim() !== "" &&
                typeof student.subject === "string" &&
                student.subject.trim() !== "" &&
                Number.isFinite(student.mark) &&
                student.mark >= 0 &&
                student.mark <= 100;
        });

        if (!validrecords) {
            throw new Error("Invalid student records");
        }

        students = importedstudents;

        refreshview();

        alert("Student records imported successfully.");

    } catch (error) {
        alert("Unable to import file. Please select a valid student JSON file.");
    }

    this.value = "";
});
