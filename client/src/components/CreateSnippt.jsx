import React from 'react'

const CreateSnippt = () => {
    return (
        <div className='mt-4 p-4 border border-gray-300 rounded w-1/2 mx-auto'>
            <form className='flex flex-col gap-4'>
                <input className='border border-gray-300 rounded p-2' type="text" placeholder="Title" />
                <textarea className='border border-gray-300 rounded p-2' placeholder="Description"></textarea>
                <button className='bg-blue-500 text-white px-4 py-2 rounded' type="submit">Create Snippet</button>
            </form>
        </div>
    )
}

export default CreateSnippt 