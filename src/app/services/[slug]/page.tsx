import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { PackageFeatures, servicePackages } from "@/components/ServicePackages";

type PageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return servicePackages.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = servicePackages.find((item) => item.slug === slug);
  return service ? { title: `${service.name} | Zywo`, description: service.description } : {};
}

export default async function ServicePackagePage({ params }: PageProps) {
  const { slug } = await params;
  const service = servicePackages.find((item) => item.slug === slug);
  if (!service) notFound();

  const Icon = service.icon;

  return (
    <>
      <Navbar />
      <main className="bg-zywo-mist py-24 text-zywo-navy sm:pb-24 sm:pt-32">
        <div className="page-shell">
          <Link href="/services#packages" className="inline-flex items-center gap-2 rounded-full border border-zywo-line bg-zywo-white px-4 py-2 text-sm font-semibold transition-colors hover:bg-zywo-blueTint">
            <ArrowLeft aria-hidden="true" className="size-4" /> All service packages
          </Link>
          <div className="mt-6 grid overflow-hidden rounded-[2rem] border border-zywo-line bg-zywo-white lg:grid-cols-[2fr_3fr]">
            <header className="bg-zywo-blueTint/55 p-6 sm:p-10">
              <div className={`mb-5 grid size-12 place-items-center rounded-2xl ${service.accent}`}>
                <Icon aria-hidden="true" className="size-6" />
              </div>
              <h1 className="text-4xl leading-tight tracking-tight sm:text-5xl">{service.name}</h1>
              <p className="mt-4 max-w-md leading-relaxed text-zywo-body">{service.description}</p>
              <Link href="/contact" className="mt-7 inline-flex items-center gap-2 rounded-full bg-zywo-navy px-5 py-2.5 text-sm font-semibold text-zywo-white transition-colors hover:bg-zywo-navyLight">
                Talk to us <ArrowUpRight aria-hidden="true" className="size-4" />
              </Link>
            </header>
            <section aria-labelledby="package-inclusions" className="p-6 sm:p-10">
              <h2 id="package-inclusions" className="mb-5 text-2xl">What’s included</h2>
              <PackageFeatures features={service.features} />
              <p className="mt-6 border-t border-zywo-line pt-4 text-sm leading-relaxed text-zywo-body">{service.note}</p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
