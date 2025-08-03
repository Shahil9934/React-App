import { useState } from 'react';
import './App.css';
import Counter from './Counter';
import { UsersHooks } from './UsersHooks';

  function App() {
    const newUserData = UsersHooks()
    console.log(newUserData)
   const [name,setName] = useState("Ashu")
    
   
     const getName = (oldName) => {
      const newName = name === "Ashu" ?  oldName : "Ashu"
      setName(newName)
      return name
    }

  
  return (
    <div className="App">
     <h3>App component</h3>
     <Counter getName={getName} name={name}/>
    </div>
  );
}

export default App;
