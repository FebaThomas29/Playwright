import{test,expect} from '@playwright/test'
test('Post request to create user',async({request})=>{
    const response= await  request.post("https://jsonplaceholder.typicode.com/users",{
        data:{
            name: "feba",
            email:"feba29@gmail.com",
            phone: "2345676554"
        }
    })
    expect(response.status()).toBe(201)
    const data =await response.json()
    console.log(data)
    expect(data.name).toBe("feba")


})

test('put request update user',async({request})=>{
     const response= await  request.put("https://jsonplaceholder.typicode.com/users/9",{
        data:{ "id": 10,
    "name": " Hitha",
    "username": "Moriah.Stanton",
    "email": "ABC@gmail.com",

    "address": {
      "street": "Kattie Turnpike",
      "suite": "Suite 198",
      "city": "Lebsackbury",
      "zipcode": "31428-2261",
      "geo": {
        "lat": "-38.2386",
        "lng": "57.2232"
      }
    },
    "phone": "024-648-3804",
    "website": "ambrose.net",
    "company": {
      "name": "Hoeger LLC",
      "catchPhrase": "Centralized empowering task-force",
      "bs": "target end-to-end models"
    }
  }
  
     })
     expect(response.status()).toBe(200)
     const data=await response.json()
     console.log(data)

      //const response1= await  request.get("https://jsonplaceholder.typicode.com/users")    /// we tried to display all data with recent chnages but it is not possible 
   // expect(response1.ok()).toBeTruthy()           
   // const data1 =await response.json()          
    //console.log(data1)           
    
})

test('patch request update user',async({request})=>{
     const response= await  request.patch("https://jsonplaceholder.typicode.com/users/9",{
        data:{ 
           name:"DIYA",
           email: "diya@gmail.com"

        }
    })
    expect(response.status()).toBe(200)
    const data=await response.json()
     expect(data.name).toBe("DIYA")
     expect(data.email).toBe("diya@gmail.com")
     console.log(data)
})

test('Delete request update user',async({request})=>{
     const response= await  request.delete("https://jsonplaceholder.typicode.com/users/4",{
       
    })
    expect(response.status()).toBe(200)
    const data=await response.json()
    console.log(data)

  })

