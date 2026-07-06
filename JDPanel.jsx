import { Sparkles } from 'lucide-react';

function JDPanel({ jobDescription }) {
  return (
    <div className="hero-card">
      <div className="hero-card__header">
        <div>
          <p className="eyebrow">Job Description</p>
          <h2>{jobDescription.title}</h2>
        </div>
        <button className="ghost-btn">
          <Sparkles size={16} /> Extract Skills
        </button>
      </div>
      <div className="jd-grid">
        <div>
          <h3 className="section-title">Description</h3>
          <p className="muted-text">{jobDescription.summary}</p>
        </div>
        <div>
          <h3 className="section-title">Required Skills</h3>
          <div className="skill-row">
            {jobDescription.requirements.map(skill => <span key={skill} className="skill-pill soft">{skill}</span>)}
          </div>
        </div>
      </div>
      <label className="textarea-block">
        <span>Paste Job Description</span>
        <textarea defaultValue={jobDescription.summary} />
      </label>
    </div>
  );
}

export default JDPanel;
