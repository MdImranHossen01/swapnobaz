'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';
import Swal from 'sweetalert2';
import { toast } from 'sonner';
import {
  ArrowRight,
  Check,
  Edit3,
  Globe,
  Plus,
  Rocket,
  Server,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { DEFAULT_SERVICE_PAGE_DATA } from '@/lib/default-service-page';
import { IServicePackage, IServicePageData } from '@/types/service-page';
import { IconRenderer } from '@/components/reseller-program/IconRenderer';
import { ServiceAdminToolbar } from '@/components/service-page/ServiceAdminToolbar';
import {
  EditCoreServicesDialog,
  EditDomainsSectionDialog,
  EditHostingSectionDialog,
  EditServiceCtaDialog,
  EditServiceHeroDialog,
  EditServicePackageDialog,
  EditServicePackagesHeaderDialog,
  EditWhyNextjsDialog,
} from '@/components/service-page/ServiceEditDialogs';

interface ServicePageClientProps {
  initialData?: IServicePageData;
}

export default function ServicePageClient({ initialData }: ServicePageClientProps) {
  const router = useRouter();
  const { data: session } = useSession();

  const userRole = (session?.user as any)?.role;
  const userEmail = session?.user?.email?.toLowerCase();
  const isAdminOrSuperAdmin =
    userRole === 'admin' ||
    userRole === 'super_admin' ||
    userEmail === 'imranshuvo101@gmail.com';

  const [pageData, setPageData] = useState<IServicePageData>(initialData || DEFAULT_SERVICE_PAGE_DATA);
  const [savedData, setSavedData] = useState<IServicePageData>(initialData || DEFAULT_SERVICE_PAGE_DATA);
  const [isEditMode, setIsEditMode] = useState<boolean>(true);
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState<boolean>(false);

  const [heroDialogOpen, setHeroDialogOpen] = useState(false);
  const [coreServicesDialogOpen, setCoreServicesDialogOpen] = useState(false);
  const [pkgHeaderDialogOpen, setPkgHeaderDialogOpen] = useState(false);
  const [pkgDialogOpen, setPkgDialogOpen] = useState(false);
  const [editingPkg, setEditingPkg] = useState<IServicePackage | null>(null);
  const [domainsDialogOpen, setDomainsDialogOpen] = useState(false);
  const [hostingDialogOpen, setHostingDialogOpen] = useState(false);
  const [whyDialogOpen, setWhyDialogOpen] = useState(false);
  const [ctaDialogOpen, setCtaDialogOpen] = useState(false);

  const updatePageData = (updater: (prev: IServicePageData) => IServicePageData) => {
    setPageData((prev) => {
      const next = updater(prev);
      setHasUnsavedChanges(true);
      return next;
    });
  };

  const handleSave = async () => {
    const confirmation = await Swal.fire({
      title: 'Save Service Page Changes?',
      text: 'All edits to the Service page will be saved and published immediately.',
      icon: 'question',
      showCancelButton: true,
      confirmButtonText: 'Yes, Save & Publish',
      cancelButtonText: 'Cancel',
    });

    if (!confirmation.isConfirmed) return;

    setIsSaving(true);
    try {
      const res = await fetch('/api/service-page', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(pageData),
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json.message || 'Failed to save service page');
      }
      setSavedData(pageData);
      setHasUnsavedChanges(false);
      toast.success('Service page updated successfully!');
      router.refresh();
    } catch (err: any) {
      toast.error(err.message || 'Failed to save changes');
    } finally {
      setIsSaving(false);
    }
  };

  const handleReset = () => {
    setPageData(savedData);
    setHasUnsavedChanges(false);
    toast.info('Unsaved changes discarded');
  };

  const handleRestoreDefaults = async () => {
    const res = await Swal.fire({
      title: 'Restore Default Content?',
      text: 'This will load the default Service page copy. Click Save Changes to publish.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Restore Defaults',
      cancelButtonText: 'Cancel',
    });
    if (!res.isConfirmed) return;
    setPageData(DEFAULT_SERVICE_PAGE_DATA);
    setHasUnsavedChanges(true);
    toast.info('Default content loaded. Click Save Changes to publish.');
  };

  const handleDeletePackage = async (id: string, name: string) => {
    const res = await Swal.fire({
      title: `Remove "${name}"?`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Remove',
      cancelButtonText: 'Cancel',
    });
    if (!res.isConfirmed) return;
    updatePageData((prev) => ({
      ...prev,
      packagesSection: {
        ...prev.packagesSection,
        items: prev.packagesSection.items.filter((p) => p.id !== id),
      },
    }));
  };

  const showEditControls = isAdminOrSuperAdmin && isEditMode;

  return (
    <div className="min-h-screen bg-background text-foreground">
      {isAdminOrSuperAdmin && (
        <ServiceAdminToolbar
          isEditMode={isEditMode}
          onToggleEditMode={setIsEditMode}
          isSaving={isSaving}
          hasUnsavedChanges={hasUnsavedChanges}
          onSave={handleSave}
          onReset={handleReset}
          onRestoreDefaults={handleRestoreDefaults}
          onAddPackage={() => {
            setEditingPkg(null);
            setPkgDialogOpen(true);
          }}
          onAddDomain={() => setDomainsDialogOpen(true)}
          userRole={userRole}
          userEmail={userEmail}
        />
      )}

      {/* Hero Section */}
      <section className="relative border-b border-border bg-muted/30 py-14 md:py-20">
        {showEditControls && (
          <Button
            type="button"
            size="sm"
            variant="secondary"
            onClick={() => setHeroDialogOpen(true)}
            className="absolute top-4 right-4 z-20 gap-1.5 shadow-md"
          >
            <Edit3 className="w-3.5 h-3.5" /> Edit Hero &amp; SEO
          </Button>
        )}

        <div className="container mx-auto px-4 max-w-6xl text-center space-y-6">
          <Badge
            variant="secondary"
            className="px-3.5 py-1 text-xs font-bold uppercase tracking-wider bg-primary/10 text-primary border-primary/20"
          >
            <Sparkles className="w-3.5 h-3.5 mr-1.5" />
            {pageData.hero.badgeText}
          </Badge>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-foreground max-w-3xl mx-auto leading-tight">
            {pageData.hero.titlePrefix}
            <span className="text-primary">{pageData.hero.titleHighlight}</span>
            {pageData.hero.titleSuffix}
          </h1>

          <p className="text-sm sm:text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
            {pageData.hero.subtitle}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Button asChild size="lg" className="rounded-xl font-bold px-6">
              <a href={pageData.hero.primaryBtnLink || '#packages'}>
                {pageData.hero.primaryBtnText}
                <ArrowRight className="w-4 h-4 ml-2" />
              </a>
            </Button>
            <Button asChild variant="outline" size="lg" className="rounded-xl font-bold px-6">
              <a href={pageData.hero.secondaryBtnLink || '#domains'}>
                {pageData.hero.secondaryBtnText}
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Core Services */}
      <section className="relative py-12 md:py-16 container mx-auto px-4 max-w-6xl">
        {showEditControls && (
          <Button
            type="button"
            size="sm"
            variant="secondary"
            onClick={() => setCoreServicesDialogOpen(true)}
            className="absolute top-4 right-4 z-20 gap-1.5 shadow-md"
          >
            <Edit3 className="w-3.5 h-3.5" /> Edit Core Services
          </Button>
        )}

        <div className="text-center mb-10 space-y-2">
          <h2 className="text-2xl md:text-3xl font-black tracking-tight">
            {pageData.coreServices.title}
          </h2>
          <p className="text-sm text-muted-foreground max-w-xl mx-auto">
            {pageData.coreServices.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pageData.coreServices.items.map((service) => (
            <div
              key={service.id || service.title}
              className="rounded-2xl border border-border bg-card p-6 shadow-sm hover:border-primary/40 transition-colors flex flex-col gap-4"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                <IconRenderer name={service.icon} className="w-6 h-6" />
              </div>
              <div className="space-y-1.5">
                <h3 className="text-lg font-bold text-foreground">{service.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{service.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Web Development Packages */}
      <section id="packages" className="relative py-12 md:py-16 bg-muted/30 border-y border-border">
        {showEditControls && (
          <div className="absolute top-4 right-4 z-20 flex items-center gap-2">
            <Button
              type="button"
              size="sm"
              variant="secondary"
              onClick={() => setPkgHeaderDialogOpen(true)}
              className="gap-1.5 shadow-md"
            >
              <Edit3 className="w-3.5 h-3.5" /> Edit Header
            </Button>
            <Button
              type="button"
              size="sm"
              onClick={() => {
                setEditingPkg(null);
                setPkgDialogOpen(true);
              }}
              className="gap-1.5 shadow-md"
            >
              <Plus className="w-3.5 h-3.5" /> Add Package
            </Button>
          </div>
        )}

        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-12 space-y-2">
            <Badge
              variant="outline"
              className="text-xs font-bold uppercase tracking-wider border-primary/30 text-primary"
            >
              <Rocket className="w-3.5 h-3.5 mr-1.5" />
              {pageData.packagesSection.badgeText}
            </Badge>
            <h2 className="text-2xl md:text-4xl font-black tracking-tight">
              {pageData.packagesSection.title}
            </h2>
            <p className="text-sm text-muted-foreground max-w-xl mx-auto">
              {pageData.packagesSection.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {pageData.packagesSection.items.map((pkg) => (
              <div
                key={pkg.id || pkg.name}
                className={`rounded-2xl border bg-card p-6 md:p-7 flex flex-col justify-between transition-all relative ${
                  pkg.popular
                    ? 'border-primary shadow-lg ring-1 ring-primary/20'
                    : 'border-border shadow-sm hover:border-primary/40'
                }`}
              >
                {showEditControls && (
                  <div className="flex items-center justify-end gap-1.5 mb-2">
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      className="h-7 px-2 text-xs gap-1"
                      onClick={() => {
                        setEditingPkg(pkg);
                        setPkgDialogOpen(true);
                      }}
                    >
                      <Edit3 className="w-3 h-3" /> Edit
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      variant="ghost"
                      className="h-7 px-2 text-xs text-destructive"
                      onClick={() => handleDeletePackage(pkg.id, pkg.name)}
                    >
                      <Trash2 className="w-3 h-3" />
                    </Button>
                  </div>
                )}

                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <h3 className="text-xl font-black text-foreground">{pkg.name}</h3>
                    <Badge
                      variant={pkg.popular ? 'default' : 'secondary'}
                      className="text-[11px] font-bold shrink-0"
                    >
                      {pkg.badge}
                    </Badge>
                  </div>

                  <p className="text-xs sm:text-sm text-muted-foreground mb-5">{pkg.description}</p>

                  <div className="pb-5 mb-5 border-b border-border flex items-baseline gap-2">
                    <span className="text-3xl md:text-4xl font-black text-primary">{pkg.price}</span>
                    <span className="text-xs font-medium text-muted-foreground">{pkg.period}</span>
                  </div>

                  <ul className="space-y-3 mb-8">
                    {pkg.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm text-foreground/90">
                        <span className="mt-0.5 rounded-full bg-primary/10 text-primary p-0.5 shrink-0">
                          <Check className="w-3.5 h-3.5" />
                        </span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Button
                  asChild
                  variant={pkg.popular ? 'default' : 'outline'}
                  size="lg"
                  className="w-full rounded-xl font-bold"
                >
                  <Link href={pkg.ctaLink || '/contact'}>
                    {pkg.cta}
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Managed Cloud Hosting Plan */}
      <section id="hosting" className="relative py-12 md:py-16 container mx-auto px-4 max-w-6xl border-b border-border">
        {showEditControls && (
          <Button
            type="button"
            size="sm"
            variant="secondary"
            onClick={() => setHostingDialogOpen(true)}
            className="absolute top-4 right-4 z-20 gap-1.5 shadow-md"
          >
            <Edit3 className="w-3.5 h-3.5" /> Edit Hosting Plan
          </Button>
        )}

        <div className="text-center mb-10 space-y-2">
          <Badge
            variant="outline"
            className="text-xs font-bold uppercase tracking-wider border-primary/30 text-primary"
          >
            <Server className="w-3.5 h-3.5 mr-1.5" />
            {pageData.hostingSection.badgeText}
          </Badge>
          <h2 className="text-2xl md:text-3xl font-black tracking-tight">
            {pageData.hostingSection.title}
          </h2>
          <p className="text-sm text-muted-foreground max-w-2xl mx-auto">
            {pageData.hostingSection.subtitle}
          </p>
        </div>

        <div className="rounded-2xl border border-primary/30 bg-card p-6 md:p-8 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-5">
            <div>
              <p className="text-sm font-bold text-primary uppercase tracking-wide">
                {pageData.hostingSection.planName}
              </p>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-4xl font-black text-foreground">
                  {pageData.hostingSection.price}
                </span>
                <span className="text-sm font-medium text-muted-foreground">
                  {pageData.hostingSection.cycle}
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-muted-foreground bg-muted/50 rounded-xl p-3.5 border border-border">
              {pageData.hostingSection.usageCreditNote}
            </p>

            <ul className="space-y-2.5">
              {pageData.hostingSection.features.map((feat, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-foreground/90">
                  <span className="mt-0.5 rounded-full bg-primary/10 text-primary p-0.5 shrink-0">
                    <Check className="w-3.5 h-3.5" />
                  </span>
                  <span>{feat}</span>
                </li>
              ))}
            </ul>

            <Button asChild size="lg" className="w-full sm:w-auto rounded-xl font-bold px-7">
              <Link href={pageData.hostingSection.ctaLink || '/contact'}>
                {pageData.hostingSection.ctaText}
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 gap-4">
            {pageData.hostingSection.capacityMetrics.map((metric) => (
              <div
                key={metric.id || metric.label}
                className="rounded-2xl border border-border bg-muted/30 p-5 text-center space-y-1.5"
              >
                <p className="text-xl sm:text-2xl font-black text-primary">{metric.value}</p>
                <p className="text-xs sm:text-sm font-medium text-muted-foreground">{metric.label}</p>
              </div>
            ))}
          </div>
        </div>

        <p className="mt-5 text-center text-xs sm:text-sm font-semibold text-primary">
          Note: Future renewal cost may vary depending on USD exchange rate fluctuations.
        </p>
      </section>

      {/* Domain Registration Section */}
      <section id="domains" className="relative py-12 md:py-16 container mx-auto px-4 max-w-6xl">
        {showEditControls && (
          <Button
            type="button"
            size="sm"
            variant="secondary"
            onClick={() => setDomainsDialogOpen(true)}
            className="absolute top-4 right-4 z-20 gap-1.5 shadow-md"
          >
            <Edit3 className="w-3.5 h-3.5" /> Edit Domains
          </Button>
        )}

        <div className="text-center mb-10 space-y-2">
          <Badge
            variant="outline"
            className="text-xs font-bold uppercase tracking-wider border-primary/30 text-primary"
          >
            <Globe className="w-3.5 h-3.5 mr-1.5" />
            {pageData.domainsSection.badgeText}
          </Badge>
          <h2 className="text-2xl md:text-3xl font-black tracking-tight">
            {pageData.domainsSection.title}
          </h2>
          <p className="text-sm text-muted-foreground max-w-xl mx-auto">
            {pageData.domainsSection.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {pageData.domainsSection.items.map((item) => (
            <div
              key={item.id || item.ext}
              className="rounded-2xl border border-border bg-card p-5 text-center shadow-sm hover:border-primary/50 transition-colors flex flex-col justify-between gap-3"
            >
              <div className="space-y-1">
                <span className="inline-block text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-muted text-muted-foreground">
                  {item.tag}
                </span>
                <p className="text-2xl font-black text-foreground pt-1">{item.ext}</p>
              </div>
              <div>
                <p className="text-lg font-extrabold text-primary">{item.price}</p>
                <p className="text-[11px] text-muted-foreground">{item.cycle}</p>
              </div>
              <Button asChild size="sm" variant="secondary" className="w-full rounded-lg text-xs font-bold">
                <Link href={item.ctaLink || '/contact'}>{item.ctaText || 'Book Domain'}</Link>
              </Button>
            </div>
          ))}
        </div>
      </section>

      {/* Why Next.js + Bottom CTA */}
      <section className="relative py-12 md:py-16 bg-muted/30 border-t border-border">
        {showEditControls && (
          <Button
            type="button"
            size="sm"
            variant="secondary"
            onClick={() => setWhyDialogOpen(true)}
            className="absolute top-4 right-4 z-20 gap-1.5 shadow-md"
          >
            <Edit3 className="w-3.5 h-3.5" /> Edit Highlights
          </Button>
        )}

        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {pageData.whyNextjs.map((item) => (
              <div key={item.id || item.title} className="rounded-2xl border border-border bg-card p-5 space-y-2.5">
                <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                  <IconRenderer name={item.icon} className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-base text-foreground">{item.title}</h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="relative mt-12 rounded-2xl bg-primary text-primary-foreground p-8 md:p-10 text-center space-y-4 shadow-md">
            {showEditControls && (
              <Button
                type="button"
                size="sm"
                variant="secondary"
                onClick={() => setCtaDialogOpen(true)}
                className="absolute top-4 right-4 z-20 gap-1.5 shadow-md"
              >
                <Edit3 className="w-3.5 h-3.5" /> Edit CTA
              </Button>
            )}
            <h2 className="text-2xl md:text-3xl font-black tracking-tight">{pageData.ctaSection.title}</h2>
            <p className="text-sm md:text-base opacity-90 max-w-xl mx-auto">
              {pageData.ctaSection.subtitle}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <Button asChild size="lg" variant="secondary" className="rounded-xl font-bold px-7">
                <Link href={pageData.ctaSection.primaryBtnLink || '/contact'}>
                  {pageData.ctaSection.primaryBtnText}
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="rounded-xl font-bold px-7 bg-transparent border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10"
              >
                <Link href={pageData.ctaSection.secondaryBtnLink || '/shop'}>
                  {pageData.ctaSection.secondaryBtnText}
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Edit Dialogs */}
      {heroDialogOpen && (
        <EditServiceHeroDialog
          open={heroDialogOpen}
          onOpenChange={setHeroDialogOpen}
          data={pageData.hero}
          onSave={(hero) => updatePageData((prev) => ({ ...prev, hero }))}
        />
      )}
      {coreServicesDialogOpen && (
        <EditCoreServicesDialog
          open={coreServicesDialogOpen}
          onOpenChange={setCoreServicesDialogOpen}
          data={pageData.coreServices}
          onSave={(coreServices) => updatePageData((prev) => ({ ...prev, coreServices }))}
        />
      )}
      {pkgHeaderDialogOpen && (
        <EditServicePackagesHeaderDialog
          open={pkgHeaderDialogOpen}
          onOpenChange={setPkgHeaderDialogOpen}
          data={{
            badgeText: pageData.packagesSection.badgeText,
            title: pageData.packagesSection.title,
            subtitle: pageData.packagesSection.subtitle,
          }}
          onSave={(header) =>
            updatePageData((prev) => ({
              ...prev,
              packagesSection: { ...prev.packagesSection, ...header },
            }))
          }
        />
      )}
      {pkgDialogOpen && (
        <EditServicePackageDialog
          open={pkgDialogOpen}
          onOpenChange={setPkgDialogOpen}
          pkg={editingPkg}
          onSave={(saved) =>
            updatePageData((prev) => {
              const exists = prev.packagesSection.items.some((p) => p.id === saved.id);
              const items = exists
                ? prev.packagesSection.items.map((p) => (p.id === saved.id ? saved : p))
                : [...prev.packagesSection.items, saved];
              return { ...prev, packagesSection: { ...prev.packagesSection, items } };
            })
          }
        />
      )}
      {domainsDialogOpen && (
        <EditDomainsSectionDialog
          open={domainsDialogOpen}
          onOpenChange={setDomainsDialogOpen}
          data={pageData.domainsSection}
          onSave={(domainsSection) => updatePageData((prev) => ({ ...prev, domainsSection }))}
        />
      )}
      {hostingDialogOpen && (
        <EditHostingSectionDialog
          open={hostingDialogOpen}
          onOpenChange={setHostingDialogOpen}
          data={pageData.hostingSection}
          onSave={(hostingSection) => updatePageData((prev) => ({ ...prev, hostingSection }))}
        />
      )}
      {whyDialogOpen && (
        <EditWhyNextjsDialog
          open={whyDialogOpen}
          onOpenChange={setWhyDialogOpen}
          items={pageData.whyNextjs}
          onSave={(whyNextjs) => updatePageData((prev) => ({ ...prev, whyNextjs }))}
        />
      )}
      {ctaDialogOpen && (
        <EditServiceCtaDialog
          open={ctaDialogOpen}
          onOpenChange={setCtaDialogOpen}
          data={pageData.ctaSection}
          onSave={(ctaSection) => updatePageData((prev) => ({ ...prev, ctaSection }))}
        />
      )}
    </div>
  );
}
