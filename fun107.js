const User = new Function(
    "name",
    "email",
    "password",
    "this.name = name; this.email = email; this.password = password;"
);

const User1 = new User("John Doe", "john.doe@example.com", "password123");

console.log(User1.name); //Output: John Doe
console.log(User1.email); //Output: john.doe@example.com
console.log(User1.password); //Output: password123