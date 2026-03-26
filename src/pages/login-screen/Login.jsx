import { useState } from 'react';
import { supabase } from '../../services/supabase';
import { useNavigate } from 'react-router-dom';
import  './Login.css';
import backgroundImage from '../../assets/login.png';

function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    async function SignIn(params) {
        const { error } = await supabase.auth.signInWithPassword({ email, password: password});
        if (error) {
            setError('Email ou senha incorretos.');
            return;
        }
        navigate('/menu');
    }

    async function SignUp(params) {
        const { data, error } = await supabase.auth.signUp({ email, password: password });
        if (error) {
            setError('Erro ao cadastrar. Tente outro email.');
            return;
        }
        await supabase.from('perfis').insert({
            id: data.user.id,
            nome: email.split('@')[0],
        });
        navigate('/menu');
    }

    return (
        <div className='container'>
            <img src={backgroundImage} alt="background-img" className='background-image' />
            <div className='login-container'>
                <h1>DigiPro</h1>
                <div className="input-container">
                    <input
                        type="email"
                        placeholder='Email'
                        value={email}
                        onChange = {(e) => setEmail(e.target.value)}
                    /> 
                    <input
                        type='password'
                        placeholder='Senha'
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                </div>    
                {error && <p>{error}</p>}

                <button className='entry' onClick={SignIn}>Entrar</button>
                <button className='signup' onClick={SignUp}>Cadastrar</button>
            </div>
        </div>
    );
}

export default Login;