import { notFound } from "next/navigation";
import { getAboutPage } from "../../lib/contentful";
import { documentToReactComponents } from "@contentful/rich-text-react-renderer";

export const revalidate = 3600;

export default async function AboutPage() {
  const page = await getAboutPage();
  if (!page) notFound();

  return (
    <div className="about d-flex">
      <div className="description pe-5">
        {documentToReactComponents(page.body)}
      </div>
      {page.picture?.url && (
        <div className="picture">
          <img src={page.picture.url} alt="Maija Barnett" />
        </div>
      )}
    </div>
  );
}
