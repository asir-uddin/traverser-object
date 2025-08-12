
// const numbers = [5, 3, 6, 7, 1, 2, 4, 8];
// console.log(numbers);
// numbers.sort();
// console.log(numbers);


// const friends = ['Asir', 'Rakib', 'Sofik', 'Lalaji', 'Balabul','Hurram'];
// console.log(friends);
// friends.sort();
// console.log(friends);

// const age = [43, 23, 21, 13, 45, 63,100,24,345];
// age.sort();
// console.log(age);


const age = [43, 23, 21, 13, 45, 63,100,24,345];
// const sorted_age = age.sort(function(a , b){ return a-b });
// console.log(sorted_age);


const sorted_age_desc = age.sort(function (a, b) {return b-a });
console.log(sorted_age_desc);