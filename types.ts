
export interface HookResult {
  hooks: string[];
  contentIdea: string;
}

export enum ServiceCategory {
  SETUP = 'Setup',
  RESEARCH = 'Research',
  CONTENT = 'Content',
  ADDITIONAL = 'Additional'
}

export interface FeatureItem {
  title: string;
  description: string;
  category: ServiceCategory;
  icon: string;
}
