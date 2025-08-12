const numbers = [1, 2, 3, 4, 5];
const players = [{}, {}, {}];
const employee = [
    {name: 'ashik', designation:'Developer', salary: 24688},
    {name: 'Atik', designation:'content creator', salary: 30000},
    {name: 'Soniya', designation: 'Designer', salary: 40000}
]

// console.log(employee);
// console.log(employee[1].salary);
// for(employees of employee){
//     console.log(employees.name + ': ' + employees.salary);
// }

for(const emp of employee){
    const person = emp;
    const personInfo = person.name + ': ' + person.salary;
    console.log(personInfo);
}