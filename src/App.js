// import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './components/Home'
import AppRoutes from './router/AppRoutes.js';
import { BrowserRouter as Router } from 'react-router-dom';
import BackButton from './components/PublicPage/BackButton';

function App() {
    return (
        <div id="App">
            <Router>
                <Header />
                <BackButton />
                <AppRoutes />
                <Footer />
            </Router>
        </div>
    );
}

export default App;

