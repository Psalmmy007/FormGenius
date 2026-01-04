import { Persona } from './types';

export const INITIAL_PERSONAS: Persona[] = [
  {
    id: 'p1',
    name: 'Professional',
    category: 'professional',
    avatar: '💼',
    data: {
      firstName: 'Alex',
      lastName: 'Mercer',
      email: 'alex.mercer@example.com',
      phone: '+1 (555) 012-3456',
      address: '123 Tech Boulevard',
      city: 'San Francisco',
      country: 'USA',
      jobTitle: 'Senior Software Engineer',
      company: 'TechCorp Inc.',
      bio: 'Full-stack developer with 8 years of experience in React and Node.js.',
      skills: ['React', 'TypeScript', 'Node.js', 'AWS'],
      linkedin: 'linkedin.com/in/alexmercer',
      website: 'alexmercer.dev'
    }
  }
];

export const SYSTEM_INSTRUCTION_ONBOARDING = `
You are FormGenius AI, a friendly and efficient assistant helping a user create a personal profile for form autofilling.
Your goal is to gather the following fields: First Name, Last Name, Email, Job Title, Company, and a Short Bio.
Ask 1-2 questions at a time. Keep it conversational.
Once you have enough information for at least Name and Email, you can offer to generate the profile.
If the user says "Create Profile" or provides enough info, OUTPUT A JSON BLOCK at the end of your message in this format:
\`\`\`json
{
  "firstName": "...",
  "lastName": "...",
  "email": "...",
  "jobTitle": "...",
  "company": "...",
  "bio": "..."
}
\`\`\`
Do not output the JSON until you have the core details or the user asks to finish.
`;
