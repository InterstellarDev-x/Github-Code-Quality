import { ChatOpenAI } from "@langchain/openai";
import { GithubRepoLoader } from "@langchain/community/document_loaders/web/github";
import { StateGraph, START, END } from "@langchain/langgraph";
import { OverallState, StateAnnotations } from "./utils/state";
import { analyzeFile, codeQuality } from "./utils/node";
import fs from "fs";

export const model = new ChatOpenAI({
  apiKey: process.env.OPENAPIKEY,
  model: "gpt-5-nano",
});



const shouldContinue = (state: typeof StateAnnotations.State) => {

    console.log(state.currentIndex , state.files.length)
   
    if(state.currentIndex === 1) return "codeQ";

  // Check if we have processed all files
  if (state.currentIndex < state.files.length) {
    return "analyze"; // Name of the node to repeat
  }
  return END;
};

const file = new GithubRepoLoader(
  "https://github.com/InterstellarDev-x/CourseSellingBackend",
  {
    branch: "main",
    accessToken: process.env.GITHUB_ACESS_TOKEN,
    maxRetries: 3,
ignoreFiles: [
      // 1. Specific lock files
      "package-lock.json", 
      "bun.lock", 
      
      // 2. Patterns (use Regular Expressions for globs)
      /.*\.md$/,             // Replaces "*.md"
      /.*\.turbo$/,          // Replaces "*.turbo"
      
      // 3. Directories
      "dist/",               // Replaces "dist"
      /.*prisma\/migrations/ // Replaces "*./prisma/migrations"
    ]
  },
);

const docs = await file.load();
console.log(docs)

const workflow = new StateGraph(OverallState)
  .addNode("analyze", analyzeFile)
  .addEdge(START, "analyze")
  .addNode("codeQ" , codeQuality)
  .addConditionalEdges("analyze", shouldContinue)
  .addEdge("codeQ" , END)

const app = workflow.compile();

const stream = await app.stream({
  files: docs,
  currentIndex: 0,
  reports: [],

}, {
    streamMode : "updates"
});


for await (const chunk of stream) {
  // chunk looks like: { analyze: { currentIndex: 1, reports: [...] } }
  console.log("--- Node Finished ---");
  console.log(chunk);
}




