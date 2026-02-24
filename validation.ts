import { DataModel } from "@/convex/_generated/dataModel";
import { Password } from "@convex-dev/auth/providers/Password";
import { ConvexError } from "convex/values";
import { z } from "zod";
 
const ParamsSchema = z.object({
  email: z.email(),
});

export default Password<DataModel>({
  profile(params) {
    const { error, data } = ParamsSchema.safeParse(params);
    if (error) {
      throw new ConvexError(z.treeifyError(error));
    }
    return { email: data.email, name: params.name as string};
  },
  validatePasswordRequirements: (password: string) => {
    if (
      password.length < 12 ||
      !/\d/.test(password) ||
      !/[a-z]/.test(password) ||
      !/[A-Z]/.test(password)
    ) {
      throw new ConvexError("Invalid password.");
    }
  },
});