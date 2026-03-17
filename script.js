let userInterest = "";

function analyze() {
    let input = document.getElementById("interest").value.toLowerCase();
    let output = document.getElementById("output");
    let loading = document.getElementById("loading");

    userInterest = input;
    output.innerHTML = "";
    document.getElementById("details").innerHTML = "";
    loading.style.display = "block";

    setTimeout(() => {
        loading.style.display = "none";

        if (input === "") {
            output.innerHTML = "⚠️ Please enter a field";
            return;
        }

        output.innerHTML = `
        <div class="card" onclick="showDetails('career')">🎯 Careers</div>
        <div class="card" onclick="showDetails('roadmap')">🧭 Roadmap</div>
        <div class="card" onclick="showDetails('skills')">🛠 Skills</div>
        <div class="card" onclick="showDetails('gap')">📉 Skill Gap</div>
        `;
    }, 800);
}

function showDetails(type) {
    let details = document.getElementById("details");

    // ---------- DEVOPS ----------
    if (userInterest.includes("devops")) {
        if (type === "career") {
            details.innerHTML = `
            <h2>🎯 Careers</h2>
            ☁️ DevOps Engineer<br>
            ⚙️ Site Reliability Engineer<br>
            🔄 CI/CD Engineer
            `;
        } else if (type === "roadmap") {
            details.innerHTML = `
            <h2>🧭 DevOps Roadmap</h2>
            Linux → Git → Jenkins → Docker → Kubernetes → AWS
            `;
        } else if (type === "skills") {
            details.innerHTML = `🛠 Linux, Docker, Kubernetes, AWS`;
        } else {
            details.innerHTML = `📉 Need real deployment experience`;
        }
    }

    // ---------- JAVA ----------
    else if (userInterest.includes("java")) {
        if (type === "career") {
            details.innerHTML = `
            <h2>🎯 Careers</h2>
            💻 Backend Developer<br>
            🌐 Full Stack Developer<br>
            🧩 Software Engineer
            `;
        } else if (type === "roadmap") {
            details.innerHTML = `
            <h2>🧭 Java Roadmap</h2>
            Core Java → OOP → JDBC → Servlets → Spring Boot → Projects
            `;
        } else if (type === "skills") {
            details.innerHTML = `🛠 Java, SQL, Spring Boot`;
        } else {
            details.innerHTML = `📉 Improve DSA & backend projects`;
        }
    }

    // ---------- PYTHON ----------
    else if (userInterest.includes("python")) {
        if (type === "career") {
            details.innerHTML = `
            <h2>🎯 Careers</h2>
            🐍 Python Developer<br>
            📊 Data Analyst<br>
            🤖 ML Engineer
            `;
        } else if (type === "roadmap") {
            details.innerHTML = `
            <h2>🧭 Python Roadmap</h2>
            Basics → OOP → Libraries → Projects → Frameworks
            `;
        } else if (type === "skills") {
            details.innerHTML = `🛠 Python, Pandas, NumPy`;
        } else {
            details.innerHTML = `📉 Need project experience`;
        }
    }

    // ---------- C ----------
    else if (userInterest === "c") {
        if (type === "career") {
            details.innerHTML = `
            <h2>🎯 Careers</h2>
            ⚙️ System Programmer<br>
            🔧 Embedded Engineer
            `;
        } else if (type === "roadmap") {
            details.innerHTML = `
            <h2>🧭 C Roadmap</h2>
            Basics → Pointers → Memory → File Handling
            `;
        } else if (type === "skills") {
            details.innerHTML = `🛠 C, Pointers, Memory`;
        } else {
            details.innerHTML = `📉 Weak pointer understanding`;
        }
    }

    // ---------- DBMS ----------
    else if (userInterest.includes("dbms")) {
        if (type === "career") {
            details.innerHTML = `
            <h2>🎯 Careers</h2>
            🗄 Database Admin<br>
            📊 Data Engineer
            `;
        } else if (type === "roadmap") {
            details.innerHTML = `
            <h2>🧭 DBMS Roadmap</h2>
            SQL → Joins → Normalization → Indexing
            `;
        } else if (type === "skills") {
            details.innerHTML = `🛠 SQL, DB Design`;
        } else {
            details.innerHTML = `📉 Need query practice`;
        }
    }

    // ---------- DSA ----------
    else if (userInterest.includes("dsa")) {
        if (type === "career") {
            details.innerHTML = `
            <h2>🎯 Careers</h2>
            💻 Software Engineer<br>
            🧠 Problem Solver
            `;
        } else if (type === "roadmap") {
            details.innerHTML = `
            <h2>🧭 DSA Roadmap</h2>
            Arrays → LinkedList → Stack → Trees → Graphs
            `;
        } else if (type === "skills") {
            details.innerHTML = `🛠 Algorithms, Logic`;
        } else {
            details.innerHTML = `📉 Need daily practice`;
        }
    }

    // ---------- DATA SCIENCE ----------
    else if (userInterest.includes("data")) {
        if (type === "career") {
            details.innerHTML = `
            <h2>🎯 Careers</h2>
            📊 Data Scientist<br>
            📈 Data Analyst
            `;
        } else if (type === "roadmap") {
            details.innerHTML = `
            <h2>🧭 Data Science Roadmap</h2>
            Python → Statistics → Pandas → Visualization → ML
            `;
        } else if (type === "skills") {
            details.innerHTML = `🛠 Python, Stats`;
        } else {
            details.innerHTML = `📉 Weak statistics`;
        }
    }

    // ---------- AI ----------
    else if (userInterest.includes("ai")) {
        if (type === "career") {
            details.innerHTML = `
            <h2>🎯 Careers</h2>
            🤖 AI Engineer<br>
            🧠 ML Engineer
            `;
        } else if (type === "roadmap") {
            details.innerHTML = `
            <h2>🧭 AI Roadmap</h2>
            Python → Math → ML → Deep Learning → Projects
            `;
        } else if (type === "skills") {
            details.innerHTML = `🛠 ML, DL, Math`;
        } else {
            details.innerHTML = `📉 Weak math & projects`;
        }
    }

    // ---------- DEFAULT ----------
    else {
        details.innerHTML = "❌ No data available for this field";
    }
}