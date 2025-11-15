import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import Layout from './components/Layout';
import Home from './pages/Home';
import ExerciseList from './pages/ExerciseList';
import SessionList from './pages/SessionList';

function App() {
    return (
        <BrowserRouter>
            <Navigation />
            <Layout>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/exercises" element={<ExerciseList />} />
                    <Route path="/sessions" element={<SessionList />} />
                </Routes>
            </Layout>
        </BrowserRouter>
    );
}

export default App;