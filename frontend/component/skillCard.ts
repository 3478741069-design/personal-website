export enum SkillCategory {
    Frontend = 'frontend',
    Backend = 'backend',
    Tools = 'tools',
    Languages = 'languages',
}
export interface Skill {
    id: number;
    name: string;
    level: number;
    category: SkillCategory;
    createdAt: string;
    updatedAt: string;
}