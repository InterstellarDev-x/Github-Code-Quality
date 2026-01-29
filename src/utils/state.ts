import { GithubRepoLoader } from "@langchain/community/document_loaders/web/github";
import type { Document } from "@langchain/core/documents";
import { Annotation } from "@langchain/langgraph";








export const StateAnnotations = Annotation.Root({
    files : Annotation<Document[]>,
    reports : Annotation<string[]>({
        reducer : (x,y) => x.concat(y),
    }),
    currentIndex : Annotation<number>,
    summary : Annotation<string>
})


export const OverviewAnnotations = Annotation.Root({
    CodeQuality : Annotation<Number>({
        default :  () =>  0,

    })

})
