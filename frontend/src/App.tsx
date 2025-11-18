import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import Layout from './components/Layout';
import Home from './pages/Home';
import ExerciseList from './pages/ExerciseList';
import SessionList from './pages/SessionList';
import Progression from "./pages/Progression.tsx";

function App() {
    return (
        <BrowserRouter>
            <Navigation />
            <Layout>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/exercises" element={<ExerciseList />} />
                    <Route path="/sessions" element={<SessionList />} />
                    <Route path="/progression" element={<Progression />} />
                </Routes>
            </Layout>
        </BrowserRouter>
    );
}

export default App;