import json

jsonUser="""
{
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
}
"""
print(jsonUser)
print(type(jsonUser)) # str


# python use dictionary to store key-value pair
userData=json.loads(jsonUser)
print(userData) # dict type data

print(userData['name'])
print(userData['address']['city'])


user={
    "name": "Jogesh",
    "age" : 24,
    "isStudent": False,
    "skills": [
        "java",
        "football"
    ],
    "address":{
        "street": "1/23",
        "city": "Dhaka",
        "postCode": 5305
    }
}
print(user)
print(type(user))


jsonUser=json.dumps(user)# converting to json
print(jsonUser)
print(type(jsonUser))