const number = parseInt(process.argv[2]);


if (isNaN(number)) 
{
  console.log("Please enter a valid number. ");
  process.exit(1);
}

function isPrime(num)
{
    if (num <= 1) 
        return false;
    if (num === 2) 
        return true;
    if (num % 2 === 0) 
        return false;
    for ( i = 3; i <= Math.sqrt(num); i += 1) 
    {
        if (num % i === 0) 
            return false;
    }
    return true;
}
if (isPrime(number)) 
{
  console.log(`${number} is a prime number.`);
} else
{
  console.log(`${number} is not a prime number.`);
}