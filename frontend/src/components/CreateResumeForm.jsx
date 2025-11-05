import React from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import axiosInstance from '../utils/axiosInstance';
import { API_PATHS } from '../utils/apiPaths';
import { Inputs } from './Inputs';

const CreateResumeForm = () => {

    const [title, setTitle] = useState('');
    const [error, setError] = useState(null)
    const navigate = useNavigate()

    const handleCreateResume = async (e) => {
        e.preventDefault();

        if (!title) {
            setError('Donnez un titre au Cv svp')
            return
        }
        setError('')

        try {
            const response = await axiosInstance.post(API_PATHS.RESUME.CREATE, {
                title,
            })
            if(response.data?._id) {
                navigate(`/resume/${response.data?._id}`)
            }
            
        } catch (error) {
            if (error.response && error.response.data.message) {
                setError(error.response.data.message)
            }
            else {
                setError('Erreur, ressayez encore svp')
            }
            
        }
    }
  return (
    <div className='w-full max-w-md p-8 bg-white rounded-2xl border border-gray-100 shadow-lg'>
        <h3 className='text-2xl font-bold text-gray-900 mb-2'>Creez Un Nouveau Cv</h3>
        <p className='text-gray-600 mb-8'>
            Donne un titre a votre Cv pour commencer. Vous pouvez tout modifier plus tard.
        </p>

        <form onSubmit={handleCreateResume}>
            <Inputs value={title} onChange={({ target }) => setTitle(target.value)}
            label='Donnez un titre' placeholder='e.g. Malick Ndiaye - Developpeur Full-Stack'
            type='text'/>
            {error && <p className='text-red-500 text-sm mb-4'> {error} </p>}

            <button type='submit' className='w-full py-3 bg-gradient-to-r from-rose-500 to-pink-600 text-white font-black
            rounded-2xl hover:scale-105 hover:shadow-xl hover:shadow-rose-200 transition-all'>
                creez votre Cv
            </button>
        </form>
    </div>

  )
  
}

export default CreateResumeForm