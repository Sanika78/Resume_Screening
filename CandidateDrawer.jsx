import { X, Download, MessageSquareQuote } from 'lucide-react';
import ProgressBar from './ProgressBar';
import StampGauge from './StampGauge';
import SkillPill from './SkillPill';

function CandidateDrawer({ candidate, open, onClose, onGenerateQuestions }) {
  if (!open || !candidate) return null;

  return (
    <div className="drawer-backdrop" onClick={onClose}>
      <aside className="drawer-panel" onClick={e => e.stopPropagation()}>
        <div className="drawer-panel__head">
          <div>
            <p className="eyebrow">Resume Summary</p>
            <h3>{candidate.name}</h3>
          </div>
          <button className="icon-btn" onClick={onClose}><X size={18} /></button>
        </div>

        <div className="drawer-grid">
          <div className="drawer-card">
            <p className="small-label">Summary</p>
            <p>{candidate.summary}</p>
            <div className="meta-row">
              <span>{candidate.education}</span>
              <span>{candidate.experience}</span>
            </div>
          </div>
          <StampGauge value={candidate.match} />
        </div>

        <div className="drawer-card">
          <div className="section-header">
            <h4 className="section-title">Strengths</h4>
            <button className="ghost-btn small" onClick={() => onGenerateQuestions(candidate)}>Generate Questions <MessageSquareQuote size={14} /></button>
          </div>
          <div className="skill-row">
            {candidate.strengths?.map(item => <SkillPill key={item} label={item} tone="accent" />)}
          </div>
        </div>

        <div className="drawer-card">
          <h4 className="section-title">Weaknesses</h4>
          <ul>
            {candidate.weaknesses?.map(item => <li key={item}>{item}</li>)}
          </ul>
        </div>

        <div className="drawer-card">
          <h4 className="section-title">Skill Match</h4>
          <ProgressBar value={candidate.match} label="Overall Fit" />
          <ProgressBar value={candidate.aiConfidence} label="AI Confidence" />
          <div className="skill-row">
            {candidate.matchingSkills?.map(skill => <SkillPill key={skill} label={skill} tone="soft" />)}
          </div>
        </div>

        <div className="drawer-card">
          <h4 className="section-title">Missing Skills</h4>
          <div className="skill-row">
            {candidate.missingSkills?.map(skill => <SkillPill key={skill} label={skill} tone="accent" />)}
          </div>
        </div>

        <div className="drawer-card">
          <h4 className="section-title">Projects & Education</h4>
          <p><strong>Education:</strong> {candidate.education}</p>
          <p><strong>Experience:</strong> {candidate.experience}</p>
          <p><strong>Projects:</strong> {candidate.projects?.join(', ')}</p>
          <p><strong>Certifications:</strong> {candidate.certifications?.join(', ')}</p>
        </div>

        <div className="drawer-card">
          <h4 className="section-title">Interview Readiness</h4>
          <p>{candidate.interviewReady ? 'Recommended for interview' : 'Needs further review'}</p>
          {candidate.interviewQuestions?.length ? (
            <ul>
              {candidate.interviewQuestions.map(question => <li key={question}>{question}</li>)}
            </ul>
          ) : <p className="muted-text">Generate interview questions for this candidate.</p>}
        </div>

        <div className="drawer-card">
          <h4 className="section-title">Why AI Selected This Candidate</h4>
          <p>{candidate.whySelected || 'Strong alignment with the current job description.'}</p>
        </div>

        <button className="primary-btn full-width">
          <Download size={16} /> Download Resume
        </button>
      </aside>
    </div>
  );
}

export default CandidateDrawer;
