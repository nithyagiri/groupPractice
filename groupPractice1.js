
//1. Task 1: Write a function to generate an attendee badge given a name and a 
//role (e.g., "speaker," "attendee"). 
//○ Example Output: "Name: Alice, Role: Speaker" 
/* 
* Generate an attendee badge given a name and a role
* @param {strin} name - name of the employee
* @param {string}role
* @return {string} a formatted badge string
*/

function generateBadge(name,role){
    let badge =`Name: ${name}, Role: ${role} `;
    return badge;


}



//2. Task 2: Write a function to calculate the total cost of the event given the 
//number of attendees and the cost per attendee. If the number of attendees 
//exceeds 100, apply a 10% discount to the total cost. 
//○ Example Input: calculateCost(120, 25) 
//○ Example Output: 2700 

function calculateTotalCost(noOfAttendees, costPerAttendee, discount = 0.9){
let  totalCost = noOfAttendees * costPerAttendee;
if(noOfAttendees > 100)
{ 
// recieve a 10% discount
   totalCost = totalCost * discount;
 
}

    return totalCost
}


//3. Task 3: Write a function to validate email addresses for attendee 
//registrations. The function should return true if the email contains "@" and 
//".", and false otherwise.


function isValidEmail(email)
{
    //email = email.toString();
     email = String(email);
    //const emailType = typeOf(email);

    return (email.includes("@") && email.includes("."));
}

function main()
{
console.log("*******Generate Badge**********");
console.log(generateBadge("Alice", "Speaker") + "\n");
console.log();

console.log("****** Calculate total cost*****");
console.log(`noOfAttendees: 9512, costPerAttendee: $5000 -- $${calculateTotalCost(9512,5000)}`);
console.log(`noOfAttendees: 5, costPerAttendee: $5000 -- $${calculateTotalCost(5,5000)}`);

const emails = ["nithys@launchcode.js", "testmycycle","example.com", 45];

console.log("********Validate email********");

for(const email of emails){
    
    console.log(`${email}: ${isValidEmail(email)}`);
}
}

main();