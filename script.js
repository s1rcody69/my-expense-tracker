// Template foreach one expense

class Expense {
    // The constructor will run automatically after a new expense is added
    constructor(description, amount, category) {
        this.id = Date.now();  
        this.description = description;
        this.amount = amount;
        this.category = category;
    }
}

//This class will manage the whole LIST of expenses

class ExpenseTracker {
    constructor() {
        this.expenses = this.loadFromStorage();
        
    }

    //Adding an expense

    addExpense(description, amount, category) {
        // Creates a brand new expense object (cookie!)
        const newExpense = new Expense(description, amount, category );

        //Spread operator that copies the old list and adds the new expense
        this.expenses = [...this.expenses, newExpense];

        this.saveToStorage();
        //saving to local storage after every add
;
        console.log("Added:", newExpense)
        
        
    }

    //Removing an expense by its ID

    removeExpense(id) {
        this.expenses = this.expenses.filter(expense => expense.id !== id);
        //the filter() keeps the expenses that do not match the id only
        this.saveToStorage();
        //save to local after every remove

        console.log("Removed expense with id:", id);
    }

    // Calculating the total

    getTotal() {
        return this.expenses.reduce((total, expense) => total + expense.amount, 0);
        //the reduce() adds up all amounts into one number
    }

    //Filtering by category
    filterByCategory(category) {
        if(category === "All") return this.expenses;

        return this.expenses.filter(expense => expense.category === category);
        //the filter() keeps only the expenses matching the category
    }
}

//Function that displays expenses on the page

function displayExpenses(expensesToShow) {
    //find the ul element in the html
    const list = document.getElementById("expense-list");

    //clears the ul element to prevent duplicates
    list.innerHTML = "";

    //show message if there are no expenses
    if(expensesToShow.length === 0) {
        list.innerHTML =`
        <p class="text-gray-400 text-center py-4">No expenses yet</p>`;

        return;
    }

    //looping thru each expense and create an html card
    expensesToShow.forEach(expense => {
        //deconstructing
        const { id, description, amount, category} = expense;
        //creating a new list item
        const li = document.createElement("li");

        li.className = "flex justify-between items-center bg-gray-50 rounded-xl px-4 py-3 border border-gray-200";

        //filling the new li element with content
        li.innerHTML = `
        <div>
          <p class="font-semibold text-gray-700"> ${description} </p>
          <span class="text-xs text-indigi-500 bg-indigo-50 px-2 py-1 rounded-full">${category}</span>
        </div>
        
        <div class="flex items-center gap-4">
          <p class="font-bold text-gray-800 m-4">  KSH ${amount}</p>
          <button
            onclick="handleDelete(${id})"
            class="text-red-400 hover:text-red-600 text-sm font-medium transition">
            Delete
          </button>
        </div>
     `;

      //Adding the list item to the ul element
      list.appendChild(li);
    });
}

      //updating the total displayed on the page
      function updateTotal() {
        const totalElement = document.getElementById("total-amount");
        totalElement.textContent = `KSH ${tracker.getTotal()}`;
      }

      //handling adding a new expense
      function handleAdd() {
        //gets what the user typed in the input
        const description = document.getElementById("description").value.trim();
        const amount = parseFloat(document.getElementById("amount").value);
        const category = document.getElementById("category").value;

        //making sure no input field is empty
        if(!description || isNaN(amount) || !category) {
            alert("Please fill in all the input fields");
            return;
        }

        //add to the tracker
        tracker.addExpense(description, amount, category);

        //to refresh the display
        displayExpenses(tracker.expenses);
        updateTotal();

        //to clear the input feild after adding
        document.getElementById("description").value = "";
        document.getElementById("amount").value = "";
        document.getElementById("category").value = "";
      }
      //deleting an expense

      function handleDelete(id) {
        tracker.removeExpense(id);

        //getting the current filter value
        const filterValue = document.getElementById("filter").value;
        //redisplay with current filter
        const filtered = tracker.filterByCategory(filterValue);
        displayExpenses(filtered);
        updateTotal();
      }

      //handling filtering by category

      function handleFilter() {
        const filterValue = document.getElementById("filter").value;
        const filtered = tracker.filterByCategory(filterValue);
        displayExpenses(filtered);
      }

document.getElementById("add-btn").addEventListener("click", handleAdd);
document.getElementById("filter").addEventListener("change", handleFilter);
    



//Creates one tracker for the whole page
const tracker = new ExpenseTracker();
