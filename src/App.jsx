import React, { useState } from 'react';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);
  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [analysisQuery, setAnalysisQuery] = useState('');
  const [analysisResponse, setAnalysisResponse] = useState('');
  const [newsComments, setNewsComments] = useState({
    1: [],
    2: [],
    3: []
  });
  const [newComment, setNewComment] = useState({ 1: '', 2: '', 3: '' });

  // Simulated data
  const recentResults = [
    { id: 1, home: 'Real Madrid', away: 'Barcelona', score: '2-1', stadium: 'Santiago Bernabéu' },
    { id: 2, home: 'Atlético Madrid', away: 'Sevilla', score: '1-0', stadium: 'Wanda Metropolitano' }
  ];

  const featuredNews = [
    { id: 1, title: 'Real Madrid gana la Champions League', description: 'El equipo blanco se corona campeón tras una temporada impresionante.' },
    { id: 2, title: 'Nuevo fichaje en Barcelona', description: 'El club catalán anuncia la llegada de una estrella internacional.' },
    { id: 3, title: 'Análisis del derby madrileño', description: 'Un partido lleno de emociones y jugadas destacadas.' }
  ];

  const handleAuth = (e) => {
    e.preventDefault();
    if (email && password) {
      setUser({ email });
      setIsAuthenticated(true);
      setEmail('');
      setPassword('');
    }
  };

  const handleAnalysis = () => {
    if (analysisQuery.trim()) {
      setAnalysisResponse('El equipo mostró gran dominio en ataque, con jugadas rápidas y precisión en los pases.');
      setAnalysisQuery('');
    }
  };

  const addComment = (newsId) => {
    if (newComment[newsId].trim()) {
      setNewsComments(prev => ({
        ...prev,
        [newsId]: [...prev[newsId], newComment[newsId]]
      }));
      setNewComment(prev => ({ ...prev, [newsId]: '' }));
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="bg-gray-800 p-8 rounded-lg shadow-lg w-full max-w-md">
          <h1 className="text-2xl font-bold text-center text-white mb-6">⚽ GOLAZO - PORTAL DE INGRESO</h1>
          <form onSubmit={handleAuth}>
            <div className="mb-4">
              <label className="block text-gray-300 mb-2">Correo</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full p-2 bg-gray-700 text-white rounded"
                required
              />
            </div>
            <div className="mb-6">
              <label className="block text-gray-300 mb-2">Contraseña</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full p-2 bg-gray-700 text-white rounded"
                required
              />
            </div>
            <button
              type="submit"
              className="w-full bg-green-600 hover:bg-green-700 text-white p-2 rounded mb-4"
            >
              {isRegister ? 'Crear cuenta' : 'Iniciar sesión'}
            </button>
          </form>
          <p className="text-center text-gray-400">
            {isRegister ? '¿Ya tienes cuenta?' : '¿No tienes cuenta?'}{' '}
            <button
              onClick={() => setIsRegister(!isRegister)}
              className="text-green-400 hover:underline"
            >
              {isRegister ? 'Inicia sesión aquí' : 'Regístrate aquí'}
            </button>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Header */}
      <header className="bg-[#161b22] p-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-[#00c769]">⚽ GOLAZO - PORTAL SPA</h1>
            <p className="text-sm">Noticias, resultados y análisis de fútbol</p>
          </div>
          <div className="text-right">
            <p className="text-sm">Usuario: {user.email}</p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto p-4 grid lg:grid-cols-3 gap-6">
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Recent Results */}
          <section>
            <h2 className="text-xl font-bold mb-4">Resultados Recientes</h2>
            <div className="space-y-4">
              {recentResults.map(result => (
                <div key={result.id} className="bg-[#161b22] p-4 rounded-lg">
                  <div className="flex justify-between items-center">
                    <span>{result.home} vs {result.away}</span>
                    <span className="font-bold">{result.score}</span>
                  </div>
                  <p className="text-sm text-gray-400 mt-2">{result.stadium}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Featured News */}
          <section>
            <h2 className="text-xl font-bold mb-4">Noticias Destacadas</h2>
            <div className="space-y-4">
              {featuredNews.map(news => (
                <div key={news.id} className="bg-[#161b22] p-4 rounded-lg">
                  <h3 className="font-bold mb-2">{news.title}</h3>
                  <p className="text-sm mb-4">{news.description}</p>
                  <div className="mb-4">
                    <h4 className="text-sm font-semibold mb-2">Comentarios:</h4>
                    <ul className="text-xs space-y-1">
                      {newsComments[news.id].map((comment, index) => (
                        <li key={index} className="bg-gray-700 p-2 rounded">{comment}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="flex">
                    <input
                      type="text"
                      value={newComment[news.id]}
                      onChange={(e) => setNewComment(prev => ({ ...prev, [news.id]: e.target.value }))}
                      placeholder="Añadir comentario..."
                      className="flex-grow p-2 bg-gray-700 text-white rounded-l"
                    />
                    <button
                      onClick={() => addComment(news.id)}
                      className="bg-[#00c769] hover:bg-green-700 text-white px-4 rounded-r"
                    >
                      Enviar
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Intelligent Analysis */}
          <section className="bg-[#161b22] p-4 rounded-lg">
            <h2 className="text-xl font-bold mb-4">Análisis Inteligente</h2>
            <input
              type="text"
              value={analysisQuery}
              onChange={(e) => setAnalysisQuery(e.target.value)}
              placeholder="Ingresa tu consulta..."
              className="w-full p-2 bg-gray-700 text-white rounded mb-2"
            />
            <button
              onClick={handleAnalysis}
              className="w-full bg-[#00c769] hover:bg-green-700 text-white p-2 rounded"
            >
              Consultar
            </button>
            {analysisResponse && (
              <p className="mt-4 text-sm">{analysisResponse}</p>
            )}
          </section>

          {/* Stadium Weather */}
          <section className="bg-[#161b22] p-4 rounded-lg">
            <h2 className="text-xl font-bold mb-4">Clima del Estadio</h2>
            <div className="text-center">
              <span className="text-4xl">🌤️</span>
              <p className="mt-2">22°C</p>
            </div>
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-[#161b22] p-4 mt-8">
        <div className="max-w-7xl mx-auto text-center">
          <p>&copy; {new Date().getFullYear()} GOLAZO Portal</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
