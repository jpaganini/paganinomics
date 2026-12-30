import { validateContent } from "./content.mjs";
try {
  const result = await validateContent(process.cwd());
  console.log(`Content validated: ${result.published} published blog posts.`);
} catch (error) {
  console.error(`Content validation failed: ${error.message}`);
  process.exitCode = 1;
}
