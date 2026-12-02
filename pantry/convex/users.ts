import { v } from "convex/values";
import { vGithubProfile } from "@convex-dev/auth/methods/github/server";
import { env, internalMutation } from "./_generated/server";
import { isAllowedGithubUserId } from "./allowedGithubUsers";

// Throwing here stops sign-in for anyone not on the allowlist, because no user row is created.
export const createUser = internalMutation({
  args: {
    method: v.object({ name: v.literal("github"), profile: vGithubProfile }),
  },
  returns: v.id("users"),
  handler: async (context, { method }) => {
    if (!isAllowedGithubUserId(method.profile.id, env.ALLOWED_GITHUB_USER_IDS)) {
      throw new Error("Sign-in is limited to approved GitHub users");
    }
    return await context.db.insert("users", {});
  },
});
