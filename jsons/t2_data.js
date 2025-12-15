// string to json
const jsonData = `{
            "name": "Jogesh",
            "age" : 24,
            "isStudent": false,
            "skills": [
                "java",
                "football"
            ],
            "address":{
                "street": "1/23",
                "city": "Dhaka",
                "postCode": 5305
            }
}`; // its just a string

console.log(jsonData); // string format

const user = JSON.parse(jsonData); // converting string to object
console.log(user);


const userName = user.name; // accessing name property
console.log(userName); // Jogesh

const userCity = user.address.city; // accessing nested property
console.log(userCity); // Dhaka