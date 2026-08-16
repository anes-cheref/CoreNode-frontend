import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';

function App() {
  return (
    <Router>
      <nav className="flex justify-center gap-4 p-4 bg-gray-100 mb-6">
        <Link to="/" className="text-blue-600 hover:underline">
          Dashboard
        </Link>
        <Link to="/login" className="text-blue-600 hover:underline">
          Login
        </Link>
      </nav>

      <Routes>
        {/* Route / -> Dashboard avec le test visuel Tailwind */}
        <Route 
          path="/" 
          element={
            <h1 className="text-red-500 text-center text-3xl font-bold mt-10">
              Dashboard CoreNode
            </h1>
          } 
        />
        {/* Route /login -> Page de connexion */}
        <Route 
          path="/login" 
          element={
            <div className="text-center mt-10 text-xl font-medium">
              Page de connexion
            </div>
          } 
        />
      </Routes>
    </Router>
  );
}

export default App;