// console.log("explore JSON");
// console.log("explore JSON");

const person = {
    name: "swlim",
    fruit: "dalim",
    dish: "halim",
    friends: ["alim","kolim","lamim"],
    isRich: false,
    money:34000,

}
// console.log(person, typeof person);

// JSON --> Js object with notation
// JSON.stringify --> convert object to string
// JSON.parse --> convert string to object

const personJSON = JSON.stringify(person);
// console.log(personJSON, typeof personJSON);

const parseJSON = JSON.parse(personJSON);
// console.log(parseJSON , typeof parseJSON);
 