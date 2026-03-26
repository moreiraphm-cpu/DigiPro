import { useNavigate } from "react-router-dom";
import { supabase } from "../../services/supabase";
import { useEffect, useState } from "react";

function Menu() {
    const [perfil, setPerfil] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        async function loadPerfil() {
            const {data: { user } } = await supabase.auth.getUser();
            const { data } = await supabase
                .from('perfis')
                .select('*')
                .eq('id', user.id)
                .single();
            setPerfil(data);
        }
        loadPerfil();
    }, []);

    async function logout() {
        await supabase.auth.signOut();
        navigate('/');
    }

    return (
        <div>
            <h1>DigiPro</h1>
            {perfil && <p>Olá, {perfil.nome}!</p>}
            {perfil && <p>Partidas jogadas: {perfil.partidas_jogadas}</p>}
            {perfil && <p>Melhor tempo: {perfil.melhor_tempo}s</p>}
            <button onClick={() => navigate('/game')}>Jogar</button>
            <button onClick={() => navigate('/ranking')}>Ranking</button>
            <button onClick={logout}>Sair</button>
        </div>
    );
}

export default Menu;