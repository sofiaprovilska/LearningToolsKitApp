import ReactMarkdown from "react-markdown";
import './LearningContent.css';

export default function LearningContent({ learningContent }) {
  if (!learningContent) return <p>Loading content...</p>;

  return (
    <div className="learning-content-container">
      <ReactMarkdown>{learningContent.markdown}</ReactMarkdown>

      <h3>Najważniejsze punkty:</h3>
      <ul>
        {learningContent.keyPoints.map((point, idx) => (
          <li key={idx}>{point}</li>
        ))}
      </ul>
    </div>
  );
}
