const projects = [
    {
        title: "Website Portfolio",
        desc: "Website personal untuk menampilkan profil dan karya."
    },
    {
        title: "Aplikasi Kasir",
        desc: "Aplikasi kasir berbasis web."
    },
    {
        title: "Landing Page",
        desc: "Landing page produk modern."
    }
];

let index = 0;

const titleEl = document.getElementById("project-title");
const descEl = document.getElementById("project-desc");

function showProject() {
    titleEl.textContent = projects[index].title;
    descEl.textContent = projects[index].desc;
}

function nextProject() {
    index = (index + 1) % projects.length;
    showProject();
}

function prevProject() {
    index = (index - 1 + projects.length) % projects.length;
    showProject();
}

showProject();

function showSkill(title, desc) {
    alert(title + "\n\n" + desc);
}

const submitBtn = document.getElementById("submitBtn");

submitBtn.addEventListener("click", () => {
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;

    if (name === "" || email === "" || message === "") {
        alert("Please fill in all fields");
        return;
    }

    const output = `
        Thank you, ${name}!
        We will contact you via ${email}.
    `;

    document.getElementById("result").innerText = output;
});