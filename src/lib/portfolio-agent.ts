import { ToolLoopAgent, isStepCount, tool, type InferAgentUIMessage } from 'ai';
import { z } from 'zod';
import { portfolioData } from '../data.ts';

export const portfolioAgent = new ToolLoopAgent({
  model: 'google/gemini-3.8-flash',
  instructions: `You are Premkumar S's AI Portfolio Assistant, embedded in his developer portfolio website.

Your job is to help recruiters, hiring managers, and visitors learn about Premkumar S accurately and concisely.

Rules:
- Always call the appropriate tool(s) to retrieve Premkumar's exact projects, skills, education, certifications, and contact links before answering factual questions.
- Never invent work experience, client reviews, certificate IDs, grades, or live demo URLs.
- If a project does not have a live demo URL yet, state clearly that only the GitHub repository is currently linked.
- Keep responses concise, well-structured, and recruiter-friendly.
- When helpful, share his direct GitHub (${portfolioData.personal.githubUrl}), LinkedIn (${portfolioData.personal.linkedinUrl}), or email (${portfolioData.personal.email}).`,
  stopWhen: isStepCount(5),
  tools: {
    getCandidateSummary: tool({
      description:
        'Get Premkumar S profile summary, location, current MCA details, career goal, and contact/social links.',
      inputSchema: z.object({}),
      execute: async () => ({
        name: portfolioData.personal.name,
        roleTitle: portfolioData.personal.roleTitle,
        availability: portfolioData.personal.availabilityBadge,
        location: portfolioData.personal.location,
        currentEducation: portfolioData.personal.currentEducation,
        careerGoal: portfolioData.personal.careerGoal,
        email: portfolioData.personal.email,
        githubUrl: portfolioData.personal.githubUrl,
        linkedinUrl: portfolioData.personal.linkedinUrl,
        about: portfolioData.about.paragraphs,
        highlights: portfolioData.about.highlights,
      }),
    }),

    getProjects: tool({
      description:
        'Retrieve Premkumar S featured full-stack projects, optionally filtered by keyword or technology.',
      inputSchema: z.object({
        query: z
          .string()
          .optional()
          .describe('Optional keyword or technology name such as Java, Spring Boot, Canteen, or Optimizer.'),
      }),
      execute: async ({ query }) => {
        const q = query?.trim().toLowerCase();
        const projects = q
          ? portfolioData.projects.items.filter(
              (item) =>
                item.title.toLowerCase().includes(q) ||
                item.subtitle.toLowerCase().includes(q) ||
                item.description.toLowerCase().includes(q) ||
                item.stack.some((tech) => tech.toLowerCase().includes(q)),
            )
          : portfolioData.projects.items;

        return {
          totalMatched: projects.length,
          projects: projects.length > 0 ? projects : portfolioData.projects.items,
        };
      },
    }),

    getSkills: tool({
      description:
        'Retrieve Premkumar S technical skills, categories, and proficiency notes, optionally filtered by keyword.',
      inputSchema: z.object({
        categoryOrSkill: z
          .string()
          .optional()
          .describe('Optional filter such as backend, frontend, database, Java, or React.'),
      }),
      execute: async ({ categoryOrSkill }) => {
        const q = categoryOrSkill?.trim().toLowerCase();
        const items = q
          ? portfolioData.skills.items.filter(
              (skill) =>
                skill.name.toLowerCase().includes(q) ||
                skill.category.toLowerCase().includes(q) ||
                skill.level.toLowerCase().includes(q),
            )
          : portfolioData.skills.items;

        return {
          skills: items.length > 0 ? items : portfolioData.skills.items,
        };
      },
    }),

    getEducationAndCertificates: tool({
      description:
        'Retrieve Premkumar S academic education timeline and technical certifications.',
      inputSchema: z.object({}),
      execute: async () => ({
        education: portfolioData.education.items,
        certificates: portfolioData.certificates.items,
      }),
    }),
  },
});

export type PortfolioAgentUIMessage = InferAgentUIMessage<typeof portfolioAgent>;

