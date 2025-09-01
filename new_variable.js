const name = "Tejas";
const user = process.argv[2];

function greet(user) 
{
      return `Hello, ${user}! Welcome to ${name}.`;
}

if (user) 
{
    console.log(greet(user));
} 
else 
{
    console.log("Please provide your name. Example: node variables.js Alice");
}