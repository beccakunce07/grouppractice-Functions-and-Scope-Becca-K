/*
Scenario: Your coding class is organizing an event to showcase programming
projects. Your team has been tasked with writing reusable JavaScript functions to
help manage the event. Each function must follow the best practices for defining
parameters, using return statements, and maintaining a single responsibility.
Instructions:
1. Task 1: Write a function to generate an attendee badge given a name and a
role (e.g., "speaker," "attendee").
○ Example Output: "Name: Alice, Role: Speaker"
2. Task 2: Write a function to calculate the total cost of the event given the
number of attendees and the cost per attendee. If the number of attendees
exceeds 100, apply a 10% discount to the total cost.
○ Example Input: calculateCost(120, 25)
○ Example Output: 2700
3. Task 3: Write a function to validate email addresses for attendee
registrations. The function should return true if the email contains "@" and
".", and false otherwise.
*/

//Task 1

function getBadge(name, role){
    return `Name: ${name}, Role: ${role}`;
}

console.log(getBadge(`Becca`, `Student`));
console.log(getBadge(`Alice`, `Speaker`));
console.log(getBadge(`Isabella`, `Niece`));

//Task 2

function calculateCost (numberOfAttendees, cost){
    if (numberOfAttendees <= 100){
        return numberOfAttendees*cost
    }
    else return numberOfAttendees*(.9*cost)
}

console.log(calculateCost(100,50));
console.log(calculateCost(101,50));
console.log(calculateCost(99,50));

//Task 3

function isEmailValid (email){
    if (email.includes(`@`) && email.includes(`.`))
        return true;
    else 
        return false;
}

console.log(isEmailValid(`rebeccakunce@gmail.com`));
console.log(isEmailValid(`rebeccakunce.com`));
console.log(isEmailValid(`rebe.cca@gmailcom`)); //edge case