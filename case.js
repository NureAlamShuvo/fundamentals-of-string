// .toLocalLowerCase dia uppercase theke value lower case e kora jay
const school = "KAIZURI HIGH SCHOOL";
console.log(school);
console.log(school.toLocaleLowerCase());

// .toLocalUpperCase dia lower case theke upper case kor jay
const myName = "nure alam shuvo";
console.log(myName);
console.log(myName.toLocaleUpperCase());

// upper case and lower case different 
const subject = "Chemistry"; //eta upper case
const book = "chemistry"; // eta lower case
if (subject.toLocaleLowerCase() === book.toLocaleLowerCase()){ //but i can fix this problem
    console.log("Now I am reading book")
}
else {
    console.log("I do not reading book");
}

// kono string er age and pore white space thkle thrim use kore thik kora jay
const drink = "water";
const liquid = " water"; //white space(samne faka jayga ache) //but i can fix this peoblem
if (drink.trim() === liquid.trim()){
    console.log("I love water");
}
else {
    console.log("I love alco");
}