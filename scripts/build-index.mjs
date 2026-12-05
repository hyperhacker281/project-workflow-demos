import { copyFile, mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { join } from "node:path";

const root=fileURLToPath(new URL("../",import.meta.url));
const out=join(root,"dist/index");
await mkdir(out,{recursive:true});
for (const name of ["index.html","style.css","demo.js","vercel.json"]) {
  await copyFile(join(root,name),join(out,name));
}
