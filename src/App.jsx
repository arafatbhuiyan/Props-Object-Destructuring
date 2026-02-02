import React from 'react';
import Actor from './Actor';

const App = () => {

  const name = ["Arafat", "Rafi", "Tarak", "Sojib"]

  return (
    <div>
     {
      name.map(actor => <Actor actor={actor}></Actor>)
     }
    </div>
  );
};

export default App;
