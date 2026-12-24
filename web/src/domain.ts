export type Project = {
  id: number;
  name: string;
  lead: string;
  pinned: boolean;
};
export type Summary = Project & {
  progress: { completed: number; total: number };
};
export const percent = ({ completed, total }: Summary["progress"]) =>
  total === 0 ? 0 : Math.round((completed / total) * 100);
