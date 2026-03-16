import React from "react";

interface Props {
  file: File | null;
}

const PdfViewer: React.FC<Props> = ({ file }) => {

  if (!file) return null;

  const fileUrl = URL.createObjectURL(file);

  return (
    <div style={{ marginTop: "20px" }}>
      <iframe
        src={fileUrl}
        width="100%"
        height="600px"
        title="PDF Viewer"
      ></iframe>
    </div>
  );
};

export default PdfViewer;