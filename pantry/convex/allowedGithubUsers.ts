// Parses a comma-separated list of GitHub user ids. Fails fast on an empty list so a missing setting can't let anyone in.
export function isAllowedGithubUserId(githubUserId: number | string, allowedGithubUserIdsSetting: string): boolean {
  const allowedGithubUserIds = allowedGithubUserIdsSetting
    .split(",")
    .map((id) => id.trim())
    .filter((id) => id !== "");
  if (allowedGithubUserIds.length === 0) throw new Error("ALLOWED_GITHUB_USER_IDS has no ids");
  return allowedGithubUserIds.includes(String(githubUserId));
}
