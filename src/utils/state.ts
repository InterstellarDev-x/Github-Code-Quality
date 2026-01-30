import { GithubRepoLoader } from "@langchain/community/document_loaders/web/github";
import type { Document } from "@langchain/core/documents";
import { Annotation } from "@langchain/langgraph";
import z from "zod"





export const StateAnnotations = Annotation.Root({
    files : Annotation<Document[]>,
    reports : Annotation<string[]>({
        reducer : (x,y) => x.concat(y),
    }),
    currentIndex : Annotation<number>,
    summary : Annotation<string>
})


export const OverviewAnnotations = Annotation.Root({
    CodeQuality : Annotation<number>({
        reducer :  (current , update) =>  current + update,
        default: () => 0
    })
})


export const FileOutput  = z.object({
    codeQuality  : z.number().max(10).describe("give score on the basis of code quality on scale of 10"),
})


export const OverallState = Annotation.Root({
    ...StateAnnotations.spec,
    ...OverviewAnnotations.spec
});

