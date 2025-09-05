const addBtn = document.getElementById("addBtn");
const searchBtn = document.getElementById("searchBtn");
const deleteBtn = document.getElementById("deleteBtn");
const updateBtn = document.getElementById("updateBtn");
const resultBox = document.getElementById("resultBox");


addBtn.addEventListener("click", () => {
    let id = document.getElementById("empId").value;
    let name = document.getElementById("empName").value;
    let role = document.getElementById("empRole").value;
    let salary = document.getElementById("empSalary").value;

    if (id && name && role && salary) {
        let employee = { name, role, salary };
        localStorage.setItem(id, JSON.stringify(employee));
        alert("Employee Added Successfully!");


        document.getElementById("empId").value = "";
        document.getElementById("empName").value = "";
        document.getElementById("empRole").value = "";
        document.getElementById("empSalary").value = "";
    } else {
        alert("Please fill all fields!");
    }
});


searchBtn.addEventListener("click", () => {
    let id = document.getElementById("searchId").value;
    let data = localStorage.getItem(id);

    if (data) {
        let emp = JSON.parse(data);
        resultBox.innerHTML = `ID: ${id} <br> Name: ${emp.name} <br> Role: ${emp.role} <br> Salary: ${emp.salary}`;
    } else {
        resultBox.innerHTML = "Employee Not Found!";
    }


    document.getElementById("searchId").value = "";
});

deleteBtn.addEventListener("click", () => {
    let id = document.getElementById("searchId").value;
    if (localStorage.getItem(id)) {
        if (confirm("Are you sure you want to delete this employee?")) {
            localStorage.removeItem(id);
            resultBox.innerHTML = "Employee Deleted!";
        }
    } else {
        resultBox.innerHTML = "Employee Not Found!";
    }


    document.getElementById("searchId").value = "";
});

updateBtn.addEventListener("click", () => {
    let id = document.getElementById("searchId").value;
    let data = localStorage.getItem(id);

    if (data) {
        let name = prompt("Enter new name:");
        let role = prompt("Enter new role:");
        let salary = prompt("Enter new salary:");

        if (name && role && salary) {
            let employee = { name, role, salary };
            localStorage.setItem(id, JSON.stringify(employee));
            resultBox.innerHTML = "Employee Updated Successfully!";
        } else {
            resultBox.innerHTML = "Update Cancelled (fields cannot be empty)";
        }
    } else {
        resultBox.innerHTML = "Employee Not Found!";
    }

    document.getElementById("searchId").value = "";
});