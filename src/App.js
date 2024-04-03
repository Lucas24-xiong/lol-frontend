// import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import Header from './components/Header';
import Home from './components/Home'
import AppRoutes from './router/AppRoutes.js';
import { BrowserRouter as Router } from 'react-router-dom';

function App() {
  return (
    
    <div id="App">
      
      
      
      {/* <Home /> */}
      <Router>
      <Header/>
        <AppRoutes />
      
      </Router>
    </div>
    
  );
}

export default App;

