const accountId = 144553;
let accountEmail = "aayush3343@gmail.com";
var accountPassword = "12345";
accountCity = "Jaipur";
let accountState; //undefined

//accountId = 2 ; // not allowed

accountEmail = "as@gmail.com";
accountPassword = "1234567";
accountCity= "Delhi";

console.log(accountId); // execute single value at a time                                                                     
console.log(accountEmail);// execute single value at a time 
console.log(accountPassword);// execute single value at a time 
console.log(accountCity);// execute single value at a time 

console.table([accountId, accountEmail, accountPassword, accountCity, accountState]);//multiple values execute at once in a table format

/*
Prefer not to use var
because of problem in block scocpe and functional scope
*/