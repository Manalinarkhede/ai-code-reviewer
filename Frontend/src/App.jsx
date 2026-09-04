import { useState , useEffect} from 'react';
import Editor from "@monaco-editor/react";
import axios from 'axios';
import Markdown from 'react-markdown';
import "./App.css";



function App() {
  const [code, setCode] = useState(`function add(a, b) {
  return a + b;
}

const result = add(10, 20);
console.log(result);`)
  
const [loading, setLoading] = useState(false);  
const [review, setReview] = useState('');

  async function review_code() {
  try {
    setLoading(true);
    setReview("");

    const response = await axios.post(
      `${import.meta.env.VITE_BACKEND_URL}/ai/get-review`,
      { code }
    );

    setReview(response.data);
  } catch (error) {
    console.error(error);
    setReview("Failed to get review.");
  } finally {
    setLoading(false);
  }
}
  return (
    <>
    <main>
      <div className="left">
        <div className="code" style={{
    borderRadius: "0.8rem",
    overflow: "hidden",
    
    
  }}>
          <Editor
  height="520px"
  width="100%"
  border
  defaultLanguage="javascript"
  theme="vs-dark"
  value={code}
  onChange={(value) => setCode(value || "")}
  options={{
    minimap: { enabled: false },
    fontSize: 14,
    automaticLayout: true
  }}
/>
        </div>
        <div className="review-btn" onClick={review_code}>Review</div>
      </div>
      <div className="right">
  {loading ? (
    <div className="loading">
      Reviewing your code...
    </div>
  ) : (
    <Markdown>{review}</Markdown>
  )}
</div>
    </main>
    </>
  )
}

export default App
