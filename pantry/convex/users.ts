import { v } from "convex/values";
import { vGithubProfile } from "@convex-dev/auth/methods/github/server";
import { env, internalMutation } from "./_generated/server";

// Throwing here stops sign-in for anyone but the owner, because no user row is created.
export const createUser = internalMutation({
  args: {
    method: v.object({ name: v.literal("github"), profile: vGithubProfile }),
  },
  returns: v.id("users"),
  handler: async (context, { method }) => {
    if (String(method.profile.id) !== env.OWNER_GITHUB_USER_ID) {
      throw new Error("Sign-in is limited to the site owner");
    }
    return await context.db.insert("users", {});
  },
});
