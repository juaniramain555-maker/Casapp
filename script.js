const mobileBtn = document.getElementById("mobile-menu-btn");
const sideNav = document.getElementById("side-nav");
const overlay = document.getElementById("nav-overlay");

mobileBtn.addEventListener("click", function () {

    sideNav.classList.toggle("active");
    overlay.classList.toggle("active");

});


overlay.addEventListener("click", function () {

    sideNav.classList.remove("active");
    overlay.classList.remove("active");

});

const addExpenseBtn = document.getElementById("add-expense-btn");
const expenseForm = document.getElementById("expense-form");

addExpenseBtn.addEventListener("click", function () {

    expenseForm.style.display = "block";

});

let gastos = JSON.parse(localStorage.getItem("gastos")) || [];

const expenseName = document.getElementById("expense-name");
const expenseAmount = document.getElementById("expense-amount");
const expenseCategory = document.getElementById("expense-category");
const saveExpenseBtn = document.getElementById("save-expense-btn");
const expenseList = document.getElementById("expense-list");
const totalIncome = document.getElementById("total-income");
const totalExpenses = document.getElementById("total-expenses");

function actualizarTotalGastos() {

    let total = 0;

    gastos.forEach(function(gasto) {
        total += gasto.monto;
    });

    totalExpenses.textContent = "$" + total;
}
saveExpenseBtn.addEventListener("click", function () {

    if (
        expenseName.value === "" ||
        expenseAmount.value === "" ||
        expenseCategory.value === ""
    ) {

        if (expenseName.value === "") {
            expenseName.classList.add("is-invalid");
        }

        if (expenseAmount.value === "") {
            expenseAmount.classList.add("is-invalid");
        }

        if (expenseCategory.value === "") {
            expenseCategory.classList.add("is-invalid");
        }

        return;
    }

    expenseName.classList.remove("is-invalid");
    expenseAmount.classList.remove("is-invalid");
    expenseCategory.classList.remove("is-invalid");

    const nuevoGasto = {
        nombre: expenseName.value,
        monto: Number(expenseAmount.value),
        categoria: expenseCategory.value
    };

    gastos.push(nuevoGasto);
    localStorage.setItem("gastos", JSON.stringify(gastos));
    mostrarGastos();

    expenseName.value = "";
    expenseAmount.value = "";
    expenseCategory.value = "";
    
    actualizarTotalGastos();

    console.log(gastos);

});

function mostrarGastos() {

    expenseList.innerHTML = "";

    gastos.forEach(function (gasto) {

        expenseList.innerHTML += `
            <div class="border rounded p-3 mb-2">
                <strong>${gasto.categoria}</strong>
                <p>$${gasto.monto}</p>
                <small>${gasto.nombre}</small>
            </div>
        `;

    });

}
mostrarGastos();
actualizarTotalGastos();