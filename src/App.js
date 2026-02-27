import logo from './logo.svg';
import './App.css';
import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Card } from 'react-bootstrap';

import Name from './Name';
import Price from './Price';
import Description from './Description';
import Image from './Image';

const firstName = "Mohamet"; // Écrivez votre prénom ici

function App() {
  return (
    <div className="container mt-5">
      <Card style={{ width: '18rem' }}>
        <Card.Body>
          <Image />
          <Name />
          <Price />
          <Description />
        </Card.Body>
      </Card>

      <div className="mt-3">
        <h3>{firstName ? `Hello, ${firstName}!` : "Hello, there!"}</h3>
        {firstName && <img src="https://via.placeholder.com/50" alt="avatar" />}
      </div>
    </div>
  );
}

export default App;
