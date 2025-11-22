
// 1. Display Student Info in a Table

const students1 = [
  { name: "Ali", marks: 85 },
  { name: "Sara", marks: 92 },
  { name: "John", marks: 78 }
];

function displayStudents() {
  const table = document.querySelector("#studentTable"); // tbody
  table.innerHTML = ""; // clear before inserting

  students1.forEach(std => {
    const row = document.createElement("tr");
    row.innerHTML = `<td>${std.name}</td><td>${std.marks}</td>`;
    table.appendChild(row);
  });
}

displayStudents();


// 2. Find Top Scorer

const students2 = [
  { name: "Ali", score: 88 },
  { name: "Sara", score: 95 },
  { name: "John", score: 90 }
];

function showTopScorer() {
  const top = students2.reduce((max, curr) => curr.score > max.score ? curr : max);
  document.querySelector("#topScorer").textContent = `${top.name} (${top.score})`;
}

showTopScorer();


// 3. Filter Products by Price Range

const products = [
  { name: "Phone", price: 500 },
  { name: "Laptop", price: 1200 },
  { name: "Watch", price: 150 }
];

function filterByPrice(min, max) {
  return products.filter(p => p.price >= min && p.price <= max);
}

console.log("Filtered price 100-600: ", filterByPrice(100,600));


// 4. Count Word Frequencies

function countWords() {
  const text = document.querySelector("#wordText").value.toLowerCase();
  const words = text.split(/\s+/).filter(w => w);
  const freq = {};

  words.forEach(w => freq[w] = (freq[w] || 0) + 1);

  const list = document.querySelector("#wordFreq");
  list.innerHTML = "";
  for (let w in freq) {
    const li = document.createElement("li");
    li.textContent = `${w}: ${freq[w]}`;
    list.appendChild(li);
  }
}


// 5. Group Users by Role

const users = [
  { name: "Ali", role: "Admin" },
  { name: "Sara", role: "User" },
  { name: "John", role: "Admin" }
];

function groupUsers() {
  const group = {};
  users.forEach(u => {
    if (!group[u.role]) group[u.role] = [];
    group[u.role].push(u.name);
  });

  const area = document.querySelector("#roleGroup");
  area.innerHTML = "";

  for (let role in group) {
    const h3 = document.createElement("h3");
    h3.textContent = role;
    area.appendChild(h3);

    group[role].forEach(name => {
      const p = document.createElement("p");
      p.textContent = name;
      area.appendChild(p);
    });
  }
}

groupUsers();


// 6. Sort Products by Price (asc/desc toggle)

let sortAsc = true;
function sortProducts() {
  const sorted = [...products].sort((a,b) => sortAsc ? a.price-b.price : b.price-a.price);
  sortAsc = !sortAsc;

  const list = document.querySelector("#sortedProducts");
  list.innerHTML = "";

  sorted.forEach(p => {
    const li = document.createElement("li");
    li.textContent = `${p.name} - $${p.price}`;
    list.appendChild(li);
  });
}


// 7. Dynamic Form Inputs to Object

function formToObj(e) {
  e.preventDefault();

  const obj = {
    name: document.querySelector("#fName").value,
    email: document.querySelector("#fEmail").value,
    age: document.querySelector("#fAge").value
  };

  console.log(obj);
  document.querySelector("#formResult").textContent = JSON.stringify(obj);
}


// 8. Render Nested Object

const nestedUser = {
  name: "Ali",
  age: 20,
  address: {
    city: "Karachi",
    street: "Block A"
  }
};

function showNested(obj, parent) {
  for (let key in obj) {
    const div = document.createElement("div");

    if (typeof obj[key] === "object") {
      div.textContent = `${key}:`;
      parent.appendChild(div);
      showNested(obj[key], parent);
    } else {
      div.textContent = `${key}: ${obj[key]}`;
      parent.appendChild(div);
    }
  }
}

showNested(nestedUser, document.querySelector("#nestedOutput"));


// 9. Cart Total

const cart = [
  { name: "Phone", price: 500, quantity: 1 },
  { name: "Watch", price: 150, quantity: 2 }
];

function showCart() {
  const list = document.querySelector("#cartList");
  list.innerHTML = "";
  let total = 0;

  cart.forEach(i => {
    const li = document.createElement("li");
    li.textContent = `${i.name} (${i.quantity}) - $${i.price*i.quantity}`;
    list.appendChild(li);
    total += i.price * i.quantity;
  });

  document.querySelector("#cartTotal").textContent = total;
}

showCart();


// 10. Checkbox Filter

const items = [
  {name:"Apple", type:"Fruit"},
  {name:"Banana", type:"Fruit"},
  {name:"Carrot", type:"Vegetable"}
];

function filterCheckbox() {
  const fruits = document.querySelector("#chkFruits").checked;
  const veg = document.querySelector("#chkVeg").checked;

  const filtered = items.filter(i =>
    (fruits && i.type === "Fruit") ||
    (veg && i.type === "Vegetable")
  );

  const box = document.querySelector("#chkResult");
  box.innerHTML = "";

  filtered.forEach(i => {
    const p = document.createElement("p");
    p.textContent = i.name;
    box.appendChild(p);
  });
}


// 11. Live Search

