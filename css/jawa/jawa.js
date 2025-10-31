// fetch("https://jsonplaceholder.typicode.com/todos/1")
// .then((response) => response.json())
// .then((response) => (console.log(response)

// ))

// fetch("https://jsonplaceholder.typicode.com/todos")
// .then((resoponse) => resoponse.json())
// .then((data) => console.log(data))
// .catch((erore) => console.log(erore))
// .finally((hello) => console.log("here goes fetch method"))


// const input = document.getElementById("input");
// const submit = document.getElementById("submit");
// const button = document.addEventListener("submit" ,function (e) {
//     e.preventDefault();
// });
// function mypromise() {
    
//     return new promise  (( res , rej) =>   {
   
//        if (e.target.userId.value === data.userId){
//            res("your data is here")
   
//    }else{
//       (e.target.userId.value ===  data.userId);
//       rej("your data is reject")
//    }
//    }
// )}

// console.log(button);


document.getElementById('searchButton').addEventListener('click', function () {
  const input = document.getElementById('searchInput').value.toLowerCase();
  const userList = document.getElementById('userList');

  // Clear previous results
  userList.innerHTML = '';

//    fetch("https://jsonplaceholder.typicode.com/todos")
// .then((resoponse) => resoponse.json())
// .then((data) => console.log(data))
// .catch((erore) => console.log(erore))

  fetch('https://jsonplaceholder.typicode.com/users')
    .then(response => response.json())
    .then(users => {
      // Filter users by id, name, or email
      const filtered = users.filter(user =>
        user.id.toString().includes(input) ||   user.name.toLowerCase().includes(input) ||  user.email.toLowerCase().includes(input)
      );
      
      if (filtered.length === 0) {
        const li = document.createElement('li');
        li.textContent = 'No users found.';
        userList.appendChild(li);
        return;
      }
      
      // Display users
      filtered.forEach(user => {
        const li = document.createElement('li');
        li.textContent = `ID: ${user.id} | Name: ${user.name} | Email: ${user.email}`;
        userList.appendChild(li);
      });
    })
    .catch(error => {
      console.error('Fetch error:', error);
      const li = document.createElement('li');
      li.textContent = 'Error fetching users.';
      userList.appendChild(li);
    });
});






