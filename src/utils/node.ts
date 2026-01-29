import { setConstantValue } from "typescript";
import type { StateAnnotations } from "./state";
import { model } from "../agent";

export const analyzeFile = async (state : typeof StateAnnotations.State) => {

    const file = state.files[state.currentIndex];
    console.log("from node state file length" , state.files.length)
    console.log("from node  currentIndex : " ,  state.currentIndex)

    const response = await  model.invoke(" Analyze this TypeScript code for type safety and best practices:" + file?.pageContent)

    return {
        reports : [response.content],
        currentIndex : state.currentIndex + 1
    }
}



