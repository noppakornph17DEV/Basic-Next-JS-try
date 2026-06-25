'use server'

export async function submitForm(formData:FormData): Promise<void>{
    const email = formData.get("email");
    console.log('Data:', email)
    // return{ success:true}
}