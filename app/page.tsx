import fs from "fs";
import path from "path";
import DbcInteractions from "@/components/DbcInteractions";

export default function HomePage() {
  const htmlPath = path.join(process.cwd(), "data", "dbc-home.html");
  const dbcMainHtml = fs.readFileSync(htmlPath, "utf-8");

  return (
    <>
      <DbcInteractions />
      <div dangerouslySetInnerHTML={{ __html: dbcMainHtml }} />
    </>
  );
}
