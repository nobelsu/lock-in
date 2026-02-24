import { Password } from "@convex-dev/auth/providers/Password";
import { DataModel } from "./_generated/dataModel";
 
export default Password<DataModel>({
  profile(params, ctx) {
    return {
      email: params.email as string,
      name: params.name as string,
      tagLine: params.tagLine as string,
      tokens: params.token as number,
      friends: params.friend as string[],
    };
  },
});