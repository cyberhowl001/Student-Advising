
 const courses = {
"100": {
"first": ["BIO101-GENERAL BIOLOGY I. (C)", "CHM121-BASIC INORGANC CHEMISTRY. (C)", "CSC101-INTRODUCTION TO COMPUTER. (C)", "GST101-USE OF ENGLISH I. (C)", "GST103 NIGERIA PEOPLE AND CULTURE. (C)", "PHY101-GENERAL PHYSIC. (C)", "PHY107-GENERAL PHYSICS LAB I. (C)", "MAT101 ELEMENTARY MATHEMATICS. (C)", "STA111 PROBABILITY I. (E)", "STA113 STATISTICAL STRUCTURE I. (E)"],
"second": ["CSC102-INTRODUCTION TO PROBLEM SOLVING. (C)", "MAT102-ELEMENTARY MATHEMATICS. (C)", "MAT104-ELEMENTARY MATHEMATICS II. (C)", "GST102-PHILOSOPHY AND LOGIC. (C)", "GST122-USE OF LIBRARY. (C)", "PHY102-GENERAL PHYSIC II. (C)", "PHY108-GENERAL PHYSIC LABORATORY IIPHY102-GENERAL (E)", "STA112 DESCRIPTIVE STATISTICS. (E)", "STS114- LABORATORY FOR STATIC. (E)"]
},
"200": {
"first": ["CSC201-COMPUTER APPLICATION. (C)", "CSC203OBJECT-ORIENTED PROGRAMMING. (C)", "CSC206-COMPUTER PROGRAMMING I. (C)", "CSC207-OPERATING SYSTEM. (C)", "CSC209-DATABASE DESIGN AND MANAGEMENT I. (C)", "CSC211-COMPUTER ARCHITECTURE AND ORGANIZATION I. (C)", "CSC213-COMPILER CONSTRUCTION I. (C)", "GST207-PEACE STUDIES & CONFLICT RESOLUTION. (C)", "MAT201-MATHIMATICAL METHODS I. (C)", "PHY203-ELECTRIC CIRCUIT AND ELECYTRONICS I. (E)", "STA122 PROBABILITY II. (E)"],
"second": ["CSC202-DISCRETE STRUCTURES. (C)", "CSC204-FOUNDATION OF DATA STRUCTURE. (C)", "CSC206-COMPUTER PROGRAMMING II. (C)", "CSC208-COMPUTER HARDWARE. (C)", "CSC210-FOUNDATION OF SEQUENTIAL PROGRAMMING. (C)", "CSC212-ALGORITHM AND COMPLEX ANALISIS. (C)", "EDS202-FOUNDATIO COURSE IN ENTERPRENEURSHIP STUDIES. (C)", "PHY242-ELECTRIC CIRCUIT AND ELECTRONICS II. (E)", "STS202-STATISTICS FOR PHYSICAL SCIENCE AND ENGINEERING. (E)"]
},
"300": {
"first": ["CSC301-STRUCTURED PROGRAMMING. (C)", "CSC303-COMPUTER ARTECTURE AND ORGANISATION II. (C)", "CSC305-COMPUTATION SCIENCE AND NUMERICAL METHODES. (C)", "CSC307-OPERATING STYSTEM II. (C)", "CSC309-SYSTEM ANALYSIS AND DESIGN. (C)", "CSC311-SURVEY OF PROGRAMMING LANGUAGE. (C)", "STA335-LINEAR PROGRAMMING. (E)"],
"second": ["CSC399-SIWES-(6 CREDIT UNIT)"]
},
"400": {
"first": ["CSC401-ORGANIZATION OF COMPUTER PROGRAMMING LANGUAGE. (C)", " CSC403-SOFTWARE ENGINEERING. (C}", "CSC405-DATABASE DESIGN AND MANAGEMENT. (C)", "CSC407-ARTIFICIAL INTELLIGENCE", "CSC499-METHODOLOGY AND SEMINAR", "CSC429-PRATICAL AND INFORMATION TECHNOLOGY LAW", "CSC413-COMPUTER SYSTEM PERFORMANCE AND EVALUATION", "CSC417-WEB PROGRAMMING" ],
"second": ["CSC402-NET-CENTRIC COMPUTING", "CSC404-COMPUTER NETWORK AND COMMUNICATION", "CSC406-HUMAN COMPUTER INTERFACE", "CSC408-COMPILER CONSTRUCTION I", "CSC410-COMPUTER GRAPHICSS & SUALIZATION", "CSC412-MODELING & SIMULATION", "CSC400-FINAL YEAR PROJECT"]
}
};

function updateCourses() {
const level = document.getElementById("level").value;
const semester = document.getElementById("semester").value;
const courseListDiv = document.getElementById("course-list");


courseListDiv.innerHTML = "";


if (level && semester) {

const selectedCourses = courses[level][semester];


// Create table
const table = document.createElement("table");
table.style.width = "100%";
table.style.borderCollapse = "collapse";
table.style.border = "1px solid #ddd";

// Create table header
const thead = document.createElement("thead");
const headerRow = document.createElement("tr");
headerRow.style.backgroundColor = "#f2f2f2";

const numberingHeader = document.createElement("th");
numberingHeader.textContent = "Numbering";
numberingHeader.style.border = "1px solid #ddd";
numberingHeader.style.padding = "12px";
numberingHeader.style.textAlign = "left";

const courseHeader = document.createElement("th");
courseHeader.textContent = "Course";
courseHeader.style.border = "1px solid #ddd";
courseHeader.style.padding = "12px";
courseHeader.style.textAlign = "left";

const creditHeader = document.createElement("th");
creditHeader.textContent = "Credit Unit";
creditHeader.style.border = "1px solid #ddd";
creditHeader.style.padding = "12px";
creditHeader.style.textAlign = "left";

headerRow.appendChild(numberingHeader);
headerRow.appendChild(courseHeader);
headerRow.appendChild(creditHeader);
thead.appendChild(headerRow);
table.appendChild(thead);

// Create table body
const tbody = document.createElement("tbody");
selectedCourses.forEach((course, index) => {
const row = document.createElement("tr");
row.style.borderBottom = "1px solid #ddd";

const numberingCell = document.createElement("td");
numberingCell.textContent = (index + 1);
numberingCell.style.border = "1px solid #ddd";
numberingCell.style.padding = "12px";

const courseCell = document.createElement("td");
courseCell.textContent = course;
courseCell.style.border = "1px solid #ddd";
courseCell.style.padding = "12px";

const creditCell = document.createElement("td");
creditCell.textContent = "Visit Course Registration Page";
creditCell.style.border = "1px solid #ddd";
creditCell.style.padding = "12px";
creditCell.style.textAlign = "center";

row.appendChild(numberingCell);
row.appendChild(courseCell);
row.appendChild(creditCell);
tbody.appendChild(row);
});
table.appendChild(tbody);


courseListDiv.appendChild(table);
} else {
courseListDiv.innerHTML = "Please select both level and semester.";
}
}

