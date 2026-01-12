'use server'

import { cookies } from "next/headers"

export default async function logout(){
    console.log('userLogginOut')
    // now for the logout we will simply remove the token from the cookies 
    const cookiesStore = await cookies();
    cookiesStore.delete('token')
    return {success : true}
}