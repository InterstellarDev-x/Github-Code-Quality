import { ChatPromptTemplate } from "@langchain/core/prompts";
import { model } from "../agent";

const analysisPrompt = ChatPromptTemplate.fromMessages([
  ["system", "You are a code analyst. Focus on {focus_area}."],
  ["human", "Analyze this file: {file_path}\n\n{content}"]
]);


const chain = analysisPrompt.pipe(model)

const resposne  = await chain.invoke({
    focus_area  : "fdfad",
})