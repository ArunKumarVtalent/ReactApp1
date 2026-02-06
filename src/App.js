import logo from './Images/logo.svg';
import './App.css';
import '../node_modules/bootstrap/dist/css/bootstrap.css';

function App() {
  var divStyle = { 
      textAlign: 'center', 
      marginTop: '50px', 
      color: 'lightblue', 
      backgroundColor: 'lightgray',
      padding: '20px', borderRadius: '10px' 
    }

  return (
    <div style={divStyle}>
      <h1 className='h1Style'>Hello World...!</h1>
      <h2 className='h2Style'>Welcome to ReactJS Application</h2>
      <div>
        <input type='button' className='btn btn-primary' value='Click Me!' />
      </div>
      <div>
        <img src={logo} className="App-logo" alt="logo" />
      </div>
    </div>
  );
}

export default App;
