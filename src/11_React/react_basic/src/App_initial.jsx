import './App.css';

function Car(props) {
  return <h2>I am a {props.color} Car!</h2>;
}
function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>
          Hello from React app
        </h1>
      </header>
    </div>
  );
}

export default App;
