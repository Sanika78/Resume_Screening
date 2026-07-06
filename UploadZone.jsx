import { useState } from 'react';
import { FileUp, X, LoaderCircle } from 'lucide-react';

function UploadZone({ uploadedFiles, setUploadedFiles, isUploading, setIsUploading }) {
  const [isDragging, setIsDragging] = useState(false);

  const handleDrop = event => {
    event.preventDefault();
    const newFiles = Array.from(event.dataTransfer.files);
    setIsUploading(true);
    setUploadedFiles(prev => [...prev, ...newFiles]);
    window.setTimeout(() => setIsUploading(false), 700);
    setIsDragging(false);
  };

  const handleInput = event => {
    const newFiles = Array.from(event.target.files || []);
    setIsUploading(true);
    setUploadedFiles(prev => [...prev, ...newFiles]);
    window.setTimeout(() => setIsUploading(false), 700);
  };

  return (
    <div className="upload-shell">
      <label
        className={`upload-zone ${isDragging ? 'dragging' : ''}`}
        onDragOver={event => {
          event.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
      >
        <FileUp size={28} />
        <h3>Drag & Drop Resumes</h3>
        <p>Upload PDFs and DOCX files</p>
        <span className="ghost-btn">Browse Files</span>
        <input type="file" multiple accept=".pdf,.doc,.docx" onChange={handleInput} hidden />
      </label>

      <div className="progress-card">
        {isUploading ? (
          <><LoaderCircle className="spin" size={16} /> Processing uploads...</>
        ) : (
          <span>{uploadedFiles.length} resume(s) ready for screening</span>
        )}
      </div>

      <div className="upload-list">
        {uploadedFiles.length === 0 ? (
          <div className="empty-state">No files uploaded yet.</div>
        ) : (
          uploadedFiles.map(file => (
            <div className="upload-item" key={`${file.name}-${file.size}`}>
              <div>
                <strong>{file.name}</strong>
                <p>{Math.round(file.size / 1024)} KB</p>
              </div>
              <button className="icon-btn" onClick={() => setUploadedFiles(prev => prev.filter(item => item !== file))}>
                <X size={16} />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default UploadZone;
