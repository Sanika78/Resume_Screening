import UploadZone from '../components/UploadZone';

function UploadPage({ uploadedFiles, setUploadedFiles, isUploading, setIsUploading }) {
  return (
    <div className="page-shell">
      <div className="hero-card">
        <div className="hero-card__header">
          <div>
            <p className="eyebrow">Resume Intake</p>
            <h2>Upload and organize applicants</h2>
          </div>
        </div>
        <UploadZone uploadedFiles={uploadedFiles} setUploadedFiles={setUploadedFiles} isUploading={isUploading} setIsUploading={setIsUploading} />
      </div>
    </div>
  );
}

export default UploadPage;
