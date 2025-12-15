// object to string
const user={
    name: "Jogesh",
    age : 24,
    isStudent: false,
    skills: [
        "java",
        "football"  
    ],
    address:{
        street: "1/23",
        city: "Dhaka",
        postCode: 5305
    }
}

console.log(user); // object format

const jsonData = JSON.stringify(user); // converting object to string
console.log(jsonData); // string format