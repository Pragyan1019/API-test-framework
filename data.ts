export const  testData = {
    create(){
        return{
            userId: "12345",
            items:[
                {productId:"123",qty:1},
                {productId:"456",qty:2},
                {productId:"789",qty:3}
            ],
            shippingAddress:{
                street:"123 Main St",
                city:"Anytown",
                zip:"12345"
            }
        
        }
    }
}

// Adds a unique suffix so repeated and parallel runs never reuse an email.
export const uniqueEmail = (email: string) => {
    const [name, domain] = email.split("@");
    return `${name}.${Date.now()}${Math.floor(Math.random() * 1e6)}@${domain}`;
};

import authData from "./data/auth.data.json"
import userData from "./data/user.data.json"

export interface UserPayload{
    scenario:string,
    name:string,
    email:string,
    password:string,
    expectedError?:string,
}

export const Auth_Data = authData.createUser;
export const User_Data = userData;