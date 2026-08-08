let data =
    JSON.parse(localStorage.getItem("portfolioData"));


function saveData() {

    localStorage.setItem(
        "portfolioData",
        JSON.stringify(data)
    );

}


/* PERSONAL INFORMATION */

function loadPersonalInfo() {

    document.getElementById("name").value =
        data.name;

    document.getElementById("intro").value =
        data.intro;

    document.getElementById("about").value =
        data.about;

    document.getElementById("email").value =
        data.email;

    document.getElementById("phone").value =
        data.phone;

    document.getElementById("github").value =
        data.github;

    document.getElementById("linkedin").value =
        data.linkedin;

}


function updatePersonalInfo() {

    data.name =
        document.getElementById("name").value;

    data.intro =
        document.getElementById("intro").value;

    data.about =
        document.getElementById("about").value;

    data.email =
        document.getElementById("email").value;

    data.phone =
        document.getElementById("phone").value;

    data.github =
        document.getElementById("github").value;

    data.linkedin =
        document.getElementById("linkedin").value;


    saveData();

    alert(
        "Personal information updated successfully!"
    );

}


/* SKILLS */

function addSkill() {

    const name =
        document.getElementById("skillInput")
        .value.trim();


    const level =
        Number(
            document.getElementById("skillLevel")
            .value
        );


    if (name === "") {

        alert("Please enter a skill.");

        return;
    }


    data.skills.push({

        name: name,

        level: level

    });


    saveData();


    document.getElementById(
        "skillInput"
    ).value = "";


    displaySkills();

}


function displaySkills() {

    const container =
        document.getElementById("skillsList");


    container.innerHTML = "";


    data.skills.forEach(
        (skill, index) => {

            const item =
                document.createElement("div");


            item.className = "item";


            item.innerHTML = `

                <div class="item-info">

                    <strong>
                        ${skill.name}
                    </strong>

                    <br>

                    <small>
                        Skill progress saved
                    </small>

                </div>


                <button
                    onclick="deleteSkill(${index})">

                    DELETE

                </button>

            `;


            container.appendChild(item);

        }
    );

}


function deleteSkill(index) {

    data.skills.splice(index, 1);

    saveData();

    displaySkills();

}


/* CURRENTLY LEARNING */

function addLearning() {

    const input =
        document.getElementById(
            "learningInput"
        );


    const value =
        input.value.trim();


    if (value === "") {

        alert(
            "Please enter something."
        );

        return;
    }


    data.learning.push(value);

    saveData();

    input.value = "";

    displayLearning();

}


function displayLearning() {

    const container =
        document.getElementById(
            "learningList"
        );


    container.innerHTML = "";


    data.learning.forEach(
        (item, index) => {

            const element =
                document.createElement("div");


            element.className = "item";


            element.innerHTML = `

                <div class="item-info">

                    <strong>
                        ${item}
                    </strong>

                    <br>

                    <small>
                        Currently Learning
                    </small>

                </div>


                <button
                    onclick="deleteLearning(${index})">

                    DELETE

                </button>

            `;


            container.appendChild(element);

        }
    );

}


function deleteLearning(index) {

    data.learning.splice(index, 1);

    saveData();

    displayLearning();

}


/* PROJECTS */

function addProject() {

    const name =
        document.getElementById(
            "projectName"
        ).value.trim();


    const description =
        document.getElementById(
            "projectDescription"
        ).value.trim();


    const link =
        document.getElementById(
            "projectLink"
        ).value.trim();


    if (
        name === "" ||
        description === ""
    ) {

        alert(
            "Please fill in the project details."
        );

        return;
    }


    data.projects.push({

        name: name,

        description: description,

        link: link || "#"

    });


    saveData();


    document.getElementById(
        "projectName"
    ).value = "";


    document.getElementById(
        "projectDescription"
    ).value = "";


    document.getElementById(
        "projectLink"
    ).value = "";


    displayProjects();

}


function displayProjects() {

    const container =
        document.getElementById(
            "projectsList"
        );


    container.innerHTML = "";


    data.projects.forEach(
        (project, index) => {

            const item =
                document.createElement("div");


            item.className = "item";


            item.innerHTML = `

                <div class="item-info">

                    <strong>
                        ${project.name}
                    </strong>

                    <br>

                    <small>
                        ${project.description}
                    </small>

                </div>


                <button
                    onclick="deleteProject(${index})">

                    DELETE

                </button>

            `;


            container.appendChild(item);

        }
    );

}


function deleteProject(index) {

    data.projects.splice(index, 1);

    saveData();

    displayProjects();

}


/* EDUCATION */

function addEducation() {

    const degree =
        document.getElementById(
            "degree"
        ).value.trim();


    const institution =
        document.getElementById(
            "institution"
        ).value.trim();


    const year =
        document.getElementById(
            "year"
        ).value.trim();


    if (
        degree === "" ||
        institution === "" ||
        year === ""
    ) {

        alert(
            "Please fill in all education details."
        );

        return;
    }


    data.education.push({

        degree: degree,

        institution: institution,

        year: year

    });


    saveData();


    document.getElementById(
        "degree"
    ).value = "";


    document.getElementById(
        "institution"
    ).value = "";


    document.getElementById(
        "year"
    ).value = "";


    displayEducation();

}


function displayEducation() {

    const container =
        document.getElementById(
            "educationList"
        );


    container.innerHTML = "";


    data.education.forEach(
        (education, index) => {

            const item =
                document.createElement("div");


            item.className = "item";


            item.innerHTML = `

                <div class="item-info">

                    <strong>
                        ${education.degree}
                    </strong>

                    <br>

                    <small>
                        ${education.institution}
                        — ${education.year}
                    </small>

                </div>


                <button
                    onclick="deleteEducation(${index})">

                    DELETE

                </button>

            `;


            container.appendChild(item);

        }
    );

}


function deleteEducation(index) {

    data.education.splice(index, 1);

    saveData();

    displayEducation();

}


/* LOAD EVERYTHING */

loadPersonalInfo();

displaySkills();

displayLearning();

displayProjects();

displayEducation();