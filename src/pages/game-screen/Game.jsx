import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../../services/supabase";

/* const WORDS = [
    'react', 'componete', 'estado', 'coisa', 
    'vegetal', 'estranho', 'japones', 'jarro',
    'avestruz', 'cavalo', 'rinoceronte'
]; */

function Game() {
    const [words, setWords] = useState([]);
    const [loading, setLoading] = useState(true);
    const [indice, setIndice] = useState(0);
    const [input, setInput] = useState('');
    const [tempo, setTempo] = useState(0);
    const [rodando, setRodando] = useState(false);
    const intervalRef = useRef(null);
    const navigate = useNavigate();


    useEffect(() => {
        async function searchWords() {
            const promises = Array.from({ length: 10 }).map(() =>
                fetch('https://corsproxy.io/?http://papalavras-server.herokuapp.com/words/random/')
                    .then(r => r.json())
                    .then(data => data.word.toLowerCase())
            );

            const palavras = await Promise.all(promises);
            setWords(palavras);
            setLoading(false);
        }
        searchWords();
    }, []);

    useEffect(() => {
        if (rodando) {
            intervalRef.current = setInterval(() => {
                setTempo(t => t + 1);
            }, 1000);
        }
        return () => clearInterval(intervalRef.current);
    }, [rodando]);

    async function salvarResultado(tempoFinal) {
        const {data: { user } } = await supabase.auth.getUser();

        await supabase.from('resultados').insert({
            usuario_id: user.id,
            nome_usuario: user.email.split('@')[0],
            tempo_segundos: tempoFinal,
        });

        await supabase.rpc('increment', { row_id: user.id });
        
        const { data:perfil  } = await supabase 
            .from('perfis')
            .select('melhor_tempo')
            .eq('id', user.id)
            .single();

        if (!perfil.melhor_tempo || tempoFinal < perfil.melhor_tempo) {
            await supabase.from('perfis')
                .update({ melhor_tempo: tempoFinal})
                .eq('id', user.id);
        }
    }

    function handleChange(e) {
        const valor =  e.target.value;

        if (!rodando) setRodando(true);

        if (valor === words[indice]) {
            const proximoIndice = indice + 1;

            if (proximoIndice === words.length) {
                clearInterval(intervalRef.current);
                setRodando(false);
                salvarResultado(tempo + 1).then(() => navigate('/menu'));
            } else {
                setIndice(proximoIndice);
                setInput('');
            }
        } else {
            setInput(valor);
        }
    }


    if (loading) return <p>Carregando...</p>;


    return (
        <div>
            <p>Tempo: {tempo}s</p>
            <p>Palavra {indice + 1} de {words.length}</p>
            <h2>{words[indice]}</h2>
            <input
                value={input}
                onChange={handleChange}
                autoFocus
                />
        </div>
    );
}

export default Game;