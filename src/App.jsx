import ProductList from "./Component/Gate";
import Login from "./Component/Login";
import { useState } from "react";
import Profile from "./Component/Profile";
import { LoginContext } from "./Context/LoginContext";
import {LanguageContext} from './Context/LanguageContext'
import LanguageSwitcher from "./Component/LanguageSwitcher";
import Greeting from "./Component/Greeting";

function App() {
  // const [showProfile, setShowProfile] = useState(false);
  // const [username, setUsername] = useState("");

   const [language,setLanguage] = useState('en')

   const toggleLanguage = () => {
    setLanguage((prev) => (prev === 'en' ? 'fr' : 'en'));
   }

  return (
    <>
      {/* <ProductList/> */}

      {/* <LoginContext.Provider value={{username, setUsername ,setShowProfile}}>
    {showProfile ? <Profile/> : <Login/>}
    </LoginContext.Provider> */}

    <LanguageContext.Provider value={{language,toggleLanguage}}>
      <LanguageSwitcher/>
      <Greeting/>
    </LanguageContext.Provider>
    </>
  );
}

export default App;
