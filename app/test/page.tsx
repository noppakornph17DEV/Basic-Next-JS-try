import {submitForm} from './action'

const TestPage = () => {
  return (
    <div>
        <form action={submitForm}>
            Email <input 
                type="text" 
                name="email" 
                className='rounded-lg border p-2'
                required
            />
            <button 
                className="mt-4 bg-black rounded-lg border p-2 text-white hover:bg-green-600 transition-colors duration-200">Submit</button>
        </form>
    </div>
  )
}
export default TestPage