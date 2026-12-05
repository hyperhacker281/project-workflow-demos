const linkedDemos = {
  clipvault:"https://clipvault-live-demo.vercel.app/",
  jarvis:"https://jarvis-live-demo.vercel.app/",
  devcon:"https://devcon-live-demo.vercel.app/",
  mayorshield:"https://strazce-live-demo.vercel.app/app/",
  carerelay:"https://care-relay-live-demo.vercel.app/"
};
function openBookmark() {
  const name=location.hash.slice(1);
  if (Object.hasOwn(linkedDemos,name)) location.replace(linkedDemos[name]);
}
addEventListener("hashchange",openBookmark);
openBookmark();
