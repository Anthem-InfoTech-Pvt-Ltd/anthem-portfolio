import { getServiceSchema } from "@/lib/schema";

export default function ServiceSchema({ slug }) {
  const schema = getServiceSchema(slug);
  if (!schema) return null;

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
      }}
    />
  );
}
