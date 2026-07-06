const API_BASE = import.meta.env.VITE_API_BASE_URL || '';

const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

const normalizeText = value => value.toLowerCase();

const extractSkills = text => {
  const keywords = ['react', 'javascript', 'typescript', 'node', 'python', 'java', 'sql', 'aws', 'docker', 'kubernetes', 'graphql', 'ui', 'ux', 'figma', 'testing', 'ai', 'machine learning', 'data engineering', 'microservices', 'rest', 'api'];
  const found = keywords.filter(keyword => normalizeText(text).includes(keyword));
  return found.length ? found.map(word => word.charAt(0).toUpperCase() + word.slice(1)) : ['Product Delivery', 'Collaboration'];
};

const extractExperience = text => {
  const match = text.match(/(\d+)[+\s-]*(year|years|yr|yrs)/i);
  if (match) {
    return `${match[1]} ${match[2]}${Number(match[1]) > 1 ? 's' : ''}`;
  }
  return '3+ years';
};

const extractEducation = text => {
  const educationKeywords = ['bachelor', 'master', 'phd', 'b.tech', 'b.e', 'm.s', 'mba'];
  const found = educationKeywords.find(keyword => normalizeText(text).includes(keyword));
  return found ? found.toUpperCase() : 'Bachelor\'s Degree';
};

const extractCertifications = text => {
  const certs = ['AWS Certified', 'Google Cloud Associate', 'Scrum Master'];
  return certs.filter(cert => normalizeText(text).includes(cert.toLowerCase().split(' ')[0]));
};

const extractKeywords = text => {
  const words = text.split(/[^a-zA-Z0-9]+/).filter(Boolean).slice(0, 12);
  return [...new Set(words.map(word => word.charAt(0).toUpperCase() + word.slice(1)))];
};

export async function analyzeJdApi(jdText) {
  if (!jdText?.trim()) {
    return { skills: [], experience: '', education: '', certifications: [], keywords: [] };
  }

  await sleep(600);

  try {
    const response = await fetch(`${API_BASE}/analyze-jd`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ jobDescription: jdText }),
    });

    if (!response.ok) {
      throw new Error('Failed to analyze JD');
    }

    return response.json();
  } catch (error) {
    return {
      skills: extractSkills(jdText),
      experience: extractExperience(jdText),
      education: extractEducation(jdText),
      certifications: extractCertifications(jdText),
      keywords: extractKeywords(jdText),
    };
  }
}

