const defaultData = {
    version: 2,

    name: "Siddhi",

    intro: "I enjoy learning, experimenting and turning ideas into things that actually work.",

    about: "I’m a Computer Engineering student who loves exploring the world of technology and turning random ideas into something that actually works.",

    email: "your@email.com",

    phone: "+91 9876543210",

    github: "https://github.com/",

    linkedin: "https://linkedin.com/",

    skills: [
        {
            name: "C Programming",
            level: 70
        },
        {
            name: "HTML",
            level: 75
        },
        {
            name: "CSS",
            level: 50
        },
        {
            name: "JavaScript",
            level: 35
        }
    ],

    learning: [
        "Java",
        "Python"
    ],

    projects: [
    {
        name: "Enigma 5.0 Hackathon Landing Page",
        description: "A responsive landing page designed for the Enigma 5.0 hackathon using HTML, CSS and JavaScript.",
        link: "https://siddhi047.github.io/Enigma-5.0/"
    }
],

    education: [
        {
            degree: "Bachelor of Engineering — Computer Engineering",
            institution: "SIES Graduate School of Technology",
            year: "2025 — Present"
        }
    ]
};


/* GET SAVED DATA */

let savedData = localStorage.getItem("portfolioData");

let data;


/* CHECK OLD DATA */

if (savedData) {

    try {

        data = JSON.parse(savedData);

    } catch (error) {

        data = null;

    }

}


/* REPAIR OLD / INVALID DATA */

if (!data || typeof data !== "object") {

    data = defaultData;

} else {

    /*
       Keep personal information if it already exists,
       but replace old/incompatible sections.
    */

    data.name = data.name || defaultData.name;

    data.intro = data.intro || defaultData.intro;

    data.about = data.about || defaultData.about;

    data.email = data.email || defaultData.email;

    data.phone = data.phone || defaultData.phone;

    data.github = data.github || defaultData.github;

    data.linkedin = data.linkedin || defaultData.linkedin;


    /* SKILLS */

    if (
        !Array.isArray(data.skills) ||
        data.skills.length === 0 ||
        !data.skills.every(
            skill =>
                typeof skill === "object" &&
                skill !== null &&
                typeof skill.name === "string" &&
                typeof skill.level === "number"
        )
    ) {

        data.skills = defaultData.skills;

    }


    /* CURRENTLY LEARNING */

    if (
        !Array.isArray(data.learning) ||
        !data.learning.every(
            item => typeof item === "string"
        )
    ) {

        data.learning = defaultData.learning;

    }


    /* PROJECTS */

    data.projects = defaultData.projects;


    /* EDUCATION */

    if (
        !Array.isArray(data.education) ||
        !data.education.every(
            education =>
                typeof education === "object" &&
                education !== null &&
                typeof education.degree === "string"
        )
    ) {

        data.education = defaultData.education;

    }

}


/* SAVE REPAIRED DATA */

data.version = 2;

localStorage.setItem(
    "portfolioData",
    JSON.stringify(data)
);


/* PERSONAL INFORMATION */

document.getElementById("navName").textContent =
    data.name.toUpperCase();

document.getElementById("heroName").textContent =
    data.name + ".";

document.getElementById("intro").textContent =
    data.intro;

document.getElementById("aboutText").textContent =
    data.about;

document.getElementById("footerName").textContent =
    data.name.toUpperCase();


/* EMAIL */

const emailLink =
    document.getElementById("emailLink");

emailLink.textContent =
    data.email + " ↗";

emailLink.href =
    "mailto:" + data.email;


/* SOCIAL LINKS */

document.getElementById("github").href =
    data.github;

document.getElementById("linkedin").href =
    data.linkedin;


/* SKILLS */

const skillsContainer =
    document.getElementById("skillsContainer");

skillsContainer.innerHTML = "";


data.skills.forEach((skill) => {

    const skillElement =
        document.createElement("div");

    skillElement.className = "skill";


    skillElement.innerHTML = `

        <div class="skill-header">

            <h3>
                ${skill.name}
            </h3>

        </div>

        <div class="progress-track">

            <div
                class="progress-bar"
                style="width: ${skill.level}%">
            </div>

        </div>

    `;


    skillsContainer.appendChild(skillElement);

});


/* CURRENTLY LEARNING */

const learningContainer =
    document.getElementById("learningContainer");

learningContainer.innerHTML = "";


data.learning.forEach((item) => {

    const learning =
        document.createElement("div");

    learning.className =
        "learning-item";


    learning.innerHTML = `

        <span>
            ${item}
        </span>

        <span>
            LEARNING
        </span>

    `;


    learningContainer.appendChild(learning);

});


/* PROJECTS */

const projectsContainer =
    document.getElementById("projectsContainer");

projectsContainer.innerHTML = "";


data.projects.forEach((project, index) => {

    const projectElement =
        document.createElement("div");

    projectElement.className =
        "project-card";


    projectElement.innerHTML = `

        <div class="project-number">
            ${String(index + 1).padStart(2, "0")}
        </div>

        <div class="project-info">

            <h3>
                ${project.name}
            </h3>

            <p>
                ${project.description}
            </p>

        </div>

        <a
            href="${project.link}"
            target="_blank"
            class="project-link">

            Live Website ↗

        </a>

    `;


    projectsContainer.appendChild(projectElement);

});


/* EDUCATION */

const educationContainer =
    document.getElementById("educationContainer");

educationContainer.innerHTML = "";


data.education.forEach((education, index) => {

    const educationElement =
        document.createElement("div");

    educationElement.className =
        "education-item";


    educationElement.innerHTML = `

        <div class="education-number">

            ${String(index + 1).padStart(2, "0")}

        </div>

        <div>

            <h3>
                ${education.degree}
            </h3>

            <p>
                ${education.institution}
            </p>

        </div>

        <div class="education-year">

            ${education.year}

        </div>

    `;


    educationContainer.appendChild(
        educationElement
    );

});