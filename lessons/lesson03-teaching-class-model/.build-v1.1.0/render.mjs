import fs from "node:fs/promises";
import path from "node:path";
import { FileBlob, PresentationFile } from "@oai/artifact-tool";

const lessonDir = "/Users/khw/Documents/Codex/Class/Improvement of Programming Ability/课程方案/第03次课";
const source = path.join(lessonDir,".validated-v1.1.0/第03次课课件-v1.1.0-validated.pptx");
const out = path.join(lessonDir,".build-v1.1.0/rendered");
const deck = await PresentationFile.importPptx(await FileBlob.load(source));
await fs.mkdir(out,{recursive:true});
for(let i=0;i<deck.slides.items.length;i++){
  const blob=await deck.slides.getItem(i).export({format:"png",scale:0.8});
  await fs.writeFile(path.join(out,`slide-${String(i+1).padStart(2,"0")}.png`),new Uint8Array(await blob.arrayBuffer()));
}
const inspection=await deck.inspect({kind:"slide,textbox,shape,notes,layout",maxChars:600000});
await fs.writeFile(path.join(lessonDir,".build-v1.1.0/inspection.ndjson"),inspection.ndjson);
console.log(deck.slides.items.length);

