export default function LegalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="bg-white">
        <div className="container mx-auto max-w-4xl px-4 py-12 sm:py-16">
            <div className="prose lg:prose-xl">
                {children}
            </div>
        </div>
    </div>
  );
}
