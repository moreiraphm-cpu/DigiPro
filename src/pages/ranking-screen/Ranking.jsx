import { useEffect, useState } from 'react';
import { supabase } from '../../services/supabase';
import { useNavigate } from 'react-router-dom';

function Ranking() {
    const [ranking, setRanking] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        async function loadRanking() {
            const {data} = await supabase
                .from('perfis')
                .select('nome, melhor_tempo, partidas_jogadas')
                .not('melhor_tempo', 'is', null)
                .order('melhor_tempo',{ ascending: true })
                .limit(10);
            setRanking(data);
            setLoading(false);
        }
        loadRanking();
    }, []);

    return (
        <div>
            <h1>Ranking</h1>
            {loading && <p>Carregando...</p>}
            {!loading && (
                <table>
                    <thead>
                        <tr>
                            <th>#</th>
                            <th>Jogador</th>
                            <th>Melhor tempo</th>
                            <th>Partidas jogadas</th>
                        </tr>
                    </thead>
                    <tbody>
                        {ranking.map((jogador, index) => (
                            <tr key={index}>
                                <td>{index + 1}</td>
                                <td>{jogador.nome}</td>
                                <td>{jogador.melhor_tempo}s</td>
                                <td>{jogador.partidas_jogadas}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
            <button onClick={() => navigate('/menu')}>Voltar</button>
        </div>
    )
}

export default Ranking;