const namesList = ["Ali","Sara","John","Aisha","Kamran"]; 

function liveSearch() {
  const q = document.querySelector("#searchInput").value.toLowerCase();
  const result = document.querySelector("#searchResult");
  result.innerHTML = "";

  namesList
    .filter(n => n.toLowerCase().includes(q))
    .forEach(n => {
      const p = document.createElement("p");
      p.textContent = n;
      result.appendChild(p);
    });
}


// 12. To-Do with Objects

let todos = [];

function addTodo() {
  const title = document.querySelector("#todoInput").value;
  todos.push({ title, completed:false });
  renderTodos();
}

function renderTodos() {
  const list = document.querySelector("#todoList");
  list.innerHTML = "";

  todos.forEach((t,i) => {
    const li = document.createElement("li");
    li.textContent = t.title + (t.completed ? " (Done)" : "");

    li.onclick = () => {
      todos.splice(i,1);
      renderTodos();
    };

    list.appendChild(li);
  });
}


// 13. Form entries added multiple times

let entries = [];

function addEntry(e) {
  e.preventDefault();

  const obj = {
    name: document.querySelector("#mName").value,
    email: document.querySelector("#mEmail").value,
  };

  entries.push(obj);
  showEntries();
}

function showEntries() {
  const area = document.querySelector("#multiEntries");
  area.innerHTML = "";

  entries.forEach(e => {
    const p = document.createElement("p");
    p.textContent = `${e.name} - ${e.email}`;
    area.appendChild(p);
  });
}


// 14. Edit Object in List

let editUsers = [
  { name:"Ali" },
  { name:"Sara" },
];

function showEditUsers() {
  const area = document.querySelector("#editUserList");
  area.innerHTML = "";

  editUsers.forEach((u,i) => {
    const row = document.createElement("div");
    row.innerHTML = `${u.name} <button onclick="editUser(${i})">Edit</button>`;
    area.appendChild(row);
  });
}

function editUser(i) {
  const newName = prompt("New name:");
  if (newName) editUsers[i].name = newName;
  showEditUsers();
}

showEditUsers();


// 15. Dynamic Table Generator

const tableData = [
  {name:"Ali", age:20},
  {name:"Sara", age:22}
];

function genTable() {
  const table = document.querySelector("#dynTable");
  table.innerHTML = "";

  const headers = Object.keys(tableData[0]);
  const thead = document.createElement("tr");
  headers.forEach(h => thead.innerHTML += `<th>${h}</th>`);
  table.appendChild(thead);

  tableData.forEach(o => {
    const tr = document.createElement("tr");
    headers.forEach(h => tr.innerHTML += `<td>${o[h]}</td>`);
    table.appendChild(tr);
  });
}

genTable();


// 16. Frequency of Characters

function charFreq() {
  const text = document.querySelector("#charInput").value;
  const freq = {};

  for (let ch of text) {
    freq[ch] = (freq[ch] || 0) + 1;
  }

  const area = document.querySelector("#charResult");
  area.innerHTML = JSON.stringify(freq);
}


// 17. Nested Category Display

const categories = {
  Electronics: {
    Phones: ["iPhone", "Samsung"],
    Laptops: ["HP", "Dell"]
  },
  Food: {
    Fruits: ["Apple", "Banana"]
  }
};

function showCategories(obj, parent) {
  for (let key in obj) {
    const div = document.createElement("div");
    div.textContent = key;
    parent.appendChild(div);

    if (Array.isArray(obj[key])) {
      obj[key].forEach(i => {
        const p = document.createElement("p");
        p.textContent = "- " + i;
        parent.appendChild(p);
      });
    } else {
      showCategories(obj[key], parent);
    }
  }
}

showCategories(categories, document.querySelector("#catOutput"));


// 18. Sort by Multiple Properties

let studentsMulti = [
  {name:"Ali", grade:2},
  {name:"Sara", grade:1},
  {name:"Aisha", grade:1}
];

studentsMulti.sort((a,b) => a.grade - b.grade || a.name.localeCompare(b.name));
console.log("Sorted by grade then name:", studentsMulti);


// 19. Search + Highlight

const paragraphs = [
  "JavaScript is powerful",
  "I love learning JavaScript",
  "DOM manipulation is fun"
];

function highlight() {
  const q = document.querySelector("#highlightInput").value.toLowerCase();
  const box = document.querySelector("#highlightResult");
  box.innerHTML = "";

  paragraphs.forEach(t => {
    const div = document.createElement("div");
    const regex = new RegExp(q, "gi");
    div.innerHTML = t.replace(regex, match => `<mark>${match}</mark>`);
    box.appendChild(div);
  });
}


// 20. Custom Dropdown

const countries = [
  { code:"IN", name:"India" },
  { code:"PK", name:"Pakistan" },
  { code:"US", name:"USA" }
];

function loadCountries() {
  const sel = document.querySelector("#countrySelect");
  countries.forEach(c => {
    const opt = document.createElement("option");
    opt.value = c.code;
    opt.textContent = c.name;
    sel.appendChild(opt);
  });
}

function showCountry() {
  const code = document.querySelector("#countrySelect").value;
  const c = countries.find(x => x.code === code);
  document.querySelector("#countryInfo").textContent = `${c.name} (${c.code})`;
}

loadCountries();
