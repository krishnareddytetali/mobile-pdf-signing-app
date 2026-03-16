import { useState } from "react";
import PdfUpload from "./components/PdfUpload";
import PdfViewer from "./components/PdfViewer";
import { signPdf } from "./services/mockServer";
import "./App.css";

function App() {
  const [signedPdf, setSignedPdf] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  const handleUpload = async (file: File) => {
    setLoading(true);

    const signedFile = await signPdf(file);

    setSignedPdf(signedFile);
    setLoading(false);
  };

  return (
    <div className="app-container">

      <div className="card">

        <h2 className="title">📄 Mobile PDF Signing App</h2>

        <PdfUpload onUpload={handleUpload} />

        {loading && <p className="loading">Signing document...</p>}

        <PdfViewer file={signedPdf} />

      </div>

    </div>
  );
}

export default App;