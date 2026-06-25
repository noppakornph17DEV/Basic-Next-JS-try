"use client"



const ErrorPage = ({error, reset}:{error:Error; reset:()=>void;}) => {
  return (
    <main className="p-8">
        <h1 className="text-2xl font-bold text-red-600">Error!</h1>
        <p className="mt-4">{error.message}</p>

        <button 
            onClick={reset}
            className=" mt-4 rounded bg-black p-4 text-white"
        >try again
        </button>
    </main>
  )
}
export default ErrorPage