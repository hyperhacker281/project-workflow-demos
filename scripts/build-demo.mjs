import { copyFile, mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { join } from "node:path";

const apps = {clipvault:"Clipvault",jarvis:"Jarvis",devcon:"DevCon"};
const slug = process.argv[2];
if (!Object.hasOwn(apps,slug)) throw new Error("Provide clipvault, devcon, or jarvis.");
const root = fileURLToPath(new URL("../",import.meta.url));
const template = join(root,"demo-stage");
const source = join(root,"demos",slug);
const out = join(root,"dist",slug);
await mkdir(out,{recursive:true});
const icon=(await readdir(source)).find(name=>/^icon\.(png|svg)$/.test(name));
if (icon) await copyFile(join(source,icon),join(out,icon));
const html=(await readFile(join(template,"index.html"),"utf8"))
  .replaceAll("APP_SLUG",slug)
  .replaceAll("APP_NAME",apps[slug])
  .replace("ICON_TAG",icon?`<link rel="icon" href="/${icon}">`:"");
await writeFile(join(out,"index.html"),html);
for (const name of ["stage.js","stage.css","vercel.json"]) {
  await copyFile(join(template,name),join(out,name));
}
await copyFile(join(source,"scenario.js"),join(out,"scenario.js"));
