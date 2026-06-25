'use client'
import { useActionState } from 'react'
import login  from './action'

const loginPage = () => {
    const  initState = {
        message: ''
    }
    const [state, formAction] = useActionState(login, initState)
  return (
    <div className="p-8 flex justify-center items-center min-h-screen bg-zinc-900 text-white">
        <form action={formAction} className="border border-zinc-700 p-6 rounded-lg bg-zinc-800 w-80">
            <h1 className="text-xl font-bold mb-4">Login</h1>
            <div className="flex flex-col gap-4">
                Email<input type="text" name="email" required className="w-full rounded bg-zinc-700 border border-zinc-600 p-2 text-white focus:outline-none focus:border-emerald-500"/>
            </div>
            <div>
                Password<input type="password"name="password" className="w-full rounded bg-zinc-700 border border-zinc-600 p-2 text-white focus:outline-none focus:border-emerald-500"/>

            </div>
            <div>
                {state.message}
            </div>
            <button className="mt-4 bg-black rounded-lg border p-2 text-white hover:bg-green-600 transition-colors duration-200">OK</button>
        </form>
    </div>
  )
}
export default loginPage