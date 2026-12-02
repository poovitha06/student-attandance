let students = JSON.parse(localStorage.getItem("students")) || [];

function save() {
    localStorage.setItem("students", JSON.stringify(students));
}

function render() {
    const area = document.getElementById("records");
    area.innerHTML = "";

    students.forEach((student, index) => {
        const row = document.createElement("div");
        row.className = "record";

        const total = student.present + student.absent;
        const percent = total ? (student.present / total * 100).toFixed(1) : "0.0";

        row.innerHTML = `<span><b>${student.name}</b> (${student.reg})<br>
        Present: ${student.present}, Absent: ${student.absent},
        Attendance: ${percent}%</span>`;

        const presentBtn = document.createElement("button");
        presentBtn.textContent = "Present";
        presentBtn.onclick = () => mark(index, "present");

        const absentBtn = document.createElement("button");
        absentBtn.textContent = "Absent";
        absentBtn.onclick = () => mark(index, "absent");

        row.append(presentBtn, absentBtn);
        area.appendChild(row);
    });
}

function mark(index, status) {
    students[index][status]++;
    save();
    render();
}

document.getElementById("addBtn").onclick = () => {
    const name = document.getElementById("studentName").value.trim();
    const reg = document.getElementById("registerNo").value.trim();

    if (!name || !reg) {
        alert("Enter both student name and register number.");
        return;
    }

    if (students.some(s => s.reg === reg)) {
        alert("Register number already exists.");
        return;
    }

    students.push({ name, reg, present: 0, absent: 0 });
    save();
    render();

    document.getElementById("studentName").value = "";
    document.getElementById("registerNo").value = "";
};

document.getElementById("reportBtn").onclick = () => {
    const lines = students.map(s => {
        const total = s.present + s.absent;
        const pct = total ? (s.present / total * 100).toFixed(1) : "0.0";
        return `${s.name} (${s.reg}): ${s.present}/${total} present – ${pct}%`;
    });

    document.getElementById("report").textContent =
        lines.length ? lines.join("\n") : "No student records available.";
};

render();