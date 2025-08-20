import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import ReactDOM from 'react-dom/client';
import './index.css'
import App from './App.jsx'
import { GoogleOAuthProvider } from '@react-oauth/google';




const clientId = '444987017405-e2g0mh4nfr1m347qcvu6j4spqml31fgc.apps.googleusercontent.com';

createRoot(document.getElementById('root')).render(


    
  <GoogleOAuthProvider clientId={clientId}>
  <App />
</GoogleOAuthProvider>
)
