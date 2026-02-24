import { authTables } from "@convex-dev/auth/server";
import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";
 
const schema = defineSchema({
  ...authTables,
  users: defineTable({
    name: v.optional(v.string()),
    email: v.optional(v.string()),
    tagLine: v.optional(v.string()),
    tokens: v.optional(v.number()),
    friends: v.optional(v.array(v.string()))
  }).index("email", ["email"]),
});
 
export default schema;