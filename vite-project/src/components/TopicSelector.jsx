function TopicSelector({ setSelectedTopic }) {

    const loadTopic = (topicId) => {
      fetch(`/data/topics/${topicId}.json`)
        .then(res => res.json())
        .then(data => setSelectedTopic(data));
    };
  
    return (
      <div>
        <button onClick={() => loadTopic("react-useState")}>
          useState
        </button>
  
        <button onClick={() => loadTopic("react-useEffect")}>
          useEffect
        </button>
      </div>
    );
  }
  
  export default TopicSelector;
  