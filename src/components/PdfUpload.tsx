import React from "react";

interface Props {
  onUpload: (file: File) => void;
}

const PdfUpload: React.FC<Props> = ({ onUpload }) => {
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files.length > 0) {
      onUpload(event.target.files[0]);
    }
  };

  return (
    <div className="upload-box">
      <input
        type="file"
        accept="application/pdf"
        onChange={handleChange}
      />
    </div>
  );
};

export default PdfUpload;