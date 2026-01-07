import { useRef, useState } from 'react'
import Form from '../../components/ui/Form'
import Input from '../../components/ui/Input'
import { useAppDispatch, useAppSelector } from '../../app/rootReducer'
import { login } from '../../app/user/userApi'
import { useLocation, useNavigate } from 'react-router'

type Data = {email: string, password: string}

const LoginPage = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const dispatch = useAppDispatch();
    const {loading} = useAppSelector(state => state.auth)
    const timeoutRef = useRef<number | null>(null);
    const [errorMsg, setErrorMsg] = useState<string | null>(null)
    
    const fromLocation = location.state?.from?.pathname || "/";

    console.log(location.state?.from?.pathname)

    const loginHandle = (data: unknown) => {

        if(timeoutRef.current){
            clearTimeout(timeoutRef.current)
        }

        if(!data || typeof data !== 'object' || data == null) return;

        const typedData = data as Data; 
    
        const emptyFields = Object.entries(typedData).filter(([, value]) => !value.trim());
        if (emptyFields.length === 0) {
            dispatch(login(typedData)).unwrap()
            .then(res => {
                navigate(fromLocation, {replace: true})
                return res
            })
            return;
        };

        if (emptyFields.length === 2) {
            setErrorMsg("Email and password required");
        } else {
            setErrorMsg(`Enter ${emptyFields[0]}`);
        }

        timeoutRef.current = setTimeout(() => {
            setErrorMsg(null);
        }, 2000);
    }


    return (
        <div className='flex justify-center items-center' >
            
           <Form onSave={loginHandle} className='w-[300px] bg-white p-4 mt-10' style={{boxShadow:'0 2px 10px -3px #ccc'}}>
                <h2 className='text-[1.2rem] font-medium mb-2 text-center'>Sign in </h2>
                {errorMsg && <p className='text-center text-red-800 text-[0.6rem] font-normal bg-red-200 rounded-sm p-1 py-1.5 mb-2'>{errorMsg}</p>}
                <Input name='email' placeholder='Enter Id' label='Email' id='email' />
                <Input name='password' type='password' placeholder='Password' label='Password' id='password' />
                <button disabled={loading} className='flex items-center justify-center w-full px-6 py-2 bg-(--primary-clr) mt-2 text-white text-center rounded-sm cursor-pointer text-[14px] font-medium hover:bg-(--primary-clr-hover)'>
                    {
                        loading ?
                        <span className='loader' style={{width:'18px', height:'18px', borderWidth:'3px'}}></span>
                        :
                        <span>Sign in</span>
                    }
                </button>
                <div className='relative my-4 z-10 text-center'>
                    <span className='bg-white text-xs text-[#555] px-1' style={{lineHeight:1}}>New to Shoppycart?</span>
                    <span className='absolute top-3.5 left-0 w-full bg-[#ccc] z-[-1]' style={{height:'1px'}}></span>
                </div>
                <button className='w-full px-6 py-2 bg-gray-200 mt-2 text-black rounded-sm cursor-pointer text-[14px] font-medium hover:bg-gray-300 transition-all ease-out duration-300'>Create an account</button>
           </Form>
        </div>
    )
}

export default LoginPage
