import { ArrowRight, BadgeCheck, GraduationCap, Briefcase, Sparkles } from 'lucide-react';
import SkillPill from './SkillPill';

function CandidateCard({ candidate, onClick }) {
  return (
    <article className="candidate-card" onClick={onClick}>
      <div className="candidate-card__head">
        <div>
          <h4>{candidate.name}</h4>
          <p>{candidate.id}</p>
        </div>
        <div className="score-badge">{candidate.match}%</div>
      </div>
      <div className="meta-row">
        <span><Briefcase size={14} /> {candidate.experience}</span>
        <span><GraduationCap size={14} /> {candidate.education}</span>
      </div>
      <div className="skill-row">
        {candidate.skills.slice(0, 3).map(skill => (
          <SkillPill key={skill} label={skill} tone="soft" />
        ))}
      </div>
      <div className="candidate-card__footer">
        <div>
          <p className="small-label">AI Confidence</p>
          <strong>{candidate.aiConfidence}%</strong>
        </div>
        <div>
          <p className="small-label">Interview Ready</p>
          <strong>{candidate.interviewReady ? 'Yes' : 'Review'}</strong>
        </div>
        <button className="text-btn">
          View <ArrowRight size={14} />
        </button>
      </div>
    </article>
  );
}

export default CandidateCard;
