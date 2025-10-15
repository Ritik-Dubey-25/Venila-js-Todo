
    let list = [];    //obj

    const addToDo = (e) => {
      e.preventDefault();

      const input = document.getElementById("input");

      const itemText = input.value.trim();
      if (itemText === "") return alert("Please enter a todo!");

      const newTodo = {
        id: Date.now(),
        checked: false,
        todoContent: itemText
      };   // list-data

      list.push(newTodo);    // list game khtm - 

      const parent = document.getElementById("list");

      // create li
      const li = document.createElement("li");



      li.innerHTML = `
        <input type="checkbox" ${newTodo.checked ? "checked" : ""}>
        <p>${newTodo.todoContent}</p>
        <button class="dlt" id="btn${newTodo.id}">Delete</button>
      `;

      // delete handler
      li.querySelector(".dlt").addEventListener("click", () => {
        list = list.filter(todo => todo.id !== newTodo.id);
        li.remove();

        
      });


      parent.append(li);

      input.value = ""; // clear input
    };

    document.getElementById("add").addEventListener("click", addToDo);
 
