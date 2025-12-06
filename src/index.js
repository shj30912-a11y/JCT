import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';  // <--- 이 줄이 디자인 파일을 불러오는 열쇠입니다!
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);