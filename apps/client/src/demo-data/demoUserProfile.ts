export interface DemoUserProfile {
  id: string;
  firstName: string;
  fullName: string;
  initials: string;
  planLabel: string;
  streakDays: number;
}

export const DEMO_USER_PROFILE: DemoUserProfile = {
  id: "demo-user-1",
  firstName: "Faisal",
  fullName: "Faisal Khan",
  initials: "FK",
  planLabel: "Free workspace",
  streakDays: 6,
};
