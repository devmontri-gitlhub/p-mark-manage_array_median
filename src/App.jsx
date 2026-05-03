/////////////////////////////////////////////////////////////
/* Import From Modules*/ 
import {BrowserRouter, Routes, Route, Router} from 'react-router-dom'
/////////////////////////////////////////////////////////////
////////////////////////////////////////////////////////////
/* Import From SRC*/ 
import './index.css'
import Layout from './assets/components/Layout'
import MentorPage from './assets/pages/MentorPage'
import JsPage from './assets/pages/JsPage'
import PythonPage from './assets/pages/PythonPage'
/////////////////////////////////////////////////////////////
////////////////////////////////////////////////////////////

function App() {
  return (
  <BrowserRouter>
  <Routes>
      <Route path="/" element={<Layout />}>
          <Route index element={<MentorPage />} />
          <Route path="js-app" element={<JsPage />} />
          <Route path="python-app" element={<PythonPage />} />
      </Route>
  </Routes>
  </BrowserRouter>
 );
}

export default App
