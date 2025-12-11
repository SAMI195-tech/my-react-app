import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import Textform from './components/Textform'
import About from './components/about'
import Alert from './components/Alert'
import { Routes, Route } from 'react-router-dom'

function App() {
  const [mode, setMode] = useState('light');
  const [name, setName] = useState('Enable Dark Mode');
  const [red, setRed] = useState('Enable Red Mode');
  const [blue, setBlue] = useState('Enable Blue Mode');
  const [yellow, setYellow] = useState('Enable Yellow Mode');
  const [alert, setAlert] = useState(null);
  
  const showAlert = (message, type) => {
    setAlert ({
      msg: message,
      type: type
    })
    setTimeout(() => {
      setAlert(null)
    }, 1500);
  }
   
  const toggledark = (event) => {
    if(event.target.checked) {setName('Dark Mode Enabled');
    showAlert('Dark mode has been enabled', 'success');
    document.body.style.backgroundColor = 'black';
    setMode('dark')}
    else{
      setName('Enable Dark Mode')
      setMode('light')
      document.body.style.backgroundColor = 'white';
      showAlert('Light mode has been enabled', 'success');
    }
  }
  const togglered = (event) => {
    if(event.target.checked) {setRed('Red Mode Enabled');
    showAlert('Red mode has been enabled', 'success');
    document.body.style.backgroundColor = '#c90c0c';}
    else{
      setRed('Enable Red Mode')
      setMode('light')
      document.body.style.backgroundColor = 'white';
      showAlert('Light mode has been enabled', 'success');
    }
  }
  const toggleblue = (event) => {
    if(event.target.checked) {setBlue('Blue Mode Enabled');
    showAlert('Red mode has been enabled', 'success');
    document.body.style.backgroundColor = '#1100f9ff';}
    else{
         setRed('Enable Red Mode')
      setMode('light')
      document.body.style.backgroundColor = 'white';
      showAlert('Light mode has been enabled', 'success');
    }
  }
  const toggleyellow = (event) => {
    if(event.target.checked) {setYellow('Yellow Mode Enabled');
    showAlert('Red mode has been enabled', 'success');
    document.body.style.backgroundColor = '#f2ff00ff'}
      else{
         setRed('Enable Red Mode')
      setMode('light')
      document.body.style.backgroundColor = 'white';
      showAlert('Light mode has been enabled', 'success');
    }  
  }
  return(
  <><Navbar title="TextUtils" about="about textutils" name={name} red={red} blue={blue} yellow={yellow} mode={mode} toggledark={toggledark} togglered={togglered} toggleblue={toggleblue} toggleyellow={toggleyellow}/>
  <Alert alert={alert}/>
  <Routes>
    <Route path='/' element={<Textform  showAlert={showAlert} heading = "Enter the text to analyze below" mode={mode}/>} />
    <Route path='/about' element={ <div className="container my-3">
    <About/>
  </div> } />
   
  </Routes>
  </>
  );
}

export default App



