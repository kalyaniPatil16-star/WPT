import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import Calculator from './calc';
import Calculator1 from './thesaurus';
import Factorial from './factorial';
import reportWebVitals from './reportWebVitals';
import String from './string'
import ParentComponent from './parent';
import Information from './user';
import UserDetailsForm from './text';
import Counter from './counter';
import Text from './input';
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    {/* <Calculator num1="3" num2="2" />
    <Factorial num1 = "5"/>
    <Calculator1 n1="8" n2="5" n3="1"></Calculator1> */}
     <String/> 
     
     <Information></Information>
     <UserDetailsForm></UserDetailsForm>
     <Counter></Counter>
     <Input></Input>
  </React.StrictMode>
);


reportWebVitals();
