function addTask() {
    const input = document.getElementById("taskInput");
    const task = input.value.trim();

    if (task === "") {
        alert("Vui lòng nhập công việc!");
        return;
    }

    const li = document.createElement("li");
    li.innerHTML = task + " <button onclick='removeTask(this)'>Xóa</button>";

    document.getElementById("taskList").appendChild(li);

    input.value = ""; // reset ô input
}

function removeTask(button) {
    const li = button.parentElement;
    li.remove();
}
