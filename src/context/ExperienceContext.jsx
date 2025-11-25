import React, { createContext, useContext, useState, useEffect } from 'react';

const ExperienceContext = createContext();

export const useExperiences = () => {
  const context = useContext(ExperienceContext);
  if (!context) {
    throw new Error('useExperiences must be used within ExperienceProvider');
  }
  return context;
};

export const ExperienceProvider = ({ children }) => {
  const [experiences, setExperiences] = useState(() => {
    // Load from localStorage on init
    const saved = localStorage.getItem('interviewExperiences');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return [];
      }
    }
    // Default experiences
    return [
      {
        id: 1,
        name: "Manoj Sharma",
        company: "Google",
        role: "Software Engineering Intern",
        difficulty: "Medium",
        summary: "Google interviews are fast-paced and time-bound, so it is crucial to practice with that environment in mind. Don't underestimate the importance of edge case discussions, dry runs, and being able to explain your solution with confidence.",
        rounds: 3,
        problems: 3,
        mode: "Remote",
        experience: "0-1 years",
        upvotes: 329,
        isLiked: false,
        isSaved: false,
        postedDays: 162,
        result: "Selected",
        timestamp: Date.now() - (162 * 24 * 60 * 60 * 1000),
      },
      {
        id: 2,
        name: "Riya Kumari",
        company: "Amazon",
        role: "Data Analyst",
        difficulty: "Hard",
        summary: "SQL + Python interview challenge with Amazon...",
        rounds: 4,
        problems: 5,
        mode: "Onsite",
        experience: "1-2 years",
        upvotes: 245,
        isLiked: false,
        isSaved: false,
        postedDays: 120,
        result: "Selected",
        timestamp: Date.now() - (120 * 24 * 60 * 60 * 1000),
      },
      {
        id: 3,
        name: "Aditya Patel",
        company: "Microsoft",
        role: "Software Engineer",
        difficulty: "Easy",
        summary: "Simple DSA questions and introductory HR round...",
        rounds: 2,
        problems: 2,
        mode: "Remote",
        experience: "0-1 years",
        upvotes: 156,
        isLiked: false,
        isSaved: false,
        postedDays: 90,
        result: "Selected",
        timestamp: Date.now() - (90 * 24 * 60 * 60 * 1000),
      },
    ];
  });

  // Save to localStorage whenever experiences change
  useEffect(() => {
    localStorage.setItem('interviewExperiences', JSON.stringify(experiences));
  }, [experiences]);

  const addExperience = (experienceData) => {
    const newExperience = {
      id: Date.now(),
      ...experienceData,
      upvotes: 0,
      isLiked: false,
      isSaved: false,
      postedDays: 0,
      timestamp: Date.now(),
    };
    setExperiences(prev => [newExperience, ...prev]);
    return newExperience;
  };

  const toggleLike = (id) => {
    setExperiences(prev =>
      prev.map(exp =>
        exp.id === id
          ? {
              ...exp,
              isLiked: !exp.isLiked,
              upvotes: exp.isLiked ? exp.upvotes - 1 : exp.upvotes + 1,
            }
          : exp
      )
    );
  };

  const toggleSave = (id) => {
    setExperiences(prev =>
      prev.map(exp =>
        exp.id === id ? { ...exp, isSaved: !exp.isSaved } : exp
      )
    );
  };

  const shareExperience = (id) => {
    const experience = experiences.find(exp => exp.id === id);
    if (experience) {
      const shareText = `${experience.company} | ${experience.role} - Interview Experience`;
      const shareUrl = window.location.href;
      
      if (navigator.share) {
        navigator.share({
          title: shareText,
          text: experience.summary,
          url: shareUrl,
        }).catch(() => {
          // Fallback to clipboard
          navigator.clipboard.writeText(shareUrl);
          alert('Link copied to clipboard!');
        });
      } else {
        // Fallback to clipboard
        navigator.clipboard.writeText(shareUrl);
        alert('Link copied to clipboard!');
      }
    }
  };

  return (
    <ExperienceContext.Provider
      value={{
        experiences,
        addExperience,
        toggleLike,
        toggleSave,
        shareExperience,
      }}
    >
      {children}
    </ExperienceContext.Provider>
  );
};


