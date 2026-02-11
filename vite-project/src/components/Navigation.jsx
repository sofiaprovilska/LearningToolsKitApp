function Navigation({ activeTab, setActiveTab }) {
    return (
        <nav>
        <button onClick={() => setActiveTab("pomodoro")}>
        Pomodoro
        </button>

        <button onClick={() => setActiveTab("flashcards")}>
        Flashcards
        </button>
    </nav>

    );
  }
  
  export default Navigation; 
  