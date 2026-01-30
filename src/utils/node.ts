
import { FileOutput, OverallState, type OverviewAnnotations, type StateAnnotations } from "./state";
import { model } from "../agent";
import {z} from "zod"




export const analyzeFile = async (state : typeof StateAnnotations.State) => {

    const file = state.files
    console.log(JSON.stringify(state.files))

    console.log("from node state file length" , state.files.length)
    console.log("from node  currentIndex : " ,  state.currentIndex)

    const response = await  model.invoke(" Analyze this TypeScript code for type safety and best practices:" + JSON.stringify(file))

    return {
        reports : [response.content],
        currentIndex : state.currentIndex + 1
    }
}


export const codeQuality = async (state : typeof OverallState.State) => {
    const summar =  state.reports
    console.log("here is the summay" , summar)

    const response = await model.withStructuredOutput(FileOutput).invoke("You are the code tester agent  , review this code summary and give code quality score on this " + JSON.stringify(summar))
    console.log("here is code quality" , response.codeQuality)
    console.log("response from codeQuality" , response)
   

   return {
    CodeQuality : response.codeQuality
   }
     
}