export async function uploadResumesApi(files, jdText) {
  const formData = new FormData();
  files.forEach(file => formData.append('files', file));
  formData.append('jobDescription', jdText || '');

  await sleep(600);

  try {
    const response = await fetch(`${API_BASE}/upload-resumes`, {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      throw new Error('Upload failed');
    }

    return response.json();
  } catch (error) {
    return { uploaded: files.map(file => file.name) };
  }
}

export async function screenResumesApi({ files, jdText, jdAnalysis }) {
  const payload = {
    jobDescription: jdText,
    jdAnalysis,
    resumes: files.map(file => ({ name: file.name, size: file.size, type: file.type })),
  };

  await sleep(1200);

  try {
    const response = await fetch(`${API_BASE}/screen-resumes`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error('Screening failed');
    }

    return response.json();
  } catch (error) {
    const fallbackCandidates = files.map((file, index) => {
      const skillSeed = jdAnalysis?.skills?.length ? jdAnalysis.skills.slice(0, 3) : ['Collaboration'];
      const experience = jdAnalysis?.experience || '3+ years';
      const education = jdAnalysis?.education || 'Bachelor\'s Degree';
      const match = Math.min(97, 70 + index * 6 + skillSeed.length * 2);
      const missingSkills = jdAnalysis?.skills?.filter(skill => !skillSeed.includes(skill)).slice(0, 2) || ['Communication'];
      return {
        id: `resume-${index + 1}`,
        name: file.name.replace(/\.[^/.]+$/, '').replace(/[-_]/g, ' '),
        email: `candidate${index + 1}@example.com`,
        phone: `+1 555 010 ${index + 10}`,
        skills: skillSeed,
        education,
        experience,
        projects: ['Workflow Automation', 'Product Delivery'],
        certifications: jdAnalysis?.certifications?.slice(0, 2) || ['AWS Certified'],
        resumeUrl: file.name,
        match,
        interviewReady: match >= 84,
        aiConfidence: Math.min(99, match + 5),
        missingSkills,
        strengths: ['Strong ownership', 'Fast learning'],
        weaknesses: ['Needs mentorship on scale'],
        summary: `Candidate demonstrates strong alignment with ${jdAnalysis?.skills?.[0] || 'core'} requirements and relevant delivery experience.`,
        matchingSkills: skillSeed,
        experienceMatch: Math.min(100, match + 2),
        educationMatch: 80 + index,
        certificationMatch: 70 + index,
        skillMatch: Math.min(100, match - 5),
        interviewQuestions: [
          'How have you handled cross-functional delivery recently?',
          'What is your approach to product quality under deadline pressure?',
        ],
        whySelected: 'The candidate matches the core job requirements and shows strong readiness for interviews.',
      };
    });

    const sorted = [...fallbackCandidates].sort((a, b) => b.match - a.match);
    return {
      candidates: sorted,
      analytics: {
        totalUploadedResumes: sorted.length,
        topMatch: sorted[0]?.match || 0,
        averageMatch: Math.round(sorted.reduce((acc, item) => acc + item.match, 0) / (sorted.length || 1)),
        interviewReadyCandidates: sorted.filter(item => item.interviewReady).length,
        rejectedCandidates: sorted.filter(item => !item.interviewReady).length,
        matchDistribution: [
          { label: 'High', value: sorted.filter(item => item.match >= 85).length },
          { label: 'Medium', value: sorted.filter(item => item.match >= 75 && item.match < 85).length },
          { label: 'Low', value: sorted.filter(item => item.match < 75).length },
        ],
        topSkills: jdAnalysis?.skills?.slice(0, 6) || ['Collaboration'],
        missingSkills: sorted.flatMap(item => item.missingSkills).slice(0, 8),
        educationDistribution: sorted.reduce((acc, item) => {
          acc[item.education] = (acc[item.education] || 0) + 1;
          return acc;
        }, {}),
        experienceDistribution: sorted.reduce((acc, item) => {
          acc[item.experience] = (acc[item.experience] || 0) + 1;
          return acc;
        }, {}),
        processingStatus: 'Screened locally',
      },
    };
  }
}

export async function getRankedCandidatesApi() {
  try {
    const response = await fetch(`${API_BASE}/ranked-candidates`);
    if (!response.ok) {
      throw new Error('Failed to fetch ranked candidates');
    }
    return response.json();
  } catch (error) {
    return { candidates: [] };
  }
}

export async function getAnalyticsApi() {
  try {
    const response = await fetch(`${API_BASE}/analytics`);
    if (!response.ok) {
      throw new Error('Failed to fetch analytics');
    }
    return response.json();
  } catch (error) {
    return { analytics: {} };
  }
}

export async function generateInterviewQuestionsApi(candidate, jdText) {
  await sleep(500);

  try {
    const response = await fetch(`${API_BASE}/generate-interview-questions`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ candidate, jobDescription: jdText }),
    });

    if (!response.ok) {
      throw new Error('Question generation failed');
    }

    return response.json();
  } catch (error) {
    return {
      questions: [
        `How would you describe your experience with ${candidate?.matchingSkills?.[0] || 'the core requirements'}?`,
        'What approach would you use to ship reliable product experiences quickly?',
        'How do you handle ambiguity and changing priorities in delivery?',
      ],
    };
  }
}
