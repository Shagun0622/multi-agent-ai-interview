import { FiX } from "react-icons/fi";
import { motion } from "motion/react"
import { FcGoogle } from "react-icons/fc";
import { signInWithPopup } from 'firebase/auth';
import { auth, provider } from '../utils/firebase';
import api from '../utils/axios';
function LoginModel({ onClose ,setUser}) {

    const handleGoogleAuth = async () => {
        try {
            const result = await signInWithPopup(auth , provider)
            const token = await result.user.getIdToken()

            const response = await api.post("/api/auth/login" , {token})
          
            setUser(response?.data?.user)
            onClose()
        } catch (error) {
            console.log(error)
        }
    }


    return (
        <div className='fixed inset-0 z-50 flex items-center justify-center bg-black/35 backdrop-blur-sm px-4'>
            <div className='relative w-full max-w-sm
        bg-white
        border border-black/10
        rounded-2xl
        overflow-hidden
        shadow-[0_24px_80px_rgba(0,0,0,0.2)]'>

                <div className='relative p-7'>
                    <button
                        onClick={onClose}
                        aria-label="Close sign in"
                        className='absolute top-4 right-4 rounded-md p-1
              text-black/45 hover:bg-black/5 hover:text-black
              transition-colors'><FiX size={16} /></button>

                    <h2 className='text-lg font-semibold text-center mb-2 text-slate-950'>
                        Sign In to {" "}
                        <span className='font-bold text-lg tracking-tight text-black'>FresherAI</span>
                    </h2>
                    <p className='text-slate-500 text-center text-sm'>
                        Continue your AI interview journey
                    </p>

                    <div className='mt-7'>
                        <motion.button
                        onClick={handleGoogleAuth}
                            whileHover={{ scale: 1.04 }}
                            whileTap={{ scale: 0.97 }}
                            className='w-full flex items-center justify-center gap-3 py-3 rounded-lg border border-slate-300 bg-white hover:border-slate-500 hover:bg-slate-50 transition-all'
                        >
                            <FcGoogle className="grayscale" size={18}/>
                            <span className='text-slate-800 font-medium text-sm'>
                                Continue with Google
                            </span>


                        </motion.button>
                    </div>
                </div>

                <div className='border-t border-slate-200 bg-slate-50 p-4 text-center'>
                <p className='text-slate-500 text-xs'>
                Secure authentication powered by Firebase
                </p>
                </div>




            </div>

        </div>
    )
}

export default LoginModel
