import { Injectable, signal } from '@angular/core';
import { toObservable } from '@angular/core/rxjs-interop';
import { ExperienceItem } from '../models/experience.model';
import { ProjectItem } from '../models/project.model';

@Injectable({ providedIn: 'root' })
export class PortfolioDataService {
  // Personal Info
  readonly name = 'Ashish Astang';
  readonly contact = {
    phone: '9069997992',
    email: 'ashishastang0311@gmail.com',
    location: 'New Delhi'
  } as const;

  // Experience
  private readonly experienceSignal = signal<ExperienceItem[]>([
    {
      company: 'Biz2X',
      role: 'Associate Product Manager',
      duration: 'Sept 2025 - Present',
      description: [
        'Supported product roadmap execution by writing user stories and coordinating with engineering & design teams.',
        'Conducted user and market research to assist in feature prioritization.',
        'Helped launch and improve product features, tracking adoption and performance metrics.'
      ]
    }
  ]);
  readonly experience$ = toObservable(this.experienceSignal);

  // Projects
  private readonly projectsSignal = signal<ProjectItem[]>([
    {
      title: 'OTT Data Visualisation',
      description: ' Designed and developed an interactive Power BI dashboard to analyze user engagement, content performance,, and subscription trends for OTT  platforms like Netflix, Amazon Prime and Hotstar.',
      techStack: ['PowerBI', 'UI/UX', 'Data Analysis']
    },
    {
      title: 'Walmart Data Analysis',
      description: 'Conducted in-depth sales performance analysis using SQL on Walmart retail dataset (Kaggle), identifying top-performing branches/products, uncovering sales trends to enhance revenue forecasting.  ',
      techStack: ['SQL', 'Database Design', 'Reporting']
    }
  ]);
  readonly projects$ = toObservable(this.projectsSignal);

  // Skills
  private readonly coreSkillsSignal = signal<string[]>([
    'Requirements Analysis',
    'User-Centric Design',
    'Analytical Thinking',
    'Problem-Solving',
    'Adaptability'
  ]);
  readonly coreSkills$ = toObservable(this.coreSkillsSignal);

  private readonly technicalToolsSignal = signal<string[]>([
    'Python', 'SQL', 'VS Code', 'MS Office', 'Power BI', 'Github', 'GIT', 'Pandas', 'C++', 'JIRA', 'Confluence', 'Figma'
  ]);
  readonly technicalTools$ = toObservable(this.technicalToolsSignal);

  private readonly softSkillsSignal = signal<string[]>([
    'Stakeholder Communication', 'Teamwork', 'Leadership', 'Prioritization Skills', 'Curiosity & Learning Agility'
  ]);
  readonly softSkills$ = toObservable(this.softSkillsSignal);
}


