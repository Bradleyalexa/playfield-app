export function StructuredData({
  data,
}: {
  data: Record<string, unknown> | Array<Record<string, unknown>>;
}) {
  const serialized = JSON.stringify(data).replace(/</g, "\\u003c");

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serialized }}
    />
  );
}
