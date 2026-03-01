import { Locale } from "@/i18n/i18n-config";
import { getDictionary } from "@/i18n/getDictionary";
import Header from "@/components/global/Header";
import Footer from "@/components/global/Footer";

// Next.js App Router page
interface TestPageProps {
  params: { locale: Locale };
}

export default async function TestPage({ params }: TestPageProps) {
  // ✅ Fetch dictionary properly
  const dictionary = await getDictionary(params.locale);

  return (
    <>
      {/* Header automatically renders using props from Sanity */}
      <Header locale={params.locale} dictionary={dictionary} />

      <main className="container mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold mb-4">Test Page</h1>
        <p>This page uses Sane Kit layout with header and footer.</p>
        <ul className="mt-4 list-disc pl-6">
          <li><a href="/en/test" className="text-blue-600">/en/test</a></li>
          <li><a href="/pt-BR/test" className="text-blue-600">/pt-BR/test</a></li>
          <li><a href="/en" className="text-blue-600">/en</a></li>
        </ul>
      </main>

      {/* Footer */}
      {/* <Footer locale={params.locale} dictionary={dictionary} /> */}
    </>
  );
}