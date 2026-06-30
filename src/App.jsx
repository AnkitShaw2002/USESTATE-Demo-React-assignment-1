import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import CountApp from './Counter Application/CountApp'
import ToggleDarkMode from './Toggle Dark Mode/ToggleDarkMode'
import ShowHidePassword from './Show or Hide Password/ShowHidePassword'
import CharacterCounter from './Character Counter/CharacterCounter'
import TodoList from './Todo List/TodoList'
import ShoppingCartQuantity from './Shopping Cart Quantity/ShoppingCartQuantity'
import FormInputHandling from './Form Input Handling/FormInputHandling'
import FAQAccordion from './FAQ Accordion/FAQAccordion'
import LikeButtonSystem from './Like Button System/LikeButtonSystem'
import MultiStepForm from './Multi-Step Form/MultiStepForm'

function App() {
 const [currentIdx, setCurrentIdx] = useState(() => {
    const savedIdx = localStorage.getItem('activeTaskIdx');
    return savedIdx !== null ? parseInt(savedIdx, 10) : 0;
  });
  
  // State initialization
  const [metaData, setMetaData] = useState({ qNumber: "", title: "", description: "" });

  const taskComponents = [CountApp,ToggleDarkMode,ShowHidePassword,CharacterCounter,TodoList,ShoppingCartQuantity,FormInputHandling,FAQAccordion,LikeButtonSystem,MultiStepForm];
  const ActiveComponent = taskComponents[currentIdx];

// 2. Navigation handlers that update state AND save to localStorage
  const handlePrev = () => {
    if (currentIdx > 0) {
      const nextIdx = currentIdx - 1;
      setCurrentIdx(nextIdx);
      localStorage.setItem('activeTaskIdx', nextIdx);
      
      // // Reset global dark mode background styles when navigating
      // document.body.style.backgroundColor = '#ffffff';
      // document.body.style.color = '#333333';
    }
  };

  const handleNext = () => {
    if (currentIdx < taskComponents.length - 1) {
      const nextIdx = currentIdx + 1;
      setCurrentIdx(nextIdx);
      localStorage.setItem('activeTaskIdx', nextIdx);

      // // Reset global dark mode background styles when navigating
      // document.body.style.backgroundColor = '#ffffff';
      // document.body.style.color = '#333333';
    }
  };

  return (
    <>

     <div style={{ padding: "20px", maxWidth: "600px", margin: "0 auto", fontFamily: "sans-serif" }}>
        
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: "2px solid #eee", paddingBottom: "15px" }}>
          <button disabled={currentIdx === 0} onClick={handlePrev}>⬅️ Prev</button>

          <div style={{ textAlign: "center", flex: 1 }}>
            <h2 style={{ color: "#666" }}>Question {metaData.qNumber}: {metaData.title}</h2>
            <p style={{ margin: 0, fontSize: "14px" }}>{metaData.description}</p>
          </div>

          <button disabled={currentIdx === taskComponents.length - 1} onClick={handleNext}>Next ➡️</button>
        </div>

        <div style={{ marginTop: "30px", padding: "20px", border: "1px dashed #aaa", borderRadius: "8px" }}>
          {/* Pass both the setter function AND the current state object down */}
          <ActiveComponent setMetaData={setMetaData} currentMetaData={metaData} />
        </div>

      </div>

    </>
  )
}

export default App
