import { useEffect } from "react";

function App() {
  useEffect(() => {
    // Redireciona para o site estático compilado
    window.location.href = "/index.html";
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-500 to-purple-600">
      <div className="text-white text-2xl font-bold">
        Carregando Benja faz 10...
      </div>
    </div>
  );
}

export default App;

